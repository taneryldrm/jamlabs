"""ElevenLabs Voice Design: İngilizce tariften yeni ses üretir, önizlemeleri kaydeder.

Kullanım:
  python -I araclar/ses_tasarla.py preview <ad> "<ingilizce ses tarifi>" "<türkçe örnek metin (100+ karakter)>"
      -> ses/tasarim/<ad>-1.mp3, -2.mp3, -3.mp3 ve <ad>.json (generated_voice_id'ler)
  python -I araclar/ses_tasarla.py save <ad> <önizleme_no>
      -> sesi ElevenLabs kütüphanesine kaydeder, voice_id'yi ses/sesler.json'a yazar
"""
import base64
import json
import sys
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "ses" / "tasarim"


def key():
    for line in (ROOT / ".env").read_text(encoding="utf-8").splitlines():
        if line.strip().startswith("ELEVENLABS_API_KEY"):
            return line.split("=", 1)[1].strip().strip('"').strip("'")
    raise SystemExit("ELEVENLABS_API_KEY yok")


def post(path, body):
    req = urllib.request.Request(
        "https://api.elevenlabs.io" + path,
        data=json.dumps(body).encode(),
        headers={"xi-api-key": key(), "Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        raise SystemExit(f"HTTP {e.code} {path}: {e.read().decode()[:500]}")


def preview(name, desc, text):
    OUT.mkdir(parents=True, exist_ok=True)
    d = post("/v1/text-to-voice/design", {
        "voice_description": desc,
        "text": text,
        "model_id": "eleven_ttv_v3",
        "guidance_scale": 5,
        "loudness": 0.5,
    })
    meta = {"description": desc, "previews": []}
    for i, p in enumerate(d["previews"], 1):
        f = OUT / f"{name}-{i}.mp3"
        f.write_bytes(base64.b64decode(p["audio_base_64"]))
        meta["previews"].append({"file": f.name, "generated_voice_id": p["generated_voice_id"]})
        print(f, p["generated_voice_id"])
    (OUT / f"{name}.json").write_text(json.dumps(meta, indent=1, ensure_ascii=False), encoding="utf-8")


def save(name, idx):
    meta = json.loads((OUT / f"{name}.json").read_text(encoding="utf-8"))
    gid = meta["previews"][int(idx) - 1]["generated_voice_id"]
    d = post("/v1/text-to-voice", {
        "voice_name": f"tik-{name}",
        "voice_description": meta["description"][:1000],
        "generated_voice_id": gid,
    })
    reg = ROOT / "ses" / "sesler.json"
    data = json.loads(reg.read_text(encoding="utf-8")) if reg.exists() else {}
    data[name] = {"voice_id": d["voice_id"], "onizleme": idx}
    reg.write_text(json.dumps(data, indent=1, ensure_ascii=False), encoding="utf-8")
    print(name, "->", d["voice_id"])


if __name__ == "__main__":
    a = sys.argv[1:]
    if a and a[0] == "preview" and len(a) == 4:
        preview(a[1], a[2], a[3])
    elif a and a[0] == "save" and len(a) == 3:
        save(a[1], a[2])
    else:
        raise SystemExit(__doc__)
