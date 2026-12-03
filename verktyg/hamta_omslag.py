"""Hämtar bokomslag till bilder/bokomslag/<slug>.jpg.

ISBN hämtas från Libris; omslaget från Akademibokhandelns bildserver eller Open Library.
Kör: python3 verktyg/hamta_omslag.py "Titel|Författare" ...   (utan argument: alla i BOCKER)
"""
import io
import json
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
from forbered_bilder import slug  # noqa: E402

ROT = Path(__file__).resolve().parent.parent
MAL = ROT / "bilder" / "bokomslag"
UA = {"User-Agent": "Mozilla/5.0 (bokcirkel-omslag)"}


def hamta(url: str, accept: str = "*/*") -> bytes:
    req = urllib.request.Request(url, headers={**UA, "Accept": accept})
    return urllib.request.urlopen(req, timeout=25).read()


def isbn_fran_libris(titel: str, forfattare: str) -> list[str]:
    efternamn = forfattare.split()[-1].lower()
    q = urllib.parse.urlencode({"q": titel, "_limit": 60})
    data = json.loads(hamta(f"https://libris.kb.se/find.jsonld?{q}", "application/ld+json"))
    hittade = []
    for post in data.get("items", []):
        text = json.dumps(post, ensure_ascii=False)
        if efternamn not in text.lower():
            continue
        for isbn in re.findall(r'"value": ?"(97[89][\d-]{10,14})', text):
            isbn = isbn.replace("-", "")
            if len(isbn) == 13 and isbn not in hittade:
                hittade.append(isbn)
    return hittade


def prova_omslag(isbn: str) -> Image.Image | None:
    for url in (
        f"https://bilder.akademibokhandeln.se/images_akb/{isbn}_383/x",
        f"https://covers.openlibrary.org/b/isbn/{isbn}-L.jpg?default=false",
    ):
        try:
            data = hamta(url)
        except Exception:
            continue
        if len(data) < 6000:
            continue
        im = Image.open(io.BytesIO(data)).convert("RGB")
        if im.height > im.width * 1.1:
            return im
    return None


def hamta_omslag(titel: str, forfattare: str) -> str:
    mal = MAL / f"{slug(titel)}.jpg"
    if mal.exists():
        return f"finns redan {mal.name}"
    for isbn in isbn_fran_libris(titel, forfattare)[:15]:
        im = prova_omslag(isbn)
        if im:
            im.thumbnail((600, 600))
            im.save(mal, quality=82, optimize=True)
            return f"OK {mal.name} (ISBN {isbn})"
    return "SAKNAS"


if __name__ == "__main__":
    MAL.mkdir(parents=True, exist_ok=True)
    for arg in sys.argv[1:]:
        t, f = arg.split("|")
        try:
            print(t, "->", hamta_omslag(t, f), flush=True)
        except Exception as e:
            print(t, "-> FEL", e, flush=True)
