# T12 «Pizza Hut Got Greedy. Now It's Empty.» — двенадцатый ролик They Saw You Coming (план сцен 03.12.2026).
# Окраска: ностальгическая драма + сухая сатира («у тебя забрали ресторан и оставили коробку»). Первый ролик серии
#   «жадная сеть получает по заслугам» (решение Павла 03.12.2026, образец — Mr. Company).
# Визуальная идея (своя для выпуска): БЛАНК ОФИЦИАНТКИ (src/brand/t12.tsx: GuestCheck). 1997: пицца + стол, официантка,
#   refills, аркада. 2018: бухгалтерия зачёркивает зал (штамп COST). 2025: зал зачёркнут, вместо него коробка, сбор, чаевые.
#   Сквозной образ — пустая кабинка (сток 19): открывает историю и возвращается в финале. Отличие от T06–T10.
# Начало: холодный вход — красная крыша → «продали» (Fox, Тёрнер) к 0:20 → парадокс цены ($13.49 → $15.98, дешевле
#   с поправкой) к 0:35 → вопрос к 0:45 → отложенное обещание (франчайзи, треть цены ремонта) к ~0:52.
#   Первая польза («забери сам, минус $5») к ~3:55.
# Нарастание: красная крыша (тепло) → бухгалтерия и коробка (холодно) → все продают коробку, падение и закрытия →
#   продажа (цифры 1977 против 2026, смерть Карни) → поворот: Тим Спаркс возвращает крыши → что делать.
# Под ТВ и зрителя 55+: суммы вслух и крупно, одна цифра на кадр, цифра держится ≥ 3 с.
# Живые кадры (решение Павла 25.11): CBS ×2 (Pizza Hut Classic), Fox (Тим Спаркс), USA TODAY (CLOSED), реклама Pizza Hut
#   1980 и BOOK IT! 1990 — без их звука, короткие, с нашим голосом. После загрузки — проверить Content ID.
# Формулировки фактчекера не менять (claude/t12-research.md): «planned to close as many as 300»; «according to the drivers»;
#   «outside mainland China»; $1.5B против ~$1.6B — «slightly less»; акции — «as much as 3.5%»; Pac-Man у Спаркса не упоминаем.
import json, os
from evid import ev

EP = dict(
    comp="T12Pizza",
    words="src/videos/t12-pizza-words.json",
    text="cloud/voice/t12-text",
    parts=6,
    broll="cloud/broll/t12.json",
    audio="audio/t12-voiceover.mp3",
    voice_vol=0.9,
    brand=["t03", "t06", "t07", "t08", "t12"],
    music=[],
    lens={},
)
_R = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
_clips = json.load(open(f"{_R}/cloud/broll/t12.json"))["clips"]
_names = [c["name"].split("-", 1)[1] for c in _clips]
K = lambda name: _names.index(name) + 1
_l = os.path.join(os.path.dirname(__file__), "t12-lens.json")
if os.path.exists(_l): EP["lens"] = {int(k): v for k, v in json.load(open(_l)).items()}

C2, C3, C4, C5, C6x = (2, "The Red Roof"), (3, "The Box"), (4, "Everybody Sells a Box"), (5, "Sold"), (6, "The Way Back")
_EVD = f"{_R}/public/evidence/t12"


def has(name, phrase=None):
    p = f"{_EVD}/{name}.json"
    if not os.path.exists(p): return False
    return phrase is None or phrase in json.load(open(p)).get("finds", {})


def doc(name, marks=(), source=None, fb="", **kw):
    """улика, если скачалась и фразы найдены; иначе запасной el (fb)"""
    if not has(name) or any(not has(name, d) for d, _ in marks): return fb
    kw.setdefault("zoom", 0.9)  # урок T02: не загонять камеру в голый текст
    top = name.rsplit("-", 1)[0] + "-top"
    if not name.endswith("-top") and "inset" not in kw and has(top): kw["inset"] = top
    return ev("t12", name, marks=list(marks), source=source, **kw)


def plate(text, at, y=880, x=960, size=40, color="C6.ink", out=None):
    o = f" out={{{out}}}" if out else ""
    return f'<Center x={{{x}}} y={{{y}}}><In at={{{at}}}{o} from="fade"><Plate6 at={{{at}}}><Label6 at={{{at}}} size={{{size}}} color={{{color}}}>{text}</Label6></Plate6></In></Center>'


def src(text, at="0.3"):
    return f"<Source6 at={{{at}}}>{text}</Source6>"


def quote(text, who, at="0.3", size=72, hl=None, y=430):
    h = json.dumps(hl or [])
    return f'<Center y={{{y}}}><Words text={json.dumps(text, ensure_ascii=False)} at={{{at}}} size={{{size}}} maxW={{1500}} hl={{{h}}} /></Center>' + \
        f'<Center y={{{y + 260}}}><Label6 at={{{at}}} size={{30}} color={{C6.mint}}>{who}</Label6></Center>'


def check(lines, year="1997", at="0.05", total=None, stamp=None, stampAt=None, x=960, y=520, w=640, table="12"):
    """бланк официантки: lines = [(label, value|None, at, strikeAt|None, red)]"""
    ls = []
    for l in lines:
        label, value, a = l[0], l[1], l[2]
        s = l[3] if len(l) > 3 else None
        red = l[4] if len(l) > 4 else False
        v = f', value: {json.dumps(value)}' if value else ""
        ls.append("{ label: %s%s, at: %s%s%s }" % (json.dumps(label), v, a, f", strikeAt: {s}" if s else "", ", red: true" if red else ""))
    t = f" total={{{{ label: {json.dumps(total[0])}, value: {json.dumps(total[1])}, at: {total[2]} }}}}" if total else ""
    st = f' stamp="{stamp}" stampAt={{{stampAt}}}' if stamp else ""
    return f'<Center x={{{x}}} y={{{y}}}><GuestCheck year="{year}" table="{table}" at={{{at}}} w={{{w}}}{t}{st} lines={{[{", ".join(ls)}]}} /></Center>'


