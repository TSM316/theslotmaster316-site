import importlib.util
from datetime import datetime, timezone
from io import BytesIO
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.error import HTTPError
from urllib.request import Request
import unittest
from unittest.mock import patch

SPEC = importlib.util.spec_from_file_location('refresh_youtube', Path(__file__).with_name('refresh-youtube.py'))
youtube = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(youtube)

NOW = datetime(2026, 12, 25, 21, 0, tzinfo=timezone.utc)
FEATURED = 'qXC_8PIus04'
CHANNEL = youtube.CHANNEL
PLACEHOLDER = b'''<?xml version="1.0" encoding="utf-8"?>
<!-- static PubSubHubbub topic -->
<feed xmlns="http://www.w3.org/2005/Atom">
  <link rel="hub" href="http://pubsubhubbub.appspot.com"/>
  <title>YouTube video feed</title>
</feed>
'''
STREAMS = '''export type StreamVideo = {
  id: string
  title: string
  published: string
}

export const RECENT_STREAMS: StreamVideo[] = [
  {
    "id": "DcXIsh_gpQU",
    "title": "Dragon Cash Free Games Bonus - Full Screen of Wilds and a $85.50 Final Spin",
    "published": "Dec 24, 2026"
  },
  {
    "id": "SBLpY3RdrcI",
    "title": "$780 Dragon Cash Bonus and a $617.73 Lightning Link Major Jackpot",
    "published": "Dec 23, 2026"
  },
  {
    "id": "Optq5k6hx2Q",
    "title": "Cash Machine $1 Slot Ten Spin Challenge - 1-5-5 Hit on Max Bet",
    "published": "Dec 23, 2026"
  },
  {
    "id": "Q5RLfijEykE",
    "title": "22 Day Live: The Hunt For The MAJOR JACKPOT Continues!",
    "published": "Dec 22, 2026"
  }
]
'''


def atom(entries, channel=CHANNEL):
    items = []
    for video, title, published in entries:
        items.append(
            '<entry>'
            f'<yt:videoId>{video}</yt:videoId>'
            f'<yt:channelId>{channel}</yt:channelId>'
            f'<title>{title}</title>'
            f'<published>{published}</published>'
            '</entry>'
        )
    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>'
        '<feed xmlns:yt="http://www.youtube.com/xml/schemas/2015" xmlns="http://www.w3.org/2005/Atom">'
        f'<yt:channelId>{channel}</yt:channelId>'
        + ''.join(items)
        + '</feed>'
    )
    return xml.encode()


FEED = atom([
    ('NN1p7IqhYmI', 'Latest Dragon Cash short', '2026-12-25T18:00:27+00:00'),
    ('DcXIsh_gpQU', 'Dragon Cash Free Games Bonus', '2026-12-24T18:00:35+00:00'),
    ('SBLpY3RdrcI', 'Lightning Link Major Jackpot', '2026-12-24T03:00:05+00:00'),
    ('Optq5k6hx2Q', 'Cash Machine Ten Spin Challenge', '2026-12-23T18:00:37+00:00'),
    ('Q5RLfijEykE', 'Hunt For The MAJOR JACKPOT', '2026-12-23T05:14:21+00:00'),
    (FEATURED, 'Featured replay', '2026-12-21T03:00:00+00:00'),
])


def playlist_page(videos):
    lockups = []
    for video, title, ago in videos:
        lockups.append({
            'lockupViewModel': {
                'contentId': video,
                'metadata': {
                    'lockupMetadataViewModel': {
                        'title': {'content': title},
                        'metadata': {
                            'contentMetadataViewModel': {
                                'metadataRows': [{
                                    'metadataParts': [{
                                        'text': {'content': ago},
                                        'accessibilityLabel': ago,
                                    }]
                                }]
                            }
                        },
                    }
                },
            }
        })
    payload = {'contents': lockups, 'channelId': CHANNEL, 'playlistId': youtube.UPLOADS}
    return f'<html>var ytInitialData = {youtube.json.dumps(payload)};</script></html>'


class FakeResponse:
    def __init__(self, data):
        self.data = data

    def read(self, _limit):
        return self.data

    def __enter__(self):
        return self

    def __exit__(self, *_args):
        return False


