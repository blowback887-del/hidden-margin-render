import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig, interpolate } from "remotion";
import { Bg6, BigNum, Bug6, C6, Center, ChapterTag, Donut6, In, Label6, Scene6, setClips, Source6, Stock6, Subscribe6, Plate6, TwoBars, Words } from "../brand/hm6";
import { GuestCheck, TagPair, MoneyStacks, QuarterBars, StoreDots, SalesRace } from "../brand/t12";
import { Checklist } from "../brand/t07";
import { Drift } from "../brand/t03";
import { Evidence, ArchiveFx } from "../brand/evidence";

// ===================================================================
// T12Pizza — сгенерировано cloud/gen/build.py из плана cloud/gen/t12.py и пословной расшифровки.
// Не править руками: правки — в плане сцен, потом заново build.py.
// ===================================================================
export const T12PIZZA_DURATION_SEC = 558.68;
const CLIPS: Record<number, string> = {"1": "01-town-dusk", "2": "02-highway-night", "3": "03-closed-sign", "4": "04-door-sign-turn", "5": "05-pepperoni-oven", "6": "06-pizza-cutting", "7": "07-pepperoni-takeout-box", "8": "08-pizza-box", "9": "09-pizza-box2", "10": "10-slice-pull", "11": "11-boxes-front-door", "12": "12-driver-doorbell", "13": "13-driver-delivering", "14": "14-man-pickup-porch", "15": "15-driver-driving", "16": "16-driver-phone", "17": "17-empty-restaurant", "18": "18-empty-tables", "19": "19-empty-table-high", "20": "20-veg-display", "21": "21-buffet-trays", "22": "22-vintage-arcade", "23": "23-boy-arcade", "24": "24-vintage-family-70s", "25": "25-vintage-family-garden", "26": "26-people-salad-pizza", "27": "27-friends-pizza-bar", "28": "28-kids-reading", "29": "29-girl-reading", "30": "30-jukebox-dusk", "31": "31-soda-pour", "32": "32-calculator", "33": "33-graphs-paper", "34": "34-documents", "35": "35-couple-pizza-to-go", "36": "36-pizza-counter", "37": "37-counting-money", "38": "38-stacking-bills", "39": "39-dollar-bills", "40": "40-stock-market", "41": "41-elderly-pizza", "42": "42-calendar", "43": "43-terminal-receipt", "44": "44-man-pizza-kitchen", "45": "45-remote-pizza-couch", "46": "46-phone-app", "47": "47-kansas-hills", "48": "48-country-road", "49": "49-pizza-dough", "50": "50-vintage-super8", "51": "51-vintage-60s", "52": "52-wm-closed-elkhart", "53": "53-wm-former-fortvalley", "54": "54-wm-former-dawson", "55": "55-wm-former-monticello", "56": "56-wm-former-adel", "57": "57-wm-former-coyle", "58": "58-wm-former-lakeland", "59": "59-wm-church-boynton", "60": "60-wm-titlemax", "61": "61-wm-former-tworivers", "62": "62-wm-classic-kilmarnock", "63": "63-wm-first-wichita", "64": "64-wm-kalamazoo", "65": "65-wm-randomretail", "66": "66-wm-valdosta-2013", "67": "67-wm-hillsboro", "68": "68-wm-dominos-ewing", "69": "69-wm-littlecaesars", "70": "70-wm-delivery-sunnyvale", "71": "71-wm-budhut", "72": "72-wm-stuffed-crust", "73": "73-wm-stuffed-box", "74": "74-wm-interior-westampton", "75": "75-wm-night-westampton", "76": "76-wm-elko", "77": "77-wm-elko-night", "78": "78-live-cbs-aerial", "79": "79-live-cbs-interior", "80": "80-live-fox-sparks", "81": "81-live-usat-closed", "82": "82-live-ad-1980-pan", "83": "83-live-ad-bookit"};
const LENS: Record<number, number> = {"1": 9.4, "2": 9.33, "3": 5.8, "4": 13.93, "5": 14.0, "6": 9.37, "7": 10.5, "8": 14.0, "9": 14.0, "10": 14.0, "11": 7.03, "12": 14.0, "13": 14.0, "14": 12.83, "15": 14.0, "16": 14.0, "17": 12.1, "18": 9.07, "19": 14.0, "20": 7.87, "21": 4.43, "22": 10.93, "23": 4.73, "24": 4.73, "25": 14.0, "26": 8.13, "27": 12.53, "28": 14.0, "29": 14.0, "30": 14.0, "31": 14.0, "32": 13.07, "33": 14.0, "34": 14.0, "35": 11.2, "36": 8.83, "37": 14.0, "38": 14.0, "39": 14.0, "40": 14.0, "41": 7.37, "42": 8.87, "43": 6.6, "44": 7.37, "45": 14.0, "46": 8.9, "47": 14.0, "48": 14.0, "49": 10.07, "50": 3.6, "51": 11.77, "52": 14.0, "53": 14.0, "54": 14.0, "55": 14.0, "56": 14.0, "57": 14.0, "58": 14.0, "59": 14.0, "60": 14.0, "61": 14.0, "62": 14.0, "63": 14.0, "64": 14.0, "65": 14.0, "66": 14.0, "67": 14.0, "68": 14.0, "69": 14.0, "70": 14.0, "71": 14.0, "72": 14.0, "73": 14.0, "74": 14.0, "75": 14.0, "76": 14.0, "77": 14.0, "78": 5.3, "79": 5.53, "80": 6.5, "81": 4.5, "82": 5.5, "83": 5.5};
const CLIP_FN = (n: number) => ({ src: staticFile(`broll/t12/${CLIPS[n]}.mp4`), len: LENS[n] ?? 10 });
setClips(CLIP_FN);

