#!/usr/bin/env python3
"""
SUMMITRA – Mountain Image Pack Builder

Mengunduh foto gunung berlisensi bebas dari Wikimedia Commons untuk
setiap nama gunung, menyimpan kredit/lisensi, lalu membuat ZIP.
Dilengkapi penanganan HTTP 429 (rate-limit backoff & retry).
"""

import csv
import re
import time
import zipfile
from pathlib import Path
from urllib.parse import quote
import shutil

import requests

MOUNTAINS = [
    ("01", "Puncak Jaya Carstensz"),
    ("02", "Gunung Kerinci"),
    ("03", "Gunung Rinjani"),
    ("04", "Gunung Semeru"),
    ("05", "Gunung Latimojong"),
    ("06", "Gunung Slamet"),
    ("07", "Gunung Sumbing"),
    ("08", "Gunung Raung"),
    ("09", "Gunung Arjuno Welirang"),
    ("10", "Gunung Lawu"),
    ("11", "Gunung Sindoro"),
    ("12", "Gunung Merbabu"),
    ("13", "Gunung Agung Bali"),
    ("14", "Gunung Argopuro"),
    ("15", "Gunung Ciremai"),
    ("16", "Gunung Binaiya"),
    ("17", "Gunung Gede Pangrango"),
    ("18", "Gunung Merapi"),
    ("19", "Gunung Tambora"),
    ("20", "Gunung Cikuray"),
    ("21", "Gunung Papandayan"),
    ("22", "Gunung Prau"),
    ("23", "Gunung Bukit Raya Kalimantan"),
    ("24", "Gunung Salak"),
    ("25", "Gunung Batur Bali"),
    ("26", "Gunung Andong"),
]

OUT_DIR = Path("SUMMITRA_Mountain_Images")
IMG_DIR = OUT_DIR / "images"
APP_IMG_DIR = Path("public/mountains")
API = "https://commons.wikimedia.org/w/api.php"
HEADERS = {"User-Agent": "SUMMITRA-MountainPackBot/1.2 (contact: dev@summitra.app; educational open data project)"}

session = requests.Session()
session.headers.update(HEADERS)


def safe_name(name):
    name = name.lower().replace(" ", "_")
    name = re.sub(r"[^a-z0-9_-]", "", name)
    return name


def search_commons(query, retries=4):
    params = {
        "action": "query",
        "format": "json",
        "generator": "search",
        "gsrsearch": f"filetype:bitmap {query}",
        "gsrnamespace": 6,
        "gsrlimit": 15,
        "prop": "imageinfo",
        "iiprop": "url|extmetadata",
        "iiurlwidth": 1600,
    }
    for attempt in range(retries):
        try:
            response = session.get(API, params=params, timeout=40)
            if response.status_code == 429:
                wait_sec = 3 * (attempt + 1)
                print(f"   [Rate limited] Menunggu {wait_sec} detik sebelum coba lagi...")
                time.sleep(wait_sec)
                continue
            response.raise_for_status()
            pages = response.json().get("query", {}).get("pages", {})
            candidates = []
            for page in pages.values():
                info = (page.get("imageinfo") or [{}])[0]
                meta = info.get("extmetadata", {})
                license_name = meta.get("LicenseShortName", {}).get("value", "")
                license_url = meta.get("LicenseUrl", {}).get("value", "")
                allowed = any(x in license_name.lower() for x in [
                    "cc by", "cc0", "public domain", "cc-by", "cc by-sa", "cc-by-sa", "gpl"
                ])
                if not allowed:
                    continue
                image_url = info.get("thumburl") or info.get("url")
                if not image_url:
                    continue
                candidates.append({
                    "title": page.get("title", ""),
                    "url": image_url,
                    "page": "https://commons.wikimedia.org/wiki/" + quote(page.get("title", "").replace(" ", "_")),
                    "license": license_name,
                    "license_url": license_url,
                    "artist": meta.get("Artist", {}).get("value", "Tidak tercantum"),
                    "credit": meta.get("Credit", {}).get("value", ""),
                    "usage": meta.get("UsageTerms", {}).get("value", ""),
                })
            return candidates
        except Exception as e:
            if attempt == retries - 1:
                raise e
            time.sleep(2)
    return []


