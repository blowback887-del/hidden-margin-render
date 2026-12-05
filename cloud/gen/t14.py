# T14 «Red Lobster Got Greedy. Now It's Paying the Price.» — 14-й ролик They Saw You Coming (план сцен 05.12.2026).
# Окраска: детектив-драма с сухой сатирой — «кто на самом деле забрал деньги».
# Серия «жадная сеть» (образец — Mr. Company): живые кадры сети 60–70 %, сток только связка.
# Визуальная идея (своя): ЛОТ АУКЦИОНА (src/brand/t14.tsx: LotCard). Хук: опись ресторана → WINNER TAKES ALL → ставка «несколько тысяч».
#   PART 3: тот же лот, но в нём «земля под 500 ресторанами» → SOLD $1.5B. Финал: лот возвращается, WINNER — «NOT YOU».
#   Сквозной образ — счётчик аренды (RentMeter). Отличие от T13 (карточка лояльности), T12 (бланк официантки).
# Начало: холодный вход — реальные фото лотов аукциона (WISN) → опись → WINNER TAKES ALL (News 6) → закрытые двери →
#   ЖИВОЙ Рамон Гарсия (WKBW, со звуком) → ЖИВАЯ Наоми (TikTok) → «несколько тысяч» → все винят креветки → «здание продал кто-то другой».
# Живые куски со звуком (правило 05.12.2026): голос раздвигается (EP["inserts"]), между кусками всегда наш голос.
#   1 Гарсия (WKBW) · 2 Наоми (TikTok) · 3 TikTok «Endless Shrimp» (через Inside Edition) · 4 финдиректор Thai Union (через WSJ) ·
#   5 Джессика Богуски (FOX31) · 6 Southerland — видео нет, цитата из газеты (PaperQuote).
# Нарастание: аукцион → 1968 тепло (реклама 1977) → 2014 продажа земли, аренда → поставщик креветок стал хозяином →
#   иск (только как обвинение, плашка весь блок) → кто заплатил (зарплаты, Гастон, Таллахасси) → креветки вернулись дороже → три признака.
# Под ТВ и зрителя 55+: одна цифра на кадр, цифра держится ≥ 3 с, суммы крупно.
# Fortune 2026 на сервере размыт пейволлом — цифры иска показаны нашей графикой с подписью источника (урок T13).
import json, os
from evid import ev

EP = dict(
    comp="T14RedLobster",
    words="src/videos/t14-redlobster-words.json",
    text="cloud/voice/t14-text",
    parts=6,
    broll="cloud/broll/t14.json",
    audio="audio/t14-voiceover.mp3",
    voice_vol=0.9,
    brand=["t03", "t12", "t14"],
    music=[],
    lens={},
    inserts=[
        dict(before="One server in another state", dur=12.3),
        dict(before="One winning bidder got", dur=12.5),
        dict(before="And America showed up hungry", dur=10.8),
        dict(before="So a restaurant was paying", dur=4.3),
        dict(before="The court papers show", dur=16.5),
        dict(before="They gave it a chance", dur=5.2),
    ],
)
_R = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
_clips = json.load(open(f"{_R}/cloud/broll/t14.json"))["clips"]
_names = [c["name"].split("-", 1)[1] for c in _clips]
K = lambda name: _names.index(name) + 1
_l = os.path.join(os.path.dirname(__file__), "t14-lens.json")
if os.path.exists(_l): EP["lens"] = {int(k): v for k, v in json.load(open(_l)).items()}

C2, C3, C4, C5, C6x = (2, "Who Owned the Floor"), (3, "The Shrimp Owner"), (4, "The Lawsuit"), (5, "Who Paid"), (6, "Don't Pay Their Rent")
_EVD = f"{_R}/public/evidence/t14"


def has(name, phrase=None):
    p = f"{_EVD}/{name}.json"
    if not os.path.exists(p): return False
    return phrase is None or phrase in json.load(open(p)).get("finds", {})


def doc(name, marks=(), source=None, fb="", **kw):
    """улика, если скачалась и фразы найдены; иначе запасной el (fb)"""
    if not has(name) or any(not has(name, d) for d, _ in marks): return fb
    kw.setdefault("zoom", 0.9)
    return ev("t14", name, marks=list(marks), source=source, **kw)


def plate(text, at, y=880, x=960, size=40, color="C6.ink", out=None):
    o = f" out={{{out}}}" if out else ""
    return f'<Center x={{{x}}} y={{{y}}}><In at={{{at}}}{o} from="fade"><Plate6 at={{{at}}}><Label6 at={{{at}}} size={{{size}}} color={{{color}}}>{text}</Label6></Plate6></In></Center>'


def src(text, at="0.3"):
    return f"<Source6 at={{{at}}}>{text}</Source6>"


def big(value, label, at="0.1", color="C6.accent", size=230, y=440):
    return f'<Center y={{{y}}}><BigNum at={{{at}}} size={{{size}}} color={{{color}}} label="{label}">{value}</BigNum></Center>'


