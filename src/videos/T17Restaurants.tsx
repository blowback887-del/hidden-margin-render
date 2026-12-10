import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig, interpolate } from "remotion";
import { Bg6, BigNum, Bug6, C6, Center, ChapterTag, In, Label6, Scene6, setClips, Source6, Stock6, Subscribe6, Plate6, TwoBars, Words } from "../brand/hm6";
import { ClosedSign, CountCard, CountBoard, StateChips, UpDown, MenuDeal, DotGrid } from "../brand/t17";
import { LotCard, PaperQuote } from "../brand/t14";
import { GuestCheck, TagPair, MoneyStacks } from "../brand/t12";
import { Drift } from "../brand/t03";
import { Evidence, ArchiveFx } from "../brand/evidence";

// ===================================================================
// T17Restaurants — сгенерировано cloud/gen/build.py из плана cloud/gen/t17.py и пословной расшифровки.
// Не править руками: правки — в плане сцен, потом заново build.py.
// ===================================================================
export const T17RESTAURANTS_DURATION_SEC = 539.94;
const CLIPS: Record<number, string> = {"1": "01-s-highway-night", "2": "02-s-closed-sign", "3": "03-s-door-sign", "4": "04-s-empty-rest", "5": "05-s-empty-tables", "6": "06-s-empty-high", "7": "07-s-pep-oven", "8": "08-s-pizza-cut", "9": "09-s-pizza-box", "10": "10-s-boxes-door", "11": "11-s-driver-bell", "12": "12-s-driver-drive", "13": "13-s-soda-pour", "14": "14-s-calculator", "15": "15-s-documents", "16": "16-s-counting-money", "17": "17-s-stacking-bills", "18": "18-s-stock-market", "19": "19-s-calendar", "20": "20-s-vintage-70s", "21": "21-s-super8", "22": "22-s-kids-reading", "23": "23-s-jukebox", "24": "24-s-elderly-pizza", "25": "25-s-phone-app", "26": "26-s-town-dusk", "27": "27-s-country-road", "28": "28-s-lobster-tank", "29": "29-s-surf-turf", "30": "30-s-waiter", "31": "31-s-birthday", "32": "32-s-fryer", "33": "33-s-office-night", "34": "34-s-sold-sign", "35": "35-s-signing", "36": "36-s-nyse", "37": "37-s-wallst", "38": "38-s-chicken", "39": "39-s-chicken2", "40": "40-s-breakfast", "41": "41-s-eggs", "42": "42-s-breakfast-men", "43": "43-s-couple-bill", "44": "44-s-couple-bill2", "45": "45-s-diner-booth", "46": "46-s-diner-booth2", "47": "47-s-coffee-pot", "48": "48-s-retro-diner", "49": "49-s-elderly-booth", "50": "50-s-elderly-bill", "51": "51-s-walk-rain", "52": "52-s-check", "53": "53-s-elderly-dine", "54": "54-s-burgers", "55": "55-s-phone-type", "56": "56-s-elderly-news", "57": "57-s-chart", "58": "58-s-office", "59": "59-p-ph-closed-elkhart", "60": "60-p-ph-former-dawson", "61": "61-p-ph-classic", "62": "62-p-ph-first", "63": "63-p-ph-interior", "64": "64-p-ph-night", "65": "65-p-ph-kalamazoo", "66": "66-p-pizzahut-delivery", "67": "67-p-wendys-groveton", "68": "68-p-burger-king", "69": "69-s-chicken-fry", "70": "70-s-chicken-fry2", "71": "71-s-chicken-box", "72": "72-s-family-dinner", "73": "73-s-elderly-couple", "74": "74-s-xmas-lights", "75": "75-s-xmas-downtown", "76": "76-s-snow-city", "77": "77-s-quiet-street", "78": "78-s-neon-diner", "79": "79-s-pancakes-syrup", "80": "80-s-pancakes-eat", "81": "81-s-breakfast-people", "82": "82-s-tacos", "83": "83-s-drive-thru-night", "84": "84-s-drive-thru", "85": "85-s-shrimp-flour", "86": "86-s-surf-turf2", "87": "87-s-theme-park", "88": "88-s-coaster", "89": "89-s-gavel", "90": "90-s-gavel2", "91": "91-s-video-call", "92": "92-s-menu-board", "93": "93-s-fries-fry", "94": "94-s-fries", "95": "95-s-burger-grill", "96": "96-s-patties", "97": "97-s-coffee-pour", "98": "98-s-lot-night", "99": "99-s-lot-aerial", "100": "100-s-highway-sign", "101": "101-s-town-twilight", "102": "102-s-town-main", "103": "103-p-ab-night", "104": "104-p-ab-empty", "105": "105-p-ab-coventry", "106": "106-p-ab-griffin", "107": "107-p-idrive", "108": "108-p-idrive2", "109": "109-p-seaworld", "110": "110-p-jack-cool", "111": "111-p-jack-stockton", "112": "112-p-jack-lebec", "113": "113-p-jack-tacos", "114": "114-p-jack-taco", "115": "115-p-deltaco", "116": "116-p-rl-chatt", "117": "117-p-rl-chatt4", "118": "118-p-rl-tank", "119": "119-p-rl-dining", "120": "120-p-rl-host", "121": "121-p-rl-tallahassee", "122": "122-p-hd-original", "123": "123-p-hd-salem", "124": "124-p-hd-chatt", "125": "125-p-hd-i10", "126": "126-p-hd-franklin", "127": "127-p-hd-former", "128": "128-p-wendys-dublin", "129": "129-p-wendys-athens", "130": "130-p-wendys-counter", "131": "131-p-dave-thomas", "132": "132-p-dave-statue", "133": "133-p-kfc-bucket", "134": "134-p-kfc-murphy", "135": "135-p-kfc-tb-fitz", "136": "136-p-kfc-tb-miami", "137": "137-p-kfc-interior", "138": "138-p-dennys-dallas", "139": "139-p-dennys-sign", "140": "140-p-dennys-sherman", "141": "141-p-dennys-brooklyn", "142": "142-p-dennys-2009"};
const LENS: Record<number, number> = {};
const CLIP_FN = (n: number) => ({ src: staticFile(`broll/t17/${CLIPS[n]}.mp4`), len: LENS[n] ?? 10 });
setClips(CLIP_FN);

