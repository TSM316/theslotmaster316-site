"""Refresh four homepage cards from public uploads. A bad feed leaves existing cards intact."""
from datetime import datetime, timedelta, timezone
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen
from xml.etree import ElementTree
from zoneinfo import ZoneInfo
import json
from pathlib import Path
import random
import re
import sys
import time

CHANNEL = 'UCSjQxRROT9kJIzTXDzDMnHw'
UPLOADS = 'UU' + CHANNEL[2:]
LIMIT = 2_000_000
PAGE_LIMIT = 4_000_000
NS = {'yt': 'http://www.youtube.com/xml/schemas/2015', 'a': 'http://www.w3.org/2005/Atom'}
CENTRAL = ZoneInfo('America/Chicago')
DEST = Path('src/data/streams.ts')
MARKER = "export const RECENT_STREAMS: StreamVideo[] = "
ATTEMPTS = 3
TRANSIENT_HTTP = {404, 408, 425, 429, 500, 502, 503, 504}
FEED_HEADERS = {
    'User-Agent': 'SlotMaster316 RSS reader/1.0 (+https://theslotmaster316.com/contact)',
    'Accept': 'application/atom+xml, application/xml, text/xml',
}
PAGE_HEADERS = {
    'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml',
    'Accept-Language': 'en-US,en;q=0.9',
}
WATCH_DATE = re.compile(r'"dateText":\{"simpleText":"([A-Z][a-z]{2} \d{1,2}, \d{4})"\}')
RELATIVE = re.compile(
    r'(\d+)\s*(second|minute|hour|day|week|month|year|sec|min|hr|[smhdwy])s?\s+ago',
    re.I,
)
CARD_DATE = re.compile(r"""["']?published["']?:\s*["']([A-Z][a-z]{2} \d{1,2}, \d{4})["']""")
VIDEO_ID = re.compile(r'[0-9A-Za-z_-]{11}')


class LocalCardError(ValueError):
    """The saved homepage cards or featured config cannot be updated safely."""


def card_date(date):
    return date.astimezone(CENTRAL).strftime('%b %d, %Y').replace(' 0', ' ')


def parse_card_date(value):
    return datetime.strptime(value.replace(' 0', ' '), '%b %d, %Y')


def newest_cards(uploads, featured=None):
    chosen = [
        dict(id=video, title=title, published=card_date(date) if isinstance(date, datetime) else date)
        for video, (date, title) in sorted(
            ((video, item) for video, item in uploads.items() if video != featured),
            key=lambda item: item[1][0] if isinstance(item[1][0], datetime) else parse_card_date(item[1][0]),
            reverse=True,
        )
    ]
    if len(chosen) < 4:
        raise ValueError('Not enough valid uploads')
    return chosen[:4]


def cards(data, now, featured=None):
    if len(data) > LIMIT or b'<!DOCTYPE' in data or b'<!ENTITY' in data:
        raise ValueError('Unexpected feed format')
    root = ElementTree.fromstring(data)
    channel = root.findtext('yt:channelId', namespaces=NS)
    if channel not in (CHANNEL, CHANNEL[2:]):
        raise ValueError('Unexpected YouTube channel')
    uploads = {}
    for entry in root.findall('a:entry', NS):
        if entry.findtext('yt:channelId', namespaces=NS) != CHANNEL:
            continue
        video = entry.findtext('yt:videoId', '', NS)
        title = ' '.join(entry.findtext('a:title', '', NS).split())
        if not VIDEO_ID.fullmatch(video) or not 1 <= len(title) <= 200:
            continue
        try:
            date = datetime.fromisoformat(entry.findtext('a:published', '', NS).replace('Z', '+00:00'))
        except ValueError:
            continue
        if date.tzinfo is None or date > now:
            continue
        uploads[video] = date, title
    return newest_cards(uploads, featured)