def words(text, at="0.1", size=88, hl=None, y=470):
    return f'<Center y={{{y}}}><Words text={json.dumps(text)} at={{{at}}} size={{{size}}} maxW={{1500}} hl={{{json.dumps(hl or [])}}} /></Center>'


def lot(items, at="0.05", bid=None, bidAt=None, stampAt=None, stamp=None, winner=None, winnerAt=None, lotno="LOT 0417", place=None, y=520):
    it = ", ".join(f'{{ text: "{t}", at: {a} }}' for t, a in items)
    a = f' bid="{bid}" bidAt={{{bidAt}}}' if bid else ""
    a += f" stampAt={{{stampAt}}}" if stampAt else ""
    a += f' stamp="{stamp}"' if stamp else ""
    a += f' winner="{winner}" winnerAt={{{winnerAt}}}' if winner else ""
    a += f' place="{place}"' if place else ""
    return f'<Center y={{{y}}}><LotCard at={{{at}}} lot="{lotno}" items={{[{it}]}}{a} /></Center>'


def live(file, dur, who=None, role=None, srcl=None, vertical=False, vol=1.0):
    a = f' who="{who}"' if who else ""
    a += f' role="{role}"' if role else ""
    a += f' src="{srcl}"' if srcl else ""
    a += " vertical" if vertical else ""
    return f'<LiveClip file="broll/t14live/{file}.mp4" from={{0}} dur={{{dur}}} vol={{{vol}}}{a} />'


ALLEG = "<AllegBadge />"
FORT = "Creditors' lawsuit (May 2026), as reported by Fortune · Oct 2026"
PH = lambda who: src(f"Footage: {who}", "0.3")
AD77 = "Footage: Red Lobster TV ad · 1977"