type Beat = { from: number; to: number; tag?: [number, string, boolean]; hard?: boolean; cut?: boolean; back: React.ReactNode; el: React.ReactNode };
const BEATS: Beat[] = [
  { from: 0.0, to: 5.9, back: (<><Stock6 n={2} dur={5.9} dim={0} graphics={true} />
<Stock6 n={75} from={4.16} dur={5.9} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.4} out={4.16} from="fade"><Plate6 at={1.4}><Label6 at={1.4} size={42} color={C6.accent}>10 FRIED CHICKEN RESTAURANTS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.16} from="fade"><Plate6 at={4.16}><Label6 at={4.16} size={42} color={C6.accent}>CLOSING BY CHRISTMAS EVE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 5.9, to: 8.8, back: (<><Stock6 n={38} dur={2.9} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.accent}>AMERICA STILL LIKES FRIED CHICKEN</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 8.8, to: 12.6, back: (<><Stock6 n={39} dur={3.8} dim={0.55} graphics={true} /></>), el: (<>
<Center y={440}><BigNum at={0.1} size={200} color={C6.accent} label="OF FALLING SALES">3 YEARS</BigNum></Center><Source6 at={0.4}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 12.6, to: 16.58, back: null, el: (<>
<Drift><Center y={540}><CountBoard at={0.05} open={0} title="8 NAMES YOU GREW UP WITH" /></Center></Drift>
</>) },
  { from: 16.58, to: 19.76, back: (<><Stock6 n={50} dur={3.18} dim={0} graphics={true} />
<Stock6 n={6} from={1.32} dur={3.18} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={1.32} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>SOME RAISED THE PRICE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.32} from="fade"><Plate6 at={1.32}><Label6 at={1.32} size={42} color={C6.accent}>SOME CUT WHAT YOU CAME FOR</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 19.76, to: 23.08, back: (<><Stock6 n={77} dur={3.32} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.02} from="fade"><Plate6 at={1.02}><Label6 at={1.02} size={40} color={C6.accent}>ALL OF THEM FIGURED YOU'D KEEP COMING</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 23.08, to: 24.46, back: (<><Stock6 n={5} dur={1.38} dim={0.35} graphics={true} /></>), el: (<>
<Center y={470}><ClosedSign at={0.05} w={560} /></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 24.46, to: 28.42, back: null, el: (<>
<Drift><Center x={720} y={540}><GuestCheck year="2024" table="12" at={0.05} w={780} total={{ label: "TOTAL", value: "$78", at: 0.84 }} lines={[{ label: "Breakfast for 3", at: 0.2 }, { label: "Coffee \u00d7 2", at: 0.4 }, { label: "Tip", at: 0.6 }]} /></Center><Center x={1480} y={520}><Label6 at={2.46} size={44} color={C6.accent}>BREAKFAST FOR THREE</Label6></Center><Source6 at={0.4}>Reddit post, July 2024 · via KTVU · recreated</Source6></Drift>
</>) },
  { from: 28.42, to: 34.86, back: (<><Stock6 n={48} dur={6.44} dim={0} graphics={true} />
<Stock6 n={42} from={5.06} dur={6.44} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.5} out={5.06} from="fade"><Plate6 at={2.5}><Label6 at={2.5} size={42} color={C6.accent}>THE CHEAP OPTION. ONCE.</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.06} from="fade"><Plate6 at={5.06}><Label6 at={5.06} size={42} color={C6.accent}>WHERE YOU ATE AFTER CHURCH</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 34.86, to: 39.02, back: (<><Stock6 n={80} dur={4.16} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={44} color={C6.accent}>#1 · STILL CLOSING RESTAURANTS</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 39.02, to: 42.42, back: (<><Stock6 n={26} dur={3.4} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.0} from="fade"><Plate6 at={1.0}><Label6 at={1.0} size={42} color={C6.accent}>FROM THE MILDEST TO THE WORST</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 42.42, to: 46.4, back: (<><Stock6 n={91} dur={3.98} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.42} from="fade"><Plate6 at={1.42}><Label6 at={1.42} size={40} color={C6.accent}>IN TROUBLE WITHOUT RAISING A SINGLE PRICE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 46.4, to: 49.02, back: null, el: (<>
<Drift><Center y={480}><Words text="Two words. One phone call." at={0.1} size={120} maxW={1500} hl={["Two", "words."]} /></Center></Drift>
</>) },
  { from: 49.02, to: 51.36, tag: [8, "Applebee's", true], hard: true, back: null, el: (<>
<Drift><Center y={540}><CountCard n={8} name="Applebee's" at={0.05} sub="10 CLOSED · MARCH 2026" /></Center></Drift>
</>) },
  { from: 51.36, to: 55.84, tag: [8, "Applebee's", false], back: (<><Stock6 n={107} dur={4.48} dim={0} graphics={true} />
<Stock6 n={87} from={2.44} dur={4.48} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={2.44} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>INTERNATIONAL DRIVE · ORLANDO</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.44} from="fade"><Plate6 at={2.44}><Label6 at={2.44} size={42} color={C6.accent}>SEAWORLD DOWN THE ROAD</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons · CC BY-SA 3.0 · stock</Source6>
</>) },
  { from: 55.84, to: 60.2, tag: [8, "Applebee's", false], back: (<><Stock6 n={88} dur={4.36} dim={0} graphics={true} />
<Stock6 n={104} from={1.78} dur={4.36} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.18} from="fade"><Plate6 at={3.18}><Label6 at={3.18} size={40} color={C6.accent}>AN APPLEBEE'S WITH THE LIGHTS OFF</Label6></Plate6></In></Center><Source6 at={1.78}>Empty Applebee's, Tallahassee · Wikimedia Commons, CC BY-SA 4.0</Source6>
</>) },
  { from: 60.2, to: 67.7, tag: [8, "Applebee's", false], back: null, el: (<>
<Drift><Center y={500}><StateChips at={0.1} states={["FL", "GA", "AL"]} darkAt={5.52} title="ONE FRANCHISEE · 50+ APPLEBEE'S" sub="CHAPTER 11 · MARCH 2026" subAt={5.52} /></Center><Source6 at={0.4}>Fast Company · March 2026</Source6></Drift>
</>) },
  { from: 67.7, to: 69.56, tag: [8, "Applebee's", false], back: (<><Stock6 n={98} dur={1.86} dim={0.55} graphics={true} /></>), el: (<>
<Center y={440}><BigNum at={0.1} size={260} color={C6.accent} label="RESTAURANTS CLOSED">10</BigNum></Center><Source6 at={0.4}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 69.56, to: 74.2, tag: [8, "Applebee's", false], back: (<><Stock6 n={109} dur={4.64} dim={0} graphics={true} />
<Stock6 n={12} from={2.32} dur={4.64} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={1.18} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>NEAR SEAWORLD</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.18} out={2.32} from="fade"><Plate6 at={1.18}><Label6 at={1.18} size={42} color={C6.accent}>NEAR DISNEY WORLD</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.32} from="fade"><Plate6 at={2.32}><Label6 at={2.32} size={42} color={C6.accent}>ON THE ROAD TO DAYTONA</Label6></Plate6></In></Center><Source6 at={0.3}>Fast Company · SeaWorld photo: Wikimedia Commons, CC BY-SA 4.0</Source6>
</>) },
  { from: 74.2, to: 75.92, tag: [8, "Applebee's", false], back: (<><Stock6 n={105} dur={1.72} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>HERE'S THE STRANGE PART</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons · CC BY 2.0</Source6>
</>) },
  { from: 75.92, to: 81.96, tag: [8, "Applebee's", false], back: null, el: (<>
<Evidence src="evidence/t17/nrn-2for20.png" size={[2880, 1800]} dur={6.04} frame="screen" marks={[{ x: 1049, y: 598, w: 293, h: 88, at: 4.1 }]} zoom={0.85} source="NATION'S RESTAURANT NEWS · 2008" url="nrn.com" />
</>) },
  { from: 81.96, to: 88.62, tag: [8, "Applebee's", false], back: null, el: (<>
<Drift><Center y={500}><MenuDeal at={0.05} title="APPLEBEE'S · TWO ENTREES + AN APPETIZER" old="2 for $20" oldYear="2008" now="2 for $25" nowYear="TODAY" nowAt={0.1} note="$20 IN 2008 ≈ $30 IN TODAY'S MONEY" noteAt={5.2} /></Center><Source6 at={0.4}>Applebee's · NRN · BLS CPI, our calculation</Source6></Drift>
</>) },
  { from: 88.62, to: 93.06, tag: [8, "Applebee's", false], back: (<><Stock6 n={96} dur={4.44} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.18} from="fade"><Plate6 at={1.18}><Label6 at={1.18} size={38} color={C6.accent}>THE DEAL ROSE SLOWER THAN ALMOST EVERYTHING</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 93.06, to: 96.82, tag: [8, "Applebee's", false], back: (<><Stock6 n={4} dur={3.76} dim={0} graphics={true} />
<Stock6 n={103} from={1.46} dur={3.76} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={1.46} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>IT HELD THE PRICE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.46} from="fade"><Plate6 at={1.46}><Label6 at={1.46} size={42} color={C6.accent}>PEOPLE STILL DIDN'T COME</Label6></Plate6></In></Center><Source6 at={0.3}>Illustrative · Applebee's photo: Wikimedia Commons, CC BY-SA 3.0</Source6>
</>) },
  { from: 96.82, to: 103.92, tag: [8, "Applebee's", false], back: (<><Stock6 n={56} dur={7.1} dim={0} graphics={true} />
<Stock6 n={55} from={3.86} dur={7.1} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={3.86} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>IF NOT THE PRICE, THEN WHAT?</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.86} from="fade"><Plate6 at={3.86}><Label6 at={3.86} size={42} color={C6.accent}>KEEP THAT QUESTION · #1 ANSWERS IT</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 103.92, to: 106.72, tag: [7, "Jack in the Box", true], hard: true, back: null, el: (<>
<Drift><Center y={540}><CountCard n={7} name="Jack in the Box" at={0.05} sub="UP TO 200 CLOSING" /></Center></Drift>
</>) },
  { from: 106.72, to: 110.0, tag: [7, "Jack in the Box", false], back: (<><Stock6 n={110} dur={3.28} dim={0} graphics={true} />
<Stock6 n={113} from={1.14} dur={3.28} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.14} from="fade"><Plate6 at={1.14}><Label6 at={1.14} size={40} color={C6.accent}>2 A.M. · TWO TACOS IN A PAPER SLEEVE</Label6></Plate6></In></Center><Source6 at={0.3}>Stock · Jack in the Box tacos: Wikimedia Commons, CC BY-SA 2.0</Source6>
</>) },
  { from: 110.0, to: 110.98, tag: [7, "Jack in the Box", false], back: (<><Stock6 n={84} dur={0.98} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 110.98, to: 117.22, tag: [7, "Jack in the Box", false], back: null, el: (<>
<Evidence src="evidence/t17/yf-jack.png" size={[2880, 1800]} dur={6.24} frame="screen" focus={{ x: 380, y: 1100, w: 1700, h: 260 }} zoom={0.85} source="THESTREET VIA YAHOO FINANCE · 2025" url="finance.yahoo.com" />
</>) },
  { from: 117.22, to: 120.48, tag: [7, "Jack in the Box", false], back: (<><Stock6 n={112} dur={3.26} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.32} from="fade"><Plate6 at={1.32}><Label6 at={1.32} size={44} color={C6.accent}>MOST OPEN 30+ YEARS</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons · CC BY-SA 4.0</Source6>
</>) },
  { from: 120.48, to: 123.22, tag: [7, "Jack in the Box", false], back: (<><Stock6 n={111} dur={2.74} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>THE PART THAT TELLS YOU EVERYTHING</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons · CC BY-SA 4.0</Source6>
</>) },
  { from: 123.22, to: 131.1, tag: [7, "Jack in the Box", false], back: null, el: (<>
<Drift><Center y={500}><UpDown at={0.05} a={{ label: "PRICES", value: "+2.4%" }} b={{ label: "SALES", value: "−7.4%", at: 4.36 }} note="SAME QUARTER" /></Center><Source6 at={0.4}>Yahoo Finance · company results</Source6></Drift>
</>) },
  { from: 131.1, to: 134.08, tag: [7, "Jack in the Box", false], back: (<><Stock6 n={43} dur={2.98} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={1.54} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>THEY CHARGED MORE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.54} from="fade"><Plate6 at={1.54}><Label6 at={1.54} size={42} color={C6.accent}>PEOPLE BOUGHT LESS</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 134.08, to: 137.06, tag: [7, "Jack in the Box", false], back: (<><Stock6 n={51} dur={2.98} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={2.08} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>NOT A PRICING STRATEGY</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.08} from="fade"><Plate6 at={2.08}><Label6 at={2.08} size={56} color={C6.loss}>A BREAKUP</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 137.06, to: 144.06, tag: [7, "Jack in the Box", false], back: null, el: (<>
<Drift><Center y={500}><PaperQuote at={0.05} text="Jack in the Box has gotten away from some of the core characteristics…" who="LANCE TUCKER, JACK IN THE BOX CEO" src="CBS NEWS · APRIL 2025" /></Center></Drift>
</>) },
  { from: 144.06, to: 148.82, tag: [7, "Jack in the Box", false], back: (<><Stock6 n={115} dur={4.76} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.1} from="fade"><Plate6 at={1.1}><Label6 at={1.1} size={42} color={C6.accent}>DEL TACO · SOLD</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons · CC BY 4.0</Source6>
</>) },
  { from: 148.82, to: 151.68, tag: [7, "Jack in the Box", false], back: null, el: (<>
<Drift><Center y={500}><MoneyStacks at={0.05} a={{ label: "SOLD FOR", value: "$115M", h: 0.2 }} b={{ label: "PAID · 2022", value: "$575M+", h: 1.0, at: 0.2 }} H={460} /></Center><Source6 at={0.4}>Yahoo Finance</Source6></Drift>
</>) },
  { from: 151.68, to: 156.1, tag: [7, "Jack in the Box", false], back: (<><Stock6 n={54} dur={4.42} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.04} from="fade"><Plate6 at={2.04}><Label6 at={2.04} size={42} color={C6.accent}>…TRUST ITS PRICE ON A BURGER?</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 156.1, to: 162.9, tag: [7, "Jack in the Box", false], back: (<><Stock6 n={111} dur={6.8} dim={0} graphics={true} />
<Stock6 n={85} from={3.12} dur={6.8} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.12} from="fade"><Plate6 at={3.12}><Label6 at={3.12} size={38} color={C6.accent}>#6 FOUND A STRANGER WAY TO LOSE MONEY</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 162.9, to: 164.56, tag: [7, "Jack in the Box", false], back: (<><Stock6 n={86} dur={1.66} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={46} color={C6.accent}>IT GAVE THE FOOD AWAY</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 164.56, to: 168.2, tag: [6, "Red Lobster", true], hard: true, back: null, el: (<>
<Drift><Center y={540}><CountCard n={6} name="Red Lobster" at={0.05} sub="OLDEST ONE CLOSED · MAY 2026" /></Center></Drift>
</>) },
  { from: 168.2, to: 171.82, tag: [6, "Red Lobster", false], back: (<><Stock6 n={116} dur={3.62} dim={0} graphics={true} />
<Stock6 n={118} from={1.56} dur={3.62} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.56} from="fade"><Plate6 at={1.56}><Label6 at={1.56} size={42} color={C6.accent}>THE LOBSTER TANK BY THE DOOR</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons · CC BY 4.0</Source6>
</>) },
  { from: 171.82, to: 174.18, tag: [6, "Red Lobster", false], back: (<><Stock6 n={31} dur={2.36} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.6} from="fade"><Plate6 at={1.6}><Label6 at={1.6} size={42} color={C6.accent}>WHEN SOMEBODY GOT PROMOTED</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 174.18, to: 181.48, tag: [6, "Red Lobster", false], back: null, el: (<>
<Drift><Center y={500}><TagPair at={0.05} a={{ price: "~$15", year: "2000", sub: "AVERAGE CHECK" }} b={{ price: "~$25", year: "2019", sub: "AVERAGE CHECK", at: 4.66 }} /></Center><Source6 at={0.4}>Fortune · Oct 2026</Source6></Drift>
</>) },
  { from: 181.48, to: 184.92, tag: [6, "Red Lobster", false], back: (<><Stock6 n={120} dur={3.44} dim={0.55} graphics={true} /></>), el: (<>
<Center y={440}><BigNum at={0.1} size={240} color={C6.accent} label="AS MANY GUESTS BY 2019">½</BigNum></Center><Source6 at={0.4}>Fortune · Oct 2026 · photo: Wikimedia Commons, CC BY 4.0</Source6>
</>) },
  { from: 184.92, to: 189.0, tag: [6, "Red Lobster", false], back: null, el: (<>
<Evidence src="evidence/t14/f26-top.png" size={[2880, 1800]} dur={4.08} frame="screen" marks={[{ x: 356, y: 689, w: 981, h: 192, at: 2.22 }]} zoom={0.85} source="FORTUNE · OCT 2026" url="fortune.com" />
</>) },
  { from: 189.0, to: 191.26, tag: [6, "Red Lobster", false], back: (<><Stock6 n={29} dur={2.26} dim={0.55} graphics={true} /></>), el: (<>
<Center y={440}><BigNum at={0.1} size={260} color={C6.accent} label="ALL YOU CAN EAT">$20</BigNum></Center><Source6 at={0.4}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 191.26, to: 192.86, tag: [6, "Red Lobster", false], back: (<><Stock6 n={28} dur={1.6} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>AMERICA SHOWED UP HUNGRY</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 192.86, to: 197.72, tag: [6, "Red Lobster", false], back: null, el: (<>
<Drift><Center y={440}><BigNum at={1.34} size={240} color={C6.loss} label="LOST ON IT · ONE QUARTER, 2023">−$11M</BigNum></Center><Source6 at={0.4}>Fortune · company results</Source6></Drift>
</>) },
  { from: 197.72, to: 199.12, tag: [6, "Red Lobster", false], back: (<><Stock6 n={119} dur={1.4} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>HERE'S THE TWIST</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons · CC BY 4.0</Source6>
</>) },
  { from: 199.12, to: 202.98, tag: [6, "Red Lobster", false], back: null, el: (<>
<Drift><Center y={480}><Words text="The owner was also the shrimp supplier." at={0.1} size={100} maxW={1500} hl={["owner", "supplier."]} /></Center><Source6 at={0.4}>Fortune · NBC News</Source6></Drift>
</>) },
  { from: 202.98, to: 206.46, tag: [6, "Red Lobster", false], back: (<><Stock6 n={15} dur={3.48} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.44} from="fade"><Plate6 at={1.44}><Label6 at={1.44} size={40} color={C6.accent}>SELLER AND BUYER: THE SAME COMPANY</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 206.46, to: 210.7, tag: [6, "Red Lobster", false], back: null, el: (<>
<Evidence src="evidence/t14/sd-sign.png" size={[2880, 1800]} dur={4.24} frame="screen" marks={[{ x: 746, y: 598, w: 362, h: 46, at: 3.1 }]} zoom={0.85} source="YAHOO · MAY 2024" url="yahoo.com" />
</>) },
  { from: 210.7, to: 212.32, tag: [6, "Red Lobster", false], back: (<><Stock6 n={90} dur={1.62} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={46} color={C6.accent}>CHAPTER 11 · MAY 2024</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 212.32, to: 218.74, tag: [6, "Red Lobster", false], back: (<><Stock6 n={121} dur={6.42} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.04} from="fade"><Plate6 at={3.04}><Label6 at={3.04} size={42} color={C6.accent}>TALLAHASSEE · OPEN SINCE 1970</Label6></Plate6></In></Center><Source6 at={0.3}>Red Lobster, Monroe St, Tallahassee · Wikimedia Commons, CC BY-SA 4.0</Source6>
</>) },
  { from: 218.74, to: 221.3, tag: [6, "Red Lobster", false], back: null, el: (<>
<Drift><Center x={1320} y={470}><ClosedSign at={0.05} w={500} sub="FOR GOOD · MAY 2026" /></Center><Center x={560} y={500}><BigNum at={1.34} size={220} color={C6.accent} label="YEARS">56</BigNum></Center></Drift>
</>) },
  { from: 221.3, to: 225.24, tag: [6, "Red Lobster", false], back: (<><Stock6 n={3} dur={3.94} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.08} from="fade"><Plate6 at={2.08}><Label6 at={2.08} size={42} color={C6.accent}>ONE RESTAURANT AT A TIME</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 225.24, to: 227.1, tag: [6, "Red Lobster", false], back: null, el: (<>
<Drift><Center y={480}><Words text="Number five didn't." at={0.1} size={130} maxW={1500} hl={["didn't."]} /></Center></Drift>
</>) },
  { from: 227.1, to: 227.76, tag: [5, "???", true], hard: true, back: null, el: (<>
<Drift><Center y={540}><CountCard n={5} name="" at={0.05} hideName /></Center></Drift>
</>) },
  { from: 227.76, to: 231.94, tag: [5, "???", false], back: (<><Stock6 n={74} dur={4.18} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={2.28} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>DECEMBER 2025</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.28} from="fade"><Plate6 at={2.28}><Label6 at={2.28} size={42} color={C6.accent}>DAYS BEFORE CHRISTMAS</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 231.94, to: 236.42, tag: [5, "???", false], back: null, el: (<>
<Drift><Center y={470}><DotGrid at={0.05} n={77} goneAt={3.22} aLabel="77 RESTAURANTS · 8 STATES" bLabel="ALL AT ONCE" /></Center><Source6 at={0.4}>Entrepreneur · Dec 2025</Source6></Drift>
</>) },
  { from: 236.42, to: 239.82, tag: [5, "???", false], back: (<><Stock6 n={99} dur={3.4} dim={0.55} graphics={true} /></>), el: (<>
<Center y={440}><BigNum at={0.1} size={220} color={C6.accent} label="PEOPLE LOST THEIR JOBS">~1,600</BigNum></Center><Source6 at={0.4}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 239.82, to: 242.88, tag: [5, "???", false], back: (<><Stock6 n={27} dur={3.06} dim={0} graphics={true} />
<Stock6 n={123} from={2.12} dur={3.06} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.12} from="fade"><Plate6 at={2.12}><Label6 at={2.12} size={48} color={C6.accent}>#5 · HARDEE'S</Label6></Plate6></In></Center><Source6 at={2.12}>Hardee's, Salem VA · Wikimedia Commons, CC BY-SA 4.0</Source6>
</>) },
  { from: 242.88, to: 246.06, tag: [5, "Hardee's", true], back: (<><Stock6 n={101} dur={3.18} dim={0} graphics={true} />
<Stock6 n={127} from={2.22} dur={3.18} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.accent}>SOME TOWNS LOST THEIR ONLY HARDEE'S</Label6></Plate6></In></Center><Source6 at={2.22}>Former Hardee's, Valdosta · Wikimedia Commons, CC BY 4.0</Source6>
</>) },
  { from: 246.06, to: 249.64, tag: [5, "Hardee's", false], back: null, el: (<>
<Evidence src="evidence/t17/ent-hardees.png" size={[2880, 1800]} dur={3.58} frame="screen" zoom={0.7} source="ENTREPRENEUR · APRIL 2026" url="entrepreneur.com" />
</>) },
  { from: 249.64, to: 252.64, tag: [5, "Hardee's", false], back: (<><Stock6 n={17} dur={3.0} dim={0.6} graphics={true} /></>), el: (<>
<Center y={440}><BigNum at={0.1} size={220} color={C6.accent} label="UNPAID TO HARDEE'S · PER ITS LAWSUIT">$6.5M</BigNum></Center><Source6 at={0.4}>Entrepreneur · Restaurant Business</Source6>
</>) },
  { from: 252.64, to: 259.82, tag: [5, "Hardee's", false], back: null, el: (<>
<Drift><Center y={500}><PaperQuote at={0.05} text="Wherever ARC's profits are going, they are not being applied…" who="HARDEE'S, IN ITS LAWSUIT" src="RESTAURANT BUSINESS · 2026" /></Center></Drift>
</>) },
  { from: 259.82, to: 263.4, tag: [5, "Hardee's", false], back: null, el: (<>
<Evidence src="evidence/t17/rb-hardees.png" size={[2880, 1800]} dur={3.58} frame="screen" focus={{ x: 150, y: 300, w: 2200, h: 420 }} zoom={0.85} source="RESTAURANT BUSINESS · APRIL 2026" url="restaurantbusinessonline.com" /><Center x={960} y={930}><In at={0.6} from="fade"><Plate6 at={0.6}><Label6 at={0.6} size={34} color={C6.accent}>ARC: IT BOUGHT A BUSINESS ALREADY LOSING MONEY</Label6></Plate6></In></Center>
</>) },
  { from: 263.4, to: 270.24, tag: [5, "Hardee's", false], back: (<><Stock6 n={16} dur={6.84} dim={0} graphics={true} />
<Stock6 n={32} from={4.18} dur={6.84} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.56} out={4.18} from="fade"><Plate6 at={2.56}><Label6 at={2.56} size={42} color={C6.accent}>MAKING MONEY FOR SOMEBODY</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.18} from="fade"><Plate6 at={4.18}><Label6 at={4.18} size={38} color={C6.accent}>JUST NOT THE PEOPLE FRYING THE BISCUITS</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 270.24, to: 271.82, back: null, el: (<>
<Drift><Center y={540}><CountBoard at={0.05} open={4} stampAt={0.5} title="THAT'S FOUR DOWN" /></Center></Drift>
</>) },
  { from: 271.82, to: 277.7, back: (<><Stock6 n={25} dur={5.88} dim={0} graphics={true} /></>), el: (<>
<Subscribe6 at={5.18} /><Center x={960} y={900}><In at={3.06} from="fade"><Plate6 at={3.06}><Label6 at={3.06} size={40} color={C6.accent}>TIRED OF PAYING MORE FOR LESS?</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 277.7, to: 282.1, back: null, el: (<>
<Drift><Center y={540}><CountBoard at={0.05} open={4} hl={4} hlAt={0.82} title="THE LAST FOUR" /></Center></Drift>
</>) },
  { from: 282.1, to: 284.18, tag: [4, "Pizza Hut", true], hard: true, back: null, el: (<>
<Drift><Center y={540}><CountCard n={4} name="Pizza Hut" at={0.05} sub="375 CLOSED IN 2025" /></Center></Drift>
</>) },
  { from: 284.18, to: 287.06, tag: [4, "Pizza Hut", false], back: (<><Stock6 n={61} dur={2.88} dim={0} graphics={true} />
<Stock6 n={63} from={1.76} dur={2.88} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>Photos: Wikimedia Commons · CC BY-SA</Source6>
</>) },
  { from: 287.06, to: 289.5, tag: [4, "Pizza Hut", false], back: (<><Stock6 n={22} dur={2.44} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>BOOK IT! · ON THE FRIDGE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 289.5, to: 297.82, tag: [4, "Pizza Hut", false], back: null, el: (<>
<Drift><Center x={960} y={540}><GuestCheck year="1997" table="12" at={0.05} w={720} lines={[{ label: "Large pepperoni", value: "$13.49", at: 0.3 }, { label: "A table", at: 5.36 }, { label: "A waitress", at: 6.16 }, { label: "Refills", at: 7.12 }]} /></Center><Source6 at={0.4}>The Hustle</Source6></Drift>
</>) },
  { from: 297.82, to: 305.24, tag: [4, "Pizza Hut", false], back: null, el: (<>
<Drift><Center x={960} y={540}><GuestCheck year="2025" table="12" at={0.05} w={720} lines={[{ label: "Large pepperoni", value: "$15.98", at: 0.2 }, { label: "A box", at: 3.02 }, { label: "Delivery fee", value: "~$5", at: 4.52 }, { label: "+ Tip", at: 6.6 }]} /></Center><Source6 at={0.4}>The Hustle</Source6></Drift>
</>) },
  { from: 305.24, to: 309.26, tag: [4, "Pizza Hut", false], back: (<><Stock6 n={9} dur={4.02} dim={0} graphics={true} />
<Stock6 n={5} from={1.74} dur={4.02} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={1.74} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>THE PRICE WENT UP A LITTLE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.74} from="fade"><Plate6 at={1.74}><Label6 at={1.74} size={42} color={C6.accent}>EVERYTHING AROUND IT WENT AWAY</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 309.26, to: 312.46, tag: [4, "Pizza Hut", false], back: (<><Stock6 n={11} dur={3.2} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.92} from="fade"><Plate6 at={0.92}><Label6 at={0.92} size={40} color={C6.accent}>THEN THEY CHARGED YOU TO DELIVER IT</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 312.46, to: 317.34, tag: [4, "Pizza Hut", false], back: null, el: (<>
<Evidence src="evidence/t12/qsr-250.png" size={[2880, 1800]} dur={4.88} frame="screen" marks={[{ x: 554, y: 659, w: 442, h: 44, at: 1.44 }]} zoom={0.85} source="QSR MAGAZINE" url="qsrmagazine.com" />
</>) },
  { from: 317.34, to: 321.86, tag: [4, "Pizza Hut", false], back: (<><Stock6 n={59} dur={4.52} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>~250 MORE · FIRST HALF OF 2026</Label6></Plate6></In></Center><Source6 at={0.3}>Closed Pizza Hut, Elkhart · Wikimedia Commons</Source6>
</>) },
  { from: 321.86, to: 326.02, tag: [4, "Pizza Hut", false], back: null, el: (<>
<Evidence src="evidence/t12/foxb-sale.png" size={[2880, 1800]} dur={4.16} frame="screen" marks={[{ x: 1060, y: 666, w: 446, h: 48, at: 3.06 }]} zoom={0.85} source="FOX BUSINESS · 2026" url="foxbusiness.com" />
</>) },
  { from: 326.02, to: 332.19, tag: [4, "Pizza Hut", false], back: null, el: (<>
<Drift><Center y={500}><MoneyStacks at={0.05} a={{ label: "PEPSI PAID · 1977", value: "≈$1.6B", h: 1.0, sub: "IN TODAY'S MONEY" }} b={{ label: "SOLD · 2026", value: "~$1.5B", h: 0.94, sub: "OUTSIDE CHINA", at: 3.02 }} H={440} /></Center><Source6 at={0.4}>Fox Business · BLS CPI, our calculation</Source6></Drift>
</>) },
  { from: 332.19, to: 336.88, tag: [4, "Pizza Hut", false], back: (<><Stock6 n={62} dur={4.69} dim={0} graphics={true} sepia />
<Stock6 n={60} from={2.77} dur={4.69} dim={0} graphics={true} sepia />
<ArchiveFx /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={2.77} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>FIFTY YEARS OF RED ROOFS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.77} from="fade"><Plate6 at={2.77}><Label6 at={2.77} size={42} color={C6.accent}>RIGHT BACK WHERE THEY STARTED</Label6></Plate6></In></Center><Source6 at={0.3}>Photos: Wikimedia Commons</Source6>
</>) },
  { from: 336.88, to: 339.8, tag: [4, "Pizza Hut", false], back: (<><Stock6 n={33} dur={2.92} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={38} color={C6.accent}>REMEMBER THE TWO WORDS ON A PHONE CALL?</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 339.8, to: 340.98, tag: [3, "???", true], hard: true, back: null, el: (<>
<Drift><Center y={540}><CountCard n={3} name="" at={0.05} hideName /></Center></Drift>
</>) },
  { from: 340.98, to: 346.16, tag: [3, "???", false], back: (<><Stock6 n={58} dur={5.18} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>FEB 2024 · A CALL WITH INVESTORS</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 346.16, to: 348.16, tag: [3, "???", false], back: (<><Stock6 n={83} dur={2.0} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>NEW DIGITAL MENU BOARDS</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 348.16, to: 353.88, tag: [3, "???", false], back: null, el: (<>
<Drift><Center y={480}><Words text="Test “dynamic pricing” in 2025." at={0.1} size={104} maxW={1500} hl={["\u201cdynamic", "pricing\u201d"]} /></Center></Drift>
</>) },
  { from: 353.88, to: 357.26, tag: [3, "Wendy's", true], back: (<><Stock6 n={128} dur={3.38} dim={0} graphics={true} />
<Stock6 n={95} from={2.56} dur={3.38} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={2.56} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={48} color={C6.accent}>#3 · WENDY'S</Label6></Plate6></In></Center><Source6 at={0.3}>Wendy's flagship, Dublin OH · Wikimedia Commons, CC BY-SA 4.0 · stock</Source6>
</>) },
  { from: 357.26, to: 361.08, tag: [3, "Wendy's", false], back: (<><Stock6 n={94} dur={3.82} dim={0} graphics={true} />
<Stock6 n={131} from={1.9} dur={3.82} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={930}><In at={1.9} from="fade"><Plate6 at={1.9}><Label6 at={1.9} size={36} color={C6.accent}>DAVE THOMAS · WENDY'S FOUNDER</Label6></Plate6></In></Center><Source6 at={1.9}>Dave Thomas, 1998 · Wikimedia Commons, CC BY-SA 2.0</Source6>
</>) },
  { from: 361.08, to: 366.3, tag: [3, "Wendy's", false], back: null, el: (<>
<Evidence src="evidence/t16/fox5-wendys.png" size={[2880, 1800]} dur={5.22} frame="screen" marks={[{ x: 482, y: 592, w: 775, h: 164, at: 2.82 }]} zoom={0.85} source="FOX 5 ATLANTA · FEB 2024" url="fox5atlanta.com" />
</>) },
  { from: 366.3, to: 368.36, tag: [3, "Wendy's", false], back: null, el: (<>
<Drift><Center y={500}><PaperQuote at={0.05} text="Wendy's will not implement surge pricing." who="WENDY'S STATEMENT" src="FEBRUARY 28, 2024" /></Center><Source6 at={0.4}>Axios · Fox 5 Atlanta</Source6></Drift>
</>) },
  { from: 368.36, to: 374.12, tag: [3, "Wendy's", false], back: null, el: (<>
<Evidence src="evidence/t16/nbc-bk.png" size={[2880, 1800]} dur={5.76} frame="screen" marks={[{ x: 318, y: 654, w: 202, h: 40, at: 3.4 }]} zoom={0.85} source="NBC NEW YORK · FEB 2024" url="nbcnewyork.com" />
</>) },
  { from: 374.12, to: 379.08, tag: [3, "Wendy's", false], back: (<><Stock6 n={53} dur={4.96} dim={0} graphics={true} />
<Stock6 n={102} from={2.2} dur={4.96} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={2.2} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>NO PRICE HAD CHANGED YET</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.2} from="fade"><Plate6 at={2.2}><Label6 at={2.2} size={42} color={C6.accent}>PEOPLE REMEMBERED WHO SAID IT</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 379.08, to: 385.96, tag: [3, "Wendy's", false], back: null, el: (<>
<Drift><Center y={440}><BigNum at={0.1} size={230} color={C6.loss} label="U.S. SALES · Q4 2025">−11.3%</BigNum></Center></Drift>
</>) },
  { from: 385.96, to: 389.08, tag: [3, "Wendy's", false], back: (<><Stock6 n={129} dur={3.12} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>~300 CLOSING THIS YEAR</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons · CC BY 4.0</Source6>
</>) },
  { from: 389.08, to: 393.02, tag: [3, "Wendy's", false], back: null, el: (<>
<Evidence src="evidence/t17/tenn-wendys.png" size={[2880, 1800]} dur={3.94} frame="screen" focus={{ x: 380, y: 330, w: 1450, h: 620 }} zoom={0.85} source="10NEWS · FEB 2026" url="10news.com" /><Center x={960} y={930}><In at={2.04} from="fade"><Plate6 at={2.04}><Label6 at={2.04} size={40} color={C6.accent}>RUN BY AN INTERIM CEO</Label6></Plate6></In></Center>
</>) },
  { from: 393.02, to: 396.42, back: null, el: (<>
<Drift><Center y={540}><CountBoard at={0.05} open={6} stampAt={0.4} title="TWO LEFT" /></Center></Drift>
</>) },
  { from: 396.42, to: 398.76, back: (<><Stock6 n={75} dur={2.34} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={40} color={C6.accent}>ONE OF THEM IS CLOSING BY CHRISTMAS EVE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 398.76, to: 400.78, tag: [2, "KFC", true], hard: true, back: null, el: (<>
<Drift><Center y={540}><CountCard n={2} name="KFC" at={0.05} sub="10 CLOSING BY DEC 24" /></Center></Drift>
</>) },
  { from: 400.78, to: 404.3, tag: [2, "KFC", false], back: (<><Stock6 n={133} dur={3.52} dim={0} graphics={true} />
<Stock6 n={72} from={2.12} dur={3.52} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>KFC bucket sign · Carol M. Highsmith, public domain · stock</Source6>
</>) },
  { from: 404.3, to: 408.74, tag: [2, "KFC", false], back: (<><Stock6 n={19} dur={4.44} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.2} from="fade"><Plate6 at={3.2}><Label6 at={3.2} size={40} color={C6.accent}>THE TEN FROM THE START? THIS IS THEM.</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 408.74, to: 415.1, tag: [2, "KFC", false], back: null, el: (<>
<Evidence src="evidence/t17/lx-kfc.png" size={[2880, 1800]} dur={6.36} frame="screen" zoom={0.7} source="L'EXPRESS FRANCHISE · NOV 2026" url="lexpress-franchise.com" />
</>) },
  { from: 415.1, to: 419.72, tag: [2, "KFC", false], back: null, el: (<>
<Drift><Center y={500}><StateChips at={0.05} states={["FL", "IL", "MS", "TN", "VA"]} darkAt={2.6} title="10 KFC CLOSING BY DECEMBER 24" /></Center><Source6 at={0.4}>L'Express Franchise · Nov 2026</Source6></Drift>
</>) },
  { from: 419.72, to: 422.12, tag: [2, "KFC", false], back: (<><Stock6 n={38} dur={2.4} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>SALES DOWN 3 YEARS IN A ROW</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 422.12, to: 426.48, tag: [2, "KFC", false], back: null, el: (<>
<Drift><Center y={480}><TwoBars at={0.05} a={{ label: "PROFIT PER $1 · BEFORE", value: "~12¢", v: 11.8 }} b={{ label: "NOW", value: "4¢", v: 4, color: C6.loss, at: 3.22 }} h={460} /></Center><Source6 at={0.4}>Court filings via L'Express Franchise</Source6></Drift>
</>) },
  { from: 426.48, to: 431.26, tag: [2, "KFC", false], back: (<><Stock6 n={135} dur={4.78} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.56} from="fade"><Plate6 at={1.56}><Label6 at={1.56} size={40} color={C6.accent}>STOPPED PAYING KFC AND TACO BELL</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons · CC BY-SA 4.0</Source6>
</>) },
  { from: 431.26, to: 433.7, tag: [2, "KFC", false], back: (<><Stock6 n={37} dur={2.44} dim={0.6} graphics={true} /></>), el: (<>
<Center y={440}><BigNum at={0.1} size={230} color={C6.accent} label="OWED TO KFC AND TACO BELL">$15M+</BigNum></Center><Source6 at={0.4}>L'Express Franchise</Source6>
</>) },
  { from: 433.7, to: 438.2, tag: [2, "KFC", false], back: null, el: (<>
<Drift><Center y={520}><LotCard at={0.05} lot="LOT · JAN 19, 2027" place="TASTY CHICK'N · KFC FRANCHISEE" items={[{ text: "84 RESTAURANTS", at: 0.3 }, { text: "SOUTH & MIDWEST", at: 0.6 }]} stampAt={2.86} stamp="TO AUCTION" head="BANKRUPTCY AUCTION" sc={1.1} /></Center><Source6 at={0.4}>L'Express Franchise · court filings</Source6></Drift>
</>) },
  { from: 438.2, to: 442.1, tag: [2, "KFC", false], back: (<><Stock6 n={71} dur={3.9} dim={0} graphics={true} />
<Stock6 n={39} from={2.9} dur={3.9} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={2.9} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>SOLD OFF IN JANUARY</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.9} from="fade"><Plate6 at={2.9}><Label6 at={2.9} size={50} color={C6.accent}>LIKE LEFTOVERS</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 442.1, to: 444.92, tag: [1, "Denny's", true], hard: true, back: null, el: (<>
<Drift><Center y={540}><CountCard n={1} name="Denny's" at={0.05} sub="SOLD · JANUARY 2026" /></Center></Drift>
</>) },
  { from: 444.92, to: 446.36, tag: [1, "Denny's", false], back: (<><Stock6 n={138} dur={1.44} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>AMERICA'S DINER</Label6></Plate6></In></Center><Source6 at={0.3}>Denny's, Dallas · Wikimedia Commons, public domain</Source6>
</>) },
  { from: 446.36, to: 450.32, tag: [1, "Denny's", false], back: (<><Stock6 n={48} dur={3.96} dim={0} graphics={true} />
<Stock6 n={79} from={1.12} dur={3.96} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={1.12} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>OPEN ALL NIGHT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.12} from="fade"><Plate6 at={1.12}><Label6 at={1.12} size={42} color={C6.accent}>THE GRAND SLAM · SINCE 1977</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 450.32, to: 454.84, tag: [1, "Denny's", false], back: (<><Stock6 n={49} dur={4.52} dim={0} graphics={true} />
<Stock6 n={81} from={2.5} dur={4.52} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.5} from="fade"><Plate6 at={3.5}><Label6 at={3.5} size={34} color={C6.accent}>AFTER THE LATE SHIFT · AFTER THE GAME · AFTER CHURCH</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 454.84, to: 461.9, tag: [1, "Denny's", false], back: null, el: (<>
<Evidence src="evidence/t17/ktvu-dennys.png" size={[2880, 1800]} dur={7.06} frame="screen" focus={{ x: 380, y: 380, w: 2100, h: 560 }} zoom={0.85} source="KTVU FOX 2 · AUG 2024" url="ktvu.com" />
</>) },
  { from: 461.9, to: 468.12, tag: [1, "Denny's", false], back: null, el: (<>
<Drift><Center x={720} y={540}><GuestCheck year="2024" table="12" at={0.05} w={780} total={{ label: "TOTAL", value: "$78", at: 2.3 }} lines={[{ label: "Breakfast for 3", at: 0.1 }, { label: "Coffee \u00d7 2", at: 1.3 }, { label: "Tip", at: 2.3 }]} /></Center><Center x={1480} y={520}><Label6 at={2.3} size={52} color={C6.accent}>AT DENNY'S</Label6></Center><Source6 at={0.4}>Reddit post via KTVU · recreated</Source6></Drift>
</>) },
  { from: 468.12, to: 474.06, tag: [1, "Denny's", false], back: null, el: (<>
<Evidence src="evidence/t17/nrn-dennys.png" size={[2880, 1800]} dur={5.94} frame="screen" focus={{ x: 300, y: 500, w: 2100, h: 500 }} zoom={0.85} source="NATION'S RESTAURANT NEWS · SEPT 2026" url="nrn.com" /><Center x={960} y={930}><In at={3.86} from="fade"><Plate6 at={3.86}><Label6 at={3.86} size={44} color={C6.accent}>~150 CLOSED IN 2024–2025</Label6></Plate6></In></Center>
</>) },
  { from: 474.06, to: 481.02, tag: [1, "Denny's", false], back: (<><Stock6 n={35} dur={6.96} dim={0} graphics={true} />
<Stock6 n={37} from={3.68} dur={6.96} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.38} out={3.68} from="fade"><Plate6 at={2.38}><Label6 at={2.38} size={42} color={C6.accent}>SOLD TO PRIVATE INVESTORS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.68} from="fade"><Plate6 at={3.68}><Label6 at={3.68} size={46} color={C6.accent}>$620 MILLION · DEBT INCLUDED</Label6></Plate6></In></Center><Source6 at={0.3}>Fast Company · illustrative</Source6>
</>) },
  { from: 481.02, to: 486.86, tag: [1, "Denny's", false], back: null, el: (<>
<Drift><Center y={500}><StateChips at={0.1} states={["TX", "FL"]} darkAt={4.2} title="ONE FRANCHISEE · ~30 DENNY'S" sub="CHAPTER 11 · NOVEMBER 2026" subAt={4.2} /></Center><Source6 at={0.4}>Fast Company · Nov 2026</Source6></Drift>
</>) },
  { from: 486.86, to: 491.2, tag: [1, "Denny's", false], back: null, el: (<>
<Drift><Center y={500}><PaperQuote at={0.05} text="Poor and getting worse." who="THE LENDER, IN ITS LAWSUIT" src="FAST COMPANY · NOV 2026" /></Center></Drift>
</>) },
  { from: 491.2, to: 494.38, tag: [1, "Denny's", false], back: (<><Stock6 n={140} dur={3.18} dim={0.4} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={46} color={C6.accent}>AT LEAST 8 ALREADY DARK</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons · CC0</Source6>
</>) },
  { from: 494.38, to: 498.18, tag: [1, "Denny's", false], back: null, el: (<>
<Drift><Center y={500}><PaperQuote at={0.05} text="There are viable restaurants in this group." who="DENNY'S" src="FAST COMPANY · NOV 2026" /></Center></Drift>
</>) },
  { from: 498.18, to: 500.16, tag: [1, "Denny's", false], back: null, el: (<>
<Drift><Center y={480}><Words text="“Viable.” That's the word now." at={0.1} size={120} maxW={1500} hl={["\u201cViable.\u201d"]} /></Center></Drift>
</>) },
  { from: 500.16, to: 507.34, tag: [1, "Denny's", false], back: (<><Stock6 n={103} dur={7.18} dim={0} graphics={true} />
<Stock6 n={50} from={5.7} dur={7.18} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.48} out={5.7} from="fade"><Plate6 at={2.48}><Label6 at={2.48} size={40} color={C6.accent}>APPLEBEE'S HELD ITS PRICE. PEOPLE LEFT.</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.7} from="fade"><Plate6 at={5.7}><Label6 at={5.7} size={42} color={C6.accent}>DENNY'S RAISED ITS PRICE</Label6></Plate6></In></Center><Source6 at={0.3}>Applebee's · Wikimedia Commons, CC BY-SA 3.0 · stock</Source6>
</>) },
  { from: 507.34, to: 511.82, tag: [1, "Denny's", false], back: (<><Stock6 n={142} dur={4.48} dim={0.4} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.12} from="fade"><Plate6 at={3.12}><Label6 at={3.12} size={42} color={C6.accent}>AND THINGS GOT WORSE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 511.82, to: 517.62, tag: [1, "Denny's", false], back: null, el: (<>
<Drift><Center y={470}><In at={0.05} out={3.78} from="fade"><Words text="Never just the number on the menu." at={0.05} size={96} maxW={1500} hl={["number"]} /></In></Center><Center y={470}><Words text="It's what you get for it." at={3.78} size={110} maxW={1500} hl={["get"]} /></Center></Drift>
</>) },
  { from: 517.62, to: 521.66, back: null, el: (<>
<Drift><Center y={540}><CountBoard at={0.05} open={8} stampAt={0.5} title="EIGHT CHAINS · ONE BET" /></Center></Drift>
</>) },
  { from: 521.66, to: 523.98, back: (<><Stock6 n={2} dur={2.32} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={1.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>YOU NOTICED</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.1} from="fade"><Plate6 at={1.1}><Label6 at={1.1} size={42} color={C6.accent}>AND YOU STOPPED</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 523.98, to: 527.94, back: (<><Stock6 n={45} dur={3.96} dim={0} graphics={true} />
<Stock6 n={97} from={1.46} dur={3.96} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={900}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={36} color={C6.accent}>WHICH ONE DID YOU QUIT? WHAT DID YOU ORDER LAST?</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 527.94, to: 539.94, back: (<><Stock6 n={46} dur={12.0} dim={0} graphics={true} />
<Stock6 n={73} from={2.78} dur={12.0} dim={0} graphics={true} /></>), el: (<>
<Subscribe6 at={2.78} /><Center x={960} y={880}><In at={5.96} from="fade"><Plate6 at={5.96}><Label6 at={5.96} size={38} color={C6.accent}>ON A TV? SELECT “SUBSCRIBE” WITH YOUR REMOTE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
];

// звуковые эффекты — только на смысловые события (секунды ролика)
const SFX: [number, string, number][] = [[1.4, "ep06-pop", 0.25], [8.9, "impact", 0.3], [12.65, "ep06-whoosh", 0.2], [23.18, "ep06-stamp", 0.3], [24.51, "t02-paper", 0.3], [25.3, "impact", 0.3], [34.96, "ep06-pop", 0.25], [46.5, "click", 0.3], [49.07, "ep06-whoosh", 0.25], [49.62, "ep06-stamp", 0.3], [65.72, "ep06-stamp", 0.3], [67.8, "impact", 0.3], [75.97, "t02-paper", 0.3], [82.06, "click", 0.3], [87.16, "ep06-pop", 0.25], [103.97, "ep06-whoosh", 0.25], [104.52, "ep06-stamp", 0.3], [111.03, "t02-paper", 0.3], [123.32, "click", 0.3], [127.58, "impact", 0.3], [136.16, "ep06-stamp", 0.3], [137.11, "t02-paper", 0.3], [149.12, "impact", 0.3], [164.61, "ep06-whoosh", 0.25], [165.16, "ep06-stamp", 0.3], [178.84, "click", 0.3], [181.53, "t02-paper", 0.3], [184.97, "t02-paper", 0.3], [189.1, "ep06-pop", 0.25], [194.2, "impact", 0.3], [201.04, "click", 0.3], [206.51, "t02-paper", 0.3], [210.8, "ep06-stamp", 0.3], [218.84, "ep06-stamp", 0.3], [227.15, "ep06-whoosh", 0.25], [232.04, "ep06-pop", 0.25], [235.16, "impact", 0.35], [241.94, "ep06-pop", 0.25], [246.11, "t02-paper", 0.3], [249.74, "impact", 0.3], [252.69, "t02-paper", 0.3], [259.87, "t02-paper", 0.3], [270.74, "ep06-stamp", 0.3], [277.0, "ep06-pop", 0.25], [282.15, "ep06-whoosh", 0.25], [282.7, "ep06-stamp", 0.3], [289.55, "t02-paper", 0.3], [294.86, "click", 0.25], [297.87, "t02-paper", 0.3], [302.34, "ep06-pop", 0.25], [312.51, "t02-paper", 0.3], [321.91, "t02-paper", 0.3], [329.04, "impact", 0.3], [339.85, "ep06-whoosh", 0.25], [351.64, "ep06-stamp", 0.3], [353.98, "ep06-pop", 0.25], [361.13, "t02-paper", 0.3], [366.6, "ep06-stamp", 0.3], [368.41, "t02-paper", 0.3], [379.13, "t02-paper", 0.3], [389.13, "t02-paper", 0.3], [393.42, "ep06-stamp", 0.3], [398.81, "ep06-whoosh", 0.25], [399.36, "ep06-stamp", 0.3], [408.79, "t02-paper", 0.3], [417.7, "ep06-stamp", 0.3], [425.34, "impact", 0.3], [431.36, "impact", 0.3], [433.75, "t02-paper", 0.3], [436.56, "ep06-stamp", 0.35], [442.15, "ep06-whoosh", 0.25], [442.7, "ep06-stamp", 0.3], [454.89, "t02-paper", 0.3], [461.95, "t02-paper", 0.3], [464.2, "impact", 0.35], [468.17, "t02-paper", 0.3], [477.74, "ep06-stamp", 0.3], [485.22, "ep06-stamp", 0.3], [486.91, "t02-paper", 0.3], [494.43, "t02-paper", 0.3], [498.28, "click", 0.3], [515.6, "click", 0.3], [518.12, "ep06-stamp", 0.3], [530.72, "ep06-pop", 0.25]];

export const T17Restaurants: React.FC = () => {
  const { fps } = useVideoConfig();
  setClips(CLIP_FN); // свой набор стоков при каждом рендере: в общем Root последним грузится чужой ролик
  return (
    <AbsoluteFill translate="no" className="notranslate" style={{ backgroundColor: C6.bgDeep }}>
      <Bg6 />
      <Sequence from={0}><Audio src={staticFile("audio/t17-voiceover.mp3")} startFrom={0} volume={0.9} /></Sequence>
      <Sequence from={0} durationInFrames={3136}><Audio src={staticFile("audio/t04/music-c0-open.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 3106, 3136], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={3100} durationInFrames={3731}><Audio src={staticFile("audio/t07/music-c1-sign.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 3701, 3731], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={6795} durationInFrames={1686}><Audio src={staticFile("audio/t08/night-falls.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 1656, 1686], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={8445} durationInFrames={1767}><Audio src={staticFile("audio/t12/music-c2-redroof.mp3")} volume={(f) => 1 * 0.08 * interpolate(f, [0, 30, 1737, 1767], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={10176} durationInFrames={1805}><Audio src={staticFile("audio/t08/shady-guise.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 1775, 1805], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={11945} durationInFrames={1336}><Audio src={staticFile("audio/t03/music-c4-who.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 1306, 1336], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={13245} durationInFrames={2302}><Audio src={staticFile("audio/t06/music-c5-how.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 2272, 2302], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={15511} durationInFrames={688}><Audio src={staticFile("audio/t12/music-c6-back.mp3")} volume={(f) => 1 * 0.08 * interpolate(f, [0, 30, 658, 688], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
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
