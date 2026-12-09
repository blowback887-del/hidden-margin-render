# T16 «Walmart's New Price Tags Can Change While You Shop» — 16-й ролик They Saw You Coming (план сцен 09.12.2026).
# Окраска: детектив-драма с сухой усмешкой. Загадка: зачем CEO обещать стране, что ценник не будет работать против тебя.
# Монтаж по поправке 05.12.2026: хороший сток 30–40 %, фото Walmart (Wikimedia), скриншоты статей и писем, своя графика;
#   чужие видео без звука короткими кусками (Vusion/Walmart — ценники в магазине, Look What I Found — ценник мигает,
#   She Prepares — в магазине и в машине), со звуком — один кусок 4,6 с (She Prepares: «I just got back from Walmart and I am pretty shocked»).
#   Видео ТВ-новостей и ТВ-рекламы нет.
# Визуальная идея (своя): ЦЕННИК КАК ОБЕЩАНИЕ (src/brand/t16.tsx): бумажный ценник против экрана.
#   Хук: экран перещёлкивается сам → телефон менеджера, $10 не встаёт → схема патента → две корзины →
#   письма → бумага 1962 против экрана 2026. Отличие от T05 (ESL «смотрит»), T15 (экран чаевых), T14 (лот).
# Начало: холодный вход — бумажный ценник срывают, под ним экран; письмо CEO к ~0:20; опрос и Нью-Джерси; тизер корзин.
# Нарастание: сейчас (Норт-Берген, «Usually.», покупательница, Wendy's) → 1962 тепло → честно о компании → разворот (патент, Instacart)
#   → кто платит (пенсионеры, Норвегия, NJ, письма, прибыль) → развязка (promise you can see / believe) → финал (2 действия).
# Под ТВ и зрителя 55+: одна цифра на кадр, цифра держится ≥ 3 с, суммы крупно.
import json, os
from evid import ev

EP = dict(
    comp="T16Walmart",
    words="src/videos/t16-walmart-words.json",
    text="cloud/voice/t16-text",
    parts=4,
    broll="cloud/broll/t16.json",
    audio="audio/t16-voiceover.mp3",
    voice_vol=0.9,
    brand=["t03", "t10", "t12", "t14", "t16"],
    music=[],
    lens={},
    inserts=[dict(before="Her question was simple", dur=4.6)],
)
_R = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
_clips = json.load(open(f"{_R}/cloud/broll/t16.json"))["clips"]
_names = [c["name"].split("-", 1)[1] for c in _clips]
K = lambda name: _names.index(name) + 1
_l = os.path.join(os.path.dirname(__file__), "t16-lens.json")
if os.path.exists(_l): EP["lens"] = {int(k): v for k, v in json.load(open(_l)).items()}

C2, C3, C4, C5, C6x = (2, "The Paper Promise"), (3, "The Upside"), (4, "The Twist"), (5, "Who Pays"), (6, "The Answer")
_EVD = f"{_R}/public/evidence/t16"


def has(name, phrase=None):
    p = f"{_EVD}/{name}.json"
    if not os.path.exists(p): return False
    return phrase is None or phrase in json.load(open(p)).get("finds", {})


def doc(name, marks=(), source=None, fb="", **kw):
    """улика, если скачалась и фразы найдены; иначе запасной el (fb)"""
    if not has(name) or any(not has(name, d) for d, _ in marks): return fb
    kw.setdefault("zoom", 0.9)
    return ev("t16", name, marks=list(marks), source=source, frame="screen", **kw)


def plate(text, at, y=880, x=960, size=40, color="C6.ink", out=None):
    o = f" out={{{out}}}" if out else ""
    return f'<Center x={{{x}}} y={{{y}}}><In at={{{at}}}{o} from="fade"><Plate6 at={{{at}}}><Label6 at={{{at}}} size={{{size}}} color={{{color}}}>{text}</Label6></Plate6></In></Center>'


def src(text, at="0.3"):
    return f"<Source6 at={{{at}}}>{text}</Source6>"


def big(value, label, at="0.1", color="C6.accent", size=230, y=440):
    return f'<Center y={{{y}}}><BigNum at={{{at}}} size={{{size}}} color={{{color}}} label="{label}">{value}</BigNum></Center>'


def words(text, at="0.1", size=88, hl=None, y=470):
    return f'<Center y={{{y}}}><Words text={json.dumps(text)} at={{{at}}} size={{{size}}} maxW={{1500}} hl={{{json.dumps(hl or [])}}} /></Center>'


def live(file, dur, frm=0, who=None, role=None, srcl=None, vol=0.0, whoAt=0.4):
    a = f' who="{who}"' if who else ""
    a += f' role="{role}"' if role else ""
    a += f' src="{srcl}"' if srcl else ""
    return f'<LiveClip file="broll/t16live/{file}.mp4" from={{{frm}}} dur={{{dur}}} vol={{{vol}}} whoAt={{{whoAt}}}{a} />'


def etag(price, at="0.05", item="", unit="", w=560, seq=None, led=False, x=960, y=540, off=None, on=None):
    s = ""
    if seq: s = " seq={[" + ", ".join(f'{{ t: {t}, price: "{p}" }}' for t, p in seq) + "]}"
    o = f" offAt={{{off}}}" if off else ""
    o += f" onAt={{{on}}}" if on else ""
    return f'<Center x={{{x}}} y={{{y}}}><ETag at={{{at}}} price="{price}" item="{item}" unit="{unit}" w={{{w}}}{s}{" led" if led else ""}{o} /></Center>'


