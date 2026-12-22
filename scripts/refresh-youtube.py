"""Refresh four homepage cards from public uploads. A bad feed leaves existing cards intact."""
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import sys
from urllib.request import Request, urlopen
from xml.etree import ElementTree
from zoneinfo import ZoneInfo

CHANNEL = 'UCSjQxRROT9kJIzTXDzDMnHw'
LIMIT = 2_000_000
NS = {'yt': 'http://www.youtube.com/xml/schemas/2015', 'a': 'http://www.w3.org/2005/Atom'}
CENTRAL = ZoneInfo('America/Chicago')
DEST = Path('src/data/streams.ts')
MARKER = "export const RECENT_STREAMS: StreamVideo[] = "


def cards(data, now, featured=None):
    if len(data) > LIMIT or b'<!DOCTYPE' in data or b'<!ENTITY' in data:
        raise ValueError('Unexpected feed format')
    root = ElementTree.fromstring(data)
    if root.findtext('yt:channelId', namespaces=NS) not in (CHANNEL, CHANNEL[2:]):
        raise ValueError('Unexpected YouTube channel')
    uploads = {}
    for entry in root.findall('a:entry', NS):
        if entry.findtext('yt:channelId', namespaces=NS) != CHANNEL:
            continue
        video = entry.findtext('yt:videoId', '', NS)
        title = ' '.join(entry.findtext('a:title', '', NS).split())
        if video == featured or not re.fullmatch(r'[0-9A-Za-z_-]{11}', video) or not 1 <= len(title) <= 200:
            continue
        try:
            date = datetime.fromisoformat(entry.findtext('a:published', '', NS).replace('Z','+00:00'))
        except ValueError:
            continue
        if date.tzinfo is None or date > now:
            continue
        uploads[video] = date, title
    if len(uploads) < 4:
        raise ValueError('Not enough valid uploads')
    return [
        dict(id=video, title=title, published=date.astimezone(CENTRAL).strftime('%b %d, %Y').replace(' 0', ' '))
        for video, (date, title) in sorted(uploads.items(), key=lambda v:v[1][0], reverse=True)[:4]
    ]


def refresh(data, date, path, featured=None):
    latest = cards(data, date, featured)
    original = path.read_text(encoding='utf8')
    prefix, marker, existing = original.partition(MARKER)
    if not marker or not re.fullmatch(r'\[.*\]\s*', existing, re.DOTALL):
        raise ValueError('Expected only a static array after RECENT_STREAMS declaration')
    last_date = re.search(r"""["']?published["']?:\s*["']([A-Z][a-z]{2} \d{1,2}, \d{4})["']""", existing)
    if not last_date or datetime.strptime(last_date[1], '%b %d, %Y') > datetime.strptime(latest[0]['published'], '%b %d, %Y'):
        raise ValueError('Unexpected or stale feed date')
    # JSON also parses as a TypeScript literal. Never interpolate upload metadata into executable code.
    text = prefix + marker + json.dumps(latest, ensure_ascii=True, indent=2) + '\n'
    if text != original:
        path.write_text(text, encoding='utf8')


def fetch():
    featured = re.search(r"FEATURED_STREAM\s*=\s*\{\s*id:\s*['\"]([\w-]{11})", Path('src/config.ts').read_text(encoding='utf8'))
    for endpoint in ('feeds', 'xml/feeds'):
        try:
            request = Request(f'https://www.youtube.com/{endpoint}/videos.xml?channel_id={CHANNEL}',
                              headers={'Accept':'application/atom+xml, application/xml'})
            with urlopen(request, timeout=20) as response:
                data = response.read(LIMIT + 1)
            refresh(data, datetime.now(timezone.utc), DEST, featured[1] if featured else None)
            return
        except (OSError, ElementTree.ParseError, ValueError) as exc:
            print(f'Could not refresh from {endpoint}: {type(exc).__name__}', file=sys.stderr)
    raise SystemExit('No valid feed received. Existing video cards were preserved.')


if __name__ == '__main__':
    fetch()
