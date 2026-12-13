import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig, interpolate } from "remotion";
import { Bg6, BigNum, Bug6, C6, Center, ChapterTag, In, Label6, Scene6, setClips, Source6, Stock6, Subscribe6, Plate6, Words } from "../brand/hm6";
import { TwoNums } from "../brand/t19";
import { LiveSeq } from "../brand/t18";
import { LiveClip, PaperQuote } from "../brand/t14";
import { Drift } from "../brand/t03";
import { Evidence } from "../brand/evidence";

// ===================================================================
// T20Restaurants — сгенерировано cloud/gen/build.py из плана cloud/gen/t20.py и пословной расшифровки.
// Не править руками: правки — в плане сцен, потом заново build.py.
// ===================================================================
export const T20RESTAURANTS_DURATION_SEC = 1093.02;
const CLIPS: Record<number, string> = {"1": "01-family-cooking", "2": "02-cooking-pan", "3": "03-mother-daughter-kitchen", "4": "04-spaghetti-home", "5": "05-table-setting", "6": "06-family-dinner", "7": "07-s-family-dinner", "8": "08-s-family-table", "9": "09-s-family-eating", "10": "10-s-kitchen-chicken", "11": "11-chicken-plate", "12": "12-grocery-checkout", "13": "13-cart-aisle", "14": "14-s-woman-cart", "15": "15-empty-restaurant", "16": "16-empty-tables", "17": "17-empty-dining-warm", "18": "18-empty-cafe-night", "19": "19-empty-table-high", "20": "20-drive-thru-night", "21": "21-s-drive-thru-night", "22": "22-delivery-bag", "23": "23-s-delivery-unpack", "24": "24-couple-pizza-to-go", "25": "25-diner-night", "26": "26-s-diner-booth", "27": "27-s-coffee-pot", "28": "28-s-pancakes-eat", "29": "29-s-check", "30": "30-s-couple-bill", "31": "31-s-tip-window", "32": "32-s-tablet-pay", "33": "33-s-calc", "34": "34-calc-receipts", "35": "35-dt-night-mcd", "36": "36-s-mcd-night", "37": "37-s-closed-sign", "38": "38-closed-sign-flip", "39": "39-big-menu-board", "40": "40-menu-glass", "41": "41-stacked-plates", "42": "42-waiter-couple", "43": "43-steak-plate", "44": "44-s-chart", "45": "45-waitress-closing", "46": "46-s-elderly-booth", "47": "47-couple-menu", "48": "48-woman-receipt-shock", "49": "49-s-apron-tired", "50": "50-s-couple-kitchen-bills", "51": "51-s-thanksgiving", "52": "52-s-soup"};
const LENS: Record<number, number> = {"1": 12.0, "2": 9.0, "3": 12.0, "4": 12.0, "5": 12.0, "6": 8.67, "7": 8.67, "8": 11.33, "9": 9.2, "10": 12.0, "11": 7.0, "12": 12.0, "13": 12.0, "14": 12.0, "15": 12.0, "16": 9.07, "17": 8.23, "18": 6.27, "19": 12.0, "20": 12.0, "21": 12.0, "22": 12.0, "23": 12.0, "24": 11.2, "25": 5.03, "26": 12.0, "27": 12.0, "28": 10.97, "29": 12.0, "30": 12.0, "31": 9.1, "32": 12.0, "33": 12.0, "34": 12.0, "35": 12.0, "36": 12.0, "37": 11.87, "38": 12.0, "39": 11.63, "40": 12.0, "41": 9.43, "42": 12.0, "43": 12.0, "44": 12.0, "45": 12.0, "46": 12.0, "47": 8.57, "48": 9.0, "49": 9.6, "50": 10.07, "51": 8.8, "52": 12.0};
const CLIP_FN = (n: number) => ({ src: staticFile(`broll/t20/${CLIPS[n]}.mp4`), len: LENS[n] ?? 10 });
setClips(CLIP_FN);

