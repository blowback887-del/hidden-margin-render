# T22 «Restaurants Added a Health Fee. Then the City Checked.» — план сцен 16.12.2026.
# Голос ~9:36 (Haven Sands, 2 части). Живые кадры — общие планы залов/кухонь/чеков из t21live (ILLUSTRATIVE FOOTAGE · канал),
#   ни один кусок не выдаётся за Osteria La Buca, Funke, Rye, Alimento, Blue Plate, Squat and Gobble или рестораны Брэвига.
# Начало 0:00–1:00: чек-пример строки $4.75 + страницы-улики (Today/Yahoo, AP, LA-таблица, LAist, Technomic).
# Визуальная нить: строка EMPLOYEE HEALTH 5% $4.75 — в первом кадре и в развязке.
import json, os, re
from evid import ev

EP = dict(
    comp="T22Health",
    words="src/videos/t22-health-words.json",
    text="cloud/voice/t22-text",
    parts=2,
    broll="cloud/broll/t21.json",
    audio="audio/t22-voiceover.mp3",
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
LLEN = json.load(open(os.path.join(os.path.dirname(__file__), "t21-live-lens.json")))
_l = os.path.join(os.path.dirname(__file__), "t21-lens.json")
if os.path.exists(_l): EP["lens"] = {int(k): v for k, v in json.load(open(_l)).items()}
MISSING = []
USES = {}
jd = lambda x: json.dumps(x, ensure_ascii=False)


def meta(name):
    p = f"{_R}/public/evidence/t22/{name}.json"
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
    return ev("t22", name, marks=list(marks), source=source, frame=fr, **kw)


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
    s = f'{{ src: "evidence/t22/{name}.png", size: [{W_}, {H_}], crop: {{ x: {round(x)}, y: {round(y)}, w: {round(w)}, h: {round(h)} }}'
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


DIM = '<AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} />'


def S_(start, el="", stock=None, alt=None, **kw):
    d = dict(start=start, el=el + kw.pop("over", ""), **kw)
    if stock: d["stock"] = stock
    if alt: d["alt"] = alt
    return d


ILLS = lambda s: src(ILL + " · " + s, "0.3")
C1, C2, C3, C4, C5, C6_, C7, C8 = (1, "The Line"), (2, "Why a Fee"), (3, "San Francisco"), (4, "The Books"), (5, "The City Answers"), (6, "Minnesota"), (7, "What Changed My Mind"), (8, "Your Next Check")
RECEIPT = lambda hl_at: check([("SHORT RIB RAVIOLI", "·", "0.15"), ("STEAK", "·", "0.3"), ("EMPLOYEE HEALTH 5%", "$4.75", hl_at, {"color": "C6.loss"})],
                              head="DINNER CHECK · SHERMAN OAKS, CALIF. · JAN 2023", x=1300)

S = [
# ======================= 0 · СТРОКА В ЧЕКЕ (0:00–0:55) =======================
S_("Four dollars and seventy-five cents", hard=True, tag=C1,
   el=L("tb-check", ("hs-receipt", "@{right under}"), ("dd-receipt", "@{One line}")),
   over=RECEIPT("@{One line}") + plate("$4.75 · “EMPLOYEE HEALTH”", "@{Five percent}", x=560, y=160, size=46)),
S_("Ashley Nichole asked the hostess",
   el=doc("nichole", [("employee health", "what that was")], source="TODAY / YAHOO NEWS · JAN 2023", zoom=0.85,
          fb=L("at-server", ("cb-server", "@{And the hostess}")) + plate("ASHLEY NICHOLE · DINER", "0.2", size=44))),
S_("Oh, that's our health care", el=L("at-server2") + DIM + quote("Oh, that's our health care.", "THE HOSTESS, AS ASHLEY NICHOLE RETOLD IT", "TIKTOK · VIA TODAY · JAN 2023", size=76)),
S_("So here's the question nobody", el=L("tb-white", ("tb-reader", "@{When you pay}")),
   over=words("Does the health fee buy anybody health care?", at="@{When you pay}", size=82, hl=["health", "care?"], y=500)),
S_("One city actually counted", sfx=[('ep06-stamp:0.3', '@{about forty cents}')],
   el=doc("ap", [("40 percent", "about forty cents")], source="ASSOCIATED PRESS · SEPT 2012", zoom=0.9,
          fb=L("cb-pos") + plate("ONE CITY COUNTED", "0.2", size=50))
      + plate("40¢ OF EVERY $1 → NOT HEALTH CARE", "@{about forty cents}", y=900, size=44)),
S_("We'll get to where it went",
   el=updown(("COLLECTED", "$40,000"), ("SPENT", "$500"), "@{and spent five hundred}", tone="bad", note="ONE RESTAURANT · WE'LL GET THERE", noteAt="@{and spent five hundred}")),
S_("First, what people did about it", tag=C1, el=L("cb-hand", ("tb-glasses", "@{In Los Angeles}"), ("hs-receipt2", "@{started photographing}")),
   over=plate("WHAT PEOPLE DID", "0.1", size=50, out="@{In Los Angeles}") + plate("LOS ANGELES · DINERS PHOTOGRAPH RECEIPTS", "@{In Los Angeles}", size=40)),
S_("They built a public spreadsheet", sfx=[('ep06-pop:0.25', '@{the Restaurant Surcharge}')],
   el=doc("la-sheet", [("Surcharge", "the Restaurant Surcharge")], source="r/LOSANGELES · PUBLIC GOOGLE SHEET · 2023", zoom=0.85,
          fb=L("ww-printer") + plate("“RESTAURANT SURCHARGE OFFENDERS LIST”", "@{the Restaurant Surcharge}", size=42))),
S_("Within a few weeks it was closing in", el=L("hs-receipt2", ("tb-tip", "@{three hundred restaurants}")),
   over=plate("≈ 300 RESTAURANTS ON THE LIST", "@{three hundred restaurants}", size=50) + src("SOURCE: LAIST · 2023")),
S_("Washington, D.C. built one", el=doc("dc-list", [("227 restaurants", "Washington")], source="WASHINGTONIAN · JAN 2024", zoom=0.9,
          fb=L("ww-couple") + plate("WASHINGTON, D.C. · 227 RESTAURANTS", "0.1", size=44)) + plate("CHICAGO TOO", "@{Chicago built one}", y=900, size=44)),
S_("And when a research firm asked", el=L("tb-couple", ("tb-older", "@{the most common answer}")),
   over=plate("SURVEY · 1,000 AMERICANS · TECHNOMIC", "0.2", size=40, out="@{the most common answer}") + plate("A FEE ADDED AUTOMATICALLY?", "@{the most common answer}", size=46)),
S_("Four in ten said they'd be less likely", sfx=[('ep06-pop:0.25', '0.1')],
   el=doc("rb", [("Technomic", "Four in ten")], source="RESTAURANT BUSINESS · TECHNOMIC SURVEY · 2023", zoom=0.9,
          fb="") + plate("4 IN 10 · LESS LIKELY TO COME BACK", "0.15", y=900, size=46)),
S_("That's the choice you've got at the table", el=L("dd-glass", ("cb-red", "@{ask them to take it off}"), ("dd-street", "@{or don't come back}")),
   over=plate("PAY IT", "0.1", out="@{ask them to take it off}") + plate("ASK TO REMOVE IT", "@{ask them to take it off}", out="@{or don't come back}") + plate("DON'T COME BACK", "@{or don't come back}", size=50)),

# ======================= 1 · ЗАЧЕМ СБОР (0:55–2:50) =======================
S_("So why put it at the bottom", tag=C2, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')], el=L("jb-plating", ("hs-eat", "@{Why not just charge more}")),
   over=plate("WHY NOT JUST RAISE THE PRICE?", "@{Why not just charge more}", size=46)),
S_("This October, the head of the Illinois",
   el=doc("axios-toia", [("Toia", "the head of the Illinois")], source="AXIOS CHICAGO · OCT 28, 2026", zoom=0.9,
          fb=L("jb-pad", ("cb-pos", 2.0)) + plate("SAM TOIA · ILLINOIS RESTAURANT ASSOCIATION", "0.2", size=38))),
S_("If you raise prices three or five percent", el=L("tb-dining", ("pe-dining", 2.4)) + DIM +
   quote("If you raise prices 3% or 5%, you could lose 3 to 5% of butts in seats.", "SAM TOIA · ILLINOIS RESTAURANT ASSOCIATION", "AXIOS CHICAGO · OCT 2026", size=62)),
S_("But a fee you can remove", el=L("jb-pad", ("tb-total", "@{Customers might be}")),
   over=plate("A REMOVABLE FEE · “FOR STAFF HEALTH CARE”", "0.2", size=40, out="@{Customers might be}") + plate("“CONSUMERS COULD BE MORE OK WITH THAT”", "@{Customers might be}", size=40)),
S_("Think about what that does", el=L("cb-menus", ("tb-tip", "@{The fee shows up}"), ("tb-check", 4.4)),
   over=plate("MENU PRICE: LOW", "@{The menu price stays low}", out="@{The fee shows up}") + plate("THE FEE: AFTER YOU'VE EATEN", "@{The fee shows up}", size=46)),
S_("And the \"you can remove it\" part is real", el=L("tb-wine", ("dd-room", "@{In Beverly Hills}")),
   over=plate("BEVERLY HILLS · FUNKE · 4% “WELLNESS CHARGE”", "@{In Beverly Hills}", size=38)),
S_("The fine print said guests",
   el=doc("funke", [("Funke", "fine print")], source="THE DAILY DOT · MAY 2024", zoom=0.9,
          fb=L("hs-receipt") + plate("“CAN BE REMOVED UPON REQUEST”", "0.2", size=44))),
S_("A diner named Cary posted", el=L("tf-phone", ("tb-total", "@{A seven-hundred}"), ("hs-receipt2", "@{He hadn't read}")),
   over=plate("MOTHER'S DAY · $740 DINNER", "@{A seven-hundred}", size=48, out="@{By the time}") + plate("THE FEE WAS OPTIONAL · HE'D ALREADY PAID", "@{By the time}", size=40)),
S_("About one point eight million people", stock=K("magnifier-bill"), dim=0.55, el=words("1.8 million views", at="0.1", size=110, hl=["1.8"]) + src("THE DAILY DOT · 2024 · STOCK IMAGE")),
S_("Removable only works if you know", stock=K("s-check"), dim=0.5, sfx=[('thud:0.3', '0.05')],
   el=words("“Removable” only works if you know it's there.", at="0.05", size=84, y=430) + later("The restaurant picks the font size.", "@{And the restaurant decides}", size=70, hl=["font"])),
S_("In Dallas, a small-plates restaurant", el=L("ww-couple2", ("tb-patio", "@{The owners pointed}"), ("tf-phone", "@{Diners pointed}")),
   over=plate("DALLAS · RYE · 3% FOR STAFF HEALTH CARE", "0.2", size=40, out="@{The owners pointed}") + plate("OWNERS: SIGNS + QR CODES", "@{The owners pointed}", out="@{Diners pointed}") + plate("DINERS: YELP + GOOGLE REVIEWS", "@{Diners pointed}", size=44)),
S_("In Los Angeles, the chef who owns", el=L("jb-kitchen", ("hs-griddle", "@{got roasted}")),
   over=plate("LOS ANGELES · ALIMENTO · 4% HEALTH SURCHARGE", "0.2", size=40)),
S_("His answer, more or less",
   el=doc("alimento", [("hardly unique", "why me")], source="LOS ANGELES MAGAZINE · JULY 2023", zoom=0.9,
          fb=L("jb-kitchen") + plate("ALIMENTO · 4% HEALTH SURCHARGE", "0.2", size=44))
      + plate("“HARDLY UNIQUE” · DOZENS, MAYBE HUNDREDS", "@{Dozens}", y=900, size=40)),
S_("Fine. Then where does the money go", stock=K("pen-paper"), dim=0.6, el=words("Where does the money go?", at="@{Then where}", size=104, hl=["go?"])),
S_("If nobody ever walked you through", stock=K("restaurant-night"), alt=(K("dining-room"), "@{Subscribe}"), dim=0.45,
   el=plate("THE BOTTOM OF YOUR BILL, EXPLAINED", "0.2", size=42, out="@{Subscribe}") + plate("SUBSCRIBE · NEXT: SOMEONE OPENED THE BOOKS", "@{Subscribe}", size=40)),

# ======================= 2 · САН-ФРАНЦИСКО (3:00–4:20) =======================
S_("That place is San Francisco", tag=C3, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')], stock=K("dining-room"), dim=0.6,
   el=words("San Francisco", at="0.1", size=120, y=430) + later("A law: employers must spend on workers' health care", "@{The city passed}", size=58, y=600) + src(ILL, "0.3")),
S_("roughly a dollar to three dollars", stock=K("chefs-kitchen"), dim=0.6, el=words("$1–$3 per worker, per hour", at="0.05", size=92, hl=["$1–$3"]) + src("SAN FRANCISCO LAW · LARGER EMPLOYERS · " + ILL)),
S_("A lot of restaurants didn't raise", el=L("dd-receipt", ("hs-receipt", "@{They added a line}"), ("tb-check", "@{Three to five percent}")),
   over=check([("DINNER", "·", "0.2"), ("HEALTH SURCHARGE", "3–5%", "@{They added a line}", {"color": "C6.loss"})], head="EXAMPLE · A SAN FRANCISCO CHECK", x=1300)
        + plate("OFTEN IN FINE PRINT", "@{often in fine print}", x=560, size=44)),
S_("In one year, twenty eleven", sfx=[('ep06-stamp:0.3', '@{almost fourteen million}')],
   el=doc("ap", [("14 million", "almost fourteen million")], source="ASSOCIATED PRESS · SEPT 2012", zoom=0.95,
          fb=words("2011: almost $14 million", at="0.2", size=96))),
S_("Then the Associated Press went through",
   el=doc("ap", [("40 percent", "Roughly forty percent")], source="ASSOCIATED PRESS · SEPT 2012", zoom=0.95,
          fb=words("≈ 40% not spent on health care", at="0.2", size=90))
      + plate("≈ 40% · NOT SPENT ON WORKERS' HEALTH CARE", "@{Roughly forty percent}", y=900, size=40)),

# ======================= 3 · ИМЕНА (4:20–5:00) =======================
S_("Now look at the names", tag=C4, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')],
   el=doc("ap", [("Blue Plate", "The Blue Plate")], source="ASSOCIATED PRESS · SEPT 2012", zoom=0.95, fb=plate("THE BLUE PLATE · SAN FRANCISCO", "0.2", size=46))),
S_("It spent five hundred", sfx=[('impact:0.3', '0.05')],
   el=updown(("THE BLUE PLATE · COLLECTED", "$40,000"), ("SPENT", "$500"), "0.05", tone="bad", note="SAN FRANCISCO · 2011 · AP", noteAt="0.4")),
S_("A group called Squat and Gobble",
   el=doc("ap", [("Squat and Gobble", "Squat and Gobble")], source="ASSOCIATED PRESS · SEPT 2012", zoom=0.95,
          fb=plate("SQUAT AND GOBBLE · 5 RESTAURANTS", "0.2", size=46))
      + plate("$160,000+ COLLECTED · $0 FROM THE WORKERS' ACCOUNT", "@{and spent nothing}", y=900, size=38)),
S_("So customers paid", stock=K("cash-tip-bar"), dim=0.55, sfx=[('thud:0.3', '@{The money sat}')],
   el=words("Customers paid.", at="0.05", size=96, y=380) + later("The money sat.", "@{The money sat}", size=96, y=520) + later("The workers never saw most of it.", "@{And the people}", size=70, y=660, hl=["never"])),
S_("A handful of ordinary San Franciscans", el=L("cb-crowd", ("tb-older", "@{They sat on}"), ("tb-man", "@{they looked at}")),
   over=plate("CIVIL GRAND JURY · SAN FRANCISCO · 2012", "@{They sat on}", size=40, out="@{they looked at}") + plate("≈ 3 DOZEN RESTAURANTS THEY ATE AT", "@{they looked at}", size=42)),
S_("The man who led it", el=doc("ap-jury", [("Busse", "Mark Busse")], source="ASSOCIATED PRESS · SEPT 2012", zoom=0.9,
          fb=L("ds-men") + plate("MARK BUSSE · RETIRED REAL ESTATE AGENT", "0.2", size=40))),
S_("But finding out restaurants were making a profit", el=L("tb-white2") + DIM +
   quote("To discover they would make profits off surcharges really turned our stomachs.", "MARK BUSSE · LED THE GRAND JURY REVIEW", "ASSOCIATED PRESS · 2012", size=64)),

# ======================= 4 · ГОРОД ОТВЕТИЛ (5:00–5:45) =======================
S_("Then the city answered", tag=C5, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')], el=L("dd-street", ("cb-outdoor", 1.6)), over=plate("SAN FRANCISCO · JANUARY 2013", "0.2", size=46)),
S_("the city attorney sent letters",
   el=doc("abc7", [("50 restaurants", "more than fifty restaurants")], source="ABC7 SAN FRANCISCO · JAN 2013", zoom=0.9,
          fb=L("dd-street") + plate("JAN 2013 · 50+ RESTAURANTS · FRAUD INVESTIGATION", "0.2", size=38))),
S_("The deal was blunt", stock=K("pen-paper"), dim=0.6, sfx=[('ep06-stamp:0.3', '@{or get sued}')],
   el=words("Spend it on your workers.", at="@{Spend the money}", size=92, y=430) + later("Or get sued.", "@{or get sued}", size=92, y=580, hl=["sued."])),
S_("By the end of that year", sfx=[('ep06-pop:0.25', '@{more than two million}')],
   el=doc("missionlocal", [("2 million", "more than two million")], source="MISSION LOCAL · DEC 2013", zoom=0.95,
          fb=words("$2 million → 4,000 workers", at="0.2", size=90))
      + plate("$2M+ · ≈ 4,000 WORKERS · 38 RESTAURANTS · 0 LAWSUITS", "@{about four thousand}", y=900, size=36)),
S_("So that's the story, right", el=L("cb-patio", ("tb-order", "@{Customers get mad}"), ("cb-outdoor", "@{The government steps in}")),
   over=plate("GRAB A LITTLE EXTRA", "0.3", out="@{Customers get mad}") + plate("CUSTOMERS GET MAD", "@{Customers get mad}", out="@{The government steps in}") + plate("GOVERNMENT STEPS IN · FEES GO AWAY?", "@{The government steps in}", size=42)),

# ======================= 5 · МИННЕСОТА (5:45–7:20) =======================
S_("Minnesota tried exactly that", tag=C6_, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')],
   el=doc("axios-mn", [("first state", "first state to ban")], source="AXIOS TWIN CITIES · DEC 2024", zoom=0.9,
          fb=L("dd-receipt", ("tb-check", 2.0)) + plate("MINNESOTA · JAN 1, 2025 · FEES BANNED", "0.2", size=40))),
S_("Health and wellness fee, service fee, gone", stock=K("menu-hands"), dim=0.6,
   el=words("Health & wellness fee · Service fee", at="0.05", size=78, y=430) + later("→ in the menu price", "@{Whatever you pay}", size=80, y=600, hl=["menu"]) + src(ILL, "0.3")),
S_("Now meet Ryan Brevig",
   el=doc("kaal", [("Brevig", "Ryan Brevig")], source="KAAL ABC 6 · ROCHESTER, MINN. · JAN 2025", zoom=0.9,
          fb=L("jb-pos", ("ww-printer", 2.2)) + plate("RYAN BREVIG · RESTAURANT OWNER · ROCHESTER, MINN.", "0.2", size=38))),
S_("His wellness fee was two percent", el=L("pe-kitchen", ("hs-receipt2", "@{He says about}")),
   over=plate("2% WELLNESS FEE → STAFF HEALTH INSURANCE", "0.2", size=38, out="@{He says about}") + plate("≈ 98% OF GUESTS: FINE WITH IT", "@{He says about}", size=44, out="@{He just took it}") + plate("THE OTHER 2%: TAKEN OFF", "@{He just took it}", size=46)),
S_("The law ended his fee", el=L("jb-kitchen", ("ww-kitchen", "@{But the way}")),
   over=plate("FEE: ENDED", "0.1", out="@{He kept offering}") + plate("INSURANCE: STILL OFFERED", "@{He kept offering}", out="@{But the way}") + plate("PAID FOR DIFFERENTLY", "@{But the way}", size=46)),
S_("And after he told his staff", sfx=[('impact:0.3', '@{seven of them}')],
   el=doc("kaal", [("canceled coverage", "seven of them")], source="KAAL ABC 6 · JAN 2025", zoom=1.0,
          fb=L("ww-kitchen2") + plate("HE TELLS HIS STAFF: THE PLAN IS CHANGING", "0.2", size=40, out="@{seven of them}") + words("7 workers canceled their coverage", at="@{seven of them}", size=88, hl=["7"]))),
S_("That's not what anybody who hated these fees", el=L("hs-griddle", ("jb-pan", "@{At Brevig's place}")),
   over=plate("THE ANGER: MONEY DIDN'T GO WHERE THE RECEIPT SAID", "0.2", size=36, out="@{At Brevig's place}") + plate("HERE IT DID · THE BAN ENDED THAT TOO", "@{At Brevig's place}", size=42)),
S_("And plenty of Minnesota restaurants", el=L("jb-pos", ("ww-pos", "@{added a three percent}")),
   over=plate("MENU PRICES · NUDGED UP", "@{They nudged}", out="@{added a three percent}") + plate("+3% CREDIT CARD FEE (STILL ALLOWED)", "@{added a three percent}", size=42)),
S_("By that summer, a Minneapolis",
   el=doc("strib-card", [("class-action", "possible class action")], source="MINNESOTA STAR TRIBUNE · JULY 2025", zoom=0.9,
          fb=L("cb-pos") + plate("JULY 2025 · CLASS ACTION OVER A 2.5% CARD FEE", "0.2", size=38))
      + plate("A LAWSUIT IS AN ALLEGATION", "0.3", y=150, size=34)),
S_("The fee changed its name", stock=K("card-terminal"), dim=0.55, sfx=[('thud:0.3', '0.05')],
   el=words("The fee changed its name.", at="0.05", size=92, y=430) + later("The total barely moved.", "@{The total on your bill}", size=80, hl=["barely"])),

# ======================= 6 · ПЕРЕДУМАЛ (7:20–8:05) =======================
S_("I'll be honest with you", tag=C7, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')], stock=K("couple-dinner"), dim=0.55,
   el=words("I thought the fee was the problem.", at="@{I started this}", size=84, y=430) + later("I don't anymore.", "@{I don't think}", size=90, y=590, hl=["don't"])),
S_("The owner of the Blue Plate said", el=L("jb-plating", ("at-prep", "@{Not every gap}")),
   over=plate("BLUE PLATE OWNER: YOUNG, HEALTHY STAFF · FEW BILLS", "0.2", size=36, out="@{Not every gap}") + plate("NOT EVERY GAP = POCKETED CASH", "@{Not every gap}", size=44)),
S_("The real problem is that the bottom line", stock=K("magnifier-bill"), alt=(K("s-elderly-bill"), "@{In San Francisco}"), dim=0.6,
   el=words("You're asked to trust a line you can't check.", at="0.1", size=80, y=430, hl=["can't"]) + later("San Francisco needed a grand jury and the city attorney.", "@{In San Francisco}", size=54, y=640)),

# ======================= 7 · ЧТО ДЕЛАТЬ (8:05–9:36) =======================
S_("So what do you do with your next check", tag=C8, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')], el=L("tb-reader", ("cb-menus", 1.8)),
   over=plate("YOUR NEXT CHECK", "0.2", size=54)),
S_("Look at the bottom of the menu", stock=K("couple-menu"), alt=(K("menu-hands"), "@{If you see a fee}"),
   el=plate("1 · READ THE BOTTOM OF THE MENU · BEFORE YOU ORDER", "0.1", size=36, out="@{If you see a fee}") + plate("ASK: CAN YOU TAKE IT OFF? WHO GETS IT?", "@{If you see a fee}", size=40) + src(ILL, "0.3")),
S_("In a lot of places you can simply say", el=L("cb-waiter", ("at-server", 2.2)), over=plate("“PLEASE REMOVE THAT.”", "0.3", size=58)),
S_("Second, a fee is not a tip", stock=K("waitress-order"), alt=(K("cash-tip-bar"), "@{If that fee goes}"),
   el=plate("2 · A FEE IS NOT A TIP", "0.1", size=50, out="@{More than a quarter}") + plate("MORE THAN 1 IN 4 WOULD SKIP THE TIP", "@{More than a quarter}", size=40, out="@{If that fee goes}") + plate("YOUR SERVER MAY STILL BE COUNTING ON YOU", "@{If that fee goes}", size=38) + src(ILL, "0.3")),
S_("And depending on where you live", sfx=[('ep06-pop:0.25', '@{Florida makes them}')], el=L("hs-clear", ("jb-drink", "@{Florida makes them}"), ("sl-food", "@{California passed}")),
   over=plate("COLORADO: AMOUNT + WHO GETS IT, UP FRONT", "@{Colorado now makes}", size=38, out="@{Florida makes them}") + plate("FLORIDA: DISCLOSED BEFORE YOU ORDER", "@{Florida makes them}", size=40, out="@{California passed}") + plate("CALIFORNIA: RESTAURANTS CARVED OUT", "@{California passed}", size=40)),
S_("Back to that four dollars", hard=True, el=L("tb-check", ("tb-glasses", "@{Maybe it didn't}")),
   over=RECEIPT("0.2") + plate("THE ONE TIME A CITY CHECKED: ≈ 40¢ OF $1 MISSED", "@{The one time}", x=760, y=160, size=36)),
S_("So here's one question you can ask", stock=K("restaurant-night"), alt=(K("dining-room"), "@{And on your TV}"), dim=0.45,
   el=words("“Where does this go?”", at="@{Where does this go}", size=104, y=440) + later("Can't tell you? Ask them to take it off.", "@{If they can't}", size=60, y=600)
      + plate("ON A TV? SELECT “SUBSCRIBE” WITH YOUR REMOTE", "@{And on your TV}", y=150, size=38)),
]

EP["music_at"] = [
    ("Four dollars and seventy-five cents", "audio/t04/music-c0-open.mp3", 0.07),
    ("So why put it at the bottom", "audio/t08/shady-guise.mp3", 0.07),
    ("That place is San Francisco", "audio/t08/fact-or-friction.mp3", 0.07),
    ("Minnesota tried exactly that", "audio/t05/music-c2-history.mp3", 0.075),
    ("I'll be honest with you", "audio/t08/night-falls.mp3", 0.065),
    ("So what do you do with your next check", "audio/t12/music-c6-back.mp3", 0.075),
]

USES = {}
for _sc in S:
    for f in re.findall(r'\{ f: "([^"]+)"', _sc.get("el", "")): USES[f] = USES.get(f, 0) + 1
for _sc in S:
    e = _sc.get("el", "")
    if not _sc.get("stock") and "<LiveSeq" not in e and "<Evidence" not in e and "<LiveClip" not in e and not e.startswith("<Drift>"):
        _sc["el"] = "<Drift>" + e + "</Drift>"
if MISSING: print("t22: missing live/evidence:", sorted(set(MISSING)))
_over = {k: v for k, v in USES.items() if v > 3}
if _over: print("t22: live piece used more than 3 times:", _over)
