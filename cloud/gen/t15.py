# T15 «Tipping Got Greedy. Now Americans Are Done.» — 15-й ролик They Saw You Coming (план сцен 06.12.2026).
# Окраска: детектив-драма с сухой сатирой — «кому, собственно, эти чаевые?». Героиня-сеть заменена приёмом (экраном чаевых).
# Монтаж по поправке 05.12.2026: хороший сток 30–40 %, фото и скриншоты статей, своя графика; чужих кусков со звуком — 2 (TikTok, «original sound»):
#   1 B.D. Powell, Shake Shack SLC (2,9 с) · 2 Dr. Clay Moss, Newark (3,7 с). Видео ТВ-новостей и ТВ-рекламы нет.
# Визуальная идея (своя): ЭКРАН ЧАЕВЫХ (src/brand/t15.tsx: KioskScreen). Хук: вода $6.49 с уже выбранными 18 % →
#   глава 3: кнопки 15/18/20 сами становятся 20/25/30 → разворот: экран в такси (TaxiScreen) $14.90 → $15.00 →
#   «toll» штампом на экране → финал: тот же экран, нажато NO TIP. Сквозной образ — Дорис (официантка 1978) и слово PERSONAL.
#   Отличие от T14 (лот аукциона), T13 (карточка лояльности), T06 (TipScreen как деталь, не устройство).
# Начало: холодный вход — экран с водой → Ньюарк → Клэй Мосс (TikTok без звука) → $1.17 «for who?» → Shake Shack → Powell
#   (TikTok без звука) → ЖИВОЙ Powell «Everything just went up 50 cents» → ответ компании честно → 4M+ → загадка + тизер такси 2009.
# Нарастание: 1978 тепло → 1909–1926 запрет и поражение → планшет Square → 2020 доброта → кнопки поползли → такси: «ноль» на 50 % чаще →
#   Popeyes и наш расчёт $9 → $15 → кто платит (Дорис, $2.13) → toll → Ньюарк, Port Authority → три дороги → три правила.
# Под ТВ и зрителя 55+: одна цифра на кадр, цифра держится ≥ 3 с, суммы крупно.
import json, os
from evid import ev

EP = dict(
    comp="T15Tipping",
    words="src/videos/t15-tipping-words.json",
    text="cloud/voice/t15-text",
    parts=4,
    broll="cloud/broll/t15.json",
    audio="audio/t15-voiceover.mp3",
    voice_vol=0.9,
    brand=["t03", "t10", "t12", "t14", "t15"],
    music=[],
    lens={},
    inserts=[
        dict(before="Shake Shack says its airport operator", dur=3.0),
        dict(before="And then the Port Authority", dur=3.7),
    ],
)
_R = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
_clips = json.load(open(f"{_R}/cloud/broll/t15.json"))["clips"]
_names = [c["name"].split("-", 1)[1] for c in _clips]
K = lambda name: _names.index(name) + 1
_l = os.path.join(os.path.dirname(__file__), "t15-lens.json")
if os.path.exists(_l): EP["lens"] = {int(k): v for k, v in json.load(open(_l)).items()}

C2, C3, C4, C5, C6x, C7 = (2, "When It Was Personal"), (3, "Enter the Screen"), (4, "The Flaw"), (5, "Who Pays"), (6, "Back to the Airport"), (7, "Three Roads")
_EVD = f"{_R}/public/evidence/t15"


def has(name, phrase=None):
    p = f"{_EVD}/{name}.json"
    if not os.path.exists(p): return False
    return phrase is None or phrase in json.load(open(p)).get("finds", {})


def doc(name, marks=(), source=None, fb="", **kw):
    """улика, если скачалась и фразы найдены; иначе запасной el (fb)"""
    if not has(name) or any(not has(name, d) for d, _ in marks): return fb
    kw.setdefault("zoom", 0.9)
    return ev("t15", name, marks=list(marks), source=source, **kw)


def plate(text, at, y=880, x=960, size=40, color="C6.ink", out=None):
    o = f" out={{{out}}}" if out else ""
    return f'<Center x={{{x}}} y={{{y}}}><In at={{{at}}}{o} from="fade"><Plate6 at={{{at}}}><Label6 at={{{at}}} size={{{size}}} color={{{color}}}>{text}</Label6></Plate6></In></Center>'


def src(text, at="0.3"):
    return f"<Source6 at={{{at}}}>{text}</Source6>"


def big(value, label, at="0.1", color="C6.accent", size=230, y=440):
    return f'<Center y={{{y}}}><BigNum at={{{at}}} size={{{size}}} color={{{color}}} label="{label}">{value}</BigNum></Center>'


def words(text, at="0.1", size=88, hl=None, y=470):
    return f'<Center y={{{y}}}><Words text={json.dumps(text)} at={{{at}}} size={{{size}}} maxW={{1500}} hl={{{json.dumps(hl or [])}}} /></Center>'


def kiosk(opts, at="0.05", y=530, x=960, **kw):
    """KioskScreen: kw — head, lines=[(text, value, at|None, hl)], total, prompt, promptSub, sel, selAt, opts2, swapAt, noAt, tip=(text, value, at), amounts, sc"""
    a = [f'opts={{{json.dumps(opts)}}}']
    for k, v in kw.items():
        if v is None: continue
        if k == "lines":
            ls = ", ".join("{ text: %s, value: %s%s%s }" % (json.dumps(t, ensure_ascii=False), json.dumps(val, ensure_ascii=False), f", at: {la}" if la else "", ", hl: true" if hl else "") for t, val, la, hl in v)
            a.append(f"lines={{[{ls}]}}")
        elif k == "tip": a.append("tip={{ text: %s, value: %s, at: %s }}" % (json.dumps(v[0], ensure_ascii=False), json.dumps(v[1], ensure_ascii=False), v[2]))
        elif k in ("opts2", "amounts"): a.append(f"{k}={{{json.dumps(v)}}}")
        elif k in ("head", "total", "prompt", "promptSub"): a.append(f"{k}={json.dumps(v, ensure_ascii=False)}")
        elif isinstance(v, bool): a.append(f"{k}={{{'true' if v else 'false'}}}")
        else: a.append(f"{k}={{{v}}}")
    return f'<Center x={{{x}}} y={{{y}}}><KioskScreen at={{{at}}} {" ".join(a)} /></Center>'