type Beat = { from: number; to: number; tag?: [number, string, boolean]; hard?: boolean; cut?: boolean; back: React.ReactNode; el: React.ReactNode };
const BEATS: Beat[] = [
  { from: 0.0, to: 5.78, hard: true, back: null, el: (<>
<LiveSeq dir="t20live" dur={5.78} src="VIA YOUTUBE · WALLIEB26 · ON THE BORDER, NJ" clips={[{ f: "nj-hall", len: 4.0 }, { f: "nj-bar", len: 4.0, at: 4.26 }]} /><Center x={960} y={150}><In at={0.2} out={4.26} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>“I HATED COOKING. NOW I AM WEARING AN APRON.”</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.26} from="fade"><Plate6 at={4.26}><Label6 at={4.26-0.5} size={56} color={C6.accent}>“WHO AM I?”</Label6></Plate6></In></Center>
</>) },
  { from: 5.78, to: 15.04, back: null, el: (<>
<LiveSeq dir="t20live" dur={9.26} src="VIA YOUTUBE · WALLIEB26 · ON THE BORDER, NJ" clips={[{ f: "nj-hall2", len: 4.0 }, { f: "nj-ext", len: 3.5, at: 3.9 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>ELLEN HORNBERGER · 33 · NEW JERSEY</Label6></Plate6></In></Center><Center x={960} y={850}><In at={3.9} from="fade"><Plate6 at={3.9}><Label6 at={3.9-0.5} size={42} color={C6.accent}>≈ $1,000 A MONTH ON TAKEOUT</Label6></Plate6></In></Center>
</>) },
  { from: 15.04, to: 17.2, back: null, el: (<>
<LiveSeq dir="t20live" dur={2.16} src="VIA YOUTUBE · WALLIEB26 · ON THE BORDER, NJ" clips={[{ f: "nj-notice", len: 4.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={42} color={C6.accent}>AND SHE ISN'T SORRY</Label6></Plate6></In></Center>
</>) },
  { from: 17.2, to: 20.1, back: null, el: (<>
<LiveSeq dir="t20live" dur={2.9} src="WOOD TV8 · JUNE 2026" clips={[{ f: "oc-front", len: 5.0 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>MILLIONS DID THE SAME</Label6></Plate6></In></Center>
</>) },
  { from: 20.1, to: 26.58, back: null, el: (<>
<Evidence src="evidence/t20/vin-21.png" size={[2880, 1800]} dur={6.48} frame="screen" marks={[{ x: 1576, y: 204, w: 192, h: 106, at: 4.3 }]} zoom={0.8} source="BLACK BOX INTELLIGENCE · VIA VINETUR · NOV 2026" url="vinetur.com" />
</>) },
  { from: 26.58, to: 36.12, back: null, el: (<>
<LiveSeq dir="t20live" dur={9.54} src="TODAY · MARCH 2026" clips={[{ f: "m3-sign", len: 4.0 }, { f: "m3-aerial", len: 2.3, at: 4.52 }, { f: "m3-night", len: 1.9, at: 7.2 }]} /><Center x={960} y={150}><In at={0.2} out={4.52} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>THE BIGGEST BURGER CHAIN IN AMERICA</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.52} from="fade"><Plate6 at={4.52}><Label6 at={4.52-0.5} size={40} color={C6.accent}>TESTING: McCHICKEN + SMALL FRIES · $3.50</Label6></Plate6></In></Center><Source6 at={4.52}>Nasdaq / Zacks · 2026</Source6>
</>) },
  { from: 36.12, to: 40.18, back: null, el: (<>
<Evidence src="evidence/t20/nrn-eym.png" size={[2880, 1400]} dur={4.06} frame="screen" marks={[{ x: 816, y: 595, w: 174, h: 48, at: 1.0 }]} zoom={0.8} source="NATION'S RESTAURANT NEWS · NOV 5, 2026" url="nrn.com" />
</>) },
  { from: 40.18, to: 43.22, back: null, el: (<>
<LiveSeq dir="t20live" dur={3.04} src="WTOL11 · FILE" clips={[{ f: "dw-chain", len: 4.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={56} color={C6.accent}>FIRST IN LINE: ?</Label6></Plate6></In></Center>
</>) },
  { from: 43.22, to: 52.18, back: null, el: (<>
<LiveSeq dir="t20live" dur={8.96} src="ABC NEWS · 2024 · FILE · TODAY · MARCH 2026" clips={[{ f: "rc-ext", len: 5.0 }, { f: "rc-notice", len: 4.0, at: 2.26 }, { f: "m3-food", len: 4.0, at: 4.6 }]} /><Center x={960} y={150}><In at={0.1} out={2.26} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={42} color={C6.accent}>WHERE DID EVERYBODY GO?</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.26} out={4.6} from="fade"><Plate6 at={2.26}><Label6 at={2.26-0.5} size={42} color={C6.accent}>WHY DOES NOBODY MISS IT?</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.6} from="fade"><Plate6 at={4.6}><Label6 at={4.6-0.5} size={42} color={C6.accent}>$3.50 TO GET YOU BACK?</Label6></Plate6></In></Center>
</>) },
  { from: 52.18, to: 57.76, back: null, el: (<>
<LiveSeq dir="t20live" dur={5.58} src="WOOD TV8 · JUNE 2026 · TODAY · MARCH 2026" clips={[{ f: "oc-sign", len: 5.0 }, { f: "m3-sign", len: 4.0, at: 2.48 }]} /><Center x={960} y={150}><In at={2.48} from="fade"><Plate6 at={2.48}><Label6 at={2.48-0.5} size={50} color={C6.accent}>THE MOMENT IT BLINKED</Label6></Plate6></In></Center>
</>) },
  { from: 57.76, to: 62.28, tag: [1, "The Empty Room", true], hard: true, back: null, el: (<>
<Evidence src="evidence/t20/fox5-gallup.png" size={[2880, 1800]} dur={4.52} frame="screen" marks={[{ x: 446, y: 1630, w: 116, h: 44, at: 0.05 }]} zoom={0.8} source="FOX 5 ATLANTA · GALLUP · 2026" url="fox5atlanta.com" />
</>) },
  { from: 62.28, to: 69.86, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="bad" a={{ label: "2019 · AT LEAST WEEKLY", value: "MORE THAN HALF" }} b={{ label: "2026", value: "39%", at: 6.08 }} /></Center><Source6 at={0.3}>Gallup · 2026</Source6></Drift>
</>) },
  { from: 69.86, to: 73.8, back: null, el: (<>
<LiveSeq dir="t20live" dur={3.94} src="WFAA · 2024 · FILE" clips={[{ f: "rl-lot", len: 5.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={44} color={C6.accent}>LOWEST GALLUP HAS EVER RECORDED</Label6></Plate6></In></Center>
</>) },
  { from: 73.8, to: 78.82, back: null, el: (<>
<LiveSeq dir="t20live" dur={5.02} src="CBS NEWS · FILE" clips={[{ f: "th-order", len: 2.2 }, { f: "th-window", len: 2.5, at: 2.92 }]} /><Center x={960} y={150}><In at={0.2} out={2.92} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>“A FEW TIMES A YEAR”</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.92} from="fade"><Plate6 at={2.92}><Label6 at={2.92-0.5} size={56} color={C6.accent}>THAT GROUP DOUBLED</Label6></Plate6></In></Center>
</>) },
  { from: 78.82, to: 89.74, back: null, el: (<>
<LiveSeq dir="t20live" dur={10.92} src="CBS NEWS · FILE" clips={[{ f: "th-plates", len: 4.5 }, { f: "th-bar", len: 1.6, at: 5.18 }, { f: "th-kitchen", len: 1.7, at: 7.02 }, { f: "th-cook", len: 2.6, at: 9.46 }]} /><Center x={960} y={150}><In at={3.16} out={5.18} from="fade"><Plate6 at={3.16}><Label6 at={3.16-0.5} size={42} color={C6.accent}>FRIDAY NIGHT · THE STEAKHOUSE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.18} out={7.02} from="fade"><Plate6 at={5.18}><Label6 at={5.18-0.5} size={42} color={C6.accent}>SUNDAY · THE DINER</Label6></Plate6></In></Center><Center x={960} y={150}><In at={9.46} from="fade"><Plate6 at={9.46}><Label6 at={9.46-0.5} size={42} color={C6.accent}>YOU JUST WENT</Label6></Plate6></In></Center>
</>) },
  { from: 89.74, to: 94.72, back: null, el: (<>
<LiveSeq dir="t20live" dur={4.98} src="ATLANTA NEWS FIRST · 2025 · FILE · WOOD TV8 · JUNE 2026" clips={[{ f: "og-bldg", len: 3.0 }, { f: "oc-lot", len: 3.0, at: 2.96 }]} /><Center x={960} y={150}><In at={2.96} from="fade"><Plate6 at={2.96}><Label6 at={2.96-0.5} size={48} color={C6.accent}>AND MORE AND MORE: NO</Label6></Plate6></In></Center>
</>) },
  { from: 94.72, to: 105.28, back: null, el: (<>
<LiveSeq dir="t20live" dur={10.56} src="CBS NEWS · FILE" clips={[{ f: "th-fritai", len: 2.3 }, { f: "th-veg", len: 3.8, at: 2.18 }, { f: "th-line", len: 2.1, at: 5.64 }, { f: "th-pan", len: 2.1, at: 7.16 }, { f: "th-clean", len: 4.8, at: 8.74 }]} /><Center x={960} y={150}><In at={2.18} out={5.64} from="fade"><Plate6 at={2.18}><Label6 at={2.18-0.5} size={42} color={C6.accent}>A HABIT: THE BEST CUSTOMER</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.64} out={7.16} from="fade"><Plate6 at={5.64}><Label6 at={5.64-0.5} size={42} color={C6.accent}>DOESN'T READ THE MENU</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.16} out={8.74} from="fade"><Plate6 at={7.16}><Label6 at={7.16-0.5} size={42} color={C6.accent}>DOESN'T CHECK THE PRICES</Label6></Plate6></In></Center><Center x={960} y={150}><In at={8.74} from="fade"><Plate6 at={8.74}><Label6 at={8.74-0.5} size={42} color={C6.accent}>JUST SHOWS UP</Label6></Plate6></In></Center>
</>) },
  { from: 105.28, to: 112.44, back: (<><Stock6 n={18} dur={7.16} dim={0} graphics={true} />
<Stock6 n={27} from={4.74} dur={7.16} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>T'S BRUNCH BAR · ATLANTA · FOX NEWS</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 112.44, to: 114.84, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.05} text="It's just fewer people coming in." who="TENESHIA MURRAY BUTLER" src="FOX NEWS" w={1300} /></Center></Drift>
</>) },
  { from: 114.84, to: 120.7, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.05} text="You have to make people remember your restaurant." who="TENESHIA MURRAY BUTLER" src="FOX NEWS" w={1300} /></Center></Drift>
</>) },
  { from: 120.7, to: 127.6, back: null, el: (<>
<LiveSeq dir="t20live" dur={6.9} src="WOOD TV8 · JUNE 2026 · WFAA · 2024 · FILE" clips={[{ f: "oc-bldg", len: 5.0 }, { f: "rl-sign", len: 5.0, at: 4.6 }]} /><Center x={960} y={150}><In at={4.6} from="fade"><Plate6 at={4.6}><Label6 at={4.6-0.5} size={42} color={C6.accent}>NOW IT TAKES A PLAN</Label6></Plate6></In></Center>
</>) },
  { from: 127.6, to: 136.04, back: null, el: (<>
<Evidence src="evidence/t20/vin-bb.png" size={[2880, 1800]} dur={8.44} frame="screen" marks={[{ x: 499, y: 329, w: 1249, h: 231, at: 4.02 }]} zoom={0.8} source="BLACK BOX INTELLIGENCE · VIA VINETUR · DEC 2026" url="vinetur.com" />
</>) },
  { from: 136.04, to: 145.3, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="neutral" a={{ label: "VISITS", value: "≈ −2%" }} b={{ label: "SALES", value: "≈ +2%", at: 5.0 }} note="SAME RESTAURANTS · A YEAR EARLIER" noteAt={0.5} /></Center><Source6 at={0.3}>Black Box Intelligence · through early Nov 2026</Source6></Drift>
</>) },
  { from: 145.3, to: 149.34, back: null, el: (<>
<LiveSeq dir="t20live" dur={4.04} src="WFAA · 2024 · FILE · ABC NEWS · 2024 · FILE" clips={[{ f: "rl-bldg2", len: 5.0 }, { f: "rc-ext", len: 5.0, at: 2.96 }]} /><Center x={960} y={150}><In at={1.7} out={2.96} from="fade"><Plate6 at={1.7}><Label6 at={1.7-0.5} size={42} color={C6.accent}>FEWER PEOPLE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.96} from="fade"><Plate6 at={2.96}><Label6 at={2.96-0.5} size={42} color={C6.accent}>MORE MONEY</Label6></Plate6></In></Center>
</>) },
  { from: 149.34, to: 155.48, back: (<><Stock6 n={19} dur={6.14} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.34} from="fade"><Plate6 at={3.34}><Label6 at={3.34-0.5} size={40} color={C6.accent}>PAYING FOR THE EMPTY BOOTH NEXT TO THEM</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 155.48, to: 167.7, back: (<><Stock6 n={24} dur={12.22} dim={0} graphics={true} />
<Stock6 n={20} from={9.14} dur={12.22} dim={0} graphics={true} />
<Stock6 n={23} from={11.0} dur={12.22} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={6.02} from="fade"><Plate6 at={6.02}><Label6 at={6.02-0.5} size={46} color={C6.accent}>FAST FOOD: ≈ 80% OF SALES · TO GO</Label6></Plate6></In></Center><Source6 at={0.3}>Black Box Intelligence via Vinetur · ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 167.7, to: 170.7, back: null, el: (<>
<LiveSeq dir="t20live" dur={3.0} src="TODAY · JULY 2024" clips={[{ f: "md-counter", len: 4.0 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={44} color={C6.accent}>THE DINING ROOM → A WAITING ROOM</Label6></Plate6></In></Center>
</>) },
  { from: 170.7, to: 180.66, back: null, el: (<>
<LiveSeq dir="t20live" dur={9.96} src="CBS NEWS · FILE" clips={[{ f: "th-toast", len: 2.6 }, { f: "th-slice", len: 2.6, at: 1.66 }, { f: "th-plates", len: 4.5, at: 4.4 }, { f: "th-clean", len: 4.8, at: 8.5 }]} /><Center y={440}><BigNum at={4.4} size={220} color={C6.accent} label="ATE OUT LESS · TO SAVE MONEY">53%</BigNum></Center><Center x={960} y={930}><In at={4.4} from="fade"><Plate6 at={4.4}><Label6 at={4.4-0.5} size={30} color={C6.accent}>KANTAR · 2026</Label6></Plate6></In></Center>
</>) },
  { from: 180.66, to: 183.52, back: (<><Stock6 n={4} dur={2.86} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>NOT BECAUSE THEY GAVE UP ON EATING WELL</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 183.52, to: 193.86, back: null, el: (<>
<LiveSeq dir="t20live" dur={10.34} src="CHILI'S TV AD" clips={[{ f: "ca-chips", len: 3.0 }, { f: "c3-burger", len: 4.0, at: 7.3 }]} /><Center x={960} y={150}><In at={0.3} out={7.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3-0.5} size={42} color={C6.accent}>ONE BIG CHAIN IS FILLING UP</Label6></Plate6></In></Center><Center x={960} y={150}><In at={8.42} from="fade"><Plate6 at={8.42}><Label6 at={8.42-0.5} size={46} color={C6.accent}>NOT THE ONE YOU'D GUESS</Label6></Plate6></In></Center>
</>) },
  { from: 193.86, to: 203.1, tag: [2, "The Kitchen Won", true], hard: true, back: (<><Stock6 n={3} dur={9.24} dim={0} graphics={true} />
<Stock6 n={1} from={6.7} dur={9.24} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={6.7} from="fade"><Plate6 at={6.7}><Label6 at={6.7-0.5} size={56} color={C6.accent}>THEIR OWN KITCHEN</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 203.1, to: 216.54, back: (<><Stock6 n={24} dur={13.44} dim={0} graphics={true} />
<Stock6 n={22} from={4.76} dur={13.44} dim={0} graphics={true} />
<Stock6 n={23} from={10.0} dur={13.44} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={5.86} from="fade"><Plate6 at={5.86}><Label6 at={5.86-0.5} size={52} color={C6.accent}>$942 A MONTH ON TAKEOUT</Label6></Plate6></In></Center><Center x={960} y={880}><In at={10.0} from="fade"><Plate6 at={10.0}><Label6 at={10.0-0.5} size={42} color={C6.accent}>≈ ¾ OF HER WHOLE FOOD BUDGET</Label6></Plate6></In></Center>
</>) },
  { from: 216.54, to: 220.92, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.05} text="I used to just do what's easy, even if it was a little more expensive." who="ELLEN HORNBERGER" src="USA TODAY" w={1300} /></Center></Drift>
</>) },
  { from: 220.92, to: 226.78, back: (<><Stock6 n={2} dur={5.86} dim={0} graphics={true} />
<Stock6 n={5} from={3.76} dur={5.86} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={3.76} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>SHE QUIT TAKEOUT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.76} from="fade"><Plate6 at={3.76}><Label6 at={3.76-0.5} size={42} color={C6.accent}>AND KEPT GOING</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 226.78, to: 231.08, back: (<><Stock6 n={12} dur={4.3} dim={0.4} graphics={true} /></>), el: (<>
<Center y={480}><Words text="Ellen gave herself a raise." at={0.1} size={96} maxW={1500} hl={["raise"]} /></Center>
</>) },
  { from: 231.08, to: 240.71, back: (<><Stock6 n={34} dur={9.63} dim={0} graphics={true} />
<Stock6 n={12} from={4.9} dur={9.63} dim={0} graphics={true} /></>), el: (<>
<Center y={560}><BigNum at={7.92} size={220} color={C6.accent} label="RESTAURANT PRICES · SINCE NOV 2019">+40%</BigNum></Center><Source6 at={7.92}>U.S. Bureau of Labor Statistics CPI · our math</Source6>
</>) },
  { from: 240.71, to: 244.3, back: (<><Stock6 n={13} dur={3.59} dim={0.5} graphics={true} /></>), el: (<>
<Center y={440}><BigNum at={2.05} size={220} color={C6.accent} label="GROCERIES · SAME PERIOD">+34%</BigNum></Center><Source6 at={2.05}>BLS CPI · our math · ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 244.3, to: 252.3, back: (<><Stock6 n={14} dur={8.0} dim={0} graphics={true} />
<Stock6 n={4} from={6.32} dur={8.0} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={6.32} from="fade"><Plate6 at={6.32}><Label6 at={6.32-0.5} size={48} color={C6.accent}>THE REAL GAP IS ON THE PLATE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 252.3, to: 268.28, back: (<><Stock6 n={30} dur={15.98} dim={0} graphics={true} />
<Stock6 n={7} from={8.26} dur={15.98} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={38} color={C6.accent}>A BREWERY OWNER · OUTSIDE CHICAGO · FOX NEWS</Label6></Plate6></In></Center>
</>) },
  { from: 268.28, to: 272.82, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="bad" a={{ label: "FAMILY OF 4 · BEFORE COVID", value: "≈ $48" }} b={{ label: "TODAY", value: "≈ $62", at: 2.7 }} note="PLUS DRINKS, TAXES AND TIP" noteAt={0.6} /></Center><Source6 at={0.3}>Jeff Hoobler · Fox News</Source6></Drift>
</>) },
  { from: 272.82, to: 280.18, back: (<><Stock6 n={31} dur={7.36} dim={0} graphics={true} />
<Stock6 n={30} from={3.88} dur={7.36} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={3.88} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={42} color={C6.accent}>PLUS DRINKS · TAXES · TIP</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.88} from="fade"><Plate6 at={3.88}><Label6 at={3.88-0.5} size={40} color={C6.accent}>MOST MENUS AREN'T THIS HONEST</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 280.18, to: 283.06, back: (<><Stock6 n={9} dur={2.88} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={44} color={C6.accent}>COLORADO · USA TODAY</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 283.06, to: 289.62, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="neutral" a={{ label: "AT HOME · PER PERSON", value: "≈ $10" }} b={{ label: "EATING OUT", value: "$20+", at: 4.94 }} /></Center><Source6 at={0.3}>Annika Andring · USA Today</Source6></Drift>
</>) },
  { from: 289.62, to: 293.1, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.05} text="It's always going to be cheaper at home than eating out." who="ANNIKA ANDRING" src="USA TODAY" w={1300} /></Center></Drift>
</>) },
  { from: 293.1, to: 300.36, back: (<><Stock6 n={6} dur={7.26} dim={0} graphics={true} />
<Stock6 n={1} from={4.32} dur={7.26} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={4.32} from="fade"><Plate6 at={4.32}><Label6 at={4.32-0.5} size={40} color={C6.accent}>“WE DON'T NECESSARILY SKIMP ON MEALS”</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 300.36, to: 303.6, back: null, el: (<>
<LiveSeq dir="t20live" dur={3.24} src="CBS NEWS · FILE" clips={[{ f: "th-plates", len: 4.5 }]} /><Center x={960} y={150}><In at={1.08} from="fade"><Plate6 at={1.08}><Label6 at={1.08-0.5} size={42} color={C6.accent}>JUST NOT AT THEIR PRICES</Label6></Plate6></In></Center>
</>) },
  { from: 303.6, to: 308.54, back: (<><Stock6 n={32} dur={4.94} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={44} color={C6.accent}>THE TIP SCREEN · THE SERVICE FEE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 308.54, to: 310.22, back: null, el: (<>
<LiveSeq dir="t20live" dur={1.68} src="LOCAL 8 NEWS (KIFI) · FILE" clips={[{ f: "ck-birds", len: 4.5 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={60} color={C6.accent}>THE BIRD</Label6></Plate6></In></Center>
</>) },
  { from: 310.22, to: 316.8, back: null, el: (<>
<Evidence src="evidence/t20/tt-costco.png" size={[2880, 1800]} dur={6.58} frame="screen" marks={[{ x: 1084, y: 710, w: 70, h: 50, at: 3.12 }]} zoom={0.8} source="TASTING TABLE · 2026" url="tastingtable.com" />
</>) },
  { from: 316.8, to: 323.7, back: null, el: (<>
<LiveSeq dir="t20live" dur={6.9} src="LOCAL 8 NEWS (KIFI) · FILE · CBS 8 SAN DIEGO · FILE" clips={[{ f: "ck-sign", len: 5.0 }, { f: "cc-aisle", len: 2.6, at: 4.92 }]} /><Center x={960} y={150}><In at={3.44} out={4.92} from="fade"><Plate6 at={3.44}><Label6 at={3.44-0.5} size={52} color={C6.accent}>2008: $5.99</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.92} from="fade"><Plate6 at={4.92}><Label6 at={4.92-0.5} size={52} color={C6.accent}>THEN BACK TO $4.99</Label6></Plate6></In></Center>
</>) },
  { from: 323.7, to: 328.52, back: (<><Stock6 n={12} dur={4.82} dim={0.55} graphics={true} /></>), el: (<>
<Center y={480}><Words text="32 years. One raise. Taken back." at={0.1} size={92} maxW={1500} hl={["back"]} /></Center><Source6 at={0.4}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 328.52, to: 340.8, back: (<><Stock6 n={52} dur={12.28} dim={0} graphics={true} />
<Stock6 n={34} from={4.6} dur={12.28} dim={0} graphics={true} />
<Stock6 n={14} from={9.3} dur={12.28} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={4.6} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>NEW YORK CITY · USA TODAY</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.6} from="fade"><Plate6 at={4.6}><Label6 at={4.6-0.5} size={44} color={C6.accent}>ONE $10–20 DISH → 4 OR 5 MEALS</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 340.8, to: 344.88, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.05} text="I don't overdo the budgeting or think too deeply about it." who="ROBERT BELPASSO" src="USA TODAY" w={1300} /></Center></Drift>
</>) },
  { from: 344.88, to: 352.72, back: (<><Stock6 n={5} dur={7.84} dim={0} graphics={true} />
<Stock6 n={50} from={4.7} dur={7.84} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={5.96} from="fade"><Plate6 at={5.96}><Label6 at={5.96-0.5} size={50} color={C6.accent}>JUST NORMAL NOW</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 352.72, to: 358.26, back: (<><Stock6 n={12} dur={5.54} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={50} color={C6.accent}>“UNDER $100 · I'M HAPPY”</Label6></Plate6></In></Center><Source6 at={0.3}>Robert Belpasso · USA Today · ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 358.26, to: 368.58, back: null, el: (<>
<LiveSeq dir="t20live" dur={10.32} src="LOCAL 8 NEWS (KIFI) · FILE · CBS 8 SAN DIEGO · FILE" clips={[{ f: "ck-birds", len: 4.5 }, { f: "ck-sign", len: 5.0, at: 4.28 }, { f: "cc-aisle", len: 2.6, at: 8.52 }]} /><Center x={960} y={150}><In at={0.2} out={6.1} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>100 MILLION+ BIRDS A YEAR</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.1} from="fade"><Plate6 at={6.1}><Label6 at={6.1-0.5} size={44} color={C6.accent}>REPORTEDLY · AT A LOSS · ON PURPOSE</Label6></Plate6></In></Center>
</>) },
  { from: 368.58, to: 379.5, back: (<><Stock6 n={8} dur={10.92} dim={0} graphics={true} />
<Stock6 n={17} from={4.68} dur={10.92} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={4.68} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>LOSES MONEY TO FEED YOUR FAMILY</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.68} from="fade"><Plate6 at={4.68}><Label6 at={4.68-0.5} size={38} color={C6.accent}>CHARGES MORE TO SEAT YOU BY EMPTY TABLES</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 379.5, to: 383.12, back: (<><Stock6 n={10} dur={3.62} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.78} from="fade"><Plate6 at={1.78}><Label6 at={1.78-0.5} size={44} color={C6.accent}>IT COMES BACK AT THE END</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 383.12, to: 394.56, back: null, el: (<>
<LiveSeq dir="t20live" dur={11.44} src="WTOL11 · FILE" clips={[{ f: "dw-bldg2", len: 4.0 }, { f: "dw-bldg", len: 4.0, at: 6.56 }]} /><Center x={960} y={150}><In at={6.56} from="fade"><Plate6 at={6.56}><Label6 at={6.56-0.5} size={44} color={C6.accent}>THE DINER THAT WAS ALWAYS OPEN</Label6></Plate6></In></Center>
</>) },
  { from: 394.56, to: 399.26, tag: [3, "Denny's", true], hard: true, back: null, el: (<>
<LiveSeq dir="t20live" dur={4.7} src="WTOL11 · FILE" clips={[{ f: "dw-front", len: 5.0 }]} />
</>) },
  { from: 399.26, to: 404.46, back: (<><Stock6 n={27} dur={5.2} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={46} color={C6.accent}>2 A.M. · A BOOTH AND A COFFEE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 404.46, to: 414.04, back: (<><Stock6 n={26} dur={9.58} dim={0} graphics={true} />
<Stock6 n={28} from={3.46} dur={9.58} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={3.46} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={44} color={C6.accent}>TRUCKERS · NURSES · KIDS AFTER PROM</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.66} from="fade"><Plate6 at={7.66}><Label6 at={7.66-0.5} size={46} color={C6.accent}>IT WAS JUST ALWAYS THERE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 414.04, to: 423.18, back: null, el: (<>
<Evidence src="evidence/t20/nrn-eym.png" size={[2880, 1400]} dur={9.14} frame="screen" marks={[{ x: 816, y: 595, w: 174, h: 48, at: 2.76 }]} zoom={0.8} source="NATION'S RESTAURANT NEWS · NOV 5, 2026" url="nrn.com" />
</>) },
  { from: 423.18, to: 439.18, back: (<><Stock6 n={44} dur={16.0} dim={0} graphics={true} />
<Stock6 n={34} from={8.82} dur={16.0} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.02} out={8.82} from="fade"><Plate6 at={3.02}><Label6 at={3.02-0.5} size={40} color={C6.accent}>FOUNDER: EX-PRESIDENT, McDONALD'S MEXICO</Label6></Plate6></In></Center><Center x={960} y={150}><In at={8.82} from="fade"><Plate6 at={8.82}><Label6 at={8.82-0.5} size={38} color={C6.accent}>SUED BY PIZZA HUT · BURGER KING · PANERA</Label6></Plate6></In></Center>
</>) },
  { from: 439.18, to: 453.96, back: null, el: (<>
<LiveSeq dir="t20live" dur={14.78} src="WTOL11 · FILE" clips={[{ f: "dw-lock", len: 3.0 }, { f: "dw-bldg2", len: 4.0, at: 10.14 }]} /><Center x={960} y={150}><In at={8.06} out={10.14} from="fade"><Plate6 at={8.06}><Label6 at={8.06-0.5} size={56} color={C6.accent}>CREDITOR #1: THE IRS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={10.14} from="fade"><Plate6 at={10.14}><Label6 at={10.14-0.5} size={46} color={C6.accent}>≈ $3.5M · UNPAID PAYROLL TAXES</Label6></Plate6></In></Center>
</>) },
  { from: 453.96, to: 459.26, back: null, el: (<>
<LiveSeq dir="t20live" dur={5.3} src="WTOL11 · FILE" clips={[{ f: "dw-chair", len: 3.0 }]} /><Center x={960} y={150}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3-0.5} size={42} color={C6.accent}>THE PANCAKES ARE THE LEAST OF IT</Label6></Plate6></In></Center>
</>) },
  { from: 459.26, to: 464.66, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.05} text="There are viable restaurants in this group." who="MARK BURGESS · DENNY'S" src="NATION'S RESTAURANT NEWS" w={1300} /></Center></Drift>
</>) },
  { from: 464.66, to: 467.86, back: null, el: (<>
<LiveSeq dir="t20live" dur={3.2} src="WTOL11 · FILE" clips={[{ f: "dw-chain", len: 4.0 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={46} color={C6.accent}>TRANSLATION: SOME STILL WORK</Label6></Plate6></In></Center>
</>) },
  { from: 467.86, to: 471.08, back: null, el: (<>
<LiveSeq dir="t20live" dur={3.22} src="WOOD TV8 · FILE" clips={[{ f: "dn-door", len: 3.5 }]} /><Center y={440}><BigNum at={0.1} size={240} color={C6.accent} label="ALREADY CLOSED">8+</BigNum></Center>
</>) },
  { from: 471.08, to: 481.46, back: (<><Stock6 n={15} dur={10.38} dim={0} graphics={true} />
<Stock6 n={37} from={7.96} dur={10.38} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={5.74} from="fade"><Plate6 at={5.74}><Label6 at={5.74-0.5} size={38} color={C6.accent}>A DENNY'S MANAGER · NORTH PLATTE, NEB.</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 481.46, to: 485.88, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.05} text="They said they decided to shut us down due to a lack of sales." who="ASHLEE FISHER" src="AOL" w={1300} /></Center></Drift>
</>) },
  { from: 485.88, to: 491.88, back: null, el: (<>
<LiveSeq dir="t20live" dur={6.0} src="WOOD TV8 · FILE" clips={[{ f: "dn-icicle", len: 5.0 }]} /><Center x={960} y={150}><In at={2.16} from="fade"><Plate6 at={2.16}><Label6 at={2.16-0.5} size={48} color={C6.accent}>= THE PEOPLE STOPPED COMING</Label6></Plate6></In></Center>
</>) },
  { from: 491.88, to: 496.48, back: (<><Stock6 n={44} dur={4.6} dim={0.5} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.22} from="fade"><Plate6 at={2.22}><Label6 at={2.22-0.5} size={50} color={C6.accent}>DENNY'S · TAKEN PRIVATE · 2026</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 496.48, to: 500.02, back: null, el: (<>
<LiveSeq dir="t20live" dur={3.54} src="WOOD TV8 · FILE" clips={[{ f: "dn-sign", len: 3.5 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>SMALLER · STILL STANDING</Label6></Plate6></In></Center>
</>) },
  { from: 500.02, to: 504.24, back: null, el: (<>
<LiveSeq dir="t20live" dur={4.22} src="WFAA · 2024 · FILE" clips={[{ f: "rl-logo", len: 5.0 }]} /><Center x={960} y={150}><In at={2.4} from="fade"><Plate6 at={2.4}><Label6 at={2.4-0.5} size={48} color={C6.accent}>SOME DIDN'T GET THAT FAR</Label6></Plate6></In></Center>
</>) },
  { from: 504.24, to: 512.46, tag: [4, "Names That Are Gone", true], hard: true, back: null, el: (<>
<Evidence src="evidence/t20/fox-rl.png" size={[2880, 1800]} dur={8.22} frame="screen" zoom={0.8} source="FOX NEWS · MAY 2026" url="foxnews.com" />
</>) },
  { from: 512.46, to: 516.72, back: null, el: (<>
<Evidence src="evidence/t20/fox-rl.png" size={[2880, 1800]} dur={4.26} frame="screen" marks={[{ x: 498, y: 599, w: 270, h: 32, at: 2.4 }]} zoom={0.8} source="FOX NEWS · MAY 2026" url="foxnews.com" />
</>) },
  { from: 516.72, to: 525.5, back: null, el: (<>
<LiveSeq dir="t20live" dur={8.78} src="WFAA · 2024 · FILE" clips={[{ f: "rl-bldg", len: 4.5 }]} /><Center x={960} y={150}><In at={0.2} out={5.48} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>NEW CEO · WALL STREET JOURNAL</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.48} from="fade"><Plate6 at={5.48}><Label6 at={5.48-0.5} size={44} color={C6.accent}>“INHERITED A VERY DAMAGED BRAND”</Label6></Plate6></In></Center>
</>) },
  { from: 525.5, to: 528.9, back: null, el: (<>
<LiveSeq dir="t20live" dur={3.4} src="WFAA · 2024 · FILE" clips={[{ f: "rl-sign", len: 5.0 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={44} color={C6.accent}>THE MAN IN CHARGE · SAYING IT</Label6></Plate6></In></Center>
</>) },
  { from: 528.9, to: 532.96, back: null, el: (<>
<LiveSeq dir="t20live" dur={4.06} src="ABC NEWS · 2024 · FILE" clips={[{ f: "rc-notice", len: 4.0 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={50} color={C6.accent}>2024 · BANKRUPTCY</Label6></Plate6></In></Center>
</>) },
  { from: 532.96, to: 537.44, back: null, el: (<>
<Evidence src="evidence/t20/takeout-rl.png" size={[2880, 1800]} dur={4.48} frame="screen" zoom={0.8} source="THE TAKEOUT · SEPT 2026" url="thetakeout.com" /><Center x={960} y={900}><In at={1.6} from="fade"><Plate6 at={1.6}><Label6 at={1.6-0.5} size={50} color={C6.accent}>36 MORE CLOSED THIS YEAR</Label6></Plate6></In></Center>
</>) },
  { from: 537.44, to: 547.28, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="bad" a={{ label: "TGI FRIDAYS · U.S. · 2018", value: "446" }} b={{ label: "SPRING 2025", value: "85", at: 7.9 }} /></Center><Source6 at={0.3}>Sun Sentinel via AOL</Source6></Drift>
</>) },
  { from: 547.28, to: 552.06, back: null, el: (<>
<LiveSeq dir="t20live" dur={4.78} src="KMOV · 9NEWS · CBS PHILADELPHIA · FILE" clips={[{ f: "tk-sign", len: 4.0 }, { f: "tf-aerial2", len: 4.5, at: 1.68 }, { f: "tf-phlsign", len: 2.2, at: 3.18 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={38} color={C6.accent}>THE AWNINGS · THE BIRTHDAY SONG · MOSTLY GONE</Label6></Plate6></In></Center>
</>) },
  { from: 552.06, to: 560.56, back: null, el: (<>
<LiveSeq dir="t20live" dur={8.5} src="WOOD TV8 · JUNE 2026" clips={[{ f: "oc-bldg", len: 5.0 }, { f: "oc-front", len: 5.0, at: 4.9 }]} /><Center x={960} y={150}><In at={0.2} out={4.9} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>JUNE 2026 · ON THE BORDER</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.9} from="fade"><Plate6 at={4.9}><Label6 at={4.9-0.5} size={44} color={C6.accent}>WORKERS: ONLY DAYS OF WARNING</Label6></Plate6></In></Center>
</>) },
  { from: 560.56, to: 570.68, back: null, el: (<>
<LiveSeq dir="t20live" dur={10.12} src="WOOD TV8 · JUNE 2026" clips={[{ f: "oc-sign", len: 5.0 }]} /><Center x={960} y={150}><In at={2.82} out={5.1} from="fade"><Plate6 at={2.82}><Label6 at={2.82-0.5} size={40} color={C6.accent}>DARREN BURRUS · CUSTOMER</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.1} from="fade"><Plate6 at={5.1}><Label6 at={5.1-0.5} size={40} color={C6.accent}>“THIS IS THE PLACE FOR ME AND MY WIFE.”</Label6></Plate6></In></Center>
</>) },
  { from: 570.68, to: 577.32, back: null, el: (<>
<LiveSeq dir="t20live" dur={6.64} src="WOOD TV8 · JUNE 2026" clips={[{ f: "oc-lot", len: 3.0 }]} /><Center x={960} y={150}><In at={3.6} from="fade"><Plate6 at={3.6}><Label6 at={3.6-0.5} size={42} color={C6.accent}>“I DO UNDERSTAND BEING UNEMPLOYED.”</Label6></Plate6></In></Center>
</>) },
  { from: 577.32, to: 584.54, back: null, el: (<>
<Evidence src="evidence/t20/wood-otb.png" size={[2880, 1800]} dur={7.22} frame="screen" marks={[{ x: 632, y: 604, w: 1472, h: 90, at: 2.78 }]} zoom={0.8} source="WOOD TV8 · JUNE 2026" url="woodtv.com" />
</>) },
  { from: 584.54, to: 592.43, back: null, el: (<>
<LiveSeq dir="t20live" dur={7.89} src="ATLANTA NEWS FIRST · 2025 · FILE" clips={[{ f: "og-close", len: 5.0 }]} /><Center x={960} y={150}><In at={0.2} out={1.73} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>TWANY NELSON · FORMER EMPLOYEE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.73} from="fade"><Plate6 at={1.73}><Label6 at={1.73-0.5} size={36} color={C6.accent}>“ME AND MY HUSBAND BOTH WORKED HERE… AND MET HERE.”</Label6></Plate6></In></Center><Source6 at={0.3}>Quotes: WOOD TV8 · June 2026</Source6>
</>) },
  { from: 592.43, to: 597.75, back: null, el: (<>
<LiveSeq dir="t20live" dur={5.32} src="KMOV · 9NEWS · CBS PHILADELPHIA · FILE" clips={[{ f: "tf-aerial", len: 4.5 }, { f: "tk-patio", len: 2.0, at: 3.0 }]} /><Center x={960} y={150}><In at={3.36} from="fade"><Plate6 at={3.36}><Label6 at={3.36-0.5} size={46} color={C6.accent}>WHERE PEOPLE WENT ON PURPOSE</Label6></Plate6></In></Center>
</>) },
  { from: 597.75, to: 607.65, back: null, el: (<>
<LiveSeq dir="t20live" dur={9.9} src="YAHOO FINANCE · 2025" clips={[{ f: "ho-bar", len: 5.0 }, { f: "ho-logo", len: 2.5, at: 3.5 }]} /><Center x={960} y={150}><In at={0.2} out={3.5} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>MARCH 2025 · BANKRUPTCY</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.5} from="fade"><Plate6 at={3.5}><Label6 at={3.5-0.5} size={36} color={C6.accent}>JACKSONVILLE, FLA. · 40 YEARS · LAST ONE CLOSED</Label6></Plate6></In></Center>
</>) },
  { from: 607.65, to: 617.45, back: null, el: (<>
<Evidence src="evidence/t20/fox9-hooters.png" size={[2880, 1800]} dur={9.8} frame="screen" marks={[{ x: 1766, y: 710, w: 493, h: 164, at: 2.42 }]} zoom={0.8} source="FOX 9 · 2026" url="fox9.com" />
</>) },
  { from: 617.45, to: 624.23, back: null, el: (<>
<Evidence src="evidence/t20/fox-hooters.png" size={[2880, 1800]} dur={6.78} frame="screen" marks={[{ x: 1124, y: 641, w: 181, h: 32, at: 5.32 }]} zoom={0.8} source="FOX NEWS · OCT 14, 2026" url="foxnews.com" />
</>) },
  { from: 624.23, to: 629.51, back: null, el: (<>
<LiveSeq dir="t20live" dur={5.28} src="CBS NEWS · FILE" clips={[{ f: "th-gris", len: 1.5 }, { f: "th-window", len: 2.5, at: 1.3 }]} /><Center x={960} y={150}><In at={2.64} from="fade"><Plate6 at={2.64}><Label6 at={2.64-0.5} size={44} color={C6.accent}>THE SENTENCE TRANSLATES ITSELF</Label6></Plate6></In></Center>
</>) },
  { from: 629.51, to: 636.31, tag: [5, "Why Nobody Misses It", true], hard: true, back: null, el: (<>
<LiveSeq dir="t20live" dur={6.8} src="ATLANTA NEWS FIRST · 2025 · FILE" clips={[{ f: "og-sign", len: 3.0 }]} /><Center x={960} y={150}><In at={0.3} out={4.42} from="fade"><Plate6 at={0.3}><Label6 at={0.3-0.5} size={42} color={C6.accent}>WHERE DID EVERYBODY GO?</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.42} from="fade"><Plate6 at={4.42}><Label6 at={4.42-0.5} size={42} color={C6.accent}>WHY DOESN'T ANYBODY MISS IT?</Label6></Plate6></In></Center>
</>) },
  { from: 636.31, to: 641.93, back: (<><Stock6 n={1} dur={5.62} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.5} out={1.8} from="fade"><Plate6 at={1.5}><Label6 at={1.5-0.5} size={60} color={C6.accent}>HOME</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.8} from="fade"><Plate6 at={1.8}><Label6 at={1.8-0.5} size={44} color={C6.accent}>THE SURPRISE: WHY THEY STAY</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 641.93, to: 654.01, back: (<><Stock6 n={41} dur={12.08} dim={0.55} graphics={true} />
<Stock6 n={47} from={6.48} dur={12.08} dim={0.55} graphics={true} /></>), el: (<>
<Center x={960} y={300}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={44} color={C6.accent}>“NOT WORTH THE MONEY” · WHY?</Label6></Plate6></In></Center><Center y={560}><BigNum at={6.48} size={220} color={C6.accent} label="THE FOOD · THE QUALITY · THE PORTION">½+</BigNum></Center><Source6 at={6.48}>McKinsey consumer survey · Aug 2025</Source6>
</>) },
  { from: 654.01, to: 656.79, back: (<><Stock6 n={43} dur={2.78} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={48} color={C6.accent}>NOT JUST THE BILL · THE PLATE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 656.79, to: 666.53, back: null, el: (<>
<LiveSeq dir="t20live" dur={9.74} src="CBS NEWS · FILE" clips={[{ f: "th-bar", len: 1.6 }, { f: "th-order", len: 2.2, at: 2.4 }, { f: "th-plates", len: 4.5, at: 3.8 }]} /><Center x={960} y={150}><In at={0.2} out={3.8} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>A HIGH PRICE · FORGIVEN ONCE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.8} from="fade"><Plate6 at={3.8}><Label6 at={3.8-0.5} size={42} color={C6.accent}>A SMALL PLATE · REMEMBERED</Label6></Plate6></In></Center>
</>) },
  { from: 666.53, to: 675.43, back: null, el: (<>
<LiveSeq dir="t20live" dur={8.9} src="CBS NEWS · FILE" clips={[{ f: "th-clean", len: 4.8 }, { f: "th-veg", len: 3.8, at: 4.42 }, { f: "th-cook", len: 2.6, at: 6.42 }]} /><Center x={960} y={150}><In at={6.42} from="fade"><Plate6 at={6.42}><Label6 at={6.42-0.5} size={46} color={C6.accent}>MORE MONEY FOR LESS FOOD: NO</Label6></Plate6></In></Center>
</>) },
  { from: 675.43, to: 678.49, back: null, el: (<>
<LiveSeq dir="t20live" dur={3.06} src="ABC NEWS · 2024 · FILE" clips={[{ f: "rc-ext2", len: 5.0 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>WHAT THE CHAINS DIDN'T SEE COMING</Label6></Plate6></In></Center>
</>) },
  { from: 678.49, to: 688.53, back: (<><Stock6 n={51} dur={10.04} dim={0.45} graphics={true} />
<Stock6 n={8} from={4.76} dur={10.04} dim={0.45} graphics={true} /></>), el: (<>
<Center y={520}><TwoNums at={0.05} tone="bad" a={{ label: "THANKSGIVING FROM A RESTAURANT · 2025", value: "53%" }} b={{ label: "2026", value: "47%", at: 8.52 }} /></Center><Source6 at={0.3}>Popmenu survey · FSR Magazine</Source6>
</>) },
  { from: 688.53, to: 699.51, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.05} text="I don't think people are giving up on restaurants. They're being selective about when and where they go." who="BRANDY RAND" src="FSR MAGAZINE" w={1300} /></Center></Drift>
</>) },
  { from: 699.51, to: 711.93, back: null, el: (<>
<LiveSeq dir="t20live" dur={12.42} src="WFAA · 2024 · FILE" clips={[{ f: "rl-lot", len: 5.0 }]} /><Center x={960} y={150}><In at={0.05} out={5.12} from="fade"><Plate6 at={0.05}><Label6 at={0.05-0.5} size={64} color={C6.accent}>SELECTIVE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={8.24} from="fade"><Plate6 at={8.24}><Label6 at={8.24-0.5} size={42} color={C6.accent}>THE COMPETITION: THEIR OWN KITCHEN</Label6></Plate6></In></Center>
</>) },
  { from: 711.93, to: 718.79, back: (<><Stock6 n={3} dur={6.86} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.34} out={3.48} from="fade"><Plate6 at={2.34}><Label6 at={2.34-0.5} size={56} color={C6.accent}>“WHO AM I?”</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.48} from="fade"><Plate6 at={3.48}><Label6 at={3.48-0.5} size={44} color={C6.accent}>SOMEBODY WHO CAN DO WITHOUT THEM</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 718.79, to: 723.11, back: null, el: (<>
<LiveSeq dir="t20live" dur={4.32} src="ABC NEWS · 2024 · FILE" clips={[{ f: "rc-ext", len: 5.0 }]} /><Center x={960} y={150}><In at={2.52} from="fade"><Plate6 at={2.52}><Label6 at={2.52-0.5} size={56} color={C6.accent}>THEN WE TRIED</Label6></Plate6></In></Center>
</>) },
  { from: 723.11, to: 732.11, back: null, el: (<>
<LiveSeq dir="t20live" dur={9.0} src="TODAY · MARCH 2026" clips={[{ f: "m3-aerial", len: 2.3 }, { f: "md-5deal", len: 3.0, at: 3.0 }, { f: "m3-night", len: 1.9, at: 6.2 }]} /><Center x={960} y={150}><In at={4.6} from="fade"><Plate6 at={4.6}><Label6 at={4.6-0.5} size={48} color={C6.accent}>THIS IS WHERE IT BLINKS</Label6></Plate6></In></Center>
</>) },
  { from: 732.11, to: 735.81, tag: [6, "McDonald's Blinks", true], hard: true, back: null, el: (<>
<LiveSeq dir="t20live" dur={3.7} src="TODAY · MARCH 2026" clips={[{ f: "m3-night", len: 1.9 }, { f: "m3-sign", len: 4.0, at: 1.9 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={46} color={C6.accent}>McDONALD'S · SUMMER NUMBERS</Label6></Plate6></In></Center>
</>) },
  { from: 735.81, to: 741.31, back: null, el: (<>
<Evidence src="evidence/t20/kptv-mcd.png" size={[2880, 1800]} dur={5.5} frame="screen" marks={[{ x: 1053, y: 600, w: 73, h: 34, at: 4.1 }]} zoom={0.64} source="KPTV · AP · NOV 4, 2026" url="kptv.com" />
</>) },
  { from: 741.31, to: 745.23, back: null, el: (<>
<LiveSeq dir="t20live" dur={3.92} src="TODAY · JULY 2024" clips={[{ f: "md-sign24", len: 3.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={48} color={C6.accent}>FIRST DROP SINCE EARLY 2025</Label6></Plate6></In></Center>
</>) },
  { from: 745.23, to: 750.25, back: null, el: (<>
<LiveSeq dir="t20live" dur={5.02} src="TODAY · JULY 2024" clips={[{ f: "md-counter", len: 4.0 }]} /><Center y={440}><BigNum at={3.14} size={200} color={C6.loss} label="FAST-FOOD TRAFFIC · SUMMER 2026">≈ −2.5%</BigNum></Center><Source6 at={3.14}>Revenue Management Solutions</Source6>
</>) },
  { from: 750.25, to: 757.53, back: null, el: (<>
<Evidence src="evidence/t20/kptv-mcd.png" size={[2880, 1800]} dur={7.28} frame="screen" marks={[{ x: 697, y: 308, w: 242, h: 34, at: 5.04 }]} zoom={0.64} source="KPTV · AP · NOV 4, 2026" url="kptv.com" />
</>) },
  { from: 757.53, to: 760.31, back: null, el: (<>
<LiveSeq dir="t20live" dur={2.78} src="TODAY · MARCH 2026" clips={[{ f: "m3-card", len: 5.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={40} color={C6.accent}>“…EVERY TIME THEY CONSIDER McDONALD'S”</Label6></Plate6></In></Center>
</>) },
  { from: 760.31, to: 767.75, back: null, el: (<>
<LiveSeq dir="t20live" dur={7.44} src="TODAY · JULY 2024" clips={[{ f: "md-kitchen", len: 3.0 }]} /><Center x={960} y={150}><In at={0.2} out={4.24} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>IT SHOULD FEEL WORTH IT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.24} from="fade"><Plate6 at={4.24}><Label6 at={4.24-0.5} size={40} color={C6.accent}>…A CONFERENCE CALL TO FIGURE THAT OUT</Label6></Plate6></In></Center>
</>) },
  { from: 767.75, to: 775.51, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.05} text="You need to have good entry-level value, particularly with the low-income consumer." who="CHRIS KEMPCZINSKI · CEO" src="McDONALD'S · Q3 2026" w={1300} /></Center></Drift>
</>) },
  { from: 775.51, to: 783.77, back: null, el: (<>
<LiveSeq dir="t20live" dur={8.26} src="TODAY · JULY 2024" clips={[{ f: "md-grill", len: 3.0 }]} /><Center x={960} y={150}><In at={5.9} from="fade"><Plate6 at={5.9}><Label6 at={5.9-0.5} size={44} color={C6.accent}>IT USED TO BE CALLED THE MENU</Label6></Plate6></In></Center>
</>) },
  { from: 783.77, to: 792.13, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.05} text="The low income is absolutely still declining." who="McDONALD'S CFO" src="FORTUNE · MAY 7, 2026" w={1300} /></Center></Drift>
</>) },
  { from: 792.13, to: 798.71, back: null, el: (<>
<LiveSeq dir="t20live" dur={6.58} src="TODAY · JULY 2024" clips={[{ f: "md-counter", len: 4.0 }, { f: "md-patty", len: 3.0, at: 4.12 }]} /><Center x={960} y={150}><In at={4.12} from="fade"><Plate6 at={4.12}><Label6 at={4.12-0.5} size={52} color={C6.accent}>McDOUBLE · $2.50</Label6></Plate6></In></Center>
</>) },
  { from: 798.71, to: 806.13, back: null, el: (<>
<Evidence src="evidence/t20/fox-mcdouble.png" size={[2880, 1800]} dur={7.42} frame="screen" marks={[{ x: 1097, y: 599, w: 106, h: 32, at: 3.94 }]} zoom={0.8} source="FOX NEWS · MAY 2026" url="foxnews.com" />
</>) },
  { from: 806.13, to: 807.95, back: null, el: (<>
<LiveSeq dir="t20live" dur={1.82} src="TODAY · MARCH 2026" clips={[{ f: "m3-sign", len: 4.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={50} color={C6.accent}>WATCH THE DEALS</Label6></Plate6></In></Center>
</>) },
  { from: 807.95, to: 812.43, back: null, el: (<>
<LiveSeq dir="t20live" dur={4.48} src="TODAY · JULY 2024" clips={[{ f: "md-deal", len: 2.6 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={48} color={C6.accent}>JUNE 2024 · $5 MEAL DEAL</Label6></Plate6></In></Center>
</>) },
  { from: 812.43, to: 815.55, back: null, el: (<>
<LiveSeq dir="t20live" dur={3.12} src="TODAY · JULY 2024" clips={[{ f: "md-door", len: 3.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={52} color={C6.accent}>COMBOS · 15% OFF</Label6></Plate6></In></Center>
</>) },
  { from: 815.55, to: 819.89, back: null, el: (<>
<LiveSeq dir="t20live" dur={4.34} src="TODAY · MARCH 2026 · WSJ" clips={[{ f: "m3-wsj", len: 5.0 }]} /><Center x={960} y={900}><In at={1.74} from="fade"><Plate6 at={1.74}><Label6 at={1.74-0.5} size={48} color={C6.accent}>10 ITEMS · $3 OR LESS</Label6></Plate6></In></Center>
</>) },
  { from: 819.89, to: 826.55, back: null, el: (<>
<LiveSeq dir="t20live" dur={6.66} src="TODAY · MARCH 2026" clips={[{ f: "m3-food", len: 4.0 }]} /><Center x={960} y={150}><In at={2.58} from="fade"><Plate6 at={2.58}><Label6 at={2.58-0.5} size={44} color={C6.accent}>TEST: McCHICKEN + SMALL FRIES · $3.50</Label6></Plate6></In></Center>
</>) },
  { from: 826.55, to: 834.77, back: null, el: (<>
<LiveSeq dir="t20live" dur={8.22} src="TODAY · MARCH 2026 · TODAY · JULY 2024" clips={[{ f: "m3-aerial", len: 2.3 }, { f: "md-grill", len: 3.0, at: 2.18 }, { f: "md-counter", len: 4.0, at: 5.1 }]} /><Center x={960} y={150}><In at={0.1} out={2.18} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={42} color={C6.accent}>THE CATCH</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.18} from="fade"><Plate6 at={2.18}><Label6 at={2.18-0.5} size={40} color={C6.accent}>BY AUGUST: ≈ 6 IN 10 OFFERED THE $3 MENU</Label6></Plate6></In></Center>
</>) },
  { from: 834.77, to: 839.13, back: null, el: (<>
<LiveSeq dir="t20live" dur={4.36} src="TODAY · JULY 2024" clips={[{ f: "md-patty", len: 3.0 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>OWNERS BUILT THEIR OWN CHEAP BUNDLES</Label6></Plate6></In></Center>
</>) },
  { from: 839.13, to: 846.31, back: null, el: (<>
<LiveSeq dir="t20live" dur={7.18} src="TODAY · JULY 2024" clips={[{ f: "md-drive", len: 3.0 }, { f: "md-sign24", len: 3.0, at: 3.6 }]} /><Center x={960} y={150}><In at={2.98} out={4.22} from="fade"><Plate6 at={2.98}><Label6 at={2.98-0.5} size={48} color={C6.accent}>SEPT · OCT: SALES BACK UP</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.22} from="fade"><Plate6 at={4.22}><Label6 at={4.22-0.5} size={44} color={C6.accent}>LOWER PRICES → PEOPLE CAME BACK</Label6></Plate6></In></Center>
</>) },
  { from: 846.31, to: 847.95, back: null, el: (<>
<LiveSeq dir="t20live" dur={1.64} src="TODAY · JULY 2024" clips={[{ f: "md-nuggets", len: 3.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={50} color={C6.accent}>FUNNY HOW THAT WORKS</Label6></Plate6></In></Center>
</>) },
  { from: 847.95, to: 854.07, back: null, el: (<>
<LiveSeq dir="t20live" dur={6.12} src="TODAY · MARCH 2026" clips={[{ f: "m3-taco", len: 3.5 }]} /><Center x={960} y={150}><In at={2.36} from="fade"><Plate6 at={2.36}><Label6 at={2.36-0.5} size={46} color={C6.accent}>TACO BELL · 10 ITEMS · $3 OR LESS</Label6></Plate6></In></Center>
</>) },
  { from: 854.07, to: 858.75, back: null, el: (<>
<Evidence src="evidence/t20/nrn-tgi3.png" size={[2880, 1400]} dur={4.68} frame="screen" zoom={0.8} source="NATION'S RESTAURANT NEWS · 2026" url="nrn.com" />
</>) },
  { from: 858.75, to: 864.47, back: null, el: (<>
<LiveSeq dir="t20live" dur={5.72} src="TODAY · MARCH 2026" clips={[{ f: "m3-collage", len: 3.5 }]} /><Center x={960} y={150}><In at={2.54} out={4.18} from="fade"><Plate6 at={2.54}><Label6 at={2.54-0.5} size={42} color={C6.accent}>THEY DARED US TO LEAVE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.18} from="fade"><Plate6 at={4.18}><Label6 at={4.18-0.5} size={64} color={C6.accent}>WE LEFT</Label6></Plate6></In></Center>
</>) },
  { from: 864.47, to: 866.97, back: null, el: (<>
<LiveSeq dir="t20live" dur={2.5} src="TODAY · MARCH 2026" clips={[{ f: "m3-wendy", len: 4.5 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={48} color={C6.accent}>NOW THEY MAKE THE OFFERS</Label6></Plate6></In></Center>
</>) },
  { from: 866.97, to: 870.55, back: null, el: (<>
<LiveSeq dir="t20live" dur={3.58} src="TODAY · JULY 2024" clips={[{ f: "md-5deal", len: 3.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={56} color={C6.accent}>4 DEALS SINCE SUMMER 2024</Label6></Plate6></In></Center>
</>) },
  { from: 870.55, to: 876.31, back: null, el: (<>
<LiveSeq dir="t20live" dur={5.76} src="TODAY · MARCH 2026" clips={[{ f: "m3-fries", len: 3.0 }]} /><Center x={960} y={820}><In at={4.3} from="fade"><Plate6 at={4.3}><Label6 at={4.3-0.5} size={44} color={C6.accent}>IT ISN'T LEADING · IT'S CHASING</Label6></Plate6></In></Center>
</>) },
  { from: 876.31, to: 883.47, back: null, el: (<>
<LiveSeq dir="t20live" dur={7.16} src="CHILI'S TV AD" clips={[{ f: "c3-chips", len: 3.0 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>ONE CHAIN DIDN'T PANIC</Label6></Plate6></In></Center>
</>) },
  { from: 883.47, to: 884.93, tag: [7, "The Exception", true], hard: true, back: null, el: (<>
<LiveSeq dir="t20live" dur={1.46} src="CHILI'S TV AD" clips={[{ f: "ca-crispy", len: 3.0 }]} />
</>) },
  { from: 884.93, to: 895.63, back: null, el: (<>
<LiveSeq dir="t20live" dur={10.7} src="CHILI'S TV AD" clips={[{ f: "ca-3forme", len: 3.5 }, { f: "ca-price", len: 3.0, at: 4.26 }]} /><Center x={960} y={880}><In at={4.26} from="fade"><Plate6 at={4.26}><Label6 at={4.26-0.5} size={34} color={C6.accent}>MAIN · FRIES · BOTTOMLESS CHIPS & SALSA · REFILLED DRINK</Label6></Plate6></In></Center>
</>) },
  { from: 895.63, to: 903.59, back: null, el: (<>
<Evidence src="evidence/t20/brinker.png" size={[2880, 1800]} dur={7.96} frame="screen" zoom={0.8} source="BRINKER INTERNATIONAL · APR 14, 2026" url="investors.brinker.com" /><Center x={960} y={900}><In at={1.76} from="fade"><Plate6 at={1.76}><Label6 at={1.76-0.5} size={44} color={C6.accent}>“RIVALS AND OFTEN BEATS THE DRIVE-THRU”</Label6></Plate6></In></Center>
</>) },
  { from: 903.59, to: 911.03, back: null, el: (<>
<LiveSeq dir="t20live" dur={7.44} src="CHILI'S TV AD" clips={[{ f: "c3-burger", len: 4.0 }, { f: "c3-price", len: 4.0, at: 3.88 }]} /><Center x={960} y={150}><In at={1.58} out={3.88} from="fade"><Plate6 at={1.58}><Label6 at={1.58-0.5} size={42} color={C6.accent}>ON THE MENU · EVERY DAY</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.88} from="fade"><Plate6 at={3.88}><Label6 at={3.88-0.5} size={42} color={C6.accent}>NO APP · NO WAITING FOR TUESDAY</Label6></Plate6></In></Center>
</>) },
  { from: 911.03, to: 921.37, back: null, el: (<>
<LiveSeq dir="t20live" dur={10.34} src="CHILI'S TV AD" clips={[{ f: "ca-chips", len: 3.0 }]} /><Center y={440}><BigNum at={3.84} size={200} color={C6.accent} label="MORE CUSTOMERS THAN IN 2017 · ANALYST ESTIMATE">+17%</BigNum></Center><Source6 at={3.84}>Wall Street analyst estimate</Source6>
</>) },
  { from: 921.37, to: 928.23, back: null, el: (<>
<Evidence src="evidence/t20/nrn-chilis.png" size={[2880, 1400]} dur={6.86} frame="screen" marks={[{ x: 404, y: 647, w: 40, h: 48, at: 1.22 }]} zoom={0.8} source="NATION'S RESTAURANT NEWS · OCT 28, 2026" url="nrn.com" />
</>) },
  { from: 928.23, to: 933.21, back: null, el: (<>
<LiveSeq dir="t20live" dur={4.98} src="CHILI'S TV AD" clips={[{ f: "ca-chicken", len: 3.0 }]} /><Center x={960} y={150}><In at={3.14} from="fade"><Plate6 at={3.14}><Label6 at={3.14-0.5} size={50} color={C6.accent}>IT KEPT LASTING</Label6></Plate6></In></Center>
</>) },
  { from: 933.21, to: 939.77, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.05} text="The weak get weaker and strong get stronger." who="KEVIN HOCHMAN · CEO, CHILI'S" src="NATION'S RESTAURANT NEWS" w={1300} /></Center></Drift>
</>) },
  { from: 939.77, to: 950.27, back: null, el: (<>
<LiveSeq dir="t20live" dur={10.5} src="CBS NEWS · FILE" clips={[{ f: "th-veg", len: 3.8 }, { f: "th-line", len: 2.1, at: 4.04 }, { f: "th-toast", len: 2.6, at: 6.36 }]} /><Center x={960} y={150}><In at={4.04} out={6.36} from="fade"><Plate6 at={4.04}><Label6 at={4.04-0.5} size={46} color={C6.accent}>THEY QUIT BEING OVERCHARGED</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.36} from="fade"><Plate6 at={6.36}><Label6 at={6.36-0.5} size={42} color={C6.accent}>A FAIR PRICE + A BOOTH = THEY SHOW UP</Label6></Plate6></In></Center>
</>) },
  { from: 950.27, to: 956.05, back: null, el: (<>
<LiveSeq dir="t20live" dur={5.78} src="CHILI'S TV AD" clips={[{ f: "c3-chips", len: 3.0 }]} /><Center x={960} y={150}><In at={3.36} from="fade"><Plate6 at={3.36}><Label6 at={3.36-0.5} size={46} color={C6.accent}>IT FIGURED OUT WE CAN COUNT</Label6></Plate6></In></Center>
</>) },
  { from: 956.05, to: 970.77, tag: [8, "The Answer", true], hard: true, back: null, el: (<>
<LiveSeq dir="t20live" dur={14.72} src="NEWS 5 CLEVELAND · DEC 10, 2026" clips={[{ f: "mf-ext", len: 3.0 }, { f: "mf-int", len: 4.0, at: 4.06 }, { f: "mf-int3", len: 4.0, at: 9.2 }, { f: "mf-door", len: 3.0, at: 11.5 }]} /><Center x={960} y={150}><In at={0.2} out={4.06} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>NOT EVERY EMPTY ROOM IS A GREEDY ONE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.06} out={11.5} from="fade"><Plate6 at={4.06}><Label6 at={4.06-0.5} size={40} color={C6.accent}>PROOF PUBLIC HOUSE · CLEVELAND · 6 MONTHS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={11.5} from="fade"><Plate6 at={11.5}><Label6 at={11.5-0.5} size={52} color={C6.accent}>CLOSES DECEMBER 23</Label6></Plate6></In></Center>
</>) },
  { from: 970.77, to: 974.72, back: null, el: (<>
<LiveClip file="broll/t20live/mf-quote.mp4" from={0} dur={3.95} vol={1.0} whoAt={0.2} who="MATT FISH" role="OWNER · PROOF PUBLIC HOUSE" src="NEWS 5 CLEVELAND" />
</>) },
  { from: 974.72, to: 979.34, back: null, el: (<>
<LiveSeq dir="t20live" dur={4.62} src="NEWS 5 CLEVELAND · DEC 10, 2026" clips={[{ f: "mf-hall", len: 5.0 }, { f: "mf-int2", len: 4.0, at: 2.6 }]} /><Center x={960} y={150}><In at={2.6} from="fade"><Plate6 at={2.6}><Label6 at={2.6-0.5} size={46} color={C6.accent}>THE SUBURBS STAYED HOME</Label6></Plate6></In></Center>
</>) },
  { from: 979.34, to: 993.02, back: (<><Stock6 n={49} dur={13.68} dim={0} graphics={true} />
<Stock6 n={45} from={11.4} dur={13.68} dim={0} graphics={true} /></>), el: (<>
<Center y={440}><BigNum at={8.86} size={220} color={C6.accent} label="FOOD COSTS · LABOR COSTS · EACH · 5 YEARS">≈ +35%</BigNum></Center><Source6 at={8.86}>National Restaurant Association</Source6>
</>) },
  { from: 993.02, to: 1003.14, back: (<><Stock6 n={39} dur={10.12} dim={0} graphics={true} />
<Stock6 n={43} from={6.26} dur={10.12} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={6.26} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>THE BIG CHAINS HAD A CHOICE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.26} from="fade"><Plate6 at={6.26}><Label6 at={6.26-0.5} size={52} color={C6.accent}>PRICE UP · PLATE DOWN</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 1003.14, to: 1006.52, back: null, el: (<>
<LiveSeq dir="t20live" dur={3.38} src="WFAA · 2024 · FILE" clips={[{ f: "rl-bldg", len: 4.5 }]} /><Center x={960} y={150}><In at={2.1} from="fade"><Plate6 at={2.1}><Label6 at={2.1-0.5} size={50} color={C6.accent}>…OUT OF HABIT</Label6></Plate6></In></Center>
</>) },
  { from: 1006.52, to: 1018.52, back: (<><Stock6 n={29} dur={12.0} dim={0} graphics={true} />
<Stock6 n={48} from={5.22} dur={12.0} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.96} out={5.22} from="fade"><Plate6 at={2.96}><Label6 at={2.96-0.5} size={42} color={C6.accent}>HABIT HAS A LIMIT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.22} from="fade"><Plate6 at={5.22}><Label6 at={5.22-0.5} size={44} color={C6.accent}>A GROWING CHECK · A SHRINKING PLATE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 1018.52, to: 1026.62, back: (<><Stock6 n={17} dur={8.1} dim={0} graphics={true} />
<Stock6 n={8} from={4.88} dur={8.1} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.76} out={4.88} from="fade"><Plate6 at={2.76}><Label6 at={2.76-0.5} size={44} color={C6.accent}>WE JUST STAYED HOME ON A TUESDAY</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.88} from="fade"><Plate6 at={4.88}><Label6 at={4.88-0.5} size={42} color={C6.accent}>AND THE NEXT TUESDAY</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 1026.62, to: 1031.9, back: (<><Stock6 n={2} dur={5.28} dim={0} graphics={true} />
<Stock6 n={34} from={1.9} dur={5.28} dim={0} graphics={true} />
<Stock6 n={52} from={3.6} dur={5.28} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.05} out={1.9} from="fade"><Plate6 at={0.05}><Label6 at={0.05-0.5} size={42} color={C6.accent}>ELLEN · THE APRON</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.9} out={3.6} from="fade"><Plate6 at={1.9}><Label6 at={1.9-0.5} size={42} color={C6.accent}>ANNIKA · THE MATH</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.6} from="fade"><Plate6 at={3.6}><Label6 at={3.6-0.5} size={42} color={C6.accent}>ROBERT · THE SOUP</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 1031.9, to: 1038.12, back: (<><Stock6 n={9} dur={6.22} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.26} from="fade"><Plate6 at={3.26}><Label6 at={3.26-0.5} size={44} color={C6.accent}>QUIETLY · WITHOUT TELLING ANYBODY</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 1038.12, to: 1045.66, back: null, el: (<>
<LiveSeq dir="t20live" dur={7.54} src="TODAY · MARCH 2026" clips={[{ f: "m3-sign", len: 4.0 }, { f: "m3-food", len: 4.0, at: 3.8 }]} /><Center x={960} y={150}><In at={3.8} from="fade"><Plate6 at={3.8}><Label6 at={3.8-0.5} size={48} color={C6.accent}>$3.50 BUNDLES · TO GET US BACK</Label6></Plate6></In></Center>
</>) },
  { from: 1045.66, to: 1050.14, back: null, el: (<>
<LiveSeq dir="t20live" dur={4.48} src="TODAY · JULY 2024" clips={[{ f: "md-kitchen", len: 3.0 }]} /><Center x={960} y={150}><In at={0.05} out={1.98} from="fade"><Plate6 at={0.05}><Label6 at={0.05-0.5} size={60} color={C6.accent}>WE SAID NO</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.98} from="fade"><Plate6 at={1.98}><Label6 at={1.98-0.5} size={50} color={C6.accent}>NOW THEY'RE CUTTING PRICES</Label6></Plate6></In></Center>
</>) },
  { from: 1050.14, to: 1055.46, back: (<><Stock6 n={19} dur={5.32} dim={0.6} graphics={true} /></>), el: (<>
<Center y={420}><Words text="A price is just a question." at={0.05} size={92} maxW={1500} hl={[]} /></Center><Center y={620}><In at={2.16} from="fade"><Words text="Millions of us finally answered it." at={2.16} size={80} hl={["answered"]} /></In></Center>
</>) },
  { from: 1055.46, to: 1063.78, back: null, el: (<>
<LiveSeq dir="t20live" dur={8.32} src="CHILI'S TV AD" clips={[{ f: "ca-chicken", len: 3.0 }, { f: "ca-chips", len: 3.0, at: 3.5 }]} /><Center x={960} y={150}><In at={0.1} out={1.92} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={42} color={C6.accent}>RESTAURANTS AREN'T DYING</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.92} out={3.5} from="fade"><Plate6 at={1.92}><Label6 at={1.92-0.5} size={42} color={C6.accent}>THE GOOD ONES ARE FULL</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.5} from="fade"><Plate6 at={3.5}><Label6 at={3.5-0.5} size={36} color={C6.accent}>A NIGHT OUT · A BOOTH · SOMEONE ELSE DOES THE DISHES</Label6></Plate6></In></Center>
</>) },
  { from: 1063.78, to: 1071.1, back: (<><Stock6 n={51} dur={7.32} dim={0} graphics={true} />
<Stock6 n={8} from={4.68} dur={7.32} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={4.68} from="fade"><Plate6 at={4.68}><Label6 at={4.68-0.5} size={40} color={C6.accent}>DOING THE JOB A RESTAURANT USED TO DO</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 1071.1, to: 1078.02, back: (<><Stock6 n={6} dur={6.92} dim={0.6} graphics={true} /></>), el: (<>
<Center y={420}><Words text="When did you last eat at a sit-down chain?" at={0.1} size={84} maxW={1500} hl={["last"]} /></Center><Center y={640}><In at={5.1} from="fade"><Words text="Was it worth the money?" at={5.1} size={70} /></In></Center>
</>) },
  { from: 1078.02, to: 1093.02, back: (<><Stock6 n={9} dur={15.0} dim={0.35} graphics={true} />
<Stock6 n={51} from={5.56} dur={15.0} dim={0.35} graphics={true} /></>), el: (<>
<Subscribe6 at={2.56} /><Center x={960} y={150}><In at={0.2} out={2.56} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>NOT THE ONLY CHAINS THAT LET US DOWN</Label6></Plate6></In></Center><Center x={960} y={880}><In at={5.56} from="fade"><Plate6 at={5.56}><Label6 at={5.56-0.5} size={38} color={C6.accent}>ON A TV? SELECT “SUBSCRIBE” WITH YOUR REMOTE</Label6></Plate6></In></Center>
</>) },
];

// звуковые эффекты — только на смысловые события (секунды ролика)
const SFX: [number, string, number][] = [[9.68, "ep06-pop", 0.25], [24.4, "ep06-stamp", 0.3], [34.64, "ep06-kaching", 0.25], [38.28, "ep06-stamp", 0.3], [57.81, "ep06-whoosh", 0.2], [68.36, "ep06-pop", 0.25], [76.72, "ep06-pop", 0.25], [141.04, "ep06-pop", 0.25], [161.5, "ep06-pop", 0.25], [175.1, "ep06-pop", 0.25], [193.91, "ep06-whoosh", 0.2], [208.96, "ep06-kaching", 0.25], [239.0, "ep06-pop", 0.25], [242.76, "ep06-pop", 0.25], [270.98, "ep06-kaching", 0.25], [288.0, "ep06-pop", 0.25], [308.64, "thud", 0.3], [313.34, "ep06-kaching", 0.25], [320.24, "ep06-pop", 0.25], [323.75, "impact", 0.35], [364.36, "ep06-pop", 0.25], [394.61, "ep06-whoosh", 0.2], [418.04, "ep06-stamp", 0.3], [447.24, "ep06-stamp", 0.3], [467.96, "impact", 0.35], [494.1, "ep06-stamp", 0.3], [504.29, "ep06-whoosh", 0.2], [534.56, "ep06-stamp", 0.3], [545.34, "ep06-pop", 0.25], [610.07, "ep06-stamp", 0.3], [629.56, "ep06-whoosh", 0.2], [648.41, "ep06-pop", 0.25], [687.01, "ep06-pop", 0.25], [699.56, "thud", 0.3], [732.16, "ep06-whoosh", 0.2], [748.37, "impact", 0.35], [824.63, "ep06-kaching", 0.25], [830.63, "ep06-scratch", 0.3], [842.11, "ep06-pop", 0.25], [862.93, "thud", 0.3], [867.07, "impact", 0.35], [883.52, "ep06-whoosh", 0.2], [887.37, "ep06-kaching", 0.25], [914.87, "ep06-pop", 0.25], [956.1, "ep06-whoosh", 0.2], [988.2, "ep06-pop", 0.25], [1041.92, "ep06-kaching", 0.25], [1050.19, "impact", 0.3], [1071.2, "click", 0.3]];

export const T20Restaurants: React.FC = () => {
  const { fps } = useVideoConfig();
  setClips(CLIP_FN); // свой набор стоков при каждом рендере: в общем Root последним грузится чужой ролик
  return (
    <AbsoluteFill translate="no" className="notranslate" style={{ backgroundColor: C6.bgDeep }}>
      <Bg6 />
      <Sequence from={0}><Audio src={staticFile("audio/t20-voiceover.mp3")} startFrom={0} endAt={29123} volume={0.9} /></Sequence>
      <Sequence from={29242}><Audio src={staticFile("audio/t20-voiceover.mp3")} startFrom={29216} volume={0.9} /></Sequence>
      <Sequence from={0} durationInFrames={1751}><Audio src={staticFile("audio/t04/music-c0-open.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 0, [29113, 29128, 29237, 29252], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.075 * interpolate(f, [0, 30, 1721, 1751], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={1715} durationInFrames={4119}><Audio src={staticFile("audio/t05/music-c2-history.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 1715, [29113, 29128, 29237, 29252], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.08 * interpolate(f, [0, 30, 4089, 4119], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={5798} durationInFrames={6057}><Audio src={staticFile("audio/t08/fact-or-friction.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 5798, [29113, 29128, 29237, 29252], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.075 * interpolate(f, [0, 30, 6027, 6057], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={11819} durationInFrames={3326}><Audio src={staticFile("audio/t08/shady-guise.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 11819, [29113, 29128, 29237, 29252], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.075 * interpolate(f, [0, 30, 3296, 3326], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={15109} durationInFrames={3794}><Audio src={staticFile("audio/t08/night-falls.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 15109, [29113, 29128, 29237, 29252], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.075 * interpolate(f, [0, 30, 3764, 3794], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={18867} durationInFrames={3114}><Audio src={staticFile("audio/t08/system-corruption.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 18867, [29113, 29128, 29237, 29252], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.075 * interpolate(f, [0, 30, 3084, 3114], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={21945} durationInFrames={4577}><Audio src={staticFile("audio/t05/music-c5-how.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 21945, [29113, 29128, 29237, 29252], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.08 * interpolate(f, [0, 30, 4547, 4577], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={26486} durationInFrames={2213}><Audio src={staticFile("audio/t12/music-c6-back.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 26486, [29113, 29128, 29237, 29252], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.08 * interpolate(f, [0, 30, 2183, 2213], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={28664} durationInFrames={4127}><Audio src={staticFile("audio/t05/music-c2-history.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 28664, [29113, 29128, 29237, 29252], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.075 * interpolate(f, [0, 30, 4097, 4127], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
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
