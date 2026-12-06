import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig, interpolate } from "remotion";
import { Bg6, BigNum, Bug6, C6, Center, ChapterTag, In, Label6, Scene6, setClips, Source6, Stamp, Stock6, Subscribe6, Plate6, TwoBars, Words } from "../brand/hm6";
import { KioskScreen, TaxiScreen, ThreeRoads } from "../brand/t15";
import { LiveClip } from "../brand/t14";
import { TagPair } from "../brand/t12";
import { ViewCount } from "../brand/t10";
import { Drift } from "../brand/t03";
import { Evidence, ArchiveFx } from "../brand/evidence";

// ===================================================================
// T15Tipping — сгенерировано cloud/gen/build.py из плана cloud/gen/t15.py и пословной расшифровки.
// Не править руками: правки — в плане сцен, потом заново build.py.
// ===================================================================
export const T15TIPPING_DURATION_SEC = 580.88;
const CLIPS: Record<number, string> = {"1": "01-s-selfcheck", "2": "02-s-selfcheck2", "3": "03-s-airport-kiosk", "4": "04-s-airport-walk", "5": "05-s-airport-shop", "6": "06-s-airport-shops2", "7": "07-s-shakes", "8": "08-s-tablet-pay", "9": "09-s-stand-reader", "10": "10-s-cafe-ipad-mask", "11": "11-s-terminal-counter", "12": "12-s-terminal-hand", "13": "13-s-terminal-hand2", "14": "14-s-waitress-bakery", "15": "15-s-bw-cups", "16": "16-s-coffee-pot", "17": "17-s-coffee-cup", "18": "18-s-coffee-drip", "19": "19-s-cash-receipt", "20": "20-s-cash-hands", "21": "21-s-retro-diner", "22": "22-s-cadillac", "23": "23-s-diner-booth", "24": "24-s-diner-booth2", "25": "25-s-cafe-pos", "26": "26-s-counter-card", "27": "27-s-cafe-pos2", "28": "28-s-bakery", "29": "29-s-baker-hand", "30": "30-s-tip-window", "31": "31-s-foodtruck", "32": "32-s-foodtruck2", "33": "33-s-foodtruck-window", "34": "34-s-empty-street", "35": "35-s-empty-street2", "36": "36-s-takeout", "37": "37-s-takeout2", "38": "38-s-mask-worker", "39": "39-s-mask-delivery", "40": "40-s-office-chart", "41": "41-s-chart-draw", "42": "42-s-taxi-nyc", "43": "43-s-taxi-night", "44": "44-s-taxi-street", "45": "45-s-taxi-back", "46": "46-s-taxi-meter", "47": "47-s-cab-driver", "48": "48-s-chicken", "49": "49-s-chicken2", "50": "50-s-breakfast", "51": "51-s-eggs", "52": "52-s-breakfast-men", "53": "53-s-couple-bill", "54": "54-s-couple-bill2", "55": "55-s-walk-past", "56": "56-s-walk-past-rain", "57": "57-s-waitress-bar", "58": "58-s-waitress-rest", "59": "59-s-waitress-order", "60": "60-s-apron-tired", "61": "61-s-robot-arm", "62": "62-s-robot", "63": "63-s-robot-small", "64": "64-s-kiosk-mall", "65": "65-s-counter-tablet", "66": "66-s-handheld", "67": "67-s-check", "68": "68-s-portland", "69": "69-s-counter", "70": "70-s-barista", "71": "71-s-coin-jar", "72": "72-s-money-coins", "73": "73-s-tap-terminal", "74": "74-s-hand-terminal", "75": "75-s-taxi-reader", "76": "76-s-mcd-night", "77": "77-s-waitress-phone", "78": "78-s-elderly-dine", "79": "79-s-elderly-booth", "80": "80-s-elderly-cafe", "81": "81-s-elderly-bill", "82": "82-s-calc", "83": "83-p-emily-post", "84": "84-p-meyer", "85": "85-p-shack-nyc", "86": "86-p-shack-int", "87": "87-p-popeyes", "88": "88-p-gramercy", "89": "89-p-newark-c", "90": "90-p-square", "91": "91-p-mcd-kiosk", "92": "92-p-robots", "93": "93-p-portland-diner", "94": "94-p-pike-waitress"};
const LENS: Record<number, number> = {};
const CLIP_FN = (n: number) => ({ src: staticFile(`broll/t15/${CLIPS[n]}.mp4`), len: LENS[n] ?? 10 });
setClips(CLIP_FN);

