import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig, interpolate } from "remotion";
import { Bg6, BigNum, Bug6, C6, Center, ChapterTag, In, Label6, Scene6, setClips, Source6, Stamp, Stock6, Subscribe6, Plate6, Words } from "../brand/hm6";
import { ETag, PaperTag, PhoneEntry, PatentFlow, TwoPhones, LetterStack, MathLines, PromisePair } from "../brand/t16";
import { LiveClip, PaperQuote } from "../brand/t14";
import { TagPair } from "../brand/t12";
import { ViewCount } from "../brand/t10";
import { ShelfVsRegister, Drift } from "../brand/t03";
import { Evidence, ArchiveFx } from "../brand/evidence";

// ===================================================================
// T16Walmart — сгенерировано cloud/gen/build.py из плана cloud/gen/t16.py и пословной расшифровки.
// Не править руками: правки — в плане сцен, потом заново build.py.
// ===================================================================
export const T16WALMART_DURATION_SEC = 567.86;
const CLIPS: Record<number, string> = {"1": "01-s-walmart-entry", "2": "02-s-store-aisle", "3": "03-s-meat-aisle", "4": "04-s-meat", "5": "05-s-paper-tag", "6": "06-s-handsign", "7": "07-s-pump-digits", "8": "08-s-cart-pov", "9": "09-s-cart-timelapse", "10": "10-s-woman-cart", "11": "11-s-woman-shelf", "12": "12-s-clerk", "13": "13-s-warehouse", "14": "14-s-elderly-shop", "15": "15-s-elderly-list", "16": "16-s-elderly-bills", "17": "17-s-elderly-news", "18": "18-s-elderly-breakfast", "19": "19-s-selfcheck", "20": "20-s-cashier", "21": "21-s-senior-cashier", "22": "22-s-receipts", "23": "23-s-store-evening", "24": "24-s-bbq", "25": "25-s-burgers", "26": "26-s-office", "27": "27-s-office2", "28": "28-s-server", "29": "29-s-cables", "30": "30-s-phone-type", "31": "31-s-phone-photo", "32": "32-s-phone-calc", "33": "33-s-calc", "34": "34-s-phone-list", "35": "35-s-delivery-check", "36": "36-s-delivery-door", "37": "37-s-delivery-unpack", "38": "38-s-chart", "39": "39-s-chart2", "40": "40-s-cart-night", "41": "41-s-elderly-lot", "42": "42-s-elderly-store", "43": "43-s-man-product", "44": "44-s-crowd", "45": "45-s-aisle2", "46": "46-s-frozen", "47": "47-s-fruit", "48": "48-s-basket", "49": "49-s-clerk-elderly", "50": "50-s-aisle3", "51": "51-s-lot-cart", "52": "52-p-walmart-staunton", "53": "53-p-walmart-yucca", "54": "54-p-walmart-hq-old", "55": "55-p-walmart-hq", "56": "56-p-walmart-hq-new", "57": "57-p-walton-bush", "58": "58-p-esl-spice", "59": "59-p-digital-displays", "60": "60-p-wendys", "61": "61-p-burger-king", "62": "62-p-safeway", "63": "63-p-safeway-seattle", "64": "64-p-sherrill", "65": "65-p-furner", "66": "66-p-rema-produce", "67": "67-p-rema-store", "68": "68-p-nj-statehouse"};
const LENS: Record<number, number> = {"1": 6.8, "2": 6.5, "3": 12.0, "4": 8.6, "5": 12.0, "6": 12.0, "7": 12.0, "8": 12.0, "9": 12.0, "10": 12.0, "11": 6.27, "12": 9.13, "13": 12.0, "14": 7.67, "15": 12.0, "16": 10.93, "17": 12.0, "18": 10.93, "19": 12.0, "20": 8.43, "21": 11.97, "22": 9.0, "23": 12.0, "24": 9.2, "25": 7.93, "26": 12.0, "27": 12.0, "28": 12.0, "29": 12.0, "30": 10.97, "31": 12.0, "32": 12.0, "33": 11.2, "34": 8.53, "35": 11.27, "36": 8.03, "37": 12.0, "38": 12.0, "39": 11.97, "40": 12.0, "41": 12.0, "42": 10.23, "43": 11.23, "44": 11.37, "45": 12.0, "46": 12.0, "47": 12.0, "48": 5.27, "49": 10.73, "50": 12.0, "51": 12.0, "52": 12.0, "53": 12.0, "54": 12.0, "55": 12.0, "56": 12.0, "57": 12.0, "58": 12.0, "59": 12.0, "60": 12.0, "61": 12.0, "62": 12.0, "63": 12.0, "64": 12.0, "65": 12.0, "66": 12.0, "67": 12.0, "68": 12.0};
const CLIP_FN = (n: number) => ({ src: staticFile(`broll/t16/${CLIPS[n]}.mp4`), len: LENS[n] ?? 10 });
setClips(CLIP_FN);

