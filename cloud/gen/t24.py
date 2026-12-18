# T24 «Americans Are Done With Tipping. Now Restaurants Are Fighting Back» — план сцен 18.12.2026.
# Голос 10:24 (Haven Sands, 2 части, tempo 0.95). Три живые вставки со звуком из WFMY (Эмили Перселл ×2, постоянная гостья).
# Живые кадры — public/broll/t24live: WFMY News 2 (Freeman's, Гринсборо) и FOX 5 Atlanta (T's Brunch Bar — НЕ The Local,
# поэтому подпись ILLUSTRATIVE). Растворения 8 кадров. Визуальная нить: табличка на двери паба — в первом кадре и в развязке.
import json, os, re
from evid import ev

EP = dict(
    comp="T24Tips",
    words="src/videos/t24-tip-words.json",
    text="cloud/voice/t24-text",
    parts=2,
    broll="cloud/broll/t24ev.json",
    audio="audio/t24-voiceover.mp3",
    voice_vol=0.9,
    brand=["t03", "t14", "t18", "t19", "t21"],
    music=[],
    lens={},
    xfade=8,
    inserts=[
        dict(before="And the owners? They didn't take", dur=6.75),
        dict(before="A longtime staff member told", dur=3.7),
        dict(before="Meanwhile in Atlanta", dur=9.7),
    ],
)
_R = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
_LIVE = {f[:-4] for f in os.listdir(f"{_R}/public/broll/t24live")} if os.path.isdir(f"{_R}/public/broll/t24live") else set()
LLEN = json.load(open(os.path.join(os.path.dirname(__file__), "t24-live-lens.json")))
MISSING = []
jd = lambda x: json.dumps(x, ensure_ascii=False)


def meta(name):
    p = f"{_R}/public/evidence/t24/{name}.json"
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
    return ev("t24", name, marks=list(marks), source=source, frame=fr, **kw)


def pic(name, source, fb="", **kw):
    """фото как есть (type=image), рамка «бумага»"""
    if not has(name):
        MISSING.append(name); return fb
    kw.setdefault("zoom", 1.0)
    return ev("t24", name, marks=[], source=source, frame="paper", **kw)


def plate(text, at, y=150, x=960, size=42, color="C6.accent", out=None):
    o = f" out={{{out}}}" if out else ""
    return f'<Center x={{{x}}} y={{{y}}}><In at={{{at}}}{o} from="fade"><Plate6 at={{{at}}}><Label6 at={{{at}-0.5}} size={{{size}}} color={{{color}}}>{text}</Label6></Plate6></In></Center>'


def src(text, at="0.3"):
    return f"<Source6 at={{{at}}}>{text}</Source6>"


def words(text, at="0.1", size=100, hl=None, y=480):
    return f'<Center y={{{y}}}><Words text={jd(text)} at={{{at}}} size={{{size}}} maxW={{1500}} hl={{{jd(hl or [])}}} /></Center>'


def later(text, at, size=80, y=640, hl=None):
    return f'<Center y={{{y}}}><In at={{{at}}} from="fade"><Words text={jd(text)} at={{{at}}} size={{{size}}} maxW={{1500}} hl={{{jd(hl or [])}}} /></In></Center>'


CH = dict(w="WFMY NEWS 2", f="FOX 5 ATLANTA")


def L(*clips, note=None):
    items, chans = [], []
    for c in clips:
        f, at = (c, None) if isinstance(c, str) else c
        if f not in _LIVE: MISSING.append(f); continue
        ch = CH[f.split("-")[0]]
        if ch not in chans: chans.append(ch)
        items.append("{ f: %s, len: %s%s }" % (jd(f), LLEN.get(f, 3), f", at: {at}" if at is not None and items else ""))
    if not items: return ""
    s = note or ("FOOTAGE · " + " · ".join(chans[:2]))
    return '<LiveSeq dir="t24live" fade={8} srcSize={27} dur={DUR} src="' + s + '" clips={[' + ", ".join(items) + "]} />"


ATL = "ILLUSTRATIVE · ATLANTA RESTAURANTS · FOX 5 ATLANTA"


def live(file, dur, who=None, role=None, srcl=None):
    a = f' who="{who}"' if who else ""
    a += f' role="{role}"' if role else ""
    a += f' src="{srcl}"' if srcl else ""
    return f'<LiveClip file="broll/t24live/{file}.mp4" from={{0}} dur={{{dur}}} vol={{1.0}} whoAt={{0.3}}{a} />'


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