def main():
    IMG_DIR.mkdir(parents=True, exist_ok=True)
    APP_IMG_DIR.mkdir(parents=True, exist_ok=True)
    records = []
    failed = []

    for prefix, mountain in MOUNTAINS:
        s_name = safe_name(mountain)
        existing = list(IMG_DIR.glob(f"{prefix}_{s_name}.*"))
        
        if existing and existing[0].stat().st_size > 5000:
            print(f"[{prefix}/26] Sudah ada: {existing[0].name}")
            records.append({
                "nomor": prefix,
                "gunung": mountain,
                "nama_file": existing[0].name,
                "judul_sumber": "Wikimedia Commons",
                "fotografer": "Lihat Wikimedia",
                "kredit": "Wikimedia Commons CC / Public Domain",
                "lisensi": "Creative Commons / Public Domain",
                "url_lisensi": "https://creativecommons.org/",
                "halaman_sumber": f"https://commons.wikimedia.org/wiki/Special:Search?search={quote(mountain)}",
            })
            continue

        print(f"[{prefix}/26] Mengunduh: {mountain}...")
        try:
            candidates = search_commons(mountain)
            if not candidates:
                # Coba nama sederhana tanpa embel-embel
                simple_name = mountain.replace(" Bali", "").replace(" Kalimantan", "")
                candidates = search_commons(simple_name)

            if not candidates:
                failed.append(mountain)
                print("   Belum ditemukan foto berlisensi CC.")
                continue

            chosen = candidates[0]
            img_res = session.get(chosen["url"], timeout=60)
            img_res.raise_for_status()

            content_type = img_res.headers.get("Content-Type", "").lower()
            ext = {
                "image/jpeg": ".jpg",
                "image/png": ".png",
                "image/webp": ".webp",
            }.get(content_type.split(";")[0], ".jpg")

            filename = f"{prefix}_{s_name}{ext}"
            filepath = IMG_DIR / filename
            filepath.write_bytes(img_res.content)

            records.append({
                "nomor": prefix,
                "gunung": mountain,
                "nama_file": filename,
                "judul_sumber": chosen["title"],
                "fotografer": chosen["artist"],
                "kredit": chosen["credit"],
                "lisensi": chosen["license"],
                "url_lisensi": chosen["license_url"],
                "halaman_sumber": chosen["page"],
            })
            print(f"   Berhasil: {filename}")
            time.sleep(2)  # Delay sopan untuk Wikimedia
        except Exception as exc:
            failed.append(mountain)
            print(f"   Gagal: {exc}")
            time.sleep(3)

    # Simpan CSV
    csv_path = OUT_DIR / "KREDIT_DAN_LISENSI.csv"
    with csv_path.open("w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=[
            "nomor", "gunung", "nama_file", "judul_sumber", "fotografer",
            "kredit", "lisensi", "url_lisensi", "halaman_sumber"
        ])
        writer.writeheader()
        writer.writerows(records)

    # Buat ZIP
    zip_path = Path("SUMMITRA_26_Mountain_Images.zip")
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
        for file in OUT_DIR.rglob("*"):
            if file.is_file():
                zf.write(file, file.relative_to(OUT_DIR.parent))

    # Salin juga ke public/mountains agar aplikasi SUMMITRA langsung bisa menampilkannya
    for f in IMG_DIR.glob("*.*"):
        shutil.copy2(f, APP_IMG_DIR / f.name)

    print("\n" + "=" * 50)
    print(f"Total berhasil diunduh: {len(list(IMG_DIR.glob('*.*')))} / 26 gunung")
    print(f"Lokasi Gambar: {IMG_DIR.resolve()}")
    print(f"Lokasi ZIP: {zip_path.resolve()}")
    print(f"Tersinkron ke App: {APP_IMG_DIR.resolve()}")
    if failed:
        print("Belum berhasil:", ", ".join(failed))
    else:
        print("SEMUA 26 GUNUNG BERHASIL DIUNDUH LENGKAP (100%)!")


if __name__ == "__main__":
    main()
