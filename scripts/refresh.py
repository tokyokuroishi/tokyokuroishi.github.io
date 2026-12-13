"""Build dated, static FRB widgets in all three languages using Python 3.10+."""
import re
import sys
import xml.etree.ElementTree as ET
from datetime import datetime
from email.utils import parsedate_to_datetime
from html import escape
from pathlib import Path
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
FED = "https://www.federalreserve.gov"
FX = FED + "/releases/h10/current/"
RSS = FED + "/feeds/press_monetary.xml"


def read(url):
    req = Request(url, headers={"User-Agent": "LongHorizon/1.0 (https://tokyokuroishi.github.io/)"})
    with urlopen(req, timeout=20) as response:
        return response.read(2_000_000).decode("utf-8-sig")


def rates(source):
    release = re.search(r"Release Date:\s*([A-Za-z]+ \d+, \d{4})", source)[1]
    date = datetime.strptime(release, "%B %d, %Y").date()
    dates = re.findall(r'<th id="a[3-7]">\s*([A-Za-z]+)\.?\s+(\d+)\s*</th>', source)
    if len(dates) != 5:
        raise ValueError("unexpected H.10 header")

    def row(country):
        values = re.search(r">\s*" + country + r"\s*</th>(.*?)</tr>", source, re.S)[1]
        cells = re.findall(r"<td[^>]*>([^<]+)</td>", values)
        if len(cells) != 6:
            raise ValueError("unexpected H.10 row")
        return [v.strip() for v in cells[1:]]

    rows = []
    for (month, day), yen, won in zip(dates, row("JAPAN"), row("SOUTH KOREA")):
        if not all(re.fullmatch(r"\d{1,6}\.\d{2,6}", v) and float(v) > 0 for v in (yen, won)):
            continue  # holiday
        m = datetime.strptime(month[:3], "%b").month
        obs = date.replace(year=date.year - int(m > date.month), month=m, day=int(day))
        if not 0 <= (date - obs).days <= 14:
            raise ValueError("unexpected observation date")
        rows.append(f"<tr><td>{obs}</td><td>{float(yen):,.2f}</td><td>{float(won):,.2f}</td></tr>")
    if not rows:
        raise ValueError("no observations")
    observations = "\n      ".join(rows[::-1])
    for heading, label, day in [
        ("Exchange rates per US dollar", "Released", "Observation"),
        ("1米ドルあたりの為替レート", "公表日", "観測日"),
        ("미국 1달러당 환율", "발표일", "관측일"),
    ]:
        yield f"""<h3 class="mt-3">{heading}</h3>
<p class="small">{label} · {date} · <a href="{FX}">Federal Reserve H.10</a></p>
<div class="table-wrap">
  <table>
    <thead><tr><th>{day}</th><th>JPY</th><th>KRW</th></tr></thead>
    <tbody>
      {observations}
    </tbody>
  </table>
</div>"""


def releases(source):
    items = []
    for item in ET.fromstring(source).findall("./channel/item"):
        link = item.findtext("link", "").strip()
        if not re.fullmatch(re.escape(FED) + r"/newsevents/pressreleases/monetary\d{8}[a-z]\.htm", link):
            continue
        day = parsedate_to_datetime(item.findtext("pubDate")).date()
        title = escape(item.findtext("title", "").strip())
        if title:
            items.append(f'<li><time>{day}</time> · <a lang="en" href="{link}">{title}</a></li>')
    if not items:
        raise ValueError("empty monetary policy feed")
    for heading in ["Federal Reserve announcements", "米FRBの発表（英語）", "미 연준 발표 자료(영어)"]:
        yield f'<h3 class="mt-3">{heading}</h3>\n<ul>\n  ' + "\n  ".join(items[:3]) + "\n</ul>"


def update(page, marker, blocks):
    start, end = f"<!-- {marker}:start -->", f"<!-- {marker}:end -->"
    changes = {}
    for lang, block in zip(("", "ja", "ko"), blocks, strict=True):
        path = ROOT / lang / page
        left, rest = path.read_text().split(start)
        _, right = rest.split(end)
        body = "\n".join("      " + line for line in block.splitlines())
        changes[path] = left + start + "\n" + body + "\n      " + end + right
    for path, html in changes.items():
        path.write_text(html)


if __name__ == "__main__":
    failed = False
    for url, parser, page, marker in [(FX, rates, "markets.html", "FX"), (RSS, releases, "economy.html", "FED")]:
        try:
            update(page, marker, parser(read(url)))
        except Exception as exc:
            print(f"::warning::Using bundled {marker} snapshot ({type(exc).__name__})")
            failed = True
    if failed and "--strict" in sys.argv:
        sys.exit(1)
