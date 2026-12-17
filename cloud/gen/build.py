"""Общий генератор сцен HIDDEN MARGIN: align → build → check. Образец плана — cloud/gen/ep09.py.

Запуск: python3 cloud/gen/build.py ep10            — весь ролик
        python3 cloud/gen/build.py ep10 --pilot 30 — только первые 30 с (пилот нового стиля)

План ролика — cloud/gen/<ep>.py: словарь EP и список сцен S.
  EP = dict(comp="Ep06Gas", words="src/videos/ep06-gas-words.json", text="cloud/voice/ep06-text",
            parts=7, broll="cloud/broll/ep06.json", music=[...], next="...")
  Сцена: dict(start="первые слова сцены", el='''JSX''', stock=N | None, alt=(N, "фраза") , dim=0.0,
              clean=False (чистое видео без подложки), sepia/archive=True (архив: сепия, зерно, виньетка), tag=(номер, "Глава"), hard=False, sfx=[("name","@{фраза}")])
  В el: @{фраза} → секунды от начала сцены до первого слова фразы; {DUR} → длина сцены.
"""
import json, re, sys, difflib, importlib.util, os

R = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
ep = sys.argv[1]
pilot = float(sys.argv[sys.argv.index("--pilot") + 1]) if "--pilot" in sys.argv else None
sys.path.insert(0, f"{R}/cloud/gen")  # планы импортируют помощники: from evid import ev
spec = importlib.util.spec_from_file_location("plan", f"{R}/cloud/gen/{ep}.py")
plan = importlib.util.module_from_spec(spec); spec.loader.exec_module(plan)
EP, S = plan.EP, plan.S
norm = lambda t: re.sub(r"[^a-z0-9'а-яё]", "", t.lower().replace("’", "'").replace("ё", "е"))

# ---------- align: слова сценария → пословная расшифровка (числа словами против цифр — по блокам) ----------
W = json.load(open(f"{R}/{EP['words']}"))
W = W if isinstance(W, list) else W.get("words", W)
gt = [(norm(w["text"]), w["start"], w["end"]) for w in W if norm(w["text"])]
toks = []
for i in range(1, EP["parts"] + 1):
    for t in re.split(r"[\s—]+", open(f"{R}/{EP['text']}/part{i}.txt").read()):
        for u in t.split("-"):
            if norm(u): toks.append((i, u, norm(u)))
a = [t[2] for t in toks]; b = [g[0] for g in gt]
sm = difflib.SequenceMatcher(a=a, b=b, autojunk=False)
st = [None] * len(a); en = [None] * len(a)
for i, j, n in sm.get_matching_blocks():
    for k in range(n): st[i + k] = gt[j + k][1]; en[i + k] = gt[j + k][2]
for op, i1, i2, j1, j2 in sm.get_opcodes():
    if op == "replace" and j2 > j1:
        s0, e0 = gt[j1][1], gt[j2 - 1][2]
        for k in range(i1, i2):
            st[k] = round(s0 + (e0 - s0) * (k - i1) / (i2 - i1), 2); en[k] = round(s0 + (e0 - s0) * (k - i1 + 1) / (i2 - i1), 2)
idx = [i for i in range(len(a)) if st[i] is not None]
miss = 0
for i in range(len(a)):
    if st[i] is None:
        miss += 1
        p_ = max([x for x in idx if x < i], default=None); q_ = min([x for x in idx if x > i], default=None)
        if p_ is None: st[i] = en[i] = 0
        elif q_ is None: st[i] = en[i] = en[p_]
        else: st[i] = en[p_] + (st[q_] - en[p_]) * (i - p_) / (q_ - p_); en[i] = st[i]
TOK = [{"w": t[1], "n": t[2], "s": round(st[i], 2), "e": round(en[i], 2)} for i, t in enumerate(toks)]
N = [t["n"] for t in TOK]

def tk(ph): return [norm(u) for t in re.split(r"[\s—]+", ph) for u in t.split("-") if norm(u)]
def find(ph, frm=0):
    q = tk(ph)
    for i in range(frm, len(N) - len(q) + 1):
        if N[i:i + len(q)] == q: return i
    raise SystemExit(f"phrase not found: {ph!r} from token {frm} ({' '.join(N[frm:frm+8])} …)")

