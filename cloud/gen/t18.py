# T18 «Car Companies Got Greedy. Now Americans Are Done» — 18-й ролик They Saw You Coming (план сцен 11.12.2026).
# Формат A (широкая тема). Окраска: детектив-драма, сухие колкости (3–6 гэгов). Озвучка 15:11, 6 частей.
# Монтаж по «Живому монтажу» (10.12.2026): живые кадры ~50 % — местные и сетевые новостные сюжеты (CBS, WBZ, WMTW, Forbes,
#   News4JAX, ABC7, NBC4, CBC, FOX13, KTLA, 6abc, WCCO, CBS 8 и др.) БЕЗ их звука, под наш голос, с подписью источника;
#   их титры срезаны (верхние 80 % кадра, cloud/gen/t18-cut.py). Фото машин — Wikimedia Commons; улики — скриншоты статей;
#   сток Pexels — где живого кадра нет.
# Начало (0:00–1:45) — только живые кадры и улики, без стока и заставок (раздел «Начало ролика», 10.12.2026).
# Визуальная идея (своя): ЗАВОДСКОЙ ЦЕНИК НА СТЕКЛЕ (Sticker, src/brand/t18.tsx): $51 тыс. в начале → MARKET ADJUSTMENT
#   $69,554 → 1990 $11,211 → 2022 «наценка сверху» → TAX/TITLE/«PROTECTION» → в финале «рекорд» под штампом.
#   Отличие от T16 (ценник на полке), T17 (табличка CLOSED), T14 (лот аукциона).
# Петли: большая (почему цена встала и кто платит) 0:06 → 13:23; «что делала твоя машина» 2:15 → 10:08; цитата Фарли 6:03 → 7:18;
#   семя «make more by making less» 3:50 → 7:11 → 9:59 → 13:41. Человек: Melissa 0:42 → 9:02; старый пикап 0:31 → 14:48.
# Под ТВ и зрителя 55+: одна цифра на кадр, цифра держится ≥ 3 с, плашки на живых кадрах — вверху (у новостей внизу титры).
import json, os
from evid import ev

EP = dict(
    comp="T18Cars",
    words="src/videos/t18-cars-words.json",
    text="cloud/voice/t18-text",
    parts=6,
    broll="cloud/broll/t18.json",
    audio="audio/t18-voiceover.mp3",
    voice_vol=0.9,
    brand=["t03", "t14", "t17", "t18"],
    music=[],
    lens={},
)
_R = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
_clips = json.load(open(f"{_R}/cloud/broll/t18.json"))["clips"]
_names = [c["name"].split("-", 1)[1] for c in _clips]
K = lambda name: _names.index(name) + 1
_l = os.path.join(os.path.dirname(__file__), "t18-lens.json")
if os.path.exists(_l): EP["lens"] = {int(k): v for k, v in json.load(open(_l)).items()}
_LIVE = {f[:-4] for f in os.listdir(f"{_R}/public/broll/t18live")} if os.path.isdir(f"{_R}/public/broll/t18live") else set()
_LL = os.path.join(os.path.dirname(__file__), "t18-live-lens.json")
LLEN = json.load(open(_LL)) if os.path.exists(_LL) else {}
MISSING = []
jd = lambda x: json.dumps(x, ensure_ascii=False)
BAD = {"wral-profits", "cbt-repo", "kbb-versa", "kbb-age", "carpro-nov", "axios-makeless", "axios-inventory", "aw-ford5", "edmunds-q3", "krdo-cnn"}  # пейволл, проверка на бота, реклама


def has(ep, name, phrase=None):
    p = f"{_R}/public/evidence/{ep}/{name}.json"
    if not os.path.exists(p): return False
    return phrase is None or phrase in json.load(open(p)).get("finds", {})


def doc(name, marks=(), source=None, fb="", **kw):
    """улика, если скачалась и фразы найдены; иначе запасной el (fb)"""
    if name in BAD or not has("t18", name) or any(not has("t18", name, d) for d, _ in marks):
        MISSING.append(name); return fb
    kw.setdefault("zoom", 0.85)
    return ev("t18", name, marks=list(marks), source=source, frame="screen", **kw)


def plate(text, at, y=150, x=960, size=42, color="C6.accent", out=None):
    o = f" out={{{out}}}" if out else ""
    return f'<Center x={{{x}}} y={{{y}}}><In at={{{at}}}{o} from="fade"><Plate6 at={{{at}}}><Label6 at={{{at}}} size={{{size}}} color={{{color}}}>{text}</Label6></Plate6></In></Center>'


def src(text, at="0.3"):
    return f"<Source6 at={{{at}}}>{text}</Source6>"


def big(value, label, at="0.1", color="C6.accent", size=220, y=440):
    return f'<Center y={{{y}}}><BigNum at={{{at}}} size={{{size}}} color={{{color}}} label="{label}">{value}</BigNum></Center>'


def words(text, at="0.1", size=100, hl=None, y=480):
    return f'<Center y={{{y}}}><Words text={jd(text)} at={{{at}}} size={{{size}}} maxW={{1500}} hl={{{jd(hl or [])}}} /></Center>'


def L(*clips, srcl=None):
    """живые куски подряд: L("fb-row", ("cbs-sticker", "@{фраза}")) — без звука; отсутствующие пропускаются.
    Если не нашлось ни одного — пустая строка (сцена тогда держится на stock/фоне)."""
    items = []
    for c in clips:
        f, at = (c, None) if isinstance(c, str) else c
        if f not in _LIVE: MISSING.append(f); continue
        items.append("{ f: %s, len: %s%s }" % (jd(f), LLEN.get(f, 6), f", at: {at}" if at and items else ""))
    if not items: return ""
    s = f' src="{srcl}"' if srcl else ""
    return "<LiveSeq dur={DUR}" + s + " clips={[" + ", ".join(items) + "]} />"


def live(*clips, srcl=None, fb=None):
    """сцена на живых кадрах; если кусков нет — запасной сток fb (номер)"""
    e = L(*clips, srcl=srcl)
    return e, (None if e else fb)


def sticker(rows=(), total=None, model="NEW VEHICLE", year="2026", stamp=None, stampAt=None, x=960, y=540, w=760, at="0.05"):
    rs = ", ".join("{ label: %s, value: %s, at: %s%s }" % (jd(l), jd(v), a, ", red: true" if len(r) > 3 and r[3] else "") for r in rows for (l, v, a) in [r[:3]])
    t = " total={{ label: %s, value: %s, at: %s }}" % (jd(total[0]), jd(total[1]), total[2]) if total else ""
    st = f' stamp="{stamp}" stampAt={{{stampAt}}}' if stamp else ""
    return f'<Center x={{{x}}} y={{{y}}}><Sticker at={{{at}}} model={jd(model)} year="{year}" w={{{w}}} rows={{[{rs}]}}{t}{st} /></Center>'


def quote(text, who, srcq, at="0.05", w=1300, y=520):
    return f'<Center y={{{y}}}><PaperQuote at={{{at}}} text={jd(text)} who={jd(who)} src={jd(srcq)} w={{{w}}} /></Center>'


