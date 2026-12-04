# T13 «Subway Got Greedy. Now It's Empty.» — тринадцатый ролик They Saw You Coming (план сцен 04.12.2026).
# Окраска: детектив с сухой сатирой — «закусочные пустеют, а прибыль хозяина растёт в 45 раз; кто платит?».
# Серия «жадная сеть» (образец — Mr. Company): живые кадры сети 60–70 %, сток только связка.
# Визуальная идея (своя): КАРТОЧКА ЛОЯЛЬНОСТИ со штампами (src/brand/t13.tsx: StampCard). Хук: 3 штампа + FREE → VOID.
#   PART 2: та же карточка-2008 с «$5» в каждом кружке. PART 5: карточка возвращается и гасится VOID по-настоящему.
#   PART 6: её место занимает телефон с кодом. Сквозной образ — ценник футлонга (PriceFlip13: $5 → $14).
#   Отличие от T12 (бланк официантки), T10 (зал сверху), T06 (растущий чек).
# Начало: холодный вход — реклама 2008 «Five dollar footlongs» (без её звука) → $3.8B (NBC) → ценник $14 (CBS) →
#   KOIN «23 SUBWAY STORES SHUT DOWN» → парадокс прибыли (RB) к ~0:30 → вопрос → обещание Sub Club к ~0:45.
# Нарастание: 2008 тепло (реклама) → цена ползёт, владельцы в минусе → пустые закусочные → продажа, долг, откаты →
#   Sub Club: дали и забрали → как не попасться.
# Под ТВ и зрителя 55+: одна цифра на кадр, цифра держится ≥ 3 с, суммы крупно.
# Живые кадры: реклама Subway 2008/2010/2026, KOIN 6, CBS Philadelphia, ABC, CBS Evening News, News24 (AU), CBS19,
#   ролики заброшенных Subway (Andy's Retail Exploration, WallieB26), POV сэндвич-мастера — без их звука, короткие.
#   После загрузки — проверить Content ID.
# Формулировки фактчекера (claude/t13-research.md) не менять: «reportedly about $9.6B»; «Subway itself admitted»;
#   «Subway never said the petition was the reason».
import json, os
from evid import ev

EP = dict(
    comp="T13Subway",
    words="src/videos/t13-subway-words.json",
    text="cloud/voice/t13-text",
    parts=6,
    broll="cloud/broll/t13.json",
    audio="audio/t13-voiceover.mp3",
    voice_vol=0.9,
    brand=["t03", "t07", "t12", "t13"],
    music=[],
    lens={},
)
_R = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
_clips = json.load(open(f"{_R}/cloud/broll/t13.json"))["clips"]
_names = [c["name"].split("-", 1)[1] for c in _clips]
K = lambda name: _names.index(name) + 1
_l = os.path.join(os.path.dirname(__file__), "t13-lens.json")
if os.path.exists(_l): EP["lens"] = {int(k): v for k, v in json.load(open(_l)).items()}

C2, C3, C4, C5, C6x = (2, "Five Bucks"), (3, "Rightsizing"), (4, "Follow the Money"), (5, "The Free Sandwich"), (6, "Don't Pay the Board")
_EVD = f"{_R}/public/evidence/t13"


def has(name, phrase=None):
    p = f"{_EVD}/{name}.json"
    if not os.path.exists(p): return False
    return phrase is None or phrase in json.load(open(p)).get("finds", {})


def doc(name, marks=(), source=None, fb="", **kw):
    """улика, если скачалась и фразы найдены; иначе запасной el (fb)"""
    if not has(name) or any(not has(name, d) for d, _ in marks): return fb
    kw.setdefault("zoom", 0.9)
    top = name.rsplit("-", 1)[0] + "-top"
    if not name.endswith("-top") and "inset" not in kw and has(top): kw["inset"] = top
    return ev("t13", name, marks=list(marks), source=source, **kw)


def plate(text, at, y=880, x=960, size=40, color="C6.ink", out=None):
    o = f" out={{{out}}}" if out else ""
    return f'<Center x={{{x}}} y={{{y}}}><In at={{{at}}}{o} from="fade"><Plate6 at={{{at}}}><Label6 at={{{at}}} size={{{size}}} color={{{color}}}>{text}</Label6></Plate6></In></Center>'


def src(text, at="0.3"):
    return f"<Source6 at={{{at}}}>{text}</Source6>"


def quote(text, who, at="0.3", size=72, hl=None, y=430):
    h = json.dumps(hl or [])
    return f'<Center y={{{y}}}><Words text={json.dumps(text, ensure_ascii=False)} at={{{at}}} size={{{size}}} maxW={{1500}} hl={{{h}}} /></Center>' + \
        f'<Center y={{{y + 260}}}><Label6 at={{{at}}} size={{30}} color={{C6.mint}}>{who}</Label6></Center>'


def big(value, label, at="0.1", color="C6.accent", size=230, y=440):
    return f'<Center y={{{y}}}><BigNum at={{{at}}} size={{{size}}} color={{{color}}} label="{label}">{value}</BigNum></Center>'


def card(stamps=(), free=None, void=None, y=520, w=1100, sub=None, mark=None, year=None, title=None):
    s = ", ".join(str(x) for x in stamps)
    a = f" freeAt={{{free}}}" if free else ""
    a += f" voidAt={{{void}}}" if void else ""
    a += f' sub="{sub}"' if sub else ""
    a += f' mark="{mark}"' if mark else ""
    a += f' year="{year}"' if year else ""
    a += f' title="{title}"' if title else ""
    return f'<Center y={{{y}}}><StampCard at={{0.05}} w={{{w}}} stamps={{[{s}]}}{a} /></Center>'


BAND = '<div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 270, background: "linear-gradient(180deg, rgba(4,30,38,0) 0%, rgba(4,30,38,.96) 28%, #04202a 100%)" }} />'
ILL = "ILLUSTRATIVE FOOTAGE"
PH = lambda who: src(f"Photo: {who}", "0.3")
AD08 = "Footage: Subway TV ad · 2008"

