"""T24 (со вставками WFMY: голос сдвинут, реплики вставок — отдельными титрами): субтитры из текста сценария (part1..9) с таймингом слов голоса. Имена по сценарию; лишнее «as» голоса выпадает само."""
import json, re, difflib, os
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
norm = lambda t: re.sub(r"[^a-z0-9']", "", t.lower().replace("’", "'"))
W = json.load(open(f"{R}/src/videos/t24-tip-words.json"))
gt = [(norm(w["text"]), w["start"], w["end"]) for w in W if norm(w["text"])]
words = []  # (слово сценария, [индексы подтокенов])
sub = []
for i in range(1, 3):
    txt = open(f"{R}/cloud/voice/t24-text/part{i}.txt").read().replace("[PAUSE]", " ")
    for t in txt.split():
        ids = []
        for u in re.split(r"[-—]", t):
            if norm(u): ids.append(len(sub)); sub.append(norm(u))
        if ids: words.append((t, ids))
sm = difflib.SequenceMatcher(a=sub, b=[g[0] for g in gt], autojunk=False)
st = [None] * len(sub); en = [None] * len(sub)
for op, i1, i2, j1, j2 in sm.get_opcodes():
    if op == "equal":
        for k in range(i2 - i1): st[i1 + k], en[i1 + k] = gt[j1 + k][1], gt[j1 + k][2]
    elif op == "replace":
        s0, e0 = gt[j1][1], gt[j2 - 1][2]
        for k in range(i1, i2):
            st[k] = s0 + (e0 - s0) * (k - i1) / (i2 - i1); en[k] = s0 + (e0 - s0) * (k - i1 + 1) / (i2 - i1)
for k in range(len(sub)):  # пропуски — между соседями
    if st[k] is None:
        p = next((x for x in range(k - 1, -1, -1) if en[x] is not None), None)
        q = next((x for x in range(k + 1, len(sub)) if st[x] is not None), None)
        st[k] = en[p] if p is not None else 0.0
        en[k] = st[q] if q is not None else st[k] + 0.3
INS = [(167.22, 6.75), (209.93, 3.7), (217.71, 9.7)]  # (cut в голосе, длительность) — из build.py
sh = lambda v: v + sum(d for c, d in INS if v >= c - 0.01)
WT = [(t, sh(st[ids[0]]), sh(en[ids[-1]])) for t, ids in words]
sents, cur = [], []
for n, (t, s, e) in enumerate(WT):
    cur.append((t, s, e))
    nxt = WT[n + 1] if n + 1 < len(WT) else None
    if nxt is None or re.search(r'[.?!]["”]?$', t) or nxt[1] - e > 0.6:
        sents.append(cur); cur = []
cues = []
for sn in sents:  # фразу режем на равные куски не длиннее 42 знаков, лучше по запятой
    L = len(" ".join(x[0] for x in sn)); k = max(1, -(-L // 42))
    if (sn[-1][2] - sn[0][1]) / k > 4.5: k += 1
    target = L / k; cur = []
    for n, w in enumerate(sn):
        cur.append(w); ln = len(" ".join(x[0] for x in cur)); rest = len(" ".join(x[0] for x in sn[n + 1:]))
        if n + 1 < len(sn) and len(cues) >= 0 and (ln >= target - 4 and (re.search(r'[,;:]["”]?$', w[0]) or ln >= target) or ln + 1 + len(sn[n + 1][0]) > 42) and rest > 6:
            cues.append(cur); cur = []
    if cur: cues.append(cur)
def ts(x):
    ms = int(round(x * 1000)); return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}"
LIVE = [(167.22 + 0.05, 167.22 + 3.0, "[Emily Purcell] Me personally, the negative reviews"),
        (167.22 + 3.0, 167.22 + 6.7, "that were coming in weren't affecting me,\nbecause these people have never stepped foot in our business before."),
        (216.68 + 0.05, 216.68 + 3.65, "[Emily Purcell] And so one of our employees suggested\nthat we do an auto-grat policy."),
        (228.16 + 0.05, 228.16 + 4.7, "[Mia Alsup] I am fully in support of tipping even before the sign was up,"),
        (228.16 + 4.7, 228.16 + 9.6, "and now that the sign is up,\nI am equally, if not more, in support of tipping.")]
cues = [[(" ".join(x[0] for x in c), c[0][1], max(c[-1][2], c[0][1] + 0.6))] for c in cues] + [[(t, a, b)] for a, b, t in LIVE]
cues.sort(key=lambda c: c[0][1])
out = []
for i, c in enumerate(cues, 1):
    out.append(f"{i}\n{ts(c[0][1])} --> {ts(c[0][2])}\n{c[0][0]}\n")
open(f"{R}/cloud/voice/t24-text/t24.srt", "w").write("\n".join(out))
print(len(cues), "cues; last", ts(cues[-1][-1][2]))
