# T21 «Same 20% Fee. Two Restaurants. Who Gets the Money?» — 21-й ролик канала (план сцен 14.12.2026, пульт №36).
# Голос 9:02 (f039332), текст cloud/voice/t21-text (ad056f1). Окраска: спокойное разбирательство, сухие колкости.
# Живые кадры (t21-pieces.txt, ветка raw-t21): только общие планы залов, кухонь, чеков и терминалов; звука нет ни у одного.
#   Ни один кусок не выдаётся за Daniel's, Firn, Duffy's или Jumby Bay: подпись «ILLUSTRATIVE FOOTAGE · канал».
#   Имена частных людей (Angelet, Davis, Parmelee) — только на карточках и документах, никогда поверх чужого лица.
# Начало 0:00–~1:00 — только живое и документы (меню Daniel's и Firn); 1:00–2:00 — смена кадра каждые 3–4 с.
# Визуальная нить: чек-пример $100 → $120 → пустая строка TIP → $140, в финале возвращается.
import json, os, re
from evid import ev

EP = dict(
    comp="T21Fee",
    words="src/videos/t21-fee-words.json",
    text="cloud/voice/t21-text",
    parts=9,
    broll="cloud/broll/t21.json",
    audio="audio/t21-voiceover.mp3",
    voice_vol=0.9,
    brand=["t03", "t14", "t18", "t19", "t21"],
    music=[],
    lens={},
)
_R = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
_clips = json.load(open(f"{_R}/cloud/broll/t21.json"))["clips"]
_names = [c["name"].split("-", 1)[1] for c in _clips]
K = lambda name: _names.index(name) + 1
_LIVE = {f[:-4] for f in os.listdir(f"{_R}/public/broll/t21live")} if os.path.isdir(f"{_R}/public/broll/t21live") else set()
_LL = os.path.join(os.path.dirname(__file__), "t21-live-lens.json")
LLEN = json.load(open(_LL)) if os.path.exists(_LL) else {}
_l = os.path.join(os.path.dirname(__file__), "t21-lens.json")
if os.path.exists(_l): EP["lens"] = {int(k): v for k, v in json.load(open(_l)).items()}
MISSING = []
USES = {}
jd = lambda x: json.dumps(x, ensure_ascii=False)


def meta(name):
    p = f"{_R}/public/evidence/t21/{name}.json"
    return json.load(open(p)) if os.path.exists(p) else None


def has(name, phrase=None):
    m = meta(name)
    if not m: return False
    return phrase is None or phrase in m.get("finds", {})


def doc(name, marks=(), source=None, fb="", **kw):
    if not has(name) or any(not has(name, d) for d, _ in marks):
        MISSING.append(name); return fb
    kw.setdefault("zoom", 0.85)
    if name.endswith("-foot") and kw["zoom"] >= 1:
        # строка меню/закона: крупно, чтобы читалась на ТВ (текст ~60 px), фокус — на отмеченных фразах
        f = meta(name)["finds"]
        if "focus" not in kw and marks:
            bs = [f[d] for d, _ in marks]
            x0 = min(b[0] for b in bs); y0 = min(b[1] for b in bs); x1 = max(b[0] + b[2] for b in bs); y1 = max(b[1] + b[3] for b in bs)
            kw["focus"] = (x0, y0, x1 - x0, y1 - y0)
        fw = f[kw["focus"]][2] if isinstance(kw.get("focus"), str) else (kw["focus"][2] if kw.get("focus") else 1000)
        kw["zoom"] = round(min(1.6, 1650 / fw), 2)
    fr = kw.pop("frame", "strip" if name.endswith("-foot") else "screen")
    return ev("t21", name, marks=list(marks), source=source, frame=fr, **kw)


def plate(text, at, y=150, x=960, size=42, color="C6.accent", out=None):
    o = f" out={{{out}}}" if out else ""
    return f'<Center x={{{x}}} y={{{y}}}><In at={{{at}}}{o} from="fade"><Plate6 at={{{at}}}><Label6 at={{{at}-0.5}} size={{{size}}} color={{{color}}}>{text}</Label6></Plate6></In></Center>'


def src(text, at="0.3"):
    return f"<Source6 at={{{at}}}>{text}</Source6>"


def words(text, at="0.1", size=100, hl=None, y=480):
    return f'<Center y={{{y}}}><Words text={jd(text)} at={{{at}}} size={{{size}}} maxW={{1500}} hl={{{jd(hl or [])}}} /></Center>'


def later(text, at, size=80, y=640, hl=None):
    return f'<Center y={{{y}}}><In at={{{at}}} from="fade"><Words text={jd(text)} at={{{at}}} size={{{size}}} maxW={{1500}} hl={{{jd(hl or [])}}} /></In></Center>'


# Каналы живых кусков (по префиксу имени) — подпись в углу кадра
CH = dict(tb="FOX 13 TAMPA BAY", dd="GULF COAST NEWS", ds="WUSA9", cb="TODAY", tf="CBS MORNINGS", sl="FOX 13 SEATTLE",
          at="CBS12 WPEC", jb="NBC BAY AREA", pe="10 TAMPA BAY", hs="NBC 5 CHICAGO", ww="7NEWS DC", rb="WASHINGTON EXAMINER")
ILL = "ILLUSTRATIVE FOOTAGE"


