"""Refresh the local tee link table. No store credentials, purchases or uploads.

python3 scripts/refresh-tee-variants.py
python3 scripts/refresh-tee-variants.py --check
python3 scripts/refresh-tee-variants.py --offline catalog.json feed.xml --check
"""
import argparse
import gzip
import json
import tempfile
import xml.etree.ElementTree as ET
from decimal import Decimal
from pathlib import Path
from urllib.request import Request, urlopen
from uuid import UUID

SHOP = "https://shop.theslotmaster316.com"
DEST = Path(__file__).resolve().parents[1] / "src/data/teeVariants.json"
SIZES = ("S", "M", "L", "XL", "2XL", "3XL", "4XL")
COLORS = ("White", "Grey", "Black", "True Navy")
# Treat an unexpected deletion as a feed problem until reviewed against products.ts.
TEES = {
    "thumbdocking-t-shirt": (*COLORS, "Pepper"),
    "go-on-git-t-shirt": (*COLORS, "Moss"),
    "straight-to-comma-town-t-shirt": (*COLORS, "Pepper"),
    "worlds-goodest-slot-player-t-shirt": COLORS,
    "ten-spins-t-shirt": (*COLORS, "Pepper"),
    "the-slot-master-316-casino-crew-t-shirt": (*COLORS, "Pepper"),
    "build-back-gooder": COLORS,
}


def read(path, source):
    if path:
        data = Path(path).read_bytes()
    else:
        request = Request(SHOP + source, headers={
            "User-Agent": "SlotMaster316-CatalogCheck/1.0 (+https://theslotmaster316.com/)",
            "Accept-Encoding": "gzip",
            "Accept": "application/json" if source.endswith(".json") else "application/rss+xml, application/xml, text/xml",
        })
        with urlopen(request, timeout=20) as response:
            data = response.read()
    return gzip.decompress(data) if data.startswith(b"\x1f\x8b") else data


def index(rows, key):
    result = {}
    for row in rows:
        if row[key] in result:
            raise ValueError(f"Duplicate {key}: {row[key]}")
        result[row[key]] = row
    return result


def build(catalog, feed):
    products = index(json.loads(catalog)["products"], "handle")
    items = index(({child.tag.split("}")[-1]: child.text for child in node}
                   for node in ET.fromstring(feed).findall("./channel/item")), "id")
    result = {}
    for slug, colors in TEES.items():
        product = products[slug]
        if product["available"] is not True or product["url"] != "/products/" + slug:
            raise ValueError(f"Unavailable or unexpected product URL for {slug}")
        variants = index(product["variants"], "title")
        url = SHOP + product["url"]
        if ({v["id"] for v in variants.values()} !=
                {i["id"] for i in items.values() if i["link"] == url}):
            raise ValueError(f"Different sets of variants for {slug}")
        result[slug] = {}
        for color in colors:
            result[slug][color] = {}
            for size in SIZES:
                variant = variants[f"{color}, {size}"]
                key = str(UUID(variant["id"]))
                item = items[key]
                cents = variant["price"]["cents"]
                amount, currency = item["price"].split()
                if not (item["link"] == url and item["item_group_id"] == product["id"]
                        and item["color"] == color and item["size"] == size
                        and item["availability"] == "in stock"
                        and currency == variant["price"]["currency_iso"] == "USD"
                        and type(cents) is int and cents > 0 and Decimal(amount) * 100 == cents):
                    raise ValueError(f"Feed mismatch or unavailable: {slug}, {color}, {size}")
                result[slug][color][size] = {"id": key, "cents": cents}
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--offline", nargs=2, metavar=("CATALOG", "FEED"))
    parser.add_argument("--check", action="store_true", help="Compare without writing")
    args = parser.parse_args()
    catalog, feed = args.offline or (None, None)
    data = build(read(catalog, "/collections/all.json"),
                 read(feed, "/.well-known/merchant-center/rss.xml"))
    content = json.dumps(data, indent=2) + "\n"
    if args.check:
        if DEST.read_text(encoding="utf8") != content:
            raise SystemExit("Variant index has changed. Review and refresh before shipping.")
    else:
        with tempfile.NamedTemporaryFile("w", dir=DEST.parent, delete=False, encoding="utf8") as f:
            tmp = Path(f.name)
            f.write(content)
        tmp.chmod(0o644)
        tmp.replace(DEST)
    count = sum(len(sizes) for tee in data.values() for sizes in tee.values())
    print(f"Validated {count} size and color combinations across {len(data)} tees.")


if __name__ == "__main__":
    main()