BAND = '<div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 270, background: "linear-gradient(180deg, rgba(4,30,38,0) 0%, rgba(4,30,38,.96) 28%, #04202a 100%)" }} />'
ILL = "ILLUSTRATIVE FOOTAGE"
PH = lambda who: src(f"Photo: {who}", "0.3")

S = [
# ======================= PART 1 · ХОЛОДНЫЙ ВХОД =======================
dict(start="There used to be a Pizza Hut", stock=K("town-dusk"), alt=(K("wm-hillsboro"), "With a red roof"), sfx=[],
     el=PH("M.O. Stevens · CC BY-SA (Hillsboro, Oregon)").replace('at={0.3}', 'at={@{With a red roof}}')),
dict(start="This September, the corporate family", stock=K("wm-closed-elkhart"), alt=(K("wm-former-monticello"), "first PepsiCo"), sfx=[('ep06-stamp:0.3', '@{sold it off}')],
     el=plate("PEPSICO → YUM · ALMOST 50 YEARS", "@{first PepsiCo}", y=880, size=38, out="@{sold it off}") +
        plate("SOLD · 2026", "@{sold it off}", y=880, size=60, color="C6.accent") + PH("Bugsfroms (a closed Pizza Hut, Elkhart, Indiana)")),
dict(start="Its own parent company looked at Pizza Hut", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("foxb-sale-top", [("Pizza Hut for $2.7B", "decided someone else")], source="FOX BUSINESS · 2026", inset=None, zoom=0.7,
            fb=plate("ITS OWN PARENT COMPANY SOLD IT", "0.1", y=880, size=44) + src("Fox Business · 2026", "0.3"))),
dict(start="Yum's CEO said the action", sfx=[('ep06-pop:0.25', '@{may be better executed}')],
     el=doc("b25-turner", [("better executed outside", "may be better executed")], source="BOSTON 25 NEWS · YUM CEO CHRIS TURNER", inset=None,
            fb=quote("“…may be better executed outside of Yum! Brands.”", "YUM CEO CHRIS TURNER", at="@{may be better executed}", size=80))),
dict(start="Here's the strange part", stock=K("pizza-cutting"), sfx=[],
     el=plate("THE PIZZA DIDN'T GET CRAZY EXPENSIVE", "@{The pizza didn't}", y=880, size=44, color="C6.accent")),
dict(start="A large pepperoni was", dim=0.0, sfx=[('ep06-kaching:0.25', '@{thirteen forty-nine}'), ('ep06-kaching:0.25', '@{fifteen ninety-eight}'), ('ding:0.3', '@{actually cheaper}')],
     el='<Center y={470}><TagPair at={0.1} a={{ price: "$13.49", year: "1997", sub: "LARGE PEPPERONI" }} b={{ price: "$15.98", year: "EARLY 2025", sub: "LARGE PEPPERONI", at: @{fifteen ninety-eight} }} note="ADJUSTED FOR INFLATION: ACTUALLY CHEAPER" noteAt={@{adjusted for inflation}} /></Center>' +
        src("The Hustle · Feb 2025 · inflation: BLS CPI, our calculation", "0.4")),
dict(start="So how do you lose a whole country", stock=K("wm-night-westampton"), alt=(K("empty-table-high"), "You stop selling"), sfx=[('impact:0.3', '@{You stop selling}')],
     el=plate("HOW DO YOU LOSE A COUNTRY WITH A CHEAPER PIZZA?", "0.15", y=880, size=38, out="@{You stop selling}") +
        plate("YOU STOP SELLING WHAT PEOPLE WERE PAYING FOR", "@{You stop selling}", y=880, size=40, color="C6.accent")),
dict(start="And by the end of this video", stock=K("wm-classic-kilmarnock"), alt=(K("wm-valdosta-2013"), "His fix costs"), sfx=[('rise:0.25', '@{His fix costs}')],
     el=plate("ONE FRANCHISE OWNER FIGURED IT OUT", "0.2", y=880, size=40, out="@{His fix costs}") +
        plate("HIS FIX: ABOUT 1/3 OF A NORMAL REMODEL", "@{His fix costs}", y=880, size=42, color="C6.accent") + PH("Aaron F. Stone · CC BY-SA (Pizza Hut Classic, Virginia)")),

# ======================= PART 2 · КРАСНАЯ КРЫША =======================
dict(start="It started in 1958", tag=C2, hard=True, stock=K("country-road"), sfx=[('ep06-whoosh:0.2', '0.05')],
     el=plate("WICHITA, KANSAS · 1958", "0.2", y=880, size=46)),
dict(start="Two college brothers", stock=K("wm-first-wichita"), sfx=[],
     el=plate("DAN & FRANK CARNEY · THE FIRST PIZZA HUT", "0.2", y=880, size=38) + PH("Sanjay Acharya · CC BY-SA 3.0")),
dict(start="borrowed six hundred dollars", sfx=[('ep06-coin:0.3', '@{six hundred dollars}')],
     el=doc("nrn-carney", [("$600 borrowed from his mother", "six hundred dollars")], source="NATION'S RESTAURANT NEWS · NOV 2026", inset="nrn-carney-top",
            fb='<Center y={470}><BigNum at={@{six hundred dollars}} size={240} color={C6.money} label="BORROWED FROM MOM">$600</BigNum></Center>')),
dict(start="They called it Pizza Hut partly because", stock=K("vintage-60s"), archive=True, sfx=[],
     el=plate("THE SIGN DIDN'T HAVE ROOM FOR MORE LETTERS", "@{the sign they bought}", y=880, size=38) + src(ILL, "0.3")),
dict(start="By 1971, it was the biggest", dim=0.0, sfx=[('impact:0.25', '@{the biggest pizza chain}')],
     el='<Center y={430}><BigNum at={0.1} size={260} color={C6.accent} label="1971 · THE BIGGEST PIZZA CHAIN ON THE PLANET">#1</BigNum></Center>' + src("Nation's Restaurant News", "0.4")),
dict(start="In 1977, PepsiCo bought it", sfx=[('ep06-counter:0.3', '@{three hundred million}'), ('ep06-stamp:0.25', '@{Keep that number}')],
     el=doc("foxb-carney", [("$300 million", "three hundred million")], source="FOX BUSINESS · 2026", zoom=0.6,
            fb='<Center y={440}><BigNum at={@{three hundred million}} size={230} color={C6.money} label="PEPSICO BUYS PIZZA HUT · 1977">$300M</BigNum></Center>') +
        plate("KEEP THAT NUMBER IN YOUR HEAD", "@{Keep that number}", y=990, size=36, color="C6.accent")),
dict(start="If you're over forty", stock=K("vintage-family-garden"), archive=True, sfx=[],
     el=plate("IF YOU'RE OVER 40, YOU REMEMBER", "0.2", y=880, size=42) + src(ILL, "0.3")),
dict(start="The red roof. The booth", stock=K("wm-elko-night"), alt=(K("live-cbs-interior"), "The booth by the window"), sfx=[],
     el=PH("Famartin · CC BY-SA 4.0") + src("Footage: CBS News · 2026", "@{The booth by the window}")),
dict(start="The pitcher of soda", stock=K("soda-pour"), alt=(K("buffet-trays"), "The salad bar"), sfx=[],
     el=plate("THE SALAD BAR YOU HIT TWICE", "@{The salad bar}", y=880, size=40)),
dict(start="The Pac-Man machine in the corner", stock=K("boy-arcade"), sfx=[('ep06-pop:0.2', '0.1')],
     el=plate("THE ARCADE MACHINE IN THE CORNER", "0.1", y=880, size=38)),
dict(start="And the Book It button", stock=K("live-ad-bookit"), clean=True, alt=(K("girl-reading"), "reading enough books"), sfx=[('ding:0.25', '@{a free personal pan pizza}')],
     el=src("Footage: Pizza Hut BOOK IT! TV ad · 1990", "0.3") +
        plate("READ ENOUGH BOOKS → A FREE PERSONAL PAN PIZZA", "@{a free personal pan pizza}", y=880, size=36, color="C6.accent")),
dict(start="The pan pizza showed up in 1980", stock=K("live-ad-1980-pan"), clean=True, sfx=[],
     el=src("Footage: Pizza Hut TV ad · 1980", "0.3") + plate("1980 · PAN PIZZA", "0.3", y=150, size=36, color="C6.accent")),
dict(start="Stuffed crust in 1995", stock=K("wm-stuffed-crust"), sfx=[('ep06-kaching:0.25', '@{between eight and ten}')],
     el=plate("1995 · STUFFED CRUST", "0.1", y=880, size=44, out="@{between eight and ten}") +
        plate("A LARGE ONE-TOPPING: $8–$10", "@{between eight and ten}", y=880, size=48, color="C6.accent") + PH("Famartin · CC BY-SA 4.0")),
dict(start="Nothing fancy. Just yours.", stock=K("friends-pizza-bar"), sfx=[],
     el=""),
dict(start="Pizza Hut wasn't takeout", stock=K("vintage-family-70s"), alt=(K("people-salad-pizza"), "Birthdays"), archive=True, sfx=[('ep06-pop:0.2', '@{Friday night}'), ('ep06-pop:0.2', '@{Birthdays}'), ('ep06-pop:0.2', '@{The end of the Little League}')],
     el=plate("FRIDAY NIGHT", "@{Friday night}", y=880, size=44, out="@{Birthdays}") + plate("BIRTHDAYS", "@{Birthdays}", y=880, size=44, out="@{The end of the Little League}") +
        plate("THE END OF THE LITTLE LEAGUE SEASON", "@{The end of the Little League}", y=880, size=40)),
dict(start="So that thirteen forty-nine in 1997", dim=0.0, sfx=[('t02-paper:0.3', '0.05'), ('scribble:0.25', '@{a table}'), ('scribble:0.25', '@{a waitress}'), ('scribble:0.25', '@{refills}'), ('scribble:0.25', '@{two hours}'), ('impact:0.3', "@{It's the whole story}")],
     el=check([("LG PEPPERONI", "$13.49", "0.1"), ("TABLE BY THE WINDOW", "✓", "@{a table}"), ("WAITRESS", "✓", "@{a waitress}"), ("REFILLS", "✓", "@{refills}"), ("ARCADE · 2 HRS", "✓", "@{two hours}")], year="1997", x=700, y=500) +
        plate("IT DIDN'T BUY YOU A PIZZA", "@{It didn't buy you}", y=380, x=1440, size=34, out="@{Remember that}") +
        plate("REMEMBER THAT.", "@{Remember that}", y=380, x=1440, size=48, color="C6.accent") + src("Our illustration · price: The Hustle", "0.4")),

# ======================= PART 3 · КОРОБКА =======================
dict(start="Then the accountants did the math", tag=C3, hard=True, stock=K("calculator"), sfx=[('ep06-whoosh:0.2', '0.05')],
     el=plate("THEN THE ACCOUNTANTS DID THE MATH", "0.2", y=880, size=42)),
dict(start="Around 2018, about forty percent", dim=0.0, sfx=[('ep06-counter:0.3', '@{forty percent}')],
     el='<Center y={450}><Donut6 at={0.1} pct={40} center="40%" label="OF ~7,500 PIZZA HUTS STILL HAD DINING ROOMS · ~2018" /></Center>' + src("Restaurant Business", "0.4")),
dict(start="Around three thousand restaurants", sfx=[('t02-paper:0.3', '0.05'), ('ep06-fall:0.3', '@{about ten percent}')],
     el=doc("rb-asset", [("3,000 restaurants", "Around three thousand"), ("just 10% of Pizza Hut", "about ten percent")], source="RESTAURANT BUSINESS", zoom=0.85, inset="rb-asset-top",
            fb='<Center y={450}><BigNum at={@{about ten percent}} size={240} color={C6.loss} label="DINE-IN SHARE OF U.S. SALES">10%</BigNum></Center>' + src("Restaurant Business", "0.4"))),
dict(start="To a spreadsheet, the booth", dim=0.0, sfx=[('scribble:0.3', '@{They were the cost}'), ('ep06-stamp:0.35', '@{They were the cost}')],
     el=check([("THE BOOTH", None, "0.05", "@{They were the cost}"), ("SALAD BAR", None, "0.1", "@{They were the cost}"), ("WAITRESS", None, "0.15", "@{They were the cost}")], year="2018", stamp="COST", stampAt="@{They were the cost}") +
        plate("NOT THE MAGIC", "@{weren't the magic}", y=980, size=36, out="@{They were the cost}")),
dict(start="And to be fair, the money really had moved", stock=K("wm-dominos-ewing"), alt=(K("phone-app"), "delivery and apps"), sfx=[],
     el=plate("TO BE FAIR: DOMINO'S WAS WINNING ON DELIVERY AND APPS", "@{Domino's was winning}", y=880, size=34) + PH("Famartin · CC BY-SA 4.0").replace('at={0.3}', 'at={@{Domino\'s was winning}}')),
dict(start="and Pizza Hut's big old dining rooms", stock=K("wm-randomretail"), sfx=[],
     el=plate("KITCHENS BUILT FOR A WAITRESS, NOT A DRIVER", "@{with kitchens built}", y=880, size=38, color="C6.accent") + PH("Random Retail · CC BY 2.0")),
dict(start="One Pizza Hut executive told QSR", sfx=[('t02-paper:0.3', '0.05'), ('ep06-pop:0.25', '@{clearly needed to go away}')],
     el=doc("qsr-haunting", [("clearly need to go away", "clearly needed to go away")], source="QSR MAGAZINE",
            fb=plate("A PIZZA HUT EXECUTIVE TO QSR: MANY RED-ROOF RESTAURANTS NEEDED TO GO", "0.2", y=880, size=32))),
dict(start="So Pizza Hut started walking away", stock=K("wm-former-fortvalley"), sfx=[],
     el=PH("Michael Rivera · CC0 / CC BY-SA 4.0 (former Pizza Huts)")),
dict(start="Restaurant Business called it", sfx=[('ep06-pop:0.25', '@{the biggest service model shift}')],
     el=doc("rb-shift", [("biggest service model shift", "the biggest service model shift")], source="RESTAURANT BUSINESS · FEB 2026", inset=None, zoom=0.8,
            fb=quote("“The biggest service model shift in restaurant industry history”", "RESTAURANT BUSINESS · 2026", at="0.3", size=72))),
dict(start="In 2020, the chain's largest franchisee", stock=None if has("cbs-npc", "most of them dine-in") else K("wm-former-monticello"), sfx=[('ep06-stamp:0.3', '@{went bankrupt}'), ('ep06-counter:0.3', '@{as many as three hundred}')],
     el=doc("cbs-npc", [("Up to 300 Pizza Hut restaurants will be closed", "as many as three hundred"), ("most of them dine-in", "most of them with dining rooms")], source="CBS NEWS · AUG 2020",
            fb=plate("2020 · LARGEST FRANCHISEE BANKRUPT · UP TO 300 TO CLOSE", "@{went bankrupt}", y=880, size=34, color="C6.accent") + PH("Michael Rivera · CC BY-SA"))),
dict(start="That was the same summer people were stuck", stock=K("remote-pizza-couch"), sfx=[],
     el=plate("SUMMER 2020: EVERYBODY STUCK AT HOME, ORDERING PIZZA", "0.2", y=880, size=36)),
dict(start="Domino's had just reported quarterly net income", dim=0.0, sfx=[('ep06-counter:0.3', '@{more than twenty-eight percent}')],
     el='<Center y={450}><BigNum at={0.1} size={240} color={C6.money} label="DOMINO\'S QUARTERLY NET INCOME · Q2 2020">+28%</BigNum></Center>' + src("Domino's Q2 2020 results", "0.4")),
dict(start="And even before that, many Pizza Hut dining rooms", sfx=[('t02-paper:0.3', '0.05'), ('ep06-pop:0.25', '@{cardboard boxes}')],
     stock=K("wm-interior-westampton"), el=plate("THE DINING ROOM: CARDBOARD BOXES · PLASTIC FORKS · ORDER AT THE COUNTER", "@{cardboard boxes}", y=880, size=32, color="C6.accent") + src("Texas Monthly · 2019 · photo: Famartin · CC BY-SA 4.0", "0.3")),
dict(start="Now look at what replaced the booth", stock=K("wm-delivery-sunnyvale"), sfx=[],
     el=plate("WHAT REPLACED THE BOOTH", "0.2", y=880, size=44) + PH("Windell Oskay · CC BY 2.0")),
dict(start="In the early two-thousands", sfx=[('t02-paper:0.3', '0.05'), ('ep06-coin:0.25', '@{fifty cents to a dollar}'), ('ep06-kaching:0.3', '@{closer to five dollars}')],
     el=doc("hustle-fee", [("between 50 cents and $1", "fifty cents to a dollar"), ("closer to $5", "closer to five dollars")], source="THE HUSTLE · FEB 2025", zoom=0.85,
            fb=plate("DELIVERY FEE: 50¢–$1 → CLOSER TO $5", "@{closer to five dollars}", y=880, size=44, color="C6.accent"))),
dict(start="And that fee is not the tip", stock=K("driver-driving"), sfx=[('ep06-stamp:0.3', '@{is not the tip}')],
     el=plate("THE FEE IS NOT THE TIP", "@{is not the tip}", y=880, size=56, color="C6.accent")),
dict(start="In 2015, two former Pizza Hut drivers sued", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("foxb-drivers", [("delivery fees on orders illegally cuts into their tips", "drivers sued")], source="FOX BUSINESS · 2015 · ALLEGATIONS IN A LAWSUIT",
            fb=plate("2015 · TWO FORMER PIZZA HUT DRIVERS SUE", "0.2", y=880, size=40) + src("Fox Business · 2015", "0.3"))),
dict(start="Their claim:", stock=K("driver-phone"), alt=(K("terminal-receipt"), "according to the drivers"), sfx=[('ep06-pop:0.25', '@{part of the tip}'), ('ep06-fall:0.3', "@{they didn't get any of it}")],
     el=plate("CUSTOMERS THOUGHT THE FEE WAS PART OF THE TIP", "@{customers saw}", y=880, size=36, out="@{according to the drivers}") +
        plate("THE LAWSUIT: DRIVERS GOT NONE OF IT", "@{according to the drivers}", y=880, size=42, color="C6.accent") + src("According to the lawsuit · 2015", "@{according to the drivers}")),
dict(start="So here's your first move", stock=K("couple-pizza-to-go"), alt=(K("dollar-bills"), "That five-dollar line"), sfx=[('ding:0.3', '@{pick it up yourself}'), ('ep06-pop:0.25', '@{just disappears}')],
     el=plate("MOVE #1 · PICK IT UP YOURSELF", "@{pick it up yourself}", y=880, size=46, color="C6.accent", out="@{That five-dollar line}") +
        plate("−$5 DELIVERY FEE", "@{That five-dollar line}", y=880, size=56, color="C6.money")),
dict(start="So here's the trade", dim=0.0, sfx=[('t02-paper:0.3', '0.05'), ('ep06-counter:0.3', '@{about twenty-seven dollars}')],
     el=check([("LG PEPPERONI", "$13.49", "0.1"), ("TABLE", "✓", "@{came with a table}"), ("WAITRESS", "✓", "@{a waitress}"), ("REFILLS", "✓", "@{refills}")], year="1997", x=700, y=500) +
        '<Center x={1420} y={470}><BigNum at={@{about twenty-seven dollars}} size={170} color={C6.accent} label="$13.49 IN 1997 · IN TODAY\'S MONEY">≈$27</BigNum></Center>' + src("Our calculation · BLS CPI", "@{about twenty-seven dollars}")),
dict(start="Today, roughly twenty-one dollars", dim=0.0, sfx=[('scribble:0.25', '0.15'), ('ep06-kaching:0.25', '@{gets you a box}'), ('ep06-pop:0.25', '@{Plus a tip}')],
     el=check([("LG PEPPERONI", "$15.98", "0.05"), ("TABLE", None, "0.05", "0.25"), ("WAITRESS", None, "0.05", "0.35"), ("REFILLS", None, "0.05", "0.45"),
               ("DELIVERY FEE", "~$5", "@{gets you a box}", None, True), ("+ TIP", "?", "@{Plus a tip}", None, True)],
              year="2025", total=("BEFORE TAX", "≈ $21", "@{gets you a box}"), stamp="TO YOUR PORCH", stampAt="@{on your porch}", x=700, y=520) +
        src("Our illustration · prices: The Hustle, Feb 2025", "0.4")),
dict(start="They didn't raise the price of the pizza", stock=K("boxes-front-door"), alt=(K("man-pickup-porch"), "And then charged you"), sfx=[('ep06-stamp:0.3', '@{And then charged you}')],
     el=plate("THEY TOOK AWAY EVERYTHING THAT CAME WITH IT", "@{They took away}", y=880, size=38, out="@{And then charged you}") +
        plate("…THEN CHARGED YOU TO BRING IT TO YOUR DOOR", "@{And then charged you}", y=880, size=38, color="C6.accent")),

# ======================= PART 4 · ВСЕ ПРОДАЮТ КОРОБКУ =======================
dict(start="And once Pizza Hut became just a box", tag=C4, hard=True, stock=K("man-pizza-kitchen"), alt=(K("pizza-box2"), "Everybody sells a box"), sfx=[('ep06-whoosh:0.2', '0.05'), ('ep06-stamp:0.3', '@{Everybody sells a box}')],
     el=plate("EVERYBODY SELLS A BOX", "@{Everybody sells a box}", y=880, size=52, color="C6.accent")),
dict(start="By the late nineties, Little Caesars", stock=K("wm-littlecaesars"), alt=(K("slice-pull"), "About half"), sfx=[('ep06-kaching:0.3', '@{for five dollars}')],
     el=plate("LITTLE CAESARS · A LARGE, HOT-N-READY: $5", "@{for five dollars}", y=880, size=40, color="C6.accent", out="@{About half}") +
        plate("ABOUT HALF A PIZZA HUT STUFFED CRUST", "@{About half}", y=880, size=40) + src("Texas Monthly · photo: The Bushranger · CC BY-SA", "0.3")),
dict(start="Domino's put a five ninety-nine deal", dim=0.0, sfx=[('ep06-kaching:0.3', '@{five ninety-nine}'), ('tick:0.3', '@{more than twelve years}')],
     el='<Center y={420}><BigNum at={0.1} size={230} color={C6.accent} label="DOMINO\'S MIX & MATCH">$5.99</BigNum></Center>' +
        plate("THE SAME PRICE: 2009 → 2022", "@{Then it left}", y=840, size=44) + src("QSR Magazine · Restaurant Dive", "0.4")),
dict(start="A medium pizza, six bucks", stock=K("pepperoni-takeout-box"), sfx=[],
     el=plate("YOU KNEW WHAT YOU'D PAY", "@{You knew roughly}", y=880, size=46)),
dict(start="In 2013, Pizza Hut still sold", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("rb-asset-race", [("$5.8 billion", "five point eight billion")], source="RESTAURANT BUSINESS", inset=None,
            fb='<Center y={440}><SalesRace at={0.1} a={{ label: "PIZZA HUT", value: "$5.8B", v: 5.8 }} b={{ label: "DOMINO\'S", value: "$3.8B", v: 3.8 }} max={6.8} note="U.S. SALES · 2013" /></Center>')),
dict(start="Over the following years, Domino's U.S. sales", dim=0.0, sfx=[('rise:0.3', '@{jumped around seventy-five percent}'), ('ep06-fall:0.25', "@{Pizza Hut's slipped}")],
     el='<Center y={440}><SalesRace at={0.05} toAt={@{jumped around seventy-five percent}} a={{ label: "PIZZA HUT", value: "$5.8B", v: 5.8, v2: 5.5, value2: "SLIPPED" }} b={{ label: "DOMINO\'S", value: "$3.8B", v: 3.8, v2: 6.65, value2: "+75%" }} max={6.8} note="U.S. SALES · 2013 → FOLLOWING YEARS" /></Center>' + src("Restaurant Business", "0.4")),
dict(start="And for 2017, Domino's announced", stock=K("wm-dominos-ewing"), alt=(K("pepperoni-oven"), "the biggest pizza company"), sfx=[('impact:0.3', '@{the biggest pizza company}')],
     el=plate("2017 · DOMINO'S PASSES PIZZA HUT IN GLOBAL SALES", "0.2", y=880, size=36, out="@{the biggest pizza company}") +
        plate("THE BIGGEST PIZZA COMPANY IN THE WORLD", "@{the biggest pizza company}", y=880, size=42, color="C6.accent") + src("CNBC · 2018", "0.3")),
dict(start="After that, the slide never really stopped", dim=0.0, sfx=[('ep06-fall:0.3', '@{nine quarters in a row}')],
     el='<Center y={470}><QuarterBars at={0.1} hideVals arrow vals={[1,1,1,1,1,1,1,1,1]} labels={["Q4·23","Q1·24","Q2·24","Q3·24","Q4·24","Q1·25","Q2·25","Q3·25","Q4·25"]} h={200} step={0.16} title="PIZZA HUT U.S. SAME-STORE SALES · DOWN 9 QUARTERS IN A ROW" /></Center>' + src("Yum! Brands results · via Boston 25 News", "0.4")),
dict(start="For the whole year, sales at existing stores", sfx=[('t02-paper:0.3', '0.05'), ('ep06-fall:0.3', '@{down five percent}'), ('ep06-fall:0.3', '@{Down another four percent}')],
     el=doc("qsr-250-sss", [("fell 5 percent", "down five percent")], source="QSR MAGAZINE · 2026",
            fb='<Center y={440}><BigNum at={@{down five percent}} size={220} color={C6.loss} label="2025 · SALES AT EXISTING U.S. STORES">−5%</BigNum></Center>') +
        plate("Q1 2026: ANOTHER −4%", "@{Down another four percent}", y=960, size=44, color="C6.loss")),
dict(start="So the closures came", stock=K("live-usat-closed"), clean=True, sfx=[('impact:0.35', '0.1')],
     el=BAND + plate("SO THE CLOSURES CAME", "0.1", y=960, size=44, color="C6.accent") + src("Footage: USA TODAY", "0.3")),
dict(start="Three hundred and seventy-five U.S. Pizza Huts", stock=None if has("qsr-250", "closing 375 U.S. restaurants") else K("closed-sign"), sfx=[('t02-paper:0.3', '0.05'), ('ep06-stamp:0.3', '@{two hundred and fifty more}')],
     el=doc("qsr-250", [("closing 375 U.S. restaurants", "Three hundred and seventy-five")], source="QSR MAGAZINE · 2026", focus="closing 375 U.S. restaurants", zoom=1.5,
            fb=plate("375 U.S. PIZZA HUTS CLOSED IN 2025", "0.1", y=880, size=42, color="C6.accent", out="@{two hundred and fifty more}")) +
        plate("+ ~250 MORE · FIRST HALF OF 2026", "@{two hundred and fifty more}", y=540, size=36, color="C6.accent")),
dict(start="By the end of 2025, Pizza Hut was down", dim=0.0, sfx=[('ep06-fall:0.35', '@{six thousand three hundred}')],
     el='<Center y={480}><StoreDots at={0.05} from={75} to={63} goneAt={0.15} aAt={@{close to seventy-five hundred}} cols={15} cell={70} /></Center>' + src("QSR Magazine · PMQ", "0.4")),
dict(start="If you want to see which chain gets the bill next", stock=K("door-sign-turn"), alt=(K("closed-sign"), "Every week"), sfx=[('ding:0.25', '@{subscribe}')],
     el='<Subscribe6 at={@{subscribe}} />' + plate("EVERY WEEK · ONE FAMOUS NAME · LINE BY LINE", "@{Every week}", y=880, size=34, color="C6.accent")),

# ======================= PART 5 · ПРОДАНО =======================
dict(start="So in November 2025, Pizza Hut's owner", tag=C5, hard=True, stock=K("documents"), alt=(K("calendar"), "By September 1st"), sfx=[('ep06-whoosh:0.2', '0.05'), ('ep06-stamp:0.3', '@{the deal was done}')],
     el=plate("NOV 2025 · YUM PUTS A SALE ON THE TABLE", "@{made it official}", y=880, size=38, out="@{By September 1st}") +
        plate("SEPT 1, 2026 · DEAL DONE", "@{By September 1st}", y=880, size=46, color="C6.accent")),
dict(start="A private equity firm called LongRange", sfx=[('t02-paper:0.3', '0.05'), ('ep06-kaching:0.3', '@{one point five billion}'), ('ep06-pop:0.25', '@{one point two}')],
     el=doc("foxb-sale", [("approximately $1.5 billion", "one point five billion"), ("roughly $1.2 billion", "one point two")], source="FOX BUSINESS · 2026", inset="foxb-sale-top",
            fb='<Center x={620} y={440}><BigNum at={@{one point five billion}} size={170} color={C6.money} label="LONGRANGE · OUTSIDE MAINLAND CHINA">~$1.5B</BigNum></Center><Center x={1320} y={440}><BigNum at={@{one point two}} size={170} label="YUM CHINA · CHINA BUSINESS">~$1.2B</BigNum></Center>' + src("Fox Business · Yum! Brands", "0.4"))),
dict(start="Now remember that number from 1977", dim=0.0, sfx=[('ep06-pop:0.25', '@{Three hundred million}'), ('ep06-counter:0.35', '@{about one point six billion}')],
     el=plate("REMEMBER 1977?", "0.1", y=200, size=40, color="C6.accent") + '<Center x={620} y={440}><BigNum at={@{Three hundred million}} size={190} color={C6.money} label="PEPSICO · 1977">$300M</BigNum></Center>' +
        '<Center x={1320} y={440}><BigNum at={@{about one point six billion}} size={190} color={C6.accent} label="SAME MONEY · TODAY">≈$1.6B</BigNum></Center>' + src("Our calculation · BLS CPI-U", "@{about one point six billion}")),
dict(start="Almost fifty years", stock=K("wm-night-westampton"), sfx=[('ep06-counter:0.3', '@{nearly twenty thousand}')],
     el=plate("~4,000 → NEARLY 20,000 RESTAURANTS WORLDWIDE", "@{From four thousand}", y=880, size=40, color="C6.accent") + PH("Famartin · CC BY-SA 4.0")),
dict(start="And in today's money, everything outside China", dim=0.0, sfx=[('ep06-coin:0.3', '0.1'), ('ep06-stamp:0.3', '@{Slightly less}')],
     el='<Center y={500}><MoneyStacks at={0.1} a={{ label: "PEPSI PAID · 1977", value: "≈$1.6B", h: 1.0, sub: "IN TODAY\'S MONEY" }} b={{ label: "SOLD · 2026", value: "~$1.5B", h: 0.94, sub: "OUTSIDE MAINLAND CHINA", at: @{sold for about} }} H={440} /></Center>' +
        plate("SLIGHTLY LESS, ACTUALLY.", "@{Slightly less}", y=1010, size=36, color="C6.accent")),
dict(start="And Yum? On its books", sfx=[('t02-paper:0.3', '0.05'), ('ep06-kaching:0.3', '@{one point seven billion}')],
     el=doc("yum-q3", [("pre-tax gain of approximately $1.7 billion", "one point seven billion")], source="YUM! BRANDS · Q3 2026 RESULTS",
            fb='<Center y={440}><BigNum at={@{one point seven billion}} size={220} color={C6.money} label="YUM\'S PRE-TAX ACCOUNTING GAIN">$1.7B</BigNum></Center>')),
dict(start="When the deal was announced, Yum's stock", stock=K("stacking-bills"), sfx=[('rise:0.25', '@{three and a half percent}')],
     el=plate("YUM STOCK: UP AS MUCH AS 3.5% ON THE NEWS", "@{three and a half percent}", y=880, size=40, color="C6.money", out="@{Wall Street didn't}") +
        plate("WALL STREET DIDN'T MOURN THE RED ROOF", "@{Wall Street didn't}", y=880, size=40) + src("Bloomberg · via Spokesman-Review", "0.4")),
dict(start="And what did the buyer say", sfx=[('t02-paper:0.3', '0.05'), ('ep06-pop:0.25', '@{rich heritage}')],
     el=doc("wapo-cost", [("rich heritage and a loyal customer base", "rich heritage")], source="WASHINGTON POST · VIA SPOKESMAN-REVIEW", inset=None,
            fb=quote("“…a rich heritage and a loyal customer base.”", "LONGRANGE CAPITAL", at="@{rich heritage}", size=84))),
dict(start="The heritage is the red roof", stock=K("wm-elko"), alt=(K("wm-classic-kilmarnock"), "The same red roof"), sfx=[],
     el=plate("THE SAME RED ROOF THEY SPENT YEARS WALKING AWAY FROM", "@{The same red roof}", y=880, size=36, color="C6.accent") + PH("Famartin · Aaron F. Stone · CC BY-SA")),
dict(start="About ten weeks after the sale closed", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("nrn-carney-top", [("Dan Carney has died", "Dan Carney died")], source="NATION'S RESTAURANT NEWS · NOV 2026", inset=None, zoom=0.75,
            fb=plate("NOV 13, 2026 · DAN CARNEY, 95", "@{Dan Carney died}", y=880, size=44)) +
        plate("NOV 13, 2026 · DAN CARNEY · 95", "@{He was ninety-five}", y=990, size=34)),
dict(start="He was there for the start", stock=K("wm-first-wichita"), alt=(K("wm-randomretail"), "The biggest pizza chain"), sfx=[('ep06-coin:0.25', '@{The six hundred dollars}')],
     el=plate("$600", "@{The six hundred dollars}", y=880, size=56, color="C6.money", out="@{The first red roof}") +
        plate("THE FIRST PIZZA HUT · 1958", "@{The first red roof}", y=880, size=44, out="@{The biggest pizza chain}") +
        plate("THE BIGGEST PIZZA CHAIN IN THE WORLD", "@{The biggest pizza chain}", y=880, size=40)),
dict(start="And he lived to see most of it sell", stock=K("wm-former-fortvalley"), alt=(K("wm-closed-elkhart"), "in today's money"), sfx=[],
     el=plate("SOLD FOR ABOUT WHAT PEPSI PAID IN 1977 · IN TODAY'S MONEY", "0.3", y=880, size=34, color="C6.accent") + PH("Michael Rivera · Bugsfroms (former Pizza Huts)")),

# ======================= PART 6 · ДОРОГА НАЗАД =======================
dict(start="But here's the part the spreadsheet missed", tag=C6x, hard=True, stock=K("wm-classic-kilmarnock"), sfx=[('ep06-whoosh:0.2', '0.05'), ('rise:0.3', '0.3')],
     el=plate("THE PART THE SPREADSHEET MISSED", "0.2", y=880, size=44, color="C6.accent")),
dict(start="Tim Sparks runs ninety-four Pizza Huts", stock=K("live-fox-sparks"), clean=True, sfx=[],
     el=BAND + plate("TIM SPARKS · FRANCHISEE · 94 PIZZA HUTS", "0.1", y=960, size=40, color="C6.accent") + src("Footage: Fox News · 2026", "0.3")),
dict(start="For about nine years now", stock=K("live-cbs-aerial"), clean=True, alt=(K("wm-classic-kilmarnock"), "He's been turning them back"), sfx=[('ding:0.25', "@{He's been turning them back}")],
     el=src("Footage: CBS News · 2026", "0.3") + plate("HE'S BEEN TURNING THEM BACK", "@{He's been turning them back}", y=880, size=44, color="C6.accent")),
dict(start="Thirty-eight so far", sfx=[('t02-paper:0.3', '0.05'), ('ep06-counter:0.3', '@{Thirty-eight so far}')],
     el=doc("wapo-sparks", [("38 of the 94 restaurants", "Thirty-eight so far")], source="WASHINGTON POST · VIA SPOKESMAN-REVIEW", zoom=0.85,
            fb='<Center y={440}><BigNum at={0.1} size={220} label="OF HIS 94 · TURNED BACK">38</BigNum></Center>')),
dict(start="Red roof. Checkered tablecloths.", stock=K("live-cbs-interior"), clean=True, sfx=[],
     el=src("Footage: CBS News · 2026", "0.3")),
dict(start="A classic makeover costs him", dim=0.0, sfx=[('ep06-kaching:0.25', '@{ninety to ninety-five thousand}'), ('ep06-kaching:0.25', '@{two hundred fifty to three hundred}'), ('ding:0.3', '@{the cheap option}')],
     el='<Center y={420}><TwoBars at={0.1} h={330} a={{ label: "CLASSIC MAKEOVER", value: "$90–95K", v: 92.5, color: C6.money }} b={{ label: "STANDARD REMODEL", value: "$250–300K", v: 275, color: C6.loss, at: @{two hundred fifty to three hundred} }} /></Center>' +
        plate("WHAT PEOPLE ASK FOR IS ALSO THE CHEAP OPTION", "@{the cheap option}", y=1000, size=34, color="C6.accent") + src("Washington Post · via Spokesman-Review", "0.4")),
dict(start="His own explanation is one sentence", sfx=[('t02-paper:0.3', '0.05'), ('ep06-pop:0.25', '@{lost our way}')],
     el=doc("wapo-lost", [("kind of lost our way", "kind of lost our way")], source="WASHINGTON POST · TIM SPARKS", inset=None,
            fb=quote("“I think that we kind of lost our way.”", "TIM SPARKS · FRANCHISEE, 94 PIZZA HUTS", at="0.3", size=88))),
dict(start="And here's the kicker", stock=K("wm-stuffed-box"), alt=(K("wm-elko-night"), "Pizza Hut's own chief brand officer"), sfx=[],
     el=plate("2019 · THE OLD RED-ROOF LOGO COMES BACK", "0.3", y=880, size=40, color="C6.accent") + PH("Famartin · CC BY-SA 4.0")),
dict(start="We should never have lost sight", sfx=[('t02-paper:0.3', '0.05'), ('ep06-pop:0.25', '@{never have lost sight}')],
     el=doc("wapo-logo", [("should never have lost sight", "never have lost sight")], source="WASHINGTON POST · PIZZA HUT CHIEF BRAND OFFICER, 2019", inset=None,
            fb=quote("“We should never have lost sight of where we came from.”", "PIZZA HUT CHIEF BRAND OFFICER · 2019", at="0.2", size=78))),
dict(start="They put the roof back on the logo", stock=K("wm-former-monticello"), sfx=[('ep06-stamp:0.3', '@{And kept taking it off}')],
     el=plate("THE ROOF: BACK ON THE LOGO", "0.1", y=880, size=44, out="@{And kept taking it off}") +
        plate("…AND OFF THE BUILDINGS", "@{And kept taking it off}", y=880, size=48, color="C6.accent") + PH("Michael Rivera · CC BY-SA (a former Pizza Hut)")),
dict(start="So until the rest of the chain finds", dim=0.0, sfx=[('ding:0.25', '@{Pick it up yourself}'), ('ding:0.25', '@{tip the driver separately}'), ('ding:0.25', '@{The fee is not the tip}'), ('ding:0.3', '@{compare the total}')],
     el='''<Center y={560}><div style={{ scale: "1.45" }}><Checklist w={1000} items={[{ text: "Pick it up yourself when you can", at: @{Pick it up yourself} }, { text: "Delivery? Tip the driver separately", at: @{tip the driver separately} }, { text: "The fee is NOT the tip", at: @{The fee is not the tip} }, { text: "Compare the TOTAL at checkout, not the menu price", at: @{compare the total} }]} /></div></Center>''' +
        plate("HOW YOU DON'T GET PLAYED", "0.1", y=150, size=36, color="C6.accent")),
dict(start="Pizza Hut sold you that booth", stock=K("empty-table-high"), alt=(K("wm-interior-westampton"), "Then it decided"), sfx=[],
     el=plate("40 YEARS OF THE BOOTH", "0.2", y=880, size=44, out="@{Then it decided}") + plate("THEN IT DECIDED YOU DIDN'T NEED IT", "@{Then it decided}", y=880, size=42)),
dict(start="Tim Sparks is betting you still do", stock=K("wm-hillsboro"), sfx=[('rise:0.3', '0.1')],
     el=plate("TIM SPARKS IS BETTING YOU STILL DO", "0.2", y=880, size=44, color="C6.accent") + PH("M.O. Stevens · CC BY-SA")),
dict(start="When was the last time you sat", dim=0.0, end_pad=5.0, sfx=[('ding:0.3', '@{Tell me in the comments}')],
     el='<Center y={440}><Words text="When was the last time you sat in a red booth?" at={0.1} size={92} maxW={1500} hl={["red", "booth?"]} /></Center>' +
        plate("TELL ME IN THE COMMENTS ↓", "@{Tell me in the comments}", y=720, size=40, color="C6.accent")),
]

# музыка по главам (Фонотека YouTube, указание автора не требуется)
EP["music_at"] = [
    ("There used to be a Pizza Hut", "audio/t12/music-c1-open.mp3", 0.08),
    ("It started in 1958", "audio/t12/music-c2-redroof.mp3", 0.10),
    ("Then the accountants did the math", "audio/t12/music-c3-box.mp3", 0.12),
    ("And once Pizza Hut became just a box", "audio/t12/music-c4-slide.mp3", 0.075),
    ("So in November 2025, Pizza Hut's owner", "audio/t12/music-c5-sold.mp3", 0.09),
    ("But here's the part the spreadsheet missed", "audio/t12/music-c6-back.mp3", 0.09),
]

# урок T09/T10: графическим сценам — медленный свет фона (Drift), иначе неподвижность >3 с
for _sc in S:
    if not _sc.get("stock") and "<Evidence" not in _sc.get("el", ""):
        _sc["el"] = "<Drift>" + _sc["el"] + "</Drift>"