def initial_data(page):
    marker = 'var ytInitialData = '
    start = page.find(marker)
    if start < 0:
        raise ValueError('Missing ytInitialData')
    data, _ = json.JSONDecoder().raw_decode(page, start + len(marker))
    if not isinstance(data, dict):
        raise ValueError('Unexpected ytInitialData')
    return data


def relative_date(text, now):
    match = RELATIVE.search(text or '')
    if not match:
        return None
    amount = int(match[1])
    unit = match[2].lower()
    delta = {
        's': timedelta(seconds=amount), 'sec': timedelta(seconds=amount), 'second': timedelta(seconds=amount),
        'm': timedelta(minutes=amount), 'min': timedelta(minutes=amount), 'minute': timedelta(minutes=amount),
        'h': timedelta(hours=amount), 'hr': timedelta(hours=amount), 'hour': timedelta(hours=amount),
        'd': timedelta(days=amount), 'day': timedelta(days=amount),
        'w': timedelta(weeks=amount), 'week': timedelta(weeks=amount),
        'mo': timedelta(days=30 * amount), 'month': timedelta(days=30 * amount),
        'y': timedelta(days=365 * amount), 'year': timedelta(days=365 * amount),
    }.get(unit)
    return None if delta is None else now - delta


def lockup_uploads(page, now):
    if CHANNEL not in page and UPLOADS not in page:
        raise ValueError('Unexpected YouTube channel')
    uploads = []

    def walk(obj):
        if isinstance(obj, dict):
            lockup = obj.get('lockupViewModel')
            if isinstance(lockup, dict):
                video = lockup.get('contentId', '')
                title = ' '.join(
                    str(lockup.get('metadata', {}).get('lockupMetadataViewModel', {}).get('title', {}).get('content', '')).split()
                )
                published = None
                rows = (
                    lockup.get('metadata', {})
                    .get('lockupMetadataViewModel', {})
                    .get('metadata', {})
                    .get('contentMetadataViewModel', {})
                    .get('metadataRows', [])
                )
                for row in rows if isinstance(rows, list) else []:
                    for part in row.get('metadataParts', []) if isinstance(row, dict) else []:
                        text = part.get('text', {}).get('content', '') if isinstance(part, dict) else ''
                        published = published or relative_date(text, now) or relative_date(part.get('accessibilityLabel', ''), now)
                if VIDEO_ID.fullmatch(video) and 1 <= len(title) <= 200:
                    uploads.append((video, title, published))
            for value in obj.values():
                walk(value)
        elif isinstance(obj, list):
            for value in obj:
                walk(value)

    walk(initial_data(page))
    if len(uploads) < 4:
        raise ValueError('Not enough playlist uploads')
    return uploads


def watch_date(page):
    match = WATCH_DATE.search(page)
    if not match:
        raise ValueError('Missing watch page date')
    return match[1].replace(' 0', ' ')


def download(url, headers, limit, opener=urlopen, sleeper=time.sleep):
    last_error = None
    for attempt in range(1, ATTEMPTS + 1):
        try:
            request = Request(url, headers=headers)
            with opener(request, timeout=20) as response:
                data = response.read(limit + 1)
            if len(data) > limit:
                raise ValueError('Unexpected response size')
            return data
        except HTTPError as exc:
            last_error = exc
            retry = exc.code in TRANSIENT_HTTP and attempt < ATTEMPTS
            print(f'{url} attempt {attempt}/{ATTEMPTS}: HTTP {exc.code}', file=sys.stderr)
            exc.close()
            if not retry:
                raise
        except (URLError, TimeoutError, OSError) as exc:
            last_error = exc
            print(f'{url} attempt {attempt}/{ATTEMPTS}: {type(exc).__name__}', file=sys.stderr)
            if attempt == ATTEMPTS:
                raise
        if attempt < ATTEMPTS:
            sleeper((2 ** (attempt - 1)) + random.random())
    raise last_error


def rss_cards(url, now, featured, opener=urlopen, sleeper=time.sleep):
    return cards(download(url, FEED_HEADERS, LIMIT, opener, sleeper), now, featured)