def paper(price, at="0.05", item="", w=520, x=960, y=540, year=None, tear=None):
    a = f' year="{year}"' if year else ""
    a += f" tear={{{tear}}}" if tear else ""
    return f'<Center x={{{x}}} y={{{y}}}><PaperTag at={{{at}}} price="{price}" item="{item}" w={{{w}}}{a} /></Center>'


ILL = "ILLUSTRATIVE FOOTAGE"
VU = "VUSION · WALMART STORE VIDEO, 2025"
LW = "LOOK WHAT I FOUND! · YOUTUBE"
SP = "SHE PREPARES · YOUTUBE · SEPT 2026"

S = [
# ======================= 1 · ЗАГАДКА (0:00–0:40) =======================
dict(start="Walmart is pulling the paper", sfx=[('t02-paper:0.35', '@{paper price tags}')],
        el=live("vu-paper", 2.0, srcl=VU) + plate("PAPER PRICE TAGS · COMING OFF", "@{paper price tags}", y=150, size=40, color="C6.accent")),
dict(start="In every store", sfx=[('ep06-pop:0.25', '0.1')],
        el=live("vu-digital", 4.0, srcl=VU) + plate("EVERY U.S. WALMART", "0.1", y=150, size=44, color="C6.accent")),
dict(start="The new tag is a tiny screen", sfx=[('click:0.3', '@{update prices}')],
        el=etag("$4.98", item="Great Value Eggs · 12 ct", unit="41.5¢ per egg", w=760, y=470,
             seq=[("@{update prices}", "$5.12"), ("@{within minutes}", "$4.76")]) +
        plate("100,000+ ITEMS · UPDATED WITHIN MINUTES", "@{more than a hundred}", y=900, size=40, color="C6.accent") + src("Walmart · NewsNation, Dec 2026 · illustration", "0.4")),
dict(start="So the price in front of you", stock=K("s-aisle3"), alt=(K("s-cart-pov"), "It can change"), sfx=[],
        el=plate("IT CAN CHANGE WHILE YOU STAND THERE", "@{It can change}", y=150, size=42, color="C6.accent") + src(ILL, "0.3")),
dict(start="Walmart swears it won't use that", stock=K("p-furner"), alt=(K("s-office2"), "put it in writing"), sfx=[('ep06-pop:0.25', '@{John Furner}')],
        el=plate("JOHN FURNER · WALMART CEO", "@{John Furner}", y=930, size=40, color="C6.accent") + src("Photo: Wikimedia Commons, CC BY 4.0", "0.3")),
dict(start="We don't set different prices", sfx=[('t02-paper:0.3', '0.05')],
        el=doc("fox13-furner", [("based on who you are", "based on who you are")], source="FOX 13 · SEPT 2026", zoom=0.75,
            fb='<Center y={500}><PaperQuote at={0.05} text="We don\'t set different prices based on who you are or the time of day, and we won\'t." who="JOHN FURNER, WALMART CEO" src="LETTER · SEPTEMBER 2026" /></Center>')),
dict(start="In more than sixty years", sfx=[],
        el=paper("$4.98", item="Eggs · 1 dozen", w=640, y=470) + plate("NOBODY ASKED A PAPER TAG TO PROMISE ANYTHING", "@{nobody ever asked}", y=880, size=38, color="C6.accent")),
dict(start="And people aren't buying it", sfx=[('t02-paper:0.3', '0.05')],
        el=doc("ufcw-poll", [], source="GBAO FOR UFCW · MAY 2026", zoom=0.6, fb=words("People aren't buying it.", size=110))),
dict(start="two out of three voters", stock=K("s-senior-cashier"), dim=0.6, sfx=[('ep06-pop:0.25', '0.1')],
        el=big("2 OUT OF 3", "VOTERS BACK BANNING THESE TAGS", at="0.1", size=190, y=420) + src("GBAO poll for UFCW · 1,000 voters · May 2026", "0.4")),
dict(start="New Jersey already froze", stock=K("p-nj-statehouse"), sfx=[('ep06-stamp:0.35', '@{froze new ones}')],
        el='<Center x={1340} y={700}><Stamp at={@{froze new ones}} text="NEW TAGS: FROZEN" size={66} /></Center>' +
        plate("NEW JERSEY", "0.1", y=150, size=44, color="C6.accent") + src("NJ State House (Wikimedia, CC BY-SA 3.0)", "0.3")),
dict(start="Because somewhere else", stock=K("s-frozen"), sfx=[],
        el=plate("SOMEWHERE ELSE, IT ALREADY HAPPENED", "@{already happened}", y=150, size=42, color="C6.accent") + src(ILL, "0.3")),
dict(start="Same groceries", sfx=[('impact:0.3', '@{Almost ten dollars}')],
        el='<Center y={560}><TwoPhones at={0.05} a="$114.34" b="$123.93" bAt={@{Same store}} diff="ALMOST $10 APART" diffAt={@{Almost ten dollars}} head="SAME GROCERIES · SAME STORE · SAME TIME" /></Center>' + src("Consumer Reports · Groundwork Collaborative · Dec 2025", "0.4")),
dict(start="We'll get there", stock=K("s-cart-timelapse"), sfx=[],
        el=src(ILL, "0.3")),

# ======================= 2 · ЧТО ПРОИСХОДИТ (0:40–2:30) =======================
dict(start="A reporter from Fortune's", stock=K("p-walmart-yucca"), alt=(K("s-walmart-entry"), "North Bergen"), sfx=[('ep06-whoosh:0.2', '0.05')],
        el=plate("NORTH BERGEN, N.J. · A WALMART SUPERCENTER", "0.2", y=150, size=40, color="C6.accent") + src("File photo: Walmart Supercenter (Wikimedia, CC BY-SA 4.0) · Fortune / Retail Brew, Sept 2026", "0.3")),
dict(start="A twenty-one-year-old team leader", stock=K("s-store-aisle"), alt=[(K("s-phone-type"), "pulled out his work phone"), (K("s-bbq"), "picked a bottle")], sfx=[],
        el=plate("VICTOR LOPEZ, 21 · TEAM LEADER", "0.2", y=150, size=40, color="C6.accent", out="@{barbecue sauce}") +
        plate("A BOTTLE OF BARBECUE SAUCE", "@{barbecue sauce}", y=150, size=42, color="C6.accent") + src(ILL, "0.3")),
dict(start="He typed in a new price", sfx=[('click:0.3', '@{Ten dollars}'), ('buzz:0.25', '@{And nothing happened}')],
        el='<Center x={620} y={540}><PhoneEntry at={0.05} item="BBQ sauce" typed="$10.00" typeAt={@{Ten dollars}} rejectAt={@{And nothing happened}} /></Center>' +
        etag("SAME", item="Barbecue sauce", w=640, x=1380, y=480, at="0.4") +
        plate("ALMOST TRIPLE", "@{Almost triple}", y=780, x=1380, size=46, color="C6.loss", out="@{And nothing happened}") +
        plate("THE SHELF TAG DIDN'T MOVE", "@{And nothing happened}", y=780, x=1380, size=40, color="C6.accent") + src("Fortune / Retail Brew, Sept 15, 2026 · recreated", "0.4")),
dict(start="That was the point", stock=None, sfx=[],
        el=live("vu-update", 3.5, srcl=VU) + plate("STORES CAN'T PUSH A PRICE UP", "@{The store can't}", y=150, size=42, color="C6.accent")),
dict(start="His manager said", sfx=[('t02-paper:0.3', '0.05')],
        el=doc("fortune-nj", [("barbecue sauce", "His manager said")], source="FORTUNE · SEPT 2026", zoom=0.8,
            fb='<Center y={500}><PaperQuote at={0.05} text="We can only take prices down in the store." who="KYLE BOYD, STORE MANAGER" src="FORTUNE / RETAIL BREW · SEPT 2026" /></Center>')),
dict(start="So who can", sfx=[],
        el=words("So who can?", at="0.05", size=150, hl=["can?"])),
dict(start="Walmart says prices go up at headquarters", stock=K("p-walmart-hq-new"), alt=(K("s-lot-cart"), "usually outside shopping hours"), sfx=[],
        el=plate("PRICE INCREASES: HEADQUARTERS", "@{at headquarters}", y=150, size=42, color="C6.accent", out="@{usually outside}") +
        plate("“USUALLY OUTSIDE SHOPPING HOURS”", "@{usually outside}", y=150, size=42, color="C6.accent") + src("Walmart Home Office (Wikimedia, CC0) · Fortune", "0.3")),
dict(start="Usually So the store", stock=K("p-walmart-hq-old"), dim=0.75, sfx=[('impact:0.3', '0.1')],
        el='<Center y={470}><In at={0.05} out={@{So the store}} from="fade"><Words text="Usually." at={0.05} size={200} hl={["Usually."]} /></In></Center>' +
        plate("THE STORE CAN'T. BENTONVILLE CAN.", "@{Bentonville can}", y=150, size=44, color="C6.accent") + src("Walmart Home Office, Bentonville (Wikimedia, CC BY 2.0)", "@{So the store}")),
dict(start="Swapping paper tags used to eat", stock=K("s-handsign"), dim=0.5, sfx=[('ep06-pop:0.25', '@{two minutes}')],
        el='<Center y={470}><TagPair a={{ price: "~2 DAYS", year: "PAPER TAGS", sub: "A WORKER\'S WEEK" }} b={{ price: "~2 MIN", year: "DIGITAL TAGS", sub: "WALMART SAYS", at: @{two minutes} }} /></Center>' + src("Reuters · Walmart", "0.4")),
dict(start="And that's the real fear", stock=K("s-cart-night"), alt=(K("s-frozen"), "Not that the screen"), sfx=[],
        el=src(ILL, "0.3")),
dict(start="That changing a price got so cheap", sfx=[('click:0.25', '@{so cheap}'), ('click:0.25', '@{so fast}')],
        el=etag("$4.98", item="Eggs · 1 dozen", w=760, y=470, seq=[("@{so cheap}", "$5.12"), ("@{so fast}", "$5.38"), ("@{awfully tempting}", "$5.64")]) +
        plate("CHEAP. FAST. TEMPTING.", "@{awfully tempting}", y=880, size=44, color="C6.accent") + src("Illustration", "0.4")),
dict(start="Around the same time, one shopper", stock=K("s-walmart-entry"), sfx=[],
        el=src(ILL, "0.3")),
dict(start="and turned on her camera", sfx=[],
        el=live("sp-store", 4.0, who="SHE PREPARES", role="YOUTUBE · SEPT 2026", srcl="VIA YOUTUBE", whoAt=0.3)),
dict(start="She'd stopped to check the price of meat", stock=K("s-meat-aisle"), alt=(K("s-meat"), "the one thing she watches"), sfx=[],
        el=src(ILL, "0.3")),
dict(start="The tag was a screen", sfx=[],
        el=live("lw-flash", 8.5, srcl=LW)),
dict(start="Then she looked around", sfx=[],
        el=live("vu-aisle", 3.0, srcl=VU) + plate("ALMOST THE WHOLE STORE", "@{Almost the whole store}", y=150, size=42, color="C6.accent")),
dict(live=0, el=live("sp-live", 4.6, who="SHE PREPARES", role="YOUTUBE · SEPT 2026", srcl="VIA YOUTUBE", vol=1.0, whoAt=0.2)),
dict(start="Her question was simple", stock=K("s-calc"), alt=(K("s-elderly-list"), "how do you budget"), sfx=[],
        el=plate("IF THE PRICE CAN MOVE, HOW DO YOU BUDGET?", "@{If the price can move}", y=150, size=40, color="C6.accent") + src(ILL, "0.3")),
dict(start="Over four and a half million", sfx=[('ep06-counter:0.3', '0.1')],
        el='<Center y={480}><ViewCount at={0.1} to={4.5} label="VIEWS · AND COUNTING" /></Center>' + src("YouTube · Sept 2026", "0.4")),
dict(start="And she's not crazy for asking", stock=K("s-elderly-news"), sfx=[],
        el=plate("WE'VE WATCHED THIS MOVIE BEFORE", "@{We've watched}", y=150, size=42, color="C6.accent") + src(ILL, "0.3")),
dict(start="February 2024", stock=K("p-wendys"), sfx=[('ep06-whoosh:0.2', '0.05')],
        el=plate("FEB 2024 · WENDY'S", "0.1", y=150, size=44, color="C6.accent", out="@{dynamic pricing}") +
        plate("“DYNAMIC PRICING”", "@{dynamic pricing}", y=150, size=50, color="C6.accent") + src("Wendy's, Groveton (Wikimedia, CC BY-SA 4.0) · Axios", "0.3")),
dict(start="The internet hears one thing", sfx=[('t02-paper:0.3', '0.05')],
        el=doc("fox5-wendys", [("surge pricing", "Surge pricing")], source="FOX 5 ATLANTA · FEB 2024", zoom=0.8,
            fb=words("Surge pricing. On burgers.", hl=["Surge", "pricing."], size=110))),
dict(start="Wendy's rushes out a statement", sfx=[('ep06-stamp:0.3', '@{will not implement}')],
        el='<Center y={500}><PaperQuote at={0.05} text="Wendy\'s will not implement surge pricing." who="WENDY\'S STATEMENT" src="FEBRUARY 28, 2024" /></Center>' + src("Axios · Fox 5 Atlanta", "0.4")),
dict(start="Burger King jumps in", stock=K("p-burger-king"), sfx=[('ep06-pop:0.25', '@{No urge to surge}')],
        el=plate("“NO URGE TO SURGE”", "@{No urge to surge}", y=150, size=52, color="C6.accent") + src("Burger King, Houston (Wikimedia, CC BY 4.0) · NBC", "0.3")),
dict(start="Nobody had even raised a price yet", stock=K("s-elderly-shop"), alt=(K("s-cart-timelapse"), "already knew"), sfx=[],
        el=plate("AMERICANS KNEW HOW THAT STORY ENDS", "@{already knew}", y=150, size=42, color="C6.accent") + src(ILL, "0.3")),
dict(start="And to see why a little screen", stock=K("s-paper-tag"), sfx=[],
        el=src(ILL, "0.3")),

# ======================= 3 · ЗА ЧТО ЛЮБИЛИ (2:30–3:30) =======================
dict(start="July second, 1962", tag=C2, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')],
        el=doc("walmart-history", [("1962", "July second")], source="WALMART · OUR HISTORY", zoom=0.7,
            fb=big("1962", "ROGERS, ARKANSAS", at="0.1", y=440))),
dict(start="A forty-four-year-old guy named Sam Walton", stock=K("p-walton-bush"), archive=True, sfx=[],
        el=plate("SAM WALTON (RIGHT) · PHOTO 1992", "@{Sam Walton}", y=930, x=1300, size=36, color="C6.accent") +
        plate("1962 · WAL-MART DISCOUNT CITY", "@{Wal-Mart Discount City}", y=150, size=42, color="C6.accent") + src("Sam Walton with President Bush, 1992 (public domain) · Walmart history", "0.3")),
dict(start="His whole plan fits on a price tag", sfx=[('ep06-pop:0.25', '@{Make it up on volume}')],
        el=paper("CHEAPER", item="The whole plan", w=720, y=440) + plate("SELL IT CHEAPER · MAKE IT UP ON VOLUME", "@{Make it up}", y=840, size=40, color="C6.accent")),
dict(start="Later it got a name", stock=K("s-elderly-shop"), archive=True, sfx=[('ep06-pop:0.25', '@{Everyday low prices}')],
        el=plate("“EVERYDAY LOW PRICES”", "@{Everyday low prices}", y=150, size=52, color="C6.accent") + src(ILL, "0.3")),
dict(start="And here's why people trusted it", stock=K("s-fruit"), sfx=[],
        el=plate("THEY COULD SEE IT", "@{They could see it}", y=150, size=48, color="C6.accent") + src(ILL, "0.3")),
dict(start="The price was right there on the shelf", stock=K("s-paper-tag"), dim=0.55, sfx=[],
        el=
        plate("SAME NUMBER MORNING AND NIGHT", "@{Same number in the morning}", y=760, size=40, color="C6.accent", out="@{Same number for the farmer}") +
        plate("SAME NUMBER FOR THE FARMER AND THE BANKER", "@{Same number for the farmer}", y=760, size=38, color="C6.accent") + src(ILL, "0.4")),
dict(start="Remember that", stock=K("s-elderly-store"), sfx=[],
        el=src(ILL, "0.3")),
dict(start="The price tag was never just a number", sfx=[('ep06-pop:0.25', '@{a promise}')],
        el=words("Never just a number.", at="0.1", size=90, y=330) + words("A promise you could read with your own eyes.", at="@{a promise}", size=92, hl=["promise", "eyes."], y=600)),
dict(start="Today there are more than forty-six hundred", stock=K("p-walmart-staunton"), dim=0.6, sfx=[('ep06-counter:0.3', '@{forty-six hundred}')],
        el=big("4,600+", "WALMART STORES IN THE U.S.", at="@{forty-six hundred}", y=420) + src("Walmart in Staunton, Va. (Wikimedia, CC BY-SA 2.0) · Inc.", "0.3")),
dict(start="And for all those years", stock=K("s-fruit"), sfx=[],
        el=plate("NO LETTER FROM THE CEO NEEDED", "@{never needed a letter}", y=150, size=42, color="C6.accent") + src(ILL, "0.3")),
dict(start="So why does a little screen", sfx=[],
        el=live("vu-86", 2.8, srcl=VU)),

# ======================= 4 · ПОЧЕМУ ТАК ВЫШЛО (3:30–4:30) =======================
dict(start="To be fair to Walmart", tag=C3, hard=True, stock=K("s-clerk"), sfx=[('ep06-whoosh:0.2', '0.05')],
        el=plate("TO BE FAIR · THE OLD WAY", "0.3", y=150, size=42, color="C6.accent") + src(ILL, "0.3")),
dict(start="A typical store carries", stock=K("s-aisle2"), dim=0.6, sfx=[('ep06-counter:0.3', '@{a hundred and twenty thousand}')],
        el=big("120,000+", "ITEMS IN A TYPICAL STORE", at="@{a hundred and twenty thousand}", y=420, size=200) +
        src("Retail Dive · Walmart", "0.4")),
dict(start="Prices change on thousands", sfx=[('t02-paper:0.3', '0.05')],
        el=doc("retaildive-esl", [("120,000", "Prices change on thousands")], source="RETAIL DIVE · 2024", zoom=0.8,
            fb=plate("PRICES CHANGE ON THOUSANDS EVERY WEEK", "0.1", y=540, size=44, color="C6.accent"))),
dict(start="And somebody has to walk every aisle", stock=K("s-clerk-elderly"), alt=(K("s-warehouse"), "swap each paper tag"), sfx=[],
        el=src(ILL, "0.3")),
dict(start="Miss one, and the shelf says", sfx=[('ep06-kaching:0.3', '@{rings up another}')],
        el='<Center y={500}><ShelfVsRegister at={0.05} item="Orange juice" shelf="$3.98" reg="$4.48" regAt={@{while the register}} note="EXAMPLE · ILLUSTRATION" /></Center>'),
dict(start="Then you're arguing with a cashier", stock=K("s-cashier"), sfx=[],
        el=src(ILL, "0.3")),
dict(start="The screens fix that", sfx=[],
        el=live("vu-shelf", 4.0, srcl=VU) + plate("SHELF AND REGISTER MATCH", "@{Shelf and register}", y=150, size=42, color="C6.accent")),
dict(start="So it saves money", stock=K("s-calc"), sfx=[],
        el=plate("SAVES MONEY · SAVES WORK · A REAL REASON", "@{Walmart has a real reason}", y=150, size=40, color="C6.accent") + src(ILL, "0.3")),
dict(start="Then why did Walmart's own paperwork", stock=K("s-receipts"), sfx=[],
        el=plate("THEN WHY ARE PEOPLE NERVOUS?", "@{so nervous}", y=150, size=42, color="C6.accent") + src(ILL, "0.3")),

# ======================= 5 · РАЗВОРОТ (4:30–5:30) =======================
dict(start="Most people think the scary part", tag=C4, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')],
        el=live("vu-digital", 4.0, srcl=VU) +
        plate("IT ISN'T THE SCREEN", "@{It isn't}", y=880, size=46, color="C6.accent")),
dict(start="Walmart says the tag has no camera", sfx=[],
        el=live("vu-scanner", 3.5, srcl=VU) + plate("NO CAMERA · IT JUST SHOWS A NUMBER", "@{no camera}", y=150, size=42, color="C6.accent")),
dict(start="The real question is what decides", stock=K("s-server"), sfx=[],
        el=plate("WHAT DECIDES THE NUMBER?", "@{what decides}", y=150, size=46, color="C6.accent") + src(ILL, "0.3")),
dict(start="This year Walmart was granted two", sfx=[('t02-paper:0.3', '0.05')],
        el=doc("paypers-patent", [("patent", "two pricing patents")], source="THE PAYPERS · 2026", zoom=0.8,
            fb=big("2", "PRICING PATENTS · 2026", at="0.1"))),
dict(start="The first, in January", stock=K("s-phone-type"), alt=(K("s-cables"), "dynamically and automatically"), sfx=[],
        el=plate("JAN 2026 · ONLINE MARKDOWNS", "@{in January}", y=150, size=42, color="C6.accent", out="@{dynamically and automatically}") +
        plate("“DYNAMICALLY AND AUTOMATICALLY”", "@{dynamically and automatically}", y=150, size=44, color="C6.accent") + src("U.S. patent, Jan 2026 · The Paypers", "0.3")),
dict(start="The second, in March", stock=K("s-office"), sfx=[],
        el=plate("MARCH 2026 · THE ONE PEOPLE NOTICED", "0.2", y=150, size=42, color="C6.accent") + src(ILL, "0.3")),
dict(start="Think of it as a diagram", sfx=[('ep06-pop:0.25', '@{A recommended price}')],
        el='<Center y={560}><PatentFlow at={0.05} inputs={[{ text: "PURCHASE HISTORY", at: @{Purchase history} }, { text: "PAYMENT METHOD", at: @{Payment method} }, { text: "CUSTOMER ID", at: @{Customer identification} }]} outAt={@{A recommended price}} /></Center>' +
        src("U.S. patent, Mar 2026 · Fortune · simplified diagram", "0.4")),
dict(start="Walmart says neither one", sfx=[('t02-paper:0.3', '0.05')],
        el=doc("walmart-correct", [("Not People", "neither one")], source="WALMART · OCT 2026", zoom=0.75,
            fb=words("“Something that could be built, not a plan.”", hl=["not", "plan.”"], size=86))),
dict(start="Fine. Now, that hint", stock=K("s-delivery-door"), sfx=[('ep06-whoosh:0.2', '@{that hint}')],
        el=plate("THAT HINT FROM THE START", "@{that hint}", y=150, size=42, color="C6.accent") + src(ILL, "0.3")),
dict(start="December 2025. Consumer Reports", sfx=[('t02-paper:0.3', '0.05')],
        el=doc("cr-instacart", [("Instacart", "Consumer Reports")], source="CONSUMER REPORTS · DEC 2025", zoom=0.7,
            fb=big("DEC 2025", "CONSUMER REPORTS + GROUNDWORK · INSTACART TEST", at="0.1", size=170))),
dict(start="Same items. Same stores", stock=K("s-delivery-check"), sfx=[],
        el=plate("SAME ITEMS · SAME STORES · SAME TIME", "0.2", y=150, size=40, color="C6.accent") + src(ILL, "0.3")),
dict(start="At one Safeway in Seattle", sfx=[('ep06-kaching:0.3', '@{almost a hundred twenty-four}')],
        el='<Center y={560}><TwoPhones at={0.05} a="$114.34" b="$123.93" bAt={@{The totals ran}} diff="$9.59 APART" diffAt={@{almost a hundred twenty-four}} head="39 SHOPPERS · SAME BASKET · ONE SAFEWAY IN SEATTLE" /></Center>' + src("Consumer Reports · Groundwork Collaborative · Dec 2025", "0.4")),
dict(start="Some single items showed up", stock=K("p-safeway"), dim=0.6, sfx=[('ep06-pop:0.25', '@{five different prices}')],
        el=big("5 PRICES", "FOR ONE ITEM", at="@{five different prices}", size=180, y=380, color="C6.ink") +
        plate("UP TO 23% APART", "@{twenty-three percent}", y=760, size=56, color="C6.loss") + src("Safeway (Wikimedia, CC BY-SA 2.0) · Consumer Reports", "0.3")),
dict(start="Do the math on that gap", sfx=[('ep06-kaching:0.3', '@{five hundred dollars}')],
        el='<Center y={520}><MathLines lines={[{ text: "$9.59 a basket", at: @{Nine dollars fifty-nine} }, { text: "× 52 weeks", at: @{every week} }, { text: "≈ $500 a year", at: @{five hundred dollars}, big: true }]} /></Center>' + src("Our math · Consumer Reports basket gap", "0.4")),
dict(start="Regular Instacart customers had no idea", stock=K("s-delivery-unpack"), sfx=[],
        el=plate("THEY HAD NO IDEA", "@{no idea}", y=150, size=46, color="C6.accent") + src(ILL, "0.3")),
dict(start="About two weeks after the report", sfx=[('ep06-stamp:0.35', '@{shut it down}')],
        el=doc("cr-ends", [("Instacart", "About two weeks")], source="CONSUMER REPORTS · DEC 22, 2025", zoom=0.75,
            fb=words("Instacart shut it down.", hl=["shut"], size=110)) + '<Center x={1400} y={820}><Stamp at={@{shut it down}} text="SHUT DOWN" size={62} /></Center>'),
dict(start="That wasn't Walmart", stock=K("s-woman-cart"), alt=[(K("s-elderly-list"), "Charging you and your neighbor"), (K("s-aisle2"), "It already ran")], sfx=[],
        el=plate("THAT WASN'T WALMART", "0.2", y=150, size=42, color="C6.accent", out="@{isn't science fiction}") +
        plate("NOT SCIENCE FICTION. IT ALREADY RAN.", "@{isn't science fiction}", y=150, size=42, color="C6.accent") + src(ILL, "0.3")),

# ======================= 6 · ПОСЛЕДСТВИЯ (5:30–7:30) =======================
dict(start="Now think about who this hits first", tag=C5, hard=True, stock=K("s-elderly-breakfast"), sfx=[('ep06-whoosh:0.2', '0.05')],
        el=src(ILL, "0.3")),
dict(start="A retired couple on a fixed budget", stock=K("s-elderly-bills"), alt=(K("s-elderly-list"), "add it up"), sfx=[],
        el=plate("A FIXED BUDGET · A LIST · THAT'S THE TRIP", "@{that's the trip}", y=150, size=40, color="C6.accent") + src(ILL, "0.3")),
dict(start="That math only works", sfx=[('click:0.3', '@{on Saturday}')],
        el=etag("$4.98", item="Tuesday · Eggs", w=600, x=560, y=470) + etag("$4.98", at="@{on Saturday}", item="Saturday · Eggs", w=600, x=1360, y=470) +
        plate("ONLY IF IT'S THE SAME NUMBER", "@{on Saturday}", y=820, size=42, color="C6.accent")),
dict(start="In Norway, a union leader says", stock=K("p-rema-produce"), alt=(K("p-rema-store"), "they started changing"), sfx=[('ep06-pop:0.25', '@{every single day}')],
        el=plate("NORWAY · DIGITAL TAGS", "0.2", y=150, size=42, color="C6.accent", out="@{every single day}") +
        plate("PRICES CHANGE EVERY SINGLE DAY", "@{every single day}", y=150, size=44, color="C6.accent") + src("REMA 1000, Norway (Wikimedia, CC BY-SA 4.0) · UFCW leader via Fortune", "0.3")),
dict(start="New Jersey went first", sfx=[('t02-paper:0.3', '0.05')],
        el=doc("nj-gov", [("surveillance pricing", "personal data")], source="STATE OF NEW JERSEY · JULY 2026", zoom=0.75,
            fb=words("New Jersey: pricing by your personal data — banned.", hl=["banned."], size=86))),
dict(start="Fines start at fifty thousand", stock=K("p-nj-statehouse"), dim=0.55, sfx=[('ep06-counter:0.3', '@{fifty thousand}'), ('ep06-stamp:0.35', '@{frozen for a year}')],
        el=big("$50,000", "FINES START AT · PER VIOLATION", at="@{fifty thousand}", y=380, size=200) +
        '<Center x={1340} y={780}><Stamp at={@{frozen for a year}} text="NEW TAGS FROZEN · 1 YEAR" size={52} /></Center>' + src("NJ State House (Wikimedia, CC BY-SA 3.0) · NJ.gov · NJBIZ", "0.3")),
dict(start="And Walmart? Walmart started writing letters", stock=K("p-walmart-hq-new"), sfx=[('t02-paper:0.3', '@{writing letters}')],
        el=plate("WALMART STARTED WRITING LETTERS", "@{writing letters}", y=150, size=42, color="C6.accent") + src("Walmart Home Office (Wikimedia, CC0)", "0.3")),
dict(start="September. The CEO's promise", sfx=[('t02-paper:0.3', '@{October}')],
        el='<Center y={560}><LetterStack items={[{ month: "SEPTEMBER", from: "Walmart CEO John Furner", title: "“…and we won\'t.”", at: 0.05 }, { month: "OCTOBER", from: "Walmart EVP to Groundwork", title: "“We Price Products, Not People”", at: @{October} }]} /></Center>'),
dict(start="And in December, Walmart's Canadian side", sfx=[('t02-paper:0.3', '0.05')],
        el=doc("aol-canada", [("not the person", "not the person")], source="NEWSNATION · DEC 2026", zoom=0.55,
            fb=words("“We price the product, not the person.”", hl=["not", "person.”"], size=96, at="0.1"))),
dict(start="Three statements in three months", sfx=[('impact:0.3', '@{About a price tag}')],
        el='<Center y={500}><LetterStack items={[{ month: "SEPTEMBER", from: "Walmart CEO", title: "“…and we won\'t.”", at: 0.05 }, { month: "OCTOBER", from: "Walmart EVP", title: "“We Price Products, Not People”", at: 0.2 }, { month: "DECEMBER", from: "Walmart Canada", title: "“We price the product, not the person.”", at: 0.35 }]} /></Center>' +
        plate("ABOUT A PRICE TAG.", "@{About a price tag}", y=980, size=50, color="C6.accent")),
dict(start="Meanwhile, Walmart is doing just fine", stock=K("p-walmart-yucca"), dim=0.6, sfx=[('ep06-counter:0.3', '@{sixteen percent}'), ('ep06-pop:0.25', '@{advertising business}')],
        el=big("+16%", "OPERATING INCOME · LAST QUARTER", at="@{operating income}", color="C6.money", y=330, size=180) +
        big("+37%", "U.S. ADVERTISING BUSINESS", at="@{advertising business}", color="C6.accent", y=740, size=150) + src("Walmart Q3 FY27, Nov 2026 · Retail Insight Network", "0.4")),
dict(start="The customer is nervous", stock=K("s-senior-cashier"), sfx=[],
        el=plate("NERVOUS CUSTOMERS · A BOOMING COMPANY", "@{The company is booming}", y=150, size=40, color="C6.accent") + src(ILL, "0.3")),
dict(start="And the paper promise from 1962", sfx=[],
        el=paper("LOW", item="The paper promise · since 1962", w=640, y=480, tear="@{in the trash}")),

# ======================= 7 · РАЗВЯЗКА (7:30–8:45) =======================
dict(start="So let's go back to that letter", tag=C6x, hard=True, stock=K("p-walmart-hq"), dim=0.4, sfx=[('ep06-whoosh:0.2', '0.05')],
        el='<Center y={500}><PaperQuote at={0.3} text="We don\'t set different prices based on who you are or the time of day, and we won\'t." who="JOHN FURNER, WALMART CEO" src="SEPTEMBER 2026" /></Center>'),
dict(start="Maybe he means every word", sfx=[],
        el=etag("SAME", item="Barbecue sauce · North Bergen", w=760, y=470) + plate("THE TAG IN NORTH BERGEN DIDN'T BUDGE", "@{The tag in North Bergen}", y=860, size=40, color="C6.accent")),
dict(start="But here's why the promise doesn't land", stock=K("s-man-product"), sfx=[],
        el=src(ILL, "0.3")),
dict(start="For more than sixty years", sfx=[],
        el=paper("$4.98", item="Printed · Eggs", w=620, x=960, y=470) + plate("YOU COULD CHECK", "@{You could check}", y=820, size=46, color="C6.accent")),
dict(start="It couldn't change while you walked", stock=K("s-cart-pov"), sfx=[],
        el=plate("IT COULDN'T CHANGE ON THE WAY TO THE REGISTER", "0.2", y=150, size=38, color="C6.accent") + src(ILL, "0.3")),
dict(start="Now the number lives on a server", stock=K("s-server"), alt=(K("p-walmart-hq-new"), "a company's word"), sfx=[],
        el=plate("A SERVER IN BENTONVILLE", "@{a server in Bentonville}", y=150, size=44, color="C6.accent", out="@{the only thing}") +
        plate("ONLY A COMPANY'S WORD", "@{a company's word}", y=150, size=44, color="C6.accent") + src(ILL, "0.3")),
dict(start="Walmart didn't raise the price", sfx=[],
        el=words("Walmart didn't raise the price.", at="0.05", size=100, y=380) + words("It changed what you have to trust.", at="@{It changed}", size=100, hl=["trust."], y=600)),
dict(start="The price tag used to be a promise", sfx=[('ep06-pop:0.25', '@{a promise you have to believe}')],
        el="<Center y={480}><PromisePair at={0.1} bAt={@{Now it's a promise}} a=\"THEN\" b=\"NOW\" /></Center>"),

# ======================= 8 · ФИНАЛ =======================
dict(start="Here's the part you still control", stock=K("s-cart-timelapse"), sfx=[],
        el=src(ILL, "0.3")),
dict(start="On the things you buy every week", stock=K("s-elderly-shop"), alt=(K("s-phone-photo"), "snap a photo"), sfx=[],
        el=plate("1 · SNAP A PHOTO OF THE SHELF PRICE", "@{snap a photo}", y=150, size=40, color="C6.accent") + src(ILL, "0.3")),
dict(start="Check the receipt before you leave", stock=K("s-receipts"), alt=(K("s-elderly-lot"), "If the register rang up"), sfx=[],
        el=plate("2 · CHECK THE RECEIPT BEFORE YOU LEAVE", "0.2", y=150, size=40, color="C6.accent", out="@{ask}") +
        plate("RANG UP MORE? ASK. YOU'RE ALLOWED.", "@{ask}", y=150, size=40, color="C6.accent") + src(ILL, "0.3")),
dict(start="And tell me in the comments", stock=K("s-elderly-store"), sfx=[],
        el=plate("SEEN A PRICE CHANGE IN FRONT OF YOU? WHICH STORE?", "0.3", y=150, size=38, color="C6.accent") + src(ILL, "0.3")),
dict(start="They're counting on you not noticing", stock=K("s-lot-cart"), alt=(K("s-elderly-lot"), "Hit subscribe"), end_pad=3.0, sfx=[('ep06-pop:0.25', '@{Hit subscribe}')],
        el='<Subscribe6 at={@{Hit subscribe}} />' + plate("ON A TV? SELECT “SUBSCRIBE” WITH YOUR REMOTE", "@{Watching on a TV}", y=880, size=38, color="C6.accent") + src(ILL, "0.3")),
]

EP["music_at"] = [
    ("Walmart is pulling the paper", "audio/t06/music-c0-open.mp3", 0.075),
    ("July second, 1962", "audio/t05/music-c2-history.mp3", 0.08),
    ("To be fair to Walmart", "audio/t08/fact-or-friction.mp3", 0.075),
    ("Most people think the scary part", "audio/t08/night-falls.mp3", 0.075),
    ("Now think about who this hits first", "audio/t08/shady-guise.mp3", 0.075),
    ("So let's go back to that letter", "audio/t12/music-c6-back.mp3", 0.08),
]

# урок T09/T10: графическим сценам — медленный свет фона (Drift), иначе неподвижность >3 с
for _sc in S:
    if not _sc.get("stock") and "live" not in _sc and "<LiveClip" not in _sc.get("el", "") and "<Evidence" not in _sc.get("el", "") and not _sc.get("el", "").startswith("<Drift>"):
        _sc["el"] = "<Drift>" + _sc["el"] + "</Drift>"
