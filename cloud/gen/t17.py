# T17 «Your Favorite Restaurants Got Greedy. Now 8 of Them Are Closing» — 17-й ролик They Saw You Coming (план сцен 10.12.2026).
# Формат B (обратный отсчёт). Окраска: детектив-драма, сухие колкости. Петля: «номер один — место, где вы завтракали» → Denny's.
# Монтаж по поправке 05.12.2026: хороший сток (Pexels, часть — из T12/T14/T15/T16), фото сетей (Wikimedia Commons),
#   скриншоты статей (новые t17 + уже снятые в T12/T14/T16), своя графика. Чужих видео нет вовсе (ни со звуком, ни без):
#   ТВ-новости и реклама запрещены, а ролики покупателей для этих сетей не нужны — живые свидетельства даём скриншотами.
# Визуальная идея (своя): ТАБЛИЧКА CLOSED + ТАБЛО ОТСЧЁТА (src/brand/t17.tsx): заставка каждого номера — «#N» и табличка;
#   табло 8 → 1 в начале пустое («?»), к «four down» открыто 4, к «Two left» 6, в финале все 8 под штампом CLOSED.
#   Отличие от T14 (лот), T16 (ценник-обещание), T12 (бланк официантки; бланк здесь только как чек $78 — улика).
# Начало: холодный вход — 10 KFC к Сочельнику (улика к ~0:09), табло «?», чек $78 (без названия сети), обещание #1.
# Нарастание: Applebee's (держал цену) → Jack (цена ↑ продажи ↓) → Red Lobster (раздал еду) → Hardee's (77 за раз)
#   → Pizza Hut (всё вокруг ушло) → Wendy's (два слова) → KFC (аукцион) → Denny's ($78, «viable») → ответ и финал.
# Под ТВ и зрителя 55+: одна цифра на кадр, цифра держится ≥ 3 с, суммы крупно. Сеть, которую голос прячет до паузы
#   (Hardee's, Wendy's), до своего слова в кадре не узнаётся.
import json, os
from evid import ev

EP = dict(
    comp="T17Restaurants",
    words="src/videos/t17-restaurants-words.json",
    text="cloud/voice/t17-text",
    parts=4,
    broll="cloud/broll/t17.json",
    audio="audio/t17-voiceover.mp3",
    voice_vol=0.9,
    brand=["t03", "t12", "t14", "t17"],
    music=[],
    lens={},
)
_R = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
_clips = json.load(open(f"{_R}/cloud/broll/t17.json"))["clips"]
_names = [c["name"].split("-", 1)[1] for c in _clips]
K = lambda name: _names.index(name) + 1
_l = os.path.join(os.path.dirname(__file__), "t17-lens.json")
if os.path.exists(_l): EP["lens"] = {int(k): v for k, v in json.load(open(_l)).items()}


def has(ep, name, phrase=None):
    p = f"{_R}/public/evidence/{ep}/{name}.json"
    if not os.path.exists(p): return False
    return phrase is None or phrase in json.load(open(p)).get("finds", {})


def doc(ep, name, marks=(), source=None, fb="", **kw):
    """улика, если скачалась и фразы найдены; иначе запасной el (fb)"""
    if not has(ep, name) or any(not has(ep, name, d) for d, _ in marks): return fb
    kw.setdefault("zoom", 0.85)
    return ev(ep, name, marks=list(marks), source=source, frame="screen", **kw)


def plate(text, at, y=150, x=960, size=42, color="C6.accent", out=None):
    o = f" out={{{out}}}" if out else ""
    return f'<Center x={{{x}}} y={{{y}}}><In at={{{at}}}{o} from="fade"><Plate6 at={{{at}}}><Label6 at={{{at}}} size={{{size}}} color={{{color}}}>{text}</Label6></Plate6></In></Center>'


def src(text, at="0.3"):
    return f"<Source6 at={{{at}}}>{text}</Source6>"


def big(value, label, at="0.1", color="C6.accent", size=230, y=440):
    return f'<Center y={{{y}}}><BigNum at={{{at}}} size={{{size}}} color={{{color}}} label="{label}">{value}</BigNum></Center>'


def words(text, at="0.1", size=110, hl=None, y=480):
    return f'<Center y={{{y}}}><Words text={json.dumps(text, ensure_ascii=False)} at={{{at}}} size={{{size}}} maxW={{1500}} hl={{{json.dumps(hl or [])}}} /></Center>'


def card(n, name, sub=None, hide=False, name_at=None):
    s = f' sub="{sub}"' if sub else ""
    s += " hideName" if hide else ""
    s += f" nameAt={{{name_at}}}" if name_at else ""
    return f'<Center y={{{540}}}><CountCard n={{{n}}} name="{name}" at={{0.05}}{s} /></Center>'


def board(open_=0, open_at=None, stamp=None, hl=None, hl_at=None, title=None, y=540):
    a = f" open={{{open_}}}"
    if open_at: a += " openAt={[" + ", ".join(str(x) for x in open_at) + "]}"
    if stamp: a += f" stampAt={{{stamp}}}"
    if hl: a += f" hl={{{hl}}}"
    if hl_at: a += f" hlAt={{{hl_at}}}"
    if title: a += f' title="{title}"'
    return f'<Center y={{{y}}}><CountBoard at={{0.05}}{a} /></Center>'


def check(lines, year, total=None, stamp=None, stampAt=None, at="0.05", w=620, x=960, y=540, table="12"):
    ls = []
    for l in lines:
        label, value, a = l[0], l[1], l[2]
        v = f', value: {json.dumps(value)}' if value else ""
        ls.append("{ label: %s%s, at: %s }" % (json.dumps(label), v, a))
    t = f" total={{{{ label: {json.dumps(total[0])}, value: {json.dumps(total[1])}, at: {total[2]} }}}}" if total else ""
    st = f' stamp="{stamp}" stampAt={{{stampAt}}}' if stamp else ""
    return f'<Center x={{{x}}} y={{{y}}}><GuestCheck year="{year}" table="{table}" at={{{at}}} w={{{w}}}{t}{st} lines={{[{", ".join(ls)}]}} /></Center>'


ILL = "ILLUSTRATIVE FOOTAGE"
WM = lambda lic: src(f"Photo: Wikimedia Commons · {lic}", "0.3")
B8, B7, B6, B5, B4, B3, B2, B1 = (8, "Applebee's"), (7, "Jack in the Box"), (6, "Red Lobster"), (5, "Hardee's"), (4, "Pizza Hut"), (3, "Wendy's"), (2, "KFC"), (1, "Denny's")

