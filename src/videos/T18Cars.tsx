import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig, interpolate } from "remotion";
import { Bg6, BigNum, Bug6, C6, Center, ChapterTag, Col, In, Label6, Scene6, setClips, Source6, Stock6, Subscribe6, Plate6, Words } from "../brand/hm6";
import { LiveSeq, Sticker, DataChain } from "../brand/t18";
import { UpDown } from "../brand/t17";
import { PaperQuote } from "../brand/t14";
import { Drift } from "../brand/t03";
import { Evidence, ArchiveFx } from "../brand/evidence";

// ===================================================================
// T18Cars — сгенерировано cloud/gen/build.py из плана cloud/gen/t18.py и пословной расшифровки.
// Не править руками: правки — в плане сцен, потом заново build.py.
// ===================================================================
export const T18CARS_DURATION_SEC = 917.14;
const CLIPS: Record<number, string> = {"1": "01-s-dealer-salesman", "2": "02-s-dealer-talking", "3": "03-s-dealer-man-buying", "4": "04-s-dealer-couple", "5": "05-s-dealer-signing", "6": "06-s-dealer-man-talk", "7": "07-s-lot-aerial-full", "8": "08-s-lot-storage-drone", "9": "09-s-lot-aerial-full2", "10": "10-s-lot-dolly", "11": "11-s-old-rusty-pickup", "12": "12-s-old-truck", "13": "13-s-old-truck-towed", "14": "14-s-truck-stopsign", "15": "15-s-tow-residential", "16": "16-s-tow-suv-flatbed", "17": "17-s-mechanic-repair", "18": "18-s-mechanic-under", "19": "19-s-mechanic-look-under", "20": "20-s-mechanic-hood", "21": "21-s-mechanic-engine-smoke", "22": "22-s-factory-auto", "23": "23-s-factory-robots", "24": "24-s-factory-pedestal", "25": "25-s-chip-close", "26": "26-s-chip-board", "27": "27-s-lot-empty-aerial", "28": "28-s-elderly-expenses", "29": "29-s-couple-kitchen-bills", "30": "30-s-couple-bills-argue", "31": "31-s-couple-kitchen-bills2", "32": "32-s-couple-phone-worried", "33": "33-s-card-reader", "34": "34-s-card-use", "35": "35-s-highway-coastal", "36": "36-s-highway-busy", "37": "37-s-truck-sunset", "38": "38-s-highway-sunset", "39": "39-s-steering-close", "40": "40-s-man-driving", "41": "41-s-traffic-jam", "42": "42-s-car-key", "43": "43-s-engine-start", "44": "44-s-calc-money", "45": "45-s-man-calc", "46": "46-s-counting-money", "47": "47-s-town-twilight", "48": "48-s-town-summer", "49": "49-s-seat-leather", "50": "50-s-man-showroom", "51": "51-s-doc-pointing", "52": "52-s-insurance-policy", "53": "53-s-cargo-port", "54": "54-s-cargo-aerial", "55": "55-s-steel-forge", "56": "56-s-man-car-bw", "57": "57-s-car-interior", "58": "58-s-gps-traffic", "59": "59-s-vintage-driveway", "60": "60-p-f150-1990", "61": "61-p-f150-1990b", "62": "62-p-lightning", "63": "63-p-lightning2", "64": "64-p-maverick", "65": "65-p-maverick2024", "66": "66-p-taurus", "67": "67-p-fiesta", "68": "68-p-fusion", "69": "69-p-versa", "70": "70-p-versa2", "71": "71-p-venue", "72": "72-p-civic2019", "73": "73-p-corolla2019", "74": "74-p-ford-dealer-tx", "75": "75-p-chevy-dealer-tx", "76": "76-p-rencen", "77": "77-p-bronco-sport", "78": "78-p-f150-2021", "79": "79-p-mustang", "80": "80-p-used-lot-ny", "81": "81-p-rouge-pano", "82": "82-p-rouge-f150"};
const LENS: Record<number, number> = {"1": 11.57, "2": 9.67, "3": 10.77, "4": 12.0, "5": 12.0, "6": 12.0, "7": 12.0, "8": 12.0, "9": 12.0, "10": 12.0, "11": 7.1, "12": 11.87, "13": 5.5, "14": 12.0, "15": 6.5, "16": 12.0, "17": 10.6, "18": 12.0, "19": 11.63, "20": 7.93, "21": 10.67, "22": 8.4, "23": 12.0, "24": 9.1, "25": 12.0, "26": 12.0, "27": 12.0, "28": 10.93, "29": 10.07, "30": 12.0, "31": 12.0, "32": 12.0, "33": 11.63, "34": 11.77, "35": 12.0, "36": 12.0, "37": 10.0, "38": 12.0, "39": 12.0, "40": 12.0, "41": 12.0, "42": 6.63, "43": 10.03, "44": 11.2, "45": 10.33, "46": 12.0, "47": 12.0, "48": 12.0, "49": 6.0, "50": 7.23, "51": 12.0, "52": 12.0, "53": 10.2, "54": 12.0, "55": 9.4, "56": 8.17, "57": 7.07, "58": 12.0, "59": 10.8, "60": 10.0, "61": 10.0, "62": 10.0, "63": 10.0, "64": 10.0, "65": 10.0, "66": 10.0, "67": 10.0, "68": 10.0, "69": 10.0, "70": 10.0, "71": 10.0, "72": 10.0, "73": 10.0, "74": 10.0, "75": 10.0, "76": 10.0, "77": 10.0, "78": 10.0, "79": 10.0, "80": 10.0, "81": 10.0, "82": 10.0};
const CLIP_FN = (n: number) => ({ src: staticFile(`broll/t18/${CLIPS[n]}.mp4`), len: LENS[n] ?? 10 });
setClips(CLIP_FN);

