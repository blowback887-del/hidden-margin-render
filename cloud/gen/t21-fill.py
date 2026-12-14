# T21: убрать «петли» в LiveSeq (кусок короче своего слота крутится заново — заметно глазу).
# Читает собранный src/videos/T21Fee.tsx (после build.py t21), для каждой живой сцены:
#   перерасход ≤ 0.9 с — следующий кусок начинается раньше (склейка по действию);
#   больше — вставляется кусок-заполнитель (тот же канал → любой; не больше 3 раз за ролик; в сценах с именем частного
#   человека — только кадры без лиц). Пишет cloud/gen/t21-fill.json {начало сцены: [[кусок, длина, старт], ...]},
#   план t21.py подставляет эти списки. Порядок: t21-fill.py (сам делает чистую сборку) → build.py t21.
import json, os, re, sys, importlib.util

R = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
sys.path.insert(0, f"{R}/cloud/gen")
out = f"{R}/cloud/gen/t21-fill.json"
if os.path.exists(out): os.remove(out)  # план без старых правок
import subprocess; subprocess.run([sys.executable, f"{R}/cloud/gen/build.py", "t21"], check=True, capture_output=True)  # чистая сборка без заполнителей
spec = importlib.util.spec_from_file_location("plan", f"{R}/cloud/gen/t21.py"); plan = importlib.util.module_from_spec(spec); spec.loader.exec_module(plan)
starts = [sc["start"] for sc in plan.S]
LL = json.load(open(f"{R}/cloud/gen/t21-live-lens.json"))
s = open(f"{R}/src/videos/T21Fee.tsx").read()
beats = re.findall(r"\{ from: ([\d.]+), to: ([\d.]+), (.*?)</>\) \},", s, re.S)
assert len(beats) == len(starts), (len(beats), len(starts))
# чеки с конкретным сбором (Health Insurance 3% и т. п.) не ставим заполнителем: рядом с чужой историей они читаются как её чек
NOFILL = set("hs-receipt hs-receipt2 dd-receipt tf-tap at-insert tb-total".split())  # чеки с чужими цифрами и логотип VENTURI
FACELESS = set("at-insert at-cash at-prep cb-hand cb-sign cb-pos dd-espresso dd-glass dd-pitcher dd-receipt dd-street hs-burger hs-griddle hs-receipt hs-receipt2 hs-spike hs-taco jb-pad jb-pan jb-spike rb-cash rb-jar rb-table sl-tap sl-food tb-tip tb-total tb-wine tb-reader tf-phone tf-reader tf-tap ww-printer tb-glasses".split())
NO_NAMES = ("Angelet", "no notification", "She told Fox News")
parsed = []
uses = {}
for (a, b, body), st in zip(beats, starts):
    m = re.search(r"<LiveSeq[^>]*clips=\{\[(.*?)\]\}", body)
    if not m: parsed.append(None); continue
    cl = re.findall(r'\{ f: "([^"]+)", len: ([\d.]+)(?:, at: ([\d.]+))? \}', m.group(1))
    d = float(b) - float(a); n = len(cl)
    items = [[c[0], float(c[1]), (float(c[2]) if c[2] else d * i / n) if i else 0.0] for i, c in enumerate(cl)]
    for it in items: uses[it[0]] = uses.get(it[0], 0) + 1
    parsed.append((st, d, items))

fix = {}
prev_last = None
for p in parsed:
    if p is None: prev_last = None; continue
    st, d, items = p
    faceless = any(w in st for w in NO_NAMES)
    changed = False
    i = 0
    while i < len(items):
        f, ln, t0 = items[i]
        t1 = items[i + 1][2] if i + 1 < len(items) else d
        over = (t1 - t0) - (ln - 0.1)
        if over > 0.05:
            cut = round(t0 + ln - 0.15, 2); rem = t1 - cut
            if rem < 1.0:  # заполнитель вышел бы короче секунды
                if i + 1 < len(items): items[i + 1][2] = cut; changed = True  # следующий кусок раньше своей фразы
                elif i > 0 and (t1 - (ln - 0.15)) - items[i - 1][2] >= 1.2: items[i][2] = round(t1 - (ln - 0.15), 2); changed = True  # хвост: этот кусок раньше
            else:
                here = {x[0] for x in items}
                ch = f.split("-")[0]
                cands = [k for k in LL if k not in here and k != prev_last and uses.get(k, 0) < 3 and k not in NOFILL and (not faceless or k in FACELESS)]
                cands.sort(key=lambda k: (k.split("-")[0] != ch, uses.get(k, 0), -LL[k]))
                if not cands: print("no filler for", st, f); i += 1; continue
                g = cands[0]; uses[g] = uses.get(g, 0) + 1
                items.insert(i + 1, [g, LL[g], cut]); changed = True
        i += 1
    prev_last = items[-1][0]
    if changed: fix[st] = [[x[0], x[1], x[2]] for x in items]
json.dump(fix, open(out, "w"), indent=0)
print(f"t21-fill: {len(fix)} scenes adjusted; max uses {max(uses.values())}")