# ---------- вставки живых кусков со звуком (T14): голос раздвигается, в паузу ставится сцена live ----------
#   EP["inserts"] = [dict(before="фраза, перед которой пауза", dur=секунды)]; сцена dict(live=номер вставки с 0, el=...)
INS = []
for q in EP.get("inserts", []):
    i = find(q["before"])
    c = round((TOK[i - 1]["e"] + TOK[i]["s"]) / 2, 2) if i else 0.0
    sk = 0.0
    if q.get("skip"):  # T20: живой кусок ЗАМЕНЯЕТ слова рассказчика (фраза before выпадает из голоса)
        j = i + len(tk(q["before"])) - 1
        sk = round((TOK[j]["e"] + TOK[j + 1]["s"]) / 2, 2) - c
    INS.append(dict(cut=c, dur=q["dur"], skip=sk))
INS.sort(key=lambda x: x["cut"])
shift = 0.0
for q in INS:
    q["at"] = round(q["cut"] + shift, 2); shift += q["dur"] - q["skip"]
def vshift(v):
    for q in INS:
        if q["skip"] and q["cut"] <= v < q["cut"] + q["skip"]: return q["at"] + (v - q["cut"]) * q["dur"] / q["skip"]
    return v + sum(q["dur"] - q["skip"] for q in INS if v >= q["cut"] + q["skip"])
for t in TOK: t["s"] = round(vshift(t["s"]), 2); t["e"] = round(vshift(t["e"]), 2)
VSEG = []  # (voice_from, voice_to, video_from)
prev = 0.0
for q in INS:
    VSEG.append((prev, q["cut"], round(vshift(prev), 2))); prev = q["cut"] + q["skip"]
VSEG.append((prev, None, round(vshift(prev), 2)))

# ---------- build ----------
cfg = json.load(open(f"{R}/{EP['broll']}"))
clips = {i + 1: c["name"] for i, c in enumerate(cfg["clips"])}
lens = EP.get("lens", {})
starts = []; idx_ = 0
for sc in S:
    if "live" in sc: starts.append(idx_); continue  # live-сцена: слов нет, фразы ищутся с того же места
    i = find(sc["start"], idx_); starts.append(i); idx_ = i + 1
times = [0.0] + [(INS[S[k + 1]["live"]]["at"] if "live" in S[k + 1] else round(TOK[i]["s"] - 0.1 - S[k + 1].get("lead", 0), 2)) for k, i in enumerate(starts[1:])]  # lead: сцена начинается раньше слова (карточка главы в паузе)
for k in range(1, len(S)):  # сцена после live начинается сразу, как кончился живой кусок (без чёрной щели)
    if "live" in S[k - 1] and "live" not in S[k]: times[k] = round(INS[S[k - 1]["live"]]["at"] + INS[S[k - 1]["live"]]["dur"], 2)
END = TOK[-1]["e"]
ends = times[1:] + [round(END + S[-1].get("end_pad", 6.0), 2)]
if pilot:
    keep = [k for k in range(len(S)) if times[k] < pilot]
    S = [S[k] for k in keep]; times = times[:len(S)]; ends = ends[:len(S)]; starts = starts[:len(S)]
beats, sfx, used = [], [], []
for k, sc in enumerate(S):
    t0, t1 = times[k], ends[k]; dur = round(t1 - t0, 2)
    def rep(m):
        i = find(m.group(1), starts[k])
        if k + 1 < len(starts) and i >= starts[k + 1] and "live" not in S[k + 1] and "live" not in sc: raise SystemExit(f"phrase {m.group(1)!r} beyond scene {k+1} ({sc['start']})")
        return str(max(0.05, round(TOK[i]["s"] - t0 - 0.08, 2)))
    el = re.sub(r"@\{([^}]+)\}", rep, sc.get("el", "")).replace("{DUR}", "{%s}" % dur)
    for name, expr in sc.get("sfx", []):
        nm, _, vol = name.partition(":")
        sfx.append((round(t0 + eval(re.sub(r"@\{([^}]+)\}", rep, expr)), 2), nm, float(vol or 0.3)))
    back = ""
    if sc.get("stock"):
        used.append(sc["stock"])
        cutp = " cut" if EP.get("hard_cuts") else ""
        back = f'<Stock6{cutp} n={{{sc["stock"]}}} dur={{{dur}}} dim={{{sc.get("dim", 0)}}} graphics={{{"false" if sc.get("clean") else "true"}}}{" sepia" if (sc.get("sepia") or sc.get("archive")) else ""} />'
        alts = sc.get("alt") or []
        if alts and not isinstance(alts, list): alts = [alts]  # alt=(N, "фраза") или список таких пар — несколько смен кадра в сцене
        for n2, ph in alts:
            used.append(n2)
            t2 = float(rep(re.match(r"(.*)", ph))) if not isinstance(ph, (int, float)) else ph
            back += f'\n<Stock6{cutp} n={{{n2}}} from={{{t2}}} dur={{{dur}}} dim={{{sc.get("dim", 0)}}} graphics={{{"false" if sc.get("clean") else "true"}}}{" sepia" if (sc.get("sepia") or sc.get("archive")) else ""} />'
        if sc.get("sepia") or sc.get("archive"): back += "\n<ArchiveFx />"
    first = sc.get("tag") and (k == 0 or S[k - 1].get("tag") != sc["tag"])  # метка главы анимируется только в первой сцене главы
    tag = f'tag: [{sc["tag"][0]}, "{sc["tag"][1]}", {"true" if first else "false"}], ' if sc.get("tag") else ""
    hard = "hard: true, " if sc.get("hard") else ""
    if EP.get("hard_cuts"): hard += "cut: true, "
    beats.append(f"  {{ from: {t0}, to: {t1}, {tag}{hard}back: {('(<>' + back + '</>)') if back else 'null'}, el: (<>\n{el}\n</>) }},")