class YoutubeRefresh(unittest.TestCase):
    def test_cards_skip_featured_and_keep_newest_four(self):
        latest = youtube.cards(FEED, NOW, FEATURED)
        self.assertEqual([item['id'] for item in latest], [
            'NN1p7IqhYmI', 'DcXIsh_gpQU', 'SBLpY3RdrcI', 'Optq5k6hx2Q',
        ])
        self.assertEqual(latest[0]['published'], 'Dec 25, 2026')

    def test_placeholder_feed_is_rejected(self):
        with self.assertRaises(ValueError):
            youtube.cards(PLACEHOLDER, NOW, FEATURED)

    def test_playlist_page_reads_lockups(self):
        page = playlist_page([
            ('NN1p7IqhYmI', 'Latest Dragon Cash short', '3h ago'),
            ('DcXIsh_gpQU', 'Dragon Cash Free Games Bonus', '1d ago'),
            ('SBLpY3RdrcI', 'Lightning Link Major Jackpot', '1d ago'),
            ('Optq5k6hx2Q', 'Cash Machine Ten Spin Challenge', '2d ago'),
        ])
        uploads = youtube.lockup_uploads(page, NOW)
        self.assertEqual([item[0] for item in uploads[:4]], [
            'NN1p7IqhYmI', 'DcXIsh_gpQU', 'SBLpY3RdrcI', 'Optq5k6hx2Q',
        ])
        self.assertEqual(youtube.watch_date('{"dateText":{"simpleText":"Dec 25, 2026"}}'), 'Dec 25, 2026')

    def test_retries_transient_http_errors(self):
        calls = {'count': 0}

        def opener(request, timeout=20):
            calls['count'] += 1
            if calls['count'] == 1:
                raise HTTPError(request.full_url, 503, 'unavailable', hdrs=None, fp=BytesIO())
            return FakeResponse(FEED)

        data = youtube.download('https://www.youtube.com/feeds/videos.xml?channel_id=' + CHANNEL,
                                youtube.FEED_HEADERS, youtube.LIMIT, opener, sleeper=lambda _delay: None)
        self.assertEqual(data, FEED)
        self.assertEqual(calls['count'], 2)

    def test_refresh_falls_back_to_playlist_page(self):
        pages = {
            'https://www.youtube.com/playlist?list=' + youtube.UPLOADS: playlist_page([
                ('NN1p7IqhYmI', 'Latest Dragon Cash short', '3h ago'),
                ('DcXIsh_gpQU', 'Dragon Cash Free Games Bonus', '1d ago'),
                ('SBLpY3RdrcI', 'Lightning Link Major Jackpot', '1d ago'),
                ('Optq5k6hx2Q', 'Cash Machine Ten Spin Challenge', '2d ago'),
            ]).encode(),
            'https://www.youtube.com/watch?v=NN1p7IqhYmI': b'{"dateText":{"simpleText":"Dec 25, 2026"}}',
            'https://www.youtube.com/watch?v=DcXIsh_gpQU': b'{"dateText":{"simpleText":"Dec 24, 2026"}}',
            'https://www.youtube.com/watch?v=SBLpY3RdrcI': b'{"dateText":{"simpleText":"Dec 23, 2026"}}',
            'https://www.youtube.com/watch?v=Optq5k6hx2Q': b'{"dateText":{"simpleText":"Dec 23, 2026"}}',
        }

        def opener(request, timeout=20):
            url = request.full_url if isinstance(request, Request) else request
            if 'feeds/videos.xml' in url:
                raise HTTPError(url, 404, 'missing', hdrs=None, fp=BytesIO())
            return FakeResponse(pages[url])

        with TemporaryDirectory() as folder:
            dest = Path(folder) / 'streams.ts'
            dest.write_text(STREAMS, encoding='utf8')
            with patch.object(youtube, 'featured_id', return_value=FEATURED):
                self.assertEqual(youtube.fetch(opener, sleeper=lambda _delay: None, now=NOW, dest=dest), 0)
            self.assertIn('NN1p7IqhYmI', dest.read_text(encoding='utf8'))

    def test_transient_outage_preserves_cards_and_succeeds(self):
        def opener(request, timeout=20):
            url = request.full_url if isinstance(request, Request) else request
            raise HTTPError(url, 503, 'unavailable', hdrs=None, fp=BytesIO())

        with TemporaryDirectory() as folder:
            dest = Path(folder) / 'streams.ts'
            dest.write_text(STREAMS, encoding='utf8')
            with patch.object(youtube, 'featured_id', return_value=FEATURED):
                self.assertEqual(youtube.fetch(opener, sleeper=lambda _delay: None, now=NOW, dest=dest), 0)
            self.assertEqual(dest.read_text(encoding='utf8'), STREAMS)

    def test_broken_local_cards_still_fail(self):
        def opener(request, timeout=20):
            return FakeResponse(FEED)

        with TemporaryDirectory() as folder:
            dest = Path(folder) / 'streams.ts'
            dest.write_text('export const RECENT_STREAMS = broken\n', encoding='utf8')
            with patch.object(youtube, 'featured_id', return_value=FEATURED):
                with self.assertRaises(youtube.LocalCardError):
                    youtube.fetch(opener, sleeper=lambda _delay: None, now=NOW, dest=dest)


if __name__ == '__main__':
    unittest.main()
