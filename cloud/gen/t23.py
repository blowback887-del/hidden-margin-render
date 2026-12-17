# T23 «McDonald's Let AI Price Your Big Mac. Then It Got Sued.» — план сцен 17.12.2026.
# Голос 9:53 (Haven Sands, 2 части, tempo 1.0 — сырой темп 164–169 сл/мин уже на целевом ~170).
# Живые кадры — public/broll/t23live (Reuters, ABC News, CBS News, FOX News), ≈50% экрана. Растворения (xfade 8 кадров).
# Визуальная нить: два чека $7.17 / $8.05 — в первом кадре и в развязке.
import json, os, re
from evid import ev

EP = dict(
    comp="T23McD",
    words="src/videos/t23-mcd-words.json",
    text="cloud/voice/t23-text",
    parts=2,
    broll="cloud/broll/t23ev.json",
    audio="audio/t23-voiceover.mp3",
    voice_vol=0.9,
    brand=["t03", "t18", "t19", "t21"],
    music=[],
    lens={},
    xfade=8,
)
_R = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
_LIVE = {f[:-4] for f in os.listdir(f"{_R}/public/broll/t23live")} if os.path.isdir(f"{_R}/public/broll/t23live") else set()
LLEN = json.load(open(os.path.join(os.path.dirname(__file__), "t23-live-lens.json")))
MISSING = []
jd = lambda x: json.dumps(x, ensure_ascii=False)


def meta(name):
    p = f"{_R}/public/evidence/t23/{name}.json"
    return json.load(open(p)) if os.path.exists(p) else None


def has(name, phrase=None):
    m = meta(name)
    if not m: return False
    return phrase is None or phrase in m.get("finds", {})


def doc(name, marks=(), source=None, fb="", **kw):
    if not has(name) or any(not has(name, d) for d, _ in marks):
        MISSING.append(name); return fb
    kw.setdefault("zoom", 0.9)
    fr = kw.pop("frame", "screen")
    return ev("t23", name, marks=list(marks), source=source, frame=fr, **kw)


def plate(text, at, y=150, x=960, size=42, color="C6.accent", out=None):
    o = f" out={{{out}}}" if out else ""
    return f'<Center x={{{x}}} y={{{y}}}><In at={{{at}}}{o} from="fade"><Plate6 at={{{at}}}><Label6 at={{{at}-0.5}} size={{{size}}} color={{{color}}}>{text}</Label6></Plate6></In></Center>'


def src(text, at="0.3"):
    return f"<Source6 at={{{at}}}>{text}</Source6>"


def words(text, at="0.1", size=100, hl=None, y=480):
    return f'<Center y={{{y}}}><Words text={jd(text)} at={{{at}}} size={{{size}}} maxW={{1500}} hl={{{jd(hl or [])}}} /></Center>'


def later(text, at, size=80, y=640, hl=None):
    return f'<Center y={{{y}}}><In at={{{at}}} from="fade"><Words text={jd(text)} at={{{at}}} size={{{size}}} maxW={{1500}} hl={{{jd(hl or [])}}} /></In></Center>'


CH = dict(rt="REUTERS", ab="ABC NEWS", cb="CBS NEWS", fl="FOX NEWS", fu="FOX NEWS")


def L(*clips):
    items, chans = [], []
    for c in clips:
        f, at = (c, None) if isinstance(c, str) else c
        if f not in _LIVE: MISSING.append(f); continue
        ch = CH[f.split("-")[0]]
        if ch not in chans: chans.append(ch)
        items.append("{ f: %s, len: %s%s }" % (jd(f), LLEN.get(f, 3), f", at: {at}" if at is not None and items else ""))
    if not items: return ""
    s = "FOOTAGE · " + " · ".join(chans[:2])
    return '<LiveSeq dir="t23live" fade={8} srcSize={27} dur={DUR} src="' + s + '" clips={[' + ", ".join(items) + "]} />"


def quote(text, who, srcq, at="0.05", size=72, w=1500, y=520):
    return f'<Center y={{{y}}}><QuoteCard at={{{at}}} text={jd(text)} who={jd(who)} src={jd(srcq)} size={{{size}}} w={{{w}}} /></Center>'


