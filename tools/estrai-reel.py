#!/usr/bin/env python3
"""Raccoglie il materiale dei reel di un creator per trovare i posti citati.

Uso:
    APIFY_TOKEN=... python3 tools/estrai-reel.py tomassshill [--limite 200]

Passi:
 1. scarica i post del profilo con l'actor Apify apidojo/instagram-scraper
    (didascalia, tag posizione, link al video);
 2. per ogni video: scarica il file, trascrive l'audio (faster-whisper, italiano)
    ed estrae alcuni fotogrammi per leggere insegne, menu, scontrini.

Risultato in lavoro/<handle>/: posts.json, e per ogni post <code>/ con
trascrizione.txt e frame-*.jpg. La lista dei posti da approvare si costruisce
poi da questo materiale (i casi incerti restano "da verificare").
"""
import argparse
import json
import os
import subprocess
import sys
import urllib.request
from pathlib import Path

ACTOR = "apidojo~instagram-scraper"


def scarica_post(handle, limite, token):
    url = (f"https://api.apify.com/v2/acts/{ACTOR}/run-sync-get-dataset-items"
           f"?token={token}")
    corpo = json.dumps({
        "startUrls": [f"https://www.instagram.com/{handle}/",
                      f"https://www.instagram.com/{handle}/reels"],
        "resultsLimit": limite,
    }).encode()
    req = urllib.request.Request(url, data=corpo,
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=600) as r:
        return json.load(r)


def scarica(url, dest):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=120) as r, open(dest, "wb") as f:
        f.write(r.read())


def fotogrammi(video, cartella, n=6):
    durata = float(subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", str(video)], capture_output=True, text=True
    ).stdout.strip() or 0)
    for i in range(n):
        t = durata * (i + 0.5) / n
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}",
                        "-i", str(video), "-frames:v", "1", "-vf",
                        "scale=540:-2", "-q:v", "4",
                        str(cartella / f"frame-{i + 1}.jpg")], check=False)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("handle")
    p.add_argument("--limite", type=int, default=200)
    p.add_argument("--modello", default="small")
    a = p.parse_args()

    base = Path("lavoro") / a.handle
    base.mkdir(parents=True, exist_ok=True)
    fposts = base / "posts.json"
    if fposts.exists():
        posts = json.loads(fposts.read_text())
    else:
        token = os.environ.get("APIFY_TOKEN")
        if not token:
            sys.exit("Manca APIFY_TOKEN nell'ambiente.")
        posts = scarica_post(a.handle, a.limite, token)
        fposts.write_text(json.dumps(posts, ensure_ascii=False, indent=1))
    print(f"{len(posts)} post")

    from faster_whisper import WhisperModel
    modello = WhisperModel(a.modello, device="cpu", compute_type="int8")

    for post in posts:
        code = post.get("code") or post.get("id")
        video = (post.get("video") or {}).get("url")
        if not video:
            continue
        cart = base / code
        cart.mkdir(exist_ok=True)
        if (cart / "trascrizione.txt").exists():
            continue
        mp4 = cart / "video.mp4"
        try:
            scarica(video, mp4)
        except Exception as e:  # link scaduto o bloccato: si segna e si va avanti
            (cart / "errore.txt").write_text(str(e))
            continue
        fotogrammi(mp4, cart)
        segmenti, _ = modello.transcribe(str(mp4), language="it")
        (cart / "trascrizione.txt").write_text(
            " ".join(s.text.strip() for s in segmenti))
        mp4.unlink()
        print("ok", code)


if __name__ == "__main__":
    main()