type Beat = { from: number; to: number; tag?: [number, string, boolean]; hard?: boolean; cut?: boolean; back: React.ReactNode; el: React.ReactNode };
const BEATS: Beat[] = [
  { from: 0.0, to: 6.94, back: (<><Stock6 n={1} dur={6.94} dim={0} graphics={true} />
<Stock6 n={67} from={3.62} dur={6.94} dim={0} graphics={true} /></>), el: (<>
<Source6 at={3.62}>Photo: M.O. Stevens · CC BY-SA (Hillsboro, Oregon)</Source6>
</>) },
  { from: 6.94, to: 14.3, back: (<><Stock6 n={52} dur={7.36} dim={0} graphics={true} />
<Stock6 n={55} from={4.28} dur={7.36} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={4.28} out={6.3} from="fade"><Plate6 at={4.28}><Label6 at={4.28} size={38} color={C6.ink}>PEPSICO → YUM · ALMOST 50 YEARS</Label6></Plate6></In></Center><Center x={960} y={880}><In at={6.3} from="fade"><Plate6 at={6.3}><Label6 at={6.3} size={60} color={C6.accent}>SOLD · 2026</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Bugsfroms (a closed Pizza Hut, Elkhart, Indiana)</Source6>
</>) },
  { from: 14.3, to: 18.88, back: null, el: (<>
<Evidence src="evidence/t12/foxb-sale-top.png" size={[2880, 1800]} dur={4.58} frame="screen" marks={[{ x: 750, y: 552, w: 1422, h: 286, at: 2.42 }]} zoom={0.7} source="FOX BUSINESS · 2026" url="foxbusiness.com" />
</>) },
  { from: 18.88, to: 25.32, back: null, el: (<>
<Evidence src="evidence/t12/b25-turner.png" size={[2880, 1800]} dur={6.44} frame="screen" marks={[{ x: 1604, y: 651, w: 367, h: 46, at: 2.44 }]} zoom={0.9} source="BOSTON 25 NEWS · YUM CEO CHRIS TURNER" url="boston25news.com" />
</>) },
  { from: 25.32, to: 29.14, back: (<><Stock6 n={6} dur={3.82} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={1.56} from="fade"><Plate6 at={1.56}><Label6 at={1.56} size={44} color={C6.accent}>THE PIZZA DIDN'T GET CRAZY EXPENSIVE</Label6></Plate6></In></Center>
</>) },
  { from: 29.14, to: 40.7, back: null, el: (<>
<Drift><Center y={470}><TagPair at={0.1} a={{ price: "$13.49", year: "1997", sub: "LARGE PEPPERONI" }} b={{ price: "$15.98", year: "EARLY 2025", sub: "LARGE PEPPERONI", at: 5.86 }} note="ADJUSTED FOR INFLATION: ACTUALLY CHEAPER" noteAt={8.3} /></Center><Source6 at={0.4}>The Hustle · Feb 2025 · inflation: BLS CPI, our calculation</Source6></Drift>
</>) },
  { from: 40.7, to: 48.64, back: (<><Stock6 n={75} dur={7.94} dim={0} graphics={true} />
<Stock6 n={19} from={4.68} dur={7.94} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.15} out={4.68} from="fade"><Plate6 at={0.15}><Label6 at={0.15} size={38} color={C6.ink}>HOW DO YOU LOSE A COUNTRY WITH A CHEAPER PIZZA?</Label6></Plate6></In></Center><Center x={960} y={880}><In at={4.68} from="fade"><Plate6 at={4.68}><Label6 at={4.68} size={40} color={C6.accent}>YOU STOP SELLING WHAT PEOPLE WERE PAYING FOR</Label6></Plate6></In></Center>
</>) },
  { from: 48.64, to: 56.56, back: (<><Stock6 n={62} dur={7.92} dim={0} graphics={true} />
<Stock6 n={66} from={4.24} dur={7.92} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.2} out={4.24} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.ink}>ONE FRANCHISE OWNER FIGURED IT OUT</Label6></Plate6></In></Center><Center x={960} y={880}><In at={4.24} from="fade"><Plate6 at={4.24}><Label6 at={4.24} size={42} color={C6.accent}>HIS FIX: ABOUT 1/3 OF A NORMAL REMODEL</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Aaron F. Stone · CC BY-SA (Pizza Hut Classic, Virginia)</Source6>
</>) },
  { from: 56.56, to: 60.56, tag: [2, "The Red Roof", true], hard: true, back: (<><Stock6 n={48} dur={4.0} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={46} color={C6.ink}>WICHITA, KANSAS · 1958</Label6></Plate6></In></Center>
</>) },
  { from: 60.56, to: 63.24, back: (<><Stock6 n={63} dur={2.68} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={38} color={C6.ink}>DAN & FRANK CARNEY · THE FIRST PIZZA HUT</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Sanjay Acharya · CC BY-SA 3.0</Source6>
</>) },
  { from: 63.24, to: 65.74, back: null, el: (<>
<Evidence src="evidence/t12/nrn-carney.png" size={[2880, 1800]} dur={2.5} frame="screen" marks={[{ x: 694, y: 762, w: 536, h: 48, at: 0.22 }]} zoom={0.9} inset={{ src: "evidence/t12/nrn-carney-top.png", size: [2880, 1800] }} source="NATION'S RESTAURANT NEWS · NOV 2026" url="nrn.com" />
</>) },
  { from: 65.74, to: 70.82, back: (<><Stock6 n={51} dur={5.08} dim={0} graphics={true} sepia />
<ArchiveFx /></>), el: (<>
<Center x={960} y={880}><In at={2.02} from="fade"><Plate6 at={2.02}><Label6 at={2.02} size={38} color={C6.ink}>THE SIGN DIDN'T HAVE ROOM FOR MORE LETTERS</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 70.82, to: 75.26, back: null, el: (<>
<Drift><Center y={430}><BigNum at={0.1} size={260} color={C6.accent} label="1971 · THE BIGGEST PIZZA CHAIN ON THE PLANET">#1</BigNum></Center><Source6 at={0.4}>Nation's Restaurant News</Source6></Drift>
</>) },
  { from: 75.26, to: 82.86, back: null, el: (<>
<Evidence src="evidence/t12/foxb-carney.png" size={[2880, 1800]} dur={7.6} frame="screen" marks={[{ x: 598, y: 858, w: 214, h: 48, at: 2.96 }]} zoom={0.6} source="FOX BUSINESS · 2026" url="foxbusiness.com" /><Center x={960} y={990}><In at={5.28} from="fade"><Plate6 at={5.28}><Label6 at={5.28} size={36} color={C6.accent}>KEEP THAT NUMBER IN YOUR HEAD</Label6></Plate6></In></Center>
</>) },
  { from: 82.86, to: 86.42, back: (<><Stock6 n={25} dur={3.56} dim={0} graphics={true} sepia />
<ArchiveFx /></>), el: (<>
<Center x={960} y={880}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.ink}>IF YOU'RE OVER 40, YOU REMEMBER</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 86.42, to: 89.0, back: (<><Stock6 n={77} dur={2.58} dim={0} graphics={true} />
<Stock6 n={79} from={1.26} dur={2.58} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>Photo: Famartin · CC BY-SA 4.0</Source6><Source6 at={1.26}>Footage: CBS News · 2026</Source6>
</>) },
  { from: 89.0, to: 93.5, back: (<><Stock6 n={31} dur={4.5} dim={0} graphics={true} />
<Stock6 n={21} from={2.7} dur={4.5} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={2.7} from="fade"><Plate6 at={2.7}><Label6 at={2.7} size={40} color={C6.ink}>THE SALAD BAR YOU HIT TWICE</Label6></Plate6></In></Center>
</>) },
  { from: 93.5, to: 95.36, back: (<><Stock6 n={23} dur={1.86} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={38} color={C6.ink}>THE ARCADE MACHINE IN THE CORNER</Label6></Plate6></In></Center>
</>) },
  { from: 95.36, to: 100.74, back: (<><Stock6 n={83} dur={5.38} dim={0} graphics={false} />
<Stock6 n={29} from={1.56} dur={5.38} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.3}>Footage: Pizza Hut BOOK IT! TV ad · 1990</Source6><Center x={960} y={880}><In at={3.24} from="fade"><Plate6 at={3.24}><Label6 at={3.24} size={36} color={C6.accent}>READ ENOUGH BOOKS → A FREE PERSONAL PAN PIZZA</Label6></Plate6></In></Center>
</>) },
  { from: 100.74, to: 103.14, back: (<><Stock6 n={82} dur={2.4} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.3}>Footage: Pizza Hut TV ad · 1980</Source6><Center x={960} y={150}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={36} color={C6.accent}>1980 · PAN PIZZA</Label6></Plate6></In></Center>
</>) },
  { from: 103.14, to: 109.16, back: (<><Stock6 n={72} dur={6.02} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.1} out={4.08} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={44} color={C6.ink}>1995 · STUFFED CRUST</Label6></Plate6></In></Center><Center x={960} y={880}><In at={4.08} from="fade"><Plate6 at={4.08}><Label6 at={4.08} size={48} color={C6.accent}>A LARGE ONE-TOPPING: $8–$10</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Famartin · CC BY-SA 4.0</Source6>
</>) },
  { from: 109.16, to: 111.02, back: (<><Stock6 n={27} dur={1.86} dim={0} graphics={true} /></>), el: (<>

</>) },
  { from: 111.02, to: 118.14, back: (<><Stock6 n={24} dur={7.12} dim={0} graphics={true} sepia />
<Stock6 n={26} from={4.56} dur={7.12} dim={0} graphics={true} sepia />
<ArchiveFx /></>), el: (<>
<Center x={960} y={880}><In at={3.4} out={4.56} from="fade"><Plate6 at={3.4}><Label6 at={3.4} size={44} color={C6.ink}>FRIDAY NIGHT</Label6></Plate6></In></Center><Center x={960} y={880}><In at={4.56} out={5.46} from="fade"><Plate6 at={4.56}><Label6 at={4.56} size={44} color={C6.ink}>BIRTHDAYS</Label6></Plate6></In></Center><Center x={960} y={880}><In at={5.46} from="fade"><Plate6 at={5.46}><Label6 at={5.46} size={40} color={C6.ink}>THE END OF THE LITTLE LEAGUE SEASON</Label6></Plate6></In></Center>
</>) },
  { from: 118.14, to: 131.8, back: null, el: (<>
<Drift><Center x={700} y={500}><GuestCheck year="1997" table="12" at={0.05} w={640} lines={[{ label: "LG PEPPERONI", value: "$13.49", at: 0.1 }, { label: "TABLE BY THE WINDOW", value: "\u2713", at: 5.1 }, { label: "WAITRESS", value: "\u2713", at: 5.94 }, { label: "REFILLS", value: "\u2713", at: 6.84 }, { label: "ARCADE \u00b7 2 HRS", value: "\u2713", at: 7.64 }]} /></Center><Center x={1440} y={380}><In at={2.86} out={10.42} from="fade"><Plate6 at={2.86}><Label6 at={2.86} size={34} color={C6.ink}>IT DIDN'T BUY YOU A PIZZA</Label6></Plate6></In></Center><Center x={1440} y={380}><In at={10.42} from="fade"><Plate6 at={10.42}><Label6 at={10.42} size={48} color={C6.accent}>REMEMBER THAT.</Label6></Plate6></In></Center><Source6 at={0.4}>Our illustration · price: The Hustle</Source6></Drift>
</>) },
  { from: 131.8, to: 133.62, tag: [3, "The Box", true], hard: true, back: (<><Stock6 n={32} dur={1.82} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.ink}>THEN THE ACCOUNTANTS DID THE MATH</Label6></Plate6></In></Center>
</>) },
  { from: 133.62, to: 141.44, back: null, el: (<>
<Drift><Center y={450}><Donut6 at={0.1} pct={40} center="40%" label="OF ~7,500 PIZZA HUTS STILL HAD DINING ROOMS · ~2018" /></Center><Source6 at={0.4}>Restaurant Business</Source6></Drift>
</>) },
  { from: 141.44, to: 147.3, back: null, el: (<>
<Evidence src="evidence/t12/rb-asset.png" size={[2880, 1800]} dur={5.86} frame="screen" marks={[{ x: 1170, y: 982, w: 322, h: 56, at: 0.05 }, { x: 544, y: 1425, w: 384, h: 56, at: 3.64 }]} zoom={0.85} inset={{ src: "evidence/t12/rb-asset-top.png", size: [2880, 1800] }} source="RESTAURANT BUSINESS" url="restaurantbusinessonline.com" />
</>) },
  { from: 147.3, to: 154.18, back: null, el: (<>
<Drift><Center x={960} y={520}><GuestCheck year="2018" table="12" at={0.05} w={640} stamp="COST" stampAt={4.8} lines={[{ label: "THE BOOTH", at: 0.05, strikeAt: 4.8 }, { label: "SALAD BAR", at: 0.1, strikeAt: 4.8 }, { label: "WAITRESS", at: 0.15, strikeAt: 4.8 }]} /></Center><Center x={960} y={980}><In at={3.46} out={4.8} from="fade"><Plate6 at={3.46}><Label6 at={3.46} size={36} color={C6.ink}>NOT THE MAGIC</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 154.18, to: 160.24, back: (<><Stock6 n={68} dur={6.06} dim={0} graphics={true} />
<Stock6 n={46} from={4.72} dur={6.06} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={3.08} from="fade"><Plate6 at={3.08}><Label6 at={3.08} size={34} color={C6.ink}>TO BE FAIR: DOMINO'S WAS WINNING ON DELIVERY AND APPS</Label6></Plate6></In></Center><Source6 at={3.08}>Photo: Famartin · CC BY-SA 4.0</Source6>
</>) },
  { from: 160.24, to: 166.8, back: (<><Stock6 n={65} dur={6.56} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={3.44} from="fade"><Plate6 at={3.44}><Label6 at={3.44} size={38} color={C6.accent}>KITCHENS BUILT FOR A WAITRESS, NOT A DRIVER</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Random Retail · CC BY 2.0</Source6>
</>) },
  { from: 166.8, to: 173.86, back: null, el: (<>
<Evidence src="evidence/t12/qsr-haunting.png" size={[2880, 1800]} dur={7.06} frame="screen" marks={[{ x: 272, y: 767, w: 1456, h: 98, at: 4.88 }]} zoom={0.9} source="QSR MAGAZINE" url="qsrmagazine.com" />
</>) },
  { from: 173.86, to: 177.34, back: (<><Stock6 n={53} dur={3.48} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>Photo: Michael Rivera · CC0 / CC BY-SA 4.0 (former Pizza Huts)</Source6>
</>) },
  { from: 177.34, to: 182.2, back: null, el: (<>
<Evidence src="evidence/t12/rb-shift.png" size={[2880, 1800]} dur={4.86} frame="screen" marks={[{ x: 236, y: 589, w: 1672, h: 92, at: 1.32 }]} zoom={0.8} source="RESTAURANT BUSINESS · FEB 2026" url="restaurantbusinessonline.com" />
</>) },
  { from: 182.2, to: 191.46, back: null, el: (<>
<Evidence src="evidence/t12/cbs-npc.png" size={[2880, 1800]} dur={9.26} frame="screen" marks={[{ x: 347, y: 598, w: 838, h: 52, at: 4.98 }, { x: 1203, y: 598, w: 386, h: 52, at: 7.38 }]} zoom={0.9} source="CBS NEWS · AUG 2020" url="cbsnews.com" />
</>) },
  { from: 191.46, to: 196.68, back: (<><Stock6 n={45} dur={5.22} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={36} color={C6.ink}>SUMMER 2020: EVERYBODY STUCK AT HOME, ORDERING PIZZA</Label6></Plate6></In></Center>
</>) },
  { from: 196.68, to: 201.34, back: null, el: (<>
<Drift><Center y={450}><BigNum at={0.1} size={240} color={C6.money} label="DOMINO'S QUARTERLY NET INCOME · Q2 2020">+28%</BigNum></Center><Source6 at={0.4}>Domino's Q2 2020 results</Source6></Drift>
</>) },
  { from: 201.34, to: 209.76, back: (<><Stock6 n={74} dur={8.42} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={4.56} from="fade"><Plate6 at={4.56}><Label6 at={4.56} size={32} color={C6.accent}>THE DINING ROOM: CARDBOARD BOXES · PLASTIC FORKS · ORDER AT THE COUNTER</Label6></Plate6></In></Center><Source6 at={0.3}>Texas Monthly · 2019 · photo: Famartin · CC BY-SA 4.0</Source6>
</>) },
  { from: 209.76, to: 211.62, back: (<><Stock6 n={70} dur={1.86} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={44} color={C6.ink}>WHAT REPLACED THE BOOTH</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Windell Oskay · CC BY 2.0</Source6>
</>) },
  { from: 211.62, to: 220.3, back: null, el: (<>
<Evidence src="evidence/t12/hustle-fee.png" size={[2880, 1800]} dur={8.68} frame="screen" marks={[{ x: 1583, y: 700, w: 395, h: 48, at: 3.28 }, { x: 1854, y: 752, w: 186, h: 48, at: 7.14 }]} zoom={0.85} inset={{ src: "evidence/t12/hustle-top.png", size: [2880, 1800] }} source="THE HUSTLE · FEB 2025" url="thehustle.co" />
</>) },
  { from: 220.3, to: 222.96, back: (<><Stock6 n={15} dur={2.66} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.94} from="fade"><Plate6 at={0.94}><Label6 at={0.94} size={56} color={C6.accent}>THE FEE IS NOT THE TIP</Label6></Plate6></In></Center>
</>) },
  { from: 222.96, to: 226.52, back: null, el: (<>
<Evidence src="evidence/t12/foxb-drivers.png" size={[2880, 1800]} dur={3.56} frame="screen" marks={[{ x: 384, y: 666, w: 1176, h: 112, at: 2.26 }]} zoom={0.9} source="FOX BUSINESS · 2015 · ALLEGATIONS IN A LAWSUIT" url="foxbusiness.com" />
</>) },
  { from: 226.52, to: 234.38, back: (<><Stock6 n={16} dur={7.86} dim={0} graphics={true} />
<Stock6 n={43} from={4.82} dur={7.86} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={1.0} out={4.82} from="fade"><Plate6 at={1.0}><Label6 at={1.0} size={36} color={C6.ink}>CUSTOMERS THOUGHT THE FEE WAS PART OF THE TIP</Label6></Plate6></In></Center><Center x={960} y={880}><In at={4.82} from="fade"><Plate6 at={4.82}><Label6 at={4.82} size={42} color={C6.accent}>THE LAWSUIT: DRIVERS GOT NONE OF IT</Label6></Plate6></In></Center><Source6 at={4.82}>According to the lawsuit · 2015</Source6>
</>) },
  { from: 234.38, to: 242.96, back: (<><Stock6 n={35} dur={8.58} dim={0} graphics={true} />
<Stock6 n={39} from={5.14} dur={8.58} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={4.2} out={5.14} from="fade"><Plate6 at={4.2}><Label6 at={4.2} size={46} color={C6.accent}>MOVE #1 · PICK IT UP YOURSELF</Label6></Plate6></In></Center><Center x={960} y={880}><In at={5.14} from="fade"><Plate6 at={5.14}><Label6 at={5.14} size={56} color={C6.money}>−$5 DELIVERY FEE</Label6></Plate6></In></Center>
</>) },
  { from: 242.96, to: 256.26, back: null, el: (<>
<Drift><Center x={700} y={500}><GuestCheck year="1997" table="12" at={0.05} w={640} lines={[{ label: "LG PEPPERONI", value: "$13.49", at: 0.1 }, { label: "TABLE", value: "\u2713", at: 5.0 }, { label: "WAITRESS", value: "\u2713", at: 6.26 }, { label: "REFILLS", value: "\u2713", at: 7.28 }]} /></Center><Center x={1420} y={470}><BigNum at={10.58} size={170} color={C6.accent} label="$13.49 IN 1997 · IN TODAY'S MONEY">≈$27</BigNum></Center><Source6 at={10.58}>Our calculation · BLS CPI</Source6></Drift>
</>) },
  { from: 256.26, to: 262.62, back: null, el: (<>
<Drift><Center x={700} y={520}><GuestCheck year="2025" table="12" at={0.05} w={640} total={{ label: "BEFORE TAX", value: "\u2248 $21", at: 3.28 }} stamp="TO YOUR PORCH" stampAt={4.08} lines={[{ label: "LG PEPPERONI", value: "$15.98", at: 0.05 }, { label: "TABLE", at: 0.05, strikeAt: 0.25 }, { label: "WAITRESS", at: 0.05, strikeAt: 0.35 }, { label: "REFILLS", at: 0.05, strikeAt: 0.45 }, { label: "DELIVERY FEE", value: "~$5", at: 3.28, red: true }, { label: "+ TIP", value: "?", at: 5.1, red: true }]} /></Center><Source6 at={0.4}>Our illustration · prices: The Hustle, Feb 2025</Source6></Drift>
</>) },
  { from: 262.62, to: 270.32, back: (<><Stock6 n={11} dur={7.7} dim={0} graphics={true} />
<Stock6 n={14} from={4.44} dur={7.7} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={2.08} out={4.44} from="fade"><Plate6 at={2.08}><Label6 at={2.08} size={38} color={C6.ink}>THEY TOOK AWAY EVERYTHING THAT CAME WITH IT</Label6></Plate6></In></Center><Center x={960} y={880}><In at={4.44} from="fade"><Plate6 at={4.44}><Label6 at={4.44} size={38} color={C6.accent}>…THEN CHARGED YOU TO BRING IT TO YOUR DOOR</Label6></Plate6></In></Center>
</>) },
  { from: 270.32, to: 276.42, tag: [4, "Everybody Sells a Box", true], hard: true, back: (<><Stock6 n={44} dur={6.1} dim={0} graphics={true} />
<Stock6 n={9} from={4.2} dur={6.1} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={4.2} from="fade"><Plate6 at={4.2}><Label6 at={4.2} size={52} color={C6.accent}>EVERYBODY SELLS A BOX</Label6></Plate6></In></Center>
</>) },
  { from: 276.42, to: 284.92, back: (<><Stock6 n={69} dur={8.5} dim={0} graphics={true} />
<Stock6 n={10} from={5.26} dur={8.5} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={3.76} out={5.26} from="fade"><Plate6 at={3.76}><Label6 at={3.76} size={40} color={C6.accent}>LITTLE CAESARS · A LARGE, HOT-N-READY: $5</Label6></Plate6></In></Center><Center x={960} y={880}><In at={5.26} from="fade"><Plate6 at={5.26}><Label6 at={5.26} size={40} color={C6.ink}>ABOUT HALF A PIZZA HUT STUFFED CRUST</Label6></Plate6></In></Center><Source6 at={0.3}>Texas Monthly · photo: The Bushranger · CC BY-SA</Source6>
</>) },
  { from: 284.92, to: 292.66, back: null, el: (<>
<Drift><Center y={420}><BigNum at={0.1} size={230} color={C6.accent} label="DOMINO'S MIX & MATCH">$5.99</BigNum></Center><Center x={960} y={840}><In at={3.7} from="fade"><Plate6 at={3.7}><Label6 at={3.7} size={44} color={C6.ink}>THE SAME PRICE: 2009 → 2022</Label6></Plate6></In></Center><Source6 at={0.4}>QSR Magazine · Restaurant Dive</Source6></Drift>
</>) },
  { from: 292.66, to: 297.06, back: (<><Stock6 n={7} dur={4.4} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={1.9} from="fade"><Plate6 at={1.9}><Label6 at={1.9} size={46} color={C6.ink}>YOU KNEW WHAT YOU'D PAY</Label6></Plate6></In></Center>
</>) },
  { from: 297.06, to: 305.14, back: null, el: (<>
<Evidence src="evidence/t12/rb-asset-race.png" size={[2880, 1800]} dur={8.08} frame="screen" marks={[{ x: 236, y: 652, w: 1394, h: 115, at: 2.66 }]} zoom={0.9} source="RESTAURANT BUSINESS" url="restaurantbusinessonline.com" />
</>) },
  { from: 305.14, to: 311.92, back: null, el: (<>
<Drift><Center y={440}><SalesRace at={0.05} toAt={2.54} a={{ label: "PIZZA HUT", value: "$5.8B", v: 5.8, v2: 5.5, value2: "SLIPPED" }} b={{ label: "DOMINO'S", value: "$3.8B", v: 3.8, v2: 6.65, value2: "+75%" }} max={6.8} note="U.S. SALES · 2013 → FOLLOWING YEARS" /></Center><Source6 at={0.4}>Restaurant Business</Source6></Drift>
</>) },
  { from: 311.92, to: 319.58, back: (<><Stock6 n={68} dur={7.66} dim={0} graphics={true} />
<Stock6 n={5} from={5.02} dur={7.66} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.2} out={5.02} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={36} color={C6.ink}>2017 · DOMINO'S PASSES PIZZA HUT IN GLOBAL SALES</Label6></Plate6></In></Center><Center x={960} y={880}><In at={5.02} from="fade"><Plate6 at={5.02}><Label6 at={5.02} size={42} color={C6.accent}>THE BIGGEST PIZZA COMPANY IN THE WORLD</Label6></Plate6></In></Center><Source6 at={0.3}>CNBC · 2018</Source6>
</>) },
  { from: 319.58, to: 328.94, back: null, el: (<>
<Drift><Center y={470}><QuarterBars at={0.1} hideVals arrow vals={[1,1,1,1,1,1,1,1,1]} labels={["Q4·23","Q1·24","Q2·24","Q3·24","Q4·24","Q1·25","Q2·25","Q3·25","Q4·25"]} h={200} step={0.16} title="PIZZA HUT U.S. SAME-STORE SALES · DOWN 9 QUARTERS IN A ROW" /></Center><Source6 at={0.4}>Yum! Brands results · via Boston 25 News</Source6></Drift>
</>) },
  { from: 328.94, to: 337.14, back: null, el: (<>
<Evidence src="evidence/t12/qsr-250-sss.png" size={[2880, 1800]} dur={8.2} frame="screen" marks={[{ x: 272, y: 621, w: 214, h: 44, at: 2.74 }]} zoom={0.9} source="QSR MAGAZINE · 2026" url="qsrmagazine.com" /><Center x={960} y={960}><In at={6.4} from="fade"><Plate6 at={6.4}><Label6 at={6.4} size={44} color={C6.loss}>Q1 2026: ANOTHER −4%</Label6></Plate6></In></Center>
</>) },
  { from: 337.14, to: 340.44, back: (<><Stock6 n={81} dur={3.3} dim={0} graphics={false} /></>), el: (<>
<div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 270, background: "linear-gradient(180deg, rgba(4,30,38,0) 0%, rgba(4,30,38,.96) 28%, #04202a 100%)" }} /><Center x={960} y={960}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={44} color={C6.accent}>SO THE CLOSURES CAME</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: USA TODAY</Source6>
</>) },
  { from: 340.44, to: 348.2, back: null, el: (<>
<Evidence src="evidence/t12/qsr-250.png" size={[2880, 1800]} dur={7.76} frame="screen" marks={[{ x: 554, y: 659, w: 442, h: 44, at: 0.05 }]} focus={{ x: 554, y: 659, w: 442, h: 44 }} zoom={1.5} source="QSR MAGAZINE · 2026" url="qsrmagazine.com" /><Center x={960} y={540}><In at={4.14} from="fade"><Plate6 at={4.14}><Label6 at={4.14} size={36} color={C6.accent}>+ ~250 MORE · FIRST HALF OF 2026</Label6></Plate6></In></Center>
</>) },
  { from: 348.2, to: 358.8, back: null, el: (<>
<Drift><Center y={480}><StoreDots at={0.05} from={75} to={63} goneAt={0.15} aAt={8.16} cols={15} cell={70} /></Center><Source6 at={0.4}>QSR Magazine · PMQ</Source6></Drift>
</>) },
  { from: 358.8, to: 367.26, back: (<><Stock6 n={4} dur={8.46} dim={0} graphics={true} />
<Stock6 n={3} from={3.38} dur={8.46} dim={0} graphics={true} /></>), el: (<>
<Subscribe6 at={2.48} /><Center x={960} y={880}><In at={3.38} from="fade"><Plate6 at={3.38}><Label6 at={3.38} size={34} color={C6.accent}>EVERY WEEK · ONE FAMOUS NAME · LINE BY LINE</Label6></Plate6></In></Center>
</>) },
  { from: 367.26, to: 379.94, tag: [5, "Sold", true], hard: true, back: (<><Stock6 n={34} dur={12.68} dim={0} graphics={true} />
<Stock6 n={42} from={8.64} dur={12.68} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={3.26} out={8.64} from="fade"><Plate6 at={3.26}><Label6 at={3.26} size={38} color={C6.ink}>NOV 2025 · YUM PUTS A SALE ON THE TABLE</Label6></Plate6></In></Center><Center x={960} y={880}><In at={8.64} from="fade"><Plate6 at={8.64}><Label6 at={8.64} size={46} color={C6.accent}>SEPT 1, 2026 · DEAL DONE</Label6></Plate6></In></Center>
</>) },
  { from: 379.94, to: 392.6, back: null, el: (<>
<Evidence src="evidence/t12/foxb-sale.png" size={[2880, 1800]} dur={12.66} frame="screen" marks={[{ x: 1060, y: 666, w: 446, h: 48, at: 6.66 }, { x: 443, y: 794, w: 328, h: 48, at: 11.4 }]} zoom={0.9} inset={{ src: "evidence/t12/foxb-sale-top.png", size: [2880, 1800] }} source="FOX BUSINESS · 2026" url="foxbusiness.com" />
</>) },
  { from: 392.6, to: 403.94, back: null, el: (<>
<Drift><Center x={960} y={200}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={40} color={C6.accent}>REMEMBER 1977?</Label6></Plate6></In></Center><Center x={620} y={440}><BigNum at={3.04} size={190} color={C6.money} label="PEPSICO · 1977">$300M</BigNum></Center><Center x={1320} y={440}><BigNum at={7.96} size={190} color={C6.accent} label="SAME MONEY · TODAY">≈$1.6B</BigNum></Center><Source6 at={7.96}>Our calculation · BLS CPI-U</Source6></Drift>
</>) },
  { from: 403.94, to: 410.9, back: (<><Stock6 n={75} dur={6.96} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={2.54} from="fade"><Plate6 at={2.54}><Label6 at={2.54} size={40} color={C6.accent}>~4,000 → NEARLY 20,000 RESTAURANTS WORLDWIDE</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Famartin · CC BY-SA 4.0</Source6>
</>) },
  { from: 410.9, to: 419.16, back: null, el: (<>
<Drift><Center y={500}><MoneyStacks at={0.1} a={{ label: "PEPSI PAID · 1977", value: "≈$1.6B", h: 1.0, sub: "IN TODAY'S MONEY" }} b={{ label: "SOLD · 2026", value: "~$1.5B", h: 0.94, sub: "OUTSIDE MAINLAND CHINA", at: 2.76 }} H={440} /></Center><Center x={960} y={1010}><In at={6.04} from="fade"><Plate6 at={6.04}><Label6 at={6.04} size={36} color={C6.accent}>SLIGHTLY LESS, ACTUALLY.</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 419.16, to: 427.28, back: null, el: (<>
<Evidence src="evidence/t12/yum-q3.png" size={[2880, 1800]} dur={8.12} frame="screen" marks={[{ x: 1257, y: 600, w: 610, h: 38, at: 5.48 }]} zoom={0.9} source="YUM! BRANDS · Q3 2026 RESULTS" url="financialcontent.com" />
</>) },
  { from: 427.28, to: 434.58, back: (<><Stock6 n={38} dur={7.3} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={3.2} out={4.52} from="fade"><Plate6 at={3.2}><Label6 at={3.2} size={40} color={C6.money}>YUM STOCK: UP AS MUCH AS 3.5% ON THE NEWS</Label6></Plate6></In></Center><Center x={960} y={880}><In at={4.52} from="fade"><Plate6 at={4.52}><Label6 at={4.52} size={40} color={C6.ink}>WALL STREET DIDN'T MOURN THE RED ROOF</Label6></Plate6></In></Center><Source6 at={0.4}>Bloomberg · via Spokesman-Review</Source6>
</>) },
  { from: 434.58, to: 440.28, back: null, el: (<>
<Evidence src="evidence/t12/wapo-cost.png" size={[2880, 1800]} dur={5.7} frame="screen" marks={[{ x: 195, y: 655, w: 562, h: 40, at: 2.42 }]} zoom={0.9} source="WASHINGTON POST · VIA SPOKESMAN-REVIEW" url="spokesman.com" />
</>) },
  { from: 440.28, to: 446.94, back: (<><Stock6 n={76} dur={6.66} dim={0} graphics={true} />
<Stock6 n={62} from={2.2} dur={6.66} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={2.2} from="fade"><Plate6 at={2.2}><Label6 at={2.2} size={36} color={C6.accent}>THE SAME RED ROOF THEY SPENT YEARS WALKING AWAY FROM</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Famartin · Aaron F. Stone · CC BY-SA</Source6>
</>) },
  { from: 446.94, to: 454.02, back: null, el: (<>
<Evidence src="evidence/t12/nrn-carney-top.png" size={[2880, 1800]} dur={7.08} frame="screen" marks={[{ x: 1126, y: 598, w: 667, h: 88, at: 4.02 }]} zoom={0.75} source="NATION'S RESTAURANT NEWS · NOV 2026" url="nrn.com" /><Center x={960} y={990}><In at={5.5} from="fade"><Plate6 at={5.5}><Label6 at={5.5} size={34} color={C6.ink}>NOV 13, 2026 · DAN CARNEY · 95</Label6></Plate6></In></Center>
</>) },
  { from: 454.02, to: 461.54, back: (<><Stock6 n={63} dur={7.52} dim={0} graphics={true} />
<Stock6 n={65} from={4.56} dur={7.52} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={1.68} out={3.26} from="fade"><Plate6 at={1.68}><Label6 at={1.68} size={56} color={C6.money}>$600</Label6></Plate6></In></Center><Center x={960} y={880}><In at={3.26} out={4.56} from="fade"><Plate6 at={3.26}><Label6 at={3.26} size={44} color={C6.ink}>THE FIRST PIZZA HUT · 1958</Label6></Plate6></In></Center><Center x={960} y={880}><In at={4.56} from="fade"><Plate6 at={4.56}><Label6 at={4.56} size={40} color={C6.ink}>THE BIGGEST PIZZA CHAIN IN THE WORLD</Label6></Plate6></In></Center>
</>) },
  { from: 461.54, to: 468.62, back: (<><Stock6 n={53} dur={7.08} dim={0} graphics={true} />
<Stock6 n={52} from={4.74} dur={7.08} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={34} color={C6.accent}>SOLD FOR ABOUT WHAT PEPSI PAID IN 1977 · IN TODAY'S MONEY</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Michael Rivera · Bugsfroms (former Pizza Huts)</Source6>
</>) },
  { from: 468.62, to: 471.46, tag: [6, "The Way Back", true], hard: true, back: (<><Stock6 n={62} dur={2.84} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={44} color={C6.accent}>THE PART THE SPREADSHEET MISSED</Label6></Plate6></In></Center>
</>) },
  { from: 471.46, to: 474.78, back: (<><Stock6 n={80} dur={3.32} dim={0} graphics={false} /></>), el: (<>
<div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 270, background: "linear-gradient(180deg, rgba(4,30,38,0) 0%, rgba(4,30,38,.96) 28%, #04202a 100%)" }} /><Center x={960} y={960}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={40} color={C6.accent}>TIM SPARKS · FRANCHISEE · 94 PIZZA HUTS</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Fox News · 2026</Source6>
</>) },
  { from: 474.78, to: 480.62, back: (<><Stock6 n={78} dur={5.84} dim={0} graphics={false} />
<Stock6 n={62} from={3.78} dur={5.84} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.3}>Footage: CBS News · 2026</Source6><Center x={960} y={880}><In at={3.78} from="fade"><Plate6 at={3.78}><Label6 at={3.78} size={44} color={C6.accent}>HE'S BEEN TURNING THEM BACK</Label6></Plate6></In></Center>
</>) },
  { from: 480.62, to: 483.76, back: null, el: (<>
<Evidence src="evidence/t12/wapo-sparks.png" size={[2880, 1800]} dur={3.14} frame="screen" marks={[{ x: 357, y: 763, w: 338, h: 40, at: 0.05 }]} zoom={0.85} inset={{ src: "evidence/t12/wapo-top.png", size: [2880, 1800] }} source="WASHINGTON POST · VIA SPOKESMAN-REVIEW" url="spokesman.com" />
</>) },
  { from: 483.76, to: 489.38, back: (<><Stock6 n={79} dur={5.62} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.3}>Footage: CBS News · 2026</Source6>
</>) },
  { from: 489.38, to: 502.0, back: null, el: (<>
<Drift><Center y={420}><TwoBars at={0.1} h={330} a={{ label: "CLASSIC MAKEOVER", value: "$90–95K", v: 92.5, color: C6.money }} b={{ label: "STANDARD REMODEL", value: "$250–300K", v: 275, color: C6.loss, at: 5.74 }} /></Center><Center x={960} y={1000}><In at={11.2} from="fade"><Plate6 at={11.2}><Label6 at={11.2} size={34} color={C6.accent}>WHAT PEOPLE ASK FOR IS ALSO THE CHEAP OPTION</Label6></Plate6></In></Center><Source6 at={0.4}>Washington Post · via Spokesman-Review</Source6></Drift>
</>) },
  { from: 502.0, to: 508.02, back: null, el: (<>
<Evidence src="evidence/t12/wapo-lost.png" size={[2880, 1800]} dur={6.02} frame="screen" marks={[{ x: 1072, y: 709, w: 288, h: 40, at: 3.64 }]} zoom={0.9} source="WASHINGTON POST · TIM SPARKS" url="spokesman.com" />
</>) },
  { from: 508.02, to: 517.32, back: (<><Stock6 n={73} dur={9.3} dim={0} graphics={true} />
<Stock6 n={77} from={1.34} dur={9.3} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={40} color={C6.accent}>2019 · THE OLD RED-ROOF LOGO COMES BACK</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Famartin · CC BY-SA 4.0</Source6>
</>) },
  { from: 517.32, to: 520.68, back: null, el: (<>
<Evidence src="evidence/t12/wapo-logo.png" size={[2880, 1800]} dur={3.36} frame="screen" marks={[{ x: 1135, y: 655, w: 402, h: 40, at: 0.38 }]} zoom={0.9} source="WASHINGTON POST · PIZZA HUT CHIEF BRAND OFFICER, 2019" url="spokesman.com" />
</>) },
  { from: 520.68, to: 526.34, back: (<><Stock6 n={55} dur={5.66} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.1} out={2.0} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={44} color={C6.ink}>THE ROOF: BACK ON THE LOGO</Label6></Plate6></In></Center><Center x={960} y={880}><In at={2.0} from="fade"><Plate6 at={2.0}><Label6 at={2.0} size={48} color={C6.accent}>…AND OFF THE BUILDINGS</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Michael Rivera · CC BY-SA (a former Pizza Hut)</Source6>
</>) },
  { from: 526.34, to: 541.72, back: null, el: (<>
<Drift><Center y={560}><div style={{ scale: "1.45" }}><Checklist w={1000} items={[{ text: "Pick it up yourself when you can", at: 5.02 }, { text: "Delivery? Tip the driver separately", at: 8.48 }, { text: "The fee is NOT the tip", at: 10.12 }, { text: "Compare the TOTAL at checkout, not the menu price", at: 12.3 }]} /></div></Center><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={36} color={C6.accent}>HOW YOU DON'T GET PLAYED</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 541.72, to: 547.36, back: (<><Stock6 n={19} dur={5.64} dim={0} graphics={true} />
<Stock6 n={74} from={3.58} dur={5.64} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.2} out={3.58} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={44} color={C6.ink}>40 YEARS OF THE BOOTH</Label6></Plate6></In></Center><Center x={960} y={880}><In at={3.58} from="fade"><Plate6 at={3.58}><Label6 at={3.58} size={42} color={C6.ink}>THEN IT DECIDED YOU DIDN'T NEED IT</Label6></Plate6></In></Center>
</>) },
  { from: 547.36, to: 550.32, back: (<><Stock6 n={67} dur={2.96} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={44} color={C6.accent}>TIM SPARKS IS BETTING YOU STILL DO</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: M.O. Stevens · CC BY-SA</Source6>
</>) },
  { from: 550.32, to: 558.68, back: null, el: (<>
<Drift><Center y={440}><Words text="When was the last time you sat in a red booth?" at={0.1} size={92} maxW={1500} hl={["red", "booth?"]} /></Center><Center x={960} y={720}><In at={2.58} from="fade"><Plate6 at={2.58}><Label6 at={2.58} size={40} color={C6.accent}>TELL ME IN THE COMMENTS ↓</Label6></Plate6></In></Center></Drift>
</>) },
];