type Beat = { from: number; to: number; tag?: [number, string, boolean]; hard?: boolean; cut?: boolean; back: React.ReactNode; el: React.ReactNode };
const BEATS: Beat[] = [
  { from: 0.0, to: 5.12, back: null, el: (<>
<Drift><Center x={960} y={540}><KioskScreen at={0.05} opts={["0%", "15%", "18%", "20%"]} head="SELF CHECKOUT · NO CASHIER" lines={[{ text: "Water", value: "$6.49" }]} sel={2} selAt={3.48} tip={{ text: "Tip (18%)", value: "$1.17", at: 3.48 }} sc={1.3} /></Center><Source6 at={0.4}>Recreated from Dr. Clay Moss's TikTok · Oct 2026</Source6></Drift>
</>) },
  { from: 5.12, to: 7.48, back: (<><Stock6 n={89} dur={2.36} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.accent}>NEWARK AIRPORT · TERMINAL C · OCT 2026</Label6></Plate6></In></Center><Source6 at={0.3}>Wikimedia Commons (public domain)</Source6>
</>) },
  { from: 7.48, to: 10.94, back: null, el: (<>
<LiveClip file="broll/t15live/clay-store.mp4" from={0} dur={5.6} vol={0.0} whoAt={0.4} vertical who="DR. CLAY MOSS" role="TIKTOK @DRCLAYMOSS · OCT 2026" src="VIA TIKTOK" />
</>) },
  { from: 10.94, to: 12.64, back: (<><Stock6 n={5} dur={1.7} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.15} from="fade"><Plate6 at={0.15}><Label6 at={0.15} size={44} color={C6.accent}>NO CASHIER. JUST A SCREEN.</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 12.64, to: 17.82, back: null, el: (<>
<LiveClip file="broll/t15live/clay-screen.mp4" from={0} dur={6.4} vol={0.0} whoAt={0.4} vertical src="DR. CLAY MOSS · VIA TIKTOK" /><Center x={960} y={150}><In at={2.2} from="fade"><Plate6 at={2.2}><Label6 at={2.2} size={52} color={C6.accent}>18% · ON ITS OWN</Label6></Plate6></In></Center>
</>) },
  { from: 17.82, to: 21.38, back: null, el: (<>
<Drift><Center y={440}><BigNum at={0.1} size={230} color={C6.accent} label="A TIP · FOR WHO, EXACTLY?">$1.17</BigNum></Center></Drift>
</>) },
  { from: 21.38, to: 24.3, back: (<><Stock6 n={4} dur={2.92} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.accent}>AUG 2026 · SALT LAKE CITY AIRPORT</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 24.3, to: 29.32, back: null, el: (<>
<Evidence src="evidence/t15/fox-shack.png" size={[2880, 1800]} dur={5.02} frame="screen" marks={[{ x: 1424, y: 595, w: 238, h: 114, at: 3.96 }]} zoom={0.6} source="FOX NEWS · AUG 2026" url="foxnews.com" />
</>) },
  { from: 29.32, to: 31.52, back: null, el: (<>
<LiveClip file="broll/t15live/powell-menu.mp4" from={0} dur={3.0} vol={0.0} whoAt={0.4} vertical who="B.D. POWELL" role="TIKTOK · AUG 8, 2026" src="VIA TIKTOK" /><Center x={960} y={150}><In at={0.6} from="fade"><Plate6 at={0.6}><Label6 at={0.6} size={44} color={C6.accent}>SHAKES: $5.99 EACH</Label6></Plate6></In></Center>
</>) },
  { from: 31.52, to: 36.08, back: null, el: (<>
<Drift><Center x={960} y={500}><KioskScreen at={0.05} opts={["15%", "18%", "20%"]} head="SHAKE SHACK · SELF-ORDER KIOSK" lines={[{ text: "Shake", value: "$5.99" }, { text: "Shake", value: "$5.99" }, { text: "Shake", value: "$5.99" }]} prompt="ADD A TIP?" noAt={0.52} sc={1.1} /></Center><Center x={960} y={1000}><In at={3.3} from="fade"><Plate6 at={3.3}><Label6 at={3.3} size={40} color={C6.loss}>“THERE HAS BEEN A PRICING UPDATE”</Label6></Plate6></In></Center><Source6 at={0.4}>Recreated from B.D. Powell's TikTok · Aug 2026</Source6></Drift>
</>) },
  { from: 36.08, to: 39.74, back: null, el: (<>
<Drift><Center y={430}><TagPair a={{ price: "$5.99", year: "BEFORE “NO TIP”", sub: "PER SHAKE" }} b={{ price: "$6.49", year: "AFTER “NO TIP”", sub: "PER SHAKE", at: 1.28 }} /></Center><Source6 at={0.4}>B.D. Powell's TikTok · Fox News · NBC</Source6></Drift>
</>) },
  { from: 39.74, to: 42.74, back: null, el: (<>
<LiveClip file="broll/t15live/powell-live.mp4" from={0} dur={3.0} vol={1.0} whoAt={0.2} vertical who="B.D. POWELL" role="SALT LAKE CITY AIRPORT" src="VIA TIKTOK" />
</>) },
  { from: 42.74, to: 48.68, back: null, el: (<>
<Evidence src="evidence/t15/dexerto-shack.png" size={[2880, 1800]} dur={5.94} frame="screen" marks={[{ x: 1398, y: 659, w: 80, h: 44, at: 2.5 }]} zoom={0.75} source="DEXERTO · AUG 2026" url="dexerto.com" /><Center x={960} y={150}><In at={0.4} from="fade"><Plate6 at={0.4}><Label6 at={0.4} size={36} color={C6.accent}>SHAKE SHACK: A KIOSK ERROR · NOT TIP-RELATED</Label6></Plate6></In></Center>
</>) },
  { from: 48.68, to: 50.58, back: (<><Stock6 n={7} dur={1.9} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 50.58, to: 53.2, back: null, el: (<>
<Drift><Center y={480}><ViewCount at={0.1} to={4} label="VIEWS ON THE TIKTOK" /></Center><Source6 at={0.4}>Dexerto · BuzzFeed</Source6></Drift>
</>) },
  { from: 53.2, to: 57.0, back: (<><Stock6 n={81} dur={3.8} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 57.0, to: 61.2, back: (<><Stock6 n={25} dur={4.2} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={40} color={C6.accent}>HOW DID “THANK YOU” BECOME A DEMAND?</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 61.2, to: 65.98, back: null, el: (<>
<Drift><Center x={960} y={530}><KioskScreen at={0.05} opts={["18%", "20%", "25%"]} prompt="ADD A TIP?" lines={[{ text: "Order", value: "$24.50" }]} noAt={3.62} sc={1.3} /></Center></Drift>
</>) },
  { from: 65.98, to: 73.06, back: (<><Stock6 n={43} dur={7.08} dim={0} graphics={true} sepia />
<Stock6 n={44} from={3.8} dur={7.08} dim={0} graphics={true} sepia />
<ArchiveFx /></>), el: (<>
<Center x={960} y={150}><In at={3.8} from="fade"><Plate6 at={3.8}><Label6 at={3.8} size={44} color={C6.accent}>SOMEONE SAW IT COMING · 2009</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 73.06, to: 77.52, tag: [2, "When It Was Personal", true], hard: true, back: (<><Stock6 n={21} dur={4.46} dim={0} graphics={true} sepia />
<Stock6 n={59} from={2.6} dur={4.46} dim={0} graphics={true} sepia />
<ArchiveFx /></>), el: (<>
<Center x={960} y={150}><In at={0.3} out={2.6} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={44} color={C6.ink}>A DINER · 1978</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.6} from="fade"><Plate6 at={2.6}><Label6 at={2.6} size={44} color={C6.accent}>HER NAME TAG: DORIS</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 77.52, to: 81.5, back: (<><Stock6 n={16} dur={3.98} dim={0} graphics={true} />
<Stock6 n={17} from={1.98} dur={3.98} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 81.5, to: 89.26, back: (<><Stock6 n={19} dur={7.76} dim={0} graphics={true} />
<Stock6 n={20} from={4.24} dur={7.76} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.16} out={4.24} from="fade"><Plate6 at={3.16}><Label6 at={3.16} size={64} color={C6.accent}>15%</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.24} from="fade"><Plate6 at={4.24}><Label6 at={4.24} size={40} color={C6.ink}>NOBODY TELLS YOU. DAD TAUGHT YOU.</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 89.26, to: 96.18, back: (<><Stock6 n={83} dur={6.92} dim={0} graphics={true} sepia />
<ArchiveFx /></>), el: (<>
<Center x={960} y={150}><In at={0.3} out={3.64} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={40} color={C6.ink}>EMILY POST · ETIQUETTE · 1922</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.64} from="fade"><Plate6 at={3.64}><Label6 at={3.64} size={42} color={C6.accent}>10% FOR A MEAL AT A FINE HOTEL</Label6></Plate6></In></Center><Source6 at={0.3}>Library of Congress (public domain) · Pew Research Center</Source6>
</>) },
  { from: 96.18, to: 99.1, back: null, el: (<>
<Drift><Center y={430}><TagPair a={{ price: "10%", year: "1922", sub: "EMILY POST" }} b={{ price: "15%", year: "BY THE 1970s", sub: "THE NORM", at: 1.78 }} /></Center><Source6 at={0.4}>Pew Research Center · The Wall Street Journal</Source6></Drift>
</>) },
  { from: 99.1, to: 105.24, back: (<><Stock6 n={94} dur={6.14} dim={0} graphics={true} sepia />
<Stock6 n={24} from={3.52} dur={6.14} dim={0} graphics={true} sepia />
<ArchiveFx /></>), el: (<>
<Center x={960} y={150}><In at={0.3} out={3.52} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={42} color={C6.accent}>A TIP WITH A FACE ON IT</Label6></Plate6></In></Center><Source6 at={0.3}>Pike Place Market waitress (Wikimedia, CC BY 2.0) · illustrative</Source6>
</>) },
  { from: 105.24, to: 111.32, back: (<><Stock6 n={79} dur={6.08} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.72} from="fade"><Plate6 at={2.72}><Label6 at={2.72} size={46} color={C6.accent}>YOU DECIDED. EVERY TIME.</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 111.32, to: 119.22, back: null, el: (<>
<Evidence src="evidence/t15/npr-1909.png" size={[2880, 1800]} dur={7.9} frame="screen" marks={[{ x: 455, y: 771, w: 1286, h: 160, at: 3.96 }]} zoom={0.8} source="NPR · 2015" url="npr.org" />
</>) },
  { from: 119.22, to: 126.5, back: (<><Stock6 n={15} dur={7.28} dim={0.6} graphics={true} sepia />
<ArchiveFx /></>), el: (<>
<Center y={400}><BigNum at={0.1} size={230} color={C6.accent} label="WASHINGTON STATE: TIPPING ILLEGAL">1909</BigNum></Center><Center x={1380} y={760}><Stamp at={5.94} text="MISDEMEANOR" /></Center><Source6 at={0.4}>USA Today · NPR</Source6>
</>) },
  { from: 126.5, to: 132.24, back: (<><Stock6 n={22} dur={5.74} dim={0.65} graphics={true} sepia />
<ArchiveFx /></>), el: (<>
<Center y={380}><BigNum at={0.1} size={170} color={C6.accent} label="BANNED TIPPING">7 STATES</BigNum></Center><Center x={960} y={780}><In at={1.82} from="fade"><Plate6 at={1.82}><Label6 at={1.82} size={40} color={C6.accent}>“UN-AMERICAN” · LIKE LORDS AND SERVANTS</Label6></Plate6></In></Center><Source6 at={0.4}>NPR</Source6>
</>) },
  { from: 132.24, to: 138.16, back: (<><Stock6 n={72} dur={5.92} dim={0.65} graphics={true} sepia />
<ArchiveFx /></>), el: (<>
<Center y={400}><BigNum at={0.1} size={230} color={C6.accent} label="EVERY LAW: GONE">1926</BigNum></Center><Center x={1380} y={760}><Stamp at={2.94} text="REPEALED" /></Center><Source6 at={0.4}>NPR</Source6>
</>) },
  { from: 138.16, to: 143.58, back: (<><Stock6 n={78} dur={5.42} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={4.2} from="fade"><Plate6 at={4.2}><Label6 at={4.2} size={42} color={C6.accent}>THEY TRIED TO KILL TIPPING. THEY LOST.</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 143.58, to: 150.6, back: (<><Stock6 n={14} dur={7.02} dim={0} graphics={true} />
<Stock6 n={20} from={2.92} dur={7.02} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.9} from="fade"><Plate6 at={1.9}><Label6 at={1.9} size={56} color={C6.accent}>PERSONAL</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 150.6, to: 153.42, back: null, el: (<>
<Drift><Center x={960} y={150}><In at={0.1} out={1.9} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={40} color={C6.ink}>KEEP THAT WORD IN YOUR POCKET</Label6></Plate6></In></Center><Center y={470}><Words text="PERSONAL." at={1.9} size={200} maxW={1500} hl={["PERSONAL."]} /></Center></Drift>
</>) },
  { from: 153.42, to: 158.48, tag: [3, "Enter the Screen", true], hard: true, back: (<><Stock6 n={24} dur={5.06} dim={0} graphics={true} />
<Stock6 n={27} from={2.94} dur={5.06} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 158.48, to: 165.42, back: (<><Stock6 n={90} dur={6.94} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.6} from="fade"><Plate6 at={3.6}><Label6 at={3.6} size={42} color={C6.accent}>SQUARE · TABLET + CARD READER</Label6></Plate6></In></Center><Source6 at={0.3}>Square Stand (Wikimedia, CC BY-SA 4.0) · Fox Business</Source6>
</>) },
  { from: 165.42, to: 171.96, back: (<><Stock6 n={8} dur={6.54} dim={0} graphics={true} />
<Stock6 n={26} from={2.86} dur={6.54} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={4.12} from="fade"><Plate6 at={4.12}><Label6 at={4.12} size={42} color={C6.accent}>ONE TAP · NO MATH · NO EYE CONTACT</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 171.96, to: 179.82, back: (<><Stock6 n={28} dur={7.86} dim={0} graphics={true} />
<Stock6 n={29} from={2.64} dur={7.86} dim={0} graphics={true} />
<Stock6 n={31} from={3.96} dur={7.86} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={5.32} from="fade"><Plate6 at={5.32}><Label6 at={5.32} size={44} color={C6.accent}>SAME BUTTONS AS DORIS</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 179.82, to: 184.24, back: (<><Stock6 n={34} dur={4.42} dim={0} graphics={true} />
<Stock6 n={38} from={2.88} dur={4.42} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.15} from="fade"><Plate6 at={0.15}><Label6 at={0.15} size={60} color={C6.accent}>2020</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 184.24, to: 187.2, back: (<><Stock6 n={36} dur={2.96} dim={0} graphics={true} />
<Stock6 n={39} from={1.68} dur={2.96} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 187.2, to: 194.42, back: null, el: (<>
<Drift><Center y={500}><TwoBars at={0.1} a={{ label: "BEFORE THE PANDEMIC", value: "~46%", v: 0.46, color: C6.blue }} b={{ label: "REPORTED EARLY 2022", value: "~86%", v: 0.86, color: C6.accent, at: 5.72 }} /></Center><Center x={960} y={110}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={38} color={C6.accent}>REMOTE ORDERS WITH A TIP</Label6></Plate6></In></Center><Source6 at={0.4}>Square data, via Axios · Jan 2022</Source6></Drift>
</>) },
  { from: 194.42, to: 195.26, back: (<><Stock6 n={30} dur={0.84} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={46} color={C6.accent}>IT WAS KINDNESS.</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 195.26, to: 201.58, back: (<><Stock6 n={40} dur={6.32} dim={0} graphics={true} />
<Stock6 n={41} from={4.06} dur={6.32} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={4.06} from="fade"><Plate6 at={4.06}><Label6 at={4.06} size={42} color={C6.accent}>WHY WOULD WE EVER TURN THIS OFF?</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 201.58, to: 210.62, back: null, el: (<>
<Drift><Center x={960} y={530}><KioskScreen at={0.05} opts={["15%", "18%", "20%"]} opts2={["20%", "25%", "30%"]} swapAt={5.94} prompt="ADD A TIP?" lines={[{ text: "Coffee", value: "$4.75" }]} sc={1.3} /></Center><Source6 at={0.4}>Popmenu survey 2026: 74% noticed higher suggested amounts (via Fox News)</Source6></Drift>
</>) },
  { from: 210.62, to: 214.86, back: (<><Stock6 n={12} dur={4.24} dim={0} graphics={true} />
<Stock6 n={9} from={2.3} dur={4.24} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.3} from="fade"><Plate6 at={2.3}><Label6 at={2.3} size={44} color={C6.accent}>NOT TO DORIS. TO A SCREEN.</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 214.86, to: 223.64, back: (<><Stock6 n={64} dur={8.78} dim={0} graphics={true} />
<Stock6 n={13} from={4.94} dur={8.78} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={8.18} from="fade"><Plate6 at={8.18}><Label6 at={8.18} size={44} color={C6.accent}>ALREADY TESTED. IT HAD A FLAW.</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 223.64, to: 230.0, tag: [4, "The Flaw", true], hard: true, back: null, el: (<>
<Drift><Center y={470}><Words text="Bigger buttons, bigger tips?" at={0.2} size={96} maxW={1500} hl={["bigger"]} /></Center><Center x={960} y={760}><In at={5.3} from="fade"><Plate6 at={5.3}><Label6 at={5.3} size={46} color={C6.accent}>SIMPLE.</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 230.0, to: 234.34, back: (<><Stock6 n={42} dur={4.34} dim={0} graphics={true} />
<Stock6 n={45} from={2.32} dur={4.34} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={44} color={C6.accent}>NEW YORK · 2009</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 234.34, to: 242.36, back: null, el: (<>
<Drift><Center y={500}><TaxiScreen sc={1.3} at={0.1} /></Center><Center x={960} y={960}><In at={5.34} from="fade"><Plate6 at={5.34}><Label6 at={5.34} size={40} color={C6.accent}>UNDER $15: SMALL BUTTONS · $2 · $3 · $4</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 242.36, to: 244.32, back: (<><Stock6 n={47} dur={1.96} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 244.32, to: 252.66, back: null, el: (<>
<Drift><Center y={540}><TaxiScreen sc={1.3} at={0.05} clickAt={1.18} /></Center></Drift>
</>) },
  { from: 252.66, to: 256.72, back: null, el: (<>
<Evidence src="evidence/t15/aea-default.png" size={[2880, 1800]} dur={4.06} frame="screen" marks={[{ x: 1148, y: 278, w: 142, h: 46, at: 1.4 }]} zoom={0.8} source="AMERICAN ECONOMIC JOURNAL: APPLIED · 2014 · 13M+ NYC TAXI RIDES" url="aeaweb.org" />
</>) },
  { from: 256.72, to: 260.92, back: null, el: (<>
<Drift><Center x={960} y={170}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={40} color={C6.accent}>WHEN THE BUTTONS JUMPED…</Label6></Plate6></In></Center><Center y={440}><BigNum at={0.3} size={230} color={C6.money} label="TIPS WENT UP · A LITTLE">+2 PTS</BigNum></Center><Source6 at={0.4}>Haggag & Paci, AEJ: Applied 2014</Source6></Drift>
</>) },
  { from: 260.92, to: 272.94, back: null, el: (<>
<Drift><Center y={470}><TaxiScreen sc={1.3} at={0.05} clickAt={0.01} zeroAt={6.16} /></Center><Center x={960} y={900}><In at={2.42} out={7.14} from="fade"><Plate6 at={2.42}><Label6 at={2.42} size={42} color={C6.ink}>WHO LEFT NOTHING ON THE CARD?</Label6></Plate6></In></Center><Center x={960} y={900}><In at={7.14} from="fade"><Plate6 at={7.14}><Label6 at={7.14} size={46} color={C6.loss}>“NO TIP” · 50%+ MORE LIKELY</Label6></Plate6></In></Center><Source6 at={0.4}>Haggag & Paci, AEJ: Applied 2014 · ~2.8% → ~4.5% of card rides</Source6></Drift>
</>) },
  { from: 272.94, to: 277.6, back: (<><Stock6 n={4} dur={4.66} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.52} from="fade"><Plate6 at={3.52}><Label6 at={3.52} size={46} color={C6.accent}>THEY JUST WALK OUT.</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 277.6, to: 285.6, back: (<><Stock6 n={65} dur={8.0} dim={0} graphics={true} />
<Stock6 n={11} from={3.42} dur={8.0} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.3} out={3.42} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={42} color={C6.ink}>A WARNING SINCE 2009</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.88} from="fade"><Plate6 at={5.88}><Label6 at={5.88} size={42} color={C6.accent}>…ON EVERY COUNTER IN AMERICA</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 285.6, to: 298.6, back: (<><Stock6 n={80} dur={13.0} dim={0} graphics={true} />
<Stock6 n={53} from={4.0} dur={13.0} dim={0} graphics={true} /></>), el: (<>
<Subscribe6 at={6.38} /><Center x={960} y={880}><In at={7.38} from="fade"><Plate6 at={7.38}><Label6 at={7.38} size={38} color={C6.accent}>A NEW WAY THEY SQUEEZE YOU · EVERY WEEK</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 298.6, to: 302.16, tag: [5, "Who Pays", true], hard: true, back: (<><Stock6 n={87} dur={3.56} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={40} color={C6.accent}>POPEYES · MICHIGAN MALL · JULY 2026</Label6></Plate6></In></Center><Source6 at={0.3}>Illustrative: a Popeyes (Wikimedia, CC BY 2.0)</Source6>
</>) },
  { from: 302.16, to: 309.1, back: (<><Stock6 n={64} dur={6.94} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.94} from="fade"><Plate6 at={3.94}><Label6 at={3.94} size={44} color={C6.accent}>$14.92 · NOBODY TOOK THE ORDER</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 309.1, to: 316.26, back: null, el: (<>
<Evidence src="evidence/t15/complex-popeyes.png" size={[2880, 1800]} dur={7.16} frame="screen" marks={[{ x: 1466, y: 714, w: 260, h: 40, at: 4.96 }]} zoom={0.85} source="COMPLEX · JULY 2026" url="complex.com" />
</>) },
  { from: 316.26, to: 320.66, back: (<><Stock6 n={54} dur={4.4} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.16} from="fade"><Plate6 at={2.16}><Label6 at={2.16} size={42} color={C6.accent}>HUNDREDS OF PEOPLE PILED ON</Label6></Plate6></In></Center><Source6 at={0.3}>Complex · NY Post · illustrative footage</Source6>
</>) },
  { from: 320.66, to: 327.28, back: (<><Stock6 n={82} dur={6.62} dim={0} graphics={true} />
<Stock6 n={52} from={3.24} dur={6.62} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.24} from="fade"><Plate6 at={3.24}><Label6 at={3.24} size={46} color={C6.accent}>BREAKFAST FOR TWO · $60</Label6></Plate6></In></Center><Source6 at={0.3}>Our calculation · illustrative footage</Source6>
</>) },
  { from: 327.28, to: 330.02, back: null, el: (<>
<Drift><Center y={440}><BigNum at={0.1} size={230} color={C6.money} label="THE OLD 15% · NINE BUCKS">$9</BigNum></Center></Drift>
</>) },
  { from: 330.02, to: 338.26, back: null, el: (<>
<Drift><Center x={960} y={520}><KioskScreen at={0.05} opts={["20%", "25%", "30%"]} amounts={["$12", "$15", "$18"]} lines={[{ text: "Breakfast for two", value: "$60.00" }]} prompt="ADD A TIP?" sel={1} selAt={4.82} noTip={false} sc={1.3} /></Center></Drift>
</>) },
  { from: 338.26, to: 342.78, back: null, el: (<>
<Drift><Center y={430}><TagPair a={{ price: "$9", year: "OLD 15%", sub: "BREAKFAST FOR TWO" }} b={{ price: "$15", year: "THE MIDDLE BUTTON", sub: "25% · SAME BREAKFAST", at: 0.1 }} note="+$6 · SAME EGGS, SAME COFFEE" noteAt={2.36} /></Center><Source6 at={0.4}>Our calculation · $60 bill</Source6></Drift>
</>) },
  { from: 342.78, to: 346.4, back: (<><Stock6 n={51} dur={3.62} dim={0} graphics={true} />
<Stock6 n={18} from={1.16} dur={3.62} dim={0} graphics={true} />
<Stock6 n={58} from={2.26} dur={3.62} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 346.4, to: 349.28, back: (<><Stock6 n={74} dur={2.88} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={38} color={C6.accent}>PEOPLE STOPPED PRESSING THE MIDDLE BUTTON</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 349.28, to: 354.32, back: (<><Stock6 n={53} dur={5.04} dim={0.6} graphics={true} /></>), el: (<>
<Center y={440}><BigNum at={0.1} size={230} color={C6.accent} label="CUT BACK ON RESTAURANT TIPS THIS YEAR">1 IN 3</BigNum></Center><Center x={960} y={820}><In at={3.7} from="fade"><Plate6 at={3.7}><Label6 at={3.7} size={46} color={C6.accent}>ON PURPOSE.</Label6></Plate6></In></Center><Source6 at={0.4}>Popmenu survey 2026, via Restaurant Dive</Source6>
</>) },
  { from: 354.32, to: 360.32, back: (<><Stock6 n={32} dur={6.0} dim={0.6} graphics={true} /></>), el: (<>
<Center y={440}><BigNum at={0.1} size={230} color={C6.accent} label="SKIP CERTAIN PLACES · TO DODGE THE TIP SCREEN">4 IN 10</BigNum></Center><Source6 at={0.4}>Omni Calculator survey 2026, via Chain Store Age</Source6>
</>) },
  { from: 360.32, to: 363.58, back: (<><Stock6 n={35} dur={3.26} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.48} from="fade"><Plate6 at={1.48}><Label6 at={1.48} size={46} color={C6.accent}>THEY JUST DON'T COME BACK.</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 363.58, to: 369.08, back: (<><Stock6 n={9} dur={5.5} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.14} from="fade"><Plate6 at={2.14}><Label6 at={2.14} size={40} color={C6.ink}>NOT THE COMPANY THAT SET THE BUTTONS</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 369.08, to: 373.22, back: (<><Stock6 n={60} dur={4.14} dim={0} graphics={true} />
<Stock6 n={59} from={0.82} dur={4.14} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={0.82} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={60} color={C6.accent}>DORIS.</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 373.22, to: 379.18, back: null, el: (<>
<Evidence src="evidence/t15/dol-213.png" size={[2880, 1800]} dur={5.96} frame="screen" marks={[{ x: 1412, y: 598, w: 80, h: 46, at: 3.02 }]} zoom={0.9} source="U.S. DEPARTMENT OF LABOR · FACT SHEET #15" url="dol.gov" /><Center x={960} y={930}><In at={3.02} from="fade"><Plate6 at={3.02}><Label6 at={3.02} size={46} color={C6.accent}>$2.13 AN HOUR</Label6></Plate6></In></Center>
</>) },
  { from: 379.18, to: 381.86, back: (<><Stock6 n={57} dur={2.68} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={42} color={C6.accent}>TIPS = MOST OF HER PAYCHECK</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 381.86, to: 387.7, back: (<><Stock6 n={58} dur={5.84} dim={0.6} graphics={true} /></>), el: (<>
<Center y={440}><BigNum at={0.1} size={230} color={C6.accent} label="AVERAGE TIP · SIT-DOWN RESTAURANTS · Q2 2026">19.1%</BigNum></Center><Center x={960} y={820}><In at={4.16} from="fade"><Plate6 at={4.16}><Label6 at={4.16} size={44} color={C6.loss}>BACK DOWN TO A 7-YEAR LOW</Label6></Plate6></In></Center><Source6 at={0.4}>Toast restaurant tipping data, Q2 2025 & Q2 2026</Source6>
</>) },
  { from: 387.7, to: 394.2, back: (<><Stock6 n={70} dur={6.5} dim={0} graphics={true} />
<Stock6 n={60} from={3.28} dur={6.5} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={4.58} from="fade"><Plate6 at={4.58}><Label6 at={4.58} size={42} color={C6.accent}>…AND THE WAITRESS FEELS IT</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 394.2, to: 396.64, back: null, el: (<>
<Drift><Center x={960} y={150}><In at={0.1} out={1.42} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={40} color={C6.ink}>REMEMBER THAT WORD?</Label6></Plate6></In></Center><Center y={470}><Words text="PERSONAL." at={1.42} size={200} maxW={1500} hl={["PERSONAL."]} /></Center></Drift>
</>) },
  { from: 396.64, to: 402.22, back: (<><Stock6 n={23} dur={5.58} dim={0} graphics={true} />
<Stock6 n={19} from={3.22} dur={5.58} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.22} from="fade"><Plate6 at={3.22}><Label6 at={3.22} size={42} color={C6.accent}>SOMEBODY EARNED IT. YOU SAW IT.</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 402.22, to: 408.5, back: (<><Stock6 n={1} dur={6.28} dim={0} graphics={true} />
<Stock6 n={3} from={2.46} dur={6.28} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 408.5, to: 410.12, back: null, el: (<>
<Drift><Center x={640} y={540}><KioskScreen at={0.05} opts={["0%", "15%", "18%", "20%"]} prompt="ADD A TIP?" lines={[{ text: "Water", value: "$6.49" }]} sel={2} sc={1.15} /></Center><Center x={1450} y={540}><Stamp at={0.15} text="TOLL" size={170} /></Center></Drift>
</>) },
  { from: 410.12, to: 414.18, back: (<><Stock6 n={73} dur={4.06} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.4} from="fade"><Plate6 at={0.4}><Label6 at={0.4} size={42} color={C6.accent}>A TOLL THEY NEVER AGREED TO</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 414.18, to: 416.9, tag: [6, "Back to the Airport", true], hard: true, back: (<><Stock6 n={6} dur={2.72} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 416.9, to: 423.0, back: null, el: (<>
<Drift><Center x={960} y={540}><KioskScreen at={0.05} opts={["0%", "15%", "18%", "20%"]} head="SELF CHECKOUT · NO CASHIER" lines={[{ text: "Water", value: "$6.49" }]} sel={2} selAt={2.42} tip={{ text: "Tip (18%)", value: "$1.17", at: 2.42 }} sc={1.3} /></Center><Center x={960} y={980}><In at={4.52} from="fade"><Plate6 at={4.52}><Label6 at={4.52} size={40} color={C6.accent}>NOBODY THERE.</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 423.0, to: 433.72, back: (<><Stock6 n={5} dur={10.72} dim={0} graphics={true} />
<Stock6 n={3} from={7.22} dur={10.72} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.44} out={7.22} from="fade"><Plate6 at={3.44}><Label6 at={3.44} size={38} color={C6.ink}>BY LAW, A BOSS CAN'T KEEP A WORKER'S TIPS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.22} from="fade"><Plate6 at={7.22}><Label6 at={7.22} size={46} color={C6.accent}>NO WORKER. WHOSE TIP IS IT?</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 433.72, to: 437.71, back: null, el: (<>
<Evidence src="evidence/t15/nbc-water.png" size={[2880, 1800]} dur={3.99} frame="screen" marks={[{ x: 604, y: 600, w: 112, h: 40, at: 0.54 }]} zoom={0.8} source="NBC NEW YORK · OCT 2026" url="nbcnewyork.com" />
</>) },
  { from: 437.71, to: 441.41, back: null, el: (<>
<LiveClip file="broll/t15live/clay-live.mp4" from={0} dur={3.7} vol={1.0} whoAt={0.2} vertical who="DR. CLAY MOSS" role="NEWARK AIRPORT" src="VIA TIKTOK" />
</>) },
  { from: 441.41, to: 445.16, back: (<><Stock6 n={89} dur={3.75} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={38} color={C6.accent}>PORT AUTHORITY OF NY & NJ · RUNS THE AIRPORT</Label6></Plate6></In></Center><Source6 at={0.3}>Wikimedia Commons (public domain)</Source6>
</>) },
  { from: 445.16, to: 456.16, back: null, el: (<>
<Evidence src="evidence/t15/nbc-port.png" size={[2880, 1800]} dur={11.0} frame="screen" marks={[{ x: 268, y: 600, w: 828, h: 40, at: 2.36 }]} zoom={0.85} source="NBC NEW YORK · OCT 26, 2026" url="nbcnewyork.com" /><Center x={960} y={150}><In at={9.12} from="fade"><Plate6 at={9.12}><Label6 at={9.12} size={40} color={C6.accent}>TIP OPTION: REMOVE. IMMEDIATELY.</Label6></Plate6></In></Center>
</>) },
  { from: 456.16, to: 462.94, back: (<><Stock6 n={94} dur={6.78} dim={0} graphics={true} sepia />
<ArchiveFx /></>), el: (<>
<Center x={960} y={960}><In at={3.5} from="fade"><Plate6 at={3.5}><Label6 at={3.5} size={42} color={C6.accent}>DORIS COULD HAVE TOLD THEM · 1978</Label6></Plate6></In></Center><Source6 at={0.3}>Illustrative (Wikimedia, CC BY 2.0)</Source6>
</>) },
  { from: 462.94, to: 465.42, back: null, el: (<>
<Drift><Center y={470}><Words text="Americans didn't stop tipping PEOPLE." at={0.1} size={96} maxW={1500} hl={["PEOPLE."]} /></Center></Drift>
</>) },
  { from: 465.42, to: 468.24, back: null, el: (<>
<Drift><Center x={960} y={470}><KioskScreen at={0.05} opts={["18%", "20%", "25%"]} prompt="ADD A TIP?" lines={[{ text: "Water", value: "$6.49" }]} noAt={0.6} sc={1.15} /></Center><Center x={960} y={980}><In at={0.9} from="fade"><Plate6 at={0.9}><Label6 at={0.9} size={48} color={C6.accent}>THEY STOPPED TIPPING SCREENS.</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 468.24, to: 471.28, tag: [7, "Three Roads", true], hard: true, back: (<><Stock6 n={34} dur={3.04} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.28} from="fade"><Plate6 at={2.28}><Label6 at={2.28} size={46} color={C6.accent}>NOBODY KNOWS.</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 471.28, to: 476.74, back: null, el: (<>
<Drift><Center y={540}><ThreeRoads sc={1.15} roads={[{ text: "A “service charge”", sub: "No button to say no", at: 0.3 }, { text: "Price on the menu", sub: "Tipping goes away", at: 0.7 }, { text: "No person at all", sub: "Kiosks and robots", at: 1.1 }]} /></Center></Drift>
</>) },
  { from: 476.74, to: 486.0, back: (<><Stock6 n={67} dur={9.26} dim={0} graphics={true} />
<Stock6 n={53} from={5.6} dur={9.26} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={7.34} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={44} color={C6.accent}>ROAD 1 · A “SERVICE CHARGE”</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.34} from="fade"><Plate6 at={7.34}><Label6 at={7.34} size={44} color={C6.loss}>NO BUTTON TO SAY NO</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 486.0, to: 491.9, back: null, el: (<>
<Drift><Center y={440}><BigNum at={0.1} size={230} color={C6.accent} label="ADDED TO EVERY CHECK · PORTLAND">18–20%</BigNum></Center></Drift>
</>) },
  { from: 491.9, to: 495.76, back: (<><Stock6 n={27} dur={3.86} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={40} color={C6.accent}>ROAD 2 · THE PRICE GOES BACK ON THE MENU</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 495.76, to: 503.18, back: (<><Stock6 n={84} dur={7.42} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={960}><In at={1.14} out={5.76} from="fade"><Plate6 at={1.14}><Label6 at={1.14} size={38} color={C6.accent}>DANNY MEYER · THE MAN WHO STARTED SHAKE SHACK</Label6></Plate6></In></Center><Center x={960} y={960}><In at={5.76} from="fade"><Plate6 at={5.76}><Label6 at={5.76} size={46} color={C6.accent}>2015 · HE TRIED IT</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons, CC BY 2.0</Source6>
</>) },
  { from: 503.18, to: 507.2, back: (<><Stock6 n={88} dur={4.02} dim={0} graphics={true} />
<Stock6 n={67} from={2.14} dur={4.02} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={46} color={C6.accent}>NO TIPPING · HIGHER PRICES</Label6></Plate6></In></Center><Source6 at={0.3}>Gramercy Tavern, NYC (Wikimedia, CC BY 2.0) · Restaurant Dive</Source6>
</>) },
  { from: 507.2, to: 513.96, back: null, el: (<>
<Drift><Center y={400}><BigNum at={0.1} size={230} color={C6.loss} label="OF HIS EXPERIENCED SERVERS LEFT">UP TO 40%</BigNum></Center><Center x={1380} y={760}><Stamp at={5.2} text="2020: TIPS ARE BACK" size={60} /></Center><Source6 at={0.4}>Restaurant Dive · Restaurant Hospitality</Source6></Drift>
</>) },
  { from: 513.96, to: 516.96, back: (<><Stock6 n={71} dur={3.0} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 516.96, to: 523.32, back: (<><Stock6 n={65} dur={6.36} dim={0} graphics={true} />
<Stock6 n={92} from={4.76} dur={6.36} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={44} color={C6.accent}>ROAD 3 · NO PERSON AT ALL</Label6></Plate6></In></Center><Source6 at={0.3}>Wikimedia Commons (CC BY-SA 4.0)</Source6>
</>) },
  { from: 523.32, to: 529.16, back: (<><Stock6 n={62} dur={5.84} dim={0} graphics={true} />
<Stock6 n={61} from={3.36} dur={5.84} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.36} from="fade"><Plate6 at={3.36}><Label6 at={3.36} size={44} color={C6.accent}>WHO EXACTLY ARE YOU THANKING?</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 529.16, to: 535.66, back: (<><Stock6 n={63} dur={6.5} dim={0.6} graphics={true} /></>), el: (<>
<Center y={440}><BigNum at={0.1} size={230} color={C6.accent} label="WOULD TIP LESS IF AI HELPED SERVE">46%</BigNum></Center><Source6 at={0.4}>Toast guest survey, July 2026 (850 diners)</Source6>
</>) },
  { from: 535.66, to: 539.32, back: null, el: (<>
<Drift><Center y={540}><ThreeRoads sc={1.15} at={0.05} allAt={2.1} roads={[{ text: "A “service charge”", sub: "No button to say no", at: 0.05 }, { text: "Price on the menu", sub: "Tipping goes away", at: 0.05 }, { text: "No person at all", sub: "Kiosks and robots", at: 0.05 }]} /></Center></Drift>
</>) },
  { from: 539.32, to: 541.84, back: (<><Stock6 n={78} dur={2.52} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 541.84, to: 547.14, back: null, el: (<>
<Drift><Center y={420}><Words text="A tip is a thank-you you give a PERSON." at={0.1} size={86} maxW={1500} hl={["PERSON."]} /></Center><Center x={960} y={760}><In at={2.9} from="fade"><Plate6 at={2.9}><Label6 at={2.9} size={46} color={C6.accent}>NOT A FEE A SCREEN TAKES</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 547.14, to: 551.52, back: (<><Stock6 n={16} dur={4.38} dim={0} graphics={true} />
<Stock6 n={58} from={2.94} dur={4.38} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.94} from="fade"><Plate6 at={2.94}><Label6 at={2.94} size={40} color={C6.accent}>1 · A PERSON SERVED YOU? THEY EARNED IT</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 551.52, to: 557.14, back: null, el: (<>
<Drift><Center x={960} y={470}><KioskScreen at={0.05} opts={["18%", "20%", "25%"]} prompt="ADD A TIP?" lines={[{ text: "Water", value: "$6.49" }]} noAt={3.88} sc={1.15} /></Center><Center x={960} y={980}><In at={3.88} from="fade"><Plate6 at={3.88}><Label6 at={3.88} size={40} color={C6.accent}>2 · NOBODY BEHIND IT? “NO TIP” IS FINE</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 557.14, to: 561.04, back: (<><Stock6 n={67} dur={3.9} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={38} color={C6.accent}>3 · SERVICE CHARGE ON THE BILL? DON'T TIP TWICE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 561.04, to: 568.48, back: (<><Stock6 n={81} dur={7.44} dim={0} graphics={true} />
<Stock6 n={50} from={3.22} dur={7.44} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={40} color={C6.accent}>KEEP TIPPING — OR REAL PRICES ON THE MENU?</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 568.48, to: 580.88, back: (<><Stock6 n={79} dur={12.4} dim={0} graphics={true} />
<Stock6 n={80} from={2.56} dur={12.4} dim={0} graphics={true} /></>), el: (<>
<Subscribe6 at={2.56} /><Center x={960} y={880}><In at={6.08} from="fade"><Plate6 at={6.08}><Label6 at={6.08} size={38} color={C6.accent}>ON A TV? SELECT “SUBSCRIBE” WITH YOUR REMOTE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
];

// звуковые эффекты — только на смысловые события (секунды ролика)
const SFX: [number, string, number][] = [[0.1, "ep06-pop", 0.25], [3.48, "ding", 0.25], [11.14, "ep06-pop", 0.25], [14.84, "ep06-stamp", 0.3], [17.92, "impact", 0.3], [24.35, "t02-paper", 0.3], [32.04, "click", 0.35], [34.82, "buzz", 0.25], [37.36, "ep06-kaching", 0.3], [42.79, "t02-paper", 0.3], [50.68, "ep06-counter", 0.3], [64.82, "click", 0.35], [69.78, "ep06-whoosh", 0.2], [73.11, "ep06-whoosh", 0.2], [84.66, "ep06-pop", 0.25], [89.36, "t02-paper", 0.3], [97.96, "ep06-pop", 0.25], [107.96, "ep06-pop", 0.25], [111.37, "t02-paper", 0.3], [125.16, "ep06-stamp", 0.35], [126.6, "ep06-pop", 0.25], [135.18, "ep06-stamp", 0.35], [142.36, "impact", 0.25], [152.5, "ep06-pop", 0.25], [153.47, "ep06-whoosh", 0.2], [162.08, "ep06-pop", 0.25], [168.28, "click", 0.3], [179.87, "ep06-whoosh", 0.2], [192.92, "ep06-counter", 0.3], [203.52, "ep06-pop", 0.25], [207.52, "ep06-kaching", 0.3], [223.04, "impact", 0.3], [223.69, "ep06-whoosh", 0.2], [228.94, "ep06-pop", 0.25], [234.54, "tick", 0.3], [239.68, "ep06-pop", 0.25], [245.5, "tick", 0.35], [248.74, "ep06-kaching", 0.3], [252.71, "t02-paper", 0.3], [259.4, "ep06-pop", 0.25], [267.08, "ep06-stamp", 0.35], [268.06, "impact", 0.3], [291.98, "ep06-pop", 0.25], [298.65, "ep06-whoosh", 0.2], [306.1, "ep06-pop", 0.25], [309.15, "t02-paper", 0.3], [326.1, "ep06-kaching", 0.3], [328.69, "ep06-pop", 0.25], [334.84, "click", 0.35], [340.62, "impact", 0.3], [349.38, "ep06-pop", 0.25], [354.42, "ep06-pop", 0.25], [369.18, "impact", 0.25], [373.27, "t02-paper", 0.3], [376.24, "ep06-stamp", 0.3], [386.02, "ep06-stamp", 0.3], [395.62, "ep06-pop", 0.25], [408.65, "ep06-stamp", 0.4], [414.23, "ep06-whoosh", 0.2], [419.32, "ding", 0.25], [432.3, "impact", 0.25], [433.77, "t02-paper", 0.3], [445.21, "t02-paper", 0.3], [454.28, "ep06-stamp", 0.35], [466.02, "click", 0.4], [468.29, "ep06-whoosh", 0.2], [471.58, "ep06-pop", 0.25], [471.98, "ep06-pop", 0.25], [472.38, "ep06-pop", 0.25], [486.05, "t02-paper", 0.3], [499.34, "ep06-pop", 0.25], [503.28, "ep06-stamp", 0.3], [507.3, "impact", 0.3], [512.4, "ep06-stamp", 0.3], [529.26, "ep06-pop", 0.25], [537.76, "ep06-pop", 0.25], [555.4, "click", 0.4], [571.04, "ep06-pop", 0.25]];

export const T15Tipping: React.FC = () => {
  const { fps } = useVideoConfig();
  setClips(CLIP_FN); // свой набор стоков при каждом рендере: в общем Root последним грузится чужой ролик
  return (
    <AbsoluteFill translate="no" className="notranslate" style={{ backgroundColor: C6.bgDeep }}>
      <Bg6 />
      <Sequence from={0}><Audio src={staticFile("audio/t15-voiceover.mp3")} startFrom={0} endAt={1192} volume={0.9} /></Sequence>
      <Sequence from={1282}><Audio src={staticFile("audio/t15-voiceover.mp3")} startFrom={1192} endAt={13041} volume={0.9} /></Sequence>
      <Sequence from={13242}><Audio src={staticFile("audio/t15-voiceover.mp3")} startFrom={13041} volume={0.9} /></Sequence>
      <Sequence from={0} durationInFrames={2210}><Audio src={staticFile("audio/t06/music-c0-open.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 0, [1182, 1197, 1277, 1292], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 0, [13121, 13136, 13237, 13252], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.075 * interpolate(f, [0, 30, 2180, 2210], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={2174} durationInFrames={2447}><Audio src={staticFile("audio/t05/music-c2-history.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 2174, [1182, 1197, 1277, 1292], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 2174, [13121, 13136, 13237, 13252], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.08 * interpolate(f, [0, 30, 2417, 2447], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={4585} durationInFrames={2143}><Audio src={staticFile("audio/t06/music-c3-fees.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 4585, [1182, 1197, 1277, 1292], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 4585, [13121, 13136, 13237, 13252], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.075 * interpolate(f, [0, 30, 2113, 2143], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={6691} durationInFrames={2285}><Audio src={staticFile("audio/t08/fact-or-friction.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 6691, [1182, 1197, 1277, 1292], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 6691, [13121, 13136, 13237, 13252], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.075 * interpolate(f, [0, 30, 2255, 2285], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={8940} durationInFrames={3503}><Audio src={staticFile("audio/t08/night-falls.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 8940, [1182, 1197, 1277, 1292], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 8940, [13121, 13136, 13237, 13252], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.075 * interpolate(f, [0, 30, 3473, 3503], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={12407} durationInFrames={1658}><Audio src={staticFile("audio/t08/shady-guise.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 12407, [1182, 1197, 1277, 1292], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 12407, [13121, 13136, 13237, 13252], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.075 * interpolate(f, [0, 30, 1628, 1658], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={14029} durationInFrames={3397}><Audio src={staticFile("audio/t12/music-c6-back.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 14029, [1182, 1197, 1277, 1292], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 14029, [13121, 13136, 13237, 13252], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.08 * interpolate(f, [0, 30, 3367, 3397], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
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