S = [
# ======================= PART 1 · ХОЛОДНЫЙ ВХОД =======================
dict(start="May 2024", stock=K("live-wisn-lots"), clean=True, sfx=[],
     el=plate("MAY 2024 · ONLINE AUCTION", "0.2", y=900, size=40, color="C6.accent") + PH("WISN 12 News (auction listing photos)")),
dict(start="Not a gift card", dim=0.0, sfx=[('t02-paper:0.3', '0.05'), ('ep06-stamp:0.35', '@{Winner takes all}')],
     el=lot([("OVENS", "@{The ovens}"), ("FRIDGES", "@{the fridges}"), ("FURNITURE", "@{the furniture}"), ("THE LOBSTER TANK", "@{And the lobster tank}")],
            stampAt="@{Winner takes all}")),
dict(start="Bidding closes Thursday", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("co-winner", [("WINNER TAKES ALL", "Bidding closes Thursday")], source="NEWS 6 CLICKORLANDO · MAY 13, 2024", zoom=0.75,
            fb=plate("BIDDING CLOSES THURSDAY · 2:30 PM", "0.1", y=880, size=44))),
dict(start="With almost no warning", stock=K("live-wisn-ext"), alt=(K("live-wgrz-ext"), "about fifty"), sfx=[('ep06-stamp:0.3', '@{about fifty}')],
     el=plate("~50 RESTAURANTS · CLOSED OVERNIGHT", "@{about fifty}", y=880, size=46, color="C6.loss") + PH("WISN 12 News · WGRZ-TV")),
dict(start="Customers got a paper sign", stock=K("live-door-closed"), clean=True, sfx=[('t02-paper:0.25', '0.2')],
     el=PH("WKBW 7 News Buffalo · May 13, 2024")),
dict(start="The people who worked there", stock=K("live-lockbox"), alt=(K("live-maps-closed"), "Or an app notification"), sfx=[('ep06-pop:0.25', '@{Or an app notification}')],
     el=PH("WKBW 7 News Buffalo")),
dict(live=0, el=live("garcia", 11.9, who="RAMON GARCIA", role="RED LOBSTER EMPLOYEE · HAMBURG, NY", srcl="WKBW 7 NEWS BUFFALO · MAY 2024")),
dict(start="One server in another state", stock=K("live-abc-diners"), alt=[(K("live-fox31-hours"), "Then a phone call")], sfx=[],
     el=plate("MOTHER'S DAY · BUSY SHIFT", "@{had just worked}", y=880, size=42, out="@{Then a phone call}") + PH("ABC News · FOX31 Denver")),
dict(live=1, el=live("naomi", 12.1, who="NAOMI", role="RED LOBSTER SERVER", srcl="TIKTOK @NAOMIJAAEE · MAY 2024", vertical=True)),
dict(start="One winning bidder got", stock=K("live-wisn-laptop"), alt=(K("live-dumpster-ny"), "of a whole restaurant"), sfx=[],
     el=PH("WISN 12 News · WKBW")),
dict(start="For just several thousand dollars", dim=0.0, sfx=[('ep06-kaching:0.3', '@{several thousand dollars}')],
     el=lot([("OVENS", "0.05"), ("FRIDGES", "0.05"), ("FURNITURE", "0.05"), ("THE LOBSTER TANK", "0.05")], stampAt="0.05",
            bid="SEVERAL THOUSAND", bidAt="@{several thousand dollars}") + src("NPR · May 2024", "0.4")),
dict(start="Everybody thinks they know why", stock=K("live-adbd-title"), clean=True, alt=(K("live-adbd-shrimp"), "Twenty bucks"), sfx=[],
     el=plate("$20 · ALL THE SHRIMP YOU CAN EAT", "@{Twenty bucks}", y=880, size=44, color="C6.accent") + PH("Red Lobster TV ad")),
dict(start="The internet turned it into a joke", stock=K("live-stonie-eat"), alt=(K("live-yacht-shrimp"), "into a joke"), sfx=[],
     el=PH("Matt Stonie · sir yacht (YouTube)")),
dict(start="But the shrimp didn't sell the building", stock=K("live-fox31-ext2"), alt=(K("live-ab-building"), "Somebody else did"), sfx=[('impact:0.3', '@{Somebody else did}')],
     el=plate("SOMEBODY ELSE DID.", "@{Somebody else did}", y=880, size=52, color="C6.accent") + PH("FOX31 Denver · lyd wetzel (YouTube)")),
dict(start="And the man who pushed", stock=K("live-ad23-20"), clean=True, alt=(K("live-gma-endless"), "A lawsuit says"), sfx=[],
     el=plate("A LAWSUIT SAYS HE HAD A REASON", "@{A lawsuit says}", y=880, size=44) + PH("Red Lobster TV ad · 2023 · Good Morning America")),

# ======================= PART 2 · 1968 → 2014 =======================
dict(start="It started in 1968", tag=C2, hard=True, stock=K("live-lk-arch1"), archive=True, alt=(K("live-lk-arch2"), "Steak and lobster"), sfx=[('ep06-whoosh:0.2', '0.05')],
     el=plate("LAKELAND, FLORIDA · 1968", "0.3", y=880, size=42, out="@{Steak and lobster}") +
        plate("STEAK & LOBSTER · $2.95", "@{Steak and lobster}", y=880, size=50, color="C6.accent") + PH("10 Tampa Bay News (archive photo)")),
dict(start="Maybe you were there later", stock=K("live-ad77b-family"), clean=True, alt=(K("live-ad77-kid"), "The anniversary"), sfx=[],
     el=src(AD77, "0.3")),
dict(start="The biscuits you ate", stock=K("live-ad77b-kid"), clean=True, sfx=[],
     el=src(AD77, "0.3")),
dict(start="Sixty-four million guests a year", stock=K("live-ad77-ext"), alt=(K("live-ad77-inside"), "America's biggest seafood chain"), sfx=[('ep06-counter:0.3', '0.1')],
     el=plate("64,000,000 GUESTS A YEAR", "0.1", y=880, size=50, color="C6.accent", out="@{America's biggest}") +
        plate("AMERICA'S BIGGEST SEAFOOD CHAIN", "@{America's biggest}", y=880, size=46) + src(AD77, "0.3")),
dict(start="A place like that", stock=K("live-ad77-end"), clean=True, alt=(K("live-ab-roof"), "does not fall apart"), sfx=[],
     el=src(AD77 + " · lyd wetzel (YouTube)", "0.3")),
dict(start="May 2014", stock=K("s-nyse"), alt=(K("s-wallst"), "Golden Gate Capital"), sfx=[],
     el=plate("MAY 2014 · SOLD TO PRIVATE EQUITY", "0.2", y=880, size=42, out="@{Golden Gate Capital}") +
        plate("GOLDEN GATE CAPITAL · SAN FRANCISCO", "@{Golden Gate Capital}", y=880, size=42, color="C6.accent") + src("ILLUSTRATIVE FOOTAGE", "0.3")),
dict(start="Price: two point one billion", dim=0.0, sfx=[('impact:0.3', '@{two point one billion}')],
     el=big("$2.1B", "THE PRICE · MAY 2014", at="0.1") + src("SEC filing · NBC News", "0.4")),
dict(start="They called it an exceptionally strong brand", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("nbc-brand", [("exceptionally strong brand", "exceptionally strong brand")], source="NBC NEWS · 2024",
            fb=words("“an exceptionally strong brand”", hl=["strong"]))),
dict(start="And then they did something", stock=K("live-wsj-ext"), sfx=[],
     el=PH("The Wall Street Journal")),
dict(start="The land under five hundred restaurants", dim=0.0, sfx=[('ep06-stamp:0.35', '@{Sold}'), ('ep06-kaching:0.3', '@{one and a half billion}')],
     el=lot([("THE LAND UNDER 500 RESTAURANTS", "0.1")], lotno="LOT 2014", place="RED LOBSTER · REAL ESTATE", stamp="SOLD", stampAt="@{Sold}",
            bid="$1.5 BILLION", bidAt="@{one and a half billion}")),
dict(start="And that money didn't go back", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("nbc-land", [("$1.5 billion", "It helped pay for buying")], source="NBC NEWS · 2024",
            fb=words("The money paid for buying Red Lobster.", hl=["buying"]))),
dict(start="Think about it like this", stock=K("s-grandma-porch"), alt=(K("s-signing"), "then you sell the house"), sfx=[],
     el=plate("YOU BUY GRANDMA'S HOUSE", "@{You buy your grandmother's}", y=880, size=44, out="@{then you sell the house}") +
        plate("…THEN SELL IT TO PAY FOR IT", "@{then you sell the house}", y=880, size=44, color="C6.accent") + src("ILLUSTRATIVE FOOTAGE", "0.3")),
dict(start="And now grandma pays rent", stock=K("s-keys"), sfx=[('ep06-pop:0.25', '0.2')],
     el=plate("NOW GRANDMA PAYS RENT", "0.1", y=880, size=50, color="C6.loss", out="@{For decades}") +
        plate("FOR DECADES", "@{For decades}", y=880, size=50, color="C6.loss") + src("ILLUSTRATIVE FOOTAGE", "0.3")),
dict(start="Red Lobster didn't own the floor", stock=K("live-cnn-seafood"), sfx=[('impact:0.25', '@{the floor}')],
     el=plate("THE FLOOR UNDER YOUR TABLE · RENTED", "@{the floor}", y=880, size=44, color="C6.accent") + PH("CNN")),
dict(start="By 2023, the rent was", dim=0.0, sfx=[('ep06-counter:0.3', '@{two hundred million}'), ('tick:0.3', '@{into the 2040s}')],
     el='<Center y={500}><RentMeter at={0.1} upAt={@{going up two percent}} yearsAt={@{into the 2040s}} /></Center>' + src("NBC News · Fortune · later years: our calculation at +2%/yr", "0.4")),
dict(start="In bankruptcy court", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("tibus-leases", [("priced above market rates", "priced above market rates")], source="BANKRUPTCY DECLARATION · MAY 2024", inset="tibus-cover",
            fb=words("“priced above market rates”", hl=["above"]))),
dict(start="So who covers that", stock=K("live-wgrz-decor"), sfx=[],
     el=PH("WGRZ-TV")),
dict(start="In 2000, a typical Red Lobster", dim=0.0, sfx=[('ep06-pop:0.25', '@{By 2019}'), ('impact:0.3', '@{Half the people}')],
     el='<Center y={430}><TagPair a={{ price: "~4,000", year: "2000", sub: "GUESTS A WEEK · ~$15 EACH" }} b={{ price: "~2,000", year: "2019", sub: "GUESTS A WEEK · ~$25 EACH", at: @{By 2019} }} note="HALF THE PEOPLE · BIGGER CHECKS" noteAt={@{Half the people}} /></Center>' +
        src("Fortune · Oct 2026 (typical restaurant, per week)", "0.4")),
dict(start="You can guess who covered the rent", stock=K("live-ie-tsq"), sfx=[],
     el=PH("Inside Edition")),
dict(start="Quick thing", stock=K("live-kwwl-doors"), alt=[(K("live-wisn-sign"), "If you're tired"), (K("live-kwwl-ext"), "Every week")], sfx=[('ep06-pop:0.25', '@{hit subscribe}')],
     el='<Subscribe6 at={@{hit subscribe}} />' + plate("A NEW GREEDY CHAIN EVERY WEEK", "@{Every week}", y=880, size=40, color="C6.accent") + PH("KWWL 7")),

# ======================= PART 3 · ПОСТАВЩИК СТАЛ ХОЗЯИНОМ =======================
dict(start="Now here's where it gets strange", tag=C3, hard=True, stock=K("live-wsj-fryer"), alt=[(K("live-wsj-factory"), "In 2016"), (K("live-cnn-kitchen"), "buys a piece")], sfx=[('ep06-whoosh:0.2', '0.05')],
     el=plate("THAI UNION · SEAFOOD SUPPLIER", "@{called Thai Union}", y=880, size=44, color="C6.accent") + PH("The Wall Street Journal")),
dict(start="Thai Union is the company", stock=K("live-wsj-thaiceo"), alt=(K("s-fryer"), "selling Red Lobster its shrimp"), sfx=[],
     el=plate("CHICKEN OF THE SEA", "@{Chicken of the Sea}", y=880, size=44, out="@{selling Red Lobster}") +
        plate("…AND RED LOBSTER'S SHRIMP SUPPLIER", "@{selling Red Lobster}", y=880, size=42, color="C6.accent") + PH("The Wall Street Journal")),
dict(start="In 2020, Golden Gate cashes out", stock=K("live-gma-sign"), alt=(K("live-cnn-ext"), "takes control"), sfx=[('ep06-stamp:0.3', '@{takes control}')],
     el=plate("2020 · THAI UNION TAKES CONTROL", "@{takes control}", y=880, size=46, color="C6.accent") + PH("Good Morning America · CNN")),
dict(start="So now the company that sells the shrimp", dim=0.0, sfx=[('impact:0.3', '@{owns the restaurant}')],
     el=plate("SO NOW…", "0.05", y=170, size=40, color="C6.accent") + words("The company that SELLS the shrimp now OWNS the restaurant that BUYS it.", at="0.1", size=84, hl=["SELLS", "OWNS", "BUYS"]) +
        plate("HOLD ON TO THAT.", "@{Hold on to that}", y=860, size=42, color="C6.accent")),
dict(start="2023. For about twenty years", stock=K("live-adbd-shrimp"), clean=True, alt=[(K("live-ad23-20"), "Now it becomes permanent"), (K("live-ad23-end"), "All day")], sfx=[('ep06-kaching:0.3', '@{Twenty dollars}')],
     el=plate("2023 · ENDLESS SHRIMP GOES PERMANENT", "@{permanent}", y=880, size=42, out="@{Twenty dollars}") +
        plate("$20 · ALL DAY, EVERY DAY", "@{Twenty dollars}", y=880, size=52, color="C6.accent") + PH("Red Lobster TV ads")),
dict(live=2, el=live("ie-shrimp", 10.5, who="THE ENDLESS SHRIMP CHALLENGE", role="TIKTOK · 2023–24", srcl="VIA INSIDE EDITION")),
dict(start="And America showed up hungry", stock=K("live-ie-plates"), alt=(K("live-abc-diners"), "Demand ran"), sfx=[],
     el=plate("DEMAND: ABOUT 2× WHAT THEY EXPECTED", "@{about twice}", y=880, size=44, color="C6.accent") + PH("Inside Edition · ABC News")),
dict(start="Red Lobster lost eleven million", dim=0.0, sfx=[('ep06-stamp:0.3', '@{eleven million}'), ('ep06-stamp:0.3', '@{twelve and a half}')],
     el=plate("LOSSES ON ENDLESS SHRIMP", "0.05", y=170, size=40, color="C6.accent") + '<Center y={500}><Row gap={120}>' +
        '<BigNum at={@{eleven million}} size={190} color={C6.loss} label="Q3 2023">−$11M</BigNum>' +
        '<BigNum at={@{twelve and a half}} size={190} color={C6.loss} label="Q4 2023">−$12.5M</BigNum></Row></Center>' +
        src("Fortune · Thai Union filings", "0.4")),
dict(start="Even Thai Union's own finance chief", stock=K("live-cnn-kitchen"), alt=(K("live-wsj-fryer"), "told investors"), sfx=[],
     el=PH("CNN · The Wall Street Journal")),
dict(live=3, el=live("wsj-cfo", 3.9, srcl="THAI UNION CFO · VIA THE WALL STREET JOURNAL")),
dict(start="So a restaurant was paying", stock=K("live-wsj-ues"), alt=[(K("live-adsf-fried"), "which sounds like"), (K("live-ab2-notice"), "A lawsuit says")], sfx=[('ep06-pop:0.25', '@{A lawsuit says}')],
     el=plate("PAYING TO GIVE IT AWAY · BOUGHT FROM ITS OWNER", "@{bought from its own owner}", y=880, size=38, out="@{A lawsuit says}") +
        plate("A LAWSUIT SAYS: IT WAS A PLAN", "@{A lawsuit says}", y=880, size=46, color="C6.accent") + PH("The Wall Street Journal · Red Lobster ad · GRM Adventures")),

# ======================= PART 4 · ИСК (только как обвинение) =======================
dict(start="In May 2026, the people still owed", tag=C4, hard=True, sfx=[('ep06-whoosh:0.2', '0.05'), ('t02-paper:0.3', '0.1')],
     el=doc("f26-top", [], source="FORTUNE · OCT 2026", zoom=0.7, fb="") +
        plate("MAY 2026 · CREDITORS SUE", "0.3", y=150, size=44, out="@{They're suing}") +
        plate("SUED: THAI UNION + FORMER EXECUTIVES", "@{They're suing}", y=150, size=40, out="@{Paul Kenny}") +
        plate("INCLUDING PAUL KENNY · CEO IN 2023", "@{Paul Kenny}", y=150, size=42, color="C6.accent")),
dict(start="These are allegations", dim=0.0, sfx=[('ep06-stamp:0.3', '0.1')],
     el=words("These are ALLEGATIONS. Thai Union DENIES them.", at="0.1", size=86, hl=["ALLEGATIONS.", "DENIES"]) +
        plate("THE LAWSUIT'S STORY:", "@{But here's the story}", y=860, size=40, color="C6.accent")),
dict(start="The suit says Kenny wanted", dim=0.0, sfx=[('ep06-kaching:0.3', '@{twenty dollars}'), ('impact:0.3', '@{magic number}')],
     el=ALLEG + big("$20", "THE “MAGIC NUMBER”", at="0.1", color="C6.accent") + src(FORT, "0.4")),
dict(start="People inside objected", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("tibus-ues", [("significant pushback", "objected, loudly")], source="EARLIER: RED LOBSTER BANKRUPTCY DECLARATION · MAY 2024", inset="tibus-cover",
            fb=words("Objections were overruled.", hl=["overruled."]))),
dict(start="Then, the lawsuit says", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("tibus-quality", [("quality review", "quality review")], source="SAME CLAIM, EARLIER: RED LOBSTER BANKRUPTCY DECLARATION · MAY 2024", inset="tibus-cover",
            fb=words("A “quality review” of the shrimp suppliers", hl=["“quality"]))),
dict(start="And Thai Union, the chain's own owner", stock=K("live-adbd-shrimp"), sfx=[('ep06-stamp:0.3', '@{every contract}')],
     el=ALLEG + plate("EVERY BREADED SHRIMP CONTRACT → THAI UNION", "@{every contract}", y=880, size=40, color="C6.accent") + PH("Red Lobster TV ad")),
dict(start="The price of that shrimp per pound", dim=0.0, sfx=[('ep06-pop:0.25', '@{four twenty-seven}'), ('ep06-kaching:0.3', '@{four eighty-three}')],
     el=ALLEG + '<Center y={440}><TagPair a={{ price: "$4.27", year: "BEFORE", sub: "PER POUND" }} b={{ price: "$4.83", year: "AFTER", sub: "PER POUND", at: @{four eighty-three} }} /></Center>' + src(FORT, "0.4")),
dict(start="The lawsuit puts the extra cost", dim=0.0, sfx=[('impact:0.35', '@{thirty-two million}')],
     el=ALLEG + big("$32M", "EXTRA SHRIMP COST · ALLEGED", at="0.1", color="C6.loss") + src(FORT, "0.4")),
dict(start="Thai Union's side", stock=K("live-wsj-factory"), alt=[(K("live-cnn-seafood"), "It put five hundred"), (K("live-wsj-ext"), "Why would it sink")], sfx=[],
     el=plate("THAI UNION: “IT MAKES NO SENSE”", "@{It says the case}", y=880, size=42, out="@{five hundred seventy-five}") +
        plate("$575M INVESTED · SHRIMP DEALS UNDER $33M", "@{five hundred seventy-five}", y=880, size=40, color="C6.accent") + src("Thai Union's response, via Fortune · Oct 2026", "0.3")),
dict(start="Thai Union lost money too", dim=0.0, sfx=[('ep06-stamp:0.3', '@{five hundred thirty million}')],
     el=big("$530M", "THAI UNION WRITE-OFF · JAN 2024", at="0.1", color="C6.loss") + src("Fortune", "0.4")),
dict(start="A court will sort it out", stock=K("live-ab-door"), clean=True, alt=[(K("live-wisn-doors"), "look who paid for it"), (K("live-wisn-dumpster"), "And the people in it")], sfx=[],
     el=plate("TRIAL · 2028", "@{The trial is set}", y=880, size=46, out="@{look who paid}") +
        plate("WHO PAID: THE RESTAURANT — AND ITS PEOPLE", "@{look who paid}", y=880, size=40, color="C6.accent") + PH("lyd wetzel (YouTube) · WISN 12 News")),

# ======================= PART 5 · КТО ЗАПЛАТИЛ =======================
dict(start="Which brings us back", tag=C5, hard=True, stock=K("live-wisn-letters"), alt=[(K("live-dumpster-ny"), "Dozens of restaurants"), (K("live-abc-closed"), "gone without warning")], sfx=[('ep06-whoosh:0.2', '0.05')],
     el=PH("WISN 12 News · WKBW · ABC News")),
dict(start="The following Sunday", sfx=[('t02-paper:0.3', '0.05'), ('ep06-stamp:0.3', '@{a hundred thirty}')],
     el=doc("tibus-cover", [("DECLARATION OF JONATHAN TIBUS", "files for bankruptcy")], source="U.S. BANKRUPTCY COURT · MAY 19, 2024", zoom=0.7,
            fb=plate("CHAPTER 11 · MAY 19, 2024", "0.1", y=880, size=44)) +
        plate("~130 LOCATIONS CLOSED IN ALL", "@{a hundred thirty}", y=880, size=44, color="C6.loss")),
dict(live=4, el=live("boguski", 16.1, who="JESSICA BOGUSKI", role="FORMER RED LOBSTER SERVER · DENVER", srcl="FOX31 DENVER · MAY 2024")),
dict(start="The court papers show", dim=0.0, sfx=[('ep06-stamp:0.3', '@{sixteen point seven}'), ('ep06-pop:0.25', '@{more than twelve million}')],
     el=big("$16.7M", "UNPAID WAGES", at="0.1", color="C6.loss", y=400) +
        plate("+ OVER $12M IN DEFERRED PAY · NEVER PAID", "@{more than twelve million}", y=820, size=40, color="C6.accent") + src("Bankruptcy court papers, via Fortune · Oct 2026", "0.4")),
dict(start="One of those people was Pete Gaston", dim=0.0, sfx=[],
     el=plate("ONE OF THEM", "0.05", y=170, size=40, color="C6.accent") + '<Center y={380}><NameCard6 at={0.1} name="Pete Gaston" role="RETIRED RED LOBSTER VETERAN" /></Center>' + big("42 YEARS", "WITH THE COMPANY", at="@{Forty-two years}", size=170, y=700) + src("Fortune · Oct 2026", "0.4")),
dict(start="Red Lobster owed him deferred pay", dim=0.0, sfx=[('ep06-counter:0.3', '@{One hundred seventy-five}'), ('ep06-stamp:0.35', '@{He was denied}'), ('impact:0.3', '@{And it was gone}')],
     el=big("$175,000", "DEFERRED PAY HE WAS OWED", at="0.1", size=200, y=420) +
        '<Center x={1460} y={760}><Stamp at={@{He was denied}} text="DENIED" out={@{And it was gone}} /></Center>' +
        '<Center x={1460} y={760}><Stamp at={@{And it was gone}} text="GONE" /></Center>' + src("Fortune · Oct 2026", "0.4")),
dict(start="And it didn't stop with the bankruptcy", stock=K("live-tal-ext"), alt=(K("live-tal-sign"), "The oldest one still running"), sfx=[],
     el=plate("TALLAHASSEE · OPEN SINCE 1970", "@{since 1970}", y=880, size=44, out="@{The oldest one}") +
        plate("THE OLDEST RED LOBSTER STILL RUNNING", "@{The oldest one}", y=880, size=42, color="C6.accent") + PH("Trendy Darling (YouTube)")),
dict(start="When the chain went bankrupt, it survived", stock=K("live-tal-sign2"), sfx=[],
     el=PH("Trendy Darling (YouTube), Tallahassee")),
dict(live=5, sfx=[('t02-paper:0.3', '0.2')],
     el='<Drift><Center y={520}><PaperQuote at={0.2} text="Things have changed; give us a chance." who="NICHOLAS SOUTHERLAND · RESTAURANT MANAGER, 2024" src="TALLAHASSEE DEMOCRAT · VIA THE WASHINGTON TIMES" /></Center></Drift>'),
dict(start="They gave it a chance", stock=K("live-tal-door"), alt=(K("live-tal-sign"), "Fifty-six years"), sfx=[('ep06-stamp:0.3', '@{Fifty-six years}')],
     el=plate("CLOSED · MAY 24, 2026", "@{it closed anyway}", y=880, size=46, color="C6.loss", out="@{Fifty-six years}") +
        plate("56 YEARS", "@{Fifty-six years}", y=880, size=56, color="C6.loss") + PH("Trendy Darling (YouTube)")),
dict(start="Three weeks later, Times Square", stock=K("live-tsq-cbs-sign"), alt=(K("live-tsq-abc-ext"), "Twenty-three years"), sfx=[('ep06-stamp:0.3', '@{Twenty-three years}')],
     el=plate("TIMES SQUARE · 23 YEARS", "@{Twenty-three years}", y=880, size=50, color="C6.loss") + PH("CBS New York · ABC7 New York")),
dict(start="Then Columbus, Georgia", stock=K("live-col-ext"), alt=(K("live-col-notice"), "Fifty-five years"), sfx=[('ep06-stamp:0.3', '@{Fifty-five years}')],
     el=plate("COLUMBUS, GA · 55 YEARS", "@{Fifty-five years}", y=880, size=50, color="C6.loss") + PH("WTVM News Leader 9")),
dict(start="By September", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("nrn-484", [("484", "four hundred eighty-four")], source="NATION'S RESTAURANT NEWS · 2026",
            fb=big("484", "U.S. RESTAURANTS LEFT · SEPT 2026", color="C6.loss"))),
dict(start="In February, the new CEO said", stock=K("live-cnn-ceo"), alt=(K("live-cnn-ceo-walk"), "He also said"), sfx=[],
     el=plate("DAMOLA ADAMOLEKUN · CEO", "0.2", y=880, size=40, out="@{up about ten percent}") +
        plate("SALES UP ~10%", "@{up about ten percent}", y=880, size=46, color="C6.money") + PH("CNN")),
dict(start="They inherited", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("fox5-damaged", [("damaged brand", "very damaged brand")], source="FOX 5 DC (WSJ INTERVIEW) · FEB 2026", zoom=1.4,
            fb=words("“a very damaged brand”", hl=["damaged"]))),

# ======================= PART 6 · КАК НЕ ПЛАТИТЬ ИХ АРЕНДУ =======================
dict(start="And here's the part I love", tag=C6x, hard=True, stock=K("live-adsf-back"), clean=True, alt=[(K("live-ad26-title"), "Twenty-four ninety-nine"), (K("live-ad23-end"), "in some places")], sfx=[('ep06-whoosh:0.2', '0.05'), ('ep06-kaching:0.3', '@{Twenty-four ninety-nine}')],
     el=plate("2026 · ENDLESS SHRIMP IS BACK", "@{Endless Shrimp came back}", y=880, size=44, out="@{Twenty-four ninety-nine}") +
        plate("$24.99 · $29.99 IN SOME PLACES", "@{Twenty-four ninety-nine}", y=880, size=48, color="C6.accent") + PH("Red Lobster ads · 2026")),
dict(start="The deal the company's own bankruptcy filing blamed", stock=K("live-gma-endless"), clean=True, alt=(K("live-adsf-fried"), "five bucks more expensive"), sfx=[('impact:0.3', '@{five bucks more}')],
     el=plate("SAME DEAL · +$5", "@{five bucks more}", y=880, size=56, color="C6.loss") + PH("Red Lobster ads · 2026")),
dict(start="Want one more", stock=K("live-ad79-plate"), archive=True, alt=(K("live-cnn-surfturf"), "With inflation"), sfx=[('ep06-pop:0.25', '@{three fifty-five}')],
     el=plate("TALLAHASSEE, 1970 · STEAK & LOBSTER $3.55", "@{three fifty-five}", y=880, size=40, color="C6.accent", out="@{With inflation}") + PH("Red Lobster TV ad · 1979 · CNN")),
dict(start="A similar surf and turf", dim=0.0, sfx=[('ep06-kaching:0.3', '@{around fifty}'), ('impact:0.3', '@{Inflation explains}')],
     el='<Center y={430}><TagPair a={{ price: "~$30", year: "1970 PRICE + INFLATION", sub: "WHAT IT SHOULD COST" }} b={{ price: "~$50", year: "SURF & TURF TODAY", sub: "DEPENDS ON LOCATION", at: @{around fifty} }} note="INFLATION EXPLAINS $30. NOT $50." noteAt={@{Inflation explains}} /></Center>' +
        src("Tallahassee Democrat via NBC · BLS CPI (our calculation)", "0.4")),
dict(start="So here's what to watch for", stock=K("live-fox31-ext2"), sfx=[],
     el=plate("3 SIGNS A CHAIN IS BEING DRAINED", "0.2", y=880, size=44, color="C6.accent") + PH("FOX31 Denver")),
dict(start="One. The chain gets bought", dim=0.0, sfx=[('ep06-pop:0.25', '@{The chain gets bought}'), ('ep06-pop:0.25', '@{It sells the buildings}'), ('ep06-pop:0.25', '@{The prices go up}'), ('ep06-stamp:0.35', '@{the owners already got paid}')],
     el=plate("3 SIGNS A CHAIN IS BEING DRAINED", "0.05", y=150, size=40, color="C6.accent") + '<Center y={560}><ThreeSigns signs={[{ text: "Bought by a Wall Street firm", at: @{The chain gets bought} }, { text: "Sells the buildings it owned", at: @{It sells the buildings} }, { text: "Prices up, room emptier", at: @{The prices go up} }]} sumAt={@{the owners already got paid}} /></Center>'),
dict(start="A piece of every dollar", stock=K("live-ie-reporter"), sfx=[],
     el=plate("…YOU'RE PAYING THEIR RENT", "@{paying their rent}", y=880, size=46, color="C6.loss") + PH("Inside Edition")),
dict(start="That doesn't mean never go", stock=K("live-cnn-surfturf"), alt=(K("live-ad77b-man"), "Order what's worth"), sfx=[],
     el=plate("GO KNOWING WHOSE RENT YOU'RE PAYING", "@{It means you go}", y=880, size=42, color="C6.accent", out="@{Order what's worth}") +
        plate("ORDER WHAT'S WORTH IT TO YOU", "@{Order what's worth}", y=880, size=42) + PH("CNN · Red Lobster TV ad, 1977")),
dict(start="Red Lobster isn't the only one", stock=K("live-roof-sign"), sfx=[('ep06-pop:0.25', '@{Hit subscribe}')],
     el='<Subscribe6 at={@{Hit subscribe}} />' + plate("A NEW GREEDY CHAIN EVERY WEEK", "@{Another chain is next}", y=880, size=40, color="C6.accent") + PH("WKBW 7 News Buffalo")),
dict(start="Remember that auction", dim=0.0, sfx=[('t02-paper:0.3', '0.05'), ("ep06-stamp:0.35", "@{It just wasn't}")],
     el=lot([("OVENS", "0.05"), ("FRIDGES", "0.05"), ("FURNITURE", "0.05"), ("THE LOBSTER TANK", "0.05")], stampAt="@{Winner takes all}",
            winner="NOT YOU", winnerAt="@{It just wasn't}")),
dict(start="What's your Red Lobster memory", stock=K("live-ad77b-family"), alt=(K("live-ad77b-logo"), "Tell me in the comments"), end_pad=3.0, sfx=[],
     el=plate("WHAT'S YOUR RED LOBSTER MEMORY?", "0.2", y=880, size=46, color="C6.accent") + src(AD77, "0.3")),
]

EP["music_at"] = [
    ("May 2024", "audio/t04/music-c0-open.mp3", 0.075),
    ("It started in 1968", "audio/t05/music-c2-history.mp3", 0.08),
    ("Now here's where it gets strange", "audio/t08/fact-or-friction.mp3", 0.075),
    ("In May 2026, the people still owed", "audio/t08/shady-guise.mp3", 0.075),
    ("Which brings us back", "audio/t08/night-falls.mp3", 0.075),
    ("And here's the part I love", "audio/t04/music-c5-how.mp3", 0.08),
]

# плашки поверх реальных кадров — вверху: у новостей внизу свои титры (урок T14, пилотные кадры)
for _sc in S:
    if _sc.get("stock"): _sc["el"] = _sc["el"].replace("y={880}", "y={150}")

# урок T09/T10: графическим сценам — медленный свет фона (Drift), иначе неподвижность >3 с
for _sc in S:
    if not _sc.get("stock") and "live" not in _sc and "<Evidence" not in _sc.get("el", "") and "doc(" not in _sc.get("el", "") and not _sc.get("el", "").startswith("<Drift>"):
        _sc["el"] = "<Drift>" + _sc["el"] + "</Drift>"