C1, C2, C3, C4, C5, C6_ = (1, "Keep Your Receipts"), (2, "The List"), (3, "Tipping Well"), (4, "Nine Dollars"), (5, "Fifty Miles East"), (6, "Your Friday Night")
WF = "WFMY NEWS 2 · NOV 17, 2026"

S = [
# ======================= 1 · ЧЕКИ СОХРАНЯТ (0:00–1:40) =======================
S_("A sign on a pub door", tag=C1, hard=True, el=L("w-sign", ("w-receipt", "@{And they keep}")),
   over=plate("GREENSBORO, N.C. · A PUB DOOR", "0.2", size=44, out="@{Tip badly twice}") + plate("TIP BADLY TWICE → VISIT 3: +20%", "@{Tip badly twice}", size=50, out="@{And they keep}") + plate("“YOUR RECEIPTS WILL BE SAVED”", "@{And they keep}", size=50)),
S_("Two weeks later, Atlanta", el=L("f-dining", ("f-counter", "@{You order at the}"), ("f-food", "@{You pick up}"), note=ATL),
   over=plate("ATLANTA · A DIVE BAR · +18% AT THE COUNTER", "0.2", size=40, y=950)),
S_("A customer writes a review", el=doc("local", [("18%", "eighteen percent is for")], source="FOX NEWS · DEC 2, 2026", fb=L("f-tray", "f-pos", note=ATL) + plate("“WHAT IS THIS FEE FOR?”", "0.3", size=50))),
S_("The owner answers in five words", sfx=[("ep06-stamp:0.3", "@{You're free to go}")], el=L("f-room", note=ATL) + DIM + quote("You're free to go elsewhere.", "THE OWNER'S REPLY · THE LOCAL, ATLANTA", "GOOGLE REVIEW · VIA FOX NEWS", at="@{You're free to go}", size=96)),
S_("Two places. Two rules.", el="<Drift>" + words("Two places. Two rules. One message.", at="0.05", size=78, y=400) + later("If you won't tip, we'll tip for you.", "@{If you won't tip}", size=86, y=580, hl=["for", "you."]) + "</Drift>"),
S_("So why are restaurants suddenly", el=L("w-cust", ("f-tables", "@{Because customers moved}")),
   over=plate("WHY PLAY HARDBALL NOW?", "0.2", size=46, out="@{Because customers moved}") + plate("CUSTOMERS MOVED FIRST", "@{Because customers moved}", size=52)),
S_("Online pickup orders.", sfx=[("ep06-pop:0.25", "@{This year, sixty-two}")],
   el=updown(("PICKUP ORDERS WITH A TIP · 2022", "78%"), ("2026", "62%"), "@{This year, sixty-two}", tone="bad", note="NO BOYCOTT · JUST FEWER TIPS", noteAt="@{This year, sixty-two}") + src("POPMENU ORDER DATA · VIA RESTAURANT DIVE · APR 2026")),
S_("Nobody organized a boycott", el=L("w-pos", ("f-pos", "@{pressed a smaller}")),
   over=plate("NO BOYCOTT · NO MARCH", "0.2", size=46, out="@{pressed a smaller}") + plate("A SMALLER BUTTON. OR NONE.", "@{pressed a smaller}", size=50)),
S_("And restaurants are answering.", el="<Drift>" + words("Some punish you.", at="0.05", size=90, y=360)
   + later("Some do the exact opposite.", "@{Some do the exact}", size=80, y=500)
   + later("One answer backfires — with the IRS.", "@{With the IRS}", size=72, y=660, hl=["IRS."]) + "</Drift>"),
S_("But first, if you're over sixty", el=L("w-salad", ("w-bar", "@{You are the most}")),
   over=plate("OVER 60? YOU'RE THE MOST LOYAL TIPPER", "@{You are the most}", size=44)),
S_("Bankrate found that more than", sfx=[("ep06-pop:0.25", "@{Among Gen Z}")],
   el=updown(("BABY BOOMERS · ALWAYS TIP AT SIT-DOWN", "84%"), ("GEN Z", "43%"), "@{Among Gen Z}", tone="neutral") + src("BANKRATE TIPPING SURVEY · 2025")),
S_("And yet your generation", el=doc("bankrate", [("out of control", "gotten out of control")], source="BANKRATE SURVEY · VIA NEWSNATION",
   fb="<Drift>" + words("45%", at="0.1", size=180, y=380) + later("of boomers & Gen X: tipping is “out of control”", "0.4", size=64, y=600, hl=["control”"]) + src("BANKRATE · 2025") + "</Drift>")),
S_("The people who tip the most", el="<Drift>" + words("The people who tip the most", at="0.05", size=84, y=420) + later("are the ones who are tired of it.", "@{are the ones}", size=84, y=560, hl=["tired"]) + "</Drift>"),

# ======================= 2 · СПИСОК (1:40–4:00) =======================
S_("Back to Greensboro.", tag=C2, hard=True, sfx=[("ep06-whoosh:0.2", "0.05")], el=L("w-table", ("w-glasses", "@{A small neighborhood}")),
   over=plate("FREEMAN'S GRUB & PUB · SPRING GARDEN ST.", "0.2", size=42, y=950)),
S_("A few years ago, Yelp", el=doc("yelp", [("number 75", "number seventy-five")], source="FOX8 WGHP · 2023", fb=L("w-bar") + plate("YELP TOP 100 IN THE U.S. · #75", "0.3", size=48))),
S_("On November fifteenth", el=L("w-sign2", ("w-menu", "@{The poster says}")),
   over=plate("REDDIT · r/EndTipping · NOV 15", "0.2", size=46, out="@{The poster says}") + plate("“A FAMILY MEMBER BROUGHT ME HERE”", "@{The poster says}", size=42)),
S_("Here's what the sign says.", el=(
   L("w-sign") + DIM + quote("If our employees have two separate instances of you not tipping well without any explanation, we will add a 20% autograt fee to your bill.", "THE SIGN · FREEMAN'S GRUB & PUB", "VIA REDDIT · NOV 2026", size=54))),
S_("Your receipts will be saved.", el=L("w-receipt", ("w-sign2", "@{And if the service}")),
   over=plate("RECEIPTS SAVED · YOU MAY QUESTION IT", "0.2", size=44, out="@{And if the service}") + plate("BAD SERVICE? LEAVE NAME & NUMBER", "@{And if the service}", size=44)),
S_("The Reddit caption asks", el="<Drift>" + words("“What's considered tipping well?”", at="0.1", size=90, y=440, hl=["well?”"]) + later("Hold on to it.", "@{Hold on to it}", size=66, y=620) + "</Drift>"),
S_("Within days, Freeman's gets buried", el=L("w-menu", ("w-cup", "@{a lot of them}")),
   over=plate("★☆☆☆☆ · GOOGLE · YELP", "0.3", size=52, out="@{a lot of them}") + plate("MANY FROM PEOPLE WHO NEVER WENT IN", "@{a lot of them}", size=42)),
dict(live=0, el=live("w-emily-rev", 6.75, who="EMILY PURCELL", role="CO-OWNER · FREEMAN'S", srcl="WFMY NEWS 2")),
S_("And the owners? They didn't", el=L("w-owners"), over=plate("KEVIN & EMILY PURCELL · OWNERS", "0.2", size=44, y=950)),
S_("It is 2026, and you should", el=L("w-emily") + DIM + quote("It is 2026, and you should know by now the rules of engagement and expectations to tip at a bar or restaurant.", "KEVIN PURCELL · CO-OWNER", "HIS VIDEO · NOV 2026", size=60)),
S_("Emily went further.", el=L("w-owners") + DIM + quote("We don't really want them at Freeman's, and neither does our staff.", "EMILY PURCELL · CO-OWNER", "TO THE NEW YORK POST · NOV 2026", at="@{we don't really want}", size=70)),
S_("They also gave numbers.", sfx=[("ep06-pop:0.25", "@{About ten regulars}")],
   el=updown(("THE RULE · POSTED", "5 MONTHS AGO"), ("ON THE LIST", "≈10 REGULARS"), "@{About ten regulars}", tone="neutral") + src("OWNERS · VIA NEW YORK POST")),
S_("And here's a detail the angry", el=L("w-kitchen", ("w-bar", "@{Emily told}")),
   over=plate("THE IDEA CAME FROM AN EMPLOYEE", "@{The idea didn't come}", size=46)),
dict(live=1, el=live("w-emily-sugg", 3.7, who="EMILY PURCELL", role="CO-OWNER", srcl="WFMY NEWS 2")),
S_("A longtime staff member told", el=L("w-salad", ("w-glasses", "@{since the sign went}")),
   over=plate("STAFF: TIPS ARE HIGHER SINCE THE SIGN", "0.2", size=44) + src(WF)),
S_("So from behind the bar", el="<Drift>" + words("From behind the bar, it worked.", at="0.05", size=90, hl=["worked."]) + "</Drift>"),
dict(live=2, el=live("w-mia", 9.7, who="MIA ALSUP", role="REGULAR · FREEMAN'S", srcl="WFMY NEWS 2")),
S_("Meanwhile in Atlanta", el=L("f-signbar", ("f-dining", "@{it offers table}"), ("f-waitress", "@{and it employs}"), ("f-room", "@{It is not changing}"), note=ATL),
   over=plate("THE LOCAL: CHARGE SHOWN CLEARLY · TABLE SERVICE OFFERED", "0.3", size=36, y=950, out="@{It is not changing}") + plate("16 STAFF · “NOT CHANGING A THING”", "@{It is not changing}", size=44, y=950)),
S_("One of them wrote", el=L("f-tables", note=ATL) + DIM + quote("I like y'all, and I'll be coming back, but y'all don't provide service anymore.", "A REGULAR · ON THE LOCAL'S INSTAGRAM", "VIA FOX NEWS · DEC 2026", size=66)),

# ======================= 3 · «ХОРОШИЕ» ЧАЕВЫЕ (4:00–5:00) =======================
S_("Now, back to that Reddit question.", tag=C3, hard=True, sfx=[("ep06-whoosh:0.2", "0.05")],
   el="<Drift>" + words("What does “tipping well” mean?", at="0.05", size=92, hl=["well”"]) + "</Drift>"),
S_("The sign answers it.", el=(
   L("w-sign2") + DIM + quote("On average, the tip percentage in the US is 20% or above any time you are provided service.", "THE SIGN · FREEMAN'S", "VIA REDDIT", size=62))),
S_("So let's check the sign.", el=L("w-cup"), over=plate("LET'S CHECK THE SIGN", "0.2", size=50)),
S_("Toast makes the card readers", el=doc("toast", [("19.1%", "nineteen point one")], source="TOAST TIPPING INDEX · Q2 2026",
   fb="<Drift>" + words("Toast: what people actually tip.", at="0.05", size=86, hl=["actually"]) + "</Drift>")),
S_("Second quarter of 2026.", sfx=[("ep06-pop:0.25", "@{nineteen point one}")],
   el=updown(("AVERAGE TIP · FULL-SERVICE", "19.1%"), ("COUNTER-SERVICE", "15.8%"), "@{At counter-service}") + src("TOAST · Q2 2026")),
S_("Read that again next to the sign.", sfx=[("ep06-stamp:0.3", "@{falls short}")],
   el=updown(("THE SIGN: AVERAGE TIP", "20%+"), ("REAL AVERAGE · FULL-SERVICE", "19.1%"), "0.3", tone="bad", note="BY THE SIGN'S YARDSTICK, THE AVERAGE DINER FALLS SHORT", noteAt="@{falls short}") + src("TOAST · Q2 2026")),
S_("It's not a big gap.", el=check([("DINNER", "$50.00", "0.1"), ("20% · THE SIGN'S BAR", "$10.00", "0.4"), ("19.1% · THE AVERAGE", "$9.55", "0.7")],
   total=("GAP: $0.45", "@{about forty-five}"), head="EXAMPLE · BEFORE TAX")),
S_("But it tells you what the word", el="<Drift>" + words("“Well” isn't a number.", at="0.05", size=96, y=400)
   + later("It's a feeling behind the bar.", "@{It's a feeling}", size=80, y=560, hl=["feeling"]) + "</Drift>"),
S_("If nobody ever walked you", el=L("w-cust", ("f-tray", "@{Subscribe}")),
   over=plate("WHO DECIDES WHAT “WELL” MEANS?", "0.3", size=44, out="@{Subscribe}") + plate("SUBSCRIBE · NEXT: THE RULE TURNS ON THE SERVER", "@{Subscribe}", size=38)),

# ======================= 4 · ДЕВЯТЬ ДОЛЛАРОВ (5:00–6:50) =======================
S_("Let's run the numbers on that list.", tag=C4, hard=True, sfx=[("ep06-whoosh:0.2", "0.05"), ("ep06-pop:0.25", "@{Nine dollars}")],
   el=check([("BURGER + 2 BEERS", "$45.00", "@{Forty-five dollars}"), ("VISIT 3 · AUTO 20%", "+$9.00", "@{Nine dollars}", {"color": "C6.loss"})],
            head="EXAMPLE · ONE OF THE TEN · BEFORE TAX")),
S_("Nine dollars to the server.", el=L("w-salad"), over=plate("PROBLEM SOLVED?", "@{Problem solved}", size=54)),
S_("Here's what the sign didn't mention.", el="<Drift>" + words("What the sign didn't mention.", at="0.05", size=90) + "</Drift>"),
S_("Starting with 2025 taxes", el=doc("irs-cap", [("$25,000", "twenty-five thousand")], source="IRS · IR-2025-114",
   fb="<Drift>" + words("“No Tax on Tips”", at="@{No Tax on Tips}", size=100, y=400) + later("deduct up to $25,000 a year · 2025–2028", "@{twenty-five thousand}", size=60, y=580) + src("IRS · 2025") + "</Drift>")),
S_("In April, the Treasury and the IRS", el="<Drift>" + words("IRS final rules · April 2026", at="0.05", size=84, y=420) + later("What counts as a tip?", "@{on what counts}", size=70, y=580, hl=["tip?"]) + "</Drift>"),
S_("A qualified tip has to be voluntary.", el=doc("irs", [("automatic gratuities", "automatic gratuities")], source="IRS FINAL RULES · APR 2026 · VIA THOMSON REUTERS",
   fb="<Drift>" + words("A qualified tip must be voluntary.", at="0.05", size=80, y=380, hl=["voluntary."]) + later("Automatic gratuities: NOT qualified tips", "@{Service charges, automatic}", size=66, y=620, hl=["NOT"]) + "</Drift>")
   + plate("MUST BE VOLUNTARY · AUTO-GRATUITY = NOT A TIP", "0.3", y=950, size=40)),
S_("Now picture the two nine-dollar bills.",
   el=updown(("$9 YOU CHOSE TO LEAVE", "TIP ✓ DEDUCTIBLE"), ("$9 ADDED BECAUSE OF THE LIST", "NOT YOUR CHOICE"), "@{When the pub adds}", tone="bad")),
S_("If you can't remove it", sfx=[("thud:0.3", "@{It's a service charge}")], el=L("w-table") + DIM + words("To the IRS: not a tip.", at="0.05", size=90, y=420, hl=["not"])
   + later("A service charge. Taxed like the paycheck.", "@{It's a service charge}", size=66, y=580)),
S_("So a rule written to protect", el="<Drift>" + words("A rule written to protect the server's tips…", at="0.05", size=74, y=400)
   + later("…can lose the server the tip break.", "@{can turn part}", size=74, y=560, hl=["lose"]) + "</Drift>"),
S_("To be fair to the pub", el=L("w-sign2", ("w-cup", "@{If they really let}")),
   over=plate("THE SIGN: “YOU ARE WELCOME TO QUESTION IT”", "0.2", size=40, out="@{If they really let}") + plate("IF YOU CAN CHANGE IT, THE TAX PICTURE CAN DIFFER", "@{If they really let}", size=38)),
S_("Look at what each side ended up with.", el=check([("THE CUSTOMER", "LOST THE CHOICE", "@{The customer lost}"), ("THE SERVER", "MAY LOSE THE TAX BREAK", "@{The server may lose}", {"color": "C6.loss"}),
   ("THE RULE", "KEPT THE 20%", "@{The only thing}")], head="WHO ENDED UP WITH WHAT", x=960)),

# ======================= 5 · ПЯТЬДЕСЯТ МИЛЬ НА ВОСТОК (6:50–9:00) =======================
S_("Now drive about fifty miles east.", tag=C5, hard=True, sfx=[("ep06-whoosh:0.2", "0.05")],
   el="<Drift>" + words("Hillsborough, N.C.", at="0.05", size=110, y=420) + later("≈ 50 miles east of Greensboro", "0.6", size=66, y=580) + "</Drift>"),
S_("Two weeks after the Greensboro sign", el=doc("cornicione", [("$20 an hour", "twenty dollars an hour")], source="FOX NEWS · NOV 29, 2026",
   fb=L("f-booth", note=ATL) + DIM + words("No tip obligation.", at="0.05", size=96, y=400) + later("Servers start at $20 an hour.", "@{Dining room servers}", size=80, y=560, hl=["$20"]) + src("FOX NEWS · NOV 29, 2026"))),
S_("For comparison, North Carolina", sfx=[("ep06-pop:0.25", "0.3")],
   el=updown(("N.C. TIPPED CASH WAGE", "$2.13/HR"), ("PIZZA CORNICIONE SERVERS", "$20/HR"), "0.4", tone="good", note="+ TIPS MUST REACH $7.25", noteAt="@{as long as tips}") + src("N.C. DEPT. OF LABOR · FOX NEWS")),
S_("So here, the server gets", el=pic("cornicione-guests", "PIZZA CORNICIONE · PHOTO VIA FOX NEWS", fb=L("f-waitress", note=ATL) + DIM + words("Same $20 an hour.", at="0.05", size=110, y=440, hl=["$20"])),
   over=plate("GENEROUS · CHEAP · BAD MOOD → SAME $20", "0.3", size=42, y=950)),
S_("The menu explains it", el=pic("cornicione-menu", "PIZZA CORNICIONE MENU · VIA FOX NEWS",
   fb=L("f-host", note=ATL) + DIM + quote("At Pizza Cornicione, we pay all our employees a living wage. Our menu includes the cost of labor. There is no fee or surcharge added to your check.", "THE MENU · PIZZA CORNICIONE", "VIA FOX NEWS", size=54))),
S_("The co-owner, Jim Wald", el=L("f-counter") + DIM + quote("The tip… is an obligation. You're paying their salary.", "JIM WALD · CO-OWNER, PIZZA CORNICIONE", "FOX NEWS DIGITAL · NOV 2026", size=76)),
S_("And he said something almost", el=L("w-pos", "f-pos") + DIM + quote("Every place you go and tap your card, it's asking you for a tip, and the person is standing there looking at the screen.", "JIM WALD", "FOX NEWS DIGITAL · NOV 2026", at="@{Every place you go}", size=58)),
S_("He had a second reason", el=L("w-kitchen", ("f-food", "@{So the cook}"), ("f-counter", "@{A flat wage}"), note="FOOTAGE · WFMY NEWS 2 · FOX 5 ATLANTA (ILLUSTRATIVE)"),
   over=plate("REASON #2: THE KITCHEN", "@{The kitchen}", size=48, out="@{A flat wage}") + plate("A FLAT WAGE COVERS THE KITCHEN TOO", "@{A flat wage}", size=44)),
S_("Did customers love it right away?", el=L("f-tables", ("f-server", "@{People are used}"), ("w-cust", "@{He made the wording}"), note="ILLUSTRATIVE FOOTAGE · WFMY NEWS 2 · FOX 5 ATLANTA"),
   over=plate("AT FIRST: RESISTANCE", "@{ran into resistance}", size=48, out="@{He made the wording}") + plate("NOW: “COMING AROUND” · PER THE OWNER", "@{He made the wording}", size=42)),
S_("And here's the fair argument", el=doc("pizza-menu", [("$16.00", "sixteen dollars")], source="PIZZA CORNICIONE ONLINE MENU · DEC 2026",
   fb="<Drift>" + words("When labor is in the menu, prices look higher.", at="0.05", size=72, y=380) + later("Pepperoni pizza: $16", "@{A pepperoni pizza}", size=96, y=560, hl=["$16"]) + src("PIZZA CORNICIONE ONLINE MENU · DEC 2026", "@{A pepperoni pizza}") + "</Drift>")),
S_("At a place with tipping", el=L("f-server", note=ATL) + DIM + words("Tipping places: a smaller number on the menu…", at="0.05", size=70, y=420) + later("…and the rest shows up at the end.", "@{and the rest would}", size=70, y=580, hl=["end."])),
S_("So which one is cheaper?", el="<Drift>" + words("Which one is cheaper?", at="0.05", size=90, y=340) + later("Top of the menu…", "@{At the top of the menu}", size=84, y=500)
   + later("…or bottom of the check.", "@{or at the bottom}", size=84, y=640, hl=["check."]) + "</Drift>"),

# ======================= 6 · ПЯТНИЧНЫЙ ВЕЧЕР (9:00–10:45) =======================
S_("So here's the whole picture of 2026.", tag=C6_, hard=True, sfx=[("ep06-whoosh:0.2", "0.05")], el=L("f-room", ("f-signbar", "@{And restaurants answered}"), note="ILLUSTRATIVE FOOTAGE · FOX 5 ATLANTA · WFMY NEWS 2"),
   over=plate("2026: PEOPLE PULLED BACK · ONE BUTTON AT A TIME", "0.3", size=38)),
S_("One side says, if you won't choose", el=updown(("GREENSBORO", "WE CHOOSE · WE KEEP RECEIPTS"), ("HILLSBOROUGH", "WE STOP ASKING · REAL PRICE"), "@{The other side says}", tone="neutral")),
S_("So what do you do with this", el=L("w-table"), over=plate("YOUR FRIDAY NIGHT", "0.2", size=54)),
S_("Read the door and the menu", el=L("w-menu", ("f-tray", "@{If there's an automatic}"), ("w-pos", "@{If it's a place}"), ("f-dining", "@{Just know that}"), note="FOOTAGE · WFMY NEWS 2 · FOX 5 ATLANTA (ILLUSTRATIVE)"),
   over=plate("1 · READ THE DOOR AND THE MENU FIRST", "0.2", size=42, out="@{If there's an automatic}") + plate("2 · AUTO-CHARGE = YOUR TIP · DON'T TIP TWICE", "@{If there's an automatic}", size=40, out="@{If it's a place}")
   + plate("3 · YOUR TIP: THE ONE LINE YOU CONTROL", "@{If it's a place}", size=42, out="@{Just know that}") + plate("SOME PLACES ARE COUNTING NOW", "@{Just know that}", size=44)),
S_("And remember who feels it first.", el=L("f-waitress", ("f-server", "@{The person who carried}"), note="FOOTAGE · FOX 5 ATLANTA"),
   over=plate("THE SERVER FEELS IT FIRST", "@{The server}", size=48)),
S_("Back to that pub in Greensboro.", hard=True, el=L("w-sign", ("w-receipt", "@{to decide who pays}")),
   over=plate("GREENSBORO: SAVING YOUR RECEIPTS", "0.2", size=46)),
S_("Fifty miles away, somebody decided", el="<Drift>" + words("50 miles away:", at="0.05", size=90, y=400) + later("the whole price on the menu. No asking.", "@{to put the whole}", size=72, y=560, hl=["whole"]) + "</Drift>"),
S_("Both of them are betting", el=L("w-glasses", ("w-owners", "@{If you want the next}")) + DIM + words("Both are betting you're tired of guessing.", at="0.05", size=80, y=440, hl=["guessing."])
   + plate("ON A TV? SELECT “SUBSCRIBE” WITH YOUR REMOTE", "@{On your TV}", y=150, size=38)),
]