def updown(a, b, bat, note=None, noteAt=None, y=520, tone="neutral"):
    n = f' note={jd(note)} noteAt={{{noteAt}}}' if note else ""
    return f'<Center y={{{y}}}><TwoNums at={{0.05}} tone="{tone}" a={{{{ label: {jd(a[0])}, value: {jd(a[1])} }}}} b={{{{ label: {jd(b[0])}, value: {jd(b[1])}, at: {bat} }}}}{n} /></Center>'


def check(rows, total=None, x=960, y=540, head="", at="0.05"):
    rs = []
    for r in rows:
        label, value, rat = r[0], r[1], r[2]
        extra = r[3] if len(r) > 3 else {}
        s = f"{{ label: {jd(label)}, value: {jd(value)}, at: {rat}"
        if extra.get("color"): s += f", color: {extra['color']}"
        rs.append(s + " }")
    t = f" total={{{{ value: {jd(total[0])}, at: {total[1]} }}}}" if total else ""
    return f'<Center x={{{x}}} y={{{y}}}><CheckMath at={{{at}}} head={jd(head)} rows={{[{", ".join(rs)}]}}{t} /></Center>'


DIM = '<AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} />'


def S_(start, el="", **kw):
    return dict(start=start, el=el + kw.pop("over", ""), **kw)


C1, C2, C3, C4, C5, C6_, C7 = (1, "Two Miles"), (2, "The Machine"), (3, "The Answer"), (4, "Optional?"), (5, "What Changed My Mind"), (6, "$800,000"), (7, "Your Big Mac")
RS = "SOURCE: REUTERS · SEPT 2026"