type Beat = { from: number; to: number; tag?: [number, string, boolean]; hard?: boolean; cut?: boolean; back: React.ReactNode; el: React.ReactNode };
const BEATS: Beat[] = [
  { from: 0.0, to: 3.82, back: null, el: (<>
<LiveClip file="broll/t16live/vu-paper.mp4" from={0} dur={2.0} vol={0.0} whoAt={0.4} src="VUSION · WALMART STORE VIDEO, 2025" /><Center x={960} y={150}><In at={1.32} from="fade"><Plate6 at={1.32}><Label6 at={1.32} size={40} color={C6.accent}>PAPER PRICE TAGS · COMING OFF</Label6></Plate6></In></Center>
</>) },
  { from: 3.82, to: 5.48, back: null, el: (<>
<LiveClip file="broll/t16live/vu-digital.mp4" from={0} dur={4.0} vol={0.0} whoAt={0.4} src="VUSION · WALMART STORE VIDEO, 2025" /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={44} color={C6.accent}>EVERY U.S. WALMART</Label6></Plate6></In></Center>
</>) },
  { from: 5.48, to: 13.74, back: null, el: (<>
<Drift><Center x={960} y={470}><ETag at={0.05} price="$4.98" item="Great Value Eggs · 12 ct" unit="41.5¢ per egg" w={760} seq={[{ t: 3.9, price: "$5.12" }, { t: 6.96, price: "$4.76" }]} /></Center><Center x={960} y={900}><In at={5.0} from="fade"><Plate6 at={5.0}><Label6 at={5.0} size={40} color={C6.accent}>100,000+ ITEMS · UPDATED WITHIN MINUTES</Label6></Plate6></In></Center><Source6 at={0.4}>Walmart · NewsNation, Dec 2026 · illustration</Source6></Drift>
</>) },
  { from: 13.74, to: 18.94, back: (<><Stock6 n={50} dur={5.2} dim={0} graphics={true} />
<Stock6 n={8} from={2.8} dur={5.2} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.8} from="fade"><Plate6 at={2.8}><Label6 at={2.8} size={42} color={C6.accent}>IT CAN CHANGE WHILE YOU STAND THERE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 18.94, to: 25.82, back: (<><Stock6 n={65} dur={6.88} dim={0} graphics={true} />
<Stock6 n={27} from={5.3} dur={6.88} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={930}><In at={4.4} from="fade"><Plate6 at={4.4}><Label6 at={4.4} size={40} color={C6.accent}>JOHN FURNER · WALMART CEO</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons, CC BY 4.0</Source6>
</>) },
  { from: 25.82, to: 32.02, back: null, el: (<>
<Evidence src="evidence/t16/fox13-furner.png" size={[2880, 1800]} dur={6.2} frame="screen" marks={[{ x: 960, y: 1360, w: 380, h: 48, at: 1.96 }]} zoom={0.75} source="FOX 13 · SEPT 2026" url="fox13news.com" />
</>) },
  { from: 32.02, to: 37.68, back: null, el: (<>
<Drift><Center x={960} y={470}><PaperTag at={0.05} price="$4.98" item="Eggs · 1 dozen" w={640} /></Center><Center x={960} y={880}><In at={1.96} from="fade"><Plate6 at={1.96}><Label6 at={1.96} size={38} color={C6.accent}>NOBODY ASKED A PAPER TAG TO PROMISE ANYTHING</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 37.68, to: 42.58, back: null, el: (<>
<Evidence src="evidence/t16/ufcw-poll.png" size={[1700, 2200]} dur={4.9} frame="screen" zoom={0.6} source="GBAO FOR UFCW · MAY 2026" url="ufcw.org" />
</>) },
  { from: 42.58, to: 46.12, back: (<><Stock6 n={21} dur={3.54} dim={0.6} graphics={true} /></>), el: (<>
<Center y={420}><BigNum at={0.1} size={190} color={C6.accent} label="VOTERS BACK BANNING THESE TAGS">2 OUT OF 3</BigNum></Center><Source6 at={0.4}>GBAO poll for UFCW · 1,000 voters · May 2026</Source6>
</>) },
  { from: 46.12, to: 48.7, back: (<><Stock6 n={68} dur={2.58} dim={0} graphics={true} /></>), el: (<>
<Center x={1340} y={700}><Stamp at={1.16} text="NEW TAGS: FROZEN" size={66} /></Center><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={44} color={C6.accent}>NEW JERSEY</Label6></Plate6></In></Center><Source6 at={0.3}>NJ State House (Wikimedia, CC BY-SA 3.0)</Source6>
</>) },
  { from: 48.7, to: 52.98, back: (<><Stock6 n={46} dur={4.28} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.08} from="fade"><Plate6 at={3.08}><Label6 at={3.08} size={42} color={C6.accent}>SOMEWHERE ELSE, IT ALREADY HAPPENED</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 52.98, to: 59.48, back: null, el: (<>
<Drift><Center y={560}><TwoPhones at={0.05} a="$114.34" b="$123.93" bAt={1.98} diff="ALMOST $10 APART" diffAt={4.2} head="SAME GROCERIES · SAME STORE · SAME TIME" /></Center><Source6 at={0.4}>Consumer Reports · Groundwork Collaborative · Dec 2025</Source6></Drift>
</>) },
  { from: 59.48, to: 60.66, back: (<><Stock6 n={9} dur={1.18} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 60.66, to: 66.8, back: (<><Stock6 n={53} dur={6.14} dim={0} graphics={true} />
<Stock6 n={1} from={4.36} dur={6.14} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.accent}>NORTH BERGEN, N.J. · A WALMART SUPERCENTER</Label6></Plate6></In></Center><Source6 at={0.3}>File photo: Walmart Supercenter (Wikimedia, CC BY-SA 4.0) · Fortune / Retail Brew, Sept 2026</Source6>
</>) },
  { from: 66.8, to: 73.42, back: (<><Stock6 n={2} dur={6.62} dim={0} graphics={true} />
<Stock6 n={30} from={2.78} dur={6.62} dim={0} graphics={true} />
<Stock6 n={24} from={4.34} dur={6.62} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={5.32} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.accent}>VICTOR LOPEZ, 21 · TEAM LEADER</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.32} from="fade"><Plate6 at={5.32}><Label6 at={5.32} size={42} color={C6.accent}>A BOTTLE OF BARBECUE SAUCE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 73.42, to: 79.82, back: null, el: (<>
<Drift><Center x={620} y={540}><PhoneEntry at={0.05} item="BBQ sauce" typed="$10.00" typeAt={1.76} rejectAt={4.58} /></Center><Center x={1380} y={480}><ETag at={0.4} price="SAME" item="Barbecue sauce" unit="" w={640} /></Center><Center x={1380} y={780}><In at={3.02} out={4.58} from="fade"><Plate6 at={3.02}><Label6 at={3.02} size={46} color={C6.loss}>ALMOST TRIPLE</Label6></Plate6></In></Center><Center x={1380} y={780}><In at={4.58} from="fade"><Plate6 at={4.58}><Label6 at={4.58} size={40} color={C6.accent}>THE SHELF TAG DIDN'T MOVE</Label6></Plate6></In></Center><Source6 at={0.4}>Fortune / Retail Brew, Sept 15, 2026 · recreated</Source6></Drift>
</>) },
  { from: 79.82, to: 84.32, back: null, el: (<>
<LiveClip file="broll/t16live/vu-update.mp4" from={0} dur={3.5} vol={0.0} whoAt={0.4} src="VUSION · WALMART STORE VIDEO, 2025" /><Center x={960} y={150}><In at={1.02} from="fade"><Plate6 at={1.02}><Label6 at={1.02} size={42} color={C6.accent}>STORES CAN'T PUSH A PRICE UP</Label6></Plate6></In></Center>
</>) },
  { from: 84.32, to: 89.74, back: null, el: (<>
<Drift><Center y={500}><PaperQuote at={0.05} text="We can only take prices down in the store." who="KYLE BOYD, STORE MANAGER" src="FORTUNE / RETAIL BREW · SEPT 2026" /></Center></Drift>
</>) },
  { from: 89.74, to: 91.42, back: null, el: (<>
<Drift><Center y={470}><Words text="So who can?" at={0.05} size={150} maxW={1500} hl={["can?"]} /></Center></Drift>
</>) },
  { from: 91.42, to: 97.82, back: (<><Stock6 n={56} dur={6.4} dim={0} graphics={true} />
<Stock6 n={51} from={3.98} dur={6.4} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.52} out={3.98} from="fade"><Plate6 at={1.52}><Label6 at={1.52} size={42} color={C6.accent}>PRICE INCREASES: HEADQUARTERS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.98} from="fade"><Plate6 at={3.98}><Label6 at={3.98} size={42} color={C6.accent}>“USUALLY OUTSIDE SHOPPING HOURS”</Label6></Plate6></In></Center><Source6 at={0.3}>Walmart Home Office (Wikimedia, CC0) · Fortune</Source6>
</>) },
  { from: 97.82, to: 103.16, back: (<><Stock6 n={54} dur={5.34} dim={0.75} graphics={true} /></>), el: (<>
<Center y={470}><In at={0.05} out={1.2} from="fade"><Words text="Usually." at={0.05} size={200} hl={["Usually."]} /></In></Center><Center x={960} y={150}><In at={3.48} from="fade"><Plate6 at={3.48}><Label6 at={3.48} size={44} color={C6.accent}>THE STORE CAN'T. BENTONVILLE CAN.</Label6></Plate6></In></Center><Source6 at={1.2}>Walmart Home Office, Bentonville (Wikimedia, CC BY 2.0)</Source6>
</>) },
  { from: 103.16, to: 110.76, back: (<><Stock6 n={6} dur={7.6} dim={0.5} graphics={true} /></>), el: (<>
<Center y={470}><TagPair a={{ price: "~2 DAYS", year: "PAPER TAGS", sub: "A WORKER'S WEEK" }} b={{ price: "~2 MIN", year: "DIGITAL TAGS", sub: "WALMART SAYS", at: 6.1 }} /></Center><Source6 at={0.4}>Reuters · Walmart</Source6>
</>) },
  { from: 110.76, to: 114.88, back: (<><Stock6 n={40} dur={4.12} dim={0} graphics={true} />
<Stock6 n={46} from={2.0} dur={4.12} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 114.88, to: 121.8, back: null, el: (<>
<Drift><Center x={960} y={470}><ETag at={0.05} price="$4.98" item="Eggs · 1 dozen" unit="" w={760} seq={[{ t: 1.4, price: "$5.12" }, { t: 2.48, price: "$5.38" }, { t: 5.26, price: "$5.64" }]} /></Center><Center x={960} y={880}><In at={5.26} from="fade"><Plate6 at={5.26}><Label6 at={5.26} size={44} color={C6.accent}>CHEAP. FAST. TEMPTING.</Label6></Plate6></In></Center><Source6 at={0.4}>Illustration</Source6></Drift>
</>) },
  { from: 121.8, to: 125.7, back: (<><Stock6 n={1} dur={3.9} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 125.7, to: 129.62, back: null, el: (<>
<LiveClip file="broll/t16live/sp-store.mp4" from={0} dur={4.0} vol={0.0} whoAt={0.3} who="SHE PREPARES" role="YOUTUBE · SEPT 2026" src="VIA YOUTUBE" />
</>) },
  { from: 129.62, to: 134.06, back: (<><Stock6 n={3} dur={4.44} dim={0} graphics={true} />
<Stock6 n={4} from={2.04} dur={4.44} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 134.06, to: 135.8, back: null, el: (<>
<LiveClip file="broll/t16live/lw-flash.mp4" from={0} dur={8.5} vol={0.0} whoAt={0.4} src="LOOK WHAT I FOUND! · YOUTUBE" />
</>) },
  { from: 135.8, to: 141.27, back: null, el: (<>
<LiveClip file="broll/t16live/vu-aisle.mp4" from={0} dur={3.0} vol={0.0} whoAt={0.4} src="VUSION · WALMART STORE VIDEO, 2025" /><Center x={960} y={150}><In at={2.12} from="fade"><Plate6 at={2.12}><Label6 at={2.12} size={42} color={C6.accent}>ALMOST THE WHOLE STORE</Label6></Plate6></In></Center>
</>) },
  { from: 141.27, to: 145.87, back: null, el: (<>
<LiveClip file="broll/t16live/sp-live.mp4" from={0} dur={4.6} vol={1.0} whoAt={0.2} who="SHE PREPARES" role="YOUTUBE · SEPT 2026" src="VIA YOUTUBE" />
</>) },
  { from: 145.87, to: 151.48, back: (<><Stock6 n={33} dur={5.61} dim={0} graphics={true} />
<Stock6 n={15} from={3.45} dur={5.61} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.69} from="fade"><Plate6 at={1.69}><Label6 at={1.69} size={40} color={C6.accent}>IF THE PRICE CAN MOVE, HOW DO YOU BUDGET?</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 151.48, to: 155.34, back: null, el: (<>
<Drift><Center y={480}><ViewCount at={0.1} to={4.5} label="VIEWS · AND COUNTING" /></Center><Source6 at={0.4}>YouTube · Sept 2026</Source6></Drift>
</>) },
  { from: 155.34, to: 160.06, back: (<><Stock6 n={17} dur={4.72} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.34} from="fade"><Plate6 at={2.34}><Label6 at={2.34} size={42} color={C6.accent}>WE'VE WATCHED THIS MOVIE BEFORE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 160.06, to: 168.5, back: (<><Stock6 n={60} dur={8.44} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={7.3} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={44} color={C6.accent}>FEB 2024 · WENDY'S</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.3} from="fade"><Plate6 at={7.3}><Label6 at={7.3} size={50} color={C6.accent}>“DYNAMIC PRICING”</Label6></Plate6></In></Center><Source6 at={0.3}>Wendy's, Groveton (Wikimedia, CC BY-SA 4.0) · Axios</Source6>
</>) },
  { from: 168.5, to: 173.88, back: null, el: (<>
<Evidence src="evidence/t16/fox5-wendys.png" size={[2880, 1800]} dur={5.38} frame="screen" marks={[{ x: 482, y: 592, w: 775, h: 164, at: 2.62 }]} zoom={0.8} source="FOX 5 ATLANTA · FEB 2024" url="fox5atlanta.com" />
</>) },
  { from: 173.88, to: 178.72, back: null, el: (<>
<Drift><Center y={500}><PaperQuote at={0.05} text="Wendy's will not implement surge pricing." who="WENDY'S STATEMENT" src="FEBRUARY 28, 2024" /></Center><Source6 at={0.4}>Axios · Fox 5 Atlanta</Source6></Drift>
</>) },
  { from: 178.72, to: 184.92, back: (<><Stock6 n={61} dur={6.2} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.98} from="fade"><Plate6 at={3.98}><Label6 at={3.98} size={52} color={C6.accent}>“NO URGE TO SURGE”</Label6></Plate6></In></Center><Source6 at={0.3}>Burger King, Houston (Wikimedia, CC BY 4.0) · NBC</Source6>
</>) },
  { from: 184.92, to: 191.44, back: (<><Stock6 n={14} dur={6.52} dim={0} graphics={true} />
<Stock6 n={9} from={3.82} dur={6.52} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.82} from="fade"><Plate6 at={3.82}><Label6 at={3.82} size={42} color={C6.accent}>AMERICANS KNEW HOW THAT STORY ENDS</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 191.44, to: 198.2, back: (<><Stock6 n={5} dur={6.76} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 198.2, to: 203.14, tag: [2, "The Paper Promise", true], hard: true, back: null, el: (<>
<Evidence src="evidence/t16/walmart-history.png" size={[2880, 1800]} dur={4.94} frame="screen" marks={[{ x: 1457, y: 653, w: 70, h: 46, at: 0.05 }]} zoom={0.7} source="WALMART · OUR HISTORY" url="corporate.walmart.com" />
</>) },
  { from: 203.14, to: 209.14, back: (<><Stock6 n={57} dur={6.0} dim={0} graphics={true} sepia />
<ArchiveFx /></>), el: (<>
<Center x={1300} y={930}><In at={1.68} from="fade"><Plate6 at={1.68}><Label6 at={1.68} size={36} color={C6.accent}>SAM WALTON (RIGHT) · PHOTO 1992</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.9} from="fade"><Plate6 at={3.9}><Label6 at={3.9} size={42} color={C6.accent}>1962 · WAL-MART DISCOUNT CITY</Label6></Plate6></In></Center><Source6 at={0.3}>Sam Walton with President Bush, 1992 (public domain) · Walmart history</Source6>
</>) },
  { from: 209.14, to: 215.68, back: null, el: (<>
<Drift><Center x={960} y={440}><PaperTag at={0.05} price="CHEAPER" item="The whole plan" w={720} /></Center><Center x={960} y={840}><In at={4.96} from="fade"><Plate6 at={4.96}><Label6 at={4.96} size={40} color={C6.accent}>SELL IT CHEAPER · MAKE IT UP ON VOLUME</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 215.68, to: 219.52, back: (<><Stock6 n={14} dur={3.84} dim={0} graphics={true} sepia />
<ArchiveFx /></>), el: (<>
<Center x={960} y={150}><In at={1.68} from="fade"><Plate6 at={1.68}><Label6 at={1.68} size={52} color={C6.accent}>“EVERYDAY LOW PRICES”</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 219.52, to: 222.98, back: (<><Stock6 n={47} dur={3.46} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.2} from="fade"><Plate6 at={2.2}><Label6 at={2.2} size={48} color={C6.accent}>THEY COULD SEE IT</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 222.98, to: 230.84, back: (<><Stock6 n={5} dur={7.86} dim={0.55} graphics={true} /></>), el: (<>
<Center x={960} y={760}><In at={2.58} out={4.9} from="fade"><Plate6 at={2.58}><Label6 at={2.58} size={40} color={C6.accent}>SAME NUMBER MORNING AND NIGHT</Label6></Plate6></In></Center><Center x={960} y={760}><In at={4.9} from="fade"><Plate6 at={4.9}><Label6 at={4.9} size={38} color={C6.accent}>SAME NUMBER FOR THE FARMER AND THE BANKER</Label6></Plate6></In></Center><Source6 at={0.4}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 230.84, to: 234.88, back: (<><Stock6 n={42} dur={4.04} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 234.88, to: 240.88, back: null, el: (<>
<Drift><Center y={330}><Words text="Never just a number." at={0.1} size={90} maxW={1500} hl={[]} /></Center><Center y={600}><Words text="A promise you could read with your own eyes." at={2.9} size={92} maxW={1500} hl={["promise", "eyes."]} /></Center></Drift>
</>) },
  { from: 240.88, to: 245.22, back: (<><Stock6 n={52} dur={4.34} dim={0.6} graphics={true} /></>), el: (<>
<Center y={420}><BigNum at={1.32} size={230} color={C6.accent} label="WALMART STORES IN THE U.S.">4,600+</BigNum></Center><Source6 at={0.3}>Walmart in Staunton, Va. (Wikimedia, CC BY-SA 2.0) · Inc.</Source6>
</>) },
  { from: 245.22, to: 251.02, back: (<><Stock6 n={47} dur={5.8} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.98} from="fade"><Plate6 at={2.98}><Label6 at={2.98} size={42} color={C6.accent}>NO LETTER FROM THE CEO NEEDED</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 251.02, to: 255.2, back: null, el: (<>
<LiveClip file="broll/t16live/vu-86.mp4" from={0} dur={2.8} vol={0.0} whoAt={0.4} src="VUSION · WALMART STORE VIDEO, 2025" />
</>) },
  { from: 255.2, to: 257.92, tag: [3, "The Upside", true], hard: true, back: (<><Stock6 n={12} dur={2.72} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={42} color={C6.accent}>TO BE FAIR · THE OLD WAY</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 257.92, to: 262.5, back: (<><Stock6 n={45} dur={4.58} dim={0.6} graphics={true} /></>), el: (<>
<Center y={420}><BigNum at={1.84} size={200} color={C6.accent} label="ITEMS IN A TYPICAL STORE">120,000+</BigNum></Center><Source6 at={0.4}>Retail Dive · Walmart</Source6>
</>) },
  { from: 262.5, to: 265.7, back: null, el: (<>
<Evidence src="evidence/t16/retaildive-esl.png" size={[2880, 1800]} dur={3.2} frame="screen" marks={[{ x: 1057, y: 604, w: 124, h: 42, at: 0.05 }]} zoom={0.8} source="RETAIL DIVE · 2024" url="retaildive.com" />
</>) },
  { from: 265.7, to: 270.9, back: (<><Stock6 n={49} dur={5.2} dim={0} graphics={true} />
<Stock6 n={13} from={2.58} dur={5.2} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 270.9, to: 275.42, back: null, el: (<>
<Drift><Center y={500}><ShelfVsRegister at={0.05} item="Orange juice" shelf="$3.98" reg="$4.48" regAt={2.36} note="EXAMPLE · ILLUSTRATION" /></Center></Drift>
</>) },
  { from: 275.42, to: 278.8, back: (<><Stock6 n={20} dur={3.38} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 278.8, to: 282.56, back: null, el: (<>
<LiveClip file="broll/t16live/vu-shelf.mp4" from={0} dur={4.0} vol={0.0} whoAt={0.4} src="VUSION · WALMART STORE VIDEO, 2025" /><Center x={960} y={150}><In at={1.92} from="fade"><Plate6 at={1.92}><Label6 at={1.92} size={42} color={C6.accent}>SHELF AND REGISTER MATCH</Label6></Plate6></In></Center>
</>) },
  { from: 282.56, to: 287.64, back: (<><Stock6 n={33} dur={5.08} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.82} from="fade"><Plate6 at={2.82}><Label6 at={2.82} size={40} color={C6.accent}>SAVES MONEY · SAVES WORK · A REAL REASON</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 287.64, to: 292.84, back: (<><Stock6 n={22} dur={5.2} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.0} from="fade"><Plate6 at={3.0}><Label6 at={3.0} size={42} color={C6.accent}>THEN WHY ARE PEOPLE NERVOUS?</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 292.84, to: 297.56, tag: [4, "The Twist", true], hard: true, back: null, el: (<>
<LiveClip file="broll/t16live/vu-digital.mp4" from={0} dur={4.0} vol={0.0} whoAt={0.4} src="VUSION · WALMART STORE VIDEO, 2025" /><Center x={960} y={880}><In at={3.56} from="fade"><Plate6 at={3.56}><Label6 at={3.56} size={46} color={C6.accent}>IT ISN'T THE SCREEN</Label6></Plate6></In></Center>
</>) },
  { from: 297.56, to: 302.16, back: null, el: (<>
<LiveClip file="broll/t16live/vu-scanner.mp4" from={0} dur={3.5} vol={0.0} whoAt={0.4} src="VUSION · WALMART STORE VIDEO, 2025" /><Center x={960} y={150}><In at={1.26} from="fade"><Plate6 at={1.26}><Label6 at={1.26} size={42} color={C6.accent}>NO CAMERA · IT JUST SHOWS A NUMBER</Label6></Plate6></In></Center>
</>) },
  { from: 302.16, to: 306.14, back: (<><Stock6 n={28} dur={3.98} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.86} from="fade"><Plate6 at={1.86}><Label6 at={1.86} size={46} color={C6.accent}>WHAT DECIDES THE NUMBER?</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 306.14, to: 309.38, back: null, el: (<>
<Evidence src="evidence/t16/paypers-patent.png" size={[2880, 1800]} dur={3.24} frame="screen" marks={[{ x: 631, y: 594, w: 104, h: 32, at: 1.44 }]} zoom={0.8} source="THE PAYPERS · 2026" url="thepaypers.com" />
</>) },
  { from: 309.38, to: 316.96, back: (<><Stock6 n={30} dur={7.58} dim={0} graphics={true} />
<Stock6 n={29} from={4.5} dur={7.58} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.58} out={4.5} from="fade"><Plate6 at={0.58}><Label6 at={0.58} size={42} color={C6.accent}>JAN 2026 · ONLINE MARKDOWNS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.5} from="fade"><Plate6 at={4.5}><Label6 at={4.5} size={44} color={C6.accent}>“DYNAMICALLY AND AUTOMATICALLY”</Label6></Plate6></In></Center><Source6 at={0.3}>U.S. patent, Jan 2026 · The Paypers</Source6>
</>) },
  { from: 316.96, to: 320.18, back: (<><Stock6 n={26} dur={3.22} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>MARCH 2026 · THE ONE PEOPLE NOTICED</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 320.18, to: 332.04, back: null, el: (<>
<Drift><Center y={560}><PatentFlow at={0.05} inputs={[{ text: "PURCHASE HISTORY", at: 3.8 }, { text: "PAYMENT METHOD", at: 4.78 }, { text: "CUSTOMER ID", at: 5.7 }]} outAt={10.12} /></Center><Source6 at={0.4}>U.S. patent, Mar 2026 · Fortune · simplified diagram</Source6></Drift>
</>) },
  { from: 332.04, to: 340.1, back: null, el: (<>
<Evidence src="evidence/t16/walmart-correct.png" size={[2880, 1800]} dur={8.06} frame="screen" marks={[{ x: 1409, y: 390, w: 808, h: 180, at: 0.64 }]} zoom={0.75} source="WALMART · OCT 2026" url="corporate.walmart.com" />
</>) },
  { from: 340.1, to: 342.96, back: (<><Stock6 n={36} dur={2.86} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.38} from="fade"><Plate6 at={1.38}><Label6 at={1.38} size={42} color={C6.accent}>THAT HINT FROM THE START</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 342.96, to: 350.28, back: null, el: (<>
<Evidence src="evidence/t16/cr-instacart.png" size={[2880, 1800]} dur={7.32} frame="screen" marks={[{ x: 406, y: 398, w: 94, h: 30, at: 1.94 }]} zoom={0.7} source="CONSUMER REPORTS · DEC 2025" url="consumerreports.org" />
</>) },
  { from: 350.28, to: 353.6, back: (<><Stock6 n={35} dur={3.32} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.accent}>SAME ITEMS · SAME STORES · SAME TIME</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 353.6, to: 363.22, back: null, el: (<>
<Drift><Center y={560}><TwoPhones at={0.05} a="$114.34" b="$123.93" bAt={5.08} diff="$9.59 APART" diffAt={7.48} head="39 SHOPPERS · SAME BASKET · ONE SAFEWAY IN SEATTLE" /></Center><Source6 at={0.4}>Consumer Reports · Groundwork Collaborative · Dec 2025</Source6></Drift>
</>) },
  { from: 363.22, to: 369.42, back: (<><Stock6 n={62} dur={6.2} dim={0.6} graphics={true} /></>), el: (<>
<Center y={380}><BigNum at={1.84} size={180} color={C6.ink} label="FOR ONE ITEM">5 PRICES</BigNum></Center><Center x={960} y={760}><In at={3.94} from="fade"><Plate6 at={3.94}><Label6 at={3.94} size={56} color={C6.loss}>UP TO 23% APART</Label6></Plate6></In></Center><Source6 at={0.3}>Safeway (Wikimedia, CC BY-SA 2.0) · Consumer Reports</Source6>
</>) },
  { from: 369.42, to: 379.84, back: null, el: (<>
<Drift><Center y={520}><MathLines lines={[{ text: "$9.59 a basket", at: 1.62 }, { text: "× 52 weeks", at: 5.32 }, { text: "≈ $500 a year", at: 6.72, big: true }]} /></Center><Source6 at={0.4}>Our math · Consumer Reports basket gap</Source6></Drift>
</>) },
  { from: 379.84, to: 384.58, back: (<><Stock6 n={37} dur={4.74} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.7} from="fade"><Plate6 at={1.7}><Label6 at={1.7} size={46} color={C6.accent}>THEY HAD NO IDEA</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 384.58, to: 388.36, back: null, el: (<>
<Evidence src="evidence/t16/cr-ends.png" size={[2880, 1800]} dur={3.78} frame="screen" marks={[{ x: 300, y: 570, w: 414, h: 124, at: 0.05 }]} zoom={0.75} source="CONSUMER REPORTS · DEC 22, 2025" url="consumerreports.org" /><Center x={1400} y={820}><Stamp at={2.24} text="SHUT DOWN" size={62} /></Center>
</>) },
  { from: 388.36, to: 400.74, back: (<><Stock6 n={10} dur={12.38} dim={0} graphics={true} />
<Stock6 n={15} from={3.14} dur={12.38} dim={0} graphics={true} />
<Stock6 n={45} from={7.9} dur={12.38} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={6.24} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>THAT WASN'T WALMART</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.24} from="fade"><Plate6 at={6.24}><Label6 at={6.24} size={42} color={C6.accent}>NOT SCIENCE FICTION. IT ALREADY RAN.</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 400.74, to: 402.9, tag: [5, "Who Pays", true], hard: true, back: (<><Stock6 n={18} dur={2.16} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 402.9, to: 408.72, back: (<><Stock6 n={16} dur={5.82} dim={0} graphics={true} />
<Stock6 n={15} from={4.18} dur={5.82} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={5.1} from="fade"><Plate6 at={5.1}><Label6 at={5.1} size={40} color={C6.accent}>A FIXED BUDGET · A LIST · THAT'S THE TRIP</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 408.72, to: 414.36, back: null, el: (<>
<Drift><Center x={560} y={470}><ETag at={0.05} price="$4.98" item="Tuesday · Eggs" unit="" w={600} /></Center><Center x={1360} y={470}><ETag at={4.24} price="$4.98" item="Saturday · Eggs" unit="" w={600} /></Center><Center x={960} y={820}><In at={4.24} from="fade"><Plate6 at={4.24}><Label6 at={4.24} size={42} color={C6.accent}>ONLY IF IT'S THE SAME NUMBER</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 414.36, to: 422.38, back: (<><Stock6 n={66} dur={8.02} dim={0} graphics={true} />
<Stock6 n={67} from={4.4} dur={8.02} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={5.7} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>NORWAY · DIGITAL TAGS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.7} from="fade"><Plate6 at={5.7}><Label6 at={5.7} size={44} color={C6.accent}>PRICES CHANGE EVERY SINGLE DAY</Label6></Plate6></In></Center><Source6 at={0.3}>REMA 1000, Norway (Wikimedia, CC BY-SA 4.0) · UFCW leader via Fortune</Source6>
</>) },
  { from: 422.38, to: 427.3, back: null, el: (<>
<Evidence src="evidence/t16/nj-gov.png" size={[2880, 1800]} dur={4.92} frame="screen" marks={[{ x: 2190, y: 485, w: 278, h: 38, at: 2.48 }]} zoom={0.75} source="STATE OF NEW JERSEY · JULY 2026" url="nj.gov" />
</>) },
  { from: 427.3, to: 434.58, back: (<><Stock6 n={68} dur={7.28} dim={0.55} graphics={true} /></>), el: (<>
<Center y={380}><BigNum at={0.84} size={200} color={C6.accent} label="FINES START AT · PER VIOLATION">$50,000</BigNum></Center><Center x={1340} y={780}><Stamp at={4.42} text="NEW TAGS FROZEN · 1 YEAR" size={52} /></Center><Source6 at={0.3}>NJ State House (Wikimedia, CC BY-SA 3.0) · NJ.gov · NJBIZ</Source6>
</>) },
  { from: 434.58, to: 437.3, back: (<><Stock6 n={56} dur={2.72} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.92} from="fade"><Plate6 at={1.92}><Label6 at={1.92} size={42} color={C6.accent}>WALMART STARTED WRITING LETTERS</Label6></Plate6></In></Center><Source6 at={0.3}>Walmart Home Office (Wikimedia, CC0)</Source6>
</>) },
  { from: 437.3, to: 451.42, back: null, el: (<>
<Drift><Center y={560}><LetterStack items={[{ month: "SEPTEMBER", from: "Walmart CEO John Furner", title: "“…and we won't.”", at: 0.05 }, { month: "OCTOBER", from: "Walmart EVP to Groundwork", title: "“We Price Products, Not People”", at: 2.94 }]} /></Center></Drift>
</>) },
  { from: 451.42, to: 460.64, back: null, el: (<>
<Evidence src="evidence/t16/aol-canada.png" size={[2880, 1800]} dur={9.22} frame="screen" marks={[{ x: 788, y: 649, w: 262, h: 48, at: 7.1 }]} zoom={0.55} source="NEWSNATION · DEC 2026" url="aol.com" />
</>) },
  { from: 460.64, to: 464.58, back: null, el: (<>
<Drift><Center y={500}><LetterStack items={[{ month: "SEPTEMBER", from: "Walmart CEO", title: "“…and we won't.”", at: 0.05 }, { month: "OCTOBER", from: "Walmart EVP", title: "“We Price Products, Not People”", at: 0.2 }, { month: "DECEMBER", from: "Walmart Canada", title: "“We price the product, not the person.”", at: 0.35 }]} /></Center><Center x={960} y={980}><In at={2.64} from="fade"><Plate6 at={2.64}><Label6 at={2.64} size={50} color={C6.accent}>ABOUT A PRICE TAG.</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 464.58, to: 477.88, back: (<><Stock6 n={53} dur={13.3} dim={0.6} graphics={true} /></>), el: (<>
<Center y={330}><BigNum at={4.82} size={180} color={C6.money} label="OPERATING INCOME · LAST QUARTER">+16%</BigNum></Center><Center y={740}><BigNum at={8.38} size={150} color={C6.accent} label="U.S. ADVERTISING BUSINESS">+37%</BigNum></Center><Source6 at={0.4}>Walmart Q3 FY27, Nov 2026 · Retail Insight Network</Source6>
</>) },
  { from: 477.88, to: 481.88, back: (<><Stock6 n={21} dur={4.0} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.26} from="fade"><Plate6 at={2.26}><Label6 at={2.26} size={40} color={C6.accent}>NERVOUS CUSTOMERS · A BOOMING COMPANY</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 481.88, to: 487.02, back: null, el: (<>
<Drift><Center x={960} y={480}><PaperTag at={0.05} price="LOW" item="The paper promise · since 1962" w={640} tear={2.98} /></Center></Drift>
</>) },
  { from: 487.02, to: 496.76, tag: [6, "The Answer", true], hard: true, back: (<><Stock6 n={55} dur={9.74} dim={0.4} graphics={true} /></>), el: (<>
<Center y={500}><PaperQuote at={0.3} text="We don't set different prices based on who you are or the time of day, and we won't." who="JOHN FURNER, WALMART CEO" src="SEPTEMBER 2026" /></Center>
</>) },
  { from: 496.76, to: 501.7, back: null, el: (<>
<Drift><Center x={960} y={470}><ETag at={0.05} price="SAME" item="Barbecue sauce · North Bergen" unit="" w={760} /></Center><Center x={960} y={860}><In at={2.02} from="fade"><Plate6 at={2.02}><Label6 at={2.02} size={40} color={C6.accent}>THE TAG IN NORTH BERGEN DIDN'T BUDGE</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 501.7, to: 504.46, back: (<><Stock6 n={43} dur={2.76} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 504.46, to: 511.68, back: null, el: (<>
<Drift><Center x={960} y={470}><PaperTag at={0.05} price="$4.98" item="Printed · Eggs" w={620} /></Center><Center x={960} y={820}><In at={4.44} from="fade"><Plate6 at={4.44}><Label6 at={4.44} size={46} color={C6.accent}>YOU COULD CHECK</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 511.68, to: 514.8, back: (<><Stock6 n={8} dur={3.12} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={38} color={C6.accent}>IT COULDN'T CHANGE ON THE WAY TO THE REGISTER</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 514.8, to: 523.78, back: (<><Stock6 n={28} dur={8.98} dim={0} graphics={true} />
<Stock6 n={56} from={7.22} dur={8.98} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.38} out={3.42} from="fade"><Plate6 at={1.38}><Label6 at={1.38} size={44} color={C6.accent}>A SERVER IN BENTONVILLE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.22} from="fade"><Plate6 at={7.22}><Label6 at={7.22} size={44} color={C6.accent}>ONLY A COMPANY'S WORD</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 523.78, to: 528.8, back: null, el: (<>
<Drift><Center y={380}><Words text="Walmart didn't raise the price." at={0.05} size={100} maxW={1500} hl={[]} /></Center><Center y={600}><Words text="It changed what you have to trust." at={2.26} size={100} maxW={1500} hl={["trust."]} /></Center></Drift>
</>) },
  { from: 528.8, to: 535.38, back: null, el: (<>
<Drift><Center y={480}><PromisePair at={0.1} bAt={3.24} a="THEN" b="NOW" /></Center></Drift>
</>) },
  { from: 535.38, to: 537.72, back: (<><Stock6 n={9} dur={2.34} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 537.72, to: 542.32, back: (<><Stock6 n={14} dur={4.6} dim={0} graphics={true} />
<Stock6 n={31} from={2.3} dur={4.6} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.3} from="fade"><Plate6 at={2.3}><Label6 at={2.3} size={40} color={C6.accent}>1 · SNAP A PHOTO OF THE SHELF PRICE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 542.32, to: 549.44, back: (<><Stock6 n={22} dur={7.12} dim={0} graphics={true} />
<Stock6 n={41} from={2.12} dur={7.12} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={5.18} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.accent}>2 · CHECK THE RECEIPT BEFORE YOU LEAVE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.18} from="fade"><Plate6 at={5.18}><Label6 at={5.18} size={40} color={C6.accent}>RANG UP MORE? ASK. YOU'RE ALLOWED.</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 549.44, to: 555.36, back: (<><Stock6 n={42} dur={5.92} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={38} color={C6.accent}>SEEN A PRICE CHANGE IN FRONT OF YOU? WHICH STORE?</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 555.36, to: 567.86, back: (<><Stock6 n={51} dur={12.5} dim={0} graphics={true} />
<Stock6 n={41} from={2.5} dur={12.5} dim={0} graphics={true} /></>), el: (<>
<Subscribe6 at={2.5} /><Center x={960} y={880}><In at={6.06} from="fade"><Plate6 at={6.06}><Label6 at={6.06} size={38} color={C6.accent}>ON A TV? SELECT “SUBSCRIBE” WITH YOUR REMOTE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
];

// звуковые эффекты — только на смысловые события (секунды ролика)
const SFX: [number, string, number][] = [[1.32, "t02-paper", 0.35], [3.92, "ep06-pop", 0.25], [9.38, "click", 0.3], [23.34, "ep06-pop", 0.25], [25.87, "t02-paper", 0.3], [37.73, "t02-paper", 0.3], [42.68, "ep06-pop", 0.25], [47.28, "ep06-stamp", 0.35], [57.18, "impact", 0.3], [60.71, "ep06-whoosh", 0.2], [75.18, "click", 0.3], [78.0, "buzz", 0.25], [84.37, "t02-paper", 0.3], [97.92, "impact", 0.3], [109.26, "ep06-pop", 0.25], [116.28, "click", 0.25], [117.36, "click", 0.25], [151.58, "ep06-counter", 0.3], [160.11, "ep06-whoosh", 0.2], [168.55, "t02-paper", 0.3], [176.12, "ep06-stamp", 0.3], [182.7, "ep06-pop", 0.25], [198.25, "ep06-whoosh", 0.2], [214.1, "ep06-pop", 0.25], [217.36, "ep06-pop", 0.25], [237.78, "ep06-pop", 0.25], [242.2, "ep06-counter", 0.3], [255.25, "ep06-whoosh", 0.2], [259.76, "ep06-counter", 0.3], [262.55, "t02-paper", 0.3], [274.14, "ep06-kaching", 0.3], [292.89, "ep06-whoosh", 0.2], [306.19, "t02-paper", 0.3], [330.3, "ep06-pop", 0.25], [332.09, "t02-paper", 0.3], [341.48, "ep06-whoosh", 0.2], [343.01, "t02-paper", 0.3], [361.08, "ep06-kaching", 0.3], [365.06, "ep06-pop", 0.25], [376.14, "ep06-kaching", 0.3], [386.82, "ep06-stamp", 0.35], [400.79, "ep06-whoosh", 0.2], [412.96, "click", 0.3], [420.06, "ep06-pop", 0.25], [422.43, "t02-paper", 0.3], [428.14, "ep06-counter", 0.3], [431.72, "ep06-stamp", 0.35], [436.5, "t02-paper", 0.3], [440.24, "t02-paper", 0.3], [451.47, "t02-paper", 0.3], [463.28, "impact", 0.3], [470.6, "ep06-counter", 0.3], [472.96, "ep06-pop", 0.25], [487.07, "ep06-whoosh", 0.2], [532.92, "ep06-pop", 0.25], [557.86, "ep06-pop", 0.25]];

export const T16Walmart: React.FC = () => {
  const { fps } = useVideoConfig();
  setClips(CLIP_FN); // свой набор стоков при каждом рендере: в общем Root последним грузится чужой ролик
  return (
    <AbsoluteFill translate="no" className="notranslate" style={{ backgroundColor: C6.bgDeep }}>
      <Bg6 />
      <Sequence from={0}><Audio src={staticFile("audio/t16-voiceover.mp3")} startFrom={0} endAt={4238} volume={0.9} /></Sequence>
      <Sequence from={4376}><Audio src={staticFile("audio/t16-voiceover.mp3")} startFrom={4238} volume={0.9} /></Sequence>
      <Sequence from={0} durationInFrames={5964}><Audio src={staticFile("audio/t06/music-c0-open.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 0, [4228, 4243, 4371, 4386], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.075 * interpolate(f, [0, 30, 5934, 5964], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={5928} durationInFrames={1746}><Audio src={staticFile("audio/t05/music-c2-history.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 5928, [4228, 4243, 4371, 4386], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.08 * interpolate(f, [0, 30, 1716, 1746], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={7638} durationInFrames={1165}><Audio src={staticFile("audio/t08/fact-or-friction.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 7638, [4228, 4243, 4371, 4386], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.075 * interpolate(f, [0, 30, 1135, 1165], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={8767} durationInFrames={3273}><Audio src={staticFile("audio/t08/night-falls.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 8767, [4228, 4243, 4371, 4386], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.075 * interpolate(f, [0, 30, 3243, 3273], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={12004} durationInFrames={2624}><Audio src={staticFile("audio/t08/shady-guise.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 12004, [4228, 4243, 4371, 4386], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.075 * interpolate(f, [0, 30, 2594, 2624], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={14593} durationInFrames={2443}><Audio src={staticFile("audio/t12/music-c6-back.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 14593, [4228, 4243, 4371, 4386], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.08 * interpolate(f, [0, 30, 2413, 2443], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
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