type Beat = { from: number; to: number; tag?: [number, string, boolean]; hard?: boolean; cut?: boolean; back: React.ReactNode; el: React.ReactNode };
const BEATS: Beat[] = [
  { from: 0.0, to: 6.64, hard: true, back: null, el: (<>
<LiveSeq dur={6.64} src="FORBES · CBS NEWS" clips={[{ f: "fb-row", len: 11.0 }, { f: "cbs-sticker", len: 3.0, at: 2.68 }]} /><Center x={960} y={150}><In at={2.68} out={5.22} from="fade"><Plate6 at={2.68}><Label6 at={2.68} size={42} color={C6.accent}>AVERAGE NEW CAR · $51,000+</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.22} from="fade"><Plate6 at={5.22}><Label6 at={5.22} size={56} color={C6.accent}>A RECORD</Label6></Plate6></In></Center><Source6 at={5.22}>Kelley Blue Book · October 2026</Source6>
</>) },
  { from: 6.64, to: 9.62, back: null, el: (<>
<LiveSeq dur={2.98} src="FORBES" clips={[{ f: "fb-storage", len: 15.0 }]} />
</>) },
  { from: 9.62, to: 15.76, back: null, el: (<>
<Evidence src="evidence/t18/cox-nov-atp.png" size={[2880, 1800]} dur={6.14} frame="screen" marks={[{ x: 260, y: 728, w: 94, h: 44, at: 4.28 }]} zoom={0.85} source="COX AUTOMOTIVE · KELLEY BLUE BOOK · NOV 2026" url="coxautoinc.com" />
</>) },
  { from: 15.76, to: 20.84, back: null, el: (<>
<LiveSeq dur={5.08} src="CBS NEWS" clips={[{ f: "cbs-palm-lot", len: 3.0 }, { f: "cbs-sale", len: 3.0, at: 2.54 }]} /><Center x={960} y={150}><In at={0.2} out={2.54} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>NOT GENEROSITY</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.54} from="fade"><Plate6 at={2.54}><Label6 at={2.54} size={42} color={C6.accent}>PEOPLE STOPPED BUYING</Label6></Plate6></In></Center>
</>) },
  { from: 20.84, to: 22.94, back: null, el: (<>
<LiveSeq dur={2.1} src="FORBES" clips={[{ f: "fb-flags", len: 8.0 }]} /><Center x={960} y={150}><In at={1.06} from="fade"><Plate6 at={1.06}><Label6 at={1.06} size={56} color={C6.accent}>NOVEMBER SALES · −8%</Label6></Plate6></In></Center><Source6 at={1.06}>CarPro · Dec 2026</Source6>
</>) },
  { from: 22.94, to: 31.34, back: null, el: (<>
<LiveSeq dur={8.4} src="CBS NEWS · WBZ · CBS NEWS BOSTON · CNBC" clips={[{ f: "cbs-bronco", len: 3.0 }, { f: "wbz-truck", len: 3.0, at: 2.7 }, { f: "cnbc-4", len: 6.0, at: 5.2 }]} /><Center x={960} y={150}><In at={0.2} out={2.7} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>FORD</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.7} out={5.2} from="fade"><Plate6 at={2.7}><Label6 at={2.7} size={42} color={C6.accent}>KILLED ITS CHEAP CARS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.2} from="fade"><Plate6 at={5.2}><Label6 at={5.2} size={42} color={C6.accent}>NOW PROMISING CHEAPER CARS</Label6></Plate6></In></Center>
</>) },
  { from: 31.34, to: 39.66, back: null, el: (<>
<LiveSeq dur={8.32} src="CBS NEWS · WMTW NEWS 8" clips={[{ f: "cbs-traffic", len: 5.0 }, { f: "wm-lot", len: 5.0, at: 5.54 }]} /><Center x={960} y={150}><In at={1.64} out={5.54} from="fade"><Plate6 at={1.64}><Label6 at={1.64} size={38} color={C6.accent}>THE ONE BIG THING YOU COULD COUNT ON</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.7} from="fade"><Plate6 at={6.7}><Label6 at={6.7} size={42} color={C6.accent}>…THAT PEOPLE WALK AWAY FROM</Label6></Plate6></In></Center>
</>) },
  { from: 39.66, to: 42.24, back: null, el: (<>
<LiveSeq dur={2.58} src="WBZ · CBS NEWS BOSTON" clips={[{ f: "wbz-signing", len: 5.0 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={50} color={C6.accent}>WHO IS PAYING FOR IT NOW?</Label6></Plate6></In></Center>
</>) },
  { from: 42.24, to: 45.8, tag: [1, "Today", true], hard: true, back: null, el: (<>
<Evidence src="evidence/t18/be-melissa.png" size={[2880, 1800]} dur={3.56} frame="screen" marks={[{ x: 753, y: 603, w: 148, h: 40, at: 0.62 }]} zoom={0.85} source="BLACK ENTERPRISE · VIA CNN" url="blackenterprise.com" />
</>) },
  { from: 45.8, to: 49.02, back: null, el: (<>
<LiveSeq dur={3.22} src="WMTW NEWS 8" clips={[{ f: "wm-keys-paper", len: 3.0 }]} /><Center x={960} y={150}><In at={1.1} from="fade"><Plate6 at={1.1}><Label6 at={1.1} size={42} color={C6.accent}>HER PAYMENT · $400 A MONTH</Label6></Plate6></In></Center>
</>) },
  { from: 49.02, to: 57.1, back: null, el: (<>
<LiveSeq dur={8.08} src="WMTW NEWS 8" clips={[{ f: "wm-honda-lot", len: 3.0 }, { f: "jax-3", len: 3.0, at: 2.68 }, { f: "wm-used-price", len: 5.0, at: 6.3 }]} /><Center x={960} y={150}><In at={1.2} out={4.78} from="fade"><Plate6 at={1.2}><Label6 at={1.2} size={42} color={C6.accent}>HER ACURA · TOTALED</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.3} from="fade"><Plate6 at={6.3}><Label6 at={6.3} size={42} color={C6.accent}>REPLACEMENT · A USED SUV</Label6></Plate6></In></Center>
</>) },
  { from: 57.1, to: 62.02, back: null, el: (<>
<Drift><Center y={520}><UpDown at={0.05} a={{ label: "BEFORE", value: "$400" }} b={{ label: "NOW · A USED SUV", value: "$1,100", at: 2.52 }} note="A MONTH" noteAt={3.44} /></Center></Drift>
</>) },
  { from: 62.02, to: 64.32, back: null, el: (<>
<LiveSeq dur={2.3} src="WMTW NEWS 8" clips={[{ f: "wm-crv", len: 3.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={56} color={C6.accent}>FOR A USED CAR</Label6></Plate6></In></Center>
</>) },
  { from: 64.32, to: 72.96, back: null, el: (<>
<LiveSeq dur={8.64} src="NEWS4JAX · CBS NEWS" clips={[{ f: "jax-1", len: 5.0 }, { f: "jax-2", len: 6.0, at: 2.5 }, { f: "cbs-sticker2", len: 3.0, at: 5.8 }]} /><Center x={960} y={150}><In at={2.5} from="fade"><Plate6 at={2.5}><Label6 at={2.5} size={40} color={C6.accent}>1 IN 5 NEW-CAR LOANS · $1,000+ A MONTH</Label6></Plate6></In></Center><Source6 at={2.5}>Edmunds · 2026</Source6>
</>) },
  { from: 72.96, to: 77.8, back: null, el: (<>
<LiveSeq dur={4.84} src="CBS NEWS · WMTW NEWS 8" clips={[{ f: "cbs-desk", len: 3.0 }, { f: "wm-desk", len: 3.0, at: 2.94 }]} /><Center x={960} y={150}><In at={1.72} out={2.94} from="fade"><Plate6 at={1.72}><Label6 at={1.72} size={60} color={C6.accent}>THAT'S RENT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.94} from="fade"><Plate6 at={2.94}><Label6 at={2.94} size={60} color={C6.accent}>…WITH CUP HOLDERS</Label6></Plate6></In></Center>
</>) },
  { from: 77.8, to: 82.64, back: null, el: (<>
<LiveSeq dur={4.84} src="ABC7 CHICAGO · NBC4" clips={[{ f: "abc7-1", len: 3.0 }, { f: "nbc4-1", len: 5.0, at: 2.32 }]} /><Center x={960} y={150}><In at={2.32} from="fade"><Plate6 at={2.32}><Label6 at={2.32} size={40} color={C6.accent}>IT'S THE WAY THEY GET YOU TO THE PRICE</Label6></Plate6></In></Center>
</>) },
  { from: 82.64, to: 89.14, back: null, el: (<>
<LiveSeq dur={6.5} src="NBC4 · FOX 13" clips={[{ f: "nbc4-1", len: 5.0 }, { f: "fox13-2", len: 9.0, at: 3.66 }]} /><Center x={960} y={150}><In at={0.1} out={3.66} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>SAN ANTONIO · A NEW FORD PICKUP</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.66} from="fade"><Plate6 at={3.66}><Label6 at={3.66} size={42} color={C6.accent}>ORDER ACCEPTED · DEAL DONE</Label6></Plate6></In></Center>
</>) },
  { from: 89.14, to: 95.2, back: null, el: (<>
<Evidence src="evidence/t18/tfl-sanantonio.png" size={[2880, 1800]} dur={6.06} frame="screen" marks={[{ x: 966, y: 603, w: 92, h: 34, at: 3.9 }]} zoom={0.85} source="TFLTRUCK · READER REPORT · 2022" url="tfltruck.com" />
</>) },
  { from: 95.2, to: 97.3, back: null, el: (<>
<LiveSeq dur={2.1} src="NBC4 COLUMBUS" clips={[{ f: "nbc4-2", len: 3.5 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={60} color={C6.accent}>AFTER SAYING YES</Label6></Plate6></In></Center>
</>) },
  { from: 97.3, to: 105.4, back: null, el: (<>
<LiveSeq dur={8.1} src="FOX 13 · NBC4" clips={[{ f: "fox13-1", len: 6.0 }, { f: "nbc4-3", len: 4.0, at: 3.04 }]} /><Center x={960} y={150}><In at={3.04} from="fade"><Plate6 at={3.04}><Label6 at={3.04} size={40} color={C6.accent}>FLORIDA · ONE ELECTRIC FORD PICKUP</Label6></Plate6></In></Center><Center x={960} y={930}><In at={6.14} from="fade"><Plate6 at={6.14}><Label6 at={6.14} size={48} color={C6.accent}>“MARKET ADJUSTMENT”</Label6></Plate6></In></Center>
</>) },
  { from: 105.4, to: 113.46, back: (<><Stock6 n={62} dur={8.06} dim={0.55} graphics={true} /></>), el: (<>
<Center x={960} y={560}><Sticker at={0.05} model="FORD F-150 LIGHTNING" year="2022" w={760} rows={[{ label: "BASE PRICE", value: "MSRP", at: 0.05 }, { label: "MARKET ADJUSTMENT", value: "$69,554", at: 0.1, red: true }]} total={{ label: "TOTAL", value: "$140,603", at: 5.12 }} /></Center>
</>) },
  { from: 113.46, to: 116.92, back: null, el: (<>
<Evidence src="evidence/t18/iev-69554.png" size={[2880, 1800]} dur={3.46} frame="screen" marks={[{ x: 1280, y: 816, w: 273, h: 110, at: 0.05 }]} zoom={0.85} source="INSIDEEVS · 2022" url="insideevs.com" /><Center x={960} y={930}><In at={2.2} from="fade"><Plate6 at={2.2}><Label6 at={2.2} size={42} color={C6.accent}>THE DEALER: “A MISTAKE”</Label6></Plate6></In></Center>
</>) },
  { from: 116.92, to: 122.76, back: null, el: (<>
<LiveSeq dur={5.84} src="CBC NEWS" clips={[{ f: "cbc-2", len: 9.0 }]} /><Center x={960} y={150}><In at={2.12} out={3.96} from="fade"><Plate6 at={2.12}><Label6 at={2.12} size={42} color={C6.accent}>MEANT TO WRITE $5,000…</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.96} from="fade"><Plate6 at={3.96}><Label6 at={3.96} size={42} color={C6.accent}>…HAND WROTE $70,000</Label6></Plate6></In></Center>
</>) },
  { from: 122.76, to: 130.26, back: (<><Stock6 n={64} dur={7.5} dim={0} graphics={true} />
<Stock6 n={65} from={5.58} dur={7.5} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.72} out={5.58} from="fade"><Plate6 at={2.72}><Label6 at={2.72} size={42} color={C6.accent}>FORD MAVERICK · BUILT FOR A BUDGET</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.58} from="fade"><Plate6 at={5.58}><Label6 at={5.58} size={42} color={C6.accent}>ABOUT $20,000</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons · CC BY-SA 4.0</Source6>
</>) },
  { from: 130.26, to: 135.74, back: null, el: (<>
<Evidence src="evidence/t18/ct-maverick.png" size={[2880, 1800]} dur={5.48} frame="screen" marks={[{ x: 1376, y: 594, w: 110, h: 48, at: 2.42 }]} zoom={0.85} source="CLEANTECHNICA · APRIL 2022" url="cleantechnica.com" />
</>) },
  { from: 135.74, to: 142.92, back: null, el: (<>
<LiveSeq dur={7.18} src="NEWS4JAX · 6ABC" clips={[{ f: "jax-6", len: 5.0 }, { f: "onstar-5", len: 6.0, at: 5.08 }]} /><Center x={960} y={150}><In at={2.94} out={5.08} from="fade"><Plate6 at={2.94}><Label6 at={2.94} size={42} color={C6.accent}>THE MOST BRAZEN PART</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.08} from="fade"><Plate6 at={5.08}><Label6 at={5.08} size={42} color={C6.accent}>HAS NOTHING TO DO WITH BUYING</Label6></Plate6></In></Center>
</>) },
  { from: 142.92, to: 151.5, back: null, el: (<>
<LiveSeq dur={8.58} src="6ABC PHILADELPHIA" clips={[{ f: "onstar-1", len: 6.0 }, { f: "onstar-4", len: 3.0, at: 3.84 }, { f: "onstar-2", len: 6.0, at: 5.76 }]} /><Center x={960} y={150}><In at={0.2} out={3.84} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={38} color={C6.accent}>WHAT YOUR CAR DID AFTER YOU DROVE IT HOME</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.84} out={5.76} from="fade"><Plate6 at={3.84}><Label6 at={3.84} size={42} color={C6.accent}>WHO IT WAS TALKING TO</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.76} from="fade"><Plate6 at={5.76}><Label6 at={5.76} size={42} color={C6.accent}>WHO GOT PAID</Label6></Plate6></In></Center>
</>) },
  { from: 151.5, to: 162.34, back: null, el: (<>
<LiveSeq dur={10.84} src="1990 FORD DEALER AD · WMTW NEWS 8" clips={[{ f: "f90-1", len: 6.0 }, { f: "wm-aerial-dealer", len: 5.0, at: 2.4 }, { f: "wbz-aerial", len: 2.5, at: 7.78 }]} /><Center x={960} y={150}><In at={2.4} from="fade"><Plate6 at={2.4}><Label6 at={2.4} size={40} color={C6.accent}>FIRST · HOW THE DEAL USED TO WORK</Label6></Plate6></In></Center>
</>) },
  { from: 162.34, to: 171.48, tag: [2, "The Old Deal", true], hard: true, back: null, el: (<>
<LiveSeq dur={9.14} src="FORD TRUCKS TV AD · 1990" clips={[{ f: "f90-2", len: 6.0 }]} /><Center x={1380} y={560}><Sticker at={0.05} model="FORD F-SERIES" year="1990" w={560} rows={[{ label: "FORD F-SERIES PICKUP", value: "NEW", at: 0.3 }]} total={{ label: "FROM", value: "$11,211", at: 5.88 }} /></Center>
</>) },
  { from: 171.48, to: 181.06, back: (<><Stock6 n={60} dur={9.58} dim={0} graphics={true} sepia />
<Stock6 n={61} from={4.48} dur={9.58} dim={0} graphics={true} sepia />
<ArchiveFx /></>), el: (<>
<Center x={960} y={150}><In at={2.22} out={4.48} from="fade"><Plate6 at={2.22}><Label6 at={2.22} size={42} color={C6.accent}>YOU WORKED · YOU SAVED A LITTLE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.48} out={6.88} from="fade"><Plate6 at={4.48}><Label6 at={4.48} size={42} color={C6.accent}>AND THE TRUCK WAS YOURS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.88} from="fade"><Plate6 at={6.88}><Label6 at={6.88} size={42} color={C6.accent}>NOT THE BANK'S FOR SEVEN YEARS</Label6></Plate6></In></Center><Source6 at={0.3}>1990 Ford F-150 · Photo: Wikimedia Commons · CC0 · CC BY-SA 4.0</Source6>
</>) },
  { from: 181.06, to: 193.6, back: (<><Stock6 n={72} dur={12.54} dim={0} graphics={true} />
<Stock6 n={73} from={5.4} dur={12.54} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={4.36} out={5.4} from="fade"><Plate6 at={4.36}><Label6 at={4.36} size={42} color={C6.accent}>2019 · HONDA CIVIC</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.4} out={9.7} from="fade"><Plate6 at={5.4}><Label6 at={5.4} size={42} color={C6.accent}>2019 · TOYOTA COROLLA</Label6></Plate6></In></Center><Center x={960} y={150}><In at={9.7} from="fade"><Plate6 at={9.7}><Label6 at={9.7} size={42} color={C6.accent}>BOTH STARTED UNDER $20,000</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons · CC BY-SA 4.0 · CC0</Source6>
</>) },
  { from: 193.6, to: 198.26, back: (<><Stock6 n={78} dur={4.66} dim={0} graphics={true} /></>), el: (<>
<Center x={1380} y={560}><Sticker at={0.05} model="FORD F-150 XL" year="2026" w={560} rows={[{ label: "FORD F-150 XL", value: "BASE", at: 0.2 }]} total={{ label: "FROM", value: "≈$40,000", at: 2.5 }} /></Center><Source6 at={0.3}>2021 Ford F-150 · Photo: Wikimedia Commons · CC BY-SA 4.0</Source6>
</>) },
  { from: 198.26, to: 204.88, back: null, el: (<>
<LiveSeq dur={6.62} src="WMTW NEWS 8 · CBS NEWS" clips={[{ f: "wm-aerial2", len: 6.0 }, { f: "cbs-lot-aerial", len: 3.0, at: 3.68 }]} /><Center x={960} y={150}><In at={0.2} out={3.68} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>AVERAGE FULL-SIZE PICKUP ON A LOT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.68} from="fade"><Plate6 at={3.68}><Label6 at={3.68} size={64} color={C6.accent}>≈ $72,000</Label6></Plate6></In></Center><Source6 at={3.68}>Kelley Blue Book via OPB · Nov 2026</Source6>
</>) },
  { from: 204.88, to: 215.32, back: null, el: (<>
<Evidence src="evidence/t18/ws-f150.png" size={[2880, 1800]} dur={10.44} frame="screen" marks={[{ x: 1054, y: 602, w: 54, h: 38, at: 6.06 }]} zoom={0.85} source="WOLF STREET · 2023" url="wolfstreet.com" />
</>) },
  { from: 215.32, to: 221.14, back: null, el: (<>
<LiveSeq dur={5.82} src="FORD TRUCKS TV AD · 1990" clips={[{ f: "f90-3", len: 6.0 }]} /><Center x={960} y={150}><In at={2.7} out={4.16} from="fade"><Plate6 at={2.7}><Label6 at={2.7} size={42} color={C6.accent}>IT LAPPED INFLATION</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.16} from="fade"><Plate6 at={4.16}><Label6 at={4.16} size={42} color={C6.accent}>…AND THEN WAVED</Label6></Plate6></In></Center>
</>) },
  { from: 221.14, to: 230.24, back: (<><Stock6 n={38} dur={9.1} dim={0} graphics={true} />
<Stock6 n={56} from={6.1} dur={9.1} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.48} out={4.06} from="fade"><Plate6 at={1.48}><Label6 at={1.48} size={42} color={C6.accent}>THE DEAL FLIPPED</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.06} from="fade"><Plate6 at={4.06}><Label6 at={4.06} size={42} color={C6.accent}>ONE SENTENCE · REMEMBER IT</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 230.24, to: 235.12, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.05} text="Sometimes you can make more by making less." who="BUSINESS NEWS REPORT" src="AXIOS · JANUARY 2023" w={1300} /></Center></Drift>
</>) },
  { from: 235.12, to: 239.6, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.05} text="Sometimes you can make more by making less." who="BUSINESS NEWS REPORT" src="AXIOS · JANUARY 2023" w={1300} /></Center></Drift>