def L(*clips):
    items, chans = [], []
    for c in clips:
        f, at = (c, None) if isinstance(c, str) else c
        if f not in _LIVE: MISSING.append(f); continue
        USES[f] = USES.get(f, 0) + 1
        ch = CH[f.split("-")[0]]
        if ch not in chans: chans.append(ch)
        a = at if isinstance(at, (int, float)) or at is None else at
        items.append("{ f: %s, len: %s%s }" % (jd(f), LLEN.get(f, 3), f", at: {a}" if a is not None and items else ""))
    if not items: return ""
    s = ILL + " · " + " · ".join(chans[:2])
    return '<LiveSeq dir="t21live" srcSize={27} dur={DUR} src="' + s + '" clips={[' + ", ".join(items) + "]} />"


def quote(text, who, srcq, at="0.05", size=72, w=1500, y=520):
    return f'<Center y={{{y}}}><QuoteCard at={{{at}}} text={jd(text)} who={jd(who)} src={jd(srcq)} size={{{size}}} w={{{w}}} /></Center>'


def updown(a, b, bat, note=None, noteAt=None, y=520, tone="neutral"):
    n = f' note={jd(note)} noteAt={{{noteAt}}}' if note else ""
    return f'<Center y={{{y}}}><TwoNums at={{0.05}} tone="{tone}" a={{{{ label: {jd(a[0])}, value: {jd(a[1])} }}}} b={{{{ label: {jd(b[0])}, value: {jd(b[1])}, at: {bat} }}}}{n} /></Center>'


def check(rows, total=None, x=1360, y=540, head="EXAMPLE · BEFORE TAX", at="0.05"):
    rs = []
    for r in rows:
        label, value, rat = r[0], r[1], r[2]
        extra = r[3] if len(r) > 3 else {}
        s = f"{{ label: {jd(label)}, value: {jd(value)}, at: {rat}"
        if extra.get("blank"): s += ", blank: true"
        if extra.get("fill"): s += f", fill: {{ value: {jd(extra['fill'][0])}, at: {extra['fill'][1]} }}"
        if extra.get("color"): s += f", color: {extra['color']}"
        rs.append(s + " }")
    t = f" total={{{{ value: {jd(total[0])}, at: {total[1]} }}}}" if total else ""
    return f'<Center x={{{x}}} y={{{y}}}><CheckMath at={{{at}}} head={jd(head)} rows={{[{", ".join(rs)}]}}{t} /></Center>'


MW, MH = 1060, 150  # окно сноски (пиксели скриншота); на экране 1700×240, строки меню друг над другом, ×1.6 — читается на ТВ


def menu_side(name, crop_from, mark, mark_at, label, tag, tag_at, tag_color="C6.accent", pad=(60, 120)):
    """Сноска меню: кадр вокруг фразы crop_from, маркер на фразе mark (в момент mark_at)."""
    name = name + "-foot" if meta(name + "-foot") else name
    m = meta(name)
    if not m or crop_from not in m["finds"] or (mark and mark not in m["finds"]): MISSING.append(name + ":" + str(mark)); return None
    W_, H_ = m["size"]
    cx, cy, cw, ch = m["finds"][crop_from]
    if mark:  # окно — на обеих фразах, чтобы маркер не уходил за край
        bx, by, bw, bh = m["finds"][mark]
        x1, y1 = max(cx + cw, bx + bw), max(cy + ch, by + bh); cx, cy = min(cx, bx), min(cy, by); cw, ch = x1 - cx, y1 - cy
    w = max(MW, cw + 2 * pad[0]); h = round(w * MH / MW)
    x = max(0, min(W_ - w, cx + cw / 2 - w / 2)); y = max(0, min(H_ - h, cy + ch / 2 - h / 2))
    s = f'{{ src: "evidence/t21/{name}.png", size: [{W_}, {H_}], crop: {{ x: {round(x)}, y: {round(y)}, w: {round(w)}, h: {round(h)} }}'
    if mark:
        bx, by, bw, bh = m["finds"][mark]
        s += f", mark: {{ x: {bx}, y: {by}, w: {bw}, h: {bh}, at: {mark_at} }}"
    return s + f', name: {jd(label)}, tag: {jd(tag)}, tagAt: {tag_at}, tagColor: {tag_color} }}'


def two_menus(a, b, b_at, fb=""):
    if a is None or b is None: return fb
    return f'<Center y={{590}}><TwoMenus at={{0.05}} stack pw={{1700}} ph={{240}} a={{{a}}} b={{{{ ...{b}, at: {b_at} }}}} /></Center>'


DIM = '<AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} />'


def S_(start, el="", stock=None, alt=None, **kw):
    d = dict(start=start, el=el + kw.pop("over", ""), **kw)
    if stock: d["stock"] = stock
    if alt: d["alt"] = alt
    return d


DAN = "DANIEL'S BROILER · MENU PAGE · 2026"
FIRN = "FIRN · POPULUS SEATTLE · MENU · 2026"
DANI = "DANIEL'S BROILER · SEATTLE"
FIRNI = "FIRN · SEATTLE"
C1, C2, C3, C4, C5, C6_, C7, C8 = (1, "The Blank Line"), (2, "Daniel's"), (3, "Firn"), (4, "The Case for the Fee"), (5, "Washington"), (6, "Florida"), (7, "Who Pays"), (8, "What I'd Look For")