// звуковые эффекты — только на смысловые события (секунды ролика)
const SFX: [number, string, number][] = [[13.24, "ep06-stamp", 0.3], [14.35, "t02-paper", 0.3], [21.32, "ep06-pop", 0.25], [30.86, "ep06-kaching", 0.25], [35.0, "ep06-kaching", 0.25], [39.18, "ding", 0.3], [45.38, "impact", 0.3], [52.88, "rise", 0.25], [56.61, "ep06-whoosh", 0.2], [63.46, "ep06-coin", 0.3], [72.54, "impact", 0.25], [78.22, "ep06-counter", 0.3], [80.54, "ep06-stamp", 0.25], [93.6, "ep06-pop", 0.2], [98.6, "ding", 0.25], [107.22, "ep06-kaching", 0.25], [114.42, "ep06-pop", 0.2], [115.58, "ep06-pop", 0.2], [116.48, "ep06-pop", 0.2], [118.19, "t02-paper", 0.3], [123.24, "scribble", 0.25], [124.08, "scribble", 0.25], [124.98, "scribble", 0.25], [125.78, "scribble", 0.25], [129.44, "impact", 0.3], [131.85, "ep06-whoosh", 0.2], [135.76, "ep06-counter", 0.3], [141.49, "t02-paper", 0.3], [145.08, "ep06-fall", 0.3], [152.1, "scribble", 0.3], [152.1, "ep06-stamp", 0.35], [166.85, "t02-paper", 0.3], [171.68, "ep06-pop", 0.25], [178.66, "ep06-pop", 0.25], [185.5, "ep06-stamp", 0.3], [187.18, "ep06-counter", 0.3], [199.44, "ep06-counter", 0.3], [201.39, "t02-paper", 0.3], [205.9, "ep06-pop", 0.25], [211.67, "t02-paper", 0.3], [214.9, "ep06-coin", 0.25], [218.76, "ep06-kaching", 0.3], [221.24, "ep06-stamp", 0.3], [223.01, "t02-paper", 0.3], [230.1, "ep06-pop", 0.25], [232.66, "ep06-fall", 0.3], [238.58, "ding", 0.3], [241.12, "ep06-pop", 0.25], [243.01, "t02-paper", 0.3], [253.54, "ep06-counter", 0.3], [256.41, "scribble", 0.25], [259.54, "ep06-kaching", 0.25], [261.36, "ep06-pop", 0.25], [267.06, "ep06-stamp", 0.3], [270.37, "ep06-whoosh", 0.2], [274.52, "ep06-stamp", 0.3], [280.18, "ep06-kaching", 0.3], [285.8, "ep06-kaching", 0.3], [290.68, "tick", 0.3], [297.11, "t02-paper", 0.3], [307.68, "rise", 0.3], [310.04, "ep06-fall", 0.25], [316.94, "impact", 0.3], [326.94, "ep06-fall", 0.3], [328.99, "t02-paper", 0.3], [331.68, "ep06-fall", 0.3], [335.34, "ep06-fall", 0.3], [337.24, "impact", 0.35], [340.49, "t02-paper", 0.3], [344.58, "ep06-stamp", 0.3], [351.8, "ep06-fall", 0.35], [361.28, "ding", 0.25], [367.31, "ep06-whoosh", 0.2], [378.36, "ep06-stamp", 0.3], [379.99, "t02-paper", 0.3], [386.6, "ep06-kaching", 0.3], [391.34, "ep06-pop", 0.25], [395.64, "ep06-pop", 0.25], [400.56, "ep06-counter", 0.35], [408.32, "ep06-counter", 0.3], [411.0, "ep06-coin", 0.3], [416.94, "ep06-stamp", 0.3], [419.21, "t02-paper", 0.3], [424.64, "ep06-kaching", 0.3], [430.48, "rise", 0.25], [434.63, "t02-paper", 0.3], [437.0, "ep06-pop", 0.25], [446.99, "t02-paper", 0.3], [455.7, "ep06-coin", 0.25], [468.67, "ep06-whoosh", 0.2], [468.92, "rise", 0.3], [478.56, "ding", 0.25], [480.67, "t02-paper", 0.3], [480.67, "ep06-counter", 0.3], [491.12, "ep06-kaching", 0.25], [495.12, "ep06-kaching", 0.25], [500.58, "ding", 0.3], [502.05, "t02-paper", 0.3], [506.08, "ep06-pop", 0.25], [517.37, "t02-paper", 0.3], [517.7, "ep06-pop", 0.25], [522.68, "ep06-stamp", 0.3], [531.36, "ding", 0.25], [534.82, "ding", 0.25], [536.46, "ding", 0.25], [538.64, "ding", 0.3], [547.46, "rise", 0.3], [552.9, "ding", 0.3]];