</>) },
  { from: 239.6, to: 245.2, back: (<><Stock6 n={44} dur={5.6} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={4.18} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>FORTUNE-COOKIE ADVICE?</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.18} from="fade"><Plate6 at={4.18}><Label6 at={4.18} size={56} color={C6.accent}>A BUSINESS PLAN</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 245.2, to: 252.48, tag: [3, "Why It Got Hard", true], hard: true, back: (<><Stock6 n={24} dur={7.28} dim={0} graphics={true} />
<Stock6 n={10} from={3.58} dur={7.28} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.86} from="fade"><Plate6 at={1.86}><Label6 at={1.86} size={42} color={C6.accent}>NOT A VILLAIN · A DECISION</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 252.48, to: 257.24, back: null, el: (<>
<LiveSeq dur={4.76} src="CBS CHICAGO · 2018" clips={[{ f: "chi-2", len: 3.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>TO BE FAIR</Label6></Plate6></In></Center>
</>) },
  { from: 257.24, to: 264.54, back: null, el: (<>
<LiveSeq dur={7.3} src="CNBC · CBS CHICAGO" clips={[{ f: "cnbc-4", len: 6.0 }, { f: "chi-4", len: 4.0, at: 6.18 }]} /><Center x={960} y={150}><In at={3.24} out={6.18} from="fade"><Plate6 at={3.24}><Label6 at={3.24} size={40} color={C6.accent}>2018 · AMERICANS BUY TRUCKS AND SUVS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.18} from="fade"><Plate6 at={6.18}><Label6 at={6.18} size={42} color={C6.accent}>NOT SEDANS</Label6></Plate6></In></Center>
</>) },
  { from: 264.54, to: 270.08, back: null, el: (<>
<Evidence src="evidence/t18/tc-ford2018.png" size={[2880, 1800]} dur={5.54} frame="screen" marks={[{ x: 889, y: 686, w: 327, h: 80, at: 3.22 }]} zoom={0.75} source="TECHCRUNCH · APRIL 25, 2018" url="techcrunch.com" />
</>) },
  { from: 270.08, to: 275.88, back: (<><Stock6 n={67} dur={5.8} dim={0} graphics={true} />
<Stock6 n={68} from={2.0} dur={5.8} dim={0} graphics={true} />
<Stock6 n={66} from={2.96} dur={5.8} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.05} out={2.0} from="fade"><Plate6 at={0.05}><Label6 at={0.05} size={42} color={C6.accent}>FIESTA · FOCUS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.0} out={2.96} from="fade"><Plate6 at={2.0}><Label6 at={2.0} size={42} color={C6.accent}>FUSION</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.96} out={5.12} from="fade"><Plate6 at={2.96}><Label6 at={2.96} size={42} color={C6.accent}>TAURUS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.12} from="fade"><Plate6 at={5.12}><Label6 at={5.12} size={64} color={C6.accent}>GONE</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons · CC BY 2.0 · CC BY-SA 4.0 · CC BY 4.0</Source6>
</>) },
  { from: 275.88, to: 281.2, back: (<><Stock6 n={79} dur={5.32} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.36} from="fade"><Plate6 at={1.36}><Label6 at={1.36} size={42} color={C6.accent}>ONLY THE MUSTANG SURVIVED</Label6></Plate6></In></Center><Source6 at={0.3}>2024 Ford Mustang · Photo: Wikimedia Commons · CC BY-SA 4.0</Source6>
</>) },
  { from: 281.2, to: 291.88, back: null, el: (<>
<LiveSeq dur={10.68} src="CBS CHICAGO · NEWSY" clips={[{ f: "chi-5", len: 4.0 }, { f: "scripps-4", len: 3.0, at: 3.54 }]} /><Center x={960} y={150}><In at={0.2} out={5.48} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={36} color={C6.accent}>FORD: DEMAND FALLING · NOT PROFITABLE ENOUGH</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.48} from="fade"><Plate6 at={5.48}><Label6 at={5.48} size={48} color={C6.accent}>~90% · TRUCKS · SUVS · WORK VANS</Label6></Plate6></In></Center><Source6 at={5.48}>NPR · TechCrunch · 2018</Source6>
</>) },
  { from: 291.88, to: 294.34, back: null, el: (<>
<LiveSeq dur={2.46} src="WBZ · CBS NEWS BOSTON" clips={[{ f: "wbz-show", len: 5.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={40} color={C6.accent}>FAIR ENOUGH · PEOPLE WERE BUYING TRUCKS</Label6></Plate6></In></Center>
</>) },
  { from: 294.34, to: 300.54, back: null, el: (<>
<LiveSeq dur={6.2} src="CBS CHICAGO · NEWSY" clips={[{ f: "chi-3", len: 3.0 }, { f: "scripps-2", len: 6.0, at: 3.02 }]} /><Center x={960} y={150}><In at={0.1} out={3.02} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>WHAT DISAPPEARED WITH THE SEDANS?</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.02} from="fade"><Plate6 at={3.02}><Label6 at={3.02} size={42} color={C6.accent}>THE CHEAPEST WAY INTO A NEW FORD</Label6></Plate6></In></Center>
</>) },
  { from: 300.54, to: 302.5, back: null, el: (<>
<LiveSeq dur={1.96} src="CBS BOSTON · 2021" clips={[{ f: "chip-1", len: 3.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>THEN CAME THE PANDEMIC</Label6></Plate6></In></Center>
</>) },
  { from: 302.5, to: 307.7, back: (<><Stock6 n={26} dur={5.2} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={40} color={C6.accent}>A CHIP SMALLER THAN YOUR FINGERNAIL</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 307.7, to: 310.66, back: null, el: (<>
<LiveSeq dur={2.96} src="CNBC · 2021" clips={[{ f: "chip-2", len: 9.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>NO CHIP · NO CAR</Label6></Plate6></In></Center>
</>) },
  { from: 310.66, to: 325.48, back: null, el: (<>
<LiveSeq dur={14.82} src="ABC7 CHICAGO · CBS BOSTON" clips={[{ f: "chip-3", len: 9.0 }, { f: "chip-4", len: 9.0, at: 10.18 }]} /><Center x={960} y={150}><In at={2.5} out={3.52} from="fade"><Plate6 at={2.5}><Label6 at={2.5} size={42} color={C6.accent}>DEALER LOTS WENT EMPTY</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.52} out={10.18} from="fade"><Plate6 at={3.52}><Label6 at={3.52} size={42} color={C6.accent}>SUMMER 2022 · 1.1 MILLION IN STOCK</Label6></Plate6></In></Center><Center x={960} y={150}><In at={10.18} from="fade"><Plate6 at={10.18}><Label6 at={10.18} size={42} color={C6.accent}>2019 · 3.5 MILLION+</Label6></Plate6></In></Center><Source6 at={3.52}>Axios · July 2022</Source6>
</>) },
  { from: 325.48, to: 333.86, back: (<><Stock6 n={55} dur={8.38} dim={0} graphics={true} />
<Stock6 n={53} from={1.6} dur={8.38} dim={0} graphics={true} />
<Stock6 n={23} from={3.04} dur={8.38} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.05} out={1.6} from="fade"><Plate6 at={0.05}><Label6 at={0.05} size={42} color={C6.accent}>STEEL ↑</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.6} out={3.04} from="fade"><Plate6 at={1.6}><Label6 at={1.6} size={42} color={C6.accent}>SHIPPING ↑</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.04} out={6.8} from="fade"><Plate6 at={3.04}><Label6 at={3.04} size={42} color={C6.accent}>SAFETY SYSTEMS ↑</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.8} from="fade"><Plate6 at={6.8}><Label6 at={6.8} size={42} color={C6.accent}>ALL TRUE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 333.86, to: 346.34, back: (<><Stock6 n={27} dur={12.48} dim={0.62} graphics={true} />
<Stock6 n={44} from={4.72} dur={12.48} dim={0.62} graphics={true} /></>), el: (<>
<Center y={480}><Words text="Fewer cars + higher costs = ?" at={0.1} size={104} maxW={1500} hl={["?"]} /></Center><Center y={760}><In at={11.22} from="fade"><Label6 at={11.22} size={84} color={C6.accent}>THE PRICE</Label6></In></Center>
</>) },
  { from: 346.34, to: 356.12, back: null, el: (<>
<LiveSeq dur={9.78} src="ABC7 CHICAGO · NBC4" clips={[{ f: "abc7-4", len: 6.0 }, { f: "nbc4-4", len: 4.0, at: 5.88 }]} /><Center x={960} y={150}><In at={3.88} out={4.72} from="fade"><Plate6 at={3.88}><Label6 at={3.88} size={42} color={C6.accent}>SHORTAGE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.72} out={5.88} from="fade"><Plate6 at={4.72}><Label6 at={4.72} size={42} color={C6.accent}>PRICES JUMP</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.88} out={7.08} from="fade"><Plate6 at={5.88}><Label6 at={5.88} size={42} color={C6.accent}>SHORTAGE ENDS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.08} from="fade"><Plate6 at={7.08}><Label6 at={7.08} size={42} color={C6.accent}>PRICES COME BACK DOWN</Label6></Plate6></In></Center>
</>) },
  { from: 356.12, to: 363.16, back: null, el: (<>
<LiveSeq dur={7.04} src="CBC NEWS · ABC7" clips={[{ f: "cbc-3", len: 5.0 }, { f: "abc7-6", len: 6.0, at: 2.02 }]} /><Center x={960} y={150}><In at={0.1} out={2.02} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>THAT'S NOT WHAT HAPPENED</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.02} from="fade"><Plate6 at={2.02}><Label6 at={2.02} size={40} color={C6.accent}>MUCH SMARTER · FOR YOU, MUCH WORSE</Label6></Plate6></In></Center>
</>) },
  { from: 363.16, to: 371.96, back: null, el: (<>
<LiveSeq dur={8.8} src="NEWSY" clips={[{ f: "scripps-3", len: 6.0 }]} /><Center x={960} y={150}><In at={2.9} out={5.7} from="fade"><Plate6 at={2.9}><Label6 at={2.9} size={42} color={C6.accent}>FORD'S CEO TOLD A MAGAZINE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.7} from="fade"><Plate6 at={5.7}><Label6 at={5.7} size={42} color={C6.accent}>IN HIS OWN WORDS</Label6></Plate6></In></Center>
</>) },
  { from: 371.96, to: 383.34, tag: [4, "The Reversal", true], hard: true, back: null, el: (<>
<Drift><Center y={520}><UpDown at={0.05} a={{ label: "JAN 2021 · PAID OVER STICKER", value: "2 IN 100" }} b={{ label: "JAN 2022", value: "80 IN 100", at: 9.34 }} note="EDMUNDS VIA ABC7" noteAt={9.34} /></Center></Drift>
</>) },
  { from: 383.34, to: 393.3, back: null, el: (<>
<LiveSeq dur={9.96} src="NBC4 · ABC7" clips={[{ f: "nbc4-3", len: 4.0 }, { f: "abc7-3", len: 3.0, at: 5.4 }]} /><Center x={960} y={150}><In at={2.74} out={5.4} from="fade"><Plate6 at={2.74}><Label6 at={2.74} size={38} color={C6.accent}>THE STICKER WAS WHERE HAGGLING STARTED</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.52} from="fade"><Plate6 at={7.52}><Label6 at={7.52} size={38} color={C6.accent}>YOU WALKED OUT A COUPLE THOUSAND UNDER</Label6></Plate6></In></Center>
</>) },
  { from: 393.3, to: 404.18, back: null, el: (<>
<LiveSeq dur={10.88} src="ABC7 CHICAGO · NBC4" clips={[{ f: "abc7-3", len: 3.0 }, { f: "nbc4-2", len: 3.5, at: 7.46 }]} /><Center x={960} y={150}><In at={2.18} out={7.46} from="fade"><Plate6 at={2.18}><Label6 at={2.18} size={42} color={C6.accent}>THE STICKER BECAME THE FLOOR</Label6></Plate6></In></Center><Center x={960} y={150}><In at={9.22} from="fade"><Plate6 at={9.22}><Label6 at={9.22} size={52} color={C6.accent}>“MARKET ADJUSTMENT”</Label6></Plate6></In></Center>
</>) },
  { from: 404.18, to: 415.36, back: (<><Stock6 n={27} dur={11.18} dim={0.6} graphics={true} />
<Stock6 n={9} from={8.92} dur={11.18} dim={0.6} graphics={true} /></>), el: (<>
<Center y={440}><BigNum at={5.82} size={220} color={C6.accent} label="2022 SALES · FEWEST SINCE 2011">13.7M</BigNum></Center>
</>) },
  { from: 415.36, to: 427.44, back: null, el: (<>
<LiveSeq dur={12.08} src="NEWSY · NEWS4JAX" clips={[{ f: "scripps-4", len: 3.0 }, { f: "cnbc-3", len: 6.0, at: 2.44 }, { f: "jax-5", len: 3.0, at: 8.7 }]} /><Center x={960} y={150}><In at={4.4} out={8.7} from="fade"><Plate6 at={4.4}><Label6 at={4.4} size={40} color={C6.accent}>CARMAKERS · BIGGEST PROFITS SINCE 2016</Label6></Plate6></In></Center><Center x={960} y={150}><In at={8.7} from="fade"><Plate6 at={8.7}><Label6 at={8.7} size={42} color={C6.accent}>DEALERS · RECORD PROFITS</Label6></Plate6></In></Center><Source6 at={4.4}>CNN via WRAL · 2023</Source6>
</>) },
  { from: 427.44, to: 431.72, back: null, el: (<>
<Drift><Center y={400}><Words text="Worst sales in a decade." at={0.1} size={96} maxW={1500} hl={["Worst"]} /></Center><Center y={640}><In at={1.78} from="fade"><Words text="Best profits in years." at={1.78} size={96} hl={["Best"]} /></In></Center></Drift>
</>) },
  { from: 431.72, to: 437.78, back: (<><Stock6 n={7} dur={6.06} dim={0.6} graphics={true} /></>), el: (<>
<Center y={520}><PaperQuote at={0.05} text="Make more by making less." who="THERE IT IS · IN REAL LIFE" src="AXIOS · JANUARY 2023" w={1200} /></Center>
</>) },
  { from: 437.78, to: 446.1, back: null, el: (<>
<Evidence src="evidence/t18/aol-farley.png" size={[2880, 1800]} dur={8.32} frame="screen" zoom={0.7} source="CAR AND DRIVER INTERVIEW VIA AOL · 2026" url="aol.com" />
</>) },
  { from: 446.1, to: 449.84, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.05} text="If you could build a vehicle, you were going to sell it basically at 30 or 40 percent higher prices than before COVID." who="JIM FARLEY · FORD CEO" src="CAR AND DRIVER · 2026" w={1500} /></Center></Drift>
</>) },
  { from: 449.84, to: 459.04, back: (<><Stock6 n={2} dur={9.2} dim={0.6} graphics={true} /></>), el: (<>
<Center y={440}><BigNum at={0.05} size={220} color={C6.accent} label="HIGHER THAN BEFORE COVID">30–40%</BigNum></Center><Center x={960} y={930}><In at={6.58} from="fade"><Plate6 at={6.58}><Label6 at={6.58} size={40} color={C6.accent}>FOR BASICALLY THE SAME KIND OF CAR</Label6></Plate6></In></Center>
</>) },
  { from: 459.04, to: 467.56, back: null, el: (<>
<Evidence src="evidence/t18/aol-farley2.png" size={[2880, 1800]} dur={8.52} frame="screen" marks={[{ x: 308, y: 906, w: 196, h: 48, at: 1.44 }]} zoom={0.85} source="CAR AND DRIVER VIA AOL · 2026" url="aol.com" /><Center x={960} y={930}><In at={4.46} from="fade"><Plate6 at={4.46}><Label6 at={4.46} size={40} color={C6.accent}>A SIGNAL THAT MAKES YOU RICH…</Label6></Plate6></In></Center>
</>) },
  { from: 467.56, to: 472.42, back: (<><Stock6 n={26} dur={4.86} dim={0} graphics={true} />
<Stock6 n={22} from={1.42} dur={4.86} dim={0} graphics={true} />
<Stock6 n={78} from={3.1} dur={4.86} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.05} out={1.42} from="fade"><Plate6 at={0.05}><Label6 at={0.05} size={42} color={C6.accent}>CHIPS ✓</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.42} out={3.1} from="fade"><Plate6 at={1.42}><Label6 at={1.42} size={42} color={C6.accent}>FACTORIES ✓</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.1} from="fade"><Plate6 at={3.1}><Label6 at={3.1} size={42} color={C6.accent}>TRUCKS ✓</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 472.42, to: 475.36, back: null, el: (<>
<Drift><Center x={960} y={540}><Sticker at={0.05} model="THE PRICES DIDN'T COME BACK" year="2026" w={760} rows={[{ label: "AVERAGE NEW VEHICLE", value: "OCT 2026", at: 0.05 }]} total={{ label: "PRICE", value: "$51,000+", at: 0.25 }} stamp="STILL UP" stampAt={0.5} /></Center></Drift>
</>) },
  { from: 475.36, to: 485.58, tag: [5, "The Price of Less", true], hard: true, back: null, el: (<>
<LiveSeq dur={10.22} src="CNBC · 2026" clips={[{ f: "cnbc-1", len: 6.0 }, { f: "cnbc-5", len: 6.0, at: 7.12 }]} /><Center x={960} y={150}><In at={7.12} from="fade"><Plate6 at={7.12}><Label6 at={7.12} size={40} color={C6.accent}>2024 · THREE NEW CARS UNDER $20,000</Label6></Plate6></In></Center>
</>) },
  { from: 485.58, to: 488.42, back: null, el: (<>
<LiveSeq dur={2.84} src="CNBC" clips={[{ f: "cnbc-6", len: 6.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>MITSUBISHI MIRAGE · PULLED</Label6></Plate6></In></Center>
</>) },
  { from: 488.42, to: 494.4, back: (<><Stock6 n={69} dur={5.98} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.0} from="fade"><Plate6 at={1.0}><Label6 at={1.0} size={40} color={C6.accent}>NISSAN VERSA · $17,390 · CANCELED</Label6></Plate6></In></Center><Source6 at={0.3}>2020 Nissan Versa · Photo: Wikimedia Commons · CC BY-SA 4.0</Source6>
</>) },
  { from: 494.4, to: 502.0, back: (<><Stock6 n={27} dur={7.6} dim={0.65} graphics={true} /></>), el: (<>
<Center y={440}><BigNum at={2.42} size={320} color={C6.accent} label="NEW CARS UNDER $20,000">0</BigNum></Center><Source6 at={2.42}>CNN via KRDO · Carscoops · KBB</Source6>
</>) },
  { from: 502.0, to: 509.44, back: (<><Stock6 n={71} dur={7.44} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={4.76} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={40} color={C6.accent}>CHEAPEST NEW VEHICLE · HYUNDAI VENUE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.76} from="fade"><Plate6 at={4.76}><Label6 at={4.76} size={64} color={C6.accent}>$22,150</Label6></Plate6></In></Center><Source6 at={0.3}>2023 Hyundai Venue · Photo: Wikimedia Commons · CC BY-SA 4.0</Source6>
</>) },
  { from: 509.44, to: 515.26, back: null, el: (<>
<Drift><Center x={960} y={540}><Sticker at={0.05} model="HYUNDAI VENUE" year="2026" w={760} rows={[{ label: "BASE PRICE", value: "$22,150", at: 0.05 }, { label: "TAX", value: "+", at: 0.72 }, { label: "TITLE", value: "+", at: 1.58 }, { label: "“PROTECTION”", value: "+ ???", at: 3.92, red: true }]} /></Center></Drift>
</>) },
  { from: 515.26, to: 519.62, back: (<><Stock6 n={29} dur={4.36} dim={0} graphics={true} />
<Stock6 n={31} from={2.94} dur={4.36} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.94} from="fade"><Plate6 at={2.94}><Label6 at={2.94} size={56} color={C6.accent}>THEY STRETCHED</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 519.62, to: 526.54, back: (<><Stock6 n={44} dur={6.92} dim={0.6} graphics={true} /></>), el: (<>
<Center y={440}><BigNum at={4.06} size={220} color={C6.accent} label="AVERAGE NEW-CAR PAYMENT · RECORD">$787</BigNum></Center>
</>) },
  { from: 526.54, to: 531.82, back: (<><Stock6 n={28} dur={5.28} dim={0} graphics={true} /></>), el: (<>
<Center y={440}><BigNum at={3.12} size={200} color={C6.accent} label="OF $1,000+ BUYERS · LOANS OF 6+ YEARS">69%</BigNum></Center><Source6 at={3.12}>Edmunds · Q3 2026</Source6>
</>) },
  { from: 531.82, to: 542.26, back: null, el: (<>
<LiveSeq dur={10.44} src="WMTW NEWS 8 · WBZ · CBS NEWS BOSTON · NEWS4JAX" clips={[{ f: "wm-engine", len: 3.0 }, { f: "cnbc-2", len: 3.0, at: 3.84 }, { f: "wbz-hood", len: 3.0, at: 6.32 }, { f: "jax-6", len: 5.0, at: 7.44 }]} /><Center x={960} y={150}><In at={0.05} out={3.84} from="fade"><Plate6 at={0.05}><Label6 at={0.05} size={60} color={C6.accent}>6 YEARS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.22} out={6.32} from="fade"><Plate6 at={5.22}><Label6 at={5.22} size={42} color={C6.accent}>NEW TIRES</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.32} out={7.44} from="fade"><Plate6 at={6.32}><Label6 at={6.32} size={42} color={C6.accent}>NEW BRAKES</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.44} from="fade"><Plate6 at={7.44}><Label6 at={7.44} size={42} color={C6.accent}>NEW BATTERY · STILL PAYING</Label6></Plate6></In></Center>
</>) },
  { from: 542.26, to: 546.58, back: null, el: (<>
<Evidence src="evidence/t18/be-melissa.png" size={[2880, 1800]} dur={4.32} frame="screen" marks={[{ x: 687, y: 659, w: 81, h: 40, at: 0.05 }]} zoom={0.85} source="BLACK ENTERPRISE · VIA CNN" url="blackenterprise.com" />
</>) },
  { from: 546.58, to: 554.34, back: null, el: (<>
<Drift><Center x={960} y={540}><Sticker at={0.05} model="MELISSA'S USED SUV" year="LOAN" w={760} rows={[{ label: "INTEREST RATE", value: "15%", at: 2.08, red: true }, { label: "LOAN TERM", value: "72 MONTHS", at: 6.46, red: true }]} total={{ label: "PAYMENT", value: "$1,100/MO", at: 3.38 }} /></Center></Drift>
</>) },
  { from: 554.34, to: 561.88, back: (<><Stock6 n={33} dur={7.54} dim={0} graphics={true} />
<Stock6 n={32} from={4.04} dur={7.54} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={4.04} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>CAR PAYMENT ↑ · RENT ↑</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.04} from="fade"><Plate6 at={4.04}><Label6 at={4.04} size={40} color={C6.accent}>FOOD AND UTILITIES · ON CREDIT CARDS</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 561.88, to: 567.2, back: null, el: (<>
<LiveSeq dur={5.32} src="WMTW NEWS 8" clips={[{ f: "wm-crv", len: 3.0 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={38} color={C6.accent}>6 YEARS OF PAYMENTS · FOR A CAR ALREADY USED</Label6></Plate6></In></Center>
</>) },
  { from: 567.2, to: 580.22, back: null, el: (<>
<LiveSeq dur={13.02} src="ATLANTA NEWS FIRST · WTHR" clips={[{ f: "atl-1", len: 5.0 }, { f: "atl-3", len: 6.0, at: 4.0 }, { f: "wthr-1", len: 5.0, at: 6.78 }]} /><Center x={960} y={150}><In at={1.58} out={6.78} from="fade"><Plate6 at={1.58}><Label6 at={1.58} size={36} color={C6.accent}>1 IN 3 TRADE-INS · OWED MORE THAN IT WAS WORTH</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.78} from="fade"><Plate6 at={6.78}><Label6 at={6.78} size={40} color={C6.accent}>ROLLED INTO THE NEW LOAN · RECORD</Label6></Plate6></In></Center><Source6 at={1.58}>Edmunds · Q1 2026</Source6>
</>) },
  { from: 580.22, to: 587.06, back: null, el: (<>
<LiveSeq dur={6.84} src="WTHR · ATLANTA NEWS FIRST" clips={[{ f: "wthr-2", len: 6.0 }, { f: "atl-2", len: 5.0, at: 2.4 }]} /><Center x={960} y={150}><In at={0.1} out={2.4} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>NOT A NEW TRUCK…</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.4} from="fade"><Plate6 at={2.4}><Label6 at={2.4} size={40} color={C6.accent}>YOUR OLD TRUCK'S DEBT · IN THE BACKSEAT</Label6></Plate6></In></Center>
</>) },
  { from: 587.06, to: 599.64, back: null, el: (<>
<LiveSeq dur={12.58} src="DAYTON 24/7 NOW · CBS 8 SAN DIEGO" clips={[{ f: "repo-3", len: 6.0 }, { f: "repo-2", len: 5.0, at: 7.52 }]} /><Center x={960} y={150}><In at={4.84} out={9.54} from="fade"><Plate6 at={4.84}><Label6 at={4.84} size={48} color={C6.accent}>2024 · 1.73 MILLION REPOSSESSED</Label6></Plate6></In></Center><Center x={960} y={150}><In at={9.54} from="fade"><Plate6 at={9.54}><Label6 at={9.54} size={42} color={C6.accent}>THE MOST SINCE 2009</Label6></Plate6></In></Center><Source6 at={4.84}>Cox Automotive via CBT News</Source6>
</>) },
  { from: 599.64, to: 608.42, back: null, el: (<>
<LiveSeq dur={8.78} src="CBS 8 · DAYTON 24/7 NOW" clips={[{ f: "repo-4", len: 6.0 }, { f: "repo-1", len: 6.0, at: 5.24 }]} /><Center x={960} y={150}><In at={3.2} out={5.24} from="fade"><Plate6 at={3.2}><Label6 at={3.2} size={42} color={C6.accent}>“LESS” HAS A FACE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.24} from="fade"><Plate6 at={5.24}><Label6 at={5.24} size={40} color={C6.accent}>YOUR NEIGHBOR · HIS TRUCK ON A HOOK</Label6></Plate6></In></Center>
</>) },
  { from: 608.42, to: 620.84, back: null, el: (<>
<LiveSeq dur={12.42} src="WCCO · ABC7" clips={[{ f: "wcco-1", len: 6.0 }, { f: "abc7-6", len: 6.0, at: 3.66 }]} /><Center x={960} y={150}><In at={0.2} out={3.66} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>SOMETHING ELSE WAS HAPPENING</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.66} from="fade"><Plate6 at={3.66}><Label6 at={3.66} size={38} color={C6.accent}>WHAT YOUR CAR DID AFTER YOU DROVE IT HOME</Label6></Plate6></In></Center>
</>) },
  { from: 620.84, to: 626.8, tag: [6, "The Car That Sold You", true], hard: true, back: (<><Stock6 n={75} dur={5.96} dim={0} graphics={true} />
<Stock6 n={76} from={5.22} dur={5.96} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.62} from="fade"><Plate6 at={2.62}><Label6 at={2.62} size={42} color={C6.accent}>CHEVY · GMC · BUICK · CADILLAC</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons · CC BY-SA 3.0 · public domain</Source6>
</>) },
  { from: 626.8, to: 634.82, back: null, el: (<>
<LiveSeq dur={8.02} src="6ABC · ABC7" clips={[{ f: "onstar-1", len: 6.0 }, { f: "onstar-5", len: 6.0, at: 1.48 }, { f: "abc7-2", len: 3.0, at: 4.12 }]} /><Center x={960} y={150}><In at={1.48} out={4.12} from="fade"><Plate6 at={1.48}><Label6 at={1.48} size={42} color={C6.accent}>HARD BRAKE AT A YELLOW LIGHT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.12} from="fade"><Plate6 at={4.12}><Label6 at={4.12} size={42} color={C6.accent}>A FEW MILES OVER</Label6></Plate6></In></Center>
</>) },
  { from: 634.82, to: 646.26, back: (<><Stock6 n={58} dur={11.44} dim={0.5} graphics={true} />
<Stock6 n={57} from={7.26} dur={11.44} dim={0.5} graphics={true} /></>), el: (<>
<Center y={500}><Col gap={22}><In at={2.54} from="left"><Label6 at={2.54} size={52} color={C6.ink}>✔ TRIP START · TRIP END</Label6></In><In at={5.76} from="left"><Label6 at={5.76} size={52} color={C6.ink}>✔ EVERY HARD BRAKE</Label6></In><In at={7.26} from="left"><Label6 at={7.26} size={52} color={C6.ink}>✔ EVERY FAST START</Label6></In><In at={8.68} from="left"><Label6 at={8.68} size={52} color={C6.ink}>✔ EVERY TIME OVER THE LIMIT</Label6></In></Col></Center><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={40} color={C6.accent}>YOUR CAR WAS WRITING IT ALL DOWN</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 646.26, to: 660.84, back: (<><Stock6 n={58} dur={14.58} dim={0.72} graphics={true} />
<Stock6 n={57} from={8.14} dur={14.58} dim={0.72} graphics={true} /></>), el: (<>
<Center y={520}><DataChain title="ACCORDING TO ATTORNEYS GENERAL FROM 36 STATES" nodes={[{ text: "YOUR CAR", sub: "GM", at: 0.2 }, { text: "DATA BROKERS", sub: "SOLD TO", at: 5.48 }, { text: "INSURERS", sub: "RESOLD TO", at: 8.14 }, { text: "YOUR RATE", sub: "SOMETIMES RAISED", at: 13.1 }]} /></Center><Source6 at={0.4}>State attorneys general · Oct 2026</Source6>
</>) },
  { from: 660.84, to: 668.6, back: null, el: (<>
<LiveSeq dur={7.76} src="6ABC PHILADELPHIA" clips={[{ f: "onstar-3", len: 4.0 }, { f: "onstar-1", len: 6.0, at: 4.12 }]} /><Center x={960} y={150}><In at={0.2} out={4.12} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>YOU PAID ~$50,000 FOR THE CAR</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.12} from="fade"><Plate6 at={4.12}><Label6 at={4.12} size={42} color={C6.accent}>IT HELPED RAISE YOUR INSURANCE</Label6></Plate6></In></Center>
</>) },
  { from: 668.6, to: 672.66, back: (<><Stock6 n={56} dur={4.06} dim={0} graphics={true} /></>), el: (<>
<Center y={480}><Words text="A snitch with a tow hitch." at={1.88} size={110} maxW={1500} hl={["snitch"]} /></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 672.66, to: 687.76, back: null, el: (<>
<Evidence src="evidence/t18/tl-gm370.png" size={[2880, 1800]} dur={15.1} frame="screen" marks={[{ x: 605, y: 600, w: 116, h: 34, at: 3.56 }]} zoom={0.85} source="TECHLICIOUS · OCT 2026" url="techlicious.com" />
</>) },
  { from: 687.76, to: 702.24, back: null, el: (<>
<Evidence src="evidence/t18/tc-gm220.png" size={[2880, 1800]} dur={14.48} frame="screen" marks={[{ x: 1968, y: 599, w: 137, h: 80, at: 2.24 }]} zoom={0.7} source="TECHCRUNCH · OCT 29, 2026" url="techcrunch.com" /><Center x={960} y={930}><In at={5.7} out={7.22} from="fade"><Plate6 at={5.7}><Label6 at={5.7} size={36} color={C6.accent}>NO ADMISSION OF WRONGDOING</Label6></Plate6></In></Center><Center x={960} y={930}><In at={7.22} from="fade"><Plate6 at={7.22}><Label6 at={7.22} size={36} color={C6.accent}>NOW: A DRIVER'S CLEAR PERMISSION FIRST</Label6></Plate6></In></Center>
</>) },
  { from: 702.24, to: 717.24, back: null, el: (<>
<LiveSeq dur={15.0} src="FOX 11 LOS ANGELES" clips={[{ f: "bmw-1", len: 6.0 }, { f: "bmw-2", len: 6.0, at: 9.28 }]} /><Center x={960} y={150}><In at={5.0} out={11.2} from="fade"><Plate6 at={5.0}><Label6 at={5.0} size={40} color={C6.accent}>BMW · BRITAIN · GERMANY · SOUTH KOREA</Label6></Plate6></In></Center><Center x={960} y={150}><In at={11.2} from="fade"><Plate6 at={11.2}><Label6 at={11.2} size={42} color={C6.accent}>HEATED SEATS · ~$18 A MONTH</Label6></Plate6></In></Center>
</>) },
  { from: 717.24, to: 721.08, back: null, el: (<>
<Evidence src="evidence/t18/reg-bmw.png" size={[2880, 1800]} dur={3.84} frame="screen" marks={[{ x: 1340, y: 593, w: 40, h: 42, at: 0.05 }]} zoom={0.85} source="THE REGISTER · SEPT 2023" url="theregister.com" /><Center x={960} y={930}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={36} color={C6.accent}>ALREADY BUILT IN · ALREADY PAID FOR</Label6></Plate6></In></Center>
</>) },
  { from: 721.08, to: 727.48, back: (<><Stock6 n={57} dur={6.4} dim={0.4} graphics={true} /></>), el: (<>
<LiveSeq dur={6.4} src="FOX 11" clips={[{ f: "bmw-3", len: 6.0 }]} /><Center x={960} y={150}><In at={4.18} from="fade"><Plate6 at={4.18}><Label6 at={4.18} size={42} color={C6.accent}>2023 · BMW GAVE UP</Label6></Plate6></In></Center>
</>) },
  { from: 727.48, to: 735.44, back: null, el: (<>
<LiveSeq dur={7.96} src="FOX 11 · WBZ · CBS NEWS BOSTON" clips={[{ f: "bmw-3", len: 6.0 }, { f: "wbz-crowd", len: 6.0, at: 3.3 }]} /><Center x={960} y={150}><In at={3.3} out={5.48} from="fade"><Plate6 at={3.3}><Label6 at={3.3} size={42} color={C6.accent}>THE FIRST TIME BUYERS SAID NO</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.48} from="fade"><Plate6 at={5.48}><Label6 at={5.48} size={42} color={C6.accent}>…AND THE COMPANY BLINKED</Label6></Plate6></In></Center>
</>) },
  { from: 735.44, to: 748.9, tag: [7, "The Quiet No", true], hard: true, back: null, el: (<>
<LiveSeq dur={13.46} src="WTHR · CNBC · ABC7" clips={[{ f: "wthr-1", len: 5.0 }, { f: "cnbc-3", len: 6.0, at: 3.46 }, { f: "abc7-6", len: 6.0, at: 11.8 }]} /><Center x={960} y={150}><In at={3.46} out={11.8} from="fade"><Plate6 at={3.46}><Label6 at={3.46} size={42} color={C6.accent}>JUST MORE QUIETLY</Label6></Plate6></In></Center><Center x={960} y={150}><In at={11.8} from="fade"><Plate6 at={11.8}><Label6 at={11.8} size={56} color={C6.accent}>THEY JUST STOPPED</Label6></Plate6></In></Center><Source6 at={0.3}>WTHR · CNBC · ABC7</Source6>
</>) },
  { from: 748.9, to: 758.58, back: null, el: (<>
<LiveSeq dur={9.68} src="THE NATIONAL DESK · WTHR" clips={[{ f: "old-3", len: 3.0 }, { f: "wthr-3", len: 6.0, at: 4.76 }]} /><Center x={960} y={150}><In at={4.76} out={6.92} from="fade"><Plate6 at={4.76}><Label6 at={4.76} size={40} color={C6.accent}>AVERAGE CAR ON THE ROAD · ~13 YEARS OLD</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.92} from="fade"><Plate6 at={6.92}><Label6 at={6.92} size={42} color={C6.accent}>A RECORD</Label6></Plate6></In></Center><Source6 at={4.76}>S&P Global · KBB</Source6>
</>) },
  { from: 758.58, to: 767.52, back: null, el: (<>
<Evidence src="evidence/t18/money-survey.png" size={[2880, 1800]} dur={8.94} frame="screen" marks={[{ x: 514, y: 660, w: 68, h: 38, at: 1.86 }]} zoom={0.85} source="MONEY · SEPT 2026" url="money.com" />
</>) },
  { from: 767.52, to: 777.88, back: (<><Stock6 n={20} dur={10.36} dim={0} graphics={true} />
<Stock6 n={17} from={5.86} dur={10.36} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.0} out={5.86} from="fade"><Plate6 at={2.0}><Label6 at={2.0} size={42} color={C6.accent}>MECHANIC · ANN ARBOR, MICHIGAN</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.86} from="fade"><Plate6 at={5.86}><Label6 at={5.86} size={40} color={C6.accent}>250,000 · 300,000 MILES · ALL THE TIME</Label6></Plate6></In></Center><Source6 at={3.48}>Quote: Associated Press, 2023 · illustrative footage</Source6>
</>) },
  { from: 777.88, to: 785.56, back: null, el: (<>
<Evidence src="evidence/t18/pbs-holdsworth.png" size={[2880, 1800]} dur={7.68} frame="screen" marks={[{ x: 1070, y: 604, w: 98, h: 44, at: 4.82 }]} zoom={0.85} source="ASSOCIATED PRESS VIA PBS NEWSHOUR · 2023" url="pbs.org" /><Center x={960} y={930}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={34} color={C6.accent}>GROCERY WORKER · GRAND RAPIDS · 9-YEAR-OLD CHEVY</Label6></Plate6></In></Center>
</>) },
  { from: 785.56, to: 791.08, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.05} text="You're not going to get one for a price you can afford." who="GROCERY WORKER · GRAND RAPIDS" src="ASSOCIATED PRESS · 2023" w={1300} /></Center><Center x={960} y={930}><In at={3.18} from="fade"><Plate6 at={3.18}><Label6 at={3.18} size={40} color={C6.accent}>SO HE KEPT THE CHEVY</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 791.08, to: 803.02, back: null, el: (<>
<LiveSeq dur={11.94} src="THE NATIONAL DESK" clips={[{ f: "old-2", len: 9.0 }, { f: "old-1", len: 6.0, at: 6.42 }]} /><Center x={960} y={150}><In at={0.2} out={3.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>MILLIONS DID THE SAME MATH</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.42} from="fade"><Plate6 at={6.42}><Label6 at={6.42} size={36} color={C6.accent}>OLD TRUCK IN THE DRIVEWAY = A NEW TRUCK NEVER SOLD</Label6></Plate6></In></Center>
</>) },
  { from: 803.02, to: 812.4, tag: [8, "The Answer", true], hard: true, back: null, el: (<>
<LiveSeq dur={9.38} src="FORBES" clips={[{ f: "fb-storage", len: 15.0 }, { f: "fb-stacked", len: 11.0, at: 7.76 }]} /><Center x={960} y={150}><In at={2.84} from="fade"><Plate6 at={2.84}><Label6 at={2.84} size={40} color={C6.accent}>THE PRICE STOPPED CLIMBING · SALES FELL</Label6></Plate6></In></Center>
</>) },
  { from: 812.4, to: 820.88, back: null, el: (<>
<LiveSeq dur={8.48} src="WMTW NEWS 8 · FORBES" clips={[{ f: "wm-aerial2", len: 6.0 }, { f: "fb-lot-aerial", len: 18.0, at: 5.42 }]} /><Center y={470}><BigNum at={3.0} size={170} color={C6.accent} label="NEW VEHICLES SITTING ON DEALER LOTS">3,000,000+</BigNum></Center><Center x={960} y={930}><In at={5.42} from="fade"><Plate6 at={5.42}><Label6 at={5.42} size={40} color={C6.accent}>EMPTY LOTS? NOT ANYMORE</Label6></Plate6></In></Center>
</>) },
  { from: 820.88, to: 829.74, back: (<><Stock6 n={8} dur={8.86} dim={0.6} graphics={true} /></>), el: (<>
<Center y={460}><PaperQuote at={0.05} text="Make more by making less." who="ONLY WORKS IF THE BUYER HAS NO CHOICE" src="AXIOS · JANUARY 2023" w={1200} /></Center><Center x={960} y={880}><In at={6.5} from="fade"><Plate6 at={6.5}><Label6 at={6.5} size={48} color={C6.accent}>THE BUYER HAD A CHOICE</Label6></Plate6></In></Center>
</>) },
  { from: 829.74, to: 838.1, back: (<><Stock6 n={11} dur={8.36} dim={0} graphics={true} />
<Stock6 n={19} from={1.4} dur={8.36} dim={0} graphics={true} />
<Stock6 n={37} from={2.7} dur={8.36} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.05} out={1.4} from="fade"><Plate6 at={0.05}><Label6 at={0.05} size={42} color={C6.accent}>KEEP THE OLD TRUCK</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.4} out={2.7} from="fade"><Plate6 at={1.4}><Label6 at={1.4} size={42} color={C6.accent}>FIX THE BRAKES</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.7} out={4.26} from="fade"><Plate6 at={2.7}><Label6 at={2.7} size={42} color={C6.accent}>DRIVE IT ANOTHER FIVE YEARS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.26} from="fade"><Plate6 at={4.26}><Label6 at={4.26} size={42} color={C6.accent}>MILLIONS MADE THAT CHOICE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 838.1, to: 849.7, back: (<><Stock6 n={65} dur={11.6} dim={0} graphics={true} />
<Stock6 n={77} from={8.68} dur={11.6} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={8.68} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={40} color={C6.accent}>LISTEN TO HOW THEY TALK NOW</Label6></Plate6></In></Center><Center x={960} y={150}><In at={8.68} from="fade"><Plate6 at={8.68}><Label6 at={8.68} size={40} color={C6.accent}>FORD TODAY · 2 MODELS UNDER $40,000</Label6></Plate6></In></Center><Source6 at={0.3}>Ford Maverick · Bronco Sport · Photo: Wikimedia Commons · CC BY-SA 4.0</Source6>
</>) },
  { from: 849.7, to: 858.18, back: (<><Stock6 n={78} dur={8.48} dim={0.6} graphics={true} /></>), el: (<>
<Center y={440}><BigNum at={1.18} size={170} color={C6.accent} label="FORD MODELS UNDER $40,000 · THE PLAN">5 BY 2030</BigNum></Center><Center x={960} y={930}><In at={5.34} from="fade"><Plate6 at={5.34}><Label6 at={5.34} size={36} color={C6.accent}>“NOT EVERY AMERICAN CAN AFFORD A NEW FORD”</Label6></Plate6></In></Center>
</>) },
  { from: 858.18, to: 865.16, back: null, el: (<>
<Evidence src="evidence/t18/cs-never.png" size={[2880, 1800]} dur={6.98} frame="screen" marks={[{ x: 536, y: 598, w: 252, h: 48, at: 4.84 }]} zoom={0.85} source="CARSCOOPS · JANUARY 2026" url="carscoops.com" />
</>) },
  { from: 865.16, to: 875.68, back: null, el: (<>
<LiveSeq dur={10.52} src="WMTW NEWS 8" clips={[{ f: "wm-aerial-cars", len: 9.0 }]} /><Center x={960} y={150}><In at={5.16} out={6.92} from="fade"><Plate6 at={5.16}><Label6 at={5.16} size={42} color={C6.accent}>NOT A CONSCIENCE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.92} from="fade"><Plate6 at={6.92}><Label6 at={6.92} size={64} color={C6.accent}>YOU STOPPED PAYING</Label6></Plate6></In></Center>
</>) },
  { from: 875.68, to: 888.36, back: (<><Stock6 n={60} dur={12.68} dim={0} graphics={true} />
<Stock6 n={78} from={7.74} dur={12.68} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={4.68} out={7.74} from="fade"><Plate6 at={4.68}><Label6 at={4.68} size={38} color={C6.accent}>BUILD THE TRUCK A WORKING MAN CAN AFFORD…</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.74} from="fade"><Plate6 at={7.74}><Label6 at={7.74} size={38} color={C6.accent}>…OR $70,000 TRUCKS FOR FEWER PEOPLE</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons · CC0 · CC BY-SA 4.0</Source6>
</>) },
  { from: 888.36, to: 894.62, back: (<><Stock6 n={59} dur={6.26} dim={0} graphics={true} /></>), el: (<>
<Center y={420}><Words text="They saw you coming once." at={1.98} size={96} maxW={1500} hl={[]} /></Center><Center y={620}><In at={3.38} from="fade"><Words text="Now you see them coming." at={3.38} size={96} hl={["you", "see"]} /></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 894.62, to: 901.18, back: null, el: (<>
<Drift><Center y={420}><Words text="How old is the car in your driveway?" at={0.1} size={92} maxW={1500} hl={["How", "old"]} /></Center><Center y={640}><In at={3.92} from="fade"><Words text="What would it take to get you into a new one?" at={3.92} size={64} /></In></Center></Drift>
</>) },
  { from: 901.18, to: 917.14, back: null, el: (<>
<LiveSeq dur={15.96} src="FORD TRUCKS TV AD · 1990 · CNBC" clips={[{ f: "f90-2", len: 6.0 }, { f: "cnbc-4", len: 6.0, at: 2.48 }]} /><Subscribe6 at={2.48} /><Center x={960} y={880}><In at={6.32} from="fade"><Plate6 at={6.32}><Label6 at={6.32} size={38} color={C6.accent}>ON A TV? SELECT “SUBSCRIBE” WITH YOUR REMOTE</Label6></Plate6></In></Center>
</>) },
];