def page_cards(now, featured, opener=urlopen, sleeper=time.sleep):
    page = download(
        f'https://www.youtube.com/playlist?list={UPLOADS}',
        PAGE_HEADERS,
        PAGE_LIMIT,
        opener,
        sleeper,
    ).decode('utf8')
    uploads = {}
    for video, title, relative in lockup_uploads(page, now):
        if video == featured or video in uploads:
            continue
        published = None
        try:
            watch = download(
                f'https://www.youtube.com/watch?v={video}',
                PAGE_HEADERS,
                PAGE_LIMIT,
                opener,
                sleeper,
            ).decode('utf8')
            published = watch_date(watch)
        except (OSError, ValueError, UnicodeDecodeError) as exc:
            print(f'Watch page date unavailable for {video}: {type(exc).__name__}', file=sys.stderr)
            if relative is not None:
                published = card_date(relative)
        if published:
            uploads[video] = published, title
        if len(uploads) >= 4:
            break
    return newest_cards(uploads, featured)


def write_cards(latest, path):
    original = path.read_text(encoding='utf8')
    prefix, marker, existing = original.partition(MARKER)
    if not marker or not re.fullmatch(r'\[.*\]\s*', existing, re.DOTALL):
        raise LocalCardError('Expected only a static array after RECENT_STREAMS declaration')
    last_date = CARD_DATE.search(existing)
    if not last_date:
        raise LocalCardError('Unexpected or stale feed date')
    if parse_card_date(last_date[1]) > parse_card_date(latest[0]['published']):
        raise ValueError('Unexpected or stale feed date')
    # JSON also parses as a TypeScript literal. Never interpolate upload metadata into executable code.
    text = prefix + marker + json.dumps(latest, ensure_ascii=True, indent=2) + '\n'
    if text != original:
        path.write_text(text, encoding='utf8')
        print(f'Updated {path} with {latest[0]["id"]}')
    else:
        print(f'{path} already matches the latest uploads')


def featured_id(path=Path('src/config.ts')):
    match = re.search(r"FEATURED_STREAM\s*=\s*\{\s*id:\s*['\"]([\w-]{11})", path.read_text(encoding='utf8'))
    return match[1] if match else None


def refresh(data, date, path, featured=None):
    write_cards(cards(data, date, featured), path)


def fetch(opener=urlopen, sleeper=time.sleep, now=None, dest=DEST):
    now = now or datetime.now(timezone.utc)
    featured = featured_id()
    sources = (
        ('channel RSS', lambda: rss_cards(
            f'https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL}', now, featured, opener, sleeper
        )),
        ('uploads RSS', lambda: rss_cards(
            f'https://www.youtube.com/feeds/videos.xml?playlist_id={UPLOADS}', now, featured, opener, sleeper
        )),
        ('uploads playlist page', lambda: page_cards(now, featured, opener, sleeper)),
    )
    errors = []
    for name, loader in sources:
        try:
            write_cards(loader(), dest)
            print(f'Refreshed homepage video cards from {name}')
            return 0
        except LocalCardError:
            raise
        except (OSError, ElementTree.ParseError, ValueError, UnicodeDecodeError, json.JSONDecodeError) as exc:
            detail = f'HTTP {exc.code}' if isinstance(exc, HTTPError) else type(exc).__name__
            errors.append(f'{name}: {detail}')
            print(f'Could not refresh from {name}: {detail}', file=sys.stderr)
    print('No valid YouTube uploads received. Existing video cards were preserved.', file=sys.stderr)
    for error in errors:
        print(error, file=sys.stderr)
    print('::warning::YouTube uploads were unavailable after retries. Existing homepage video cards were preserved.')
    return 0


if __name__ == '__main__':
    try:
        raise SystemExit(fetch())
    except LocalCardError as exc:
        raise SystemExit(str(exc)) from exc