# Сноски меню для двойного кадра (маркер — на строке «куда идут деньги»)
DAN_KEEP = lambda at, tag_at: menu_side("daniels", "100% of this service charge", "retained by Schwartz Brothers", at, DANI, "→ KEPT BY THE COMPANY", tag_at, "C6.loss")
FIRN_GIVE = lambda at, tag_at: menu_side("firn", "distributed to our associates", "distributed to our associates", at, FIRNI, "→ PAID TO THE STAFF", tag_at, "C6.money")
DAN_20 = lambda at, tag_at: menu_side("daniels", "20% service charge is included", "20% service charge is included", at, DANI, "20% · INCLUDED", tag_at)
FIRN_20 = lambda at, tag_at: menu_side("firn", "added to all checks", "added to all checks", at, FIRNI, "20% · ADDED TO ALL CHECKS", tag_at)
DAN_TIP = lambda at, tag_at: menu_side("daniels", "purely optional", "purely optional", at, DANI, "TIP: “PURELY OPTIONAL”", tag_at)
FIRN_TIP = lambda at, tag_at: menu_side("firn", "not expected", "not expected", at, FIRNI, "TIP: “NOT EXPECTED”", tag_at)

S = [
# ======================= 0 · ЧЕК-ЗАГАДКА (0:00–0:50) — только живое и меню =======================
S_("Dinner for two comes to a hundred dollars", hard=True, tag=C1,
   el=L("ww-couple2", ("cb-pos", "@{The restaurant adds}"), ("cb-sign", "@{Now it's a hundred}"), ("tb-check", "@{Under that}"), ("tb-total", "@{Would you fill}"),
        ("tb-tip", "@{Another twenty}"), ("tb-glasses", "@{you've paid}")),
   over=check([("DINNER FOR TWO", "$100.00", "0.2"), ("SERVICE CHARGE 20%", "+$20.00", "@{The restaurant adds}"), ("NOW", "$120.00", "@{Now it's a hundred}"),
               ("TIP", "", "@{Under that}", {"blank": True, "fill": ("+$20", "@{Another twenty}")})], total=("$140.00", "@{you've paid}"))),
S_("I opened two restaurant menus in Seattle", el=L("sl-patio", ("sl-food", 1.7)), over=plate("TWO SEATTLE MENUS", "0.2", size=50)),
S_("Same twenty percent fee at both",
   el=two_menus(DAN_20("@{twenty percent fee}", "@{twenty percent fee}"), FIRN_20("@{twenty percent fee}", "@{at both}"), "0.35",
                fb=L("rb-table")) + plate("SAME 20% SERVICE CHARGE", "0.1", size=48)),
S_("At one, every dollar of it", sfx=[('ep06-pop:0.25', '@{stays with the company}')],
   el=two_menus(DAN_KEEP("@{stays with the company}", "@{stays with the company}"), FIRN_GIVE("@{goes to the people}", "@{goes to the people}"), "@{At the other}",
                fb=L("tb-white", ("ds-men", 3.0)) + plate("SAME 20% FEE AT BOTH", "0.2", size=48)) +
       '<Center y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={-0.4} size={42} color={C6.accent}>SAME 20% SERVICE CHARGE</Label6></Plate6></In></Center>'),
S_("cooked and served the food", el=L("jb-kitchen"), over=plate("THE COOKS · THE SERVERS", "0.1", size=46)),
S_("And both say the same thing", el=L("tb-reader", ("jb-pad", "@{They don't expect}")), over=plate("A TIP ON TOP?", "0.2", size=50, out="@{They don't expect}") + plate("BOTH: “NOT EXPECTED”", "@{They don't expect}", size=50)),
S_("That's the short answer", el=L("cb-hand", ("dd-receipt", "@{The strange part}")), over=plate("THE SHORT ANSWER", "0.1", size=46, out="@{The strange part}")),
S_("that one of them prints", sfx=[('ep06-stamp:0.3', '@{keeps every dollar}')],
   el=doc("daniels-foot", [("100% of this service charge", "keeps every dollar")], source=DAN, zoom=1.1,
          fb=L("dd-espresso") + plate("“100% … RETAINED”", "@{keeps every dollar}", size=52))),
S_("Why would a restaurant admit that", el=L("tb-white2"), over=plate("WHY ADMIT IT?", "0.1", size=56)),

# ======================= 1 · КАК ЭТО ОЩУЩАЕТСЯ (0:50–1:30) =======================
S_("Here's how that line feels", el=L("tb-check", ("ww-printer", 1.2)), over=plate("HOW IT FEELS AT THE TABLE", "0.2", size=44)),
S_("This summer, a TV reporter in Orlando", el=L("at-patio", ("tb-older", "@{asked a customer}")), over=plate("SUMMER 2026 · ORLANDO · SPECTRUM NEWS 13", "0.2", size=38)),
S_("His name is Jayson Angelet",
   el=doc("angelet", [("Angelet", "Jayson Angelet")], source="SPECTRUM NEWS 13 · ORLANDO · 2026", focus=(460, 640, 1940, 330), zoom=0.9,
          fb=L("hs-spike", ("at-cash", "@{he was just picking up}")) + plate("JAYSON ANGELET · PICKING UP HIS FOOD", "0.2", size=40))),
S_("If there's no notification",
   el=L("dd-glass", ("tb-wine", 3.3)) + DIM + quote("If there's no notification and there's nothing, then yeah, it comes a bit of a shock.", "JAYSON ANGELET · CUSTOMER", "SPECTRUM NEWS 13 · ORLANDO · 2026", size=64)),
S_("He also said that if a place is upfront", el=L("tb-reader", ("cb-crowd", "@{it's your choice}")), over=plate("UPFRONT = YOUR CHOICE", "@{it's your choice}", size=50)),
S_("Most people can live with a price", el=L("cb-patio", ("tb-couple", "@{People mind a price}"), ("ww-printer", "@{for the first time}"), ("tb-older", "@{on the way out}")),
   over=plate("A PRICE · FINE", "0.1", out="@{People mind a price}") + plate("A SURPRISE AT THE DOOR · NOT FINE", "@{People mind a price}", size=44)),
S_("So let's meet that price earlier", el=L("cb-laugh", ("jb-pad", "@{Let's read the menu}")), over=plate("LET'S READ THE MENU", "@{Let's read the menu}", size=50)),

# ======================= 2 · DANIEL'S (1:30–2:33) =======================
S_("First stop: Daniel's Broiler", tag=C2, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')],
   el=doc("daniels", [], source=DAN, zoom=0.75, fb=L("dd-street") + plate("DANIEL'S BROILER · SEATTLE", "0.2", size=46))),
S_("a steakhouse on the second floor", el=L("dd-street", ("dd-room", 2.0)), over=""),
S_("On its menu page, in capital letters", el=doc("daniels-foot", [], source=DAN, zoom=0.75)),
S_("it says a twenty percent service charge",
   el=doc("daniels-foot", [("20% service charge is included", "twenty percent service charge is included")], source=DAN, zoom=1.1, focus="20% service charge is included",
          fb=plate("“20% SERVICE CHARGE IS INCLUDED”", "0.2", size=46))),
S_("Then the next line",
   el=doc("daniels-foot", [("100% of this service charge", "One hundred percent")], source=DAN, zoom=1.1, focus="100% of this service charge",
          fb=plate("“100% OF THIS SERVICE CHARGE…”", "0.2", size=40))),
S_("is retained by Schwartz Brothers", sfx=[('ep06-stamp:0.3', '0.15')],
   el=doc("daniels-foot", [("retained by Schwartz Brothers", "is retained by")], source=DAN, zoom=1.1, focus="retained by Schwartz Brothers",
          fb=plate("“…RETAINED BY SCHWARTZ BROTHERS”", "0.2", size=40))),
S_("That's the restaurant group behind Daniel's", el=L("hs-spike", ("jb-spike", 1.5)), over=plate("SCHWARTZ BROTHERS = THE OWNER", "0.1", size=46)),
S_("Retained. In plain English, kept", sfx=[('thud:0.3', '0.05')], el=words("Retained.", at="0.05", size=120, y=420) + later("In plain English: kept.", "@{In plain English}", hl=["kept"])),
S_("Now, before anybody gets angry", el=L("at-server", ("cb-server", "@{read the line after}")), over=plate("READ THE NEXT LINE", "@{read the line after}", size=46)),
S_("The servers are paid a base wage",
   el=doc("daniels-foot", [("base wage", "base wage")], source=DAN, zoom=1.1, fb=plate("BASE WAGE + COMMISSION ON SALES", "0.2", size=44))),
S_("So your server does get paid", el=L("at-server2", ("rb-waiter", "@{Just not out of}")), over=plate("PAID · JUST NOT FROM THE 20%", "@{Just not out of}", size=46)),
S_("The company collects it", el=L("cb-pos", ("ww-pos", "@{and the company decides}")), over=plate("THE COMPANY COLLECTS IT", "0.1", out="@{and the company decides}") + plate("THE COMPANY DECIDES THE PAY", "@{and the company decides}", size=46)),
S_("And then: additional gratuity",
   el=doc("daniels-foot", [("purely optional", "purely optional")], source=DAN, zoom=1.1, fb=plate("TIP: “PURELY OPTIONAL”", "0.2", size=48))),
S_("So at Daniel's, the twenty percent works like part of the price", stock=K("steak-plate"), alt=(K("s-check"), "It just lives"),
   el=plate("= PART OF THE PRICE", "0.2", out="@{It just lives}") + plate("…PRINTED AT THE BOTTOM, NOT NEXT TO THE STEAK", "@{It just lives}", size=38) + src(ILL, "0.3")),

# ======================= 3 · FIRN (2:33–3:18) =======================
S_("Second stop. Firn", tag=C3, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')],
   el=doc("firn", [], source=FIRN, zoom=0.75, fb=L("sl-food") + plate("FIRN · POPULUS HOTEL · SEATTLE", "0.2", size=46))),
S_("Same number. A twenty percent service charge",
   el=doc("firn-foot", [("added to all checks", "added to all checks")], source=FIRN, zoom=1.1, fb=plate("“20% … ADDED TO ALL CHECKS”", "0.2", size=46))),
S_("But the next sentence goes the other way", sfx=[('ep06-stamp:0.3', '@{is distributed}')],
   el=doc("firn-foot", [("distributed to our associates", "is distributed")], source=FIRN, zoom=1.1, focus="distributed to our associates",
          fb=plate("“100% … DISTRIBUTED TO OUR ASSOCIATES”", "0.2", size=40))),
S_("on the service and culinary teams",
   el=L("jb-plating", ("at-prep", 2.0)), over=plate("ON THE MENU: “…SERVICE AND CULINARY TEAMS”", "0.2", size=40)),
S_("Culinary. That's the kitchen", el=L("pe-kitchen", ("jb-pan", "@{The cooks who never}")), over=plate("CULINARY = THE KITCHEN", "0.1", size=50)),
S_("And the line about tipping on top",
   el=doc("firn-foot", [("not expected", "not expected")], source=FIRN, zoom=1.1, focus="not expected", fb=plate("TIP: “NOT EXPECTED”", "0.2", size=42))),
S_("but are also one hundred percent distributed",
   el=L("jb-bartender", ("hs-eat", 2.2)), over=plate("ON THE MENU: TIPS 100% TO THE HOURLY TEAM", "0.2", size=40)),
S_("Same twenty percent, same city", sfx=[('ep06-pop:0.25', "@{At Daniel's, it stays}")],
   el=two_menus(FIRN_GIVE("0.3", "@{At Firn}"), DAN_KEEP("@{At Daniel's, it stays}", "@{At Daniel's, it stays}"), "@{At Daniel's, it stays}",
                fb=L("ww-kitchen", ("tb-white", "@{At Daniel's}")) + plate("FIRN → THE STAFF", "@{At Firn}", out="@{At Daniel's}") + plate("DANIEL'S → THE COMPANY", "@{At Daniel's}"))),

# ======================= 4 · ДОВОД ЗА СБОР (3:18–4:11) =======================
S_("Firn's version is the strongest case", tag=C4, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')], stock=K("chefs-restaurant"), alt=(K("chefs-kitchen"), "a fair hearing"),
   el=plate("THE BEST CASE FOR THE FEE", "0.2", size=48) + src(ILL, "0.3")),
S_("In a lot of restaurants, the server gets the tips", el=L("rb-jar", ("hs-griddle", "@{the line cook}")),
   over=plate("SERVER: TIPS", "0.2", out="@{the line cook}") + plate("LINE COOK: HOURLY WAGE", "@{the line cook}")),
S_("on a busy Saturday", el=L("ww-kitchen2", ("hs-burger", 2.2), ("jb-plating", 4.2)), over=plate("A BUSY SATURDAY · JUST AS HARD", "0.2", size=44)),
S_("A flat charge that goes to both sides", stock=K("kitchen-grill"), alt=(K("waitress-order"), "without reprinting"),
   el=plate("ONE CHARGE · THE WHOLE CREW", "0.2", out="@{without reprinting}") + plate("NO NEW PRICES ON THE MENU", "@{without reprinting}", size=44) + src(ILL, "0.3")),
S_("A chef in Oakland named Geoff Davis",
   el=doc("davis", [], source="LOS ANGELES TIMES · VIA YAHOO NEWS · 2026", focus=(400, 180, 1360, 520), zoom=0.9)
      + plate("GEOFF DAVIS · CHEF · OAKLAND", "0.2", y=900, size=44, out="@{after his own}") + plate("HIS 20% CHARGE → ANGRY REVIEWS", "@{after his own}", y=900, size=44)),
S_("People want tips so they can not tip", stock=K("kitchen-slowmo"), dim=0.7,
   el=quote("People want tips so they can not tip. But we have to pay for the labor somewhere.", "GEOFF DAVIS · CHEF · OAKLAND", "LOS ANGELES TIMES · 2026", size=66)),
S_("He has a point", stock=K("kitchen-grill"), dim=0.4, el=plate("THE LABOR GETS PAID · ONE WAY OR ANOTHER", "0.2", size=40) + src(ILL, "0.3")),
S_("The real question is whether", stock=K("menu-hands"), dim=0.55, el=words("Does anybody tell you how?", at="@{whether anybody}", size=96, hl=["tell"])),

# ======================= 5 · ВАШИНГТОН (4:11–5:06) =======================
S_("Now, back to that strange line", tag=C5, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')],
   el=doc("daniels-foot", [("retained by Schwartz Brothers", "strange line")], source=DAN, zoom=1.1, fb=plate("“…RETAINED BY SCHWARTZ BROTHERS”", "0.2", size=42))),
S_("In Washington, somebody has to tell you", el=L("sl-tap", ("sl-patio", "@{both Seattle menus}"), ("sl-food", "@{It isn't just}")),
   over=plate("WASHINGTON: SOMEBODY HAS TO TELL YOU", "0.2", size=40, out="@{It isn't just}") + plate("NOT JUST GOOD MANNERS", "@{It isn't just}", size=46)),
S_("Washington state law says",
   el=doc("rcw-foot", [("itemized receipt", "itemized receipt")], source="RCW 49.46.160 · WASHINGTON STATE LAW", zoom=1.1, focus="itemized receipt",
          fb=plate("WA LAW · RCW 49.46.160", "0.2", size=46))),
S_("what percentage of it goes directly",
   el=doc("rcw-foot", [("percentage of the automatic service charge", "what percentage"), ("directly to the employee", "goes directly")], source="RCW 49.46.160 · WASHINGTON STATE LAW", zoom=1.1, fb=plate("MENU + RECEIPT: WHAT % GOES TO STAFF", "0.2", size=40))),
S_("Seattle's labor office repeats it",
   el=doc("ols-p2" if has("ols-p2", "The disclosure must appear") else "ols-p1", [("The disclosure must appear", "The disclosure must appear")], source="SEATTLE OFFICE OF LABOR STANDARDS", zoom=1.3, frame="strip", focus=(620, 1298, 827, 31),
          fb=plate("SEATTLE OFFICE OF LABOR STANDARDS", "0.2", size=42) + plate("“…ON ITEMIZED RECEIPTS AND ON ANY MENUS”", "@{The disclosure must}", y=880, size=38))),
S_("That's most likely why Daniel's spells out", sfx=[('ep06-pop:0.25', '@{keeps one hundred}')],
   el=doc("daniels-foot", [("100% of this service charge", "keeps one hundred")], source=DAN, zoom=1.1, fb=plate("WHY DANIEL'S SAYS “100% RETAINED”", "0.2", size=40))),
S_("In Washington, you get to read that number", el=L("cb-hand", ("tb-reader", 2.4)), over=plate("YOU READ IT BEFORE YOU PAY", "0.3", size=48)),
S_("Not every state asks for that", stock=K("magnifier-bill"), dim=0.5, el=words("Not every state asks.", at="0.05", size=100)),
S_("Then the pushback started", el=L("cb-red", ("tb-older", "@{Some of it from guests}"), ("at-dining", "@{Some of it from inspectors}")),
   over=plate("THE PUSHBACK", "0.1", out="@{Some of it from guests}") + plate("FROM GUESTS", "@{Some of it from guests}", out="@{Some of it from inspectors}") + plate("FROM INSPECTORS", "@{Some of it from inspectors}")),

# ======================= 6 · ФЛОРИДА (5:06–6:37) =======================
S_("Florida. Duffy's Sports Grill", tag=C6_, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')], stock=K("restaurant-night"), dim=0.62,
   el=words("Duffy's Sports Grill", at="0.1", size=110, y=440) + later("FLORIDA", "0.8", size=64, y=600) + src("SOURCE: FOX NEWS · 2026 · STOCK IMAGE")),
S_("According to Fox News, Duffy's had been adding",
   stock=K("card-terminal"), dim=0.62, el=words("3% “operations fee”", at="@{operations fee}", size=104, hl=["3%"]) + src("SOURCE: FOX NEWS · 2026 · STOCK IMAGE")),
S_("In October, a state restaurant inspection", stock=K("pos-restaurant"), dim=0.6,
   el=words("October: a state inspection", at="0.1", size=92) + src("SOURCE: FOX NEWS · 2026 · STOCK IMAGE")),
S_("The charge and its purpose were on the menu", el=L("tf-reader", ("jb-pad", 2.4)),
   over=plate("ON THE MENU ✓", "0.2", out="@{but it didn't appear}") + plate("ON THE RECEIPT · NOT PROPERLY", "@{but it didn't appear}", size=46)),
S_("Three percent is a lot smaller than twenty", sfx=[('ep06-pop:0.25', '@{than twenty}')],
   el=updown(("DUFFY'S", "3%"), ("SEATTLE", "20%"), "@{than twenty}", note="THE INSPECTOR LOOKED AT WHERE, NOT HOW BIG", noteAt="@{But notice}")),
S_("Duffy's has since announced it ended the fee", el=L("dd-glass", ("dd-espresso", "@{Why, exactly}"), ("rb-cash", "@{So we won't guess}")),
   over=plate("DUFFY'S: FEE ENDED", "0.1", out="@{Why, exactly}") + plate("WHY? FOX DOESN'T SAY", "@{Why, exactly}", out="@{So we won't guess}") + plate("SO WE WON'T GUESS", "@{So we won't guess}")),
S_("What we do know is the rule", el=L("jb-pos"), over=plate("THE RULE DUFFY'S WAS UNDER", "0.1", size=46)),
S_("Since July first of this year", sfx=[('ep06-stamp:0.3', '0.1')],
   el=doc("fl-law", [("July 1, 2026", "Since July first")], source="FLORIDA LAW · VIA FOX ROTHSCHILD · 2026", zoom=0.9, focus=(130, 540, 1100, 620),
          fb=plate("FLORIDA · SINCE JULY 1, 2026", "0.2", size=46) + plate("AMOUNT + PURPOSE · BEFORE YOU ORDER", "@{before you order}", y=880, size=40))),
S_("to post the amount or percentage", el=L("hs-clear", ("jb-drink", "@{before you order}")),
   over=plate("AMOUNT + WHAT IT'S FOR", "0.1", size=46, out="@{before you order}") + plate("BEFORE YOU ORDER", "@{before you order}", size=54)),
S_("On the menu, on the website", el=L("cb-menus", ("tf-phone", "@{in the ordering app}")), over=plate("MENU · WEBSITE · APP", "0.1", size=50)),
S_("And on the receipt, the tip and the fee", el=L("hs-receipt", ("cb-sign", 2.6)), over=plate("RECEIPT: THE FEE ON ITS OWN LINE", "0.2", size=42, out=2.6) + plate("THE TIP ON ANOTHER", 2.6, size=46)),
S_("Florida didn't ban the fees", stock=K("s-check"), dim=0.55, sfx=[('thud:0.3', '0.05')],
   el=words("Florida didn't ban the fees.", at="0.05", size=92, y=420) + later("It moved them to the front of the meal.", "@{It moved them}", size=74, hl=["front"])),
S_("Colorado did something similar",
   el=doc("co-bill", [("service charge", "mandatory service charge"), ("distributed", "is distributed")], source="COLORADO HB25-1090", zoom=1.3, focus=(562, 647, 914, 40),
          fb=L("pe-dining") + plate("COLORADO · JANUARY 2026", "0.2", size=46) + plate("SERVICE CHARGE + WHERE THE MONEY GOES", "@{along with how}", y=880, size=40)), over=plate("COLORADO · JANUARY 2026", "0.2", size=42)),
S_("None of these three states banned the fees", el=L("cb-patio2", ("ww-patio", "@{They just made them}")),
   over=plate("WA · FL · CO: NOT BANNED", "0.1", out="@{They just made them}") + plate("JUST HARDER TO HIDE", "@{They just made them}", size=52)),

# ======================= 7 · КТО ПЛАТИТ (6:37–7:24) =======================
S_("Vicki Parmelee owns Jumby Bay Island Grill", tag=C7, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')], stock=K("waitress-wipe"), dim=0.66,
   el=words("Vicki Parmelee", at="0.1", size=104, y=400) + later("Jumby Bay Island Grill · Jupiter, Fla.", "0.9", size=58, y=540) + src("SOURCE: FOX NEWS · 2026 · STOCK IMAGE")),
S_("She told Fox News", el=L("hs-taco", ("hs-burger", 1.75), ("dd-pitcher", "@{than add a fee}")),
   over=plate("RAISE MENU PRICES", "@{she'd rather raise}", size=50, out="@{than add a fee}") + plate("RATHER THAN A FEE AT THE END", "@{than add a fee}", size=46)),
S_("Here's why. People see that as a gotcha", stock=K("magnifier-bill"), dim=0.7,
   el=quote("People see that as a gotcha, and that last impression is what they remember and share online.", "VICKI PARMELEE · JUMBY BAY ISLAND GRILL", "FOX NEWS · 2026", size=62)),
S_("And she said that when the fee shows up",
   stock=K("cash-tip-bar"), dim=0.62,
   el=words("“Nickel and dimed”", at="@{nickel and dimed}", size=104, y=430) + later("→ they tip less", "@{they tip less}", size=80, y=600, hl=["less"]) + src("SOURCE: FOX NEWS · 2026 · STOCK IMAGE")),
S_("Think about who that hurts", el=L("ds-men", ("ww-kitchen", "@{At a place like Firn}")),
   over=plate("WHO DOES THAT HURT?", "0.1", out="@{At a place like Firn}") + plate("THAT FEE ALREADY PAYS SERVER + COOK", "@{At a place like Firn}", size=40)),
S_("At a place that keeps the fee", el=L("at-dining2", ("cash-tip", "@{comes out of}")) if "cash-tip" in _LIVE else L("at-dining2", ("at-cash", "@{comes out of}")),
   over=plate("KEEPS THE FEE + SMALLER TIP", "0.1", size=44, out="@{comes out of}") + plate("→ OUT OF THE SERVER'S POCKET", "@{comes out of}", size=46)),
S_("Same surprise", stock=K("s-waiter"), dim=0.55, sfx=[('impact:0.3', '0.05')],
   el=words("Same surprise.", at="0.05", size=100, y=420) + later("A different person pays for it.", "@{A different person}", size=80, hl=["different"])),

# ======================= 8 · ЧТО Я БЫ ИСКАЛ (7:24–9:02) =======================
S_("So let's go back to that hundred dollar dinner", tag=C8, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')],
   el=L("tb-wine", ("tb-white", 2.75), ("rb-table", "@{There's a blank line}")),
   over=check([("DINNER FOR TWO", "$100.00", "0.2"), ("SERVICE CHARGE 20%", "+$20.00", "0.4"), ("NOW", "$120.00", "@{The check says}"),
               ("TIP", "", "@{There's a blank line}", {"blank": True})]) + plate("WHAT DO YOU DO?", "@{What do you do}", x=560, size=50)),
S_("Here's what I'd look for", stock=K("menu-hands"), dim=0.35, el=plate("3 THINGS · ABOUT 10 SECONDS", "0.2", size=50) + src(ILL, "0.3")),
S_("First, the footnote at the bottom", stock=K("couple-menu"), el=plate("1 · THE FOOTNOTE", "0.1", size=56) + src(ILL, "0.3")),
S_("That's where both Seattle places put the fee", stock=K("menu-hands"), dim=0.3, el=plate("BOTH SEATTLE MENUS: IN THE FOOTNOTE", "0.1", size=44) + src(ILL, "0.3")),
S_("and in Florida it now has to be posted",
   el=doc("fl-law", [("July 1, 2026", "posted before you order")], source="FLORIDA LAW · VIA FOX ROTHSCHILD · 2026", zoom=0.9, focus=(130, 540, 1100, 620),
          fb=plate("FLORIDA: POSTED BEFORE YOU ORDER", "0.2", size=46))),
S_("Service charge, operations fee", stock=K("pen-paper"), alt=(K("magnifier-bill"), "Whatever it's called"), dim=0.6,
   el=words("Service charge · Operations fee · Admin fee · Living wage surcharge", at="0.05", size=66, y=470) +
      later("Read the sentence next to it.", "@{read the sentence}", size=64, y=760, hl=["Read"]) + src(ILL, "0.3")),
S_("Second, who keeps it", el=L("rb-jar", ("tf-pos3", "@{Somewhere else}"), ("cb-red", "@{Asking is allowed}")),
   over=plate("2 · WHO KEEPS IT?", "0.1", size=56, out="@{Somewhere else}") + plate("ELSEWHERE: A FOOTNOTE · OR ASK", "@{Somewhere else}", out="@{Asking is allowed}") + plate("ASKING IS ALLOWED", "@{Asking is allowed}", size=56)),
S_("Third, the sentence about tipping on top", el=L("tf-reader", ("cb-hand", 2.2)), over=plate("3 · THE SENTENCE ABOUT TIPPING", "0.1", size=46)),
S_("Both Seattle menus say it plainly",
   el=two_menus(DAN_TIP("@{Not expected}", "0.3"), FIRN_TIP("@{Not expected}", "0.6"), "0.4", fb=L("tb-reader") + plate("BOTH MENUS: “NOT EXPECTED”", "0.2", size=48))),
S_("If the fee goes to the staff", el=L("pe-server", ("cb-waiter", "@{I wouldn't feel bad}")),
   over=plate("FEE → STAFF + GOOD SERVICE", "0.1", size=46, out="@{I wouldn't feel bad}") + plate("A BLANK TIP LINE IS FINE", "@{I wouldn't feel bad}", size=48)),
S_("If the company keeps the fee", el=L("at-cash", ("rb-cash", "@{that's where a few}")),
   over=plate("COMPANY KEEPS THE FEE", "0.1", out="@{that's where a few}") + plate("A FEW DOLLARS REACH A PERSON", "@{that's where a few}", size=46)),
S_("Either way, the twenty percent on the bill", el=L("tb-tip1050", ("tb-glasses", "@{The blank line under}")),
   over=check([("SERVICE CHARGE 20%", "THEIR CALL", "0.2"), ("TIP", "", "@{The blank line under}", {"blank": True, "fill": ("YOURS", "@{is yours}")})], head="THE BILL")),
S_("This isn't legal advice", stock=K("pen-paper"), alt=(K("couple-menu"), "But the menu is a document"), dim=0.35,
   el=plate("NOT LEGAL ADVICE · RULES DIFFER BY STATE", "0.2", size=40, out="@{But the menu is a document}") +
      words("The menu is a document.", at="@{But the menu is a document}", size=92, y=440) + later("Read it before you order.", "@{you're allowed to read}", size=74, hl=["before"]) + src(ILL, "0.3")),
S_("If you want to know what's going on", stock=K("restaurant-night"), alt=(K("dining-room"), "On your TV"), dim=0.35,
   el=plate("WHAT'S GOING ON WITH YOUR RESTAURANT BILL", "0.2", size=38, out="@{subscribe}") + plate("ON A TV? SELECT “SUBSCRIBE” WITH YOUR REMOTE", "@{On your TV}", y=150, size=38)),
]