S = [
# ======================= PART 1 · ХОЛОДНЫЙ ВХОД =======================
dict(start="Five dollar footlong", stock=K("live-ad-title"), clean=True, alt=(K("live-ad-hand"), "You can hear the jingle"), sfx=[],
     el=src(AD08, "0.3")),
dict(start="By the summer of 2009", stock=K("live-ad-grid"), clean=True, sfx=[('t02-paper:0.3', '@{three point eight billion}')],
     el=doc("nbc-38", [("$3.8 billion", "three point eight billion")], source="NBC NEWS · 2009", inset=None, zoom=0.75,
            fb=big("$3.8B", "ONE DEAL · ONE YEAR · 2008–09", at="@{three point eight billion}", color="C6.money"))),
dict(start="Bigger than all of Domino's", dim=0.0, sfx=[('impact:0.3', '0.1')],
     el=big("$3.8B", "THE $5 FOOTLONG ALONE · BIGGER THAN ALL OF DOMINO'S", color="C6.money") + src("NBC News / NPD Group · The Hustle", "0.4")),
dict(start="By 2024, Subway itself admitted", stock=K("live-koin-sign"), alt=(K("wm-footlongs"), "up to fourteen dollars"), sfx=[('ep06-kaching:0.3', '@{fourteen dollars}')],
     el='<Center x={1420} y={500}><PriceFlip13 at={@{up to fourteen dollars}} w={520} steps={[{ price: "$5", year: "2008", at: @{up to fourteen dollars} }, { price: "$14", year: "2024 · SOME CITIES", at: @{fourteen dollars}, hot: true }]} /></Center>' +
        src("Footage: KOIN 6 · CBS News, Aug 2024 (Subway statement)", "0.3")),
dict(start="And the stores are disappearing", stock=K("live-koin-banner"), clean=True, sfx=[],
     el=src("Footage: KOIN 6 News", "0.3")),
dict(start="Last year Subway lost", stock=K("wm-closed-miami22"), alt=(K("live-aband-1"), "Ten years in a row"), sfx=[('ep06-stamp:0.3', '@{seven hundred twenty-nine}')],
     el=plate("−729 U.S. LOCATIONS · 2025", "@{seven hundred twenty-nine}", y=880, size=52, color="C6.loss", out="@{Ten years in a row}") +
        plate("10 YEARS IN A ROW", "@{Ten years in a row}", y=880, size=50, color="C6.accent") + PH("Phillip Pessar · CC BY 2.0 (a closed Subway, Miami)")),
dict(start="But one thing doesn't add up", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("rb-profit-top", [("corporate profit has taken off", "But one thing doesn't add up")], source="RESTAURANT BUSINESS · MAY 2026", inset=None, zoom=0.7,
            fb=plate("SUBWAY'S CORPORATE PROFIT", "0.1", y=880, size=44))),
dict(start="Subway's profit went from", dim=0.0, sfx=[('ep06-counter:0.3', '@{about fifteen million}'), ('impact:0.35', '@{six hundred eighty-nine million}')],
     el='<Center y={420}><TagPair at={@{about fifteen million}} a={{ price: "$15M", year: "2023", sub: "PROFIT" }} b={{ price: "$689M", year: "2025", sub: "PROFIT", at: @{six hundred eighty-nine million} }} note="45× MORE" noteAt={@{Forty-five times more}} /></Center>' +
        src("Subway franchise disclosure document via Restaurant Business", "0.4")),
dict(start="Fewer stores", stock=K("live-aband-2"), alt=(K("office-night"), "Way more money"), sfx=[('ep06-pop:0.25', '@{Way more money}')],
     el=plate("FEWER STORES · FEWER CUSTOMERS", "0.15", y=880, size=42, out="@{Way more money}") +
        plate("WAY MORE MONEY", "@{Way more money}", y=880, size=52, color="C6.money", out="@{So who's paying}") +
        plate("SO WHO'S PAYING FOR IT?", "@{So who's paying}", y=880, size=50, color="C6.accent") + src("Footage: Andy's Retail Exploration (YouTube)", "0.3")),
dict(start="And the most brazen move", dim=0.0, sfx=[('ep06-pop:0.2', '@{A free sandwich}'), ('ep06-stamp:0.4', '@{then took away}')],
     el=card(stamps=["@{A free sandwich}", "@{A free sandwich}+0.25", "@{A free sandwich}+0.5"], free="@{handed back}", void="@{then took away}", y=500, w=1000)),
dict(start="We'll get there", stock=K("live-subclub-free"), clean=True, sfx=[],
     el=src("Footage: Subway ad · 2026", "0.2")),

# ======================= PART 2 · ПЯТЬ БАКСОВ =======================
dict(start="March 2008", tag=C2, hard=True, stock=K("stock-market"), alt=(K("counting-pennies"), "People are counting"), sfx=[('ep06-whoosh:0.2', '0.05')],
     el=plate("MARCH 2008 · A RECESSION", "0.2", y=880, size=46) + src(ILL, "0.3")),
dict(start="Years earlier, in a Subway inside a Miami hospital", stock=K("wm-interior-miami"), alt=(K("wm-pessar-2014"), "had tried something simple"), sfx=[],
     el=plate("MIAMI · A SUBWAY INSIDE A HOSPITAL", "0.2", y=880, size=40, out="@{Stuart Frankel}") +
        plate("STUART FRANKEL · FRANCHISE OWNER", "@{Stuart Frankel}", y=880, size=40, color="C6.accent") + PH("Phillip Pessar · CC BY 2.0 (a Subway in Miami)")),
dict(start="Any footlong, five dollars", sfx=[('t02-paper:0.3', '0.05'), ('ep06-pop:0.25', '@{His sales jumped}')],
     el=doc("hustle-top", [("Jackson Memorial", "Any footlong, five dollars")], source="THE HUSTLE · HOW THE $5 FOOTLONG STARTED", inset=None, zoom=0.8,
            fb=big("$5", "ANY FOOTLONG", color="C6.accent"))),
dict(start="Other owners copied him", stock=K("live-ad-hands-ft"), clean=True, alt=(K("live-koin-sign"), "Corporate thought"), sfx=[('ep06-pop:0.2', '@{then gave it a test}')],
     el=plate("CORPORATE: «A TERRIBLE IDEA»", "@{Corporate thought}", y=880, size=40, out="@{then gave it a test}") +
        plate("…THEN A TEST", "@{then gave it a test}", y=880, size=44, color="C6.accent") + src(AD08 + " · KOIN 6", "0.3")),
dict(start="Now it goes national", stock=K("live-ad-hand"), clean=True, sfx=[],
     el=src(AD08, "0.3")),
dict(start="And it explodes", stock=K("live-ad-2010-host"), clean=True, alt=(K("live-ad-2010-any"), "For a while"), sfx=[('ep06-pop:0.2', '@{Traffic up}'), ('ep06-pop:0.2', '@{Sales up}')],
     el=src("Footage: Subway TV ads · 2008–2010", "0.3") + plate("TRAFFIC ↑ · SALES ↑", "@{Traffic up}", y=150, size=40, color="C6.money")),
dict(start="Remember how that felt", dim=0.0, sfx=[('ding:0.25', '@{two meals}')],
     el=card(stamps=["0.3", "0.55", "0.8"], free="@{two meals}", mark="$5", year="2008", title="FIVE BUCKS", sub="ONE FOOTLONG · HALF FOR LUNCH, HALF FOR LATER", y=460, w=1000) +
        plate("THE PROMISE: $5, TWO MEALS", "@{That's the promise}", y=900, size=40, color="C6.accent")),
dict(start="But prices for everything kept going up", stock=K("live-news24-bread"), clean=True, alt=(K("live-news24-oven"), "Rent. Wages."), sfx=[('ep06-pop:0.2', '@{Meat}'), ('ep06-pop:0.2', '@{Cheese}'), ('ep06-pop:0.2', '@{Rent}'), ('ep06-pop:0.2', '@{Wages}')],
     el=plate("MEAT ↑", "@{Meat}", y=880, x=480, size=40, color="C6.loss") + plate("CHEESE ↑", "@{Cheese}", y=880, x=800, size=40, color="C6.loss") +
        plate("RENT ↑", "@{Rent}", y=880, x=1120, size=40, color="C6.loss") + plate("WAGES ↑", "@{Wages}", y=880, x=1440, size=40, color="C6.loss") + src("Footage: News24", "0.3")),
dict(start="And the sandwich stayed five bucks", stock=K("live-cbsphl-make"), clean=True, alt=(K("live-cbsphl-bag"), "Some of them closed"), sfx=[],
     el=src("Footage: CBS Philadelphia · 2017", "0.3")),
dict(start="In 2017, with traffic slipping", stock=K("live-ad-2010-any"), clean=True, alt=(K("live-koin-worker"), "Owners were furious"), sfx=[('ep06-stamp:0.3', '@{Owners were furious}')],
     el=plate("2017 · THE $5 DEAL IS BACK", "0.2", y=880, size=40, out="@{Owners were furious}") + plate("OWNERS: FURIOUS", "@{Owners were furious}", y=880, size=46, color="C6.loss") + src("Footage: Subway TV ad · KOIN 6", "0.3")),
dict(start="A year later, corporate stopped", stock=K("live-koin-counter"), sfx=[],
     el=plate("2018 · NO LONGER REQUIRED", "0.2", y=880, size=42) + src("Footage: KOIN 6 News", "0.3")),
dict(start="And when corporate pushed a ten-dollars-for-two-footlongs deal", sfx=[('t02-paper:0.3', '0.05'), ('ep06-stamp:0.3', '@{Federal Trade Commission}')],
     el=doc("hustle-ftc", [("complaint with the FTC", "Federal Trade Commission")], source="THE HUSTLE · 2020", inset=None,
            fb=plate("2020 · $10 FOR TWO → COMPLAINTS TO THE FTC", "0.2", y=880, size=40, color="C6.accent"))),
dict(start="There was another problem", tag=C2, stock=K("wm-cross-city"), alt=(K("wm-dollargeneral"), "Strip malls"), sfx=[],
     el=plate("BY THEN, SUBWAY WAS EVERYWHERE", "@{Subway was everywhere}", y=880, size=42) + PH("The Bushranger · John Phelan · CC BY-SA / CC BY (Florida, Georgia)")),
dict(start="Highway exits", stock=K("wm-hwy101"), alt=(K("wm-pizzahut-subway"), "Sometimes two"), sfx=[],
     el=plate("SOMETIMES TWO ON THE SAME STREET", "@{Sometimes two}", y=880, size=40) + PH("Rick Obst · The Bushranger · CC BY / CC BY-SA")),
dict(start="It still has more restaurants in America than McDonald's", dim=0.0, sfx=[('impact:0.3', '@{than McDonald\'s}')],
     el='<Center y={430}><TwoBars at={0.1} h={330} a={{ label: "SUBWAY · U.S.", value: "18,773", v: 18773, color: C6.money }} b={{ label: "McDONALD\'S · U.S.", value: "~14,000", v: 14000, color: C6.blue, at: @{than McDonald\'s} }} /></Center>' +
        src("Subway FDD 2026 · Restaurant Dive; McDonald's", "0.4")),
dict(start="Every new store paid corporate", stock=K("wm-stripmall-nc"), alt=(K("wm-freehome"), "But every new store also split"), sfx=[('ep06-coin:0.25', '@{a fee and a royalty}')],
     el=plate("EVERY NEW STORE = A FEE + A ROYALTY", "@{a fee and a royalty}", y=880, size=40, color="C6.money", out="@{But every new store also split}") +
        plate("…AND THE SAME CUSTOMERS, SPLIT", "@{But every new store also split}", y=880, size=40, color="C6.loss") + PH("Harrison Keely · John Phelan · CC BY 4.0")),
dict(start="So the price climbed", dim=0.0, sfx=[('ep06-kaching:0.2', '0.2'), ('ep06-kaching:0.2', '@{And kept climbing}'), ('ep06-kaching:0.3', '@{ten to fourteen dollars}')],
     el='<Center y={500}><PriceFlip13 at={0.05} w={620} steps={[{ price: "$5", year: "2008", at: 0.05 }, { price: "$6", year: "2016", at: 0.6 }, { price: "$8", year: "", at: @{And kept climbing} }, { price: "$10", year: "", at: @{And kept climbing}+0.6 }, { price: "$10–14", year: "2024 · BY CITY", at: @{ten to fourteen dollars}, hot: true }]} /></Center>' +
        src("NBC Connecticut · Aug 2024", "0.4")),
dict(start="Same sandwich", stock=K("live-pov-1"), alt=(K("live-pov-2"), "Same guy behind the glass"), sfx=[],
     el=plate("SAME SANDWICH · SAME BREAD", "0.1", y=880, size=40, out="@{Same guy behind the glass}") + plate("“TOASTED?”", "@{asking}", y=880, size=52, color="C6.accent") + src("Footage: Milad POV (YouTube)", "0.3")),
dict(start="Maybe you were one of those regulars", stock=K("live-koin-front"), alt=(K("man-choosing"), "Half for lunch"), sfx=[],
     el=src("Footage: KOIN 6 · " + ILL, "0.3")),
dict(start="Then one day the total on the screen", stock=K("card-payment"), alt=(K("terminal-receipt"), "didn't look like lunch"), sfx=[('ep06-kaching:0.25', "@{didn't look like lunch}")],
     el=plate("$14.29", "@{didn't look like lunch}", y=880, size=64, color="C6.loss") + src(ILL, "0.3")),
dict(start="And you did what anyone would do", stock=K("live-aband-1"), alt=(K("live-cbs19-empty"), "Or nowhere"), sfx=[],
     el=plate("SOMEWHERE ELSE", "@{You started going somewhere else}", y=880, size=44, out="@{Or nowhere}") + plate("…OR NOWHERE", "@{Or nowhere}", y=880, size=48, color="C6.accent") + src("Footage: Andy's Retail Exploration (YouTube)", "0.3")),

# ======================= PART 3 · «RIGHTSIZING» =======================
dict(start="Since 2016, Subway has lost", tag=C3, hard=True, dim=0.0, sfx=[('ep06-whoosh:0.2', '0.05'), ('ep06-stamp:0.3', '@{eight thousand three hundred}')],
     el='<Center y={470}><StoreGrid at={0.1} from={54} to={38} goneAt={@{eight thousand three hundred}} cols={14} cell={62} aLabel="2015 · ~27,000" bLabel="NOW · 18,773" note="EACH SQUARE = ~500 U.S. RESTAURANTS" /></Center>' +
        src("Entrepreneur · QSR · Subway FDD", "0.4")),
dict(start="Ten straight years of shrinking", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("entre", [("has closed 8,345", "Ten straight years")], source="ENTREPRENEUR · MAY 2026",
            fb=plate("10 STRAIGHT YEARS OF SHRINKING", "0.2", y=880, size=44))),
dict(start="At the start of 2021", stock=K("live-aband-3"), alt=(K("wm-closed-miami23"), "Six hundred thirty-one"), sfx=[('ep06-counter:0.3', '@{under nineteen thousand}')],
     el=plate("2021: ~22,000", "0.1", y=880, x=600, size=44, out="@{Six hundred thirty-one}") + plate("NOW: UNDER 19,000", "@{under nineteen thousand}", y=880, x=1320, size=44, color="C6.loss", out="@{Six hundred thirty-one}") +
        plate("−631 IN 2024", "@{Six hundred thirty-one}", y=880, size=48, color="C6.loss") + src("Footage: Andy's Retail Exploration · Photo: Phillip Pessar", "0.3")),
dict(start="Seven hundred twenty-nine in 2025", stock=K("live-koin-banner"), clean=True, sfx=[('t02-paper:0.3', '0.05')],
     el=doc("rb-closures", [("another 729 restaurants", "Seven hundred twenty-nine")], source="RESTAURANT BUSINESS · MAY 2026",
            fb=plate("−729 IN 2025", "0.1", y=150, size=52, color="C6.loss") + src("Footage: KOIN 6 · Subway FDD", "0.3"))),
dict(start="And at the end of last year", stock=K("live-aband-1b"), alt=(K("live-aband-lease"), "temporarily closed"), sfx=[],
     el=plate("~800 MORE · «TEMPORARILY CLOSED»", "@{temporarily closed}", y=880, size=42, color="C6.accent") + src("Footage: Andy's Retail Exploration (YouTube)", "0.3")),
dict(start="Subway calls this", sfx=[('t02-paper:0.3', '0.05'), ('ep06-pop:0.25', '@{rightsizing}')],
     el=doc("entre", [("rightsizing", "rightsizing")], source="ENTREPRENEUR · SUBWAY MANAGEMENT", inset=None, zoom=1.1,
            fb=quote("“rightsizing”", "SUBWAY MANAGEMENT", at="@{rightsizing}", size=110))),
dict(start="Which is a fancy word", stock=K("live-aband-2b"), sfx=[('ding:0.3', '@{the customers stopped coming}')],
     el='<CorpSub at={0.1} corp="RIGHTSIZING" human="the customers stopped coming" />' + src("Footage: WallieB26 (YouTube)", "0.3")),
dict(start="Subway will tell you it opened", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("fox5-499", [("opened 499 locations", "four hundred ninety-nine")], source="FOX 5 DC · MAY 2026",
            fb=big("499", "NEW STORES IN 2025?", at="@{four hundred ninety-nine}"))),
dict(start="Sounds like growth", stock=K("wm-foggybottom"), sfx=[],
     el=plate("SOUNDS LIKE GROWTH", "0.1", y=880, size=44) + PH("Ser Amantio di Nicolao · CC BY-SA 4.0")),
dict(start="Except more than half", stock=K("door-sign-turn"), alt=(K("live-koin-sign"), "Same store"), sfx=[('ep06-stamp:0.35', '@{New press release}')],
     el=plate("MORE THAN HALF: STORES THAT HAD ALREADY CLOSED", "0.1", y=880, size=36, out="@{Same store}") +
        plate("SAME STORE · SAME SIGN", "@{Same store}", y=880, size=44, out="@{New press release}") +
        plate("NEW PRESS RELEASE", "@{New press release}", y=880, size=50, color="C6.accent") + src("Fox Business (Subway FDD) · Footage: KOIN 6", "0.3")),
dict(start="The average Subway now brings in", stock=K("live-koin-worker"), alt=(K("live-cbs19-empty"), "Before rent"), sfx=[('ep06-coin:0.3', '@{half a million dollars}')],
     el=plate("AVERAGE STORE: ~$500,000 A YEAR", "@{half a million dollars}", y=880, size=44, color="C6.money", out="@{Before rent}") +
        plate("BEFORE RENT · WAGES · BREAD", "@{Before rent}", y=880, size=42) + src("Circana 2026 via Fox Business", "0.3")),
dict(start="And off the top of that", sfx=[('t02-paper:0.3', '0.05'), ('ep06-coin:0.25', '@{Eight to ten percent}')],
     el=doc("rb-royalty", [("either 8% or 10%", "Eight to ten percent")], source="RESTAURANT BUSINESS · MAY 2026",
            fb=big("8–10%", "ROYALTY · OFF THE TOP OF EVERY SALE", at="0.1"))),
dict(start="Every sandwich. Every cookie", stock=K("live-news24-artist"), sfx=[('ep06-coin:0.2', '0.1'), ('ep06-coin:0.2', '@{Every cookie}')],
     el=plate("EVERY SANDWICH · EVERY COOKIE → CORPORATE", "0.1", y=880, size=38, color="C6.accent") + src("Footage: News24", "0.3")),
dict(start="Quick thing", stock=K("live-aband-3b"), alt=(K("wm-street-sign-pa"), "If you're tired"), sfx=[('ding:0.3', '@{hit subscribe}')],
     el='<Subscribe6 at={@{hit subscribe}} />' + plate("A NEW GREEDY CHAIN EVERY WEEK", "@{Every week}", y=880, size=40, color="C6.accent") + src("Footage: Andy's Retail Exploration (YouTube)", "0.3")),

# ======================= PART 4 · ПО СЛЕДУ ДЕНЕГ =======================
dict(start="So in 2024, the family that had owned Subway", tag=C4, hard=True, stock=K("live-cbs-signs"), clean=True, alt=(K("wm-valdosta"), "sold it"), sfx=[('ep06-whoosh:0.2', '0.05')],
     el=src("Footage: CBS Evening News", "0.3") + plate("1965 → 2024 · THE FAMILY SELLS", "0.4", y=150, size=36, color="C6.accent")),
dict(start="The buyer was a private equity firm", stock=K("live-news24-banner"), clean=True, alt=(K("live-cbs-signs2"), "The price"), sfx=[('ep06-counter:0.3', '@{nine point six billion}')],
     el=src("Footage: News24 · CBS Evening News", "0.3") + plate("ROARK CAPITAL · ~$9.6 BILLION (REPORTED)", "@{nine point six billion}", y=150, size=36, color="C6.accent")),
dict(start="Roark already backs", dim=0.0, sfx=[('ep06-pop:0.2', "@{Arby's}"), ('ep06-pop:0.2', '@{Buffalo Wild Wings}'), ('ep06-pop:0.2', "@{Dunkin'}"), ('ep06-pop:0.2', "@{Jimmy John's}"), ('ep06-pop:0.2', '@{Sonic}')],
     el=plate("ROARK CAPITAL ALREADY BACKS", "0.05", y=250, size=36, color="C6.mint") +
        plate("ARBY'S", "@{Arby's}", y=420, x=560, size=52) + plate("BUFFALO WILD WINGS", "@{Buffalo Wild Wings}", y=420, x=1300, size=52) +
        plate("DUNKIN'", "@{Dunkin'}", y=600, x=480, size=52) + plate("JIMMY JOHN'S", "@{Jimmy John's}", y=600, x=960, size=52) + plate("SONIC", "@{Sonic}", y=600, x=1440, size=52) +
        plate("NOT THEIR FIRST SANDWICH", "@{not their first sandwich}", y=820, size=46, color="C6.accent") + src("Nation's Restaurant News", "0.4")),
dict(start="Now look at how Roark paid for it", stock=K("documents"), alt=(K("stacking-bills"), "And the loans were backed"), sfx=[],
     el=plate("PART OF THE PRICE: BORROWED", "@{borrowed money}", y=880, size=42, out="@{And the loans were backed}") +
        src(ILL, "0.3")),
dict(start="Basically, the royalty checks", stock=K("live-news24-artist"), sfx=[('ep06-stamp:0.3', '@{the royalty checks}')],
     el=plate("SECURED BY: FUTURE ROYALTIES", "@{the royalty checks}", y=880, size=46, color="C6.accent") + src("Footage: News24", "0.3")),
dict(start="Keep that in mind", stock=K("live-koin-counter"), sfx=[],
     el=plate("KEEP THAT IN MIND", "0.2", y=880, size=40) + src("Footage: KOIN 6", "0.3")),
dict(start="They're paying off the purchase", stock=K("live-news24-oven"), alt=(K("live-pov-3"), "the right to sell sandwiches"), sfx=[],
     el=plate("THE STORES PAY OFF THE PURCHASE", "0.1", y=880, size=42, color="C6.accent") + src("Footage: News24 · Milad POV", "0.3")),
dict(start="On paper, that looks like a bad buy", stock=K("wm-closed-miami23"), alt=(K("live-aband-2"), "But look closer"), sfx=[],
     el=plate("$9.6B FOR A CHAIN THAT SHRINKS?", "0.3", y=880, size=44) + src("Photo: Phillip Pessar · Footage: WallieB26", "0.3")),
dict(start="Remember that profit number", dim=0.0, sfx=[('ep06-counter:0.3', '@{about fifteen million}')],
     el='<Center y={470}><RevProfit at={0.1} bAt={999} h={430} /></Center>' + src("Subway FDD via Restaurant Business", "0.4")),
dict(start="In 2025, revenue was actually lower", dim=0.0, sfx=[('impact:0.35', '@{six hundred eighty-nine million}')],
     el='<Center y={470}><RevProfit at={-5} bAt={@{Nine hundred twenty-five}} h={430} /></Center>' + src("Subway FDD via Restaurant Business", "0.4")),
dict(start="Less money coming in", stock=K("counting-money"), sfx=[('t02-paper:0.3', '0.05')],
     el=doc("rb-profit", [("$689 million in net income", "Forty-five times more kept"), ("$15.4 million in net income", "How?")], source="RESTAURANT BUSINESS · MAY 2026",
            fb=plate("LESS IN · 45× MORE KEPT · HOW?", "0.1", y=880, size=44, color="C6.accent"))),
dict(start="Look at one line in Subway's own filings", stock=K("calculator"), alt=(K("truck-loading"), "Money that suppliers pay"), sfx=[('ep06-pop:0.25', '@{Vendor rebates}')],
     el=plate("VENDOR REBATES", "@{Vendor rebates}", y=880, size=56, color="C6.accent", out="@{Money that suppliers pay}") +
        plate("SUPPLIERS PAY SUBWAY · TO SELL TO THE STORES", "@{Money that suppliers pay}", y=880, size=36) + src(ILL, "0.3")),
dict(start="In 2021, those rebates", dim=0.0, sfx=[('ep06-coin:0.3', '@{forty-four point seven}'), ('impact:0.35', '@{one hundred thirty-six}'), ('ding:0.3', '@{Tripled}')],
     el='<Center y={470}><MoneyStacks at={@{forty-four point seven}} H={470} a={{ label: "2021", value: "$44.7M", h: 0.33 }} b={{ label: "2025", value: "$136.5M", h: 1, at: @{one hundred thirty-six}, sub: "TRIPLED" }} /></Center>' +
        src("Subway FDD via Restaurant Business", "0.4")),
dict(start="Now think about where that money comes from", stock=K("live-news24-bread"), alt=(K("live-cbs19-toppings"), "The bigger the rebate"), sfx=[],
     el=plate("THE STORES BUY THE BREAD, THE MEAT, THE CHEESE", "0.3", y=880, size=36, out="@{The bigger the rebate}") +
        plate("BIGGER REBATE → THE STORE PAYS IT?", "@{The bigger the rebate}", y=880, size=40, color="C6.accent") + src("Footage: News24 · CBS19 · our view", "0.3")),
dict(start="And the store gets that money from one place", stock=K("live-pov-3"), sfx=[('ep06-stamp:0.35', '@{Your sandwich}')],
     el=plate("YOUR SANDWICH", "@{Your sandwich}", y=880, size=60, color="C6.accent") + src("Footage: Milad POV (YouTube)", "0.3")),
dict(start="Oh, and one more thing", stock=K("live-cbs-signs2"), clean=True, alt=(K("stacking-bills"), "Debt it didn't have"), sfx=[('impact:0.35', '@{five point seven billion}')],
     el=doc("rb-debt", [("$5.7 billion in debt", "five point seven billion")], source="RESTAURANT BUSINESS · MAY 2026",
            fb=BAND + plate("$5.7 BILLION OF DEBT · END OF 2025", "@{five point seven billion}", y=900, size=52, color="C6.loss", out="@{Debt it didn't have}") +
               plate("DEBT IT DIDN'T HAVE BEFORE THE SALE", "@{Debt it didn't have}", y=900, size=42, color="C6.accent") + src("Subway FDD via Restaurant Business · Footage: CBS Evening News", "0.3"))),
dict(start="Put it together", dim=0.0, sfx=[('ep06-pop:0.25', '@{Corporate profit}'), ('ep06-pop:0.25', '@{Stores, way down}'), ('ep06-pop:0.25', '@{Your footlong}')],
     el=plate("PUT IT TOGETHER", "0.05", y=150, size=36, color="C6.mint") + '<Center y={500}><ThreeArrows items={[{ label: "CORPORATE PROFIT", up: true, at: @{Corporate profit} }, { label: "STORES", up: false, at: @{Stores, way down} }, { label: "YOUR FOOTLONG", up: true, at: @{Your footlong}, color: C6.loss }]} /></Center>'),
dict(start="Somebody's winning", stock=K("office-night"), alt=(K("live-koin-worker"), "It's not the guy"), sfx=[],
     el=plate("SOMEBODY'S WINNING", "0.1", y=880, size=46, out="@{It's not the guy}") + plate("NOT THE GUY MAKING YOUR SANDWICH", "@{It's not the guy}", y=880, size=40, out="@{And it's not you}") +
        plate("AND NOT YOU", "@{And it's not you}", y=880, size=56, color="C6.accent") + src("Footage: KOIN 6", "@{It's not the guy}")),

# ======================= PART 5 · БЕСПЛАТНЫЙ СЭНДВИЧ =======================
dict(start="And now the most brazen part", tag=C5, hard=True, stock=K("wm-street-sign-pa"), alt=(K("live-subclub-app"), "brought back the Sub Club"), sfx=[('ep06-whoosh:0.2', '0.05')],
     el=src("Footage: Subway ad · 2026", "0.3") + plate("DECEMBER 2025 · SUB CLUB IS BACK", "@{brought back the Sub Club}", y=150, size=38, color="C6.accent")),
dict(start="A loyalty program it hadn't run", stock=K("wm-margolies-sign"), sfx=[],
     el=plate("GONE FOR ~20 YEARS", "0.3", y=880, size=44) + PH("John Margolies · Library of Congress · 2004")),
dict(start="The deal was simple", dim=0.0, sfx=[('ep06-pop:0.2', '@{Buy three footlongs}'), ('ep06-pop:0.2', '@{Buy three footlongs}+0.3'), ('ep06-pop:0.2', '@{Buy three footlongs}+0.6'), ('ding:0.3', "@{the fourth one's free}")],
     el=card(stamps=["@{Buy three footlongs}", "@{Buy three footlongs}+0.3", "@{Buy three footlongs}+0.6"], free="@{the fourth one's free}", y=480, w=1050) +
        plate("FOR ONCE, SUBWAY GAVE SOMETHING BACK", "@{For once}", y=930, size=36, color="C6.accent")),
dict(start="People noticed", stock=K("live-subclub-free"), clean=True, sfx=[],
     el=src("Footage: Subway ad · 2026", "0.2")),
dict(start="One customer on Reddit worked it out", stock=K("phone-app"), alt=(K("live-ad-2010-any"), "Not five"), sfx=[('ep06-pop:0.25', '0.2'), ('ep06-kaching:0.3', '@{a little over seven dollars}')],
     el=plate("A SUB CLUB MEMBER ON REDDIT DID THE MATH", "0.1", y=880, size=38, out="@{a little over seven dollars}") +
        plate("~$7 PER FOOTLONG", "@{a little over seven dollars}", y=880, size=56, color="C6.money", out="@{Not five}") +
        plate("NOT $5 · BUT CLOSE", "@{Not five}", y=880, size=48, color="C6.accent") + src("r/subway (paraphrased) · Footage: Subway TV ad 2010", "0.3")),
dict(start="And that's exactly the feeling", stock=K("live-aband-sticker"), sfx=[],
     el=plate("AN OLD $5 FOOTLONG STICKER · A CLOSED SUBWAY", "0.3", y=880, size=36) + src("Footage: Andy's Retail Exploration (YouTube)", "0.3")),
dict(start="And the owners hated it", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("rbp-top", [("petition", "signed a petition")], source="RESTAURANT BUSINESS · JAN 2026", inset=None, zoom=0.75,
            fb="") + plate("FRANCHISEES OF 5,000+ RESTAURANTS · A PETITION", "@{more than five thousand}", y=960, size=38, color="C6.accent")),
dict(start="Their complaint?", sfx=[('t02-paper:0.3', '0.05'), ('ep06-stamp:0.3', '@{too generous}')],
     el=doc("rbl-suicide", [("too generous", "too generous")], source="RESTAURANT BUSINESS · 2026",
            fb=quote("“too generous”", "FRANCHISEES' COMPLAINT", at="@{too generous}", size=110))),
dict(start="One franchisee summed it up", sfx=[('t02-paper:0.3', '0.05'), ('impact:0.35', '@{Financial suicide}')],
     el=doc("rbl-suicide", [("financial suicide", "Financial suicide")], source="RESTAURANT BUSINESS · A FRANCHISEE", inset=None, zoom=1.0,
            fb=quote("“Buy 3 get 1 free is financial suicide.”", "A SUBWAY FRANCHISEE", at="@{Financial suicide}", size=84))),
dict(start="Subway never said the petition was the reason", stock=K("live-subclub-bogo"), clean=True, alt=(K("calendar"), "about two months after"), sfx=[],
     el=src("Footage: Subway ad · 2026", "0.3") + plate("~2 MONTHS AFTER THE RELAUNCH", "@{about two months after}", y=880, size=42)),
dict(start="On April first, it was gone", dim=0.0, sfx=[('ep06-stamp:0.4', '@{it was gone}')],
     el=card(stamps=["0.05", "0.05", "0.05"], free="0.05", void="@{it was gone}", y=470, w=1050) + plate("APRIL 1, 2026", "0.1", y=930, size=44, color="C6.loss")),
dict(start="What did members get instead", sfx=[('t02-paper:0.3', '0.05'), ('ep06-coin:0.3', '@{two dollars in Subway Cash}')],
     el=doc("ktvu-points", [("$2 reward for every 400 points", "Four hundred points")], source="KTVU FOX 2 · FEB 2026",
            fb=plate("10 POINTS PER $1 · 400 POINTS = $2", "@{Ten points}", y=880, size=44, color="C6.accent"))),
dict(start="Let's do the math", dim=0.0, sfx=[('ep06-kaching:0.25', '@{Now you spend forty}'), ('impact:0.35', '@{five cents on the dollar}')],
     el=plate("LET'S DO THE MATH", "0.05", y=120, size=34, color="C6.mint") + '<Center y={500}><RewardMath at={0.4} bAt={@{Now you spend forty}} noteAt={@{five cents on the dollar}} /></Center>'),
dict(start="Customers did not take it well", sfx=[('t02-paper:0.3', '0.05'), ('ep06-pop:0.25', '@{Loyalty works both ways}')],
     el=doc("ktvu-quotes", [("quickest reversal", "This might be the quickest"), ("Loyalty works both ways", "Loyalty works both ways")], source="KTVU FOX 2 · POSTS ON X",
            fb=quote("“This might be the quickest reversal of a rewards program that I've ever seen.”", "A CUSTOMER ON X", at="0.3", size=64))),
dict(start="One guy said he had just started coming back", stock=K("live-koin-front"), sfx=[],
     el=plate("“I JUST STARTED COMING BACK”", "0.2", y=880, size=42) + src("Footage: KOIN 6", "0.3")),
dict(start="And my favorite", sfx=[('t02-paper:0.3', '0.05'), ('ding:0.3', '@{I bankrupted Subway}')],
     el=doc("ktvu-bankrupt", [("bankrupted Subway", "I bankrupted Subway")], source="KTVU FOX 2 · A POST ON X", inset=None, zoom=1.0,
            fb=quote("“Sorry, guys. I bankrupted Subway by claiming my one free footlong.”", "A CUSTOMER ON X", at="@{I bankrupted Subway}", size=70))),
dict(start="Think about what happened here", stock=K("live-ad-hand"), clean=True, alt=(K("live-koin-menu"), "Let the price climb"), sfx=[('ep06-kaching:0.25', '@{fourteen in some cities}')],
     el=src("Footage: Subway TV ad · 2008 · KOIN 6", "0.3") + plate("$5 → TAKEN AWAY → UP TO $14", "@{Let the price climb}", y=880, size=42, color="C6.accent")),
dict(start="Then offered you one free sandwich in four", stock=K("live-subclub-app"), clean=True, alt=(K("live-aband-3"), "they called that too generous"), sfx=[('ep06-stamp:0.3', '@{too generous}')],
     el=src("Footage: Subway ad · Andy's Retail Exploration", "0.3") + plate("…«TOO GENEROUS»", "@{too generous}", y=880, size=50, color="C6.loss")),
dict(start="A sandwich shop that misread its customers", stock=K("live-aband-1b"), alt=(K("live-aband-2b"), "Subway just keeps checking"), sfx=[],
     el=plate("IT KEEPS CHECKING HOW MUCH YOU'LL PUT UP WITH", "@{Subway just keeps checking}", y=880, size=36, color="C6.accent") + src("Footage: Andy's Retail Exploration · WallieB26", "0.3")),

# ======================= PART 6 · НЕ ПЛАТИ ПО ТАБЛО =======================
dict(start="So how do you not get played", tag=C6x, hard=True, stock=K("live-koin-menu"), clean=True, alt=(K("phone-app"), "It just doesn't put them"), sfx=[('ep06-whoosh:0.2', '0.05')],
     el=src("Footage: KOIN 6", "0.3") + plate("THE DEALS AREN'T ON THE MENU BOARD", "@{It just doesn't put them}", y=880, size=40, color="C6.accent")),
dict(start="There have been six ninety-nine footlong codes", stock=K("live-699"), clean=True, alt=(K("live-subclub-bogo"), "Buy one, get one"), sfx=[('ep06-pop:0.25', '0.1'), ('ep06-pop:0.25', '@{Buy one, get one}')],
     el=plate("$6.99 FOOTLONG CODES", "0.1", y=150, size=40, color="C6.accent", out="@{Buy one, get one}") + plate("BOGO FOOTLONGS · TWICE IN 2026", "@{Buy one, get one}", y=150, size=40, color="C6.accent") + src("Footage: Subway ads · 2024–2026", "0.3")),
dict(start="A value menu with fifteen items", stock=K("live-cbs19-stack"), clean=True, sfx=[('ding:0.25', '@{fifteen items}')],
     el=plate("15 ITEMS UNDER $5", "@{fifteen items}", y=150, size=44, color="C6.accent") + src("Footage: CBS19", "0.3")),
dict(start="The rule is simple", dim=0.0, sfx=[('ep06-stamp:0.3', '@{Never pay the menu board price}'), ('ding:0.25', '@{Open the app}'), ('ding:0.25', '@{wait a week}')],
     el='''<Center y={540}><div style={{ scale: "1.4" }}><Checklist w={1000} items={[{ text: "Never pay the menu board price", at: @{Never pay the menu board price} }, { text: "Open the app before you order", at: @{Open the app} }, { text: "No deal today? Wait a week", at: @{wait a week} }]} /></div></Center>''' +
        plate("THE RULE", "0.1", y=150, size=36, color="C6.accent")),
dict(start="Two catches", stock=K("live-699"), clean=True, sfx=[('t02-paper:0.3', '0.05')],
     el=doc("sw-bogo", [("Redeemable at participating", "only at participating stores")], source="SUBWAY NEWSROOM · THE FINE PRINT",
            fb=BAND + plate("APP / ONLINE ONLY · PARTICIPATING STORES", "0.2", y=900, size=40, color="C6.accent") + src("Footage: Subway ad · fine print: Subway newsroom", "0.3"))),
dict(start="So check before you're standing", stock=K("phone-closeup"), alt=(K("live-koin-counter"), "And if your local Subway"), sfx=[],
     el=plate("CHECK BEFORE THE COUNTER", "0.1", y=880, size=42, out="@{And if your local Subway}") + plate("WON'T HONOR IT? THAT TELLS YOU SOMETHING", "@{And if your local Subway}", y=880, size=36, color="C6.accent") + src("Footage: KOIN 6", "@{And if your local Subway}")),
dict(start="Then, when the guy behind the glass", stock=K("live-pov-2"), alt=(K("live-cbsphl-make"), "Not what the board says"), sfx=[('ding:0.3', '@{Not what the board says}')],
     el=plate("“TOASTED?”", "@{asks}", y=880, size=52, color="C6.accent", out="@{Not what the board says}") + plate("YOU KNOW WHAT YOU'RE PAYING", "@{Not what the board says}", y=880, size=44) + src("Footage: Milad POV · CBS Philadelphia", "0.3")),
dict(start="They're counting on the jingle", stock=K("live-ad-hand"), clean=True, alt=(K("live-koin-menu"), "paying whatever the board says"), sfx=[],
     el=src(AD08 + " · KOIN 6", "0.3")),
dict(start="Subway isn't the only one", stock=K("wm-lowndes"), alt=(K("wm-spicy-italian"), "Hit subscribe"), sfx=[('ding:0.3', '@{Hit subscribe}')],
     el='<Subscribe6 at={@{Hit subscribe}} />' + plate("A NEW GREEDY CHAIN EVERY WEEK", "@{Another chain is next}", y=880, size=40, color="C6.accent") + PH("Michael Rivera · CC BY-SA 4.0")),
dict(start="Five dollar footlong. The song", dim=0.0, sfx=[('ep06-stamp:0.35', '@{never coming back}')],
     el='<Center y={470}><PriceFlip13 at={0.05} w={620} steps={[{ price: "$5", year: "2008", at: 0.05 }, { price: "$14", year: "SOME CITIES · NOW", at: @{The price is never}, hot: true }]} /></Center>' +
        plate("NOW YOU KNOW THE TRICK", "@{But now you know the trick}", y=930, size=42, color="C6.accent")),
dict(start="What's the most you've ever paid", dim=0.0, end_pad=5.0, sfx=[('ding:0.3', '@{Tell me in the comments}')],
     el='<Center y={440}><Words text="What\'s the most you\'ve ever paid for a Subway sandwich?" at={0.1} size={88} maxW={1500} hl={["most", "Subway"]} /></Center>' +
        plate("TELL ME IN THE COMMENTS ↓", "@{Tell me in the comments}", y=740, size=40, color="C6.accent")),
]

# музыка по главам — треки прошлых выпусков (Фонотека YouTube), подбор по настроению
EP["music_at"] = [
    ("Five dollar footlong", "audio/t03/music-c0-open.mp3", 0.075),
    ("March 2008", "audio/t02/music-c4-history.mp3", 0.08),
    ("Since 2016, Subway has lost", "audio/t08/night-falls.mp3", 0.075),
    ("So in 2024, the family that had owned Subway", "audio/t08/system-corruption.mp3", 0.075),
    ("And now the most brazen part", "audio/t08/shady-guise.mp3", 0.075),
    ("So how do you not get played", "audio/t07/music-c5-how.mp3", 0.08),
]

# урок T09/T10: графическим сценам — медленный свет фона (Drift), иначе неподвижность >3 с
for _sc in S:
    if not _sc.get("stock") and "<Evidence" not in _sc.get("el", ""):
        _sc["el"] = "<Drift>" + _sc["el"] + "</Drift>"