export const T12Pizza: React.FC = () => {
  const { fps } = useVideoConfig();
  setClips(CLIP_FN); // свой набор стоков при каждом рендере: в общем Root последним грузится чужой ролик
  return (
    <AbsoluteFill translate="no" className="notranslate" style={{ backgroundColor: C6.bgDeep }}>
      <Bg6 />
      <Audio src={staticFile("audio/t12-voiceover.mp3")} volume={0.9} />
      <Sequence from={0} durationInFrames={1715}><Audio src={staticFile("audio/t12/music-c1-open.mp3")} volume={(f) => 0.08 * interpolate(f, [0, 30, 1685, 1715], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={1679} durationInFrames={2293}><Audio src={staticFile("audio/t12/music-c2-redroof.mp3")} volume={(f) => 0.1 * interpolate(f, [0, 30, 2263, 2293], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={3936} durationInFrames={4192}><Audio src={staticFile("audio/t12/music-c3-box.mp3")} volume={(f) => 0.12 * interpolate(f, [0, 30, 4162, 4192], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={8092} durationInFrames={2944}><Audio src={staticFile("audio/t12/music-c4-slide.mp3")} volume={(f) => 0.075 * interpolate(f, [0, 30, 2914, 2944], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={11000} durationInFrames={3077}><Audio src={staticFile("audio/t12/music-c5-sold.mp3")} volume={(f) => 0.09 * interpolate(f, [0, 30, 3047, 3077], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={14041} durationInFrames={2720}><Audio src={staticFile("audio/t12/music-c6-back.mp3")} volume={(f) => 0.09 * interpolate(f, [0, 30, 2690, 2720], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      {SFX.map(([t, n, v], i) => (
        <Sequence key={"s" + i} from={Math.round(t * fps)} durationInFrames={120}><Audio src={staticFile(`sfx/${n}.wav`)} volume={v} /></Sequence>
      ))}
      {BEATS.map((b, i) => (
        <Sequence key={i} from={Math.round(b.from * fps)} durationInFrames={Math.max(1, Math.round(b.to * fps) - Math.round(b.from * fps))} name={`Beat ${i + 1}`}>
          {b.back}
          <Scene6 dur={b.to - b.from} hard={b.hard} cut={b.cut}>{b.el}</Scene6>
          {b.tag && <ChapterTag n={b.tag[0]} title={b.tag[1]} anim={b.tag[2]} />}
        </Sequence>
      ))}
      <Bug6 />
    </AbsoluteFill>
  );
};
