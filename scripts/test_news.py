import unittest
from datetime import datetime, timezone
from xml.sax.saxutils import escape
from refresh_news import FEEDS, MAX_BYTES, merge, parse_feed, topic

NOW = datetime(2026, 12, 21, 23, 0, tzinfo=timezone.utc)


def rss(title, url='https://cdcgaming.com/story/', date='Mon, 21 Dec 2026 14:13:00 -0800'):
    xml = f'<rss><channel><item><title>{escape(title)}</title><link>{escape(url)}</link><pubDate>{date}</pubDate></item></channel></rss>'
    return parse_feed(xml.encode(), FEEDS[0], NOW)


class News(unittest.TestCase):
    def test_topics(self):
        self.assertEqual(topic('A $90,000 slot jackpot hits downtown'), 'jackpots')
        self.assertEqual(topic('Casino player wins $700,000 on video poker'), 'jackpots')
        self.assertEqual(topic('Gaming commission approves casino expansion'), 'gambling')
        for title in ['Casino promo code and odds', 'Football scores', 'Sponsored slot jackpot',
                      'Best online casino sites today', 'A chance to win $1M casino jackpot']:
            self.assertIsNone(topic(title))

    def test_items(self):
        title = 'Casino &amp; hotel expansion gets approval'
        item = rss(title, 'https://cdcgaming.com/story/?utm_source=feed#tracking')[0]
        self.assertEqual(item['published'], '2026-12-21T22:13:00Z')
        self.assertEqual(item['title'], 'Casino & hotel expansion gets approval')
        self.assertEqual(item['url'], 'https://cdcgaming.com/story/')
        for url in ['javascript:alert(1)', 'https://cdcgaming.com.evil.com/story/', 'https://user@cdcgaming.com/a',
                    'https://cdcgaming.com/go/ad', 'http://cdcgaming.com/story/']:
            self.assertEqual(rss(title, url), [])
        for date in ['bad', 'Tue, 22 Dec 2026 08:00:00 GMT', 'Thu, 01 Jan 2026 02:00:00 GMT']:
            self.assertEqual(rss(title, date=date), [])
        self.assertFalse(rss('Casino </script> injected text'))
        for xml in (b'<!DOCTYPE rss><rss/>', b'x' * (MAX_BYTES + 1)):
            with self.assertRaises(ValueError):
                parse_feed(xml, FEEDS[0], NOW)

    def test_cache(self):
        a = rss('Casino slot jackpot hits in Vegas')
        b = rss('Casino hotel expansion gets approval')
        self.assertEqual(merge(a, []), a)
        self.assertEqual(merge(a, a + b), a)
        self.assertEqual(merge(a, [dict(a[0], url='https://cdcgaming.com/duplicate')]), a)
        many = [dict(b[0], title='Casino story ' + str(i), url='https://cdcgaming.com/' + str(i)) for i in range(30)]
        self.assertEqual(len(merge(a, many)), 13)


if __name__ == '__main__':
    unittest.main()