dur_total = ends[-1]
if EP.get("music_at"):  # музыка по главам: трек начинается с первой сцены главы, соседние перекрываются на 0.6 с
    st_ = [times[[k for k in range(len(S)) if S[k].get("start") == ph][0]] for ph, _, _ in EP["music_at"] if any(sc.get("start") == ph for sc in S)]
    EP["music"] = [dict(**{"from": max(0, round(st_[i] - (0.6 if i else 0), 2))}, to=round(st_[i + 1] + 0.6, 2) if i + 1 < len(st_) else dur_total, file=f, vol=v)
                   for i, (_, f, v) in enumerate(EP["music_at"][:len(st_)])]
comp = EP["comp"] + ("Pilot" if pilot else "")
music = EP.get("music", [])
hdr = f'''import React from "react";
import {{ AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig, interpolate }} from "remotion";
import {{ At, Bg6, BigNum, Bug6, C6, Center, ChapterCard, ChapterTag, Col, CorpSub, Counter6, Donut6, EndCard6, GallonCutter, IconIn, In, Kicker6, Label6, Meme, NameCard6, Num6, PriceSign, Punch, Receipt6, RedCircle, RocketFeather, Row, Scene6, setClips, Source6, Split6, Stamp, Stock6, Subscribe6, TagLayers, PriceLine, LossGain, Scoreboard, Dots, KitchenBlocks, Plate6, TitleCard, TrailerFrame, TwoBars, Words }} from "../brand/hm6";

// ===================================================================
// {EP["comp"]} — сгенерировано cloud/gen/build.py из плана cloud/gen/{ep}.py и пословной расшифровки.
// Не править руками: правки — в плане сцен, потом заново build.py.
// ===================================================================
export const {comp.upper()}_DURATION_SEC = {dur_total};
const CLIPS: Record<number, string> = {json.dumps(clips)};
const LENS: Record<number, number> = {json.dumps(lens)};
const CLIP_FN = (n: number) => ({{ src: staticFile(`{cfg["out"].replace("public/", "")}/${{CLIPS[n]}}.mp4`), len: LENS[n] ?? 10 }});
setClips(CLIP_FN);

type Beat = {{ from: number; to: number; tag?: [number, string, boolean]; hard?: boolean; cut?: boolean; back: React.ReactNode; el: React.ReactNode }};
const BEATS: Beat[] = [
'''
vaud = "\n".join(
    f'      <Sequence from={{{round(v0f*30)}}}><Audio src={{staticFile("{EP["audio"]}")}} startFrom={{{round(a*30)}}}' + (f' endAt={{{round(b*30)}}}' if b is not None else '') + f' volume={{{EP.get("voice_vol", 1)}}} /></Sequence>'
    for a, b, v0f in VSEG)
duck = " * ".join(f'(1 - 0.85 * interpolate(f + {{F}}, [{round(q["at"]*30)-10}, {round(q["at"]*30)+5}, {round((q["at"]+q["dur"])*30)-5}, {round((q["at"]+q["dur"])*30)+10}], [0, 1, 1, 0], {{ extrapolateLeft: "clamp", extrapolateRight: "clamp" }}))' for q in INS) or "1"
mus = "\n".join(
    f'      <Sequence from={{{round(m["from"]*30)}}} durationInFrames={{{round((min(m["to"], dur_total)-m["from"])*30)}}}><Audio src={{staticFile("{m["file"]}")}} volume={{(f) => {duck.replace("{F}", str(round(m["from"]*30)))} * {m.get("vol", 0.12)} * interpolate(f, [0, 30, {round((min(m["to"], dur_total)-m["from"])*30)-30}, {round((min(m["to"], dur_total)-m["from"])*30)}], [0, 1, 1, 0], {{ extrapolateLeft: "clamp", extrapolateRight: "clamp" }})}} /></Sequence>'
    for m in music if m["from"] < dur_total)
