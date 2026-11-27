"""ElevenLabs TTS + kelime zamanlamaları.

Kullanım:
  python -I araclar/tts.py <voice_id> "<metin>" <cikti.mp3> [--model eleven_multilingual_v2] [--speed 1.0] [--stability 0.4]

Çıktı: <cikti.mp3> ve <cikti>.words.json  ([{"w": "kelime", "s": başlangıç_sn, "e": bitiş_sn}, ...])
API anahtarı proje kökündeki .env dosyasından (ELEVENLABS_API_KEY) okunur.
"""
import base64
import json
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def key():
    for line in (ROOT / ".env").read_text(encoding="utf-8").splitlines():
        if line.strip().startswith("ELEVENLABS_API_KEY"):
            return line.split("=", 1)[1].strip().strip('"').strip("'")
    raise SystemExit("ELEVENLABS_API_KEY bulunamadı")


def words_from_alignment(al):
    chars, starts, ends = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
    out, cur, s = [], "", None
    for c, a, b in zip(chars, starts, ends):
        if c.isspace():
            if cur:
                out.append({"w": cur, "s": round(s, 3), "e": round(last, 3)})
            cur, s = "", None
            continue
        if s is None:
            s = a
        cur += c
        last = b
    if cur:
        out.append({"w": cur, "s": round(s, 3), "e": round(last, 3)})
    # v3 duygu etiketleri ([excited] gibi) konuşulmaz: altyazıdan çıkar
    return [w for w in out if not (w["w"].startswith("[") and w["w"].endswith("]"))]


def main():
    a = sys.argv[1:]
    if len(a) < 3:
        raise SystemExit(__doc__)
    voice, text, out = a[0], a[1], Path(a[2])
    opts = dict(zip(a[3::2], a[4::2]))
    model = opts.get("--model", "eleven_multilingual_v2")
    body = {
        "text": text,
        "model_id": model,
        "language_code": "tr",
        "voice_settings": {
            "stability": float(opts.get("--stability", 0.4)),
            "similarity_boost": 0.8,
            "style": float(opts.get("--style", 0.35)),
            "use_speaker_boost": True,
            "speed": float(opts.get("--speed", 1.0)),
        },
    }
    if model.startswith("eleven_v3"):
        body["voice_settings"].pop("style", None)
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{voice}/with-timestamps?output_format=mp3_44100_128",
        data=json.dumps(body).encode(),
        headers={"xi-api-key": key(), "Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(req) as r:
            d = json.load(r)
    except urllib.error.HTTPError as e:
        raise SystemExit(f"HTTP {e.code}: {e.read().decode()[:400]}")
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_bytes(base64.b64decode(d["audio_base64"]))
    al = d.get("normalized_alignment") or d.get("alignment")
    words = words_from_alignment(al)
    out.with_suffix(".words.json").write_text(json.dumps(words, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{out} · {len(words)} kelime · {words[-1]['e'] if words else 0:.2f} sn")


if __name__ == "__main__":
    main()
