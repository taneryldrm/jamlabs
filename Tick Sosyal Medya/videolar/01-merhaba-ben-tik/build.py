"""index.html üretici: tüm zamanlamaları assets/ses/*.words.json ve ses sürelerinden hesaplar.
Ses değişirse: python -I build.py  → index.html yeniden yazılır.
"""
import json
import re
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
SES = HERE / "assets" / "ses"


def words(n):
    return json.loads((SES / f"{n}.words.json").read_text(encoding="utf-8"))


def dur(n):
    return float(subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(SES / n)]).decode())


r = lambda x: round(x, 3)
W = {n: words(n) for n in ["vo1", "vo2", "user", "vo3", "vo4"]}

# ---- Ana zaman çizelgesi ----
T = {}
T["VO1"] = 0.3
T["VO2"] = T["VO1"] + W["vo1"][-1]["e"] + 0.25
T["PH_IN"] = T["VO2"] + W["vo2"][-1]["s"] + 0.2        # "planlayayım" söylenirken telefon gelir
T["MIC"] = T["PH_IN"] + 0.75
T["USER"] = T["MIC"] + 0.15
uw = W["user"]


def end_of(word_prefix, after=0):
    for i, w in enumerate(uw):
        if i >= after and w["w"].lower().startswith(word_prefix):
            return i, T["USER"] + w["e"]
    raise SystemExit("kelime yok: " + word_prefix)


i1, T["TASK1"] = end_of("gidece")
i2, T["TASK2"] = end_of("koşu")
i3, T["TASK3"] = end_of("edece", i2)
T["TASK1"] += 0.08; T["TASK2"] += 0.08; T["TASK3"] += 0.08
T["USER_END"] = T["USER"] + uw[-1]["e"]
T["PH_OUT"] = T["TASK3"] + 1.6
T["VO3"] = T["PH_OUT"] + 0.35
T["TIKW"] = T["VO3"] + W["vo3"][-1]["s"]                  # "tik!" kelimesi
T["END"] = T["VO3"] + W["vo3"][-1]["e"] + 0.15            # mavi kapanış kartı
T["VO4"] = T["END"] + 0.25
T["TOTAL"] = round(T["VO4"] + W["vo4"][-1]["e"] + 1.3, 2)
T = {k: r(v) for k, v in T.items()}

# Görevlere karşılık gelen transkript kelimeleri (vurgu)
idx_of = lambda pref, after=0: next(i for i, w in enumerate(uw) if i >= after and w["w"].lower().startswith(pref))
HL = [
    [idx_of("dişçi"), i1, T["TASK1"]],
    [idx_of("koşu"), i2, T["TASK2"]],
    [idx_of("cuma"), i3, T["TASK3"]],
]

# ---- Altyazı grupları (tik replikleri) ----
def groups(n, t0, maxw=2):
    out, cur = [], []
    for w in W[n]:
        cur.append(w)
        if len(cur) >= maxw or re.search(r"[.,!?]$", w["w"]):
            out.append(cur); cur = []
    if cur:
        out.append(cur)
    return [(t0, g) for g in out]


caps = []
for n, key in [("vo1", "VO1"), ("vo2", "VO2"), ("vo3", "VO3"), ("vo4", "VO4")]:
    caps += groups(n, T[key])
cap_html = []
for i, (t0, g) in enumerate(caps):
    s = t0 + g[0]["s"]
    e = t0 + g[-1]["e"] + 0.25
    nxt = caps[i + 1][0] + caps[i + 1][1][0]["s"] if i + 1 < len(caps) else 999
    e = min(e, nxt - 0.06)
    spans = "".join(f'<span class="w" data-s="{r(t0 + w["s"])}">{w["w"]}</span>' for w in g)
    cap_html.append(f'        <div class="cap" id="cap{i + 1}" data-t="{r(s)},{r(e)}">{spans}</div>')

# ---- Ses klipleri ----
def audio(id_, f, start, track, vol=1):
    return (f'      <audio id="{id_}" class="clip" src="assets/ses/{f}" data-start="{r(start)}" '
            f'data-duration="{dur(f):.2f}" data-track-index="{track}" data-volume="{vol}"></audio>')


aud = [
    audio("a-vo1", "vo1.wav", T["VO1"], 10), audio("a-vo2", "vo2.wav", T["VO2"], 10),
    audio("a-vo3", "vo3.wav", T["VO3"], 10), audio("a-vo4", "vo4.wav", T["VO4"], 10),
    audio("a-user", "user.wav", T["USER"], 11),
    audio("s-whoosh1", "whoosh.wav", 0.08, 12, 0.7), audio("s-pop1", "pop.wav", 0.62, 12, 0.8),
    audio("s-whoosh2", "whoosh.wav", T["PH_IN"], 12, 0.7), audio("s-pop2", "pop.wav", T["MIC"] - 0.03, 12, 0.8),
    audio("s-tik1", "tik.wav", T["TASK1"], 12, 0.9), audio("s-tik2", "tik.wav", T["TASK2"], 12, 0.9),
    audio("s-tik3", "tik.wav", T["TASK3"], 12, 0.9), audio("s-whoosh3", "whoosh.wav", T["PH_OUT"] - 0.05, 12, 0.7),
    audio("s-tik4", "tik.wav", T["TIKW"], 12, 1), audio("s-pop3", "pop.wav", T["END"] + 0.1, 12, 0.8),
]

tpl = (HERE / "index.tpl").read_text(encoding="utf-8")
user_js = json.dumps([[w["w"], w["s"]] for w in uw], ensure_ascii=False)
out = (tpl.replace("{{T}}", json.dumps(T)).replace("{{USER_WORDS}}", user_js).replace("{{HL}}", json.dumps(HL))
       .replace("{{CAPTIONS}}", "\n".join(cap_html)).replace("{{AUDIO}}", "\n".join(aud)))
for k, v in T.items():
    out = out.replace("{{" + k + "}}", str(v))
out = out.replace("{{PHONE_DUR}}", str(r(T["PH_OUT"] + 0.55 - T["PH_IN"])))
out = out.replace("{{HOOK_DUR}}", str(r(T["VO2"] + 0.3)))
out = out.replace("{{END_DUR}}", str(r(T["TOTAL"] - T["END"])))
assert "{{" not in out, re.findall(r"\{\{\w+\}\}", out)
(HERE / "index.html").write_text(out, encoding="utf-8")
print(json.dumps(T, indent=0))