EP["music_at"] = [
    ("A sign on a pub door", "audio/t08/shady-guise.mp3", 0.07),
    ("Back to Greensboro.", "audio/t05/music-c2-history.mp3", 0.07),
    ("Now, back to that Reddit question.", "audio/t08/fact-or-friction.mp3", 0.07),
    ("Let's run the numbers on that list.", "audio/t08/night-falls.mp3", 0.065),
    ("Now drive about fifty miles east.", "audio/t04/music-c0-open.mp3", 0.07),
    ("So here's the whole picture of 2026.", "audio/t12/music-c6-back.mp3", 0.075),
]

USES = {}
for _sc in S:
    for f in re.findall(r'\{ f: "([^"]+)"', _sc.get("el", "")): USES[f] = USES.get(f, 0) + 1
for _sc in S:
    e = _sc.get("el", "")
    if "live" in _sc: continue
    if not _sc.get("stock") and "<LiveSeq" not in e and "<Evidence" not in e and "<LiveClip" not in e and not e.startswith("<Drift>"):
        _sc["el"] = "<Drift>" + e + "</Drift>"
if MISSING: print("t24: missing live/evidence:", sorted(set(MISSING)))
_over = {k: v for k, v in USES.items() if v > 3}
if _over: print("t24: live piece used more than 3 times:", _over)