// звуковые эффекты — только на смысловые события (секунды ролика)
const SFX: [number, string, number][] = [[2.68, "ep06-kaching", 0.25], [13.9, "ep06-stamp", 0.25], [21.9, "impact", 0.3], [42.29, "ep06-whoosh", 0.2], [59.62, "impact", 0.3], [66.82, "ep06-pop", 0.25], [75.9, "ep06-scratch", 0.3], [93.04, "ep06-stamp", 0.3], [105.45, "impact", 0.35], [110.52, "ep06-kaching", 0.25], [120.88, "ep06-pop", 0.25], [132.68, "ep06-stamp", 0.3], [162.39, "ep06-whoosh", 0.2], [168.22, "ep06-kaching", 0.25], [196.1, "ep06-pop", 0.25], [201.94, "impact", 0.3], [219.48, "ep06-pop", 0.25], [230.29, "t02-paper", 0.3], [243.78, "ep06-pop", 0.25], [245.25, "ep06-whoosh", 0.2], [272.08, "ep06-stamp", 0.25], [273.04, "ep06-stamp", 0.25], [275.2, "thud", 0.3], [345.08, "ep06-pop", 0.25], [356.22, "thud", 0.3], [372.01, "ep06-whoosh", 0.2], [381.3, "impact", 0.3], [402.52, "ep06-stamp", 0.3], [419.76, "ep06-kaching", 0.25], [429.22, "ep06-pop", 0.25], [431.77, "t02-paper", 0.3], [446.15, "t02-paper", 0.3], [449.89, "impact", 0.3], [472.92, "ep06-stamp", 0.3], [475.41, "ep06-whoosh", 0.2], [489.42, "ep06-stamp", 0.3], [496.82, "impact", 0.4], [506.76, "ep06-kaching", 0.25], [513.36, "ep06-pop", 0.25], [523.68, "ep06-kaching", 0.25], [529.66, "impact", 0.3], [548.66, "ep06-stamp", 0.3], [568.78, "ep06-pop", 0.25], [591.9, "impact", 0.3], [620.89, "ep06-whoosh", 0.2], [637.36, "click", 0.3], [640.58, "click", 0.3], [642.08, "click", 0.3], [643.5, "click", 0.3], [651.74, "ep06-whoosh", 0.2], [654.4, "ep06-whoosh", 0.2], [659.36, "impact", 0.3], [670.48, "ep06-scratch", 0.3], [681.02, "ep06-stamp", 0.3], [690.0, "ep06-kaching", 0.25], [713.44, "ep06-kaching", 0.25], [725.26, "ep06-stamp", 0.3], [735.49, "ep06-whoosh", 0.2], [753.66, "impact", 0.3], [785.61, "t02-paper", 0.3], [803.07, "ep06-whoosh", 0.2], [815.4, "impact", 0.3], [820.93, "t02-paper", 0.3], [827.38, "ep06-stamp", 0.3], [863.02, "ep06-pop", 0.25], [872.08, "thud", 0.3], [891.74, "ep06-whoosh", 0.2], [894.72, "click", 0.3]];