body = hdr + "\n".join(beats) + f'''
];

// растворение между сценами, кадров (0 — старое поведение с провалом в фон)
const XF = {EP.get("xfade", 0)};

// звуковые эффекты — только на смысловые события (секунды ролика)
const SFX: [number, string, number][] = {json.dumps(sfx)};

export const {comp}: React.FC = () => {{
  const {{ fps }} = useVideoConfig();
  setClips(CLIP_FN); // свой набор стоков при каждом рендере: в общем Root последним грузится чужой ролик
  return (
    <AbsoluteFill translate="no" className="notranslate" style={{{{ backgroundColor: C6.bgDeep }}}}>
      <Bg6 />
{vaud}
{mus}
      {{SFX.map(([t, n, v], i) => (
        <Sequence key={{"s" + i}} from={{Math.round(t * fps)}} durationInFrames={{120}}><Audio src={{staticFile(`sfx/${{n}}.wav`)}} volume={{v}} /></Sequence>
      ))}}
      {{BEATS.map((b, i) => (
        <Sequence key={{i}} from={{Math.round(b.from * fps) - (i ? XF : 0)}} durationInFrames={{Math.max(1, Math.round(b.to * fps) - Math.round(b.from * fps) + (i ? XF : 0))}} name={{`Beat ${{i + 1}}`}}>
          {{b.back}}
          <Scene6 dur={{b.to - b.from}} hard={{b.hard}} cut={{(XF && i === 0) || b.cut}} xf={{XF || undefined}}>{{b.el}}</Scene6>
          {{b.tag && <ChapterTag n={{b.tag[0]}} title={{b.tag[1]}} anim={{b.tag[2]}} />}}
        </Sequence>
      ))}}
      <Bug6 />
    </AbsoluteFill>
  );
}};
'''
# импортируем только то, что реально используется
names = "At Bg6 BigNum Bug6 C6 Center ChapterCard ChapterTag Col CorpSub Counter6 Donut6 EndCard6 GallonCutter IconIn In Kicker6 Label6 Meme NameCard6 Num6 PriceSign Punch Receipt6 RedCircle RocketFeather Row Scene6 setClips Source6 Split6 Stamp Stock6 Subscribe6 TagLayers PriceLine LossGain Scoreboard Dots KitchenBlocks Plate6 TitleCard TrailerFrame TwoBars Words".split()
rest = body.split("type Beat =", 1)[1]
need = [n for n in names if n in ("Bg6", "Bug6", "C6", "Scene6", "ChapterTag", "setClips") or re.search(r"[<{\s]" + n + r"[\s/>({]", rest)]
body = re.sub(r'import \{ At, Bg6[^}]*\} from "../brand/hm6";', "import { " + ", ".join(need) + ' } from "../brand/hm6";', body)
ev_need = [n for n in ("Evidence", "Headline", "AdVsTruth", "ArchiveFx", "CaseBoard") if re.search(r"<" + n + r"[\s/>]", rest)]
if ev_need: body = body.replace(' } from "../brand/hm6";', ' } from "../brand/hm6";\nimport { ' + ", ".join(ev_need) + ' } from "../brand/evidence";', 1)
# графика выпуска (src/brand/<file>.tsx, EP["brand"] = ["t03"]) — импортируем только используемое
for mod in EP.get("brand", []):
    exp = re.findall(r"^export const (\w+)", open(f"{R}/src/brand/{mod}.tsx").read(), re.M)
    use = [n for n in exp if re.search(r"<" + n + r"[\s/>]", rest)]
    if use: body = body.replace(' } from "../brand/hm6";', ' } from "../brand/hm6";\nimport { ' + ", ".join(use) + f' }} from "../brand/{mod}";', 1)
