# T20 «Americans Stopped Eating Out. Now Restaurants Are PANICKING.» — 20-й ролик канала (план сцен 13.12.2026).
# Широкий ролик: главы по сетям и сценам. Окраска: спокойное удовлетворение, сухие колкости. Озвучка 18:06, 8 частей (33c3f44).
# Живые кадры (t20-pieces.txt, ветка raw-t20, без титров): блогер WallieB26 (закрытый On the Border, NJ — не больше 5 кусков),
#   WOOD TV8 и Atlanta News First (On the Border), WFAA и ABC News (Red Lobster 2024 — только про банкротство 2024, не Таллахасси),
#   WTOL11 (Denny's, другое банкротство — только фон, без имён), Yahoo Finance (Hooters, только зал), TODAY 2024 и 12.03.2026
#   (McDonald's), реклама Chili's без музыки, News 5 Cleveland (Proof Public House). Звук только у Matt Fish (вставка с заменой слов).
# Начало 0:00–~1:00 — только живое и улики; 1:00–2:00 — смена кадра каждые 3–4 с.
# Талисман: курица на кухонном столе — ролик кончается на ней.
import json, os
from evid import ev

EP = dict(
    comp="T20Restaurants",
    words="src/videos/t20-restaurants-words.json",
    text="cloud/voice/t20-text",
    parts=8,
    broll="cloud/broll/t20.json",
    audio="audio/t20-voiceover.mp3",
    voice_vol=0.9,
    brand=["t03", "t14", "t17", "t18", "t19"],
    music=[],
    lens={},
    # Matt Fish говорит сам: его кусок заменяет нашу озвучку этой цитаты (skip)
    inserts=[dict(before="There's no money. There's no money to pay the bills.", dur=3.95, skip=True)],
)
_R = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
_clips = json.load(open(f"{_R}/cloud/broll/t20.json"))["clips"]
_names = [c["name"].split("-", 1)[1] for c in _clips]
K = lambda name: _names.index(name) + 1
_LIVE = {f[:-4] for f in os.listdir(f"{_R}/public/broll/t20live")} if os.path.isdir(f"{_R}/public/broll/t20live") else set()
_LL = os.path.join(os.path.dirname(__file__), "t20-live-lens.json")
LLEN = json.load(open(_LL)) if os.path.exists(_LL) else {}
_l = os.path.join(os.path.dirname(__file__), "t20-lens.json")
if os.path.exists(_l): EP["lens"] = {int(k): v for k, v in json.load(open(_l)).items()}
MISSING = []
jd = lambda x: json.dumps(x, ensure_ascii=False)


def has(name, phrase=None):
    p = f"{_R}/public/evidence/t20/{name}.json"
    if not os.path.exists(p): return False
    return phrase is None or phrase in json.load(open(p)).get("finds", {})


def doc(name, marks=(), source=None, fb="", **kw):
    if not has(name) or any(not has(name, d) for d, _ in marks):
        MISSING.append(name); return fb
    kw.setdefault("zoom", 0.85)
    return ev("t20", name, marks=list(marks), source=source, frame="screen", **kw)


# Label6 стартует на 0.5 с раньше: текст проявляется вместе с подложкой (урок T20: пустые рамки плашек)
def plate(text, at, y=150, x=960, size=42, color="C6.accent", out=None):
    o = f" out={{{out}}}" if out else ""
    return f'<Center x={{{x}}} y={{{y}}}><In at={{{at}}}{o} from="fade"><Plate6 at={{{at}}}><Label6 at={{{at}-0.5}} size={{{size}}} color={{{color}}}>{text}</Label6></Plate6></In></Center>'


def src(text, at="0.3"):
    return f"<Source6 at={{{at}}}>{text}</Source6>"


def big(value, label, at="0.1", color="C6.accent", size=220, y=440):
    return f'<Center y={{{y}}}><BigNum at={{{at}}} size={{{size}}} color={{{color}}} label="{label}">{value}</BigNum></Center>'


def words(text, at="0.1", size=100, hl=None, y=480):
    return f'<Center y={{{y}}}><Words text={jd(text)} at={{{at}}} size={{{size}}} maxW={{1500}} hl={{{jd(hl or [])}}} /></Center>'


def L(*clips, srcl=None):
    items = []
    for c in clips:
        f, at = (c, None) if isinstance(c, str) else c
        if f not in _LIVE: MISSING.append(f); continue
        items.append("{ f: %s, len: %s%s }" % (jd(f), LLEN.get(f, 5), f", at: {at}" if at and items else ""))
    if not items: return ""
    s = f' src="{srcl}"' if srcl else ""
    return '<LiveSeq dir="t20live" dur={DUR}' + s + " clips={[" + ", ".join(items) + "]} />"


def live(*clips, srcl=None, fb=None):
    e = L(*clips, srcl=srcl)
    return e, (None if e else fb)


def quote(text, who, srcq, at="0.05", w=1300, y=520):
    return f'<Center y={{{y}}}><PaperQuote at={{{at}}} text={jd(text)} who={jd(who)} src={jd(srcq)} w={{{w}}} /></Center>'


def updown(a, b, bat, note=None, noteAt=None, y=520, tone="neutral"):
    n = f' note={jd(note)} noteAt={{{noteAt}}}' if note else ""
    return f'<Center y={{{y}}}><TwoNums at={{0.05}} tone="{tone}" a={{{{ label: {jd(a[0])}, value: {jd(a[1])} }}}} b={{{{ label: {jd(b[0])}, value: {jd(b[1])}, at: {bat} }}}}{n} /></Center>'


def S_(start, el="", stock=None, alt=None, **kw):
    if isinstance(el, tuple):
        e, fb = el
        d = dict(start=start, el=e + kw.pop("over", ""), **kw)
        if fb: d["stock"] = fb
        if alt and fb: d["alt"] = alt
        return d
    d = dict(start=start, el=el + kw.pop("over", ""), **kw)
    if stock: d["stock"] = stock
    if alt: d["alt"] = alt
    return d


ILL = "ILLUSTRATIVE FOOTAGE"
NJ = "VIA YOUTUBE · WALLIEB26 · ON THE BORDER, NJ"
WOOD = "WOOD TV8 · JUNE 2026"
ANF = "ATLANTA NEWS FIRST · 2025 · FILE"
WFAA = "WFAA · 2024 · FILE"
ABCN = "ABC NEWS · 2024 · FILE"
WTOL = "WTOL11 · FILE"
YF = "YAHOO FINANCE · 2025"
T26 = "TODAY · MARCH 2026"
T24 = "TODAY · JULY 2024"
CH = "CHILI'S TV AD"
N5 = "NEWS 5 CLEVELAND · DEC 10, 2026"
CBSN = "CBS NEWS · FILE"
TGIF = "KMOV · 9NEWS · CBS PHILADELPHIA · FILE"
WOODD = "WOOD TV8 · FILE"
KIFI = "LOCAL 8 NEWS (KIFI) · FILE"
CBS8 = "CBS 8 SAN DIEGO · FILE"
C1, C2, C3, C4, C5, C6, C7, C8 = (1, "The Empty Room"), (2, "The Kitchen Won"), (3, "Denny's"), (4, "Names That Are Gone"), (5, "Why Nobody Misses It"), (6, "McDonald's Blinks"), (7, "The Exception"), (8, "The Answer")