S = [
# ======================= 1 · ДВЕ МИЛИ (0:00–1:05) =======================
S_("A reporter walks into", tag=C1, hard=True, el=L("rt-order", ("rt-717", "@{Seven seventeen}")),
   over=plate("NEW YORK CITY · ONE BIG MAC", "0.3", size=44, out="@{Seven seventeen}") + plate("$7.17", "@{Seven seventeen}", size=64)),
S_("He walks two miles up the road", el=L("rt-drive", ("rt-805", "@{Eight oh five}")),
   over=plate("2 MILES UP THE ROAD · SAME OPERATOR", "0.2", size=42, out="@{Eight oh five}") + plate("$8.05", "@{Eight oh five}", size=64)),
S_("Same burger. Same owner.", sfx=[("ep06-stamp:0.3", "@{Eleven percent}")],
   el=updown(("STORE 1 · NEW YORK", "$7.17"), ("2 MILES AWAY", "$8.05"), "@{Same owner}", tone="bad", note="SAME BIG MAC · +11%", noteAt="@{Eleven percent}") + src(RS)),
S_("In Fresno, California", el=L("rt-ca", ("rt-fresno", "@{A Big Mac for}")),
   over=plate("FRESNO, CALIF. · McDONALD'S APP · SEPT 2026", "0.2", size=40, y=950)),
S_("That's a twenty-one percent markup", sfx=[("ep06-pop:0.25", "0.1")],
   el=updown(("FRESNO · STORE A", "$5.69"), ("≈2 MILES AWAY · STORE B", "$6.89"), "0.05", tone="bad", note="+21% FOR THE SAME BIG MAC", noteAt="0.3") + src(RS)),
S_("And both of those stores are run", el=L("rt-store", ("rt-welcome", "@{There's no franchise}")),
   over=plate("BOTH STORES: RUN BY McDONALD'S ITSELF", "0.2", size=46)),
S_("And a man in DeKalb", el=L("ab-counter", ("ab-counter2", "@{decided he'd had}")),
   over=plate("DEKALB, ILLINOIS", "0.2", size=48, out="@{who says he usually}") + plate("HIS USUAL: QUARTER POUNDER · FRIES · COKE", "@{who says he usually}", size=40)),
S_("He didn't post a rant", sfx=[("ep06-stamp:0.3", "@{He filed a federal}")],
   el=doc("complaint", [("CLASS ACTION", "He filed a federal")], source="THOMAS v. McDONALD'S USA · FILED OCT 2, 2026", zoom=1.0,
          fb=L("fl-court")) + plate("A FEDERAL LAWSUIT", "@{He filed a federal}", y=950, size=48)),
S_("His claim is that McDonald's built", el=L("fl-sign", "rt-fries2") + DIM,
   over=words("A machine that figures out how much you'll put up with.", at="0.3", size=76, hl=["machine"]) + later("Then charges exactly that.", "@{and then charged}", size=70, y=700) + plate("THE LAWSUIT'S CLAIM", "0.1", size=36)),
S_("McDonald's says that's flat wrong", el=L("fl-stmt"),
   over=plate("McDONALD'S: “FLAT WRONG”", "0.2", size=44, y=950)),
S_("So who's right?", el="<Drift>" + words("So who's right?", at="0.1", size=110) + later("The strangest part comes later.", "@{And the strangest part}", size=70, y=660, hl=["strangest"]) + "</Drift>"),

# ======================= 2 · МАШИНА (1:05–3:00) =======================
S_("Inside McDonald's there's a system", tag=C2, hard=True, sfx=[("ep06-whoosh:0.2", "0.05")], el=L("rt-neon", ("rt-sign", "@{Reuters got a look}"), ("rt-crowd", "@{It chews through}"), ("rt-crowd2", "@{nearly fourteen thousand}"), ("ab-counter", "@{and for every item}"), ("rt-boxmac", "@{it spits out}")),
   over=plate("“THE PRICING ENGINE”", "0.3", size=56, out="@{It chews through}") + plate("≈14,000 U.S. RESTAURANTS · MILLIONS OF ORDERS A DAY", "@{It chews through}", size=36, out="@{it spits out}") + plate("→ “THE OPTIMAL PRICE”", "@{it spits out}", size=52)),
S_("Optimal for whom is the question", el="<Drift>" + words("Optimal for whom?", at="0.05", size=120, hl=["whom?"]) + "</Drift>"),
S_("One of those screens tells", el=doc("reuters", [("MEDIUM SENSITIVITY", "medium sensitivity")], source=RS,
   fb="<Drift>" + words("“MEDIUM SENSITIVITY to Price”", at="0.3", size=86, y=420) + later("based in part on: customer willingness to pay in the area", "@{That rating}", size=54, y=600, hl=["area"]) + src("FRANCHISEE SCREEN, AUG 2026 · " + RS) + "</Drift>")),
S_("Not your income, not your name", sfx=[("thud:0.3", "@{Your area}")],
   el="<Drift>" + words("Not your income.", at="0.05", size=90, y=360) + later("Not your name.", "@{not your name}", size=90, y=500) + later("Your area.", "@{Your area}", size=120, y=670, hl=["area."]) + "</Drift>"),
S_("The engine also pulls in", el=L("rt-wendys", ("rt-bk", "@{and the Burger King}"), ("rt-store", "@{so it knows}"), ("rt-welcome", "@{before you drive}")),
   over=plate("IT ALSO READS THE MENUS DOWN THE STREET", "0.2", size=40)),
S_("Two former employees", el=L("rt-menu2", ("ab-arches2", "@{described some of the rules}"), ("ab-sign2", "@{Raise the price only}"), ("ab-store", "@{Raise it only where}"), ("ab-truck", "@{And leave ice cream}"), ("rt-fries", "@{in the summer}")) + DIM,
   over=plate("RULES, PER 2 FORMER EMPLOYEES OF THE VENDOR", "0.1", size=34)
      + later("1 · Raise only items unchanged 2+ years", "@{Raise the price only}", size=58, y=380)
      + later("2 · Raise only where 30%+ of stores already did", "@{Raise it only where}", size=58, y=520)
      + later("3 · Summer: leave ice cream and drinks alone", "@{And leave ice cream}", size=58, y=660, hl=["ice", "cream", "drinks"])
      + src(RS)),
S_("Think about that last one", el=L("rt-fries2", ("rt-crowd2", "@{Somebody sat in a meeting}"), ("rt-burger", "@{is the one people}")),
   over=plate("A MILKSHAKE IN JULY: THE PRICE YOU'D NOTICE", "@{a price hike on a milkshake}", size=40)),
S_("Every business guesses what you'll pay", sfx=[("ep06-pop:0.25", "@{roughly forty percent}")],
   el=doc("nrn", [("40%", "roughly forty percent")], source="NATION'S RESTAURANT NEWS · OCT 2026", focus="40%", zoom=1.3,
          fb=updown(("McDONALD'S AVG MENU PRICES · 2019", "BASE"), ("2024", "+40%"), "@{roughly forty percent}", tone="bad"))
      + plate("+40% · 2019 → 2024 · McDONALD'S OWN FIGURE", "@{roughly forty percent}", y=150, size=40)),
S_("The engine has been running", el=L("rt-neon", "fl-sign"), over=plate("ENGINE IN USE SINCE AT LEAST 2019", "0.1", size=46)),
S_("That doesn't prove the engine", el=L("ab-crew", ("rt-crowd2", "@{Wages went up}"), ("ab-dining", "@{The National Restaurant}"), ("rt-menu", "@{But customers weren't}")),
   over=plate("NOT PROOF · BEEF AND WAGES ROSE TOO", "0.2", size=40, out="@{The National Restaurant}") + plate("RESTAURANT COSTS +36% SINCE 2019 · NATIONAL RESTAURANT ASSN.", "@{The National Restaurant}", size=34, out="@{But customers weren't}") + plate("CUSTOMERS READ MENU BOARDS", "@{But customers weren't}", size=46)),
S_("And then they did the one thing", el=L("ab-dining", ("rt-brick", "@{They stopped coming}")),
   over=later("They stopped coming.", "@{They stopped coming}", size=110, y=520)),
S_("Foot traffic data", el=L("ab-dusk", ("ab-dusk2", "@{shows visits}"), ("ab-arches2", "@{every full month}")),
   over=plate("U.S. VISITS DOWN VS. A YEAR EARLIER · EVERY FULL MONTH, MAR–AUG", "0.2", size=34) + src("PLACER.AI · VIA REUTERS", "0.3")),
S_("In the third quarter", sfx=[("ep06-stamp:0.3", "@{slipped two tenths}")],
   el=doc("ap-sales", [("0.2%", "slipped two tenths")], source="ASSOCIATED PRESS · NOV 4, 2026", focus="0.2%", zoom=1.3, fb=L("ab-sign2", "ab-store"))
      + plate("Q3 U.S. SALES −0.2% · FIRST DROP SINCE EARLY 2025", "@{Small number}", y=150, size=38)),
S_("Over the same stretch, Burger King", sfx=[("ep06-pop:0.25", "0.2")],
   el=updown(("McDONALD'S · U.S. Q3", "−0.2%"), ("BURGER KING", "+8.4%"), "0.3", tone="bad") + src("AP · NOV 2026 · BISNOW / BLOOMBERG")),
S_("So that's the customers' answer", el="<Drift>" + words("Customers answered.", at="0.05", size=96, y=420) + later("Now McDonald's.", "@{Now McDonald's answer}", size=96, y=580, hl=["McDonald's."]) + "</Drift>"),

# ======================= 3 · ОТВЕТ (3:00–4:25) =======================
S_("On October first", tag=C3, hard=True, sfx=[("ep06-whoosh:0.2", "0.05")],
   el=doc("mcd-fact", [("Fact from Fiction", "Separating Fact")], source="McDONALD'S CORPORATE SITE · OCT 1, 2026", fb=L("cb-statement", ("fl-stmt", "@{The first line reads}")))
      + plate("“AI SETS MENU PRICES” → FICTION", "@{The first line reads}", y=950, size=44)),
S_("The tool, the company says", el=L("fl-stmt2", ("cb-statement", "@{It doesn't price}"), ("ab-arches", "@{Owners are free}")),
   over=plate("ONLY RECOMMENDATIONS", "0.2", size=44, y=950, out="@{It doesn't price}") + plate("NOT PER CUSTOMER · NOT BY THE HOUR", "@{It doesn't price}", size=40, y=950, out="@{Owners are free}") + plate("“OWNERS ARE FREE TO IGNORE IT”", "@{Owners are free}", size=44, y=950)),
S_("The next day, Michael Thomas", el=doc("nrn", [("Michael Thomas", "Michael Thomas")], source="NATION'S RESTAURANT NEWS · OCT 6, 2026", fb=L("fl-court2", "fl-court"))
      + plate("FEDERAL COURT, CHICAGO · OCT 2, 2026", "0.4", size=38, y=950)),
S_("to nickel-and-dime consumers", el=doc("dailyrecord", [("nickel-and-dime", "nickel-and-dime")], source="REUTERS VIA THE DAILY RECORD · OCT 9, 2026", fb=L("rt-fries") + DIM + quote("To nickel-and-dime consumers down to the last French fry.", "THE COMPLAINT · THOMAS v. McDONALD'S USA", "OCT 2026 · VIA REUTERS", size=66))),
S_("McDonald's calls the complaint", el=L("ab-sign", ("ab-arches", "@{Nothing has been proven}")),
   over=plate("McDONALD'S: “FULL OF INACCURACIES” · WILL FIGHT IT", "0.2", size=36, out="@{Nothing has been proven}") + plate("AN ACCUSATION · NOT PROVEN · McDONALD'S DENIES IT", "@{Nothing has been proven}", size=36)),
S_("But \"owners are free to ignore it\"", el="<Drift>" + words("“Owners are free to ignore it.”", at="0.05", size=84, y=420) + later("Owners told a different story.", "@{Because owners told}", size=70, y=600, hl=["different"]) + "</Drift>"),
S_("If you've ever stood at a drive-thru", el=L("rt-window", ("rt-bagman", "@{wondered who}"), ("rt-store3", "@{that's exactly the kind}"), ("ab-truck", "@{Subscribe}")),
   over=plate("WHO PICKED THAT NUMBER?", "0.3", size=48, out="@{Subscribe}") + plate("SUBSCRIBE · NEXT: HOW OPTIONAL IS “OPTIONAL”?", "@{Subscribe}", size=38)),

# ======================= 4 · ДОБРОВОЛЬНО? (4:25–6:00) =======================
S_("Five McDonald's owners told Reuters", tag=C4, hard=True, sfx=[("ep06-whoosh:0.2", "0.05")], el=L("ab-store", ("ab-sign2", "@{pressured them}"), ("ab-truck", "@{One former owner}"), ("ab-welcome", "@{A franchisee document}"), ("ab-dusk", "@{and those reports}")),
   over=plate("5 OWNERS: PRESSURED TO USE THE TOOLS", "0.2", size=44, out="@{One former owner}") + plate("CALLS FROM CORPORATE WHEN PRICES STRAYED", "@{One former owner}", size=40, out="@{A franchisee document}") + plate("EVERY DEPARTURE RECORDED · REPORTS 3+ TIMES A YEAR", "@{A franchisee document}", size=36) + src(RS)),
S_("And since January", el=doc("reuters-third", [("Pricing Consultant", "Pricing Consultant")], source="BUSINESS STANDARDS, JAN 2026 · " + RS,
   fb=L("ab-crew", "rt-store") + DIM + quote("Constructively engaging with McDonald's approved Pricing Consultant and Tools.", "McDONALD'S BUSINESS STANDARDS · JAN 2026", RS, size=60))),
S_("In August, the CEO", el=L("ab-dusk2", "rt-sign") + DIM + quote("Pricing non-compliance in certain cases is part of those conversations.", "CHRIS KEMPCZINSKI · CEO · AUG 2026", "EARNINGS CALL · VIA REUTERS", size=62)),
S_("Those conversations, according to the lawsuit", el=L("ab-arches", ("ab-sign", "@{or open more stores}")),
   over=plate("LAWSUIT: …WHETHER AN OWNER CAN RENEW OR EXPAND", "0.2", size=38)),
S_("So the suggestion is optional", sfx=[("thud:0.3", "@{But somebody}")],
   el="<Drift>" + words("Optional.", at="0.05", size=110, y=420) + later("But somebody is keeping score.", "@{But somebody}", size=80, y=600, hl=["score."]) + "</Drift>"),
S_("The best-known example", el=doc("scripps", [("$17.59", "almost eighteen dollars")], source="SCRIPPS NEWS · 2023", focus="$17.59", zoom=1.3,
   fb=L("ab-sign2", ("rt-flag", "@{snapped a menu}"), ("rt-pole", "@{It went everywhere}"), ("rt-bagman", "@{and it's fair to say}"))) + plate("I-95 REST STOP · DARIEN, CONN.", "0.2", y=150, size=42)),
S_("McDonald's called it an outlier", el=L("rt-flag", ("rt-bagman", "@{highway rest stops}")), over=plate("McDONALD'S: AN OUTLIER", "0.1", size=46, out="@{highway rest stops}") + plate("HIGHWAY REST STOPS ALWAYS CHARGE MORE", "@{highway rest stops}", size=42)),
S_("In February 2024, a local paper", sfx=[("ep06-stamp:0.3", "@{Nine ninety-nine}")],
   el=updown(("DARIEN REST STOP · BIG MAC MEAL", "$17.59"), ("NORWALK, A FEW MILES AWAY", "$9.99"), "@{Nine ninety-nine}", tone="bad", note="REST STOPS ALWAYS CHARGE MORE", noteAt="0.3") + src("McDONALD'S APP · FEB 23, 2024 · NEW HAVEN REGISTER")),
S_("The owner of that rest stop", el=L("rt-pole", "fl-sign", "rt-menu2") + DIM + quote("Industry standard advisors.", "THE REST STOP'S FRANCHISEE · HIS OWN LAWSUIT, 2024", "AS CITED IN THOMAS v. McDONALD'S · AN ALLEGATION", size=80)
   + later("The new lawsuit: the same engine.", "@{The new lawsuit says}", size=56, y=820)),
S_("So far, it looks simple", el=L("rt-crowd", ("ab-counter", "@{People noticed}")),
   over=plate("THE MACHINE RAISED THE PRICE", "@{The machine raised}", size=44, out="@{People noticed}") + plate("PEOPLE NOTICED · LEFT · ONE SUED", "@{People noticed}", size=44)),

# ======================= 5 · ПЕРЕДУМАЛ (6:00–7:00) =======================
S_("Here's where I have to change my mind", tag=C5, hard=True, sfx=[("ep06-whoosh:0.2", "0.05")],
   el="<Drift>" + words("Here's where I change my mind.", at="0.05", size=92, hl=["change"]) + "</Drift>"),
S_("According to the franchisees Reuters talked to", el=L("rt-burger", ("rt-kiosk", "@{lately the engine}"), ("rt-fries2", "@{In some cases}"), ("rt-boxmac", "@{Because McDonald's changed}"), ("ab-counter2", "@{When customers walked}")),
   over=plate("LATELY THE ENGINE SAYS: SMALLER INCREASES", "0.2", size=40, out="@{In some cases}") + plate("SOMETIMES: PRICE CUTS", "@{In some cases}", size=52, out="@{Because McDonald's changed}") + plate("NEW GOAL: VALUE", "@{the company's new goal}", size=56)),
S_("In April it relaunched", el=L("ab-menu", ("ab-under3", "@{with items at three}"), ("ab-deals", "@{and a four-dollar}")),
   over=plate("McVALUE · APRIL 2026", "0.2", size=48, out="@{with items at three}") + plate("$3 OR LESS · 4-PC McNUGGETS · SAUSAGE BISCUIT", "@{with items at three}", size=38, out="@{and a four-dollar}") + plate("$4 BREAKFAST · McMUFFIN · HASH BROWN · COFFEE", "@{and a four-dollar}", size=38)),
S_("In November the CEO said it plainly", el=L("rt-sign", "ab-arches2", "ab-dining") + DIM + quote("You need to have good entry-level value, particularly with the low-income consumer.", "CHRIS KEMPCZINSKI · CEO", "NOV 2026 · AP", size=60)
   + later("Not what a company says when business is great.", "@{That's not a sentence}", size=50, y=860)),
S_("And the owners?", sfx=[("ep06-stamp:0.3", "@{About a third}")],
   el="<Drift>" + words("And the owners?", at="0.05", size=90, y=360) + later("≈ 1 in 3 ignored the under-$3 guidance", "@{About a third}", size=74, y=540, hl=["1", "3"]) + src("CEO, AUG 2026 EARNINGS CALL · VIA REUTERS", "@{That's the CEO's}") + "</Drift>"),
S_("Think about what that means", el=L("rt-kiosk", ("rt-menu", "@{is now the thing}"), ("fl-drive", "@{And a lot of the owners}"), ("ab-store", "@{because they're the ones}")),
   over=plate("SAME MACHINE · NEW GOAL: CHEAPER", "@{The same system}", size=44, out="@{And a lot of the owners}") + plate("THE OWNERS PAY THE BILLS · MANY SAY NO", "@{And a lot of the owners}", size=42)),

# ======================= 6 · $800 000 (7:00–8:20) =======================
S_("And the bills are about to get bigger", tag=C6_, hard=True, sfx=[("ep06-whoosh:0.2", "0.05")], el=L("fu-fight", ("fu-85b", "@{McDonald's wants}"), ("fu-wsj", "@{New kitchens}")),
   over=plate("≈ $800,000 PER U.S. RESTAURANT · “NEXT”", "@{McDonald's wants}", size=42, y=950)),
S_("That's on top of the four hundred thousand", sfx=[("ep06-pop:0.25", "@{at least thirty-five}")],
   el=check([("NEXT UPGRADES", "$800K", "0.1"), ("REMODEL / DECADE", "$400K", "0.3"),
             ("NEW TECH (SPENT)", "$35K+", "@{at least thirty-five}", {"color": "C6.loss"})],
            head="ONE McDONALD'S OWNER · ONE RESTAURANT") + src("BLOOMBERG VIA BISNOW · NOV 2026")),
S_("McDonald's says it'll help", el=doc("bisnow", [("$800K", "Some owners have told")], source="BISNOW · NOV 24, 2026 · CITING BLOOMBERG", fb=L("ab-sign", "ab-truck")),
   over=plate("HELP: RENT RELIEF + CAPITAL SUPPORT", "0.2", size=40, y=950, out="@{Some owners have told}") + plate("SOME OWNERS: PROVE IT PAYS FIRST", "@{Some owners have told}", size=46, y=950)),
S_("This month a former owner", el=L("fu-pezold", ("ab-sign2", "@{He said only}"), ("rt-store3", "@{Why remodel}")),
   over=plate("JOHN PEZOLD · FORMER FRANCHISEE · FOX NEWS, DEC 16", "0.2", size=34, y=950, out="@{He said only}") + plate("HIS CLAIM: ONLY ~1 IN 4 EVER WALK IN", "@{He said only}", size=44, y=950)),
S_("Nobody in this fight", el=L("rt-burger", ("rt-fries", "@{Every dollar}"), ("rt-menu2", "@{And there's only one place}"), ("rt-menu", "@{The menu board}")),
   over=plate("$800,000 HAS TO COME BACK FROM SOMEWHERE", "@{Every dollar}", size=42, out="@{The menu board}") + later("The menu board.", "@{The menu board}", size=110, y=520)),
S_("So the lawsuit asks", el="<Drift>" + '<In at={0.05} out={@{Who\'s setting your}} from="fade">' + words("Did a computer fix your price?", at="0.05", size=84, y=430)
   + later("That's for a judge.", "@{That's for a judge}", size=64, y=590) + "</In>"
   + words("Who's setting your price?", at="@{Who's setting your}", size=92, y=300, hl=["your"])
   + later("A franchise owner with a loan", "@{a franchise owner}", size=60, y=470) + later("A corporate office with a goal", "@{a corporate office}", size=60, y=580)
   + later("A machine that knows your neighborhood", "@{and a machine}", size=60, y=690, hl=["neighborhood"]) + "</Drift>"),

# ======================= 7 · ТВОЙ БИГ МАК (8:20–9:53) =======================
S_("So what do you do with that", tag=C7, hard=True, sfx=[("ep06-whoosh:0.2", "0.05")], el=L("rt-window"),
   over=plate("YOUR NEXT BIG MAC", "0.2", size=54)),
S_("There is no such thing as the price", el="<Drift>" + words("There is no “price of a Big Mac.”", at="0.05", size=84, y=420) + later("There are 14,000 of them.", "@{There are fourteen}", size=90, y=600, hl=["14,000"]) + "</Drift>"),
S_("The store nearest your house", el=L("rt-boxmac", ("rt-fresno", "@{and the one two miles}"), ("rt-crowd", "@{Reuters couldn't}"), ("ab-welcome", "@{But the gaps are real}")),
   over=plate("≈ $1 APART · ≈ 2 MILES", "@{about a dollar}", size=50, y=950, out="@{Reuters couldn't}") + plate("NOT PROVEN WHY · BUT THE GAPS ARE REAL", "@{Reuters couldn't}", size=40, y=950)),
S_("The app shows each store's prices", el=L("rt-kiosk", ("rt-bagman", 2.6)), over=plate("1 · SWITCH STORES IN THE APP · COMPARE", "0.2", size=42)),
S_("Highway stops, airports and stadiums", el=L("rt-flag", ("rt-pole", "@{Eat before}")), over=plate("2 · HIGHWAY · AIRPORT · STADIUM = THE OUTLIERS", "0.2", size=38)),
S_("And the cheapest thing on that menu", el=L("ab-under3", ("ab-deals", "@{Ask for the three}"), ("ab-menu", "@{If your store charges}"), ("ab-counter2", "@{You may have found}")),
   over=plate("3 · ASK FOR THE $3 ITEMS BY NAME", "0.2", size=44, out="@{If your store charges}") + plate("MORE THAN $3? MAYBE AN OWNER WHO SAID NO", "@{If your store charges}", size=38)),
S_("Remember that reporter in New York", hard=True, el=L("rt-717", ("rt-805", "@{eight oh five two}")),
   over=plate("$7.17", "0.3", size=64, x=620, out="@{eight oh five two}") + plate("$8.05 · 2 MILES UP THE ROAD", "@{eight oh five two}", size=52)),
S_("Nobody lied to him", el=L("rt-bag", ("rt-brick", "@{The machine just knew}")),
   over=plate("BOTH PRICES WERE REAL", "0.2", size=50, out="@{The machine just knew}") + plate("THE MACHINE KNEW THE NEIGHBORHOOD", "@{The machine just knew}", size=46)),
S_("The question is whether you do", el=L("ab-dusk2", "rt-brick") + DIM + words("Does it know yours better than you do?", at="0.05", size=78, y=440, hl=["you"])
   + plate("ON A TV? SELECT “SUBSCRIBE” WITH YOUR REMOTE", "@{On your TV}", y=150, size=38)),
]

EP["music_at"] = [
    ("A reporter walks into", "audio/t08/dollar-signs.mp3", 0.07),
    ("Inside McDonald's there's a system", "audio/t08/system-corruption.mp3", 0.07),
    ("On October first", "audio/t04/music-c4-knew.mp3", 0.07),
    ("Five McDonald's owners told Reuters", "audio/t05/music-c3-middlemen.mp3", 0.07),
    ("Here's where I have to change my mind", "audio/t08/free-advice.mp3", 0.065),
    ("So what do you do with that", "audio/t12/music-c5-sold.mp3", 0.075),
]

USES = {}
for _sc in S:
    for f in re.findall(r'\{ f: "([^"]+)"', _sc.get("el", "")): USES[f] = USES.get(f, 0) + 1
for _sc in S:
    e = _sc.get("el", "")
    if not _sc.get("stock") and "<LiveSeq" not in e and "<Evidence" not in e and "<LiveClip" not in e and not e.startswith("<Drift>"):
        _sc["el"] = "<Drift>" + e + "</Drift>"
if MISSING: print("t23: missing live/evidence:", sorted(set(MISSING)))
_over = {k: v for k, v in USES.items() if v > 3}
if _over: print("t23: live piece used more than 3 times:", _over)
