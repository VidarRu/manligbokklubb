"""Skapar webbanpassade kopior av bilderna i bilder/ till bilder/webb/.

Originalen rörs inte. Kör om skriptet när du lagt till nya bilder:
    python3 verktyg/forbered_bilder.py
"""
import re
import shutil
import subprocess
import unicodedata
from pathlib import Path

from PIL import Image, ImageOps

ROT = Path(__file__).resolve().parent.parent
KALLOR = ["traffar", "ovrigt", "logga", "medlemmar"]
BILDTYPER = {".jpg", ".jpeg", ".png", ".jfif", ".webp"}
MAX_PX = 1600


def slug(text: str) -> str:
    text = text.lower().replace("å", "a").replace("ä", "a").replace("ö", "o")
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    text = text.replace("'", "")
    return re.sub(r"[^a-z0-9]+", "-", text).strip("-")


def spara_bild(kalla: Path, mal_mapp: Path) -> Path:
    im = ImageOps.exif_transpose(Image.open(kalla))
    im.thumbnail((MAX_PX, MAX_PX))
    har_alfa = im.mode in ("RGBA", "LA") and im.getextrema()[-1][0] < 255
    if har_alfa:
        mal = mal_mapp / f"{slug(kalla.stem)}.png"
        im.save(mal, optimize=True)
    else:
        mal = mal_mapp / f"{slug(kalla.stem)}.jpg"
        im.convert("RGB").save(mal, quality=78, optimize=True, progressive=True)
    return mal


def spara_poster(kalla: Path, mal_mapp: Path) -> Path:
    mal = mal_mapp / f"{slug(kalla.stem)}-poster.jpg"
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-ss", "1", "-i", str(kalla),
         "-frames:v", "1", "-q:v", "4", str(mal)],
        check=True,
    )
    return mal


def main() -> None:
    for mapp in KALLOR:
        mal_mapp = ROT / "bilder" / "webb" / mapp
        mal_mapp.mkdir(parents=True, exist_ok=True)
        for fil in sorted((ROT / "bilder" / mapp).iterdir()):
            typ = fil.suffix.lower()
            if typ in BILDTYPER:
                mal = spara_bild(fil, mal_mapp)
            elif typ == ".mp4":
                print(f"{spara_poster(fil, mal_mapp).relative_to(ROT)}")
                mal = mal_mapp / f"{slug(fil.stem)}.mp4"
                shutil.copyfile(fil, mal)
            elif typ == ".mp3":
                mal = mal_mapp / f"{slug(fil.stem)}.mp3"
                shutil.copyfile(fil, mal)
            else:
                continue
            print(f"{mal.relative_to(ROT)}  {mal.stat().st_size // 1024} kB")


if __name__ == "__main__":
    main()