S = [
# ======================= 0 · ЗАГАДКА (0:00–0:58) — только живое и улики =======================
S_("I hated cooking", live("nj-hall", ("nj-bar", "@{Who am I}"), srcl=NJ, fb=K("empty-restaurant")), hard=True,
   over=plate("“I HATED COOKING. NOW I AM WEARING AN APRON.”", "0.2", size=40, out="@{Who am I}") + plate("“WHO AM I?”", "@{Who am I}", size=56)),
S_("That's Ellen Hornberger", sfx=[('ep06-pop:0.25', '@{nearly a thousand}')],
   el=doc("aol-ellen", [("apron", "That's Ellen Hornberger"), ("942", "nearly a thousand")], source="USA TODAY · VIA AOL · 2026", zoom=0.8,
          fb=L("nj-hall2", ("nj-ext", "@{nearly a thousand}"), srcl=NJ) + plate("ELLEN HORNBERGER · 33 · NEW JERSEY", "0.2", size=40) + plate("≈ $1,000 A MONTH ON TAKEOUT", "@{nearly a thousand}", y=850))),
S_("And she isn't sorry", live("nj-notice", srcl=NJ, fb=K("closed-sign-flip")), over=plate("AND SHE ISN'T SORRY", "0.1")),
S_("Millions of Americans did the same thing", live("oc-front", srcl=WOOD, fb=K("empty-tables")), over=plate("MILLIONS DID THE SAME", "0.2")),
S_("Since 2018, the typical restaurant chain", sfx=[('ep06-stamp:0.3', '@{one visit in five}')],
   el=doc("vin-21", [("21%", "one visit in five")], source="BLACK BOX INTELLIGENCE · VIA VINETUR · NOV 2026", zoom=0.8,
          fb=L("og-sign", srcl=ANF) + plate("SINCE 2018: 1 VISIT IN 5 · GONE", "@{one visit in five}", size=48))),
S_("And the restaurants noticed", live("m3-sign", ("m3-aerial", "@{testing bundles}"), ("m3-night", 7.2), srcl=T26, fb=K("dt-night-mcd")), sfx=[('ep06-kaching:0.25', '@{three fifty}')],
   over=plate("THE BIGGEST BURGER CHAIN IN AMERICA", "0.2", size=40, out="@{testing bundles}") + plate("TESTING: McCHICKEN + SMALL FRIES · $3.50", "@{testing bundles}", size=40) + src("Nasdaq / Zacks · 2026", "@{testing bundles}")),
S_("A company that ran thirty Denny's", sfx=[('ep06-stamp:0.3', '@{just went bankrupt}')],
   el=doc("nrn-eym", [("EYM Diner", "thirty Denny's")], source="NATION'S RESTAURANT NEWS · NOV 5, 2026", zoom=0.8,
          fb=L("dw-bldg", srcl=WTOL) + plate("30 DENNY'S · CHAPTER 11", "@{just went bankrupt}", size=48))),
S_("Wait till you see who it owes", live("dw-chain", srcl=WTOL, fb=K("s-closed-sign")), over=plate("FIRST IN LINE: ?", "0.1", size=56)),
S_("So where did everybody go", live("rc-ext", ("rc-notice", "@{Why does nobody}"), ("m3-food", "@{And how did McDonald's}"), srcl=ABCN + " · " + T26, fb=K("empty-dining-warm")),
   over=plate("WHERE DID EVERYBODY GO?", "0.1", out="@{Why does nobody}") + plate("WHY DOES NOBODY MISS IT?", "@{Why does nobody}", out="@{And how did McDonald's}") + plate("$3.50 TO GET YOU BACK?", "@{And how did McDonald's}")),
S_("Stick around", live("oc-sign", ("m3-sign", "@{the exact moment}"), srcl=WOOD + " · " + T26, fb=K("s-mcd-night")),
   over=plate("THE MOMENT IT BLINKED", "@{the exact moment}", size=50)),

# ======================= 1 · ПУСТОЙ ЗАЛ (0:58–3:19) =======================
S_("Gallup asks Americans how often", tag=C1, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')],
   el=doc("fox5-gallup", [("Gallup", "Gallup asks")], source="FOX 5 ATLANTA · GALLUP · 2026", zoom=0.8, fb=L("rl-lot", srcl=WFAA) + plate("GALLUP · HOW OFTEN DO YOU EAT OUT?", "0.2", size=40))),
S_("In 2019, more than half of us", sfx=[('ep06-pop:0.25', '@{thirty-nine percent}')],
   el=updown(("2019 · AT LEAST WEEKLY", "MORE THAN HALF"), ("2026", "39%"), "@{thirty-nine percent}", tone="bad") + src("Gallup · 2026", "0.3")),
S_("That's the lowest number Gallup", live("rl-lot", srcl=WFAA, fb=K("empty-tables")), over=plate("LOWEST GALLUP HAS EVER RECORDED", "0.1", size=44)),
S_("And the people who go only a few times", live("th-order", ("th-window", "@{That group doubled}"), srcl=CBSN, fb=K("empty-tables")), sfx=[('ep06-pop:0.25', '@{That group doubled}')],
   over=plate("“A FEW TIMES A YEAR”", "0.2", out="@{That group doubled}") + plate("THAT GROUP DOUBLED", "@{That group doubled}", size=56)),
S_("Fox News called it a longtime tradition", live("th-plates", ("th-bar", "@{Sunday after church}"), ("th-kitchen", "@{You didn't decide}"), ("th-cook", "@{You just went}"), srcl=CBSN, fb=K("waiter-couple")),
   over=plate("FRIDAY NIGHT · THE STEAKHOUSE", "@{Friday night}", out="@{Sunday after church}") + plate("SUNDAY · THE DINER", "@{Sunday after church}", out="@{You didn't decide}") + plate("YOU JUST WENT", "@{You just went}")),
S_("Now people decide", live("og-bldg", ("oc-lot", "@{the answer is no}"), srcl=ANF + " · " + WOOD, fb=K("closed-sign-flip")), over=plate("AND MORE AND MORE: NO", "@{the answer is no}", size=48)),
S_("That's a big change", live("th-fritai", ("th-veg", "@{A habit is the best}"), ("th-line", "@{It doesn't read}"), ("th-pan", "@{It doesn't check}"), ("th-clean", "@{It just shows up}"), srcl=CBSN, fb=K("s-elderly-booth")),
   over=plate("A HABIT: THE BEST CUSTOMER", "@{A habit is the best}", out="@{It doesn't read}") + plate("DOESN'T READ THE MENU", "@{It doesn't read}", out="@{It doesn't check}") + plate("DOESN'T CHECK THE PRICES", "@{It doesn't check}", out="@{It just shows up}") + plate("JUST SHOWS UP", "@{It just shows up}")),
S_("In Atlanta, Teneshia Murray Butler", stock=K("empty-cafe-night"), alt=(K("s-coffee-pot"), "She told Fox News"), el=plate("T'S BRUNCH BAR · ATLANTA · FOX NEWS", "0.2", size=40) + src(ILL, "0.3")),
S_("It's just fewer people coming in",
   el=doc("fox-dining", [("fewer people coming in", "fewer people coming in")], source="FOX NEWS · 2026", zoom=0.8, fb=quote("It's just fewer people coming in.", "TENESHIA MURRAY BUTLER", "FOX NEWS"))),
S_("And her advice to other owners",
   el=doc("fox-dining", [("remember your restaurant", "make people remember")], source="FOX NEWS · 2026", zoom=0.8, fb=quote("You have to make people remember your restaurant.", "TENESHIA MURRAY BUTLER", "FOX NEWS"))),
S_("Think about that. People used to remember", live("oc-bldg", ("rl-sign", "@{Now it takes a plan}"), srcl=WOOD + " · " + WFAA, fb=K("empty-dining-warm")), over=plate("NOW IT TAKES A PLAN", "@{Now it takes a plan}")),
S_("I dug into the industry's own numbers",
   el=doc("vin-bb", [("Black Box", "Black Box Intelligence")], source="BLACK BOX INTELLIGENCE · VIA VINETUR · DEC 2026", zoom=0.8, fb=plate("BLACK BOX INTELLIGENCE · CHAIN RESTAURANTS", "0.2", size=40))),
S_("Through early November, visits were down", sfx=[('ep06-pop:0.25', '@{But sales at those}')],
   el=updown(("VISITS", "≈ −2%"), ("SALES", "≈ +2%"), "@{But sales at those}", note="SAME RESTAURANTS · A YEAR EARLIER", noteAt="0.5") + src("Black Box Intelligence · through early Nov 2026", "0.3")),
S_("Same restaurants. Fewer people", live("rl-bldg2", ("rc-ext", "@{More money}"), srcl=WFAA + " · " + ABCN, fb=K("empty-table-high")),
   over=plate("FEWER PEOPLE", "@{Fewer people}", out="@{More money}") + plate("MORE MONEY", "@{More money}")),
S_("That's not a comeback", stock=K("empty-table-high"), el=plate("PAYING FOR THE EMPTY BOOTH NEXT TO THEM", "@{paying for the empty}", size=40) + src(ILL, "0.3")),
S_("And the people who do still buy", stock=K("couple-pizza-to-go"), alt=[(K("drive-thru-night"), "Drive-thru"), (K("s-delivery-unpack"), "delivery bag")], sfx=[('ep06-pop:0.25', '@{eighty percent}')],
   el=plate("FAST FOOD: ≈ 80% OF SALES · TO GO", "@{eighty percent}", size=46) + src("Black Box Intelligence via Vinetur · " + ILL, "0.3")),
S_("The dining room is turning into a waiting room", live("md-counter", srcl=T24, fb=K("empty-restaurant")), over=plate("THE DINING ROOM → A WAITING ROOM", "0.2", size=44)),
S_("And the customers did the math", live("th-toast", ("th-slice", "@{The research company}"), ("th-plates", "@{fifty-three percent}"), ("th-clean", "@{To save money}"), srcl=CBSN, fb=K("s-couple-bill")), sfx=[('ep06-pop:0.25', '@{fifty-three percent}')],
   over=big("53%", "ATE OUT LESS · TO SAVE MONEY", at="@{fifty-three percent}") + plate("KANTAR · 2026", "@{fifty-three percent}", y=930, size=30)),
S_("Not because they gave up on eating well", stock=K("spaghetti-home"), el=plate("NOT BECAUSE THEY GAVE UP ON EATING WELL", "0.2", size=40) + src(ILL, "0.3")),
S_("And keep this in mind", live("ca-chips", ("c3-burger", "@{Stay for that one}"), srcl=CH, fb=K("waiter-couple")),
   over=plate("ONE BIG CHAIN IS FILLING UP", "0.3", out="@{Stay for that one}") + plate("NOT THE ONE YOU'D GUESS", "@{It's not the one}", size=46)),

# ======================= 2 · КУХНЯ ПОБЕДИЛА (3:19–6:42) =======================
S_("So where did everybody go? A lot of them", tag=C2, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')], stock=K("mother-daughter-kitchen"), alt=(K("family-cooking"), "Their own kitchen"),
   el=plate("THEIR OWN KITCHEN", "@{Their own kitchen}", size=56) + src(ILL, "0.3")),
S_("Remember Ellen, in New Jersey", stock=K("couple-pizza-to-go"), alt=[(K("delivery-bag"), "she used to spend"), (K("s-delivery-unpack"), "That was about three quarters")], over=plate("≈ ¾ OF HER WHOLE FOOD BUDGET", "@{That was about three quarters}", y=880, size=42), sfx=[('ep06-kaching:0.25', '@{nine hundred and forty-two}')],
   el=doc("aol-ellen", [("942", "nine hundred and forty-two")], source="USA TODAY · VIA AOL · 2026", zoom=0.8,
          fb=plate("$942 A MONTH ON TAKEOUT", "@{nine hundred and forty-two}", size=52))),
S_("I used to just do what's easy", el=quote("I used to just do what's easy, even if it was a little more expensive.", "ELLEN HORNBERGER", "USA TODAY")),
S_("So one day she quit takeout", stock=K("cooking-pan"), alt=(K("table-setting"), "and she kept going"), el=plate("SHE QUIT TAKEOUT", "0.2", out="@{and she kept going}") + plate("AND KEPT GOING", "@{and she kept going}") + src(ILL, "0.3")),
S_("Ellen, you're somebody", stock=K("grocery-checkout"), dim=0.4, el=words("Ellen gave herself a raise.", size=96, hl=["raise"])),
S_("Now, to be fair, I ran the numbers", stock=K("calc-receipts"), alt=(K("grocery-checkout"), "Since November 2019"), sfx=[('ep06-pop:0.25', '@{up forty percent}')],
   over=big("+40%", "RESTAURANT PRICES · SINCE NOV 2019", at="@{up forty percent}", y=560) + src("U.S. Bureau of Labor Statistics CPI · our math", "@{up forty percent}")),
S_("Groceries went up too", stock=K("cart-aisle"), dim=0.5, sfx=[('ep06-pop:0.25', '@{thirty-four percent}')],
   el=big("+34%", "GROCERIES · SAME PERIOD", at="@{thirty-four percent}") + src("BLS CPI · our math · " + ILL, "@{thirty-four percent}")),
S_("So nobody's pretending the supermarket", stock=K("s-woman-cart"), alt=(K("spaghetti-home"), "It's on the plate"), el=plate("THE REAL GAP IS ON THE PLATE", "@{It's on the plate}", size=48) + src(ILL, "0.3")),
S_("Even restaurant owners will tell you", stock=K("s-couple-bill"), alt=(K("s-family-dinner"), "Prior to COVID"),
   el=doc("aol-hoobler", [("Hoobler", "Jeff Hoobler")], source="FOX NEWS · VIA AOL · 2026", zoom=0.8, fb=plate("A BREWERY OWNER · OUTSIDE CHICAGO · FOX NEWS", "0.2", size=38))),
S_("That same meal today", sfx=[('ep06-kaching:0.25', '@{sixty-two}')],
   el=updown(("FAMILY OF 4 · BEFORE COVID", "≈ $48"), ("TODAY", "≈ $62"), "@{sixty-two}", note="PLUS DRINKS, TAXES AND TIP", noteAt="0.6", tone="bad") + src("Jeff Hoobler · Fox News", "0.3")),
S_("Plus drinks. Plus taxes", stock=K("s-tip-window"), alt=(K("s-couple-bill"), "He's being honest"), el=plate("PLUS DRINKS · TAXES · TIP", "0.1", out="@{He's being honest}") + plate("MOST MENUS AREN'T THIS HONEST", "@{He's being honest}", size=40) + src(ILL, "0.3")),
S_("In Colorado, Annika Andring", stock=K("s-family-eating"), el=plate("COLORADO · USA TODAY", "0.2", size=44) + src(ILL, "0.3")),
S_("Dinner at home runs her", sfx=[('ep06-pop:0.25', '@{twenty or more}')],
   el=updown(("AT HOME · PER PERSON", "≈ $10"), ("EATING OUT", "$20+"), "@{twenty or more}") + src("Annika Andring · USA Today", "0.3")),
S_("It's always going to be cheaper at home", el=quote("It's always going to be cheaper at home than eating out.", "ANNIKA ANDRING", "USA TODAY")),
S_("And she wasn't describing", stock=K("family-dinner"), alt=(K("family-cooking"), "We don't necessarily"), el=plate("“WE DON'T NECESSARILY SKIMP ON MEALS”", "@{We don't necessarily}", size=40) + src(ILL, "0.3")),
S_("Good food. Just not at their prices", live("th-plates", srcl=CBSN, fb=K("steak-plate")), over=plate("JUST NOT AT THEIR PRICES", "@{Just not at}")),
S_("And that's before the tip screen", stock=K("s-tablet-pay"), el=plate("THE TIP SCREEN · THE SERVICE FEE", "0.2", size=44) + src(ILL, "0.3")),
S_("Then there's the bird", live("ck-birds", srcl=KIFI, fb=K("s-thanksgiving")), sfx=[('thud:0.3', '0.1')], over=plate("THE BIRD", "0.1", size=60)),
S_("Costco has sold its rotisserie chicken", sfx=[('ep06-kaching:0.25', '@{four ninety-nine}')],
   el=doc("tt-costco", [("4.99", "four ninety-nine")], source="TASTING TABLE · 2026", zoom=0.8,
          fb=plate("$4.99 SINCE 1994", "@{four ninety-nine}", size=56))),
S_("It raised the price once", live("ck-sign", ("cc-aisle", "@{Then it put it back}"), srcl=KIFI + " · " + CBS8, fb=K("grocery-checkout")), sfx=[('ep06-pop:0.25', '@{five ninety-nine}')],
   over=plate("2008: $5.99", "@{five ninety-nine}", size=52, out="@{Then it put it back}") + plate("THEN BACK TO $4.99", "@{Then it put it back}", size=52)),
S_("Thirty-two years. One raise", stock=K("grocery-checkout"), dim=0.55, sfx=[('impact:0.35', '0.05')],
   el=words("32 years. One raise. Taken back.", size=92, hl=["back"]) + src(ILL, "0.4")),
S_("In New York, Robert Belpasso", stock=K("s-soup"), alt=[(K("calc-receipts"), "He stretches"), (K("s-woman-cart"), "And he isn't some coupon")], el=plate("NEW YORK CITY · USA TODAY", "0.2", size=42, out="@{He stretches}") + plate("ONE $10–20 DISH → 4 OR 5 MEALS", "@{He stretches}", size=44) + src(ILL, "0.3")),
S_("I don't overdo the budgeting", el=quote("I don't overdo the budgeting or think too deeply about it.", "ROBERT BELPASSO", "USA TODAY")),
S_("That's the point. Cooking at home", stock=K("table-setting"), alt=(K("s-couple-kitchen-bills"), "For a lot of people"), el=plate("JUST NORMAL NOW", "@{it's just normal}", size=50) + src(ILL, "0.3")),
S_("If I leave the supermarket", stock=K("grocery-checkout"), el=plate("“UNDER $100 · I'M HAPPY”", "0.2", size=50) + src("Robert Belpasso · USA Today · " + ILL, "0.3")),
S_("Costco sells well over a hundred million", live("ck-birds", ("ck-sign", "@{And it reportedly}"), ("cc-aisle", "@{to get you in}"), srcl=KIFI + " · " + CBS8, fb=K("s-kitchen-chicken")), sfx=[('ep06-pop:0.25', '@{at a loss}')],
   over=plate("100 MILLION+ BIRDS A YEAR", "0.2", out="@{at a loss}") + plate("REPORTEDLY · AT A LOSS · ON PURPOSE", "@{at a loss}", size=44)),
S_("So a warehouse store will lose money", stock=K("s-family-table"), alt=(K("empty-dining-warm"), "And the chain down the road"),
   el=plate("LOSES MONEY TO FEED YOUR FAMILY", "0.2", size=42, out="@{And the chain down}") + plate("CHARGES MORE TO SEAT YOU BY EMPTY TABLES", "@{And the chain down}", size=38) + src(ILL, "0.3")),
S_("Hold on to that chicken", stock=K("s-kitchen-chicken"), el=plate("IT COMES BACK AT THE END", "@{It comes back}", size=44) + src(ILL, "0.3")),
S_("But going home is only half the story", live("dw-bldg2", ("dw-bldg", "@{And it starts at}"), srcl=WTOL, fb=K("diner-night")), over=plate("THE DINER THAT WAS ALWAYS OPEN", "@{And it starts at}", size=44)),

# ======================= 3 · DENNY'S (6:42–8:36) =======================
S_("For generations, Denny's was the place", live("dw-front", srcl=WTOL, fb=K("diner-night")), tag=C3, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')]),
S_("Two in the morning", stock=K("s-coffee-pot"), el=plate("2 A.M. · A BOOTH AND A COFFEE", "0.1", size=46) + src(ILL, "0.3")),
S_("Truckers. Nurses", stock=K("s-diner-booth"), alt=(K("s-pancakes-eat"), "Nobody went to Denny's"),
   el=plate("TRUCKERS · NURSES · KIDS AFTER PROM", "0.1", size=44, out="@{Nobody went to}") + plate("IT WAS JUST ALWAYS THERE", "@{It was just always}", size=46) + src(ILL, "0.3")),
S_("In November, a company called EYM Diner", sfx=[('ep06-stamp:0.3', '@{filed for bankruptcy}')],
   el=doc("nrn-eym", [("EYM Diner", "EYM Diner")], source="NATION'S RESTAURANT NEWS · NOV 5, 2026", zoom=0.8,
          fb=L("dw-bldg", srcl=WTOL) + plate("EYM DINER · 30 DENNY'S · CHAPTER 11", "0.2", size=44))),
S_("The man who founded that group", stock=K("s-chart"), alt=(K("calc-receipts"), "His companies have also"),
   over=plate("FOUNDER: EX-PRESIDENT, McDONALD'S MEXICO", "@{used to be president}", size=40, out="@{His companies have also}") + plate("SUED BY PIZZA HUT · BURGER KING · PANERA", "@{His companies have also}", size=38)),
S_("Look at the top of its list", sfx=[('ep06-stamp:0.3', "@{It's the IRS}")],
   el=doc("nrn-eym", [("Internal Revenue Service", "It's the IRS")], source="NATION'S RESTAURANT NEWS · NOV 5, 2026", zoom=0.8,
          fb=L("dw-lock", ("dw-bldg2", "@{About three and a half}"), srcl=WTOL) + plate("CREDITOR #1: THE IRS", "@{It's the IRS}", size=56, out="@{About three and a half}") + plate("≈ $3.5M · UNPAID PAYROLL TAXES", "@{About three and a half}", size=46))),
S_("When the tax man is first in line", live("dw-chair", srcl=WTOL, fb=K("s-pancakes-eat")), over=plate("THE PANCAKES ARE THE LEAST OF IT", "0.3", size=42)),
S_("A Denny's executive told the trade press",
   el=doc("nrn-eym", [("viable restaurants", "There are viable")], source="NATION'S RESTAURANT NEWS · NOV 5, 2026", zoom=0.8,
          fb=quote("There are viable restaurants in this group.", "MARK BURGESS · DENNY'S", "NATION'S RESTAURANT NEWS"))),
S_("That's corporate for", live("dw-chain", srcl=WTOL, fb=K("s-closed-sign")), over=plate("TRANSLATION: SOME STILL WORK", "0.2", size=46)),
S_("At least eight of those restaurants", live("dn-door", srcl=WOODD, fb=K("closed-sign-flip")), sfx=[('impact:0.35', '0.1')], over=big("8+", "ALREADY CLOSED", size=240)),
S_("And this didn't start in November", stock=K("empty-restaurant"), alt=(K("s-closed-sign"), "learned her restaurant"), el=plate("A DENNY'S MANAGER · NORTH PLATTE, NEB.", "@{a Denny's manager}", size=38) + src(ILL, "0.3")),
S_("They said they decided to shut us down",
   el=doc("aol-fisher", [("lack of sales", "due to a lack of sales")], source="AOL · 2025", zoom=0.8, fb=quote("They said they decided to shut us down due to a lack of sales.", "ASHLEE FISHER", "AOL"))),
S_("A lack of sales. That's the polite way", live("dn-icicle", srcl=WOODD, fb=K("empty-tables")), over=plate("= THE PEOPLE STOPPED COMING", "@{That's the polite way}", size=48)),
S_("And Denny's itself was sold", stock=K("s-chart"), dim=0.5, sfx=[('ep06-stamp:0.3', '@{taken off the stock market}')], el=plate("DENNY'S · TAKEN PRIVATE · 2026", "@{taken off the stock market}", size=50) + src(ILL, "0.3")),
S_("Denny's is smaller now", live("dn-sign", srcl=WOODD, fb=K("diner-night")), over=plate("SMALLER · STILL STANDING", "0.2")),
S_("Some of the names you grew up with", live("rl-logo", srcl=WFAA, fb=K("s-closed-sign")), over=plate("SOME DIDN'T GET THAT FAR", "@{didn't get that far}", size=48)),

# ======================= 4 · ИМЕНА, КОТОРЫХ БОЛЬШЕ НЕТ (8:36–10:35) =======================
S_("In May, the oldest Red Lobster", tag=C4, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')],
   el=doc("fox-rl", [], source="FOX NEWS · MAY 2026", zoom=0.8,
          fb=plate("TALLAHASSEE, FLA. · OLDEST RED LOBSTER · 56 YEARS", "0.2", size=36))),
S_("The acting manager told reporters",
   el=doc("fox-rl", [("We hate to see it shut", "We hate to see it shut")], source="FOX NEWS · MAY 2026", zoom=0.8, fb=quote("We hate to see it shut.", "ACTING MANAGER · TALLAHASSEE", "FOX NEWS"))),
S_("Red Lobster's new CEO was more blunt", live("rl-bldg", srcl=WFAA, fb=K("s-closed-sign")),
   over=plate("NEW CEO · WALL STREET JOURNAL", "0.2", size=40, out="@{inherited a very}") + plate("“INHERITED A VERY DAMAGED BRAND”", "@{inherited a very}", size=44)),
S_("That's the man in charge of the brand", live("rl-sign", srcl=WFAA, fb=K("s-closed-sign")), over=plate("THE MAN IN CHARGE · SAYING IT", "0.2", size=44)),
S_("Red Lobster went through bankruptcy in 2024", live("rc-notice", srcl=ABCN, fb=K("closed-sign-flip")), over=plate("2024 · BANKRUPTCY", "0.2", size=50)),
S_("And this year alone", sfx=[('ep06-stamp:0.3', '@{thirty-six more}')],
   el=(doc("takeout-rl", [], source="THE TAKEOUT · SEPT 2026", zoom=0.8) + plate("36 MORE CLOSED THIS YEAR", "@{thirty-six more}", y=900, size=50)) if has("takeout-rl") else big("−36", "MORE RED LOBSTERS CLOSED · 2026", at="@{thirty-six more}", color="C6.loss")),
S_("TGI Fridays had four hundred", sfx=[('ep06-pop:0.25', '@{down to eighty-five}')],
   el=updown(("TGI FRIDAYS · U.S. · 2018", "446"), ("SPRING 2025", "85"), "@{down to eighty-five}", tone="bad") + src("Sun Sentinel via AOL", "0.3")),
S_("The striped awnings", live("tk-sign", ("tf-aerial2", "@{The birthday song}"), ("tf-phlsign", "@{Mostly gone}"), srcl=TGIF, fb=K("stacked-plates")), over=plate("THE AWNINGS · THE BIRTHDAY SONG · MOSTLY GONE", "0.1", size=38)),
S_("Then in June, On the Border closed", live("oc-bldg", ("oc-front", "@{Workers say}"), srcl=WOOD, fb=K("s-closed-sign")),
   over=plate("JUNE 2026 · ON THE BORDER", "0.2", out="@{Workers say}") + plate("WORKERS: ONLY DAYS OF WARNING", "@{Workers say}", size=44)),
S_("Customers showed up for one more plate", live("oc-sign", srcl=WOOD, fb=K("waiter-couple")),
   over=plate("DARREN BURRUS · CUSTOMER", "@{Darren Burrus}", size=40, out="@{This is the place}") + plate("“THIS IS THE PLACE FOR ME AND MY WIFE.”", "@{This is the place}", size=40)),
S_("And then he thought about the people", live("oc-lot", srcl=WOOD, fb=K("empty-tables")), over=plate("“I DO UNDERSTAND BEING UNEMPLOYED.”", "@{I do understand}", size=42)),
S_("Bryan McClain was there too",
   el=doc("wood-otb", [("super disappointed", "super disappointed")], source="WOOD TV8 · JUNE 2026", zoom=0.8,
          fb=L("og-sign", srcl=ANF) + plate("BRYAN McCLAIN · CUSTOMER", "0.2", size=40, out="@{We're super}") + plate("“WE'RE SUPER DISAPPOINTED…”", "@{We're super}", size=44))),
S_("Twany Nelson worked there too", live("og-close", srcl=ANF, fb=K("empty-dining-warm")),
   over=plate("TWANY NELSON · FORMER EMPLOYEE", "0.2", size=40, out="@{Me and my husband}") + plate("“ME AND MY HUSBAND BOTH WORKED HERE… AND MET HERE.”", "@{Me and my husband}", size=36) + src("Quotes: WOOD TV8 · June 2026", "0.3")),
S_("These weren't just restaurants", live("tf-aerial", ("tk-patio", 3.0), srcl=TGIF, fb=K("s-family-dinner")), over=plate("WHERE PEOPLE WENT ON PURPOSE", "@{went on purpose}", size=46)),
S_("Hooters went bankrupt in March of 2025", live("ho-bar", ("ho-logo", "@{This year, the last Hooters}"), srcl=YF, fb=K("waiter-couple")),
   over=plate("MARCH 2025 · BANKRUPTCY", "0.2", out="@{This year, the last}") + plate("JACKSONVILLE, FLA. · 40 YEARS · LAST ONE CLOSED", "@{This year, the last}", size=36)),
S_("And the one at the Mall of America", sfx=[('ep06-stamp:0.3', '@{thirty-three years}')],
   el=doc("fox9-hooters", [("33 years", "thirty-three years")], source="FOX 9 · 2026", zoom=0.8, fb=plate("MALL OF AMERICA · 33 YEARS · CLOSED", "0.2", size=44))),
S_("And the CEO told Fox News",
   el=doc("fox-hooters", [("brand strength", "brand strength")], source="FOX NEWS · OCT 14, 2026", zoom=0.8,
          fb=quote("These store closures are not an indication of brand strength.", "NEIL KIEFER · HOOTERS CEO", "FOX NEWS"))),
S_("When a CEO has to say that out loud", live("th-gris", ("th-window", 1.3), srcl=CBSN, fb=K("s-closed-sign")), over=plate("THE SENTENCE TRANSLATES ITSELF", "@{the sentence translates}", size=44)),

# ======================= 5 · ПОЧЕМУ НИКТО НЕ СКУЧАЕТ (10:35–12:20) =======================
S_("So, back to the question from the start", tag=C5, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')], el=L("og-sign", srcl=ANF), stock=None if "og-sign" in _LIVE else K("empty-restaurant"),
   over=plate("WHERE DID EVERYBODY GO?", "0.3", out="@{And why doesn't}") + plate("WHY DOESN'T ANYBODY MISS IT?", "@{And why doesn't}")),
S_("We know where. Home", stock=K("family-cooking"), el=plate("HOME", "@{Home}", size=60, out="@{The surprise is}") + plate("THE SURPRISE: WHY THEY STAY", "@{The surprise is}", size=44) + src(ILL, "0.3")),
S_("McKinsey, the consulting firm", stock=K("stacked-plates"), alt=(K("couple-menu"), "More than half pointed"), dim=0.55, sfx=[('ep06-pop:0.25', '@{More than half pointed}')],
   el=plate("“NOT WORTH THE MONEY” · WHY?", "0.2", y=300, size=44) + big("½+", "THE FOOD · THE QUALITY · THE PORTION", at="@{More than half pointed}", y=560) + src("McKinsey consumer survey · Aug 2025", "@{More than half pointed}")),
S_("Not just the bill. The plate", stock=K("steak-plate"), el=plate("NOT JUST THE BILL · THE PLATE", "0.1", size=48) + src(ILL, "0.3")),
S_("You can forgive a high price once", live("th-bar", ("th-order", 2.4), ("th-plates", "@{You don't forgive}"), srcl=CBSN, fb=K("couple-menu")),
   over=plate("A HIGH PRICE · FORGIVEN ONCE", "0.2", out="@{You don't forgive}") + plate("A SMALL PLATE · REMEMBERED", "@{You don't forgive}")),
S_("Americans have always been happy", live("th-clean", ("th-veg", "@{What they}"), ("th-cook", "@{more money for less}"), srcl=CBSN, fb=K("waiter-couple")), over=plate("MORE MONEY FOR LESS FOOD: NO", "@{more money for less}", size=46)),
S_("And here's the part the chains didn't see", live("rc-ext2", srcl=ABCN, fb=K("empty-tables")), over=plate("WHAT THE CHAINS DIDN'T SEE COMING", "0.2", size=42)),
S_("Even on Thanksgiving", stock=K("s-thanksgiving"), alt=(K("s-family-table"), "Last year, just over half"), dim=0.45, sfx=[('ep06-pop:0.25', '@{forty-seven percent}')],
   el=updown(("THANKSGIVING FROM A RESTAURANT · 2025", "53%"), ("2026", "47%"), "@{forty-seven percent}", tone="bad") + src("Popmenu survey · FSR Magazine", "0.3")),
S_("A restaurant marketer named Brandy Rand",
   el=doc("fsr-thanks", [("selective", "being selective")], source="FSR MAGAZINE · NOV 2026", zoom=0.8,
          fb=quote("I don't think people are giving up on restaurants. They're being selective about when and where they go.", "BRANDY RAND", "FSR MAGAZINE"))),
S_("Selective. That's the word", live("rl-lot", srcl=WFAA, fb=K("couple-menu")), sfx=[('thud:0.3', '0.05')],
   over=plate("SELECTIVE", "0.05", size=64, out="@{Because a selective}") + plate("THE COMPETITION: THEIR OWN KITCHEN", "@{And the competition}", size=42)),
S_("Remember Ellen in New Jersey", stock=K("mother-daughter-kitchen"), el=plate("“WHO AM I?”", "@{Who am I}", size=56, out="@{She's somebody}") + plate("SOMEBODY WHO CAN DO WITHOUT THEM", "@{She's somebody}", size=44) + src(ILL, "0.3")),
S_("The chains thought we couldn't live without them", live("rc-ext", srcl=ABCN, fb=K("empty-dining-warm")), over=plate("THEN WE TRIED", "@{Then we tried}", size=56)),
S_("And the industry noticed", live("m3-aerial", ("md-5deal", 3.0), ("m3-night", 6.2), srcl=T26, fb=K("dt-night-mcd")), over=plate("THIS IS WHERE IT BLINKS", "@{This is where}", size=48)),

# ======================= 6 · McDONALD'S МОРГНУЛ (12:20–14:50) =======================
S_("In November, McDonald's reported", live("m3-night", ("m3-sign", 1.9), srcl=T26, fb=K("s-mcd-night")), tag=C6, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')], over=plate("McDONALD'S · SUMMER NUMBERS", "0.2", size=46)),
S_("Sales at its established",
   el=doc("kptv-mcd", [("0.2%", "a fifth of a percent")], source="KPTV · AP · NOV 4, 2026", zoom=0.64, fb=L("m3-sign", srcl=T26) + plate("U.S. SALES · −0.2%", "@{a fifth of a percent}", size=56))),
S_("But it was the first drop", live("md-sign24", srcl=T24, fb=K("s-mcd-night")), over=plate("FIRST DROP SINCE EARLY 2025", "0.1", size=48)),
S_("Across all of fast food, foot traffic", live("md-counter", srcl=T24, fb=K("s-mcd-night")), sfx=[('impact:0.35', '@{two and a half}')],
   over=big("≈ −2.5%", "FAST-FOOD TRAFFIC · SUMMER 2026", at="@{two and a half}", color="C6.loss", size=200) + src("Revenue Management Solutions", "@{two and a half}")),
S_("CEO Chris Kempczinski told investors",
   el=doc("kptv-mcd", [("value proposition", "clear and compelling")], source="KPTV · AP · NOV 4, 2026", zoom=0.64,
          fb=quote("Customers should see a clear and compelling value proposition every time they consider McDonald's.", "CHRIS KEMPCZINSKI · CEO", "McDONALD'S EARNINGS CALL"))),
S_("every time they consider", live("m3-card", srcl=T26, fb=K("s-mcd-night")), over=plate("“…EVERY TIME THEY CONSIDER McDONALD'S”", "0.1", size=40)),
S_("In plain English: the customer should feel", live("md-kitchen", srcl=T24, fb=K("s-mcd-night")), over=plate("IT SHOULD FEEL WORTH IT", "0.2", out="@{Imagine needing}") + plate("…A CONFERENCE CALL TO FIGURE THAT OUT", "@{Imagine needing}", size=40)),
S_("And then he said this", el=quote("You need to have good entry-level value, particularly with the low-income consumer.", "CHRIS KEMPCZINSKI · CEO", "McDONALD'S · Q3 2026")),
S_("Entry-level value means a meal", live("md-grill", srcl=T24, fb=K("dt-night-mcd")), over=plate("IT USED TO BE CALLED THE MENU", "@{that was just called}", size=44)),
S_("Back in May, his finance chief",
   el=quote("The low income is absolutely still declining.", "McDONALD'S CFO", "FORTUNE · MAY 7, 2026")),  # страница Fortune за пейволлом (размыта)
S_("Customers had already said it", live("md-counter", ("md-patty", "@{When the McDouble}"), srcl=T24, fb=K("s-mcd-night")), over=plate("McDOUBLE · $2.50", "@{When the McDouble}", size=52)),
S_("one person wrote online",
   el=doc("fox-mcdouble", [("99 cents", "ninety-nine cents")], source="FOX NEWS · MAY 2026", zoom=0.8,
          fb=plate("McDOUBLE · $2.50", "0.3", size=52, out="@{Anyone remember}") + plate("“…USED TO BE 99 CENTS?”", "@{Anyone remember}", size=48))),
S_("So watch what McDonald's did", live("m3-sign", srcl=T26, fb=K("s-mcd-night")), over=plate("WATCH THE DEALS", "0.1", size=50)),
S_("In June of 2024, a five dollar", live("md-deal", srcl=T24, fb=K("big-menu-board")), over=plate("JUNE 2024 · $5 MEAL DEAL", "0.2", size=48)),
S_("Then combo meals, fifteen percent off", live("md-door", srcl=T24, fb=K("big-menu-board")), over=plate("COMBOS · 15% OFF", "0.1", size=52)),
S_("This spring, a menu of ten items", live("m3-wsj", srcl=T26 + " · WSJ", fb=K("big-menu-board")), over=plate("10 ITEMS · $3 OR LESS", "@{ten items}", y=900, size=48)),
S_("And now they're testing cheap bundles", live("m3-food", srcl=T26, fb=K("s-mcd-night")), sfx=[('ep06-kaching:0.25', '@{three fifty}')],
   over=plate("TEST: McCHICKEN + SMALL FRIES · $3.50", "@{Like a McChicken}", size=44)),
S_("But here's the catch", live("m3-aerial", ("md-grill", "@{By August}"), ("md-counter", 5.1), srcl=T26 + " · " + T24, fb=K("dt-night-mcd")), sfx=[('ep06-scratch:0.3', '@{six in ten}')],
   over=plate("THE CATCH", "0.1", out="@{By August}") + plate("BY AUGUST: ≈ 6 IN 10 OFFERED THE $3 MENU", "@{By August}", size=40)),
S_("So thousands of franchise owners", live("md-patty", srcl=T24, fb=K("dt-night-mcd")), over=plate("OWNERS BUILT THEIR OWN CHEAP BUNDLES", "0.2", size=42)),
S_("And then sales turned positive again", live("md-drive", ("md-sign24", 3.6), srcl=T24, fb=K("s-mcd-night")), sfx=[('ep06-pop:0.25', '@{September and October}')],
   over=plate("SEPT · OCT: SALES BACK UP", "@{September and October}", size=48, out="@{Lower prices}") + plate("LOWER PRICES → PEOPLE CAME BACK", "@{Lower prices}", size=44)),
S_("Funny how that works", live("md-nuggets", srcl=T24, fb=K("big-menu-board")), over=plate("FUNNY HOW THAT WORKS", "0.1", size=50)),
S_("And McDonald's isn't alone", live("m3-taco", srcl=T26, fb=K("s-drive-thru-night")), over=plate("TACO BELL · 10 ITEMS · $3 OR LESS", "@{Taco Bell has}", size=46)),
S_("Even TGI Fridays is now selling",
   el=doc("nrn-tgi3", [], source="NATION'S RESTAURANT NEWS · 2026", zoom=0.8, fb=plate("TGI FRIDAYS · “THREE FOR ALL”", "0.2", size=48))),
S_("For years, they raised prices", live("m3-collage", srcl=T26, fb=K("closed-sign-flip")), sfx=[('thud:0.3', '@{We left}')],
   over=plate("THEY DARED US TO LEAVE", "@{and dared us}", out="@{We left}") + plate("WE LEFT", "@{We left}", size=64)),
S_("Now they're the ones making offers", live("m3-wendy", srcl=T26, fb=K("drive-thru-night")), over=plate("NOW THEY MAKE THE OFFERS", "0.1", size=48)),
S_("Four different deals since the summer", live("md-5deal", srcl=T24, fb=K("s-mcd-night")), sfx=[('impact:0.35', '0.1')],
   over=plate("4 DEALS SINCE SUMMER 2024", "0.1", size=56)),
S_("When a company changes its offer", live("m3-fries", srcl=T26, fb=K("big-menu-board")), over=plate("IT ISN'T LEADING · IT'S CHASING", "@{It's chasing}", y=820, size=44)),
S_("But one chain didn't have to panic", live("c3-chips", srcl=CH, fb=K("waiter-couple")), over=plate("ONE CHAIN DIDN'T PANIC", "0.2")),

# ======================= 7 · ИСКЛЮЧЕНИЕ: CHILI'S (14:50–16:04) =======================
S_("It's Chili's", tag=C7, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')], el=L("ca-crispy", srcl=CH), stock=None if "ca-crispy" in _LIVE else K("waiter-couple")),
S_("Chili's sells a deal called", live("ca-3forme", ("ca-price", "@{A main dish}"), srcl=CH, fb=K("steak-plate")), sfx=[('ep06-kaching:0.25', '@{Ten ninety-nine}')],
   over=plate("MAIN · FRIES · BOTTOMLESS CHIPS & SALSA · REFILLED DRINK", "@{A main dish}", y=880, size=34)),
S_("Chili's itself says that price",
   el=doc("brinker", [], source="BRINKER INTERNATIONAL · APR 14, 2026", zoom=0.8) + plate("“RIVALS AND OFTEN BEATS THE DRIVE-THRU”", "@{rivals and often beats}", y=900, size=44)),
S_("And that's not a coupon", live("c3-burger", ("c3-price", "@{You don't need an app}"), srcl=CH, fb=K("steak-plate")),
   over=plate("ON THE MENU · EVERY DAY", "@{It's on the menu}", out="@{You don't need an app}") + plate("NO APP · NO WAITING FOR TUESDAY", "@{You don't need an app}", size=42)),
S_("The result? One Wall Street analyst", live("ca-chips", srcl=CH, fb=K("waiter-couple")), sfx=[('ep06-pop:0.25', '@{seventeen percent}')],
   over=big("+17%", "MORE CUSTOMERS THAN IN 2017 · ANALYST ESTIMATE", at="@{seventeen percent}", size=200) + src("Wall Street analyst estimate", "@{seventeen percent}")),
S_("Its sales have grown twenty-two quarters",
   el=doc("nrn-chilis", [("22", "twenty-two quarters")], source="NATION'S RESTAURANT NEWS · OCT 28, 2026", zoom=0.8, fb=big("22", "QUARTERS OF GROWTH IN A ROW", at="@{twenty-two quarters}"))),
S_("People kept telling the CEO", live("ca-chicken", srcl=CH, fb=K("waiter-couple")), over=plate("IT KEPT LASTING", "@{It kept lasting}", size=50)),
S_("Chili's CEO, Kevin Hochman", el=quote("The weak get weaker and strong get stronger.", "KEVIN HOCHMAN · CEO, CHILI'S", "NATION'S RESTAURANT NEWS")),
S_("In plain English: Americans never quit", live("th-veg", ("th-line", "@{They quit being}"), ("th-toast", "@{Give people a fair}"), srcl=CBSN, fb=K("waiter-couple")),
   over=plate("THEY QUIT BEING OVERCHARGED", "@{They quit being}", size=46, out="@{Give people a fair}") + plate("A FAIR PRICE + A BOOTH = THEY SHOW UP", "@{Give people a fair}", size=42)),
S_("Now, Chili's isn't a charity", live("c3-chips", srcl=CH, fb=K("calc-receipts")), over=plate("IT FIGURED OUT WE CAN COUNT", "@{figured out we can count}", size=46)),

# ======================= 8 · РАЗВЯЗКА (16:04–17:44) =======================
S_("To be fair, not every empty dining room", tag=C8, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')],
   el=L("mf-ext", ("mf-int", "@{In Cleveland, Matt Fish}"), ("mf-int3", "@{He says the food}"), ("mf-door", "@{It closes on December}"), srcl=N5),
   stock=None if "mf-ext" in _LIVE else K("empty-cafe-night"),
   over=plate("NOT EVERY EMPTY ROOM IS A GREEDY ONE", "0.2", size=40, out="@{In Cleveland, Matt Fish}") + plate("PROOF PUBLIC HOUSE · CLEVELAND · 6 MONTHS", "@{In Cleveland, Matt Fish}", size=40, out="@{It closes on December}") + plate("CLOSES DECEMBER 23", "@{It closes on December}", size=52)),
dict(live=0, el='<LiveClip file="broll/t20live/mf-quote.mp4" from={0} dur={3.95} vol={1.0} whoAt={0.2} who="MATT FISH" role="OWNER · PROOF PUBLIC HOUSE" src="NEWS 5 CLEVELAND" />'),
S_("He was counting on people from the suburbs", live("mf-hall", ("mf-int2", "@{The suburbs stayed home}"), srcl=N5, fb=K("empty-cafe-night")), over=plate("THE SUBURBS STAYED HOME", "@{The suburbs stayed home}", size=46)),
S_("And the costs are real", stock=K("s-apron-tired"), alt=(K("waitress-closing"), "Running a restaurant"), sfx=[('ep06-pop:0.25', '@{thirty-five percent}')],
   el=doc("aol-nra", [("35%", "thirty-five percent")], source="NATIONAL RESTAURANT ASSOCIATION · VIA AOL", zoom=0.8,
          fb=big("≈ +35%", "FOOD COSTS · LABOR COSTS · EACH · 5 YEARS", at="@{thirty-five percent}") + src("National Restaurant Association", "@{thirty-five percent}"))),
S_("But the big chains had a choice", stock=K("big-menu-board"), alt=(K("steak-plate"), "Too many raised the price"),
   el=plate("THE BIG CHAINS HAD A CHOICE", "0.2", out="@{Too many raised}") + plate("PRICE UP · PLATE DOWN", "@{Too many raised}", size=52) + src(ILL, "0.3")),
S_("And they figured we'd keep coming", live("rl-bldg", srcl=WFAA, fb=K("empty-restaurant")), over=plate("…OUT OF HABIT", "@{out of habit}", size=50)),
S_("For a long time, they were right", stock=K("s-check"), alt=(K("woman-receipt-shock"), "And it turns out the limit"),
   el=plate("HABIT HAS A LIMIT", "@{But habit has a limit}", out="@{And it turns out}") + plate("A GROWING CHECK · A SHRINKING PLATE", "@{And it turns out}", size=44) + src(ILL, "0.3")),
S_("We didn't argue", stock=K("empty-dining-warm"), alt=(K("s-family-table"), "And then the next Tuesday"),
   el=plate("WE JUST STAYED HOME ON A TUESDAY", "@{We just stayed home}", size=44, out="@{And then the next}") + plate("AND THE NEXT TUESDAY", "@{And then the next}") + src(ILL, "0.3")),
S_("Ellen put on the apron", stock=K("cooking-pan"), alt=[(K("calc-receipts"), "Annika did the math"), (K("s-soup"), "Robert made soup")],
   el=plate("ELLEN · THE APRON", "0.05", out="@{Annika did the math}") + plate("ANNIKA · THE MATH", "@{Annika did the math}", out="@{Robert made soup}") + plate("ROBERT · THE SOUP", "@{Robert made soup}") + src(ILL, "0.3")),
S_("And millions of people did the same thing", stock=K("s-family-eating"), el=plate("QUIETLY · WITHOUT TELLING ANYBODY", "@{quietly}", size=44) + src(ILL, "0.3")),
S_("And now look. The biggest burger chain", live("m3-sign", ("m3-food", "@{testing three fifty}"), srcl=T26, fb=K("dt-night-mcd")), sfx=[('ep06-kaching:0.25', '@{testing three fifty}')],
   over=plate("$3.50 BUNDLES · TO GET US BACK", "@{testing three fifty}", size=48)),
S_("We said no", live("md-kitchen", srcl=T24, fb=K("s-mcd-night")), over=plate("WE SAID NO", "0.05", size=60, out="@{And now they're cutting}") + plate("NOW THEY'RE CUTTING PRICES", "@{And now they're cutting}", size=50)),
S_("A price is just a question", stock=K("empty-table-high"), dim=0.6, sfx=[('impact:0.3', '0.05')],
   el=words("A price is just a question.", at="0.05", size=92, y=420) +
      '<Center y={620}><In at={@{Millions of us}} from="fade"><Words text="Millions of us finally answered it." at={@{Millions of us}} size={80} hl={["answered"]} /></In></Center>'),

# ======================= 9 · СПОКОЙНЫЙ ФИНАЛ (17:44–18:22) =======================
S_("Restaurants aren't dying", live("ca-chicken", ("ca-chips", "@{People still want}"), srcl=CH, fb=K("waiter-couple")),
   over=plate("RESTAURANTS AREN'T DYING", "0.1", out="@{The good ones are full}") + plate("THE GOOD ONES ARE FULL", "@{The good ones are full}", out="@{People still want}") + plate("A NIGHT OUT · A BOOTH · SOMEONE ELSE DOES THE DISHES", "@{People still want}", size=36)),
S_("And somewhere tonight, that Costco chicken", stock=K("s-thanksgiving"), alt=(K("s-family-table"), "Doing the job"),
   el=plate("DOING THE JOB A RESTAURANT USED TO DO", "@{Doing the job}", size=40) + src(ILL, "0.3")),
S_("So tell me in the comments", stock=K("family-dinner"), dim=0.6, sfx=[('click:0.3', '0.1')],
   el=words("When did you last eat at a sit-down chain?", size=84, y=420, hl=["last"]) +
      '<Center y={640}><In at={@{And was it worth}} from="fade"><Words text="Was it worth the money?" at={@{And was it worth}} size={70} /></In></Center>'),
S_("These aren't the only chains", stock=K("s-family-eating"), alt=(K("s-thanksgiving"), "Watching on a TV"), dim=0.35,
   el='<Subscribe6 at={@{Hit subscribe}} />' + plate("NOT THE ONLY CHAINS THAT LET US DOWN", "0.2", size=40, out="@{Hit subscribe}") + plate("ON A TV? SELECT “SUBSCRIBE” WITH YOUR REMOTE", "@{Watching on a TV}", y=880, size=38)),
]

EP["music_at"] = [
    ("I hated cooking", "audio/t04/music-c0-open.mp3", 0.075),
    ("Gallup asks Americans how often", "audio/t05/music-c2-history.mp3", 0.08),
    ("So where did everybody go? A lot of them", "audio/t08/fact-or-friction.mp3", 0.075),
    ("For generations, Denny's was the place", "audio/t08/shady-guise.mp3", 0.075),
    ("In May, the oldest Red Lobster", "audio/t08/night-falls.mp3", 0.075),
    ("So, back to the question from the start", "audio/t08/system-corruption.mp3", 0.075),
    ("In November, McDonald's reported", "audio/t05/music-c5-how.mp3", 0.08),
    ("It's Chili's", "audio/t12/music-c6-back.mp3", 0.08),
    ("To be fair, not every empty dining room", "audio/t05/music-c2-history.mp3", 0.075),
]

for _sc in S:
    e = _sc.get("el", "")
    if not _sc.get("stock") and "<LiveSeq" not in e and "<Evidence" not in e and "<LiveClip" not in e and not e.startswith("<Drift>"):
        _sc["el"] = "<Drift>" + e + "</Drift>"
if MISSING: print("t20: missing live/evidence:", sorted(set(MISSING)))