EP["music_at"] = [
    ("Dinner for two comes to a hundred dollars", "audio/t04/music-c0-open.mp3", 0.07),
    ("First stop: Daniel's Broiler", "audio/t08/shady-guise.mp3", 0.07),
    ("Firn's version is the strongest case", "audio/t05/music-c2-history.mp3", 0.075),
    ("Now, back to that strange line", "audio/t08/fact-or-friction.mp3", 0.07),
    ("Florida. Duffy's Sports Grill", "audio/t08/night-falls.mp3", 0.07),
    ("So let's go back to that hundred dollar dinner", "audio/t12/music-c6-back.mp3", 0.075),
]

# заполнители против петель (cloud/gen/t21-fill.py после первой сборки)
_FL = os.path.join(os.path.dirname(__file__), "t21-fill.json")
if os.path.exists(_FL):
    _fill = json.load(open(_FL))
    for _sc in S:
        if _sc["start"] in _fill:
            _it = _fill[_sc["start"]]
            arr = ", ".join("{ f: %s, len: %s%s }" % (jd(f), l, f", at: {t}" if i else "") for i, (f, l, t) in enumerate(_it))
            chans = []
            for f, _, _ in _it:
                c = CH[f.split("-")[0]]
                if c not in chans: chans.append(c)
            e = re.sub(r"clips=\{\[.*?\]\}", lambda m: "clips={[" + arr + "]}", _sc["el"], count=1)
            _sc["el"] = re.sub(r'(<LiveSeq dir="t21live" dur=\{DUR\} src=")[^"]*"', lambda m: m.group(1) + ILL + " · " + " · ".join(chans[:2]) + '"', e, count=1)
USES = {}
for _sc in S:
    for f in re.findall(r'\{ f: "([^"]+)"', _sc.get("el", "")): USES[f] = USES.get(f, 0) + 1

for _sc in S:
    e = _sc.get("el", "")
    if not _sc.get("stock") and "<LiveSeq" not in e and "<Evidence" not in e and "<LiveClip" not in e and not e.startswith("<Drift>"):
        _sc["el"] = "<Drift>" + e + "</Drift>"
if MISSING: print("t21: missing live/evidence:", sorted(set(MISSING)))
_over = {k: v for k, v in USES.items() if v > 3}
if _over: print("t21: live piece used more than 3 times:", _over)
