# T19 «KFC Got Greedy. Now America Is Done With It.» — 19-й ролик канала (план сцен 12.12.2026).
# Формат A (история одной сети). Окраска: детектив-драма, сухие колкости (3–6 гэгов). Озвучка 16:57, 6 частей.
# Монтаж по «Живому монтажу» (10.12.2026): живые кадры ~50 % — WCAX (Берлин и Ратленд, Вермонт), ABC24 и WREG (Мемфис),
#   CNBC, CBS LA и Inside Edition (Popeyes 2019), CBS Texas, WAVE и KTLA (переезд в Плано), WWMT, WXYZ, KELOLAND (Raising Cane's),
#   реклама KFC 1968/1969/1976/1977, интервью WFAA 1971, Полковник на ТВ 1950-х, музей в Корбине — БЕЗ их звука, под наш голос,
#   с подписью источника; титры новостей срезаны (cloud/broll/t19-cut.py по t19-pieces.txt).
#   Фото Sugar House — The Salt Lake Tribune (Trent Nelson), фото сетей — Wikimedia Commons; улики — скриншоты статей.
# Начало (0:00–1:10) — только живые кадры, фото события и улики, без стока и заставок (раздел «Начало ролика»).
# Визуальная идея (своя): ВЕДРО-ВЕДОМОСТЬ (Bucket, src/brand/t19.tsx) — опись того, что в ведре: 1957 (14 кусков, булочки,
#   соус, $3.50) → разворот: булочки и соус «уходят» красной доплатой → финал: «кладут обратно». Плюс Timer12 — «12:00»
#   (семечко Полковника, 1976). Отличие от T18 (ценник на стекле), T17 (табличка CLOSED), T16 (ценник на полке).
# Петли: большая «как самая известная курица теряет свою страну» 0:40 → 16:00; «отчёт, который перестали давать» 1:05 → 2:55 → 12:00;
#   «Полковник предсказал» 1:08 → 3:00 → 5:10 → 9:45 → 15:45; семечко «12 минут» 2:20 → 5:30 → 9:10 → 15:40.
# Под ТВ и зрителя 55+: одна цифра на кадр, цифра держится ≥ 3 с, плашки на живых кадрах — вверху.
import json, os
from evid import ev

EP = dict(
    comp="T19KFC",
    words="src/videos/t19-kfc-words.json",
    text="cloud/voice/t19-text",
    parts=6,
    broll="cloud/broll/t19.json",
    audio="audio/t19-voiceover.mp3",
    voice_vol=0.9,
    brand=["t03", "t14", "t17", "t18", "t19"],
    music=[],
    lens={},
)
_R = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
_clips = json.load(open(f"{_R}/cloud/broll/t19.json"))["clips"]
_names = [c["name"].split("-", 1)[1] for c in _clips]
K = lambda name: _names.index(name) + 1
_LIVE = {f[:-4] for f in os.listdir(f"{_R}/public/broll/t19live")} if os.path.isdir(f"{_R}/public/broll/t19live") else set()
_LL = os.path.join(os.path.dirname(__file__), "t19-live-lens.json")
LLEN = json.load(open(_LL)) if os.path.exists(_LL) else {}
_l = os.path.join(os.path.dirname(__file__), "t19-lens.json")
if os.path.exists(_l): EP["lens"] = {int(k): v for k, v in json.load(open(_l)).items()}
MISSING = []
jd = lambda x: json.dumps(x, ensure_ascii=False)


def has(name, phrase=None):
    p = f"{_R}/public/evidence/t19/{name}.json"
    if not os.path.exists(p): return False
    return phrase is None or phrase in json.load(open(p)).get("finds", {})


def doc(name, marks=(), source=None, fb="", **kw):
    """улика, если скачалась и фразы найдены; иначе запасной el (fb)"""
    if not has(name) or any(not has(name, d) for d, _ in marks):
        MISSING.append(name); return fb
    kw.setdefault("zoom", 0.85)
    return ev("t19", name, marks=list(marks), source=source, frame="screen", **kw)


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
    """живые куски подряд: L("wc-sign", ("wc-ext2", "@{фраза}")) — без звука; отсутствующие пропускаются."""
    items = []
    for c in clips:
        f, at = (c, None) if isinstance(c, str) else c
        if f not in _LIVE: MISSING.append(f); continue
        items.append("{ f: %s, len: %s%s }" % (jd(f), LLEN.get(f, 5), f", at: {at}" if at and items else ""))
    if not items: return ""
    s = f' src="{srcl}"' if srcl else ""
    return '<LiveSeq dir="t19live" dur={DUR}' + s + " clips={[" + ", ".join(items) + "]} />"


def live(*clips, srcl=None, fb=None):
    e = L(*clips, srcl=srcl)
    return e, (None if e else fb)


def quote(text, who, srcq, at="0.05", w=1300, y=520):
    return f'<Center y={{{y}}}><PaperQuote at={{{at}}} text={jd(text)} who={jd(who)} src={jd(srcq)} w={{{w}}} /></Center>'


def updown(a, b, bat, note=None, noteAt=None, y=520, tone="neutral"):
    n = f' note={jd(note)} noteAt={{{noteAt}}}' if note else ""
    return f'<Center y={{{y}}}><TwoNums at={{0.05}} tone="{tone}" a={{{{ label: {jd(a[0])}, value: {jd(a[1])} }}}} b={{{{ label: {jd(b[0])}, value: {jd(b[1])}, at: {bat} }}}}{n} /></Center>'


def bucket(year, rows, price=None, stamp=None, stampAt=None, x=960, y=540, w=700, at="0.05"):
    rs = ", ".join("{ label: %s, at: %s%s%s%s }" % (jd(r[0]), r[1], f", out: {r[2]}" if len(r) > 2 and r[2] else "", f", extra: {jd(r[3])}" if len(r) > 3 and r[3] else "", f", back: {r[4]}" if len(r) > 4 and r[4] else "") for r in rows)
    pr = " price={{ value: %s, at: %s%s }}" % (jd(price[0]), price[1], f", note: {jd(price[2])}" if len(price) > 2 else "") if price else ""
    st = f' stamp="{stamp}" stampAt={{{stampAt}}}' if stamp else ""
    return f'<Center x={{{x}}} y={{{y}}}><Bucket at={{{at}}} year={jd(year)} w={{{w}}} rows={{[{rs}]}}{pr}{st} /></Center>'


def timer(over=None, overAt=None, label="BONE-IN CHICKEN · FRY TIME", y=520):
    o = f' over={jd(over)} overAt={{{overAt}}}' if over else ""
    return f'<Center y={{{y}}}><Timer12 at={{0.05}} label={jd(label)}{o} /></Center>'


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
WM = lambda lic, what="": src(f"{what}Photo: Wikimedia Commons · {lic}", "0.3")
SLT = src("Photo: Trent Nelson · The Salt Lake Tribune", "0.3")
WCAX = "WCAX · CHANNEL 3 NEWS"
A24 = "ABC24 MEMPHIS"
CN = "CNBC"
C1, C2, C3, C4, C5, C6x, C7 = (1, "Today"), (2, "The Colonel"), (3, "Why It Got Hard"), (4, "The Reversal"), (5, "The Verdict"), (6, "The Comeback"), (7, "The Answer")