S = [
# ======================= ВСТУП (0:00–0:49) =======================
dict(start="This December, ten fried chicken", stock=K("s-closed-sign"), alt=(K("s-xmas-downtown"), "by Christmas Eve"), sfx=[('ep06-pop:0.25', '@{ten fried chicken}')],
     el=plate("10 FRIED CHICKEN RESTAURANTS", "@{ten fried chicken}", out="@{by Christmas Eve}") +
     plate("CLOSING BY CHRISTMAS EVE", "@{by Christmas Eve}") + src(ILL, "0.3")),
dict(start="Not because America stopped", stock=K("s-chicken"), sfx=[],
     el=plate("AMERICA STILL LIKES FRIED CHICKEN", "0.2", size=40) + src(ILL, "0.3")),
dict(start="Sales at those restaurants", sfx=[('impact:0.3', '0.1')],
     stock=K("s-chicken2"), dim=0.55,
     el=big("3 YEARS", "OF FALLING SALES", size=200) + src(ILL, "0.4")),
dict(start="And it's not one chain", sfx=[('ep06-whoosh:0.2', '0.05')],
     el=board(0, title="8 NAMES YOU GREW UP WITH")),
dict(start="Some raised the price", stock=K("s-elderly-bill"), alt=(K("s-empty-high"), "Some cut what you came for"), sfx=[],
     el=plate("SOME RAISED THE PRICE", "0.1", out="@{Some cut what}") + plate("SOME CUT WHAT YOU CAME FOR", "@{Some cut what}") + src(ILL, "0.3")),
dict(start="And all of them figured", stock=K("s-quiet-street"), sfx=[],
     el=plate("ALL OF THEM FIGURED YOU'D KEEP COMING", "@{figured}", size=40) + src(ILL, "0.3")),
dict(start="You didn't", stock=K("s-empty-tables"), dim=0.35, sfx=[('ep06-stamp:0.3', '0.1')],
     el='<Center y={470}><ClosedSign at={0.05} w={560} /></Center>' + src(ILL, "0.3")),
dict(start="One man paid seventy-eight", sfx=[('t02-paper:0.3', '0.05'), ('impact:0.3', '@{seventy-eight dollars}')],
     el=check([("Breakfast for 3", "", "0.2"), ("Coffee × 2", "", "0.4"), ("Tip", "", "0.6")], "2024", total=("TOTAL", "$78", "@{seventy-eight dollars}"), x=720, w=780) +
     '<Center x={1480} y={520}><Label6 at={@{breakfast for three}} size={44} color={C6.accent}>BREAKFAST FOR THREE</Label6></Center>' + src("Reddit post, July 2024 · via KTVU · recreated", "0.4")),
dict(start="At a diner chain that used to be", stock=K("s-retro-diner"), alt=(K("s-breakfast-men"), "after church"), sfx=[],
     el=plate("THE CHEAP OPTION. ONCE.", "@{cheap option}", out="@{after church}") + plate("WHERE YOU ATE AFTER CHURCH", "@{after church}") + src(ILL, "0.3")),
dict(start="That's number one", stock=K("s-pancakes-eat"), sfx=[('ep06-pop:0.25', '0.1')],
     el=plate("#1 · STILL CLOSING RESTAURANTS", "0.1", size=44) + src(ILL, "0.3")),
dict(start="So here they are", stock=K("s-town-dusk"), sfx=[],
     el=plate("FROM THE MILDEST TO THE WORST", "@{From the mildest}") + src(ILL, "0.3")),
dict(start="And one of them got in trouble", stock=K("s-video-call"), sfx=[],
     el=plate("IN TROUBLE WITHOUT RAISING A SINGLE PRICE", "@{without raising}", size=40) + src(ILL, "0.3")),
dict(start="Two words on a phone call", sfx=[('click:0.3', '0.1')],
     el=words("Two words. One phone call.", hl=["Two", "words."], size=120)),

# ======================= #8 APPLEBEE'S (0:49–1:44) =======================
dict(start="Number eight Applebee's", tag=B8, hard=True, sfx=[('ep06-whoosh:0.25', '0.05'), ('ep06-stamp:0.3', '0.6')],
     el=card(8, "Applebee's", sub="10 CLOSED · MARCH 2026")),
dict(start="Picture International Drive", tag=B8, stock=K("p-idrive"), alt=(K("s-theme-park"), "SeaWorld down the road"), sfx=[],
     el=plate("INTERNATIONAL DRIVE · ORLANDO", "0.2", out="@{SeaWorld down}") + plate("SEAWORLD DOWN THE ROAD", "@{SeaWorld down}") + src("Photo: Wikimedia Commons · CC BY-SA 3.0 · stock", "0.3")),
dict(start="Tourists everywhere", tag=B8, stock=K("s-coaster"), alt=(K("p-ab-empty"), "And an Applebee's"), sfx=[],
     el=plate("AN APPLEBEE'S WITH THE LIGHTS OFF", "@{lights off}", size=40) + src("Empty Applebee's, Tallahassee · Wikimedia Commons, CC BY-SA 4.0", "@{And an Applebee's}")),
dict(start="This March, the company running", tag=B8, sfx=[('ep06-stamp:0.3', '@{filed for bankruptcy}')],
     el='<Center y={500}><StateChips at={0.1} states={["FL", "GA", "AL"]} darkAt={@{filed for bankruptcy}} title="ONE FRANCHISEE · 50+ APPLEBEE\'S" sub="CHAPTER 11 · MARCH 2026" subAt={@{filed for bankruptcy}} /></Center>' + src("Fast Company · March 2026", "0.4")),
dict(start="Ten restaurants closed", tag=B8, stock=K("s-lot-night"), dim=0.55, sfx=[('impact:0.3', '0.1')],
     el=big("10", "RESTAURANTS CLOSED", size=260) + src(ILL, "0.4")),
dict(start="Near SeaWorld Near Disney World", tag=B8, stock=K("p-seaworld"), alt=(K("s-driver-drive"), "On the road to"), sfx=[],
     el=plate("NEAR SEAWORLD", "0.1", out="@{Near Disney World}") + plate("NEAR DISNEY WORLD", "@{Near Disney World}", out="@{On the road to}") + plate("ON THE ROAD TO DAYTONA", "@{On the road to}") + src("Fast Company · SeaWorld photo: Wikimedia Commons, CC BY-SA 4.0", "0.3")),
dict(start="And here's the strange part", tag=B8, stock=K("p-ab-coventry"), sfx=[],
     el=plate("HERE'S THE STRANGE PART", "0.2") + WM("CC BY 2.0")),
dict(start="Applebee's is the chain that gave us", tag=B8, sfx=[('t02-paper:0.3', '0.05')],
     el=doc("t17", "nrn-2for20", [("2 for $20", "twenty bucks")], source="NATION'S RESTAURANT NEWS · 2008",
            fb=big("2 FOR $20", "2008 · TWO ENTREES + AN APPETIZER", size=180))),
dict(start="Today it's two for twenty-five", tag=B8, sfx=[('click:0.3', '0.1'), ('ep06-pop:0.25', '@{about thirty now}')],
     el='<Center y={500}><MenuDeal at={0.05} title="APPLEBEE\'S · TWO ENTREES + AN APPETIZER" old="2 for $20" oldYear="2008" now="2 for $25" nowYear="TODAY" nowAt={0.1} note="$20 IN 2008 ≈ $30 IN TODAY\'S MONEY" noteAt={@{about thirty now}} /></Center>' + src("Applebee's · NRN · BLS CPI, our calculation", "0.4")),
dict(start="So the famous deal went up slower", tag=B8, stock=K("s-patties"), sfx=[],
     el=plate("THE DEAL ROSE SLOWER THAN ALMOST EVERYTHING", "@{went up slower}", size=38) + src(ILL, "0.3")),
dict(start="It held the price", tag=B8, stock=K("s-empty-rest"), alt=(K("p-ab-night"), "And people still"), sfx=[],
     el=plate("IT HELD THE PRICE", "0.1", out="@{And people still}") + plate("PEOPLE STILL DIDN'T COME", "@{And people still}") + src("Illustrative · Applebee's photo: Wikimedia Commons, CC BY-SA 3.0", "0.3")),
dict(start="So if the price isn't the whole story", tag=B8, stock=K("s-elderly-news"), alt=(K("s-phone-type"), "Keep that question"), sfx=[],
     el=plate("IF NOT THE PRICE, THEN WHAT?", "0.2", out="@{Keep that question}") + plate("KEEP THAT QUESTION · #1 ANSWERS IT", "@{Keep that question}") + src(ILL, "0.3")),

# ======================= #7 JACK IN THE BOX (1:44–2:44) =======================
dict(start="Number seven Jack in the Box", tag=B7, hard=True, sfx=[('ep06-whoosh:0.25', '0.05'), ('ep06-stamp:0.3', '0.6')],
     el=card(7, "Jack in the Box", sub="UP TO 200 CLOSING")),
dict(start="Two in the morning", tag=B7, stock=K("p-jack-cool"), alt=(K("p-jack-tacos"), "two tacos"), sfx=[],
     el=plate("2 A.M. · TWO TACOS IN A PAPER SLEEVE", "@{two tacos}", size=40) + src("Stock · Jack in the Box tacos: Wikimedia Commons, CC BY-SA 2.0", "0.3")),
dict(start="Out West, you know", tag=B7, stock=K("s-drive-thru"), sfx=[],
     el=src(ILL, "0.3")),
dict(start="In April 2025, the company announced", tag=B7, sfx=[('t02-paper:0.3', '0.05')],
     el=doc("t17", "yf-jack", [], source="THESTREET VIA YAHOO FINANCE · 2025", focus=(380, 1100, 1700, 260),
            fb=big("200", "RESTAURANTS TO CLOSE · APRIL 2025"))),
dict(start="Most of them had been open", tag=B7, stock=K("p-jack-lebec"), sfx=[],
     el=plate("MOST OPEN 30+ YEARS", "@{more than thirty years}", size=44) + WM("CC BY-SA 4.0")),
dict(start="And here's the part that tells you", tag=B7, stock=K("p-jack-stockton"), sfx=[],
     el=plate("THE PART THAT TELLS YOU EVERYTHING", "0.2") + WM("CC BY-SA 4.0")),
dict(start="In one quarter, Jack raised prices", tag=B7, sfx=[('click:0.3', '0.1'), ('impact:0.3', '@{Sales at its}')],
     el='<Center y={500}><UpDown at={0.05} a={{ label: "PRICES", value: "+2.4%" }} b={{ label: "SALES", value: "−7.4%", at: @{Sales at its} }} note="SAME QUARTER" /></Center>' + src("Yahoo Finance · company results", "0.4")),
dict(start="They charged more. People bought less", tag=B7, stock=K("s-couple-bill"), sfx=[],
     el=plate("THEY CHARGED MORE", "0.1", out="@{People bought less}") + plate("PEOPLE BOUGHT LESS", "@{People bought less}") + src(ILL, "0.3")),
dict(start="That's not a pricing strategy", tag=B7, stock=K("s-walk-rain"), sfx=[('ep06-stamp:0.3', "@{That's a breakup}")],
     el=plate("NOT A PRICING STRATEGY", "0.1", out="@{That's a breakup}") + plate("A BREAKUP", "@{That's a breakup}", size=56, color="C6.loss") + src(ILL, "0.3")),
dict(start="Even the CEO admitted", tag=B7, sfx=[('t02-paper:0.3', '0.05')],
     el=('<Center y={500}><PaperQuote at={0.05} text="Jack in the Box has gotten away from some of the core characteristics…" who="LANCE TUCKER, JACK IN THE BOX CEO" src="CBS NEWS · APRIL 2025" /></Center>')),
dict(start="Meanwhile, it sold Del Taco", tag=B7, stock=K("p-deltaco"), sfx=[],
     el=plate("DEL TACO · SOLD", "@{Del Taco}") + WM("CC BY 4.0")),
dict(start="It had paid more than five hundred", tag=B7, sfx=[('impact:0.3', '0.3')],
     el='<Center y={500}><MoneyStacks at={0.05} a={{ label: "SOLD FOR", value: "$115M", h: 0.2 }} b={{ label: "PAID · 2022", value: "$575M+", h: 1.0, at: 0.2 }} H={460} /></Center>' + src("Yahoo Finance", "0.4")),
dict(start="And that's the company asking you", tag=B7, stock=K("s-burgers"), sfx=[],
     el=plate("…TRUST ITS PRICE ON A BURGER?", "@{trust its price}") + src(ILL, "0.3")),
dict(start="Jack charged more and sold less", tag=B7, stock=K("p-jack-stockton"), alt=(K("s-shrimp-flour"), "Number six found"), sfx=[],
     el=plate("#6 FOUND A STRANGER WAY TO LOSE MONEY", "@{Number six found}", size=38) + src(ILL, "0.3")),
dict(start="It gave the food away", tag=B7, stock=K("s-surf-turf2"), sfx=[],
     el=plate("IT GAVE THE FOOD AWAY", "0.1", size=46) + src(ILL, "0.3")),

# ======================= #6 RED LOBSTER (2:44–3:47) =======================
dict(start="Number six Red Lobster", tag=B6, hard=True, sfx=[('ep06-whoosh:0.25', '0.05'), ('ep06-stamp:0.3', '0.6')],
     el=card(6, "Red Lobster", sub="OLDEST ONE CLOSED · MAY 2026")),
dict(start="The cheddar biscuits", tag=B6, stock=K("p-rl-chatt"), alt=(K("p-rl-tank"), "The lobster tank"), sfx=[],
     el=plate("THE LOBSTER TANK BY THE DOOR", "@{The lobster tank}") + WM("CC BY 4.0")),
dict(start="The place you went when somebody", tag=B6, stock=K("s-birthday"), sfx=[],
     el=plate("WHEN SOMEBODY GOT PROMOTED", "@{got promoted}") + src(ILL, "0.3")),
dict(start="Around the year 2000, the average check", tag=B6, sfx=[('click:0.3', '@{By 2019}')],
     el='<Center y={500}><TagPair at={0.05} a={{ price: "~$15", year: "2000", sub: "AVERAGE CHECK" }} b={{ price: "~$25", year: "2019", sub: "AVERAGE CHECK", at: @{By 2019} }} /></Center>' + src("Fortune · Oct 2026", "0.4")),
dict(start="And only about half as many people", tag=B6, sfx=[('t02-paper:0.3', '0.05')],
     stock=K("p-rl-host"), dim=0.55,
     el=big("½", "AS MANY GUESTS BY 2019", size=240) + src("Fortune · Oct 2026 · photo: Wikimedia Commons, CC BY 4.0", "0.4")),
dict(start="Then in 2023, it made Endless Shrimp", tag=B6, sfx=[('t02-paper:0.3', '0.05')],
     el=doc("t14", "f26-top", [("Endless Shrimp", "Endless Shrimp")], source="FORTUNE · OCT 2026",
            fb=words("Endless Shrimp. For good.", hl=["Endless", "Shrimp."]))),
dict(start="Twenty dollars, all you can eat", tag=B6, stock=K("s-surf-turf"), dim=0.55, sfx=[('ep06-pop:0.25', '0.1')],
     el=big("$20", "ALL YOU CAN EAT", size=260) + src(ILL, "0.4")),
dict(start="America showed up hungry", tag=B6, stock=K("s-lobster-tank"), sfx=[],
     el=plate("AMERICA SHOWED UP HUNGRY", "0.1") + src(ILL, "0.3")),
dict(start="Red Lobster lost eleven million", tag=B6, sfx=[('impact:0.3', '@{eleven million}')],
     el=big("−$11M", "LOST ON IT · ONE QUARTER, 2023", at="@{eleven million}", color="C6.loss", size=240) + src("Fortune · company results", "0.4")),
dict(start="And here's the twist", tag=B6, stock=K("p-rl-dining"), sfx=[],
     el=plate("HERE'S THE TWIST", "0.1") + WM("CC BY 4.0")),
dict(start="Red Lobster's owner at the time", tag=B6, sfx=[('click:0.3', '@{also its shrimp supplier}')],
     el=words("The owner was also the shrimp supplier.", at="0.1", hl=["owner", "supplier."], size=100) + src("Fortune · NBC News", "0.4")),
dict(start="The company selling the shrimp", tag=B6, stock=K("s-documents"), sfx=[],
     el=plate("SELLER AND BUYER: THE SAME COMPANY", "@{owned the restaurant}", size=40) + src(ILL, "0.3")),
dict(start="In May 2024, dozens of restaurants", tag=B6, sfx=[('t02-paper:0.3', '0.05')],
     el=doc("t14", "sd-sign", [("This location is closed", "without warning")], source="YAHOO · MAY 2024",
            fb='<Center y={480}><ClosedSign at={0.05} sub="MAY 2024" /></Center>')),
dict(start="Then bankruptcy", tag=B6, stock=K("s-gavel2"), sfx=[('ep06-stamp:0.3', '0.1')],
     el=plate("CHAPTER 11 · MAY 2024", "0.1", size=46) + src(ILL, "0.3")),
dict(start="And this May, the oldest Red Lobster", tag=B6, stock=K("p-rl-tallahassee"), sfx=[],
     el=plate("TALLAHASSEE · OPEN SINCE 1970", "@{in Tallahassee}") + src("Red Lobster, Monroe St, Tallahassee · Wikimedia Commons, CC BY-SA 4.0", "0.3")),
dict(start="closed for good Fifty-six years", tag=B6, sfx=[('ep06-stamp:0.3', '0.1')],
     el='<Center x={1320} y={470}><ClosedSign at={0.05} w={500} sub="FOR GOOD · MAY 2026" /></Center>' + '<Center x={560} y={500}><BigNum at={@{Fifty-six years}} size={220} color={C6.accent} label="YEARS">56</BigNum></Center>'),
dict(start="Red Lobster at least closed one restaurant", tag=B6, stock=K("s-door-sign"), sfx=[],
     el=plate("ONE RESTAURANT AT A TIME", "@{one restaurant at a time}") + src(ILL, "0.3")),
dict(start="Number five didn't", tag=B6, sfx=[],
     el=words("Number five didn't.", hl=["didn't."], size=130)),

# ======================= #5 HARDEE'S (3:47–4:42) =======================
dict(start="Number five December 2025", tag=(5, "???"), hard=True, sfx=[('ep06-whoosh:0.25', '0.05')],
     el=card(5, "", hide=True)),
dict(start="December 2025 Days before Christmas", tag=(5, "???"), stock=K("s-xmas-lights"), sfx=[],
     el=plate("DECEMBER 2025", "0.1", out="@{Days before Christmas}") + plate("DAYS BEFORE CHRISTMAS", "@{Days before Christmas}") + src(ILL, "0.3")),
dict(start="Seventy-seven restaurants in eight states", tag=(5, "???"), sfx=[('ep06-pop:0.25', '0.1'), ('impact:0.35', '@{All at once}')],
     el='<Center y={470}><DotGrid at={0.05} n={77} goneAt={@{All at once}} aLabel="77 RESTAURANTS · 8 STATES" bLabel="ALL AT ONCE" /></Center>' + src("Entrepreneur · Dec 2025", "0.4")),
dict(start="About sixteen hundred people", tag=(5, "???"), stock=K("s-lot-aerial"), dim=0.55, sfx=[],
     el=big("~1,600", "PEOPLE LOST THEIR JOBS", size=220) + src(ILL, "0.4")),
dict(start="The yellow star off the highway", tag=(5, "???"), stock=K("s-country-road"), alt=(K("p-hd-salem"), "Hardee's"), sfx=[('ep06-pop:0.25', '@{Hardee\'s}')],
     el=plate("#5 · HARDEE'S", "@{Hardee's}", size=48) + src("Hardee's, Salem VA · Wikimedia Commons, CC BY-SA 4.0", "@{Hardee's}")),
dict(start="Some towns lost their only Hardee's", tag=B5, stock=K("s-town-twilight"), alt=(K("p-hd-former"), "overnight"), sfx=[],
     el=plate("SOME TOWNS LOST THEIR ONLY HARDEE'S", "0.2", size=40) + src("Former Hardee's, Valdosta · Wikimedia Commons, CC BY 4.0", "@{overnight}")),
dict(start="Hardee's says the company running them", tag=B5, sfx=[('t02-paper:0.3', '0.05')],
     el=doc("t17", "ent-hardees", [], source="ENTREPRENEUR · APRIL 2026", zoom=0.7)),
dict(start="Six and a half million dollars", tag=B5, stock=K("s-stacking-bills"), dim=0.6, sfx=[('impact:0.3', '0.1')],
     el=big("$6.5M", "UNPAID TO HARDEE'S · PER ITS LAWSUIT", size=220) + src("Entrepreneur · Restaurant Business", "0.4")),
dict(start="In its lawsuit, Hardee's put it", tag=B5, sfx=[('t02-paper:0.3', '0.05')],
     el=doc("t17", "aol-hardees", [("Wherever ARC", "Wherever ARC's")], source="HARDEE'S LAWSUIT · VIA AOL",
            fb='<Center y={500}><PaperQuote at={0.05} text="Wherever ARC\'s profits are going, they are not being applied…" who="HARDEE\'S, IN ITS LAWSUIT" src="RESTAURANT BUSINESS · 2026" /></Center>')),
dict(start="That company says it bought", tag=B5, sfx=[('t02-paper:0.3', '0.05')],
     el=doc("t17", "rb-hardees", [], source="RESTAURANT BUSINESS · APRIL 2026", focus=(150, 300, 2200, 420)) + plate("ARC: IT BOUGHT A BUSINESS ALREADY LOSING MONEY", "0.6", y=930, size=34)),
dict(start="But if Hardee's is right", tag=B5, stock=K("s-counting-money"), alt=(K("s-fryer"), "Just not for the people"), sfx=[],
     el=plate("MAKING MONEY FOR SOMEBODY", "@{making money}", out="@{Just not for the people}") + plate("JUST NOT THE PEOPLE FRYING THE BISCUITS", "@{Just not for the people}", size=38) + src(ILL, "0.3")),
dict(start="That's four down", sfx=[('ep06-stamp:0.3', '0.5')],
     el=board(4, stamp="0.5", title="THAT'S FOUR DOWN")),
dict(start="Quick thing", stock=K("s-phone-app"), sfx=[('ep06-pop:0.25', '@{hit subscribe}')],
     el='<Subscribe6 at={@{hit subscribe}} />' + plate("TIRED OF PAYING MORE FOR LESS?", "@{If you're tired}", y=900, size=40) + src(ILL, "0.3")),
dict(start="Because the last four", sfx=[],
     el=board(4, hl=4, hl_at="@{last four}", title="THE LAST FOUR")),

# ======================= #4 PIZZA HUT (4:42–5:40) =======================
dict(start="Number four Pizza Hut", tag=B4, hard=True, sfx=[('ep06-whoosh:0.25', '0.05'), ('ep06-stamp:0.3', '0.6')],
     el=card(4, "Pizza Hut", sub="375 CLOSED IN 2025")),
dict(start="Red roof", tag=B4, stock=K("p-ph-classic"), alt=(K("p-ph-interior"), "Red cups"), sfx=[],
     el=src("Photos: Wikimedia Commons · CC BY-SA", "0.3")),
dict(start="The Book It", tag=B4, stock=K("s-kids-reading"), sfx=[],
     el=plate("BOOK IT! · ON THE FRIDGE", "0.1") + src(ILL, "0.3")),
dict(start="In 1997, a large pepperoni", tag=B4, sfx=[('t02-paper:0.3', '0.05'), ('click:0.25', '@{a table}')],
     el=check([("Large pepperoni", "$13.49", "0.3"), ("A table", "", "@{a table}"), ("A waitress", "", "@{a waitress}"), ("Refills", "", "@{refills}")], "1997", w=720) + src("The Hustle", "0.4")),
dict(start="Today the pizza costs about sixteen", tag=B4, sfx=[('t02-paper:0.3', '0.05'), ('ep06-pop:0.25', '@{delivery fee}')],
     el=check([("Large pepperoni", "$15.98", "0.2"), ("A box", "", "@{in a box}"), ("Delivery fee", "~$5", "@{delivery fee}"), ("+ Tip", "", "@{Plus the tip}")], "2025", w=720) + src("The Hustle", "0.4")),
dict(start="The price went up a little", tag=B4, stock=K("s-pizza-box"), alt=(K("s-empty-tables"), "Everything around it"), sfx=[],
     el=plate("THE PRICE WENT UP A LITTLE", "0.1", out="@{Everything around it}") + plate("EVERYTHING AROUND IT WENT AWAY", "@{Everything around it}") + src(ILL, "0.3")),
dict(start="Then they charged you to bring the box", tag=B4, stock=K("s-driver-bell"), sfx=[],
     el=plate("THEN THEY CHARGED YOU TO DELIVER IT", "@{charged you}", size=40) + src(ILL, "0.3")),
dict(start="In 2025, three hundred seventy-five", tag=B4, sfx=[('t02-paper:0.3', '0.05')],
     el=doc("t12", "qsr-250", [("closing 375 U.S. restaurants", "three hundred seventy-five")], source="QSR MAGAZINE",
            fb=big("375", "U.S. PIZZA HUTS CLOSED IN 2025"))),
dict(start="About two hundred fifty more", tag=B4, stock=K("p-ph-closed-elkhart"), sfx=[],
     el=plate("~250 MORE · FIRST HALF OF 2026", "0.2") + src("Closed Pizza Hut, Elkhart · Wikimedia Commons", "0.3")),
dict(start="And this year the owner sold", tag=B4, sfx=[('t02-paper:0.3', '0.05')],
     el=doc("t12", "foxb-sale", [("approximately $1.5 billion", "outside China")], source="FOX BUSINESS · 2026",
            fb=big("~$1.5B", "PIZZA HUT OUTSIDE CHINA · SOLD 2026", size=200))),
dict(start="In today's money, for about what Pepsi", tag=B4, sfx=[('impact:0.3', '@{the whole chain}')],
     el='<Center y={500}><MoneyStacks at={0.05} a={{ label: "PEPSI PAID · 1977", value: "≈$1.6B", h: 1.0, sub: "IN TODAY\'S MONEY" }} b={{ label: "SOLD · 2026", value: "~$1.5B", h: 0.94, sub: "OUTSIDE CHINA", at: @{the whole chain} }} H={440} /></Center>' + src("Fox Business · BLS CPI, our calculation", "0.4")),
dict(start="Fifty years of red roofs", tag=B4, stock=K("p-ph-first"), alt=(K("p-ph-former-dawson"), "Right back where"), archive=True, sfx=[],
     el=plate("FIFTY YEARS OF RED ROOFS", "0.1", out="@{Right back where}") + plate("RIGHT BACK WHERE THEY STARTED", "@{Right back where}") + src("Photos: Wikimedia Commons", "0.3")),
dict(start="Remember those two words", tag=B4, stock=K("s-office-night"), sfx=[],
     el=plate("REMEMBER THE TWO WORDS ON A PHONE CALL?", "0.2", size=38) + src(ILL, "0.3")),

# ======================= #3 WENDY'S (5:40–6:38) =======================
dict(start="Number three February 2024", tag=(3, "???"), hard=True, sfx=[('ep06-whoosh:0.25', '0.05')],
     el=card(3, "", hide=True)),
dict(start="February 2024 A new CEO", tag=(3, "???"), stock=K("s-office"), sfx=[],
     el=plate("FEB 2024 · A CALL WITH INVESTORS", "0.1") + src(ILL, "0.3")),
dict(start="New digital menu boards", tag=(3, "???"), stock=K("s-drive-thru-night"), sfx=[],
     el=plate("NEW DIGITAL MENU BOARDS", "0.1") + src(ILL, "0.3")),
dict(start="And starting in 2025, the chain", tag=(3, "???"), sfx=[('ep06-stamp:0.3', '@{dynamic pricing}')],
     el=words("Test “dynamic pricing” in 2025.", at="0.1", hl=["“dynamic", "pricing”"], size=104)),
dict(start="The chain was Wendy's", tag=B3, stock=K("p-wendys-dublin"), alt=(K("s-burger-grill"), "Square burgers"), sfx=[('ep06-pop:0.25', '0.1')],
     el=plate("#3 · WENDY'S", "0.1", size=48, out="@{Square burgers}") + src("Wendy's flagship, Dublin OH · Wikimedia Commons, CC BY-SA 4.0 · stock", "0.3")),
dict(start="A Frosty with your fries", tag=B3, stock=K("s-fries"), alt=(K("p-dave-thomas"), "Dave in the ads"), sfx=[],
     el=plate("DAVE THOMAS · WENDY'S FOUNDER", "@{Dave in the ads}", y=930, size=36) + src("Dave Thomas, 1998 · Wikimedia Commons, CC BY-SA 2.0", "@{Dave in the ads}")),
dict(start="America heard one thing", tag=B3, sfx=[('t02-paper:0.3', '0.05')],
     el=doc("t16", "fox5-wendys", [("surge pricing", "Surge pricing")], source="FOX 5 ATLANTA · FEB 2024",
            fb=words("Surge pricing. On burgers.", hl=["Surge", "pricing."]))),
dict(start="Wendy's said it would not", tag=B3, sfx=[('ep06-stamp:0.3', '0.3')],
     el='<Center y={500}><PaperQuote at={0.05} text="Wendy\'s will not implement surge pricing." who="WENDY\'S STATEMENT" src="FEBRUARY 28, 2024" /></Center>' + src("Axios · Fox 5 Atlanta", "0.4")),
dict(start="Burger King jumped in", tag=B3, sfx=[('t02-paper:0.3', '0.05')],
     el=doc("t16", "nbc-bk", [("urge to surge", "No urge to surge")], source="NBC NEW YORK · FEB 2024",
            fb=plate("FREE WHOPPERS · “NO URGE TO SURGE”", "@{No urge to surge}", size=44))),
dict(start="Nobody's price had even changed", tag=B3, stock=K("s-elderly-dine"), alt=(K("s-town-main"), "But people remembered"), sfx=[],
     el=plate("NO PRICE HAD CHANGED YET", "0.1", out="@{But people remembered}") + plate("PEOPLE REMEMBERED WHO SAID IT", "@{But people remembered}") + src(ILL, "0.3")),
dict(start="By the end of 2025, sales at Wendy's", tag=B3, sfx=[('t02-paper:0.3', '0.05')],
     el=doc("t17", "aol-wendys", [("11.3%", "eleven percent")], source="AOL · FEB 2026",
            fb=big("−11.3%", "U.S. SALES · Q4 2025", color="C6.loss"))),
dict(start="This year it's been closing", tag=B3, stock=K("p-wendys-athens"), sfx=[],
     el=plate("~300 CLOSING THIS YEAR", "0.2") + WM("CC BY 4.0")),
dict(start="And the chain is being run", tag=B3, sfx=[('t02-paper:0.3', '0.05')],
     el=doc("t17", "tenn-wendys", [], source="10NEWS · FEB 2026", focus=(380, 330, 1450, 620)) + plate("RUN BY AN INTERIM CEO", "@{interim CEO}", y=930, size=40)),
dict(start="Two left", sfx=[('ep06-stamp:0.3', '0.4')],
     el=board(6, stamp="0.4", title="TWO LEFT")),
dict(start="By Christmas Eve", stock=K("s-xmas-downtown"), sfx=[],
     el=plate("ONE OF THEM IS CLOSING BY CHRISTMAS EVE", "0.1", size=40) + src(ILL, "0.3")),

# ======================= #2 KFC (6:38–7:22) =======================
dict(start="Number two KFC", tag=B2, hard=True, sfx=[('ep06-whoosh:0.25', '0.05'), ('ep06-stamp:0.3', '0.6')],
     el=card(2, "KFC", sub="10 CLOSING BY DEC 24")),
dict(start="A bucket on the table", tag=B2, stock=K("p-kfc-bucket"), alt=(K("s-family-dinner"), "Sunday dinner"), sfx=[],
     el=src("KFC bucket sign · Carol M. Highsmith, public domain · stock", "0.3")),
dict(start="Remember those ten restaurants", tag=B2, stock=K("s-calendar"), sfx=[],
     el=plate("THE TEN FROM THE START? THIS IS THEM.", "@{This is them}", size=40) + src(ILL, "0.3")),
dict(start="In November, the company running eighty-four", tag=B2, sfx=[('t02-paper:0.3', '0.05')],
     el=doc("t17", "lx-kfc", [], zoom=0.7, source="L'EXPRESS FRANCHISE · NOV 2026",
            fb=big("84", "KFC RESTAURANTS · ONE FRANCHISEE · CHAPTER 11"))),
dict(start="Ten are closing by Christmas Eve", tag=B2, sfx=[('ep06-stamp:0.3', '@{from Florida}')],
     el='<Center y={500}><StateChips at={0.05} states={["FL", "IL", "MS", "TN", "VA"]} darkAt={@{from Florida}} title="10 KFC CLOSING BY DECEMBER 24" /></Center>' + src("L'Express Franchise · Nov 2026", "0.4")),
dict(start="Its sales fell three years in a row", tag=B2, stock=K("s-chicken"), sfx=[],
     el=plate("SALES DOWN 3 YEARS IN A ROW", "0.1") + src(ILL, "0.3")),
dict(start="Its profit per restaurant", tag=B2, sfx=[('impact:0.3', '@{to four}')],
     el='<Center y={480}><TwoBars at={0.05} a={{ label: "PROFIT PER $1 · BEFORE", value: "~12¢", v: 11.8 }} b={{ label: "NOW", value: "4¢", v: 4, color: C6.loss, at: @{to four} }} h={460} /></Center>' + src("Court filings via L'Express Franchise", "0.4")),
dict(start="And a year ago, it simply stopped", tag=B2, stock=K("p-kfc-tb-fitz"), sfx=[],
     el=plate("STOPPED PAYING KFC AND TACO BELL", "@{stopped paying}", size=40) + WM("CC BY-SA 4.0")),
dict(start="More than fifteen million dollars", tag=B2, stock=K("s-wallst"), dim=0.6, sfx=[('impact:0.3', '0.1')],
     el=big("$15M+", "OWED TO KFC AND TACO BELL", size=230) + src("L'Express Franchise", "0.4")),
dict(start="On January nineteenth", tag=B2, sfx=[('t02-paper:0.3', '0.05'), ('ep06-stamp:0.35', '@{goes to auction}')],
     el='<Center y={520}><LotCard at={0.05} lot="LOT · JAN 19, 2027" place="TASTY CHICK\'N · KFC FRANCHISEE" items={[{ text: "84 RESTAURANTS", at: 0.3 }, { text: "SOUTH & MIDWEST", at: 0.6 }]} stampAt={@{goes to auction}} stamp="TO AUCTION" head="BANKRUPTCY AUCTION" sc={1.1} /></Center>' + src("L'Express Franchise · court filings", "0.4")),
dict(start="The Colonel's chicken, sold off", tag=B2, stock=K("s-chicken-box"), alt=(K("s-chicken2"), "Like leftovers"), sfx=[],
     el=plate("SOLD OFF IN JANUARY", "0.1", out="@{Like leftovers}") + plate("LIKE LEFTOVERS", "@{Like leftovers}", size=50) + src(ILL, "0.3")),

# ======================= #1 DENNY'S (7:22–8:37) =======================
dict(start="Number one Denny's", tag=B1, hard=True, sfx=[('ep06-whoosh:0.25', '0.05'), ('ep06-stamp:0.3', '0.6')],
     el=card(1, "Denny's", sub="SOLD · JANUARY 2026")),
dict(start="America's diner", tag=B1, stock=K("p-dennys-dallas"), sfx=[],
     el=plate("AMERICA'S DINER", "0.1") + src("Denny's, Dallas · Wikimedia Commons, public domain", "0.3")),
dict(start="Open all night", tag=B1, stock=K("s-retro-diner"), alt=(K("s-pancakes-syrup"), "The Grand Slam"), sfx=[],
     el=plate("OPEN ALL NIGHT", "0.1", out="@{The Grand Slam}") + plate("THE GRAND SLAM · SINCE 1977", "@{The Grand Slam}") + src(ILL, "0.3")),
dict(start="The place you went after the late shift", tag=B1, stock=K("s-elderly-booth"), alt=(K("s-breakfast-people"), "after the game"), sfx=[],
     el=plate("AFTER THE LATE SHIFT · AFTER THE GAME · AFTER CHURCH", "@{after church}", size=34) + src(ILL, "0.3")),
dict(start="In 2024, one man posted his Denny's menu", tag=B1, sfx=[('t02-paper:0.3', '0.05')],
     el=doc("t17", "ktvu-dennys", [], source="KTVU FOX 2 · AUG 2024", focus=(380, 380, 2100, 560),
            fb=big("$17.99", "LUMBERJACK SLAM · 2024", size=220))),
dict(start="Breakfast for three, two coffees", tag=B1, sfx=[('t02-paper:0.3', '0.05'), ('impact:0.35', '@{the tip}')],
     el=check([("Breakfast for 3", "", "0.1"), ("Coffee × 2", "", "@{two coffees}"), ("Tip", "", "@{the tip}")], "2024", total=("TOTAL", "$78", "@{the tip}"), x=720, w=780) +
     '<Center x={1480} y={520}><Label6 at={@{the tip}} size={52} color={C6.accent}>AT DENNY\'S</Label6></Center>' + src("Reddit post via KTVU · recreated", "0.4")),
dict(start="Over 2024 and 2025, Denny's closed", tag=B1, sfx=[('t02-paper:0.3', '0.05')],
     el=doc("t17", "nrn-dennys", [], source="NATION'S RESTAURANT NEWS · SEPT 2026", focus=(300, 500, 2100, 500)) + plate("~150 CLOSED IN 2024–2025", "@{a hundred fifty}", y=930, size=44)),
dict(start="In January, the whole company was sold", tag=B1, stock=K("s-signing"), alt=(K("s-wallst"), "Six hundred twenty"), sfx=[('ep06-stamp:0.3', '@{Six hundred twenty}')],
     el=plate("SOLD TO PRIVATE INVESTORS", "@{private investors}", out="@{Six hundred twenty}") + plate("$620 MILLION · DEBT INCLUDED", "@{Six hundred twenty}", size=46) + src("Fast Company · illustrative", "0.3")),
dict(start="And this November, a company running about thirty", tag=B1, sfx=[('ep06-stamp:0.3', '@{filed for bankruptcy}')],
     el='<Center y={500}><StateChips at={0.1} states={["TX", "FL"]} darkAt={@{filed for bankruptcy}} title="ONE FRANCHISEE · ~30 DENNY\'S" sub="CHAPTER 11 · NOVEMBER 2026" subAt={@{filed for bankruptcy}} /></Center>' + src("Fast Company · Nov 2026", "0.4")),
dict(start="In a lawsuit, its lender called", tag=B1, sfx=[('t02-paper:0.3', '0.05')],
     el=doc("t17", "fc-dennys", [("poor and getting worse", "poor and getting worse")], source="FAST COMPANY · LENDER'S LAWSUIT",
            fb='<Center y={500}><PaperQuote at={0.05} text="Poor and getting worse." who="THE LENDER, IN ITS LAWSUIT" src="FAST COMPANY · NOV 2026" /></Center>')),
dict(start="At least eight of those restaurants", tag=B1, stock=K("p-dennys-sherman"), dim=0.4, sfx=[],
     el=plate("AT LEAST 8 ALREADY DARK", "0.2", size=46) + WM("CC0")),
dict(start="Denny's says there are still", tag=B1, sfx=[('t02-paper:0.3', '0.05')],
     el=doc("t17", "fc-dennys", [("viable restaurants", "viable restaurants")], source="FAST COMPANY · DENNY'S STATEMENT",
            fb='<Center y={500}><PaperQuote at={0.05} text="There are viable restaurants in this group." who="DENNY\'S" src="FAST COMPANY · NOV 2026" /></Center>')),
dict(start="Viable That's the word now", tag=B1, sfx=[('click:0.3', '0.1')],
     el=words("“Viable.” That's the word now.", hl=["“Viable.”"], size=120)),
dict(start="So remember Applebee's", tag=B1, stock=K("p-ab-night"), alt=(K("s-elderly-bill"), "Denny's raised its price"), sfx=[],
     el=plate("APPLEBEE'S HELD ITS PRICE. PEOPLE LEFT.", "@{It held its price}", size=40, out="@{Denny's raised}") + plate("DENNY'S RAISED ITS PRICE", "@{Denny's raised}") + src("Applebee's · Wikimedia Commons, CC BY-SA 3.0 · stock", "0.3")),
dict(start="And at some of its restaurants", tag=B1, stock=K("p-dennys-2009"), dim=0.4, sfx=[],
     el=plate("AND THINGS GOT WORSE", "@{things got worse}") + src(ILL, "0.3")),
dict(start="That's the answer", tag=B1, sfx=[('click:0.3', '@{It\'s what you get}')],
     el='<Center y={470}><In at={0.05} out={@{It\'s what you get}} from="fade"><Words text="Never just the number on the menu." at={0.05} size={96} maxW={1500} hl={["number"]} /></In></Center>' +
        words("It's what you get for it.", at="@{It's what you get}", hl=["get"], size=110, y=470)),

# ======================= ФИНАЛ (8:37–8:57) =======================
dict(start="Eight chains", sfx=[('ep06-stamp:0.3', '0.5')],
     el=board(8, stamp="0.5", title="EIGHT CHAINS · ONE BET")),
dict(start="You noticed", stock=K("s-closed-sign"), sfx=[],
     el=plate("YOU NOTICED", "0.1", out="@{And you stopped}") + plate("AND YOU STOPPED", "@{And you stopped}") + src(ILL, "0.3")),
dict(start="Which one did you quit", stock=K("s-diner-booth"), alt=(K("s-coffee-pour"), "what did you order"), sfx=[],
     el=plate("WHICH ONE DID YOU QUIT? WHAT DID YOU ORDER LAST?", "0.2", size=36, y=900) + src(ILL, "0.3")),
dict(start="They're counting on you not noticing", stock=K("s-diner-booth2"), alt=(K("s-elderly-couple"), "Hit subscribe"), end_pad=3.0, sfx=[('ep06-pop:0.25', '@{Hit subscribe}')],
     el='<Subscribe6 at={@{Hit subscribe}} />' + plate("ON A TV? SELECT “SUBSCRIBE” WITH YOUR REMOTE", "@{Watching on a TV}", y=880, size=38) + src(ILL, "0.3")),
]

EP["music_at"] = [
    ("This December, ten fried chicken", "audio/t04/music-c0-open.mp3", 0.075),
    ("Number seven Jack in the Box", "audio/t07/music-c1-sign.mp3", 0.075),
    ("Number five December 2025", "audio/t08/night-falls.mp3", 0.075),
    ("Number four Pizza Hut", "audio/t12/music-c2-redroof.mp3", 0.08),
    ("Number three February 2024", "audio/t08/shady-guise.mp3", 0.075),
    ("Number two KFC", "audio/t03/music-c4-who.mp3", 0.075),
    ("Number one Denny's", "audio/t06/music-c5-how.mp3", 0.075),
    ("Eight chains", "audio/t12/music-c6-back.mp3", 0.08),
]

# урок T09/T10: графическим сценам — медленный свет фона (Drift), иначе неподвижность >3 с
for _sc in S:
    if not _sc.get("stock") and "live" not in _sc and "<Evidence" not in _sc.get("el", "") and not _sc.get("el", "").startswith("<Drift>"):
        _sc["el"] = "<Drift>" + _sc["el"] + "</Drift>"
