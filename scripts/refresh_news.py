"""Refresh the public news list using publisher RSS. No API keys or client requests."""
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from html import unescape
import json
from pathlib import Path
import re
from urllib.parse import urlsplit, urlunsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener
from xml.etree import ElementTree

DEST = Path('src/data/news.json')
# name, site, feed path, permitted article path, jackpots only
FEEDS = [
    ('CDC Gaming', 'cdcgaming.com', '/feed/', '/', False),
    ('Casino.org News', 'www.casino.org', '/news/feed/', '/news/', False),
    ('Indian Gaming', 'www.indiangaming.com', '/feed/', '/', False),
    ('Las Vegas Review-Journal', 'www.reviewjournal.com', '/tag/jackpots/feed/', '/', True),
    ('Station Casinos', 'www.stationcasinosblog.com', '/feed/', '/', True),
    ('The Resort at Summerlin', 'theresortatsummerlin.com', '/feed/', '/', True),
    ('KTNV Las Vegas', 'www.ktnv.com', '/index.rss', '/', True),
]
MAX_BYTES = 3_000_000
JACKPOT = re.compile(r'\b(?:jackpots?|hand[ -]?pays?|megabucks)\b', re.I)
SLOT = re.compile(r'\b(?:slots?|casino|video poker|wheel of fortune|dragon (?:cash|link)|lightning link|spooky link)\b', re.I)
PAYOUT = re.compile(r'\b(?:wins?|winner|won|hits?|lands?|scoops?|scores?|takes? home|pays?|paid|bags?|strikes?)\b', re.I)
GAMING = re.compile(r'\b(?:casinos?|gambling|slots?|gamers? tax|sports ?books?|sports ?betting|betting|poker|blackjack|roulette|baccarat|lotter(?:y|ies)|igaming|gaming (?:commission|regulat\w*|control|revenue|board|law|industry|tax\w*)|draftkings|fanduel|tribal gaming|iGaming|wagering|prediction markets?)\b', re.I)
EXCLUDE = re.compile(r'\b(?:promo(?:tion\w*)?|sponsored|advertorial|partner content|free (?:bet\w*|spin\w*|play)|bonus codes?|deposit bonus|no deposit|welcome offer|sign[- ]?up|odds|picks?|parlays?|predictions?|best (?:\w+ ){0,3}(?:casinos?|slots?|betting|sites?|sportsbooks?)|bet now|payday loans?|how to (?:play|win|bet)|claim your|giveaways?|enter to win|chance to win|crypto casinos?|affiliates?|winning numbers|coupons?|sweepstakes offers?)\b', re.I)
BAD_PATH = re.compile(r'/(?:affiliates?|bonuses|deals|promo\w*|go|offers|redirect|wp-admin|tag|category|author|feed|out|sponsored)(?:/|$)', re.I)


def same_site(url, host):
    parts = urlsplit(url)
    return parts.scheme == 'https' and parts.netloc.lower() in {host, host.removeprefix('www.'), 'www.' + host.removeprefix('www.')}


class SameSiteRedirects(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        if not same_site(newurl, urlsplit(req.full_url).hostname):
            raise ValueError('unexpected publisher redirect')
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def article_url(url, host, prefix):
    if len(url) > 600 or re.search(r'[\s\\<>"\x00-\x1f]', url) or not same_site(url, host):
        return None
    parts = urlsplit(url)
    if not parts.path.startswith(prefix) or parts.path == prefix or BAD_PATH.search(parts.path):
        return None
    # Only direct publisher permalinks, never ad, referral or tracking parameters.
    return urlunsplit(('https', parts.netloc.lower(), parts.path, '', ''))


def topic(title):
    if EXCLUDE.search(title):
        return None
    if JACKPOT.search(title) and (SLOT.search(title) or PAYOUT.search(title) or '$' in title):
        return 'jackpots'
    if SLOT.search(title) and PAYOUT.search(title) and re.search(r'\$[\d,.]+\s*(?:[km]\b|million|thousand)|\$\d{1,3},\d{3}', title, re.I):
        return 'jackpots'
    return 'gambling' if GAMING.search(title) else None


def parse_feed(raw, feed, now):
    source, host, _, prefix, only_wins = feed
    if len(raw) > MAX_BYTES or b'\x00' in raw or re.search(br'<!DOCTYPE|<!ENTITY', raw, re.I):
        raise ValueError('unsafe or oversized XML')
    root = ElementTree.fromstring(raw)
    items = root.findall('./channel/item')
    if not items:
        raise ValueError('empty or unexpected RSS')
    result = []
    for item in items[:100]:
        try:
            published = parsedate_to_datetime(item.findtext('pubDate') or '')
            if not published.tzinfo or not now - timedelta(days=45) <= published <= now:
                continue
            url = article_url((item.findtext('link') or '').strip(), host, prefix)
        except (TypeError, ValueError, OverflowError):
            continue
        title = ' '.join(unescape(item.findtext('title') or '').split())
        if not url or not 14 <= len(title) <= 180 or re.search(r'[<>\u202a-\u202e\u2066-\u2069]', title):
            continue
        category = topic(title)
        if not category or (only_wins and category != 'jackpots'):
            continue
        result.append(dict(category=category, title=title, source=source,
                           published=published.astimezone(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'), url=url))
    return result


def merge(previous, incoming):
    # Keep previously edited headlines for known URLs. A failed feed cannot empty a topic.
    unique, titles, urls = [], set(), set()
    for story in [*previous, *incoming]:
        key = re.sub(r'[^a-z0-9]', '', story['title'].lower())
        url = story['url'].rstrip('/')
        if url in urls or key in titles:
            continue
        urls.add(url)
        titles.add(key)
        unique.append(story)
    counts = {'jackpots': 0, 'gambling': 0}
    result = []
    for story in sorted(unique, key=lambda s: s['published'], reverse=True):
        kind = story['category']
        if counts[kind] < 12:
            result.append(story)
            counts[kind] += 1
    return result


def refresh():
    now = datetime.now(timezone.utc)
    stories, successes = [], 0
    opener = build_opener(SameSiteRedirects())
    for feed in FEEDS:
        source, host, path, _, _ = feed
        request = Request('https://' + host + path, headers={
            'User-Agent': 'SlotMaster316 RSS reader/1.0 (+https://theslotmaster316.com/contact)',
            'Accept': 'application/rss+xml, application/xml, text/xml',
        })
        try:
            with opener.open(request, timeout=12) as response:
                batch = parse_feed(response.read(MAX_BYTES + 1), feed, now)
            successes += 1
            stories.extend(batch)
            print(f'{source}: {len(batch)} matching headlines, {sum(s["category"] == "jackpots" for s in batch)} jackpots')
        except (OSError, ElementTree.ParseError, ValueError, LookupError) as exc:
            print(f'{source}: unavailable ({type(exc).__name__} {getattr(exc, "code", "")})')
    if not successes or not stories:
        raise SystemExit('No matching news retrieved. The last published list is unchanged.')
    previous = json.loads(DEST.read_text(encoding='utf-8'))
    current = merge(previous, stories)
    if previous != current:
        DEST.write_text(json.dumps(current, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'{len(current)} stories retained from {successes} responding feeds')


if __name__ == '__main__':
    refresh()