def updown(a, b, bat, note=None, noteAt=None, y=520):
    n = f' note={jd(note)} noteAt={{{noteAt}}}' if note else ""
    return f'<Center y={{{y}}}><UpDown at={{0.05}} a={{{{ label: {jd(a[0])}, value: {jd(a[1])} }}}} b={{{{ label: {jd(b[0])}, value: {jd(b[1])}, at: {bat} }}}}{n} /></Center>'


def S_(start, el="", stock=None, alt=None, **kw):
    """сцена: если el — живые куски (кортеж из live()), берём их; иначе обычная"""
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
WM = lambda lic, what="": src(f"{what}Photo: Wikimedia Commons · {lic}", "0.3")
CBS = "CBS NEWS"
WBZ = "WBZ · CBS NEWS BOSTON"
WMTW = "WMTW NEWS 8"
FB = "FORBES"
C1, C2, C3, C4, C5, C6x, C7, C8 = (1, "Today"), (2, "The Old Deal"), (3, "Why It Got Hard"), (4, "The Reversal"), (5, "The Price of Less"), (6, "The Car That Sold You"), (7, "The Quiet No"), (8, "The Answer")

S = [
# ======================= 0 · ЗАГАДКА (0:00–0:42) — только живое =======================
S_("The average new car in America", live("fb-row", ("cbs-sticker", "@{fifty-one thousand}"), srcl=FB + " · " + CBS, fb=K("s-lot-dolly")),
   sfx=[('ep06-kaching:0.25', '@{fifty-one thousand}')], hard=True,
   over=plate("AVERAGE NEW CAR · $51,000+", "@{fifty-one thousand}", out="@{A record}") + plate("A RECORD", "@{A record}", size=56) + src("Kelley Blue Book · October 2026", "@{A record}")),
S_("And last month, something strange", live("fb-storage", srcl=FB, fb=K("s-lot-aerial-full"))),
S_("For the first November", doc("cox-nov-atp", [("51,091", "did not go up")], source="COX AUTOMOTIVE · KELLEY BLUE BOOK · NOV 2026",
       fb=L("wm-aerial-cars", srcl=WMTW) + plate("THE PRICE DID NOT GO UP", "@{did not go up}")),
   sfx=[('ep06-stamp:0.25', '@{did not go up}')]),
S_("Not because car companies got generous", live("cbs-palm-lot", ("cbs-sale", "@{Because people stopped}"), srcl=CBS, fb=K("s-lot-empty-aerial")),
   over=plate("NOT GENEROSITY", "0.2", out="@{Because people stopped}") + plate("PEOPLE STOPPED BUYING", "@{Because people stopped}")),
S_("Sales fell about eight percent", live("fb-flags", srcl=FB, fb=K("s-lot-aerial-full2")), sfx=[('impact:0.3', '@{eight percent}')],
   over=plate("NOVEMBER SALES · −8%", "@{eight percent}", size=56) + src("CarPro · Dec 2026", "@{eight percent}")),
S_("And the man who runs Ford", live("cbs-bronco", ("wbz-truck", "@{killed almost every}"), ("cnbc-4", "@{is now promising}"), srcl=CBS + " · " + WBZ + " · CNBC", fb=K("p-ford-dealer-tx")),
   over=plate("FORD", "0.2", out="@{killed almost every}") + plate("KILLED ITS CHEAP CARS", "@{killed almost every}", out="@{is now promising}") + plate("NOW PROMISING CHEAPER CARS", "@{is now promising}")),
S_("So how did the car", live("cbs-traffic", ("wm-lot", "@{turn into something}"), srcl=CBS + " · " + WMTW, fb=K("s-traffic-jam")),
   over=plate("THE ONE BIG THING YOU COULD COUNT ON", "@{the one big thing}", size=38, out="@{turn into something}") + plate("…THAT PEOPLE WALK AWAY FROM", "@{walk away}")),
S_("And who is paying for it now", live("wbz-signing", srcl=WBZ, fb=K("s-dealer-signing")),
   over=plate("WHO IS PAYING FOR IT NOW?", "0.2", size=50)),

# ======================= 1 · СЕГОДНЯ (0:42–2:42) =======================
S_("Start with Melissa Dickerson", tag=C1, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')],
   el=doc("be-melissa", [("Dickerson", "Melissa Dickerson")], source="BLACK ENTERPRISE · VIA CNN",
          fb=L("wm-desk", srcl=WMTW) + plate("MELISSA DICKERSON · ORTING, WASHINGTON", "@{Melissa Dickerson}", size=38))),
S_("Her car payment was four hundred", live("wm-keys-paper", srcl=WMTW, fb=K("s-calc-money")),
   over=plate("HER PAYMENT · $400 A MONTH", "@{four hundred}")),
S_("Then her son totaled her Acura", live("wm-honda-lot", ("jax-3", "@{So she went}"), ("wm-used-price", "@{With a used SUV}"), srcl=WMTW, fb=K("s-tow-suv-flatbed")),
   over=plate("HER ACURA · TOTALED", "@{totaled}", out="@{Not with a new car}") + plate("REPLACEMENT · A USED SUV", "@{With a used SUV}")),
S_("Her new payment", sfx=[('impact:0.3', '@{Eleven HUNDRED}')],
   el=updown(("BEFORE", "$400"), ("NOW · A USED SUV", "$1,100"), "@{Eleven HUNDRED}", note="A MONTH", noteAt="@{a month}")),
S_("For a used car", live("wm-crv", srcl=WMTW, fb=K("s-couple-kitchen-bills")), over=plate("FOR A USED CAR", "0.1", size=56)),
S_("And she is not some rare case", live("jax-1", ("jax-2", "@{One in five}"), ("cbs-sticker2", "@{a thousand dollars}"), srcl="NEWS4JAX · " + CBS, fb=K("s-man-calc")),
   sfx=[('ep06-pop:0.25', '@{One in five}')],
   over=plate("1 IN 5 NEW-CAR LOANS · $1,000+ A MONTH", "@{One in five}", size=40) + src("Edmunds · 2026", "@{One in five}")),
S_("That's not a car payment", live("cbs-desk", ("wm-desk", "@{With cup holders}"), srcl=CBS + " · " + WMTW, fb=K("s-dealer-man-buying")), sfx=[('ep06-scratch:0.3', '@{With cup holders}')],
   over=plate("THAT'S RENT", "@{That's rent}", size=60, out="@{With cup holders}") + plate("…WITH CUP HOLDERS", "@{With cup holders}", size=60)),
S_("And it isn't only the price", live("abc7-1", ("nbc4-1", "@{the way they get}"), srcl="ABC7 CHICAGO · NBC4", fb=K("s-dealer-salesman")),
   over=plate("IT'S THE WAY THEY GET YOU TO THE PRICE", "@{the way they get}", size=40)),
S_("In San Antonio, a man ordered", live("nbc4-1", ("fox13-2", "@{The dealer accepted}"), srcl="NBC4 · FOX 13", fb=K("p-lightning2")),
   over=plate("SAN ANTONIO · A NEW FORD PICKUP", "@{San Antonio}", out="@{The dealer accepted}") + plate("ORDER ACCEPTED · DEAL DONE", "@{The dealer accepted}")),
S_("A few hours later, his phone rang", sfx=[('ep06-stamp:0.3', '@{ten thousand dollars}')],
   el=doc("tfl-sanantonio", [("10,000", "ten thousand dollars")], source="TFLTRUCK · READER REPORT · 2022",
          fb=sticker([("ORDER", "ACCEPTED", "0.2"), ("DEALER ADD-ON", "+$10,000", "@{ten thousand dollars}", True)], model="FORD PICKUP · ORDER", year="2021"))),
S_("After saying yes", live("nbc4-2", srcl="NBC4 COLUMBUS", fb=K("s-dealer-man-talk")), over=plate("AFTER SAYING YES", "0.1", size=60)),
S_("In Florida, a Ford dealer", live("fox13-1", ("nbc4-3", "@{On one electric pickup}"), srcl="FOX 13 · NBC4", fb=K("p-lightning")),
   over=plate("FLORIDA · ONE ELECTRIC FORD PICKUP", "@{On one electric pickup}", size=40) + plate("“MARKET ADJUSTMENT”", "@{market adjustment}", y=930, size=48)),
S_("Sixty-nine thousand", stock=K("p-lightning"), dim=0.55, sfx=[('impact:0.35', '0.05'), ('ep06-kaching:0.25', '@{more than a hundred}')],
   el=sticker([("BASE PRICE", "MSRP", "0.05"), ("MARKET ADJUSTMENT", "$69,554", "0.1", True)], total=("TOTAL", "$140,603", "@{more than a hundred}"), model="FORD F-150 LIGHTNING", year="2022", y=560)),
S_("When people noticed", sfx=[],
   el=doc("iev-69554", [("69,554", "When people noticed")], source="INSIDEEVS · 2022",
          fb=doc("nbc-69554", [("69,554", "When people noticed")], source="NOTEBOOKCHECK · 2022",
                 fb=L("fox13-2", srcl="FOX 13") + plate("THE DEALER: “A MISTAKE”", "@{a mistake}"))) + plate("THE DEALER: “A MISTAKE”", "@{a mistake}", y=930)),
S_("Sure, happens to all of us", live("cbc-2", srcl="CBC NEWS", fb=K("s-man-calc")), sfx=[('ep06-pop:0.25', '@{your hand writes}')],
   over=plate("MEANT TO WRITE $5,000…", "@{You mean to write}", out="@{your hand writes}") + plate("…HAND WROTE $70,000", "@{your hand writes}")),
S_("Near Chicago, it was the Ford Maverick", stock=K("p-maverick"), alt=(K("p-maverick2024"), "around twenty thousand"),
   el=plate("FORD MAVERICK · BUILT FOR A BUDGET", "@{The little truck}", out="@{around twenty thousand}") + plate("ABOUT $20,000", "@{around twenty thousand}") + WM("CC BY-SA 4.0")),
S_("On one lot, it showed up", sfx=[('ep06-stamp:0.3', '@{fifteen-thousand-dollar}')],
   el=doc("ct-maverick", [("15,000", "fifteen-thousand-dollar")], source="CLEANTECHNICA · APRIL 2022",
          fb=sticker([("FORD MAVERICK", "~$20,000", "0.1"), ("DEALER MARKUP", "+$15,000", "@{fifteen-thousand-dollar}", True)], model="FORD MAVERICK", year="2022"))),
S_("Those are the stories about buying", live("jax-6", ("onstar-5", "@{nothing to do with buying}"), srcl="NEWS4JAX · 6ABC", fb=K("s-man-driving")),
   over=plate("THE MOST BRAZEN PART", "@{the most brazen}", out="@{nothing to do}") + plate("HAS NOTHING TO DO WITH BUYING", "@{nothing to do}")),
S_("It's about what your car was doing", live("onstar-1", ("onstar-4", "@{who it was talking to}"), ("onstar-2", "@{who got paid}"), srcl="6ABC PHILADELPHIA", fb=K("s-car-interior")),
   over=plate("WHAT YOUR CAR DID AFTER YOU DROVE IT HOME", "0.2", size=38, out="@{who it was talking to}") + plate("WHO IT WAS TALKING TO", "@{who it was talking to}", out="@{who got paid}") + plate("WHO GOT PAID", "@{who got paid}")),
S_("We'll get there", live("f90-1", ("wm-aerial-dealer", "@{how the deal used to work}"), ("wbz-aerial", "@{one of them}"), srcl="1990 FORD DEALER AD · " + WMTW, fb=K("s-vintage-driveway")),
   over=plate("FIRST · HOW THE DEAL USED TO WORK", "@{how the deal used to work}", size=40)),

# ======================= 2 · СТАРЫЙ ДОГОВОР (2:42–4:05) =======================
S_("In 1990, you could drive", tag=C2, hard=True, sfx=[('ep06-whoosh:0.2', '0.05'), ('ep06-kaching:0.25', '@{eleven thousand}')],
   el=L("f90-2", srcl="FORD TRUCKS TV AD · 1990") + sticker([("FORD F-SERIES PICKUP", "NEW", "0.3")], total=("FROM", "$11,211", "@{eleven thousand}"), model="FORD F-SERIES", year="1990", x=1380, y=560, w=560),
   stock=None),
S_("That was the American deal", stock=K("p-f150-1990"), archive=True, alt=(K("p-f150-1990b"), "the truck in the driveway"),
   el=plate("YOU WORKED · YOU SAVED A LITTLE", "@{You worked}", out="@{the truck in the driveway}") + plate("AND THE TRUCK WAS YOURS", "@{the truck in the driveway}", out="@{Not the bank's}") + plate("NOT THE BANK'S FOR SEVEN YEARS", "@{Not the bank's}") + WM("CC0 · CC BY-SA 4.0", "1990 Ford F-150 · ")),
S_("And it wasn't only trucks", stock=K("p-civic2019"), alt=(K("p-corolla2019"), "a Toyota Corolla"),
   el=plate("2019 · HONDA CIVIC", "@{a Honda Civic}", out="@{a Toyota Corolla}") + plate("2019 · TOYOTA COROLLA", "@{a Toyota Corolla}", out="@{both started under}") + plate("BOTH STARTED UNDER $20,000", "@{both started under}") + WM("CC BY-SA 4.0 · CC0")),
S_("Today, the cheapest F-one-fifty", stock=K("p-f150-2021"), sfx=[('ep06-pop:0.25', '@{just under forty}')],
   el=sticker([("FORD F-150 XL", "BASE", "0.2")], total=("FROM", "≈$40,000", "@{just under forty}"), model="FORD F-150 XL", year="2026", x=1380, y=560, w=560) + WM("CC BY-SA 4.0", "2021 Ford F-150 · ")),
S_("And the average full-size pickup", live("wm-aerial2", ("cbs-lot-aerial", "@{almost seventy-two}"), srcl=WMTW + " · " + CBS, fb=K("s-lot-storage-drone")),
   sfx=[('impact:0.3', '@{almost seventy-two}')],
   over=plate("AVERAGE FULL-SIZE PICKUP ON A LOT", "0.2", out="@{almost seventy-two}") + plate("≈ $72,000", "@{almost seventy-two}", size=64) + src("Kelley Blue Book via OPB · Nov 2026", "@{almost seventy-two}")),
S_("Between 1990 and 2023", sfx=[],
   el=doc("ws-f150", [("231", "five times faster")], source="WOLF STREET · 2023",
          fb=updown(("NEW-CAR PRICES (CPI) · 1990→2023", "+43%"), ("FORD F-150 XLT", "+231%"), "@{five times faster}"))),
S_("So the truck didn't just keep up", live("f90-3", srcl="FORD TRUCKS TV AD · 1990", fb=K("s-truck-sunset")), sfx=[('ep06-pop:0.25', '@{And then waved}')],
   over=plate("IT LAPPED INFLATION", "@{it lapped it}", out="@{And then waved}") + plate("…AND THEN WAVED", "@{And then waved}")),
S_("Somewhere along the way", stock=K("s-highway-sunset"), alt=(K("s-man-car-bw"), "Remember it"),
   el=plate("THE DEAL FLIPPED", "@{the deal flipped}", out="@{comes with one sentence}") + plate("ONE SENTENCE · REMEMBER IT", "@{comes with one sentence}") + src(ILL, "0.3")),
S_("Sometimes, you can make more", sfx=[('t02-paper:0.3', '0.05')],
   el=quote("Sometimes you can make more by making less.", "BUSINESS NEWS REPORT", "AXIOS · JANUARY 2023")),
S_("That line ran in a business news report",
   el=doc("axios-makeless", [("make more by making less", "That line ran")], source="AXIOS · JANUARY 6, 2023",
          fb=quote("Sometimes you can make more by making less.", "BUSINESS NEWS REPORT", "AXIOS · JANUARY 2023"))),
S_("It sounds like advice from a fortune cookie", stock=K("s-calc-money"), sfx=[('ep06-pop:0.25', '@{business plan}')],
   el=plate("FORTUNE-COOKIE ADVICE?", "0.1", out="@{business plan}") + plate("A BUSINESS PLAN", "@{business plan}", size=56) + src(ILL, "0.3")),

# ======================= 3 · ПОЧЕМУ СТАЛО ТРУДНО (4:05–6:12) =======================
S_("So who flipped the deal", tag=C3, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')], stock=K("s-factory-pedestal"), alt=(K("s-lot-dolly"), "It started with a decision"),
   el=plate("NOT A VILLAIN · A DECISION", "@{It didn't start}") + src(ILL, "0.3")),
S_("To be fair, nobody at a car company", live("chi-2", srcl="CBS CHICAGO · 2018", fb=K("s-factory-auto")),
   over=plate("TO BE FAIR", "0.1")),
S_("In 2018, Ford looked at its sales", live("cnbc-4", ("chi-4", "@{not sedans}"), srcl="CNBC · CBS CHICAGO", fb=K("s-factory-pedestal")),
   over=plate("2018 · AMERICANS BUY TRUCKS AND SUVS", "@{saw Americans buying}", size=40, out="@{not sedans}") + plate("NOT SEDANS", "@{not sedans}")),
S_("So it announced it would stop",
   el=doc("tc-ford2018", [("Mustang", "regular cars")], source="TECHCRUNCH · APRIL 25, 2018", zoom=0.75)),
S_("Fiesta, Focus, Fusion, Taurus", stock=K("p-fiesta"), alt=[(K("p-fusion"), "Fusion"), (K("p-taurus"), "Taurus")],
   sfx=[('ep06-stamp:0.25', '@{Fusion}'), ('ep06-stamp:0.25', '@{Taurus}'), ('thud:0.3', '@{gone}')],
   el=plate("FIESTA · FOCUS", "0.05", out="@{Fusion}") + plate("FUSION", "@{Fusion}", out="@{Taurus}") + plate("TAURUS", "@{Taurus}", out="@{gone}") + plate("GONE", "@{gone}", size=64) + WM("CC BY 2.0 · CC BY-SA 4.0 · CC BY 4.0")),
S_("Of its classic cars, only the Mustang", stock=K("p-mustang"),
   el=plate("ONLY THE MUSTANG SURVIVED", "@{only the Mustang}") + WM("CC BY-SA 4.0", "2024 Ford Mustang · ")),
S_("Ford said demand was falling", live("chi-5", ("scripps-4", "@{Within a couple}"), srcl="CBS CHICAGO · NEWSY", fb=K("s-lot-dolly")),
   over=plate("FORD: DEMAND FALLING · NOT PROFITABLE ENOUGH", "0.2", size=36, out="@{ninety percent}") +
      plate("~90% · TRUCKS · SUVS · WORK VANS", "@{ninety percent}", size=48) + src("NPR · TechCrunch · 2018", "@{ninety percent}")),
S_("Fair enough", live("wbz-show", srcl=WBZ, fb=K("s-man-showroom")), over=plate("FAIR ENOUGH · PEOPLE WERE BUYING TRUCKS", "0.1", size=40)),
S_("But notice what disappeared", live("chi-3", ("scripps-2", "@{The cheapest way}"), srcl="CBS CHICAGO · NEWSY", fb=K("p-fusion")),
   over=plate("WHAT DISAPPEARED WITH THE SEDANS?", "0.1", out="@{The cheapest way}") + plate("THE CHEAPEST WAY INTO A NEW FORD", "@{The cheapest way}")),
S_("Then came the pandemic", live("chip-1", srcl="CBS BOSTON · 2021", fb=K("s-chip-board")), over=plate("THEN CAME THE PANDEMIC", "0.1")),
S_("A tiny computer chip", stock=K("s-chip-board"), el=plate("A CHIP SMALLER THAN YOUR FINGERNAIL", "0.1", size=40) + src(ILL, "0.3")),
S_("Without it, factories", live("chip-2", srcl="CNBC · 2021", fb=K("s-factory-pedestal")), over=plate("NO CHIP · NO CAR", "0.1")),
S_("Dealer lots that used to stretch", live("chip-3", ("chip-4", "@{In 2019}"), srcl="ABC7 CHICAGO · CBS BOSTON", fb=K("s-lot-empty-aerial")),
   over=plate("DEALER LOTS WENT EMPTY", "@{went empty}", out="@{By the summer}") + plate("SUMMER 2022 · 1.1 MILLION IN STOCK", "@{By the summer}", out="@{In 2019}") + plate("2019 · 3.5 MILLION+", "@{In 2019}") + src("Axios · July 2022", "@{By the summer}")),
S_("Steel cost more", stock=K("s-steel-forge"), alt=[(K("s-cargo-port"), "Shipping cost more"), (K("s-factory-robots"), "Every new safety")],
   el=plate("STEEL ↑", "0.05", out="@{Shipping cost more}") + plate("SHIPPING ↑", "@{Shipping cost more}", out="@{Every new safety}") + plate("SAFETY SYSTEMS ↑", "@{Every new safety}", out="@{All of that}") + plate("ALL TRUE", "@{All of that}") + src(ILL, "0.3")),
S_("So, the car companies had a real problem", stock=K("s-lot-empty-aerial"), alt=(K("s-calc-money"), "Higher costs"), dim=0.62, sfx=[('ep06-pop:0.25', '@{The price}')],
   el=words("Fewer cars + higher costs = ?", hl=["?"], size=104) + '<Center y={760}><In at={@{The price}} from="fade"><Label6 at={@{The price}} size={84} color={C6.accent}>THE PRICE</Label6></In></Center>'),
S_("Now, here's where most people think", live("abc7-4", ("nbc4-4", "@{Shortage ends}"), srcl="ABC7 CHICAGO · NBC4", fb=K("s-dealer-man-talk")),
   over=plate("SHORTAGE", "@{Shortage}", out="@{Prices jump}") + plate("PRICES JUMP", "@{Prices jump}", out="@{Shortage ends}") + plate("SHORTAGE ENDS", "@{Shortage ends}", out="@{Prices come back}") + plate("PRICES COME BACK DOWN", "@{Prices come back}")),
S_("That's not what happened", live("cbc-3", ("abc7-6", "@{What happened was}"), srcl="CBC NEWS · ABC7", fb=K("s-dealer-couple")), sfx=[('thud:0.3', '0.1')],
   over=plate("THAT'S NOT WHAT HAPPENED", "0.1", out="@{What happened was}") + plate("MUCH SMARTER · FOR YOU, MUCH WORSE", "@{What happened was}", size=40)),
S_("And we don't have to guess", live("scripps-3", srcl="NEWSY", fb=K("s-factory-auto")),
   over=plate("FORD'S CEO TOLD A MAGAZINE", "@{The man who runs Ford}", out="@{In his own words}") + plate("IN HIS OWN WORDS", "@{In his own words}")),

# ======================= 4 · РАЗВОРОТ (6:12–7:55) =======================
S_("In January 2021", tag=C4, hard=True, sfx=[('ep06-whoosh:0.2', '0.05'), ('impact:0.3', '@{eighty out of}')],
   el=updown(("JAN 2021 · PAID OVER STICKER", "2 IN 100"), ("JAN 2022", "80 IN 100"), "@{eighty out of}", note="EDMUNDS VIA ABC7", noteAt="@{eighty out of}")),
S_("Think about that", live("nbc4-3", ("abc7-3", "@{You walked in}"), srcl="NBC4 · ABC7", fb=K("s-dealer-couple")),
   alt=(K("s-dealer-signing"), "You walked in"),
   over=plate("THE STICKER WAS WHERE HAGGLING STARTED", "@{the sticker was where}", size=38, out="@{You walked in}") + plate("YOU WALKED OUT A COUPLE THOUSAND UNDER", "@{you walked out}", size=38)),
S_("In 2022, the sticker became the floor", sfx=[('ep06-stamp:0.3', '@{Market adjustment}')],
   el=L("abc7-3", ("nbc4-2", "@{Remember the Florida}"), srcl="ABC7 CHICAGO · NBC4") + plate("THE STICKER BECAME THE FLOOR", "@{became the floor}", out="@{Remember the Florida}") + plate("“MARKET ADJUSTMENT”", "@{Market adjustment}", size=52)),
S_("And 2022 turned out to be the worst", stock=K("s-lot-empty-aerial"), alt=(K("s-lot-aerial-full2"), "the fewest since"), dim=0.6,
   el=doc("wral-profits", [("2011", "the fewest since")], source="CNN VIA WRAL · JANUARY 2023",
          fb=big("13.7M", "2022 SALES · FEWEST SINCE 2011", at="@{thirteen point seven}"))),
S_("And at the very same time", live("scripps-4", ("cnbc-3", "@{car and parts makers}"), ("jax-5", "@{Dealers reported}"), srcl="NEWSY · NEWS4JAX", fb=K("s-counting-money")),
   sfx=[('ep06-kaching:0.25', '@{biggest profits}')],
   over=plate("CARMAKERS · BIGGEST PROFITS SINCE 2016", "@{biggest profits}", size=40, out="@{Dealers reported}") + plate("DEALERS · RECORD PROFITS", "@{Dealers reported}") + src("CNN via WRAL · 2023", "@{biggest profits}")),
S_("Worst sales in a decade", sfx=[('ep06-pop:0.25', '@{Best profits}')],
   el=words("Worst sales in a decade.", hl=["Worst"], size=96, y=400) + '<Center y={640}><In at={@{Best profits}} from="fade"><Words text="Best profits in years." at={@{Best profits}} size={96} hl={["Best"]} /></In></Center>'),
S_("Remember the sentence", stock=K("s-lot-aerial-full"), dim=0.6, sfx=[('t02-paper:0.3', '0.05')],
   el=quote("Make more by making less.", "THERE IT IS · IN REAL LIFE", "AXIOS · JANUARY 2023", w=1200)),
S_("And this year, the head of Ford",
   el=doc("aol-farley", [], source="CAR AND DRIVER INTERVIEW VIA AOL · 2026", zoom=0.7)),
S_("If you could build a vehicle", sfx=[('t02-paper:0.3', '0.05')],
   el=quote("If you could build a vehicle, you were going to sell it basically at 30 or 40 percent higher prices than before COVID.", "JIM FARLEY · FORD CEO", "CAR AND DRIVER · 2026", w=1500)),
S_("thirty or forty percent", sfx=[('impact:0.3', '0.05')],
   stock=K("s-dealer-talking"), dim=0.6, el=big("30–40%", "HIGHER THAN BEFORE COVID", at="0.05") + plate("FOR BASICALLY THE SAME KIND OF CAR", "@{For basically}", y=930, size=40)),
S_("He called the pandemic boom",
   el=doc("aol-farley2", [("false signal", "a false signal")], source="CAR AND DRIVER VIA AOL · 2026",
          fb=words("“A false signal.”", hl=["false"], size=120)) + plate("A SIGNAL THAT MAKES YOU RICH…", "@{But a signal}", y=930, size=40)),
S_("The chips came back", stock=K("s-chip-board"), alt=[(K("s-factory-auto"), "The factories came back"), (K("p-f150-2021"), "The trucks came back")],
   el=plate("CHIPS ✓", "0.05", out="@{The factories}") + plate("FACTORIES ✓", "@{The factories}", out="@{The trucks}") + plate("TRUCKS ✓", "@{The trucks}") + src(ILL, "0.3")),
S_("The prices didn't", sfx=[('ep06-stamp:0.3', '0.5')],
   el=sticker([("AVERAGE NEW VEHICLE", "OCT 2026", "0.05")], total=("PRICE", "$51,000+", "0.25"), stamp="STILL UP", stampAt="0.5", model="THE PRICES DIDN'T COME BACK", year="2026")),

# ======================= 5 · ЦЕНА «МЕНЬШЕГО» (7:55–10:20) =======================
S_("Remember the cheap car", tag=C5, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')],
   el=L("cnbc-1", ("cnbc-5", "@{three new cars}"), srcl="CNBC · 2026"),
   over=plate("2024 · THREE NEW CARS UNDER $20,000", "@{three new cars}", size=40)),
S_("Then Mitsubishi pulled the Mirage", live("cnbc-6", srcl="CNBC", fb=K("s-lot-empty-aerial")), over=plate("MITSUBISHI MIRAGE · PULLED", "0.1")),
S_("Then Nissan cancelled the Versa", stock=K("p-versa"), sfx=[('ep06-stamp:0.3', '@{cancelled the Versa}')],
   el=plate("NISSAN VERSA · $17,390 · CANCELED", "@{cancelled the Versa}", size=40) + WM("CC BY-SA 4.0", "2020 Nissan Versa · ")),
S_("Today, the number is", stock=K("s-lot-empty-aerial"), dim=0.65, sfx=[('impact:0.4', '@{Zero}')],
   el=big("0", "NEW CARS UNDER $20,000", at="@{Zero}", size=320) + src("CNN via KRDO · Carscoops · KBB", "@{Zero}")),
S_("The cheapest new vehicle on sale", stock=K("p-venue"), sfx=[('ep06-kaching:0.25', '@{twenty-two thousand}')],
   el=plate("CHEAPEST NEW VEHICLE · HYUNDAI VENUE", "0.1", size=40, out="@{twenty-two thousand}") + plate("$22,150", "@{twenty-two thousand}", size=64) + WM("CC BY-SA 4.0", "2023 Hyundai Venue · ")),
S_("And that's before tax", sfx=[('ep06-pop:0.25', '@{calls protection}')],
   el=sticker([("BASE PRICE", "$22,150", "0.05"), ("TAX", "+", "@{tax}"), ("TITLE", "+", "@{title}"), ("“PROTECTION”", "+ ???", "@{calls protection}", True)], model="HYUNDAI VENUE", year="2026")),
S_("So people did what people always do", stock=K("s-couple-kitchen-bills"), alt=(K("s-couple-kitchen-bills2"), "They stretched"),
   el=plate("THEY STRETCHED", "@{They stretched}", size=56) + src(ILL, "0.3")),
S_("This fall, the average payment", stock=K("s-calc-money"), dim=0.6, sfx=[('ep06-kaching:0.25', '@{seven hundred}')],
   el=doc("edmunds-q3", [("787", "seven hundred")], source="EDMUNDS · Q3 2026",
          fb=big("$787", "AVERAGE NEW-CAR PAYMENT · RECORD", at="@{seven hundred}"))),
S_("And among buyers paying a thousand", stock=K("s-elderly-expenses"), sfx=[('impact:0.3', '@{sixty-nine percent}')],
   el=big("69%", "OF $1,000+ BUYERS · LOANS OF 6+ YEARS", at="@{sixty-nine percent}", size=200) + src("Edmunds · Q3 2026", "@{sixty-nine percent}")),
S_("Six years", live("wm-engine", ("cnbc-2", "@{Plenty of those}"), ("wbz-hood", "@{new brakes}"), ("jax-6", "@{new battery}"), srcl=WMTW + " · " + WBZ + " · NEWS4JAX", fb=K("s-mechanic-under")),
   over=plate("6 YEARS", "0.05", size=60, out="@{Plenty of those}") + plate("NEW TIRES", "@{new tires}", out="@{new brakes}") + plate("NEW BRAKES", "@{new brakes}", out="@{new battery}") + plate("NEW BATTERY · STILL PAYING", "@{new battery}")),
S_("Remember Melissa",
   el=doc("be-melissa", [("1,100", "Remember Melissa")], source="BLACK ENTERPRISE · VIA CNN",
          fb=L("wm-used-price") + plate("MELISSA · $1,100 A MONTH · USED SUV", "0.2", size=40))),
S_("She was told her interest rate", sfx=[('ep06-stamp:0.3', '@{fifteen percent}')],
   el=sticker([("INTEREST RATE", "15%", "@{fifteen percent}", True), ("LOAN TERM", "72 MONTHS", "@{seventy-two months}", True)], total=("PAYMENT", "$1,100/MO", "@{To make the payment fit}"), model="MELISSA'S USED SUV", year="LOAN")),
S_("And with the car payment and the rent", stock=K("s-card-reader"), alt=(K("s-couple-phone-worried"), "food and utility"),
   el=plate("CAR PAYMENT ↑ · RENT ↑", "0.2", out="@{food and utility}") + plate("FOOD AND UTILITIES · ON CREDIT CARDS", "@{food and utility}", size=40) + src(ILL, "0.3")),
S_("Six years of payments", live("wm-crv", srcl=WMTW, fb=K("s-man-car-bw")),
   over=plate("6 YEARS OF PAYMENTS · FOR A CAR ALREADY USED", "0.2", size=38)),
S_("And early this year, almost one in three", live("atl-1", ("atl-3", "@{still owed more}"), ("wthr-1", "@{So that old debt}"), srcl="ATLANTA NEWS FIRST · WTHR", fb=K("s-dealer-man-buying")),
   sfx=[('ep06-pop:0.25', '@{one in three}')],
   over=plate("1 IN 3 TRADE-INS · OWED MORE THAN IT WAS WORTH", "@{one in three}", size=36, out="@{So that old debt}") + plate("ROLLED INTO THE NEW LOAN · RECORD", "@{So that old debt}", size=40) + src("Edmunds · Q1 2026", "@{one in three}")),
S_("You don't drive off the lot", live("wthr-2", ("atl-2", "@{You drive off with}"), srcl="WTHR · ATLANTA NEWS FIRST", fb=K("s-man-driving")),
   over=plate("NOT A NEW TRUCK…", "0.1", out="@{You drive off with}") + plate("YOUR OLD TRUCK'S DEBT · IN THE BACKSEAT", "@{You drive off with}", size=40)),
S_("For some families", live("repo-3", ("repo-2", "@{were repossessed}"), srcl="DAYTON 24/7 NOW · CBS 8 SAN DIEGO", fb=K("s-tow-suv-flatbed")),
   sfx=[('impact:0.3', '@{one point seven three}')],
   over=plate("2024 · 1.73 MILLION REPOSSESSED", "@{one point seven three}", size=48, out="@{the most since}") + plate("THE MOST SINCE 2009", "@{the most since}") + src("Cox Automotive via CBT News", "@{one point seven three}")),
S_("Make more by making less. Turns out", live("repo-4", ("repo-1", "@{It's your neighbor}"), srcl="CBS 8 · DAYTON 24/7 NOW", fb=K("s-tow-residential")), alt=(K("s-old-truck-towed"), "It's your neighbor"),
   over=plate("“LESS” HAS A FACE", "@{less has a face}", out="@{It's your neighbor}") + plate("YOUR NEIGHBOR · HIS TRUCK ON A HOOK", "@{It's your neighbor}", size=40)),
S_("And while all of that was going on", live("wcco-1", ("abc7-6", "@{I promised you}"), srcl="WCCO · ABC7", fb=K("s-car-interior")),
   over=plate("SOMETHING ELSE WAS HAPPENING", "0.2", out="@{I promised you}") + plate("WHAT YOUR CAR DID AFTER YOU DROVE IT HOME", "@{I promised you}", size=38)),

# ======================= 6 · МАШИНА, КОТОРАЯ ТЕБЯ ПРОДАЛА (10:20–12:15) =======================
S_("Picture an ordinary GM car", tag=C6x, hard=True, stock=K("p-chevy-dealer-tx"), alt=(K("p-rencen"), "Cadillac"), sfx=[('ep06-whoosh:0.2', '0.05')],
   el=plate("CHEVY · GMC · BUICK · CADILLAC", "@{Chevy}") + WM("CC BY-SA 3.0 · public domain")),
S_("You drive to work", live("onstar-1", ("onstar-5", "@{You brake a little}"), ("abc7-2", "@{You go a few}"), srcl="6ABC · ABC7", fb=K("s-traffic-jam")),
   over=plate("HARD BRAKE AT A YELLOW LIGHT", "@{You brake a little}", out="@{You go a few}") + plate("A FEW MILES OVER", "@{You go a few}")),
S_("Your car was writing it all down", stock=K("s-gps-traffic"), alt=(K("s-car-interior"), "every fast"), dim=0.5, sfx=[('click:0.3', '@{When each trip}'), ('click:0.3', '@{every hard}'), ('click:0.3', '@{every fast}'), ('click:0.3', '@{every time you went}')],
   el='<Center y={500}><Col gap={22}>' +
      ''.join(f'<In at={{@{{{ph}}}}} from="left"><Label6 at={{@{{{ph}}}}} size={{52}} color={{C6.ink}}>{t}</Label6></In>' for t, ph in [("✔ TRIP START · TRIP END", "When each trip"), ("✔ EVERY HARD BRAKE", "every hard"), ("✔ EVERY FAST START", "every fast"), ("✔ EVERY TIME OVER THE LIMIT", "every time you went")]) +
      '</Col></Center>' + plate("YOUR CAR WAS WRITING IT ALL DOWN", "0.1", size=40) + src(ILL, "0.3")),
S_("And according to attorneys general", stock=K("s-gps-traffic"), alt=(K("s-car-interior"), "insurance companies"), dim=0.72, sfx=[('ep06-whoosh:0.2', '@{data brokers}'), ('ep06-whoosh:0.2', '@{insurance companies}'), ('impact:0.3', '@{raising them}')],
   el='<Center y={520}><DataChain title="ACCORDING TO ATTORNEYS GENERAL FROM 36 STATES" nodes={[{ text: "YOUR CAR", sub: "GM", at: 0.2 }, { text: "DATA BROKERS", sub: "SOLD TO", at: @{data brokers} }, { text: "INSURERS", sub: "RESOLD TO", at: @{insurance companies} }, { text: "YOUR RATE", sub: "SOMETIMES RAISED", at: @{raising them} }]} /></Center>' + src("State attorneys general · Oct 2026", "0.4")),
S_("So you paid fifty thousand", live("onstar-3", ("onstar-1", "@{went behind your back}"), srcl="6ABC PHILADELPHIA", fb=K("s-insurance-policy")),
   over=plate("YOU PAID ~$50,000 FOR THE CAR", "0.2", out="@{went behind your back}") + plate("IT HELPED RAISE YOUR INSURANCE", "@{went behind your back}")),
S_("That's not a vehicle", stock=K("s-man-car-bw"), sfx=[('ep06-scratch:0.3', '@{a snitch}')],
   el=words("A snitch with a tow hitch.", at="@{a snitch}", hl=["snitch"], size=110) + src(ILL, "0.3")),
S_("It gets worse", sfx=[('ep06-stamp:0.3', '@{not enrolled}')],
   el=doc("tl-gm370", [("370,000", "three hundred seventy thousand")], source="TECHLICIOUS · OCT 2026",
          fb=big("370,000+", "DRIVERS TOLD “NOT ENROLLED” · DATA STILL SOLD", at="@{three hundred seventy thousand}", size=170))),
S_("This October, GM agreed to pay", sfx=[('ep06-kaching:0.25', '@{two hundred and twenty}')],
   el=doc("tc-gm220", [("220", "two hundred and twenty")], source="TECHCRUNCH · OCT 29, 2026", zoom=0.7,
          fb=doc("cbt-gm", [("220", "two hundred and twenty")], source="CBT NEWS · OCT 2026", fb=big("$220M", "GM SETTLEMENT · OCTOBER 2026", at="@{two hundred and twenty}"))) +
      plate("NO ADMISSION OF WRONGDOING", "@{did not admit}", y=930, size=36, out="@{From now on}") + plate("NOW: A DRIVER'S CLEAR PERMISSION FIRST", "@{From now on}", y=930, size=36)),
S_("And GM wasn't the only one", live("bmw-1", ("bmw-2", "@{BMW started charging}"), srcl="FOX 11 LOS ANGELES", fb=K("s-seat-leather")),
   sfx=[('ep06-kaching:0.25', '@{eighteen dollars}')],
   over=plate("BMW · BRITAIN · GERMANY · SOUTH KOREA", "@{In several countries}", size=40, out="@{eighteen dollars}") + plate("HEATED SEATS · ~$18 A MONTH", "@{eighteen dollars}")),
S_("Seats that were already built",
   el=doc("reg-bmw", [("18", "Seats that were already built")], source="THE REGISTER · SEPT 2023",
          fb=plate("ALREADY BUILT IN · ALREADY PAID FOR", "0.2")) + plate("ALREADY BUILT IN · ALREADY PAID FOR", "0.2", y=930, size=36)),
S_("Drivers were furious", stock=K("s-car-interior"), dim=0.4, sfx=[('ep06-stamp:0.3', '@{BMW gave up}')],
   el=doc("tc-bmw", [("heated seat", "Drivers were furious")], source="TECHCRUNCH · SEPT 2023",
          fb=L("bmw-3", srcl="FOX 11") + plate("2023 · BMW GAVE UP", "@{BMW gave up}"))),
S_("Remember that one", live("bmw-3", ("wbz-crowd", "@{the buyers said no}"), srcl="FOX 11 · " + WBZ, fb=K("s-man-showroom")),
   over=plate("THE FIRST TIME BUYERS SAID NO", "@{the buyers said no}", out="@{the company blinked}") + plate("…AND THE COMPANY BLINKED", "@{the company blinked}")),

# ======================= 7 · ТИХОЕ «НЕТ» (12:15–13:23) =======================
S_("Here in America, buyers were saying", live("wthr-1", ("cnbc-3", "@{just more quietly}"), ("abc7-6", "@{They just stopped}"), srcl="WTHR · CNBC · ABC7", fb=K("s-old-truck")), tag=C7, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')],
   over=plate("JUST MORE QUIETLY", "@{just more quietly}", out="@{They just stopped}") + plate("THEY JUST STOPPED", "@{They just stopped}", size=56) + src("WTHR · CNBC · ABC7", "0.3")),
S_("They kept the old car", live("old-3", ("wthr-3", "@{around thirteen years}"), srcl="THE NATIONAL DESK · WTHR", fb=K("s-truck-stopsign")),
   sfx=[('impact:0.3', '@{around thirteen years}')],
   over=plate("AVERAGE CAR ON THE ROAD · ~13 YEARS OLD", "@{around thirteen years}", size=40, out="@{a record}") + plate("A RECORD", "@{a record}") + src("S&P Global · KBB", "@{around thirteen years}")),
S_("In a survey this September",
   el=doc("money-survey", [("42.8", "more than four in ten")], source="MONEY · SEPT 2026",
          fb=big("4 IN 10", "DRIVERS 35+ · WILL KEEP THEIR CAR LONGER", at="@{more than four in ten}"))),
S_("A few years ago, a mechanic", stock=K("s-mechanic-hood"), alt=(K("s-mechanic-repair"), "two hundred fifty thousand"),
   el=plate("MECHANIC · ANN ARBOR, MICHIGAN", "@{Ann Arbor}", out="@{two hundred fifty thousand}") + plate("250,000 · 300,000 MILES · ALL THE TIME", "@{two hundred fifty thousand}", size=40) + src("Quote: Associated Press, 2023 · illustrative footage", "@{Associated Press}")),
S_("And a grocery worker in Grand Rapids",
   el=doc("pbs-holdsworth", [("afford", "summed up")], source="ASSOCIATED PRESS VIA PBS NEWSHOUR · 2023",
          fb=plate("GROCERY WORKER · GRAND RAPIDS", "0.2")) + plate("GROCERY WORKER · GRAND RAPIDS · 9-YEAR-OLD CHEVY", "0.2", y=930, size=34)),
S_("You're not going to get one", sfx=[('t02-paper:0.3', '0.05')],
   el=quote("You're not going to get one for a price you can afford.", "GROCERY WORKER · GRAND RAPIDS", "ASSOCIATED PRESS · 2023") +
      plate("SO HE KEPT THE CHEVY", "@{So he kept}", y=930, size=40)),
S_("Millions of Americans did the same math", live("old-2", ("old-1", "@{Every old truck}"), srcl="THE NATIONAL DESK", fb=K("s-town-summer")),
   over=plate("MILLIONS DID THE SAME MATH", "0.2", out="@{here's the part}") + plate("OLD TRUCK IN THE DRIVEWAY = A NEW TRUCK NEVER SOLD", "@{Every old truck}", size=36)),

# ======================= 8 · РАЗГАДКА И ФИНАЛ (13:23–15:11) =======================
S_("Which brings us back", live("fb-storage", ("fb-stacked", "@{Here's what was behind}"), srcl=FB, fb=K("s-lot-storage-drone")), tag=C8, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')],
   over=plate("THE PRICE STOPPED CLIMBING · SALES FELL", "@{Last month}", size=40)),
S_("By the end of November", sfx=[('impact:0.3', '@{three million}')],
   el=L("wm-aerial2", ("fb-lot-aerial", "@{Empty lots}"), srcl=WMTW + " · " + FB) + big("3,000,000+", "NEW VEHICLES SITTING ON DEALER LOTS", at="@{three million}", size=170, y=470) +
      plate("EMPTY LOTS? NOT ANYMORE", "@{Empty lots}", y=930, size=40)),
S_("Make more by making less. That trick", stock=K("s-lot-storage-drone"), dim=0.6, sfx=[('t02-paper:0.3', '0.05'), ('ep06-stamp:0.3', '@{the buyer did have}')],
   el=quote("Make more by making less.", "ONLY WORKS IF THE BUYER HAS NO CHOICE", "AXIOS · JANUARY 2023", w=1200, y=460) +
      plate("THE BUYER HAD A CHOICE", "@{the buyer did have}", y=880, size=48)),
S_("Keep the old truck", stock=K("s-old-rusty-pickup"), alt=[(K("s-mechanic-look-under"), "fix the brakes"), (K("s-truck-sunset"), "drive it another")],
   el=plate("KEEP THE OLD TRUCK", "0.05", out="@{fix the brakes}") + plate("FIX THE BRAKES", "@{fix the brakes}", out="@{drive it another}") + plate("DRIVE IT ANOTHER FIVE YEARS", "@{drive it another}", out="@{And millions}") + plate("MILLIONS MADE THAT CHOICE", "@{And millions}") + src(ILL, "0.3")),
S_("So listen to how the car companies", stock=K("p-maverick2024"), alt=(K("p-bronco-sport"), "two models under"),
   el=plate("LISTEN TO HOW THEY TALK NOW", "0.1", size=40, out="@{two models under}") + plate("FORD TODAY · 2 MODELS UNDER $40,000", "@{two models under}", size=40) + WM("CC BY-SA 4.0", "Ford Maverick · Bronco Sport · ")),
S_("It now says it wants five", stock=K("p-f150-2021"), dim=0.6,
   el=doc("aw-ford5", [("40,000", "wants five")], source="AUTOMOTIVE WORLD · 2026",
          fb=big("5 BY 2030", "FORD MODELS UNDER $40,000 · THE PLAN", at="@{wants five}", size=170)) +
      plate("“NOT EVERY AMERICAN CAN AFFORD A NEW FORD”", "@{not every American}", y=930, size=36)),
S_("And when a reporter asked", sfx=[('ep06-pop:0.25', '@{Never say never}')],
   el=doc("cs-never", [("Never say never", "Never say never")], source="CARSCOOPS · JANUARY 2026",
          fb=quote("Never say never.", "JIM FARLEY · ON THE FORD SEDAN", "CARSCOOPS · JANUARY 2026", w=1100))),
S_("That's the answer to our mystery", live("wm-aerial-cars", srcl=WMTW, fb=K("s-old-truck")), alt=(K("s-old-rusty-pickup"), "It stopped because"),
   sfx=[('thud:0.3', '@{It stopped because}')],
   over=plate("NOT A CONSCIENCE", "@{found their conscience}", out="@{It stopped because}") + plate("YOU STOPPED PAYING", "@{It stopped because}", size=64)),
S_("The car companies aren't going anywhere", stock=K("p-f150-1990"), alt=(K("p-f150-2021"), "Or keep building"),
   el=plate("BUILD THE TRUCK A WORKING MAN CAN AFFORD…", "@{Build the truck}", size=38, out="@{Or keep building}") + plate("…OR $70,000 TRUCKS FOR FEWER PEOPLE", "@{Or keep building}", size=38) + WM("CC0 · CC BY-SA 4.0")),
S_("Your choice is simpler", stock=K("s-vintage-driveway"), sfx=[('ep06-whoosh:0.2', '@{Now, you see them}')],
   el=words("They saw you coming once.", at="@{They saw you coming}", size=96, y=420) +
      '<Center y={620}><In at={@{Now, you see them}} from="fade"><Words text="Now you see them coming." at={@{Now, you see them}} size={96} hl={["you", "see"]} /></In></Center>' + src(ILL, "0.3")),
S_("So tell me in the comments", sfx=[('click:0.3', '0.1')],
   el=words("How old is the car in your driveway?", size=92, y=420, hl=["How", "old"]) +
      '<Center y={640}><In at={@{what would it take}} from="fade"><Words text="What would it take to get you into a new one?" at={@{what would it take}} size={64} /></In></Center>'),
S_("They're counting on you not noticing", live("f90-2", ("cnbc-4", "@{Hit subscribe}"), srcl="FORD TRUCKS TV AD · 1990 · CNBC", fb=K("s-vintage-driveway")),
   over='<Subscribe6 at={@{Hit subscribe}} />' + plate("ON A TV? SELECT “SUBSCRIBE” WITH YOUR REMOTE", "@{Watching on a TV}", y=880, size=38)),
]

EP["music_at"] = [
    ("The average new car in America", "audio/t04/music-c0-open.mp3", 0.075),
    ("In 1990, you could drive", "audio/t05/music-c2-history.mp3", 0.08),
    ("So who flipped the deal", "audio/t08/fact-or-friction.mp3", 0.075),
    ("In January 2021", "audio/t08/shady-guise.mp3", 0.075),
    ("Remember the cheap car", "audio/t08/night-falls.mp3", 0.075),
    ("Picture an ordinary GM car", "audio/t08/system-corruption.mp3", 0.075),
    ("Here in America, buyers were saying", "audio/t05/music-c5-how.mp3", 0.08),
    ("Which brings us back", "audio/t12/music-c6-back.mp3", 0.08),
]

# урок T09/T10: графическим сценам — медленный свет фона (Drift), иначе неподвижность >3 с
for _sc in S:
    e = _sc.get("el", "")
    if not _sc.get("stock") and "<LiveSeq" not in e and "<Evidence" not in e and not e.startswith("<Drift>"):
        _sc["el"] = "<Drift>" + e + "</Drift>"
if MISSING: print("t18: missing live/evidence:", sorted(set(MISSING)))