export const T18Cars: React.FC = () => {
  const { fps } = useVideoConfig();
  setClips(CLIP_FN); // свой набор стоков при каждом рендере: в общем Root последним грузится чужой ролик
  return (
    <AbsoluteFill translate="no" className="notranslate" style={{ backgroundColor: C6.bgDeep }}>
      <Bg6 />
      <Sequence from={0}><Audio src={staticFile("audio/t18-voiceover.mp3")} startFrom={0} volume={0.9} /></Sequence>
      <Sequence from={0} durationInFrames={4888}><Audio src={staticFile("audio/t04/music-c0-open.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 4858, 4888], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={4852} durationInFrames={2522}><Audio src={staticFile("audio/t05/music-c2-history.mp3")} volume={(f) => 1 * 0.08 * interpolate(f, [0, 30, 2492, 2522], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={7338} durationInFrames={3839}><Audio src={staticFile("audio/t08/fact-or-friction.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 3809, 3839], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={11141} durationInFrames={3138}><Audio src={staticFile("audio/t08/shady-guise.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 3108, 3138], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={14243} durationInFrames={4400}><Audio src={staticFile("audio/t08/night-falls.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 4370, 4400], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={18607} durationInFrames={3474}><Audio src={staticFile("audio/t08/system-corruption.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 3444, 3474], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={22045} durationInFrames={2063}><Audio src={staticFile("audio/t05/music-c5-how.mp3")} volume={(f) => 1 * 0.08 * interpolate(f, [0, 30, 2033, 2063], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={24073} durationInFrames={3442}><Audio src={staticFile("audio/t12/music-c6-back.mp3")} volume={(f) => 1 * 0.08 * interpolate(f, [0, 30, 3412, 3442], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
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