if not mus: body = body.replace("useVideoConfig, interpolate }", "useVideoConfig }")
if INS: print("inserts:", [(q["at"], q["dur"]) for q in INS])
out = f"{R}/src/videos/{comp}.tsx"
open(out, "w").write(body)
durs = [round(ends[k] - times[k], 1) for k in range(len(S))]
# повтор стока подряд
rep_ = [used[i] for i in range(1, len(used)) if used[i] == used[i - 1]]
# урок T10/T11: пустой бирюзовый кадр. Для каждой графической сцены (без стока и без улики) собираем, когда что видно:
#   <In at out> — от at до out, прочие элементы с at — от at до конца сцены. Непокрытые промежутки > 0,4 с — дефект
#   (в начале сцены, в середине между плашками, в конце). Улики и сток кадр не оставляют пустым.
empty = []
for k, bt in enumerate(beats):
    if "back: null" not in bt or "<Evidence" in bt or "<LiveSeq" in bt: continue
    d_ = ends[k] - times[k]
    iv = []; rest = bt
    for m in re.finditer(r"<In at=\{([\d.]+)\}(?: out=\{([\d.+\-]+)\})?", bt):
        a_ = float(m.group(1)); o_ = eval(m.group(2)) + 0.35 if m.group(2) else d_
        iv.append((a_, o_))
    rest = re.sub(r"<In at=\{[\d.]+\}(?: out=\{[\d.+\-]+\})?", "", bt)
    for x in re.findall(r"\bat(?:=\{|: )([\d.]+)", rest) + re.findall(r"times=\{\[([\d.]+)", rest):
        iv.append((float(x), d_))
    iv.sort(); cur = 0.0; gaps = []
    for a_, b_ in iv:
        if a_ - cur > 0.4: gaps.append((round(cur, 1), round(a_, 1)))
        cur = max(cur, b_)
    if d_ - cur > 0.4: gaps.append((round(cur, 1), round(d_, 1)))
    if not iv: gaps = [(0, round(d_, 1))]
    for g in gaps: empty.append(f"{k + 1}@{round(times[k] + g[0], 1)}s+{round(g[1] - g[0], 1)}")
# длинный один план стока (> 7 с без смены кадра)
longshot = []
for k, sc in enumerate(S):
    if not sc.get("stock"): continue
    d_ = ends[k] - times[k]
    if sc.get("alt"):
        segs = [d_]  # смена есть; грубо — не проверяем
    else: segs = [d_]
    if not sc.get("alt") and d_ > 7.0: longshot.append(f"{k + 1}@{round(times[k], 1)}s:{round(d_, 1)}")
# --frames DIR: проверка готовых кадров (листы) на пустой/чёрный кадр: почти однотонная картинка
frames_bad = None
if "--frames" in sys.argv:
    from PIL import Image, ImageStat
    import glob
    fd = sys.argv[sys.argv.index("--frames") + 1]
    fs = sorted(glob.glob(f"{fd}/*.jpeg") + glob.glob(f"{fd}/*.jpg"), key=lambda f: int(re.findall(r"(\d+)", os.path.basename(f))[-1]))
    step = float(sys.argv[sys.argv.index("--frames") + 2]) if len(sys.argv) > sys.argv.index("--frames") + 2 else 2.0
    frames_bad = []
    for n_, f in enumerate(fs):
        im = Image.open(f).convert("RGB").resize((96, 54))
        px = list(im.get_flattened_data()) if hasattr(im, "get_flattened_data") else list(im.getdata())
        lum = sorted(0.3 * r + 0.59 * g + 0.11 * b for r, g, b in px)
        spread = lum[int(len(lum) * 0.97)] - lum[int(len(lum) * 0.03)]
        teal = sum(1 for r, g, b in px if r < 45 and 25 < g < 120 and 30 < b < 130 and g > r + 12) / len(px)  # фон канала
        bright = sum(1 for v in lum if v > 150) / len(lum)
        if lum[int(len(lum) * 0.97)] < 35 or spread < 28 or (teal > 0.978 and bright < 0.03):  # чёрный, однотонный, пустой фон канала  # калибровка по листам T11: пустой фон 0.98–1.0, графика ≤ 0.972
            frames_bad.append(f"{int(n_ * step // 60)}:{n_ * step % 60:04.1f}")
print(f"{comp}: scenes {len(S)}, duration {dur_total}s, avg {round(sum(durs)/len(durs),1)}s, longest {sorted(durs)[-5:]}, sfx {len(sfx)}, unaligned tokens {miss}, stock used {len(set(used))}, repeats-in-a-row {rep_}, empty-frames {len(empty)} {empty}, long-single-shots {longshot}" + (f", frames-flat/black {len(frames_bad)} {frames_bad}" if frames_bad is not None else ""))
print("wrote", out)