def live(file, dur, who=None, role=None, srcl=None, vol=0.0, whoAt=0.4):
    a = f' who="{who}"' if who else ""
    a += f' role="{role}"' if role else ""
    a += f' src="{srcl}"' if srcl else ""
    return f'<LiveClip file="broll/t15live/{file}.mp4" from={{0}} dur={{{dur}}} vol={{{vol}}} whoAt={{{whoAt}}} vertical{a} />'


ILL = "ILLUSTRATIVE FOOTAGE"
WATER = [("Water", "$6.49", None, False)]
PERSONAL = words("PERSONAL.", at="0.1", size=200, hl=["PERSONAL."])

S = [
# ======================= PART 1 · ЗАГАДКА =======================
dict(start="A bottle of water", sfx=[('ep06-pop:0.25', '0.1'), ('ding:0.25', '@{wants a tip}')],
     el=kiosk(["0%", "15%", "18%", "20%"], head="SELF CHECKOUT · NO CASHIER", lines=WATER, sel=2, selAt="@{wants a tip}",
              tip=("Tip (18%)", "$1.17", "@{wants a tip}"), y=540, sc=1.3) + src("Recreated from Dr. Clay Moss's TikTok · Oct 2026", "0.4")),
dict(start="This October, Newark Airport", stock=K("p-newark-c"), sfx=[],
     el=plate("NEWARK AIRPORT · TERMINAL C · OCT 2026", "0.2", y=150, size=40, color="C6.accent") + src("Wikimedia Commons (public domain)", "0.3")),
dict(start="A doctor named Clay Moss",
     el=live("clay-store", 5.6, who="DR. CLAY MOSS", role="TIKTOK @DRCLAYMOSS · OCT 2026", srcl="VIA TIKTOK")),
dict(start="No cashier at the register", stock=K("s-airport-shop"), sfx=[('ep06-pop:0.25', '0.2')],
     el=plate("NO CASHIER. JUST A SCREEN.", "0.15", y=150, size=44, color="C6.accent") + src(ILL, "0.3")),
dict(start="And the screen adds a tip", sfx=[('ep06-stamp:0.3', '@{Eighteen percent}')],
     el=live("clay-screen", 6.4, srcl="DR. CLAY MOSS · VIA TIKTOK") + plate("18% · ON ITS OWN", "@{Eighteen percent}", y=150, size=52, color="C6.accent")),
dict(start="A dollar seventeen", sfx=[('impact:0.3', '0.1')],
     el=big("$1.17", "A TIP · FOR WHO, EXACTLY?", at="0.1")),
dict(start="Two months earlier, Salt Lake City airport", stock=K("s-airport-walk"), sfx=[],
     el=plate("AUG 2026 · SALT LAKE CITY AIRPORT", "0.2", y=150, size=40, color="C6.accent") + src(ILL, "0.3")),
dict(start="A man's wife swears", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("fox-shack", [("no tip", "skipping the tip")], source="FOX NEWS · AUG 2026", zoom=0.6,
            fb='<Stock6 n={%d} dur={5} dim={0} graphics={true} />' % K("p-shack-int"))),
dict(start="So he films himself trying it",
     el=live("powell-menu", 3.0, who="B.D. POWELL", role="TIKTOK · AUG 8, 2026", srcl="VIA TIKTOK") +
        plate("SHAKES: $5.99 EACH", "0.6", y=150, size=44, color="C6.accent")),
dict(start="He taps", sfx=[('click:0.35', '@{no tip}'), ('buzz:0.25', '@{pricing update}')],
     el=kiosk(["15%", "18%", "20%"], head="SHAKE SHACK · SELF-ORDER KIOSK", lines=[("Shake", "$5.99", None, False), ("Shake", "$5.99", None, False), ("Shake", "$5.99", None, False)], prompt="ADD A TIP?", noAt="@{no tip}", y=500, sc=1.1) +
        plate("“THERE HAS BEEN A PRICING UPDATE”", "@{pricing update}", y=1000, size=40, color="C6.loss") + src("Recreated from B.D. Powell's TikTok · Aug 2026", "0.4")),
dict(start="Every shake goes up fifty cents", sfx=[('ep06-kaching:0.3', '@{fifty cents}')],
     el='<Center y={430}><TagPair a={{ price: "$5.99", year: "BEFORE “NO TIP”", sub: "PER SHAKE" }} b={{ price: "$6.49", year: "AFTER “NO TIP”", sub: "PER SHAKE", at: @{fifty cents} }} /></Center>' + src("B.D. Powell's TikTok · Fox News · NBC", "0.4")),
dict(live=0, el=live("powell-live", 3.0, who="B.D. POWELL", role="SALT LAKE CITY AIRPORT", srcl="VIA TIKTOK", vol=1.0, whoAt=0.2)),

# ======================= PART 2 · ОТВЕТ, ЗАГАДКА, ДОРИС =======================
dict(start="Shake Shack says its airport operator", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("dexerto-shack", [("error", "kiosk error")], source="DEXERTO · AUG 2026", zoom=0.75,
            fb=words("Shake Shack: a kiosk error, “unrelated to tipping.”", hl=["error,"], size=80)) +
        plate("SHAKE SHACK: A KIOSK ERROR · NOT TIP-RELATED", "0.4", y=150, size=36, color="C6.accent")),
dict(start="But here's what got me", stock=K("s-shakes"), sfx=[],
     el=src(ILL, "0.3")),
dict(start="Over four million people watched it", sfx=[('ep06-counter:0.3', '0.1')],
     el='<Center y={480}><ViewCount at={0.1} to={4} label="VIEWS ON THE TIKTOK" /></Center>' + src("Dexerto · BuzzFeed", "0.4")),
dict(start="And honestly", stock=K("s-elderly-bill"), sfx=[],
     el=src(ILL, "0.3")),
dict(start="So how did a thank-you turn", stock=K("s-cafe-pos"), sfx=[],
     el=plate("HOW DID “THANK YOU” BECOME A DEMAND?", "0.3", y=150, size=40, color="C6.accent") + src(ILL, "0.3")),
dict(start="And why are more and more Americans", sfx=[('click:0.35', '@{No Tip}')],
     el=kiosk(["18%", "20%", "25%"], prompt="ADD A TIP?", lines=[("Order", "$24.50", None, False)], noAt="@{No Tip}", y=530, sc=1.3)),
dict(start="And the strangest part", stock=K("s-taxi-night"), archive=True, alt=(K("s-taxi-street"), "Back in 2009"), sfx=[('ep06-whoosh:0.2', '@{Back in 2009}')],
     el=plate("SOMEONE SAW IT COMING · 2009", "@{Back in 2009}", y=150, size=44, color="C6.accent") + src(ILL, "0.3")),
dict(start="Picture a diner in 1978", tag=C2, hard=True, stock=K("s-retro-diner"), archive=True, alt=(K("s-waitress-order"), "Her name tag says Doris"), sfx=[('ep06-whoosh:0.2', '0.05')],
     el=plate("A DINER · 1978", "0.3", y=150, size=44, out="@{Her name tag}") + plate("HER NAME TAG: DORIS", "@{Her name tag}", y=150, size=44, color="C6.accent") + src(ILL, "0.3")),
dict(start="She knows you take your coffee black", stock=K("s-coffee-pot"), alt=(K("s-coffee-cup"), "She refills it"), sfx=[],
     el=src(ILL, "0.3")),
dict(start="When you leave, you slide", stock=K("s-cash-receipt"), alt=(K("s-cash-hands"), "Nobody tells you"), sfx=[('ep06-pop:0.25', '@{Fifteen percent}')],
     el=plate("15%", "@{Fifteen percent}", y=150, size=64, color="C6.accent", out="@{Nobody tells you}") +
        plate("NOBODY TELLS YOU. DAD TAUGHT YOU.", "@{Nobody tells you}", y=150, size=40) + src(ILL, "0.3")),
dict(start="Back in 1922, Emily Post", stock=K("p-emily-post"), archive=True, sfx=[('t02-paper:0.3', '0.1')],
     el=plate("EMILY POST · ETIQUETTE · 1922", "0.3", y=150, size=40, out="@{said ten percent}") +
        plate("10% FOR A MEAL AT A FINE HOTEL", "@{said ten percent}", y=150, size=42, color="C6.accent") + src("Library of Congress (public domain) · Pew Research Center", "0.3")),
dict(start="Over the decades it drifted", sfx=[('ep06-pop:0.25', '@{fifteen}')],
     el='<Center y={430}><TagPair a={{ price: "10%", year: "1922", sub: "EMILY POST" }} b={{ price: "15%", year: "BY THE 1970s", sub: "THE NORM", at: @{fifteen} }} /></Center>' +
        src("Pew Research Center · The Wall Street Journal", "0.4")),
dict(start="That tip had a face on it", stock=K("p-pike-waitress"), archive=True, alt=(K("s-diner-booth2"), "If the coffee was cold"), sfx=[],
     el=plate("A TIP WITH A FACE ON IT", "0.3", y=150, size=42, color="C6.accent", out="@{If the coffee}") + src("Pike Place Market waitress (Wikimedia, CC BY 2.0) · illustrative", "0.3")),
dict(start="If she remembered your birthday", stock=K("s-elderly-booth"), sfx=[('ep06-pop:0.25', '@{You decided}')],
     el=plate("YOU DECIDED. EVERY TIME.", "@{You decided}", y=150, size=46, color="C6.accent") + src(ILL, "0.3")),
dict(start="Now, a part of this story", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("npr-1909", [("Un-American", "Americans used to hate tipping")], source="NPR · 2015", zoom=0.8,
            fb=words("When tipping was considered “un-American”", hl=["“un-American”"]))),
dict(start="In 1909, the state of Washington", stock=K("s-bw-cups"), archive=True, dim=0.6, sfx=[('ep06-stamp:0.35', '@{A misdemeanor}')],
     el=big("1909", "WASHINGTON STATE: TIPPING ILLEGAL", at="0.1", y=400) +
        '<Center x={1380} y={760}><Stamp at={@{A misdemeanor}} text="MISDEMEANOR" /></Center>' + src("USA Today · NPR", "0.4")),
dict(start="Six more states followed", stock=K("s-cadillac"), archive=True, dim=0.65, sfx=[('ep06-pop:0.25', '0.1')],
     el=big("7 STATES", "BANNED TIPPING", at="0.1", size=170, y=380) +
        plate("“UN-AMERICAN” · LIKE LORDS AND SERVANTS", "@{People thought}", y=780, size=40, color="C6.accent") + src("NPR", "0.4")),
dict(start="And by 1926", stock=K("s-money-coins"), archive=True, dim=0.65, sfx=[('ep06-stamp:0.35', '@{was gone}')],
     el=big("1926", "EVERY LAW: GONE", at="0.1", y=400) + '<Center x={1380} y={760}><Stamp at={@{was gone}} text="REPEALED" /></Center>' + src("NPR", "0.4")),
dict(start="Remember that", stock=K("s-elderly-dine"), sfx=[('impact:0.25', '@{They lost}')],
     el=plate("THEY TRIED TO KILL TIPPING. THEY LOST.", "@{They lost}", y=150, size=42, color="C6.accent") + src(ILL, "0.3")),
dict(start="Because back then, the tip was personal", stock=K("s-waitress-bakery"), alt=(K("s-cash-hands"), "You looked a person"), sfx=[],
     el=plate("PERSONAL", "@{personal}", y=150, size=56, color="C6.accent") + src(ILL, "0.3")),
dict(start="Keep that word in your pocket", sfx=[('ep06-pop:0.25', '@{Personal}')],
     el=plate("KEEP THAT WORD IN YOUR POCKET", "0.1", y=150, size=40, out="@{Personal}") + words("PERSONAL.", at="@{Personal}", size=200, hl=["PERSONAL."])),

# ======================= ГЛАВА 3 · ЭКРАН =======================
dict(start="Because a few decades later", tag=C3, hard=True, stock=K("s-diner-booth2"), alt=(K("s-cafe-pos2"), "take the person out"), sfx=[('ep06-whoosh:0.2', '0.05')],
     el=src(ILL, "0.3")),
dict(start="Then came the tablet", stock=K("p-square"), sfx=[('ep06-pop:0.25', '@{Square}')],
     el=plate("SQUARE · TABLET + CARD READER", "@{Square}", y=150, size=42, color="C6.accent") + src("Square Stand (Wikimedia, CC BY-SA 4.0) · Fox Business", "0.3")),
dict(start="The cashier spins it around", stock=K("s-tablet-pay"), alt=(K("s-counter-card"), "One tap"), sfx=[('click:0.3', '@{One tap}')],
     el=plate("ONE TAP · NO MATH · NO EYE CONTACT", "@{No math}", y=150, size=42, color="C6.accent") + src(ILL, "0.3")),
dict(start="And the screen didn't care where it was", stock=K("s-bakery"), alt=[(K("s-baker-hand"), "The guy who hands you"), (K("s-foodtruck"), "through a window")], sfx=[],
     el=plate("SAME BUTTONS AS DORIS", "@{the same buttons}", y=150, size=44, color="C6.accent") + src(ILL, "0.3")),
dict(start="Then 2020", stock=K("s-empty-street"), alt=(K("s-mask-worker"), "workers showing up"), sfx=[('ep06-whoosh:0.2', '0.05')],
     el=plate("2020", "0.15", y=150, size=60, color="C6.accent") + src(ILL, "0.3")),
dict(start="So we tipped on everything", stock=K("s-takeout"), alt=(K("s-mask-delivery"), "even takeout"), sfx=[],
     el=src(ILL, "0.3")),
dict(start="Before the pandemic, about half", sfx=[('ep06-counter:0.3', '@{nine out of ten}')],
     el='<Center y={500}><TwoBars at={0.1} a={{ label: "BEFORE THE PANDEMIC", value: "~46%", v: 0.46, color: C6.blue }} b={{ label: "REPORTED EARLY 2022", value: "~86%", v: 0.86, color: C6.accent, at: @{nine out of ten} }} /></Center>' +
        plate("REMOTE ORDERS WITH A TIP", "0.1", y=110, size=38, color="C6.accent") + src("Square data, via Axios · Jan 2022", "0.4")),
dict(start="It was kindness", stock=K("s-tip-window"), sfx=[],
     el=plate("IT WAS KINDNESS.", "0.2", y=150, size=46, color="C6.accent") + src(ILL, "0.3")),
dict(start="And somebody in an office", stock=K("s-office-chart"), alt=(K("s-chart-draw"), "why would we ever"), sfx=[],
     el=plate("WHY WOULD WE EVER TURN THIS OFF?", "@{why would we ever}", y=150, size=42, color="C6.accent") + src(ILL, "0.3")),
dict(start="So the screens stayed", sfx=[('ep06-pop:0.25', '@{Then the buttons moved}'), ('ep06-kaching:0.3', '@{became}')],
     el=kiosk(["15%", "18%", "20%"], opts2=["20%", "25%", "30%"], swapAt="@{became}", prompt="ADD A TIP?", lines=[("Coffee", "$4.75", None, False)], y=530, sc=1.3) +
        src("Popmenu survey 2026: 74% noticed higher suggested amounts (via Fox News)", "0.4")),
dict(start="The tip didn't go to Doris anymore", stock=K("s-terminal-hand"), alt=(K("s-stand-reader"), "It went to a screen"), sfx=[],
     el=plate("NOT TO DORIS. TO A SCREEN.", "@{It went to a screen}", y=150, size=44, color="C6.accent") + src(ILL, "0.3")),
dict(start="And the screen wanted more", stock=K("s-kiosk-mall"), alt=(K("s-terminal-hand2"), "That screen had already been tested"), sfx=[('impact:0.3', '@{a flaw}')],
     el=plate("ALREADY TESTED. IT HAD A FLAW.", "@{a flaw}", y=150, size=44, color="C6.accent") + src(ILL, "0.3")),

# ======================= ГЛАВА 4 · РАЗВОРОТ: ТАКСИ 2009 =======================
dict(start="Everyone thinks the big buttons worked", tag=C4, hard=True, sfx=[('ep06-whoosh:0.2', '0.05'), ('ep06-pop:0.25', '@{Simple}')],
     el=words("Bigger buttons, bigger tips?", at="0.2", size=96, hl=["bigger"]) + plate("SIMPLE.", "@{Simple}", y=760, size=46, color="C6.accent")),
dict(start="New York, 2009", stock=K("s-taxi-nyc"), alt=(K("s-taxi-back"), "You're in the back"), sfx=[],
     el=plate("NEW YORK · 2009", "0.2", y=150, size=44, color="C6.accent") + src(ILL, "0.3")),
dict(start="The meter reads fourteen ninety", sfx=[('tick:0.3', '0.2'), ('ep06-pop:0.25', '@{Two dollars}')],
     el='<Center y={500}><TaxiScreen sc={1.3} at={0.1} /></Center>' + plate("UNDER $15: SMALL BUTTONS · $2 · $3 · $4", "@{Two dollars}", y=960, size=40, color="C6.accent")),
dict(start="Now ride one more block", stock=K("s-cab-driver"), sfx=[],
     el=src(ILL, "0.3")),
dict(start="The meter clicks to fifteen", sfx=[('tick:0.35', '@{fifteen}'), ('ep06-kaching:0.3', '@{twenty percent}')],
     el='<Center y={540}><TaxiScreen sc={1.3} at={0.05} clickAt={@{fifteen}} /></Center>'),
dict(start="Economists looked at over thirteen million", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("aea-default", [("Default Tips", "thirteen million")], source="AMERICAN ECONOMIC JOURNAL: APPLIED · 2014 · 13M+ NYC TAXI RIDES", zoom=0.8,
            fb=big("13M+", "NYC TAXI RIDES STUDIED", at="0.1"))),
dict(start="When the buttons jumped, tips went up a little", sfx=[('ep06-pop:0.25', '@{About two points}')],
     el=plate("WHEN THE BUTTONS JUMPED…", "0.1", y=170, size=40, color="C6.accent") + big("+2 PTS", "TIPS WENT UP · A LITTLE", at="0.3", color="C6.money") + src("Haggag & Paci, AEJ: Applied 2014", "0.4")),
dict(start="But something else went up too", sfx=[('ep06-stamp:0.35', '@{Zero}'), ('impact:0.3', '@{More than fifty percent}')],
     el='<Center y={470}><TaxiScreen sc={1.3} at={0.05} clickAt={0.01} zeroAt={@{Zero}} /></Center>' + plate("WHO LEFT NOTHING ON THE CARD?", "@{The share of riders}", y=900, size=42, out="@{More than fifty percent}") +
        plate("“NO TIP” · 50%+ MORE LIKELY", "@{More than fifty percent}", y=900, size=46, color="C6.loss") + src("Haggag & Paci, AEJ: Applied 2014 · ~2.8% → ~4.5% of card rides", "0.4")),
dict(start="Push people too hard", stock=K("s-airport-walk"), sfx=[],
     el=plate("THEY JUST WALK OUT.", "@{They just walk out}", y=150, size=46, color="C6.accent") + src(ILL, "0.3")),
dict(start="The industry had this warning", stock=K("s-counter-tablet"), alt=(K("s-terminal-counter"), "And then it put those buttons"), sfx=[],
     el=plate("A WARNING SINCE 2009", "0.3", y=150, size=42, out="@{And then it put}") +
        plate("…ON EVERY COUNTER IN AMERICA", "@{on every counter}", y=150, size=42, color="C6.accent") + src(ILL, "0.3")),
dict(start="Quick thing", stock=K("s-elderly-cafe"), alt=(K("s-couple-bill"), "If you're tired"), sfx=[('ep06-pop:0.25', '@{hit subscribe}')],
     el='<Subscribe6 at={@{hit subscribe}} />' + plate("A NEW WAY THEY SQUEEZE YOU · EVERY WEEK", "@{Every week}", y=880, size=38, color="C6.accent") + src(ILL, "0.3")),

# ======================= ГЛАВА 5 · КТО ПЛАТИТ =======================
dict(start="This July, a Popeyes", tag=C5, hard=True, stock=K("p-popeyes"), sfx=[('ep06-whoosh:0.2', '0.05')],
     el=plate("POPEYES · MICHIGAN MALL · JULY 2026", "0.3", y=150, size=40, color="C6.accent") + src("Illustrative: a Popeyes (Wikimedia, CC BY 2.0)", "0.3")),
dict(start="A customer orders at a self-service kiosk", stock=K("s-kiosk-mall"), sfx=[('ep06-pop:0.25', '@{Fourteen ninety-two}')],
     el=plate("$14.92 · NOBODY TOOK THE ORDER", "@{Fourteen ninety-two}", y=150, size=44, color="C6.accent") + src(ILL, "0.3")),
dict(start="And the screen asks, quote", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("complex-popeyes", [("crispy, juicy meal", "crispy, juicy meal")], source="COMPLEX · JULY 2026", zoom=0.85,
            fb=words("“Add a tip? A small way to thank the folks behind your crispy, juicy meal.”", hl=["crispy,", "juicy"], size=72))),
dict(start="The screenshot hit a Facebook group", stock=K("s-couple-bill2"), sfx=[],
     el=plate("HUNDREDS OF PEOPLE PILED ON", "@{hundreds of people}", y=150, size=42, color="C6.accent") + src("Complex · NY Post · illustrative footage", "0.3")),
dict(start="So let's do the math", stock=K("s-calc"), alt=(K("s-breakfast-men"), "Saturday breakfast"), sfx=[('ep06-kaching:0.3', '@{Sixty dollars}')],
     el=plate("BREAKFAST FOR TWO · $60", "@{Saturday breakfast}", y=150, size=46, color="C6.accent") + src("Our calculation · illustrative footage", "0.3")),
dict(start="The old fifteen percent", sfx=[('ep06-pop:0.25', '@{Nine bucks}')],
     el=big("$9", "THE OLD 15% · NINE BUCKS", at="0.1", color="C6.money")),
dict(start="Now the screen spins around", sfx=[('click:0.35', '@{You hit the middle one}')],
     el=kiosk(["20%", "25%", "30%"], amounts=["$12", "$15", "$18"], lines=[("Breakfast for two", "$60.00", None, False)], prompt="ADD A TIP?", sel=1, selAt="@{You hit the middle one}", noTip=False, y=520, sc=1.3)),
dict(start="Fifteen dollars", sfx=[('impact:0.3', '@{Six extra dollars}')],
     el='<Center y={430}><TagPair a={{ price: "$9", year: "OLD 15%", sub: "BREAKFAST FOR TWO" }} b={{ price: "$15", year: "THE MIDDLE BUTTON", sub: "25% · SAME BREAKFAST", at: 0.1 }} note="+$6 · SAME EGGS, SAME COFFEE" noteAt={@{Six extra dollars}} /></Center>' + src("Our calculation · $60 bill", "0.4")),
dict(start="Same eggs", stock=K("s-eggs"), alt=[(K("s-coffee-drip"), "Same coffee"), (K("s-waitress-rest"), "Same waitress")], sfx=[],
     el=src(ILL, "0.3")),
dict(start="So people stopped hitting the middle button", stock=K("s-hand-terminal"), sfx=[],
     el=plate("PEOPLE STOPPED PRESSING THE MIDDLE BUTTON", "0.3", y=150, size=38, color="C6.accent") + src(ILL, "0.3")),
dict(start="About a third say", stock=K("s-couple-bill"), dim=0.6, sfx=[('ep06-pop:0.25', '0.1')],
     el=big("1 IN 3", "CUT BACK ON RESTAURANT TIPS THIS YEAR", at="0.1") + plate("ON PURPOSE.", "@{On purpose}", y=820, size=46, color="C6.accent") + src("Popmenu survey 2026, via Restaurant Dive", "0.4")),
dict(start="And in another survey, four in ten", stock=K("s-foodtruck2"), dim=0.6, sfx=[('ep06-pop:0.25', '0.1')],
     el=big("4 IN 10", "SKIP CERTAIN PLACES · TO DODGE THE TIP SCREEN", at="0.1") + src("Omni Calculator survey 2026, via Chain Store Age", "0.4")),
dict(start="They don't argue", stock=K("s-empty-street2"), sfx=[],
     el=plate("THEY JUST DON'T COME BACK.", "@{They just don't}", y=150, size=46, color="C6.accent") + src(ILL, "0.3")),
dict(start="And guess who that hits first", stock=K("s-stand-reader"), sfx=[],
     el=plate("NOT THE COMPANY THAT SET THE BUTTONS", "@{Not the company}", y=150, size=40) + src(ILL, "0.3")),
dict(start="Doris", stock=K("s-apron-tired"), alt=(K("s-waitress-order"), "The server who actually"), sfx=[('impact:0.25', '0.1')],
     el=plate("DORIS.", "0.1", y=150, size=60, color="C6.accent", out="@{The server}") + src(ILL, "0.3")),
dict(start="Federal law lets a restaurant pay her", sfx=[('t02-paper:0.3', '0.05'), ('ep06-stamp:0.3', '@{two dollars and thirteen}')],
     el=doc("dol-213", [("$2.13", "two dollars and thirteen")], source="U.S. DEPARTMENT OF LABOR · FACT SHEET #15", zoom=0.9,
            fb=big("$2.13", "AN HOUR · FEDERAL TIPPED MINIMUM", at="@{two dollars and thirteen}")) +
        plate("$2.13 AN HOUR", "@{two dollars and thirteen}", y=930, size=46, color="C6.accent")),
dict(start="The tips are most of her paycheck", stock=K("s-waitress-bar"), sfx=[],
     el=plate("TIPS = MOST OF HER PAYCHECK", "0.3", y=150, size=42, color="C6.accent") + src(ILL, "0.3")),
dict(start="At sit-down restaurants", stock=K("s-waitress-rest"), dim=0.6, sfx=[('ep06-stamp:0.3', '@{seven-year low}')],
     el=big("19.1%", "AVERAGE TIP · SIT-DOWN RESTAURANTS · Q2 2026", at="0.1") + plate("BACK DOWN TO A 7-YEAR LOW", "@{seven-year low}", y=820, size=44, color="C6.loss") + src("Toast restaurant tipping data, Q2 2025 & Q2 2026", "0.4")),
dict(start="The screen asked for more", stock=K("s-barista"), alt=(K("s-apron-tired"), "And it sure looks like"), sfx=[],
     el=plate("…AND THE WAITRESS FEELS IT", "@{the waitress}", y=150, size=42, color="C6.accent") + src(ILL, "0.3")),
dict(start="Remember that word", sfx=[('ep06-pop:0.25', '@{Personal}')],
     el=plate("REMEMBER THAT WORD?", "0.1", y=150, size=40, out="@{Personal}") + words("PERSONAL.", at="@{Personal}", size=200, hl=["PERSONAL."])),
dict(start="The old tip worked", stock=K("s-diner-booth"), alt=(K("s-cash-receipt"), "Somebody earned it"), sfx=[],
     el=plate("SOMEBODY EARNED IT. YOU SAW IT.", "@{Somebody earned it}", y=150, size=42, color="C6.accent") + src(ILL, "0.3")),
dict(start="The screen took the person out", stock=K("s-selfcheck"), alt=(K("s-airport-kiosk"), "And once there's no person"), sfx=[],
     el=src(ILL, "0.3")),
dict(start="It becomes a toll", sfx=[('ep06-stamp:0.4', '0.15')],
     el=kiosk(["0%", "15%", "18%", "20%"], prompt="ADD A TIP?", lines=WATER, sel=2, x=640, y=540, sc=1.15) + '<Center x={1450} y={540}><Stamp at={0.15} text="TOLL" size={170} /></Center>'),
dict(start="And Americans have never liked paying", stock=K("s-tap-terminal"), sfx=[],
     el=plate("A TOLL THEY NEVER AGREED TO", "0.4", y=150, size=42, color="C6.accent") + src(ILL, "0.3")),

# ======================= ГЛАВА 6 · СНОВА АЭРОПОРТ =======================
dict(start="So let's go back to that airport", tag=C6x, hard=True, stock=K("s-airport-shops2"), sfx=[('ep06-whoosh:0.2', '0.05')],
     el=src(ILL, "0.3")),
dict(start="A bottle of water", sfx=[('ding:0.25', '@{An automatic eighteen}')],
     el=kiosk(["0%", "15%", "18%", "20%"], head="SELF CHECKOUT · NO CASHIER", lines=WATER, sel=2, selAt="@{An automatic eighteen}",
              tip=("Tip (18%)", "$1.17", "@{An automatic eighteen}"), y=540, sc=1.3) + plate("NOBODY THERE.", "@{Nobody there}", y=980, size=40, color="C6.accent")),
dict(start="And think about where that dollar seventeen", stock=K("s-airport-shop"), alt=(K("s-airport-kiosk"), "But at a counter"), sfx=[('impact:0.25', "@{whose tip is it}")],
     el=plate("BY LAW, A BOSS CAN'T KEEP A WORKER'S TIPS", "@{By federal law}", y=150, size=38, out="@{But at a counter}") +
        plate("NO WORKER. WHOSE TIP IS IT?", "@{But at a counter}", y=150, size=46, color="C6.accent") + src(ILL, "0.3")),
dict(start="Clay Moss posted a video", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("nbc-water", [("18% tip", "posted a video")], source="NBC NEW YORK · OCT 2026", zoom=0.8,
            fb='<Center y={480}><ViewCount at={0.1} to={1} label="VIEWS ON TIKTOK & INSTAGRAM" /></Center>')),
dict(live=1, el=live("clay-live", 3.7, who="DR. CLAY MOSS", role="NEWARK AIRPORT", srcl="VIA TIKTOK", vol=1.0, whoAt=0.2)),

# ======================= PART 4 · РАЗВЯЗКА =======================
dict(start="And then the Port Authority", stock=K("p-newark-c"), sfx=[],
     el=plate("PORT AUTHORITY OF NY & NJ · RUNS THE AIRPORT", "0.3", y=150, size=38, color="C6.accent") + src("Wikimedia Commons (public domain)", "0.3")),
dict(start="It told reporters, quote", sfx=[('t02-paper:0.3', '0.05'), ('ep06-stamp:0.35', '@{Immediately}')],
     el=doc("nbc-port", [("Tipping prompts have no place at self-checkout kiosks", "Tipping prompts have no place")], source="NBC NEW YORK · OCT 26, 2026", zoom=0.85,
            fb=words("“Tipping prompts have no place at self-checkout kiosks.”", hl=["no", "place"], size=78)) +
        plate("TIP OPTION: REMOVE. IMMEDIATELY.", "@{Immediately}", y=150, size=40, color="C6.accent")),
dict(start="It took a viral video and a government agency", stock=K("p-pike-waitress"), archive=True, sfx=[],
     el=plate("DORIS COULD HAVE TOLD THEM · 1978", "@{what Doris could have told}", y=960, size=42, color="C6.accent") + src("Illustrative (Wikimedia, CC BY 2.0)", "0.3")),
dict(start="Americans didn't stop tipping people", sfx=[],
     el=words("Americans didn't stop tipping PEOPLE.", at="0.1", size=96, hl=["PEOPLE."])),
dict(start="They stopped tipping screens", sfx=[('click:0.4', '0.6')],
     el=kiosk(["18%", "20%", "25%"], prompt="ADD A TIP?", lines=WATER, noAt="0.6", y=470, sc=1.15) +
        plate("THEY STOPPED TIPPING SCREENS.", "0.9", y=980, size=48, color="C6.accent")),

# ======================= ГЛАВА 7 · КУДА ВСЁ ИДЁТ =======================
dict(start="So what happens next", tag=C7, hard=True, stock=K("s-empty-street"), sfx=[('ep06-whoosh:0.2', '0.05')],
     el=plate("NOBODY KNOWS.", "@{Nobody knows}", y=150, size=46, color="C6.accent") + src(ILL, "0.3")),
dict(start="But there are three roads", sfx=[('ep06-pop:0.25', '0.3'), ('ep06-pop:0.25', '0.7'), ('ep06-pop:0.25', '1.1')],
     el='<Center y={540}><ThreeRoads sc={1.15} roads={[{ text: "A “service charge”", sub: "No button to say no", at: 0.3 }, { text: "Price on the menu", sub: "Tipping goes away", at: 0.7 }, { text: "No person at all", sub: "Kiosks and robots", at: 1.1 }]} /></Center>'),
dict(start="Road one", stock=K("s-check"), alt=(K("s-couple-bill"), "Already printed on the bill"), sfx=[],
     el=plate("ROAD 1 · A “SERVICE CHARGE”", "0.1", y=150, size=44, color="C6.accent", out="@{No button to say no}") +
        plate("NO BUTTON TO SAY NO", "@{No button to say no}", y=150, size=44, color="C6.loss") + src(ILL, "0.3")),
dict(start="In Portland, some restaurants", sfx=[('t02-paper:0.3', '0.05')],
     el=doc("axios-portland", [("service charge", "eighteen or twenty percent")], source="AXIOS PORTLAND", zoom=0.85,
            fb=big("18–20%", "ADDED TO EVERY CHECK · PORTLAND", at="0.1")) + (plate("PORTLAND · 18–20% ADDED TO EVERY CHECK", "@{eighteen or twenty}", y=930, size=38, color="C6.accent") if has("axios-portland", "service charge") else "")),
dict(start="Road two", stock=K("s-cafe-pos2"), sfx=[],
     el=plate("ROAD 2 · THE PRICE GOES BACK ON THE MENU", "0.1", y=150, size=40, color="C6.accent") + src(ILL, "0.3")),
dict(start="And here's a twist", stock=K("p-meyer"), sfx=[('ep06-pop:0.25', '@{Danny Meyer}')],
     el=plate("DANNY MEYER · THE MAN WHO STARTED SHAKE SHACK", "@{The man who started}", y=960, size=38, color="C6.accent", out="@{in 2015}") +
        plate("2015 · HE TRIED IT", "@{in 2015}", y=960, size=46, color="C6.accent") + src("Photo: Wikimedia Commons, CC BY 2.0", "0.3")),
dict(start="He banned tipping", stock=K("p-gramercy"), alt=(K("s-check"), "and raised prices"), sfx=[('ep06-stamp:0.3', '@{banned tipping}')],
     el=plate("NO TIPPING · HIGHER PRICES", "@{banned tipping}", y=150, size=46, color="C6.accent") + src("Gramercy Tavern, NYC (Wikimedia, CC BY 2.0) · Restaurant Dive", "0.3")),
dict(start="Up to forty percent", sfx=[('impact:0.3', '0.1'), ('ep06-stamp:0.3', '@{brought tipping back}')],
     el=big("UP TO 40%", "OF HIS EXPERIENCED SERVERS LEFT", at="0.1", color="C6.loss", y=400) +
        '<Center x={1380} y={760}><Stamp at={@{brought tipping back}} text="2020: TIPS ARE BACK" size={60} /></Center>' + src("Restaurant Dive · Restaurant Hospitality", "0.4")),
dict(start="So maybe the old way wins again", stock=K("s-coin-jar"), sfx=[],
     el=src(ILL, "0.3")),
dict(start="Road three", stock=K("s-counter-tablet"), alt=(K("p-robots"), "A robot carries the tray"), sfx=[],
     el=plate("ROAD 3 · NO PERSON AT ALL", "0.1", y=150, size=44, color="C6.accent") + src("Wikimedia Commons (CC BY-SA 4.0)", "0.3")),
dict(start="And when that robot's screen asks", stock=K("s-robot"), alt=(K("s-robot-arm"), "who exactly are you thanking"), sfx=[],
     el=plate("WHO EXACTLY ARE YOU THANKING?", "@{who exactly}", y=150, size=44, color="C6.accent") + src(ILL, "0.3")),
dict(start="In one survey this summer", stock=K("s-robot-small"), dim=0.6, sfx=[('ep06-pop:0.25', '0.1')],
     el=big("46%", "WOULD TIP LESS IF AI HELPED SERVE", at="0.1") + src("Toast guest survey, July 2026 (850 diners)", "0.4")),
dict(start="Which road are we on", sfx=[('ep06-pop:0.25', '@{all three}')],
     el='<Center y={540}><ThreeRoads sc={1.15} at={0.05} allAt={@{all three}} roads={[{ text: "A “service charge”", sub: "No button to say no", at: 0.05 }, { text: "Price on the menu", sub: "Tipping goes away", at: 0.05 }, { text: "No person at all", sub: "Kiosks and robots", at: 0.05 }]} /></Center>'),

# ======================= ФИНАЛ =======================
dict(start="Here's the part we still control", stock=K("s-elderly-dine"), sfx=[],
     el=src(ILL, "0.3")),
dict(start="A tip is a thank-you you give a person", sfx=[],
     el=words("A tip is a thank-you you give a PERSON.", at="0.1", size=86, hl=["PERSON."], y=420) +
        plate("NOT A FEE A SCREEN TAKES", "@{Not a fee}", y=760, size=46, color="C6.accent")),
dict(start="Somebody refilled your coffee", stock=K("s-coffee-pot"), alt=(K("s-waitress-rest"), "That person earned it"), sfx=[],
     el=plate("1 · A PERSON SERVED YOU? THEY EARNED IT", "@{That person earned it}", y=150, size=40, color="C6.accent") + src(ILL, "0.3")),
dict(start="A kiosk with nobody behind it", sfx=[('click:0.4', '@{perfectly fine}')],
     el=kiosk(["18%", "20%", "25%"], prompt="ADD A TIP?", lines=WATER, noAt="@{perfectly fine}", y=470, sc=1.15) +
        plate("2 · NOBODY BEHIND IT? “NO TIP” IS FINE", "@{perfectly fine}", y=980, size=40, color="C6.accent")),
dict(start="And check the bill for a service charge", stock=K("s-check"), sfx=[],
     el=plate("3 · SERVICE CHARGE ON THE BILL? DON'T TIP TWICE", "0.3", y=150, size=38, color="C6.accent") + src(ILL, "0.3")),
dict(start="So tell me in the comments", stock=K("s-elderly-bill"), alt=(K("s-breakfast"), "keep tipping"), sfx=[],
     el=plate("KEEP TIPPING — OR REAL PRICES ON THE MENU?", "0.3", y=150, size=40, color="C6.accent") + src(ILL, "0.3")),
dict(start="They're counting on you not noticing", stock=K("s-elderly-booth"), alt=(K("s-elderly-cafe"), "Hit subscribe"), end_pad=3.0, sfx=[('ep06-pop:0.25', '@{Hit subscribe}')],
     el='<Subscribe6 at={@{Hit subscribe}} />' + plate("ON A TV? SELECT “SUBSCRIBE” WITH YOUR REMOTE", "@{Watching on a TV}", y=880, size=38, color="C6.accent") + src(ILL, "0.3")),
]

EP["music_at"] = [
    ("A bottle of water", "audio/t06/music-c0-open.mp3", 0.075),
    ("Picture a diner in 1978", "audio/t05/music-c2-history.mp3", 0.08),
    ("Because a few decades later", "audio/t06/music-c3-fees.mp3", 0.075),
    ("Everyone thinks the big buttons worked", "audio/t08/fact-or-friction.mp3", 0.075),
    ("This July, a Popeyes", "audio/t08/night-falls.mp3", 0.075),
    ("So let's go back to that airport", "audio/t08/shady-guise.mp3", 0.075),
    ("So what happens next", "audio/t12/music-c6-back.mp3", 0.08),
]

# урок T09/T10: графическим сценам — медленный свет фона (Drift), иначе неподвижность >3 с
for _sc in S:
    if not _sc.get("stock") and "live" not in _sc and "<LiveClip" not in _sc.get("el", "") and "<Evidence" not in _sc.get("el", "") and not _sc.get("el", "").startswith("<Drift>"):
        _sc["el"] = "<Drift>" + _sc["el"] + "</Drift>"