S = [
# ======================= 0 · ЗАГАДКА (0:00–1:10) — только живое =======================
S_("This month, a KFC in Salt Lake City", stock=K("p-sugar1"), hard=True, sfx=[('thud:0.3', '@{turned up closed}')],
   el=plate("SALT LAKE CITY · DECEMBER 2026", "0.2", out="@{turned up closed}") + plate("CLOSED", "@{turned up closed}", size=64) + SLT),
S_("The signs came down", stock=K("p-sugar3"), alt=(K("p-sugar2"), "And paper signs on the windows"),
   el=plate("SIGNS · GONE", "0.1", out="@{Brown paper went up}") + plate("BROWN PAPER OVER THE WINDOWS", "@{Brown paper went up}", out="@{And paper signs}") +
      plate("“PLEASE VISIT KFC ON 3900 SOUTH STATE ST.”", "@{sent customers}", size=38) + SLT),
S_("Nobody's said why it closed",
   el=doc("sltrib-sugar", [("construction paper", "Nobody's said why"), ("3900 S. State", "Restaurants close every day")], source="THE SALT LAKE TRIBUNE · DEC 10, 2026", zoom=0.8,
          fb=plate("NO REASON GIVEN", "0.2"))),
S_("But look at the name on the land", stock=K("p-sugar1"), dim=0.55, sfx=[('ep06-stamp:0.3', '@{It belongs to the company}')],
   el=plate("THE LAND · COUNTY PROPERTY RECORDS", "0.1", out="@{It belongs to the company}") + plate("HARMAN MANAGEMENT CORP.", "@{It belongs to the company}", size=52) + src("The Salt Lake Tribune · Salt Lake County records", "@{It belongs to the company}")),
S_("In 1952, right here in Salt Lake", live("hk-statue", ("hk-plaque", "@{very first Kentucky}"), srcl="FIRST KFC · SALT LAKE CITY", fb=K("p-harman-cafe")),
   over=plate("1952 · PETE HARMAN", "@{Pete Harman bought}", out="@{very first Kentucky}") + plate("THE FIRST KENTUCKY FRIED CHICKEN FRANCHISE", "@{very first Kentucky}", size=38)),
S_("Many histories put that very first", live("hk-ext", ("hk-sign", "@{The same street}"), srcl="HARMAN CAFE · STATE STREET", fb=K("p-first-kfc")),
   over=plate("MANY HISTORIES · STATE STREET", "0.2", out="@{The same street}") + plate("THE SAME STREET THE SIGNS SEND YOU TO", "@{The same street}", size=38)),
S_("Meanwhile, around the world", live("ch-crowd", srcl=CN, fb=K("s-globe")), sfx=[('ep06-pop:0.25', '@{close to ten}')],
   over=plate("AROUND THE WORLD", "0.1", out="@{close to ten}") + plate("≈ 10 NEW KFCs A DAY", "@{close to ten}", size=56) + src("Yum! Brands Q3 2026 · our math: 878 in 92 days", "@{close to ten}")),
S_("In America, it's closing more", live("rt-notice", ("wc-ext3", "@{than it opens}"), srcl=WCAX, fb=K("s-closed-door")),
   over=plate("IN AMERICA: MORE CLOSING THAN OPENING", "0.2", size=40)),
S_("So how does the most famous chicken", live("cn-bucket2", ("a4-ext2", "@{lose the one country}"), srcl="CNBC · " + A24, fb=K("p-bishop-bucket")),
   over=plate("THE MOST FAMOUS CHICKEN ON EARTH…", "0.2", size=40, out="@{lose the one country}") + plate("…LOSES THE COUNTRY THAT INVENTED IT?", "@{lose the one country}", size=40)),
S_("Last month, a company running seventy-five", sfx=[('ep06-stamp:0.3', '@{filed for bankruptcy}')],
   el=doc("fox-tasty", [("Tasty Chick", "filed for bankruptcy")], source="FOX BUSINESS · NOV 2026", zoom=0.75,
          fb=plate("75 KFCs · BANKRUPTCY", "0.2"))),
S_("KFC's owners stopped giving", live("cn-rb", srcl="CNBC · VIA RESTAURANT BUSINESS", fb=K("s-printing")),
   over=plate("THE REPORT THEY STOPPED GIVING", "0.2")),
S_("And the man who started it all", live("k76-col", ("k76-col3", "@{fifty years ago}"), srcl="KFC TV AD · 1976", fb=K("p-sanders-katz")),
   over=plate("HE SAID THIS WOULD HAPPEN", "@{said this would happen}", out="@{fifty years ago}") + plate("50 YEARS AGO", "@{fifty years ago}", size=56)),

# ======================= 1 · СЕГОДНЯ (1:10–3:05) =======================
S_("Start at the counter", tag=C1, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')], el=L("pc-counter", srcl="CBS LA"), stock=None if "pc-counter" in _LIVE else K("s-counter")),
S_("Walk into one KFC in New Jersey", live("a4-menu", ("kt-buckets", "@{Sixteen pieces}"), srcl="ABC24 · KTLA", fb=K("s-counter")), sfx=[('ep06-kaching:0.25', '@{About thirty-seven}')],
   over=plate("ONE KFC · NEW JERSEY · 2026", "0.2", out="@{Sixteen pieces}") + plate("16 PIECES · ≈ $37", "@{About thirty-seven}", size=56) + src("Chowhound · May 2026 · prices vary by location", "@{About thirty-seven}")),
S_("That's chicken. Just chicken", live("cn-bucket3", srcl=CN, fb=K("p-bucket-top")), over=plate("JUST CHICKEN", "0.1", size=60)),
S_("You want the gravy", sfx=[('ep06-pop:0.25', '@{three forty-nine}'), ('ep06-pop:0.25', '@{Seven fourteen}')],
   el=doc("chow-bucket", [("3.49", "three forty-nine")], source="CHOWHOUND · MAY 2026", zoom=0.8, fb="") +
      plate("GRAVY  +$3.49", "@{three forty-nine}", y=850, out="@{Seven fourteen}") + plate("6 BISCUITS  +$7.14", "@{Seven fourteen}", y=850)),
S_("Now you're at almost forty-eight", live("wr-tues", ("a3-food", "@{And nobody's even}"), srcl="WREG · " + A24, fb=K("s-receipt")), sfx=[('ep06-kaching:0.25', '@{almost forty-eight}')],
   over=plate("SUNDAY DINNER · ≈ $47.63", "@{almost forty-eight}", size=50, out="@{And nobody's even}") + plate("…AND NO SLAW YET", "@{And nobody's even}")),
S_("Back then, the bucket went in the middle", live("k68-table", ("k77-family", "@{everybody reached in}"), srcl="KFC TV ADS · 1968 · 1977", fb=K("s-family-dinner")),
   over=plate("BACK THEN", "0.1")),
S_("This summer, one customer posted", el=doc("dailydot-35", [("35", "This summer")], source="THE DAILY DOT · AUG 2026", zoom=0.75,
       fb=plate("ONE CUSTOMER · 50-PIECE BUCKET", "0.2"))),
S_("They'd ordered a fifty-piece bucket", live("tx-food", srcl="CBS TEXAS", fb=K("p-kfc-products")), over=plate("50-PIECE POPCORN CHICKEN · SHE COUNTED", "0.1", size=40)),
S_("Thirty-five", stock=K("p-bucket-top"), dim=0.6, sfx=[('impact:0.35', '0.05')],
   el=updown(("ORDERED", "50"), ("COUNTED (SHE SAYS)", "35"), "0.4", note="POPCORN CHICKEN · TIKTOK", noteAt="0.6", tone="bad")),
S_("KFC apologized and asked for a private message", live("cn-eat", ("a3-ext", "@{the other fifteen}"), srcl="CNBC · " + A24, fb=K("s-counter")), sfx=[('ep06-scratch:0.3', '@{the other fifteen}')],
   over=plate("KFC: “SORRY · SEND US A DM”", "0.2", out="@{the other fifteen}") + plate("THE OTHER 15 ARE NOT COMING", "@{the other fifteen}", size=46)),
S_("And then there's the chicken itself", live("k76-chicken", srcl="KFC TV AD · 1976", fb=K("s-fryer-man")), over=plate("THE CHICKEN ITSELF", "0.1")),
S_("Bone-in chicken takes about twelve", el=timer(), sfx=[('click:0.3', '@{about twelve minutes}')]),
S_("So most of the time, it isn't cooked for you", stock=K("s-fryer-basket"), alt=(K("s-kitchen-chicken"), "and it waits under a lamp"),
   el=plate("COOKED BEFORE YOU GET THERE", "@{It's cooked before}", out="@{and it waits}") + plate("…AND IT WAITS UNDER A LAMP", "@{and it waits}") + src(ILL, "0.3")),
S_("KFC workers have actually given advice", el=doc("tt-fresh", [("fresh", "KFC workers")], source="TASTING TABLE · 2026", zoom=0.75, fb="")),
S_("Order ahead", live("a4-int2", ("a4-posters", "@{Or ask for the pieces}"), srcl=A24, fb=K("s-fryer-man")), over=
   plate("ORDER AHEAD", "@{Order ahead}", y=830, out="@{Ask when the next}") + plate("ASK WHEN THE NEXT BATCH IS COMING", "@{Ask when the next}", y=830, size=38, out="@{Or ask for the pieces}") + plate("ASK FOR PIECES FROM THE BACK", "@{Or ask for the pieces}", y=830, size=38)),
S_("Think about that", live("a4-kitchen", ("k76-chicken", "@{you need a strategy}"), srcl=A24 + " · KFC TV AD 1976", fb=K("s-fryer-man")), sfx=[('ep06-pop:0.25', '@{you need a strategy}')],
   over=plate("FRESH FRIED CHICKEN · AT KENTUCKY FRIED CHICKEN", "0.2", size=36, out="@{you need a strategy}") + plate("…YOU NEED A STRATEGY", "@{you need a strategy}", size=54)),
S_("That closed restaurant in Salt Lake", stock=K("p-sugar2"), alt=(K("p-sugar3"), "One was a hand sink"), dim=0.5, sfx=[('ep06-stamp:0.3', '@{three critical}')],
   el=plate("LAST COUNTY INSPECTION · JUNE 17", "0.2", out="@{three critical}") + plate("3 CRITICAL VIOLATIONS", "@{three critical}", size=56, out="@{One was a hand sink}") +
      plate("HAND-SINK WATER · NOT HOT ENOUGH", "@{One was a hand sink}", size=44) + src("Salt Lake County Health Dept. via The Salt Lake Tribune", "@{three critical}")),
S_("Meanwhile, down the road", live("wx-aerial2", ("ke-drive", "@{And it isn't the one}"), srcl="WXYZ DETROIT · KELOLAND", fb=K("p-canes-union")),
   over=plate("A LINE OF CARS AROUND THE BUILDING", "0.3", size=40, out="@{And it isn't the one}") + plate("NOT THE ONE WITH THE COLONEL", "@{And it isn't the one}", size=44)),
S_("And remember that report KFC's owners", live("a4-sign", ("a4-pole", "@{We'll get to why}"), srcl=A24, fb=K("s-stockchart")), over=plate("WE'LL GET TO WHY", "@{We'll get to why}")),
S_("But first, the man in the white suit", live("wf-col", ("k69-col2", "@{fifty years ago}"), ("cl-col", "@{he walked into a kitchen}"), srcl="WFAA · 1971 · KFC TV AD · 1969", fb=K("p-sanders-katz")),
   over=plate("THE MAN IN THE WHITE SUIT", "0.2", out="@{fifty years ago}") + plate("50 YEARS AGO HE SAW THIS COMING", "@{saw all of this coming}", size=40)),

# ======================= 2 · ЗА ЧТО ЛЮБИЛИ (3:05–5:10) =======================
S_("His name was Harland Sanders", tag=C2, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')], el=L("co-ext", ("co-museum", "@{a gas station}"), srcl="HARLAND SANDERS CAFE · CORBIN, KENTUCKY"),
   over=plate("HARLAND SANDERS", "0.2", out="@{a gas station}") + plate("CORBIN, KENTUCKY · A GAS STATION", "@{a gas station}", size=40)),
S_("This was 1930", live("co-table", ("co-dining", "@{Country ham}"), srcl="HARLAND SANDERS CAFE & MUSEUM", fb=K("p-cafe-corbin")),
   over=plate("1930 · COOKING FOR TRUCKERS", "0.1", out="@{Country ham}") + plate("HAM · BISCUITS · FRIED CHICKEN", "@{Country ham}", size=40)),
S_("Fried chicken took too long", live("cl-cook", ("co-kitchen2", "@{Fast like a deep fryer}"), ("cl-cook2", "@{Tasted like}"), srcl="COLONEL SANDERS ON TV · 1950s", fb=K("s-chicken-skillet")),
   over=plate("1939 · A PRESSURE COOKER → A FRYER", "@{So in 1939}", size=40, out="@{Fast like a deep fryer}") + plate("FAST · LIKE GRANDMA'S PAN", "@{Fast like a deep fryer}", size=44)),
S_("A year later, he settled on eleven", live("co-kitchen", ("co-statue", "@{You know the rest}"), srcl="ORIGINAL KITCHEN · CORBIN", fb=K("p-card")), sfx=[('ep06-pop:0.25', '@{eleven herbs}')],
   over=plate("11 HERBS & SPICES", "@{eleven herbs}", size=56)),
S_("Then in 1955, the new interstate", stock=K("p-cafe-corbin"), alt=(K("p-home-kfc"), "His restaurant was finished"), archive=True, sfx=[('thud:0.3', '@{His restaurant was finished}')],
   el=plate("1955 · THE INTERSTATE WENT AROUND CORBIN", "0.2", size=38, out="@{The traffic disappeared}") + plate("THE TRAFFIC DISAPPEARED", "@{The traffic disappeared}", out="@{His restaurant was finished}") + plate("FINISHED", "@{His restaurant was finished}", size=60) + WM("CC BY-SA 2.0 · CC BY 2.0", "Sanders Cafe, Corbin · ")),
S_("He was sixty-five years old", live("cl-col", srcl="COLONEL SANDERS ON TV · 1950s", fb=K("p-card")), over=plate("AGE 65", "0.1", size=64)),
S_("Most men retire at sixty-five", stock=K("p-card"), alt=(K("p-sanders-katz"), "drove from town"), archive=True,
   el=plate("TOWN TO TOWN", "@{drove from town}", out="@{cooking chicken}") + plate("COOKING FOR RESTAURANT OWNERS", "@{cooking chicken}", size=40) + src(ILL, "0.3")),
S_("Truth is, he'd already sold the very first", live("hk-awning", ("hk-int", "@{came up with a name}"), ("hk-plaque", "@{Kentucky Fried Chicken}"), srcl="FIRST KFC · SALT LAKE CITY", fb=K("p-harman-cafe")),
   over=plate("1952 · PETE HARMAN · UTAH", "@{to Pete Harman}", out="@{came up with a name}") + plate("HIS SIGN PAINTER NAMED IT", "@{came up with a name}", out="@{Kentucky Fried Chicken}") + plate("“KENTUCKY FRIED CHICKEN”", "@{Kentucky Fried Chicken}", size=52)),
S_("Five years later, Harman had another idea", sfx=[('ep06-kaching:0.25', '@{Three dollars and fifty}')],
   el=bucket("1957", [("14 PIECES", "@{Put fourteen pieces}"), ("5 ROLLS", "@{Throw in five rolls}"), ("1 PINT OF GRAVY", "@{a pint of gravy}")], price=("$3.50", "@{Three dollars and fifty}"))),
S_("That bucket fed America", live("k68-buckets", ("k77-picnic", "@{on Sunday afternoons}"), ("k77-table", "@{for the next forty}"), srcl="KFC TV ADS · 1968 · 1977", fb=K("s-family-table")),
   over=plate("SUNDAY AFTERNOONS · FOR 40 YEARS", "@{on Sunday afternoons}", size=40)),
S_("By 1964, Sanders sold the company", live("k69-col", ("k69-eat", "@{and a salary}"), srcl="KFC TV AD · 1969", fb=K("p-sanders-katz")), sfx=[('ep06-kaching:0.25', '@{two million dollars}')],
   over=plate("1964 · SOLD FOR $2 MILLION", "@{two million dollars}", size=48, out="@{and a salary}") + plate("+ A SALARY FOR LIFE", "@{and a salary}")),
S_("Seven years later, the new owners flipped it", stock=K("s-counting"), alt=(K("s-calc"), "For two hundred"), sfx=[('impact:0.3', '@{two hundred eighty-five}')],
   el=updown(("1964", "$2M"), ("1971 · HEUBLEIN", "$285M"), "@{two hundred eighty-five}", note="LIQUOR & FOOD COMPANY", noteAt="@{a liquor and food}")),
S_("And the Colonel did not take it quietly", stock=K("s-courthouse"), alt=(K("s-gavel"), "he sued the company"), sfx=[('ep06-stamp:0.3', '@{a hundred twenty-two}')],
   el=plate("1974 · THE COLONEL SUES HEUBLEIN", "@{he sued the company}", size=40, out="@{a hundred twenty-two}") + plate("$122,000,000", "@{a hundred twenty-two}", size=60) + src(ILL, "0.3")),
S_("They settled the next year", stock=K("s-calc2"), dim=0.6, sfx=[('thud:0.3', '@{He got one million}')],
   el=updown(("HE ASKED", "$122M"), ("HE GOT · 1975", "$1M"), "@{He got one million}", tone="bad")),
S_("The recipe was the same", live("k68-col", ("k69-col2", "@{The man in the suit}"), ("wv-hq", "@{The people counting}"), srcl="KFC TV ADS · 1968 · 1969 · WAVE", fb=K("s-counting")),
   over=plate("SAME RECIPE · SAME MAN", "@{The recipe was the same}", out="@{The people counting}") + plate("NEW PEOPLE COUNTING THE MONEY", "@{The people counting}", size=40)),

# ======================= СЕМЕЧКО (5:10–5:55) =======================
S_("September 1976", stock=K("p-sanders-katz"), alt=(K("p-card"), "takes the Colonel"), archive=True, sfx=[('t02-paper:0.3', '0.05')],
   el=plate("SEPTEMBER 1976 · MANHATTAN", "0.2", out="@{takes the Colonel}") + plate("NYT CRITIC MIMI SHERATON + THE COLONEL", "@{takes the Colonel}", size=38) + WM("CC BY-SA 4.0 · public domain")),
S_("He doesn't sit down", live("k76-col2", ("k76-cook", "@{straight into the kitchen}"), srcl="KFC TV AD · 1976", fb=K("s-kitchen-chicken")),
   over=plate("STRAIGHT INTO THE KITCHEN", "@{straight into the kitchen}")),
S_("He looks at the chicken and says", el=doc("kottke-colonel", [("golden brown", "golden brown")], source="KOTTKE · NYT, SEPT 9, 1976", zoom=0.75,
       fb=quote("That's much too black. It should be golden brown.", "COLONEL SANDERS · 1976", "THE NEW YORK TIMES"))),
S_("You're frying for twelve minutes", sfx=[('impact:0.3', '@{six minutes too long}')],
   el=timer(over="6 MINUTES TOO LONG", overAt="@{six minutes too long}", label="“YOU'RE FRYING FOR 12 MINUTES”")),
S_("Then: \"That's the worst fried chicken", sfx=[('t02-paper:0.3', '0.05')],
   el=doc("kottke-colonel", [("worst fried chicken", "worst fried chicken")], source="KOTTKE · NYT, SEPT 9, 1976", zoom=0.85,
          fb=quote("That's the worst fried chicken I've ever seen.", "COLONEL SANDERS · 1976", "THE NEW YORK TIMES"))),
S_("He told reporters the gravy", el=doc("wiki-history", [("wallpaper paste", "pure wallpaper paste")], source="WIKIPEDIA · HISTORY OF KFC", zoom=0.8,
       fb=quote("Pure wallpaper paste.", "COLONEL SANDERS · ON THE GRAVY", "THE COURIER-JOURNAL"))),
S_("And the new extra crispy", sfx=[('t02-paper:0.3', '@{A damn fried}')], el=quote("A damn fried doughball stuck on some chicken.", "COLONEL SANDERS · ON EXTRA CRISPY", "THE COURIER-JOURNAL VIA WIKIPEDIA")),
S_("He said the company", live("wf-col2", srcl="WFAA · 1971", fb=K("p-sanders-katz")), over=plate("“DOESN'T KNOW WHAT IT'S DOING”", "0.2", size=44)),
S_("He got sued over that gravy line", stock=K("s-courthouse"), alt=(K("s-gavel"), "The Colonel kept talking"),
   el=plate("SUED OVER THE GRAVY LINE", "0.1", out="@{The case went nowhere}") + plate("1978 · KENTUCKY SUPREME COURT · CASE DISMISSED", "@{The case went nowhere}", size=34, out="@{The Colonel kept talking}") +
      plate("HE KEPT TALKING", "@{The Colonel kept talking}") + src("Kentucky Supreme Court · 1978", "@{The case went nowhere}")),
S_("Remember those twelve minutes", el=timer(label="REMEMBER THESE 12 MINUTES"), sfx=[('click:0.3', '0.1')]),

# ======================= 3 · ПОЧЕМУ СТАЛО ТРУДНО (5:55–8:25) =======================
S_("Now, KFC had real problems", tag=C3, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')], stock=K("p-kfc-indy"), alt=[(K("p-popeyes"), "The chicken business"), (K("p-canes-union"), "got brutal")],
   el=plate("TO BE FAIR · REAL PROBLEMS", "0.2", out="@{The chicken business}") + plate("THE CHICKEN BUSINESS GOT BRUTAL", "@{The chicken business}", size=40) + WM("CC0 · CC BY 2.0 · CC BY 4.0 · CC BY-SA 4.0")),
S_("In 2019, Popeyes launched a chicken sandwich", live("pc-counter", ("ie-crowd", "@{people lost their minds}"), srcl="CBS LA · INSIDE EDITION · 2019", fb=K("p-popeyes")),
   over=plate("2019 · THE POPEYES SANDWICH", "0.2")),
S_("A supply meant to last", el=doc("cnbc-popeyes", [("sold out", "sold out in about two weeks")], source="CNBC · AUG 27, 2019", zoom=0.75,
       fb=plate("SOLD OUT IN ~2 WEEKS", "0.2"))),
S_("Lines out the door", live("pc-line2", ("pc-crash", "@{Fights in the parking}"), srcl="CBS LA · 2019", fb=K("p-popeyes")),
   over=plate("LINES OUT THE DOOR", "0.1", out="@{Fights in the parking}") + plate("FIGHTS IN THE PARKING LOT", "@{Fights in the parking}")),
S_("And Americans changed how they eat chicken", stock=K("p-canes-combo"), alt=(K("p-kfc-products"), "Boneless is up"), dim=0.55, sfx=[('ep06-pop:0.25', '@{down four percent}'), ('ep06-pop:0.25', '@{Boneless is up}')],
   el=updown(("BONE-IN · SINCE 2020", "−4%"), ("BONELESS", "+11%"), "@{Boneless is up}", note="CIRCANA VIA BLOOMBERG", noteAt="@{down four percent}")),
S_("Tenders, sandwiches, nuggets", live("ww-food", ("sa-tenders", "@{Stuff you can eat}"), srcl="WWMT · TAMPA BAY'S MORNING BLEND", fb=K("p-canes-combo")),
   over=plate("ONE-HAND FOOD", "@{Stuff you can eat}")),
S_("KFC was built on the bucket", live("kt-buckets2", ("cn-bucket2", "@{On the bone}"), srcl="KTLA · CNBC", fb=K("p-bucket-top")),
   over=plate("BUILT ON THE BUCKET · ON THE BONE", "0.2", size=40, out="@{That's a hard turn}") + plate("A HARD TURN FOR A 70-YEAR-OLD COMPANY", "@{That's a hard turn}", size=38)),
S_("And it had been running from its own name", live("kt-old", ("k69-rest", "@{became just KFC}"), ("kt-sign2", "@{partly to get}"), srcl="KTLA", fb=K("p-kfc-spanishfork")),
   over=plate("1991 · “KENTUCKY FRIED CHICKEN” → “KFC”", "@{Back in 1991}", size=38, out="@{partly to get}") + plate("PARTLY TO LOSE THE WORD “FRIED”", "@{partly to get}", size=40)),
S_("America didn't stop eating chicken", live("ww-inside", ("ww-traffic", "@{almost nineteen}"), srcl="WWMT", fb=K("s-family-eating")), sfx=[('ep06-pop:0.25', '@{almost nineteen}')],
   over=big("+19%", "CHICKEN AMERICANS EAT · OVER 10 YEARS", at="@{almost nineteen}", size=200) + src("CoBank via Bloomberg", "@{almost nineteen}")),
S_("The customers didn't disappear", live("ke-crowd", ("cn-canes", "@{They just went}"), srcl="KELOLAND · CNBC", fb=K("p-canes-union")),
   over=plate("THEY DIDN'T DISAPPEAR", "0.1", out="@{They just went}") + plate("THEY WENT SOMEWHERE ELSE", "@{They just went}")),
S_("And inside the company, America had become", live("ch-crowd", srcl="CNBC · KFC IN CHINA", fb=K("s-globe")), sfx=[('impact:0.3', '@{About eighty-six}')],
   over=plate("AMERICA BECAME THE SMALL PART", "0.2", out="@{About eighty-six}") + plate("≈ 86% OF KFC · OUTSIDE THE U.S.", "@{About eighty-six}", size=46) + src("Bloomberg via The Inquirer · Nov 2025", "@{About eighty-six}")),
S_("At home, KFC's parent company", stock=K("p-tacobell"), alt=(K("p-kfc-tb-silver"), "Eighty-two percent"), sfx=[('ep06-kaching:0.25', '@{Eighty-two percent}')],
   el=plate("YUM BRANDS · AT HOME", "0.2", out="@{Eighty-two percent}") + plate("82% OF U.S. PROFIT · TACO BELL", "@{Eighty-two percent}", size=48) + WM("CC BY 4.0 · CC BY-SA 4.0")),
S_("According to Bloomberg, the last big investment", el=L("a4-ext4", ("wr-ext", "@{Then, not much}"), srcl=A24 + " · WREG") + src("Bloomberg via The Inquirer · Nov 2025", "0.3") +
   plate("LAST BIG INVESTMENT · ~10 YEARS AGO", "@{about ten years ago}", size=40, out="@{Then, not much}") + plate("THEN · NOT MUCH", "@{Then, not much}")),
S_("Between 2023 and late 2025", stock=K("p-kfc-tb-miami"), alt=(K("s-calc"), "In the same stretch"), dim=0.6, sfx=[('thud:0.3', '@{about three hundred}'), ('ep06-kaching:0.25', '@{four hundred twelve}')],
   el=updown(("KFC · CLOSED", "≈300"), ("TACO BELL · OPENED", "412"), "@{four hundred twelve}", note="2023 → LATE 2025", noteAt="0.3")),
S_("Then in February 2025, KFC announced", live("wv-hq", ("tx-hq", "@{After fifty-five years}"), ("tx-sign", "@{To Plano, Texas}"), srcl="WAVE LOUISVILLE · CBS TEXAS", fb=K("s-dallas")),
   over=plate("FEBRUARY 2025 · U.S. HQ LEAVES KENTUCKY", "0.2", size=38, out="@{After fifty-five years}") + plate("55 YEARS IN LOUISVILLE", "@{After fifty-five years}", out="@{To Plano, Texas}") + plate("→ PLANO, TEXAS", "@{To Plano, Texas}", size=56)),
S_("About a hundred people were asked", live("wv-hq2", ("wv-bust", "@{So Kentucky Fried Chicken}"), srcl="WAVE LOUISVILLE", fb=K("s-moving-office")), sfx=[('ep06-scratch:0.3', '@{So Kentucky Fried Chicken}')],
   over=plate("~100 PEOPLE · PACK UP AND MOVE", "0.2", out="@{So Kentucky Fried Chicken}") + plate("KENTUCKY FRIED CHICKEN · PLANO, TEXAS", "@{So Kentucky Fried Chicken}", size=44)),
S_("Even the person now running KFC in America", stock=K("p-kfc-murphy"), dim=0.4, el=plate("KFC'S U.S. PRESIDENT · TO BLOOMBERG", "0.2") + WM("CC BY 4.0", "KFC · Murphy, N.C. · ")),
S_("We used to be an American icon", sfx=[('t02-paper:0.3', '0.05')],
   el=quote("We used to be an American icon… Somewhere along the way we stopped acting like one.", "CATHERINE TAN-GILLESPIE · KFC U.S. PRESIDENT", "BLOOMBERG · 2025", w=1500)),
S_("So picture the situation", live("a4-ext4", ("wr-ext", "@{Customers drifting}"), ("a4-pole", "@{And owners}"), srcl=A24 + " · WREG", fb=K("s-empty-rest")),
   over=plate("FIERCE COMPETITION", "@{Fierce competition}", out="@{Customers drifting}") + plate("CUSTOMERS DRIFTING", "@{Customers drifting}", out="@{And owners}") + plate("OWNERS SPENDING ELSEWHERE", "@{And owners}")),
S_("When a company is in that spot", live("tx-drive", ("a4-menu", "@{Or what you get}"), srcl="CBS TEXAS · " + A24, fb=K("s-calc2")),
   over=plate("ONE LEVER LEFT", "@{only one lever}", out="@{What you pay}") + plate("WHAT YOU PAY", "@{What you pay}", out="@{Or what you get}") + plate("…OR WHAT YOU GET FOR IT", "@{Or what you get}")),
S_("And most people assume they pulled the first one", stock=K("p-kfc-products"), dim=0.35, el=plate("THE PRICE?", "0.2", size=60) + WM("CC BY-SA 4.0")),

# ======================= 4 · РАЗВОРОТ (8:25–9:50) =======================
S_("So check it", tag=C4, hard=True, sfx=[('ep06-whoosh:0.2', '0.05'), ('ep06-kaching:0.25', '@{Three fifty}')],
   el=bucket("1957", [("14 PIECES", "@{Fourteen pieces}"), ("5 ROLLS", "@{five rolls}"), ("1 PINT OF GRAVY", "@{a pint of gravy}")], price=("$3.50", "@{Three fifty}"))),
S_("Run that through inflation", sfx=[('ep06-pop:0.25', '@{about forty dollars}')],
   el=updown(("1957", "$3.50"), ("IN TODAY'S MONEY", "≈ $40"), "@{about forty dollars}", note="BLS CPI · OUR MATH", noteAt="@{about forty dollars}")),
S_("And today's bucket", live("cb-bucket", srcl="CBS19", fb=K("p-bucket-top")), sfx=[('ep06-kaching:0.25', '@{About thirty-seven}')],
   over=plate("TODAY · 16 PIECES · ≈ $37", "@{About thirty-seven}", size=50)),
S_("Ten years later, in 1967", el=doc("chow-bucket", [("3.75", "three seventy-five")], source="CHOWHOUND · MAY 2026", zoom=0.8,
          fb=plate("1967 · 15 PIECES · $3.75", "0.2"))
),
S_("About thirty-seven dollars in today's money", sfx=[('ep06-pop:0.25', '0.1')], el=updown(("1967 · 15 PIECES + ROLLS + GRAVY", "$3.75"), ("IN TODAY'S MONEY", "≈ $37"), "0.2", note="BLS CPI · OUR MATH", noteAt="0.4")),
S_("The price of the bucket barely moved", live("k68-bucket", srcl="KFC TV AD · 1968", fb=K("p-bucket-top")),
   over=plate("THE PRICE BARELY MOVED", "0.1", out="@{After inflation}") + plate("ABOUT WHERE IT ALWAYS WAS", "@{After inflation}")),
S_("So KFC didn't get greedy on the price tag", stock=K("p-kfc-spanishfork"), dim=0.5, sfx=[('thud:0.3', '@{They got smarter}')],
   el=words("Not greedy on the price tag.", size=92, y=420, hl=["price"]) + '<Center y={640}><In at={@{They got smarter}} from="fade"><Words text="Smarter than that." at={@{They got smarter}} size={92} hl={["Smarter"]} /></In></Center>'),
S_("You even get two more pieces now", sfx=[('ep06-pop:0.25', '@{two more pieces}'), ('ep06-stamp:0.3', '@{But the rolls came out}'), ('ep06-stamp:0.3', '@{The gravy came out}')],
   el=bucket("2026", [("16 PIECES  (+2)", "@{two more pieces}"), ("ROLLS", "0.1", "@{But the rolls came out}", "+$7.14 EXTRA"), ("GRAVY", "0.1", "@{The gravy came out}", "+$3.49 EXTRA")], price=("≈ $37", "0.2"))),
S_("And remember the Colonel's twelve minutes", sfx=[('click:0.3', '@{and then it sits}')],
   el=timer(over="…AND THEN IT SITS", overAt="@{and then it sits}", label="TODAY · STILL 12 MINUTES")),
S_("And the restaurants themselves got older", live("ab-2", ("ab-3", "@{and tired}"), srcl="ABANDONED KFC · CUMBERLAND, MD · 2026", fb=K("p-kfc-indy")),
   over=plate("OLDER AND TIRED", "0.2")),
S_("Same price. Less of what mattered", stock=K("p-bucket-top"), dim=0.55, sfx=[('impact:0.35', '0.05')],
   el=words("Same price. Less of what mattered.", size=96, hl=["Less"])),
S_("That's the trick", live("a4-menu", ("a4-int2", "@{every visit}"), srcl=A24, fb=K("s-counter")),
   over=plate("NO BIG JUMP ON THE MENU BOARD", "@{You never see}", size=40, out="@{every visit}") + plate("EVERY VISIT · A LITTLE LESS", "@{every visit}")),
S_("And a family that grew up on that bucket", live("k77-table", ("k77-rest", "@{can feel the difference}"), srcl="KFC TV ADS · 1977 · 1969", fb=K("s-family-table")),
   over=plate("THEY CAN FEEL THE DIFFERENCE", "@{can feel the difference}")),
S_("The Colonel could put a word on it", live("k76-col3", ("k76-cook", "@{In 1976}"), srcl="KFC TV AD · 1976", fb=K("p-sanders-katz")), sfx=[('ep06-stamp:0.3', '@{He called it embarrassing}')],
   over=plate("“EMBARRASSING”", "@{He called it embarrassing}", size=56, out="@{In 1976}") + plate("HE SAID IT · IN 1976", "@{In 1976}")),

# ======================= 5 · ПОСЛЕДСТВИЯ (9:50–13:30) =======================
S_("So what did America do", tag=C5, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')], el=L("wr-col", ("a4-ext2", "@{It answered with its feet}"), srcl="WREG · " + A24),
   over=plate("AMERICA ANSWERED WITH ITS FEET", "@{It answered with its feet}", size=44)),
S_("In 2019, KFC had about fifteen percent", stock=K("p-kfc-spanishfork"), alt=(K("p-kfc-indy"), "By 2024"), dim=0.6, sfx=[('thud:0.3', '@{nine point four}')],
   el=updown(("2019 · KFC SHARE OF CHICKEN", "15%"), ("2024", "9.4%"), "@{By 2024}", note="BARCLAYS VIA SHERWOOD NEWS", noteAt="@{By 2024}", tone="bad")),
S_("Barclays analysts track seventy-six", el=doc("sherwood-76", [("9.4%", "lost the most ground")], source="SHERWOOD NEWS · JAN 2026", zoom=0.8,
       fb=big("#76 OF 76", "LOST THE MOST GROUND IN ITS CATEGORY", at="@{lost the most ground}", size=170))),
S_("Popeyes passed KFC", el=doc("cnbc-overtake", [("Popeyes", "Popeyes passed")], source="CNBC · OCT 2023", zoom=0.75, fb=plate("POPEYES · NO. 2", "0.2"))),
S_("Then Raising Cane's passed it too", live("ke-line", ("ww-fries", "@{A chain that sells}"), srcl="KELOLAND · WWMT", fb=K("p-canes-union")),
   over=plate("RAISING CANE'S PASSED IT TOO", "0.1", out="@{A chain that sells}") + plate("FINGERS · FRIES · TOAST · ONE SAUCE", "@{A chain that sells}", size=40)),
S_("Keep this number", sfx=[('ep06-kaching:0.25', '@{five point one billion}')],
   stock=K("p-canes-union"), dim=0.55, el=big("$5.1B", "RAISING CANE'S · 2024 · 900+ RESTAURANTS", at="@{five point one billion}", size=200) + src("CNBC via NBC New York · June 2025", "@{five point one billion}")),
S_("KFC brings in about five billion", sfx=[('impact:0.3', '@{Almost four times}')],
   el='<Center y={500}><TwoChains at={0.05} a={{ name: "RAISING CANE\'S", rest: "900+ RESTAURANTS", money: "$5.1B" }} b={{ name: "KFC U.S.", rest: "≈ 3,500 RESTAURANTS", money: "≈ $5B", at: 0.3 }} note="SAME MONEY · ~4× THE RESTAURANTS" noteAt={@{Almost four times}} /></Center>'),
S_("Same country. Same customers", live("wx-aerial3", ("a3-ext2", "@{Same customers}"), srcl="WXYZ · " + A24, fb=K("p-canes-union")),
   over=plate("SAME COUNTRY", "0.1", out="@{Same customers}") + plate("SAME CUSTOMERS", "@{Same customers}")),
S_("And fewer people walked in", live("fx-ext", ("wx2-door", "@{In 2025, KFC dropped}"), srcl="FOX 32 · 13 WREX", fb=K("s-empty-tables")), sfx=[('thud:0.3', '@{Seven quarters}'), ('ep06-stamp:0.3', '@{dropped out of the top}')],
   over=plate("7 QUARTERS IN A ROW · SALES DOWN", "@{Seven quarters}", size=44, out="@{In 2025, KFC dropped}") + plate("2025 · OUT OF THE TOP 20 CHAINS", "@{dropped out of the top}", size=44) + src("Technomic via Restaurant Business", "@{Seven quarters}")),
S_("Then it showed up in the buildings", sfx=[('ep06-pop:0.25', '@{fifteen new}'), ('thud:0.3', '@{a hundred and sixty-one}')],
   el=doc("yum-units-2025", [("161", "a hundred and sixty-one")], source="YUM! BRANDS · 2025 UNIT COUNT", zoom=0.8,
          fb=updown(("2025 · KFC U.S. OPENED", "15"), ("CLOSED", "161"), "@{a hundred and sixty-one}"))),
S_("More than ten closings for every opening", live("rt-window", ("fx-closed", "@{every opening}"), srcl=WCAX + " · FOX 32", fb=K("s-closed-sign")), sfx=[('impact:0.3', '0.1')],
   over=plate("10+ CLOSINGS FOR EVERY OPENING", "0.1", size=50)),
S_("One store tracker counted", el=doc("chow-closures", [("312", "three hundred twelve")], source="CHOWHOUND · LOCAL FALCON · AUG 2026", zoom=0.8,
       fb=big("312", "U.S. KFCs GONE · JULY 2025 → JULY 2026", at="@{three hundred twelve}"))),
S_("In April, the KFC on the Barry-Montpelier", live("wc-ext1", ("wc-sign2", "@{Staff clearing out}"), srcl=WCAX, fb=K("p-wcax-thumb")),
   over=plate("APRIL 2026 · BERLIN, VERMONT", "0.2", out="@{Staff clearing out}") + plate("STAFF: “BUSINESS HAD DROPPED OFF”", "@{business had dropped}", size=40)),
S_("That town once got a visit", live("wc-col1", ("wc-col2", "@{In 1970}"), ("wc-col3", "@{Judie Copping was eleven}"), srcl="PHOTOS: JOHN ORMSBY · VIA " + WCAX, fb=K("p-sanders-katz")),
   over=plate("1970 · BARRE HERITAGE FESTIVAL", "@{In 1970}", size=40, out="@{Judie Copping}") + plate("JUDIE COPPING · AGE 11", "@{Judie Copping}")),
S_("\"You didn't know if the guy was real", live("wc-copping", ("wc-col4", "@{You only see him}"), srcl=WCAX, fb=K("p-wcax-thumb")),
   over=plate("“YOU DIDN'T KNOW IF THE GUY WAS REAL”", "0.2", size=40, out="@{You only see him}") + plate("“…WE DIDN'T HAVE KFC AROUND”", "@{we didn't have KFC}", size=40)),
S_("Fifty-six years later", live("wc-ext3", srcl=WCAX, fb=K("p-wcax-thumb")), sfx=[('thud:0.3', '@{that KFC is gone}')],
   over=plate("56 YEARS LATER · GONE", "@{that KFC is gone}", size=50)),
S_("Remember that report KFC's owners stopped giving", stock=K("s-stockchart"), dim=0.55, sfx=[('ep06-whoosh:0.2', "@{Here's why}")],
   el=plate("THE REPORT THEY STOPPED GIVING", "0.1", out="@{Here's why}") + plate("HERE'S WHY", "@{Here's why}", size=60)),
S_("For years, Yum Brands reported", el=doc("yum-units-2025", [], source="YUM! BRANDS · REPORTS", zoom=0.7, fb="") + plate("FOR YEARS · KFC U.S. IN DETAIL", "0.2", out="@{right there for investors}") + plate("QUARTER AFTER QUARTER", "@{right there for investors}")),
S_("In 2026, the detailed American report stopped", live("cn-rb", ("a4-posters", "@{And same-store sales}"), ("a3-ext", "@{stopped showing up}"), srcl="CNBC · RESTAURANT BUSINESS, APR 29, 2026", fb=K("s-printing")), sfx=[('ep06-stamp:0.3', '@{stopped showing up}')],
   over=plate("2026 · FOLDED INTO A BIGGER TABLE", "@{KFC U.S. got folded}", size=40, out="@{And same-store sales}") + plate("U.S. SAME-STORE SALES · GONE", "@{stopped showing up}", size=44)),
S_("When an analyst asked about it", sfx=[('t02-paper:0.3', '@{materially less}')],
   el=quote("Materially less than 5% of Yum! operating profit, excluding Pizza Hut.", "RANJITH ROY · YUM! CFO · ON KFC U.S.", "YUM! Q1 2026 EARNINGS CALL", w=1500)),
S_("Less than five percent", live("hk-bucket", ("k68-bucket", "@{The bucket}"), ("k68-col", "@{The Colonel's home}"), srcl="FIRST KFC · KFC TV AD 1968", fb=K("p-first-kfc")), sfx=[('impact:0.35', '0.05')],
   over=plate("UNDER 5%", "0.1", size=80, out="@{The original}") + plate("THE ORIGINAL · THE BUCKET · HIS HOME COUNTRY", "@{The original}", size=36)),
S_("That's our read", stock=K("s-printing"), dim=0.6, el=words("Nothing to brag about? Leave it out of the report.", size=84, hl=["brag"]) + src("OUR VIEW", "0.3")),
S_("Yum's CEO, Chris Turner", sfx=[('t02-paper:0.3', '0.05')],
   el=quote("We've been dissatisfied with the trajectory of performance in that business.", "CHRIS TURNER · YUM! CEO", "YUM! Q1 2026 EARNINGS CALL", w=1500)),
S_("And that same year, Yum sold off Pizza Hut", live("ph-sign", ("ph-ext", "@{sold off Pizza Hut}"), srcl="WHAS11", fb=K("s-closed-sign")),
   over=plate("2026 · PIZZA HUT · SOLD", "@{sold off Pizza Hut}", size=50) + src("Nation's Restaurant News", "@{sold off Pizza Hut}")),
S_("Then, last month, it reached the franchise owners", live("a3-sign", ("wr-ext", "@{The people who actually}"), srcl=A24 + " · WREG", fb=K("s-closed-door")),
   over=plate("THE FRANCHISE OWNERS", "0.2", out="@{The people who actually}") + plate("THE PEOPLE WHO RUN THE RESTAURANTS", "@{The people who actually}", size=40)),
S_("In November, a Texas company called Tasty", el=doc("abc7-tasty", [("Tasty Chick", "Tasty Chick'n filed")], source="ABC7 · NOV 2026", zoom=0.8, fb="") +
""),
S_("It ran seventy-five KFCs", live("a4-ext4", srcl=A24, fb=K("p-kfc-tb-miami")), over=plate("75 KFC + 9 KFC/TACO BELL · 10 STATES", "0.1", size=40)),
S_("In its filing, it blamed falling sales", stock=K("p-kfc-tb-miami"), alt=[(K("p-kfc-tb-silver"), "It owed KFC")], dim=0.55, sfx=[('ep06-stamp:0.3', '@{fifteen point six}')],
   el=plate("FALLING SALES · RISING COSTS · REQUIRED REMODELS", "0.2", size=34, out="@{fifteen point six}") + big("$15.6M+", "UNPAID ROYALTIES OWED TO KFC", at="@{fifteen point six}", size=190) + src("Bankruptcy filing via Newsweek · Nov 2026", "@{fifteen point six}")),
S_("Its profits had fallen almost sixteen", live("a4-ext1", ("rt-door", "@{Forty-four of its}"), ("fx-ext2", "@{And KFC had sent}"), srcl=A24 + " · WCAX · FOX 32", fb=K("s-closed-sign")),
   over=plate("PROFIT · ALMOST −16% SINCE 2023", "@{almost sixteen}", size=40, out="@{Forty-four of its}") + plate("44 CLOSED BEFORE THE FILING", "@{Forty-four of its}", out="@{And KFC had sent}") + plate("KFC: NOTICE TO END THE FRANCHISE", "@{And KFC had sent}", size=40)),
S_("These weren't strangers", live("a4-ext2", ("wr-sign", "@{These were the people paying}"), srcl=A24 + " · WREG", fb=K("s-empty-rest")),
   over=plate("NOT STRANGERS", "0.1", out="@{These were the people paying}") + plate("THEY PAID TO CARRY THE COLONEL'S NAME", "@{These were the people paying}", size=40)),

# ======================= 6 · РАЗВЯЗКА (13:30–15:50) =======================
S_("Now, KFC knows all of this", tag=C6x, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')], el=L("kt-sign2", ("kt-buckets2", "@{big companies almost never}"), srcl="KTLA"),
   over=plate("KFC KNOWS", "0.2")),
S_("It admitted it", live("cn-new", srcl=CN, fb=K("p-kfc-murphy")), sfx=[('ep06-pop:0.25', '0.1')], over=plate("IT ADMITTED IT", "0.1", size=56)),
S_("But the way it's trying to win you back", live("cn-bucket", ("cn-bucket3", "@{the strangest part}"), srcl=CN, fb=K("p-bucket-top")), over=plate("THE STRANGEST PART", "@{the strangest part}")),
S_("The company launched what it called", el=doc("abc-freebucket", [("come back", "A free bucket")], source="ABC NEWS · JULY 2025", zoom=0.8, fb="") +
   plate("“KENTUCKY FRIED COMEBACK”", "@{Kentucky Fried Comeback}", y=860, out="@{A free bucket}") + plate("FREE BUCKET · WITH A $15 ONLINE ORDER", "@{A free bucket}", y=860, size=40)),
S_("The Colonel back front and center", live("wr-col", srcl="WREG", fb=K("p-kfc-murphy")), over=plate("THE COLONEL · BACK FRONT AND CENTER", "0.1", size=40)),
S_("KFC's U.S. president, Catherine Tan-Gillespie", live("cn-new", srcl=CN, fb=K("p-kfc-murphy")), over=plate("CATHERINE TAN-GILLESPIE · KFC U.S. PRESIDENT", "0.1", size=36)),
S_("Most incumbent brands and legacy brands", sfx=[('t02-paper:0.3', '0.05')],
   el=quote("Most incumbent brands and legacy brands, sometimes we lose some ground. So now is the time to come back.", "CATHERINE TAN-GILLESPIE · KFC U.S. PRESIDENT", "ABC NEWS · 2025", w=1500)),
S_("And then: \"If people can give their ex", el=doc("ent-ex", [("second chances", "a million second chances")], source="ENTREPRENEUR · JUNE 2026", zoom=0.8,
       fb=quote("If people can give their ex a million second chances, I hope our fans can give us one.", "CATHERINE TAN-GILLESPIE", "ENTREPRENEUR · 2026"))),
S_("So that's where we are", live("cn-eat", srcl=CN, fb=K("p-kfc-murphy")), sfx=[('ep06-scratch:0.3', '@{America is the ex}')],
   over=plate("AMERICA IS THE EX", "@{America is the ex}", size=60)),
S_("Look at what came back", live("cb-bucket", ("wr-tues", "@{A chicken sandwich}"), ("kt-buckets", "@{Ten-dollar Tuesdays}"), srcl="CBS19 · WREG · KTLA", fb=K("p-kfc-products")),
   over=plate("POTATO WEDGES · BACK", "@{The potato wedges}", out="@{A chicken sandwich}") + plate("SANDWICH · $5.49 → $3.99", "@{A chicken sandwich}", out="@{Ten-dollar Tuesdays}") +
      plate("$10 TUESDAYS · $20 BUILD-A-BUCKET", "@{Ten-dollar Tuesdays}", size=40)),
S_("Value deals at seven, nine, and eleven", live("tx-food", srcl="CBS TEXAS", fb=K("p-kfc-products")), sfx=[('ep06-pop:0.25', '@{seven}')],
   over=plate("$7 · $9 · $11", "@{seven}", size=64)),
S_("Basically, they're putting stuff back", sfx=[('ep06-pop:0.25', '@{back in the bucket}')],
   el=bucket("2026 · COMEBACK", [("16 PIECES", "0.05"), ("ROLLS", "0.05", "0.06", "+$7.14 EXTRA", "@{back in the bucket}"), ("GRAVY", "0.05", "0.06", "+$3.49 EXTRA", "@{back in the bucket}"), ("A SIDE", "@{back in the bucket}")], price=("DEALS", "0.3"))),
S_("And here's the twist", live("cc-ext", ("cn-new", "@{In June 2026}"), ("sa-sauces", "@{Britain and Ireland}"), srcl="CNBC · TAMPA BAY'S MORNING BLEND", fb=K("p-kfc-murphy")),
   over=plate("REMEMBER WHO BEAT THEM?", "@{Remember who beat them}", out="@{In June 2026}") + plate("JUNE 2026 · GLOBAL RELAUNCH · TENDERS & SAUCES", "@{In June 2026}", size=36, out="@{Britain and Ireland}") +
      plate("UK & IRELAND FIRST · AMERICA NEXT", "@{Britain and Ireland}", size=40)),
S_("Tenders and sauces. Sound familiar", live("sa-tenders", ("cc-food", "@{To win America back}"), srcl="TAMPA BAY'S MORNING BLEND · CNBC", fb=K("p-canes-combo")), sfx=[('ep06-pop:0.25', '@{Sound familiar}')],
   over=plate("SOUND FAMILIAR?", "@{Sound familiar}", out="@{To win America back}") + plate("LOOKING LIKE THE PLACES THAT BEAT IT", "@{look like the places}", size=40)),
S_("And for a moment, it worked", stock=K("s-stockchart"), alt=(K("s-calc2"), "Then one percent"), dim=0.6, sfx=[('ep06-pop:0.25', '@{two percent}'), ('ep06-pop:0.25', '@{Then one percent}'), ('ep06-pop:0.25', '@{one percent again}')],
   el=plate("+2%", "@{two percent}", y=420, size=70, out="@{Then one percent}") + plate("+1%", "@{Then one percent}", y=420, size=70, out="@{one percent again}") + plate("+1%", "@{one percent again}", y=420, size=70) +
      plate("SALES AT EXISTING KFCs · IT WORKED", "@{Sales at existing}", y=640, size=40) + src("Restaurant Business · Entrepreneur", "@{two percent}")),
S_("But then the closings kept coming", live("rt-notice", ("fx-ext2", "@{Yum still reports}"), srcl=WCAX + " · FOX 32", fb=K("s-closed-door")),
   over=plate("THE CLOSINGS KEPT COMING", "0.1", out="@{Yum still reports}") + plate("ONE NUMBER LEFT · TOTAL SALES", "@{Yum still reports}", size=40)),
S_("In the third quarter of 2026", live("wx2-ext", srcl="13 WREX", fb=K("s-empty-tables")), sfx=[('impact:0.35', '@{that number was}')],
   over=big("−6%", "KFC U.S. SALES · Q3 2026", at="@{that number was}", color="C6.loss", size=240) + src("Yum! Brands Q3 2026 · via Moneywise", "@{that number was}")),
S_("And this month, the lights went out", stock=K("p-sugar3"), alt=(K("p-sugar1"), "Pete Harman's old"),
   el=plate("THIS MONTH · SALT LAKE CITY", "0.2", out="@{Pete Harman's old}") + plate("PETE HARMAN'S OLD NEIGHBORHOOD", "@{Pete Harman's old}") + SLT),
S_("So how does the most famous chicken on Earth lose", live("wf-col2", ("ke-line", "@{Americans are eating}"), srcl="WFAA · 1971 · KELOLAND", fb=K("p-sanders-katz")),
   over=plate("HOW DO YOU LOSE YOUR OWN COUNTRY?", "0.2", size=40, out="@{Americans are eating}") + plate("AMERICANS EAT MORE CHICKEN THAN EVER", "@{Americans are eating}", size=40)),
S_("America got tired of being taken for granted", stock=K("p-kfc-tb-silver"), dim=0.4, sfx=[('impact:0.35', '0.05')],
   el=words("America got tired of being taken for granted.", size=88, hl=["granted"])),
S_("The owners figured the name and your memories", live("k69-rest", ("a4-kitchen", "@{Even if it waited}"), ("a4-menu", "@{Even if the rolls}"), srcl="KFC TV AD · 1969 · " + A24, fb=K("s-fryer-basket")),
   over=plate("THE NAME + YOUR MEMORIES", "0.2", out="@{Even if it waited}") + plate("EVEN IF IT WAITED UNDER A LAMP", "@{Even if it waited}", size=40, out="@{Even if the rolls}") + plate("EVEN IF THE ROLLS COST EXTRA", "@{Even if the rolls}", size=40)),
S_("And the Colonel warned them", live("k76-col", ("k76-col2", "@{in a kitchen}"), srcl="KFC TV AD · 1976", fb=K("p-sanders-katz")),
   over=plate("HE WARNED THEM · 50 YEARS AGO", "@{Fifty years ago}", size=44)),

# ======================= 7 · СПОКОЙНЫЙ ФИНАЛ (15:50–16:55) =======================
S_("KFC isn't dying", tag=C7, hard=True, sfx=[('ep06-whoosh:0.2', '0.05')], el=L("ch-crowd", ("cn-new", "@{more than thirty-five}"), srcl="CNBC"),
   over=plate("KFC ISN'T DYING", "0.1", out="@{more than thirty-five}") + plate("35,000+ RESTAURANTS WORLDWIDE", "@{more than thirty-five}", size=44)),
S_("To be fair, the people who still go", stock=K("p-kfc-murphy"), alt=[(K("p-cfa"), "second only to Chick-fil-A"), (K("p-popeyes"), "Popeyes, the one")], dim=0.55, sfx=[('ep06-pop:0.25', '@{eighty out of}')],
   el=plate("TO BE FAIR", "0.1", out="@{In a national customer}") + plate("ACSI 2026 · CHICK-FIL-A 83 · KFC 80 · POPEYES 73", "@{In a national customer}", size=36) + src("American Customer Satisfaction Index · June 2026", "@{eighty out of}")),
S_("When it's done right, the chicken still works", live("cn-bucket2", srcl=CN, fb=K("p-bucket-top")), over=plate("DONE RIGHT · IT STILL WORKS", "0.1")),
S_("So KFC has a choice", live("wf-col", ("kt-sign", "@{Or be a logo}"), srcl="WFAA · 1971 · KTLA", fb=K("p-sanders-katz")),
   over=plate("THE COLONEL'S CHICKEN AGAIN…", "@{Be the Colonel's}", size=40, out="@{Or be a logo}") + plate("…OR A LOGO WITH A BUCKET ON IT", "@{Or be a logo}", size=40)),
S_("They counted on your memories", live("k77-table", ("rt-notice", "@{You stopped buying}"), ("cb-bucket", "@{And now they're}"), srcl="KFC TV AD 1977 · WCAX · CBS19", fb=K("s-family-table")),
   over=plate("THEY COUNTED ON YOUR MEMORIES", "0.2", size=40, out="@{You stopped buying}") + plate("YOU STOPPED BUYING", "@{You stopped buying}", out="@{And now they're}") + plate("NOW THEY HAND OUT FREE BUCKETS", "@{And now they're}", size=40)),
S_("Your \"no\" did that", stock=K("p-bucket-top"), dim=0.5, sfx=[('impact:0.3', '0.05')],
   el=words("They saw you coming once.", at="0.05", size=92, y=420) +
      '<Center y={620}><In at={0.6} from="fade"><Words text="Your “no” did that." at={0.6} size={96} hl={["no"]} /></In></Center>'),
S_("So tell me in the comments", sfx=[('click:0.3', '0.1')],
   el=words("When did you last buy a KFC bucket?", size=90, y=420, hl=["last"]) +
      '<Center y={640}><In at={@{And what did you notice}} from="fade"><Words text="What did you notice?" at={@{And what did you notice}} size={70} /></In></Center>'),
S_("KFC isn't the only one", live("kt-buckets2", ("ph-ext", "@{Another chain is next}"), ("wx-aerial1", "@{Hit subscribe}"), ("ke-crowd", "@{Watching on a TV}"), srcl="KTLA · WHAS11 · WXYZ · KELOLAND", fb=K("p-bishop-bucket")),
   over='<Subscribe6 at={@{Hit subscribe}} />' + plate("ANOTHER CHAIN IS NEXT", "@{Another chain is next}", out="@{Hit subscribe}") + plate("ON A TV? SELECT “SUBSCRIBE” WITH YOUR REMOTE", "@{Watching on a TV}", y=880, size=38)),
]

EP["music_at"] = [
    ("This month, a KFC in Salt Lake City", "audio/t04/music-c0-open.mp3", 0.075),
    ("His name was Harland Sanders", "audio/t05/music-c2-history.mp3", 0.08),
    ("September 1976", "audio/t08/fact-or-friction.mp3", 0.075),
    ("Now, KFC had real problems", "audio/t08/shady-guise.mp3", 0.075),
    ("So check it", "audio/t08/night-falls.mp3", 0.075),
    ("So what did America do", "audio/t08/system-corruption.mp3", 0.075),
    ("Now, KFC knows all of this", "audio/t05/music-c5-how.mp3", 0.08),
    ("KFC isn't dying", "audio/t12/music-c6-back.mp3", 0.08),
]

# урок T09/T10: графическим сценам — медленный свет фона (Drift), иначе неподвижность >3 с
for _sc in S:
    e = _sc.get("el", "")
    if not _sc.get("stock") and "<LiveSeq" not in e and "<Evidence" not in e and not e.startswith("<Drift>"):
        _sc["el"] = "<Drift>" + e + "</Drift>"
if MISSING: print("t19: missing live/evidence:", sorted(set(MISSING)))
