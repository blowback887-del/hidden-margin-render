import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig, interpolate } from "remotion";
import { Bg6, BigNum, Bug6, C6, Center, ChapterTag, In, Label6, Scene6, setClips, Source6, Stock6, Subscribe6, Plate6, Words } from "../brand/hm6";
import { Bucket, Timer12, TwoChains, TwoNums } from "../brand/t19";
import { LiveSeq } from "../brand/t18";
import { PaperQuote } from "../brand/t14";
import { Drift } from "../brand/t03";
import { Evidence, ArchiveFx } from "../brand/evidence";

// ===================================================================
// T19KFC — сгенерировано cloud/gen/build.py из плана cloud/gen/t19.py и пословной расшифровки.
// Не править руками: правки — в плане сцен, потом заново build.py.
// ===================================================================
export const T19KFC_DURATION_SEC = 1022.78;
const CLIPS: Record<number, string> = {"1": "01-s-chicken-oil", "2": "02-s-fryer-man", "3": "03-s-fryer-basket", "4": "04-s-counter", "5": "05-s-kitchen-chicken", "6": "06-s-family-dinner", "7": "07-s-family-eating", "8": "08-s-family-table", "9": "09-s-empty-rest", "10": "10-s-empty-tables", "11": "11-s-closed-sign", "12": "12-s-closed-door", "13": "13-s-receipt", "14": "14-s-counting", "15": "15-s-calc", "16": "16-s-calc2", "17": "17-s-night-car", "18": "18-s-night-bw", "19": "19-s-gavel", "20": "20-s-courthouse", "21": "21-s-globe", "22": "22-s-moving-office", "23": "23-s-boxes", "24": "24-s-nyc-taxi", "25": "25-s-drive-thru", "26": "26-s-drive-order", "27": "27-s-dallas", "28": "28-s-printing", "29": "29-s-chicken-skillet", "30": "30-s-stockchart", "31": "31-p-sugar1", "32": "32-p-sugar2", "33": "33-p-sugar3", "34": "34-p-wcax-thumb", "35": "35-p-sanders1", "36": "36-p-sanders2", "37": "37-p-sanders-katz", "38": "38-p-cafe-corbin", "39": "39-p-home-kfc", "40": "40-p-card", "41": "41-p-harman-cafe", "42": "42-p-first-kfc", "43": "43-p-bucket-top", "44": "44-p-bucket-2026", "45": "45-p-bishop-bucket", "46": "46-p-kfc-spanishfork", "47": "47-p-kfc-indy", "48": "48-p-kfc-murphy", "49": "49-p-kfc-tb-miami", "50": "50-p-kfc-tb-silver", "51": "51-p-canes-union", "52": "52-p-canes-combo", "53": "53-p-popeyes", "54": "54-p-cfa", "55": "55-p-tacobell", "56": "56-p-kfc-products", "57": "57-p-wingstop", "58": "58-p-yum-center"};
const LENS: Record<number, number> = {"1": 5.23, "2": 12.0, "3": 10.9, "4": 9.23, "5": 12.0, "6": 12.0, "7": 9.2, "8": 11.33, "9": 12.0, "10": 9.07, "11": 11.87, "12": 6.03, "13": 5.8, "14": 12.0, "15": 12.0, "16": 11.2, "17": 12.0, "18": 12.0, "19": 12.0, "20": 12.0, "21": 10.63, "22": 8.97, "23": 5.83, "24": 10.0, "25": 12.0, "26": 9.73, "27": 12.0, "28": 10.67, "29": 10.0, "30": 12.0, "31": 12.0, "32": 12.0, "33": 12.0, "34": 12.0, "35": 12.0, "36": 12.0, "37": 12.0, "38": 12.0, "39": 12.0, "40": 12.0, "41": 12.0, "42": 12.0, "43": 12.0, "44": 12.0, "45": 12.0, "46": 12.0, "47": 12.0, "48": 12.0, "49": 12.0, "50": 12.0, "51": 12.0, "52": 12.0, "53": 12.0, "54": 12.0, "55": 12.0, "56": 12.0, "57": 12.0, "58": 12.0};
const CLIP_FN = (n: number) => ({ src: staticFile(`broll/t19/${CLIPS[n]}.mp4`), len: LENS[n] ?? 10 });
setClips(CLIP_FN);

type Beat = { from: number; to: number; tag?: [number, string, boolean]; hard?: boolean; cut?: boolean; back: React.ReactNode; el: React.ReactNode };
const BEATS: Beat[] = [
  { from: 0.0, to: 4.48, hard: true, back: (<><Stock6 n={31} dur={4.48} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={2.76} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>SALT LAKE CITY · DECEMBER 2026</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.76} from="fade"><Plate6 at={2.76}><Label6 at={2.76} size={64} color={C6.accent}>CLOSED</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Trent Nelson · The Salt Lake Tribune</Source6>
</>) },
  { from: 4.48, to: 14.18, back: (<><Stock6 n={33} dur={9.7} dim={0} graphics={true} />
<Stock6 n={32} from={3.96} dur={9.7} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={1.6} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>SIGNS · GONE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.6} out={3.96} from="fade"><Plate6 at={1.6}><Label6 at={1.6} size={42} color={C6.accent}>BROWN PAPER OVER THE WINDOWS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.56} from="fade"><Plate6 at={5.56}><Label6 at={5.56} size={38} color={C6.accent}>“PLEASE VISIT KFC ON 3900 SOUTH STATE ST.”</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Trent Nelson · The Salt Lake Tribune</Source6>
</>) },
  { from: 14.18, to: 18.26, back: null, el: (<>
<Evidence src="evidence/t19/sltrib-sugar.png" size={[2880, 1800]} dur={4.08} frame="screen" marks={[{ x: 40, y: 447, w: 309, h: 48, at: 0.05 }, { x: 1177, y: 264, w: 223, h: 48, at: 2.28 }]} zoom={0.8} source="THE SALT LAKE TRIBUNE · DEC 10, 2026" url="sltrib.com" />
</>) },
  { from: 18.26, to: 23.14, back: (<><Stock6 n={31} dur={4.88} dim={0.55} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={2.32} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>THE LAND · COUNTY PROPERTY RECORDS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.32} from="fade"><Plate6 at={2.32}><Label6 at={2.32} size={52} color={C6.accent}>HARMAN MANAGEMENT CORP.</Label6></Plate6></In></Center><Source6 at={2.32}>The Salt Lake Tribune · Salt Lake County records</Source6>
</>) },
  { from: 23.14, to: 32.02, back: null, el: (<>
<LiveSeq dir="t19live" dur={8.88} src="FIRST KFC · SALT LAKE CITY" clips={[{ f: "hk-statue", len: 4.0 }, { f: "hk-plaque", len: 4.0, at: 4.92 }]} /><Center x={960} y={150}><In at={3.78} out={4.92} from="fade"><Plate6 at={3.78}><Label6 at={3.78} size={42} color={C6.accent}>1952 · PETE HARMAN</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.92} from="fade"><Plate6 at={4.92}><Label6 at={4.92} size={38} color={C6.accent}>THE FIRST KENTUCKY FRIED CHICKEN FRANCHISE</Label6></Plate6></In></Center>
</>) },
  { from: 32.02, to: 39.76, back: null, el: (<>
<LiveSeq dir="t19live" dur={7.74} src="HARMAN CAFE · STATE STREET" clips={[{ f: "hk-ext", len: 5.0 }, { f: "hk-sign", len: 4.0, at: 3.96 }]} /><Center x={960} y={150}><In at={0.2} out={3.96} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>MANY HISTORIES · STATE STREET</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.96} from="fade"><Plate6 at={3.96}><Label6 at={3.96} size={38} color={C6.accent}>THE SAME STREET THE SIGNS SEND YOU TO</Label6></Plate6></In></Center>
</>) },
  { from: 39.76, to: 45.46, back: null, el: (<>
<LiveSeq dir="t19live" dur={5.7} src="CNBC" clips={[{ f: "ch-crowd", len: 4.0 }]} /><Center x={960} y={150}><In at={0.1} out={2.84} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>AROUND THE WORLD</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.84} from="fade"><Plate6 at={2.84}><Label6 at={2.84} size={56} color={C6.accent}>≈ 10 NEW KFCs A DAY</Label6></Plate6></In></Center><Source6 at={2.84}>Yum! Brands Q3 2026 · our math: 878 in 92 days</Source6>
</>) },
  { from: 45.46, to: 48.5, back: null, el: (<>
<LiveSeq dir="t19live" dur={3.04} src="WCAX · CHANNEL 3 NEWS" clips={[{ f: "rt-notice", len: 5.0 }, { f: "wc-ext3", len: 5.0, at: 2.24 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.accent}>IN AMERICA: MORE CLOSING THAN OPENING</Label6></Plate6></In></Center>
</>) },
  { from: 48.5, to: 54.68, back: null, el: (<>
<LiveSeq dir="t19live" dur={6.18} src="CNBC · ABC24 MEMPHIS" clips={[{ f: "cn-bucket2", len: 4.0 }, { f: "a4-ext2", len: 5.0, at: 3.04 }]} /><Center x={960} y={150}><In at={0.2} out={3.04} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.accent}>THE MOST FAMOUS CHICKEN ON EARTH…</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.04} from="fade"><Plate6 at={3.04}><Label6 at={3.04} size={40} color={C6.accent}>…LOSES THE COUNTRY THAT INVENTED IT?</Label6></Plate6></In></Center>
</>) },
  { from: 54.68, to: 59.92, back: null, el: (<>
<Evidence src="evidence/t19/fox-tasty.png" size={[2880, 1800]} dur={5.24} frame="screen" marks={[{ x: 239, y: 594, w: 236, h: 56, at: 3.5 }]} zoom={0.75} source="FOX BUSINESS · NOV 2026" url="foxbusiness.com" />
</>) },
  { from: 59.92, to: 64.9, back: null, el: (<>
<LiveSeq dir="t19live" dur={4.98} src="CNBC · VIA RESTAURANT BUSINESS" clips={[{ f: "cn-rb", len: 4.0 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>THE REPORT THEY STOPPED GIVING</Label6></Plate6></In></Center>
</>) },
  { from: 64.9, to: 70.1, back: null, el: (<>
<LiveSeq dir="t19live" dur={5.2} src="KFC TV AD · 1976" clips={[{ f: "k76-col", len: 5.0 }, { f: "k76-col3", len: 5.0, at: 3.32 }]} /><Center x={960} y={150}><In at={1.6} out={3.32} from="fade"><Plate6 at={1.6}><Label6 at={1.6} size={42} color={C6.accent}>HE SAID THIS WOULD HAPPEN</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.32} from="fade"><Plate6 at={3.32}><Label6 at={3.32} size={56} color={C6.accent}>50 YEARS AGO</Label6></Plate6></In></Center>
</>) },
  { from: 70.1, to: 71.58, tag: [1, "Today", true], hard: true, back: null, el: (<>
<LiveSeq dir="t19live" dur={1.48} src="CBS LA" clips={[{ f: "pc-counter", len: 5.0 }]} />
</>) },
  { from: 71.58, to: 79.68, back: null, el: (<>
<LiveSeq dir="t19live" dur={8.1} src="ABC24 · KTLA" clips={[{ f: "a4-menu", len: 6.0 }, { f: "kt-buckets", len: 5.0, at: 4.9 }]} /><Center x={960} y={150}><In at={0.2} out={4.9} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>ONE KFC · NEW JERSEY · 2026</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.04} from="fade"><Plate6 at={6.04}><Label6 at={6.04} size={56} color={C6.accent}>16 PIECES · ≈ $37</Label6></Plate6></In></Center><Source6 at={6.04}>Chowhound · May 2026 · prices vary by location</Source6>
</>) },
  { from: 79.68, to: 82.1, back: null, el: (<>
<LiveSeq dir="t19live" dur={2.42} src="CNBC" clips={[{ f: "cn-bucket3", len: 3.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={60} color={C6.accent}>JUST CHICKEN</Label6></Plate6></In></Center>
</>) },
  { from: 82.1, to: 87.28, back: null, el: (<>
<Evidence src="evidence/t19/chow-bucket.png" size={[2880, 1800]} dur={5.18} frame="screen" marks={[{ x: 1612, y: 1384, w: 80, h: 42, at: 1.48 }]} zoom={0.8} source="CHOWHOUND · MAY 2026" url="chowhound.com" /><Center x={960} y={850}><In at={1.48} out={3.96} from="fade"><Plate6 at={1.48}><Label6 at={1.48} size={42} color={C6.accent}>GRAVY  +$3.49</Label6></Plate6></In></Center><Center x={960} y={850}><In at={3.96} from="fade"><Plate6 at={3.96}><Label6 at={3.96} size={42} color={C6.accent}>6 BISCUITS  +$7.14</Label6></Plate6></In></Center>
</>) },
  { from: 87.28, to: 93.82, back: null, el: (<>
<LiveSeq dir="t19live" dur={6.54} src="WREG · ABC24 MEMPHIS" clips={[{ f: "wr-tues", len: 3.0 }, { f: "a3-food", len: 4.0, at: 3.66 }]} /><Center x={960} y={150}><In at={0.66} out={3.66} from="fade"><Plate6 at={0.66}><Label6 at={0.66} size={50} color={C6.accent}>SUNDAY DINNER · ≈ $47.63</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.66} from="fade"><Plate6 at={3.66}><Label6 at={3.66} size={42} color={C6.accent}>…AND NO SLAW YET</Label6></Plate6></In></Center>
</>) },
  { from: 93.82, to: 99.26, back: null, el: (<>
<LiveSeq dir="t19live" dur={5.44} src="KFC TV ADS · 1968 · 1977" clips={[{ f: "k68-table", len: 5.0 }, { f: "k77-family", len: 3.0, at: 3.52 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>BACK THEN</Label6></Plate6></In></Center>
</>) },
  { from: 99.26, to: 102.14, back: null, el: (<>
<Evidence src="evidence/t19/dailydot-35.png" size={[2880, 1800]} dur={2.88} frame="screen" marks={[{ x: 715, y: 774, w: 97, h: 100, at: 0.05 }]} zoom={0.75} source="THE DAILY DOT · AUG 2026" url="dailydot.com" />
</>) },
  { from: 102.14, to: 108.62, back: null, el: (<>
<LiveSeq dir="t19live" dur={6.48} src="CBS TEXAS" clips={[{ f: "tx-food", len: 5.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={40} color={C6.accent}>50-PIECE POPCORN CHICKEN · SHE COUNTED</Label6></Plate6></In></Center>
</>) },
  { from: 108.62, to: 110.22, back: (<><Stock6 n={43} dur={1.6} dim={0.6} graphics={true} /></>), el: (<>
<Center y={520}><TwoNums at={0.05} tone="bad" a={{ label: "ORDERED", value: "50" }} b={{ label: "COUNTED (SHE SAYS)", value: "35", at: 0.4 }} note="POPCORN CHICKEN · TIKTOK" noteAt={0.6} /></Center>
</>) },
  { from: 110.22, to: 119.12, back: null, el: (<>
<LiveSeq dir="t19live" dur={8.9} src="CNBC · ABC24 MEMPHIS" clips={[{ f: "cn-eat", len: 4.0 }, { f: "a3-ext", len: 4.0, at: 5.82 }]} /><Center x={960} y={150}><In at={0.2} out={5.82} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>KFC: “SORRY · SEND US A DM”</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.82} from="fade"><Plate6 at={5.82}><Label6 at={5.82} size={46} color={C6.accent}>THE OTHER 15 ARE NOT COMING</Label6></Plate6></In></Center>
</>) },
  { from: 119.12, to: 121.42, back: null, el: (<>
<LiveSeq dir="t19live" dur={2.3} src="KFC TV AD · 1976" clips={[{ f: "k76-chicken", len: 4.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>THE CHICKEN ITSELF</Label6></Plate6></In></Center>
</>) },
  { from: 121.42, to: 124.36, back: null, el: (<>
<Drift><Center y={520}><Timer12 at={0.05} label="BONE-IN CHICKEN · FRY TIME" /></Center></Drift>
</>) },
  { from: 124.36, to: 131.0, back: (<><Stock6 n={3} dur={6.64} dim={0} graphics={true} />
<Stock6 n={5} from={4.72} dur={6.64} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.08} out={4.72} from="fade"><Plate6 at={3.08}><Label6 at={3.08} size={42} color={C6.accent}>COOKED BEFORE YOU GET THERE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.72} from="fade"><Plate6 at={4.72}><Label6 at={4.72} size={42} color={C6.accent}>…AND IT WAITS UNDER A LAMP</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 131.0, to: 133.98, back: null, el: (<>
<Evidence src="evidence/t19/tt-fresh.png" size={[2880, 1800]} dur={2.98} frame="screen" marks={[{ x: 916, y: 264, w: 226, h: 104, at: 0.05 }]} zoom={0.75} source="TASTING TABLE · 2026" url="tastingtable.com" />
</>) },
  { from: 133.98, to: 140.72, back: null, el: (<>
<LiveSeq dir="t19live" dur={6.74} src="ABC24 MEMPHIS" clips={[{ f: "a4-int2", len: 5.0 }, { f: "a4-posters", len: 5.0, at: 3.56 }]} /><Center x={960} y={830}><In at={0.05} out={1.58} from="fade"><Plate6 at={0.05}><Label6 at={0.05} size={42} color={C6.accent}>ORDER AHEAD</Label6></Plate6></In></Center><Center x={960} y={830}><In at={1.58} out={3.56} from="fade"><Plate6 at={1.58}><Label6 at={1.58} size={38} color={C6.accent}>ASK WHEN THE NEXT BATCH IS COMING</Label6></Plate6></In></Center><Center x={960} y={830}><In at={3.56} from="fade"><Plate6 at={3.56}><Label6 at={3.56} size={38} color={C6.accent}>ASK FOR PIECES FROM THE BACK</Label6></Plate6></In></Center>
</>) },
  { from: 140.72, to: 147.04, back: null, el: (<>
<LiveSeq dir="t19live" dur={6.32} src="ABC24 MEMPHIS · KFC TV AD 1976" clips={[{ f: "a4-kitchen", len: 5.0 }, { f: "k76-chicken", len: 4.0, at: 4.52 }]} /><Center x={960} y={150}><In at={0.2} out={4.52} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={36} color={C6.accent}>FRESH FRIED CHICKEN · AT KENTUCKY FRIED CHICKEN</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.52} from="fade"><Plate6 at={4.52}><Label6 at={4.52} size={54} color={C6.accent}>…YOU NEED A STRATEGY</Label6></Plate6></In></Center>
</>) },
  { from: 147.04, to: 158.12, back: (<><Stock6 n={32} dur={11.08} dim={0.5} graphics={true} />
<Stock6 n={33} from={7.46} dur={11.08} dim={0.5} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={4.88} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>LAST COUNTY INSPECTION · JUNE 17</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.88} out={7.46} from="fade"><Plate6 at={4.88}><Label6 at={4.88} size={56} color={C6.accent}>3 CRITICAL VIOLATIONS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.46} from="fade"><Plate6 at={7.46}><Label6 at={7.46} size={44} color={C6.accent}>HAND-SINK WATER · NOT HOT ENOUGH</Label6></Plate6></In></Center><Source6 at={4.88}>Salt Lake County Health Dept. via The Salt Lake Tribune</Source6>
</>) },
  { from: 158.12, to: 166.92, back: null, el: (<>
<LiveSeq dir="t19live" dur={8.8} src="WXYZ DETROIT · KELOLAND" clips={[{ f: "wx-aerial2", len: 6.0 }, { f: "ke-drive", len: 4.0, at: 5.0 }]} /><Center x={960} y={150}><In at={0.3} out={5.0} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={40} color={C6.accent}>A LINE OF CARS AROUND THE BUILDING</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.0} from="fade"><Plate6 at={5.0}><Label6 at={5.0} size={44} color={C6.accent}>NOT THE ONE WITH THE COLONEL</Label6></Plate6></In></Center>
</>) },
  { from: 166.92, to: 172.32, back: null, el: (<>
<LiveSeq dir="t19live" dur={5.4} src="ABC24 MEMPHIS" clips={[{ f: "a4-sign", len: 5.0 }, { f: "a4-pole", len: 5.0, at: 3.96 }]} /><Center x={960} y={150}><In at={3.96} from="fade"><Plate6 at={3.96}><Label6 at={3.96} size={42} color={C6.accent}>WE'LL GET TO WHY</Label6></Plate6></In></Center>
</>) },
  { from: 172.32, to: 183.66, back: null, el: (<>
<LiveSeq dir="t19live" dur={11.34} src="WFAA · 1971 · KFC TV AD · 1969" clips={[{ f: "wf-col", len: 5.0 }, { f: "k69-col2", len: 4.0, at: 3.58 }, { f: "cl-col", len: 4.0, at: 5.12 }]} /><Center x={960} y={150}><In at={0.2} out={3.58} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>THE MAN IN THE WHITE SUIT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={8.46} from="fade"><Plate6 at={8.46}><Label6 at={8.46} size={40} color={C6.accent}>50 YEARS AGO HE SAW THIS COMING</Label6></Plate6></In></Center>
</>) },
  { from: 183.66, to: 191.36, tag: [2, "The Colonel", true], hard: true, back: null, el: (<>
<LiveSeq dir="t19live" dur={7.7} src="HARLAND SANDERS CAFE · CORBIN, KENTUCKY" clips={[{ f: "co-ext", len: 4.0 }, { f: "co-museum", len: 4.0, at: 5.52 }]} /><Center x={960} y={150}><In at={0.2} out={5.52} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>HARLAND SANDERS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.52} from="fade"><Plate6 at={5.52}><Label6 at={5.52} size={40} color={C6.accent}>CORBIN, KENTUCKY · A GAS STATION</Label6></Plate6></In></Center>
</>) },
  { from: 191.36, to: 199.48, back: null, el: (<>
<LiveSeq dir="t19live" dur={8.12} src="HARLAND SANDERS CAFE & MUSEUM" clips={[{ f: "co-table", len: 3.0 }, { f: "co-dining", len: 4.0, at: 4.86 }]} /><Center x={960} y={150}><In at={0.1} out={4.86} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>1930 · COOKING FOR TRUCKERS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.86} from="fade"><Plate6 at={4.86}><Label6 at={4.86} size={40} color={C6.accent}>HAM · BISCUITS · FRIED CHICKEN</Label6></Plate6></In></Center>
</>) },
  { from: 199.48, to: 213.06, back: null, el: (<>
<LiveSeq dir="t19live" dur={13.58} src="COLONEL SANDERS ON TV · 1950s" clips={[{ f: "cl-cook", len: 5.0 }, { f: "co-kitchen2", len: 4.0, at: 8.62 }, { f: "cl-cook2", len: 5.0, at: 10.6 }]} /><Center x={960} y={150}><In at={2.54} out={8.62} from="fade"><Plate6 at={2.54}><Label6 at={2.54} size={40} color={C6.accent}>1939 · A PRESSURE COOKER → A FRYER</Label6></Plate6></In></Center><Center x={960} y={150}><In at={8.62} from="fade"><Plate6 at={8.62}><Label6 at={8.62} size={44} color={C6.accent}>FAST · LIKE GRANDMA'S PAN</Label6></Plate6></In></Center>
</>) },
  { from: 213.06, to: 218.4, back: null, el: (<>
<LiveSeq dir="t19live" dur={5.34} src="ORIGINAL KITCHEN · CORBIN" clips={[{ f: "co-kitchen", len: 5.0 }, { f: "co-statue", len: 4.0, at: 3.7 }]} /><Center x={960} y={150}><In at={1.68} from="fade"><Plate6 at={1.68}><Label6 at={1.68} size={56} color={C6.accent}>11 HERBS & SPICES</Label6></Plate6></In></Center>
</>) },
  { from: 218.4, to: 228.42, back: (<><Stock6 n={38} dur={10.02} dim={0} graphics={true} sepia />
<Stock6 n={39} from={8.0} dur={10.02} dim={0} graphics={true} sepia />
<ArchiveFx /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={6.38} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={38} color={C6.accent}>1955 · THE INTERSTATE WENT AROUND CORBIN</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.38} out={8.0} from="fade"><Plate6 at={6.38}><Label6 at={6.38} size={42} color={C6.accent}>THE TRAFFIC DISAPPEARED</Label6></Plate6></In></Center><Center x={960} y={150}><In at={8.0} from="fade"><Plate6 at={8.0}><Label6 at={8.0} size={60} color={C6.accent}>FINISHED</Label6></Plate6></In></Center><Source6 at={0.3}>Sanders Cafe, Corbin · Photo: Wikimedia Commons · CC BY-SA 2.0 · CC BY 2.0</Source6>
</>) },
  { from: 228.42, to: 230.7, back: null, el: (<>
<LiveSeq dir="t19live" dur={2.28} src="COLONEL SANDERS ON TV · 1950s" clips={[{ f: "cl-col", len: 4.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={64} color={C6.accent}>AGE 65</Label6></Plate6></In></Center>
</>) },
  { from: 230.7, to: 240.32, back: (<><Stock6 n={40} dur={9.62} dim={0} graphics={true} sepia />
<Stock6 n={37} from={4.16} dur={9.62} dim={0} graphics={true} sepia />
<ArchiveFx /></>), el: (<>
<Center x={960} y={150}><In at={4.16} out={5.92} from="fade"><Plate6 at={4.16}><Label6 at={4.16} size={42} color={C6.accent}>TOWN TO TOWN</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.92} from="fade"><Plate6 at={5.92}><Label6 at={5.92} size={40} color={C6.accent}>COOKING FOR RESTAURANT OWNERS</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 240.32, to: 253.12, back: null, el: (<>
<LiveSeq dir="t19live" dur={12.8} src="FIRST KFC · SALT LAKE CITY" clips={[{ f: "hk-awning", len: 4.0 }, { f: "hk-int", len: 5.0, at: 8.54 }, { f: "hk-plaque", len: 4.0, at: 10.72 }]} /><Center x={960} y={150}><In at={4.98} out={8.54} from="fade"><Plate6 at={4.98}><Label6 at={4.98} size={42} color={C6.accent}>1952 · PETE HARMAN · UTAH</Label6></Plate6></In></Center><Center x={960} y={150}><In at={8.54} out={10.72} from="fade"><Plate6 at={8.54}><Label6 at={8.54} size={42} color={C6.accent}>HIS SIGN PAINTER NAMED IT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={10.72} from="fade"><Plate6 at={10.72}><Label6 at={10.72} size={52} color={C6.accent}>“KENTUCKY FRIED CHICKEN”</Label6></Plate6></In></Center>
</>) },
  { from: 253.12, to: 263.6, back: null, el: (<>
<Drift><Center x={960} y={540}><Bucket at={0.05} year="1957" w={700} rows={[{ label: "14 PIECES", at: 2.98 }, { label: "5 ROLLS", at: 5.64 }, { label: "1 PINT OF GRAVY", at: 6.94 }]} price={{ value: "$3.50", at: 8.36 }} /></Center></Drift>
</>) },
  { from: 263.6, to: 269.14, back: null, el: (<>
<LiveSeq dir="t19live" dur={5.54} src="KFC TV ADS · 1968 · 1977" clips={[{ f: "k68-buckets", len: 5.0 }, { f: "k77-picnic", len: 4.0, at: 1.58 }, { f: "k77-table", len: 4.0, at: 3.0 }]} /><Center x={960} y={150}><In at={1.58} from="fade"><Plate6 at={1.58}><Label6 at={1.58} size={40} color={C6.accent}>SUNDAY AFTERNOONS · FOR 40 YEARS</Label6></Plate6></In></Center>
</>) },
  { from: 269.14, to: 275.08, back: null, el: (<>
<LiveSeq dir="t19live" dur={5.94} src="KFC TV AD · 1969" clips={[{ f: "k69-col", len: 5.0 }, { f: "k69-eat", len: 4.0, at: 3.9 }]} /><Center x={960} y={150}><In at={3.16} out={3.9} from="fade"><Plate6 at={3.16}><Label6 at={3.16} size={48} color={C6.accent}>1964 · SOLD FOR $2 MILLION</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.9} from="fade"><Plate6 at={3.9}><Label6 at={3.9} size={42} color={C6.accent}>+ A SALARY FOR LIFE</Label6></Plate6></In></Center>
</>) },
  { from: 275.08, to: 284.06, back: (<><Stock6 n={14} dur={8.98} dim={0} graphics={true} />
<Stock6 n={15} from={5.56} dur={8.98} dim={0} graphics={true} /></>), el: (<>
<Center y={520}><TwoNums at={0.05} tone="neutral" a={{ label: "1964", value: "$2M" }} b={{ label: "1971 · HEUBLEIN", value: "$285M", at: 5.98 }} note="LIQUOR & FOOD COMPANY" noteAt={3.12} /></Center>
</>) },
  { from: 284.06, to: 294.46, back: (<><Stock6 n={20} dur={10.4} dim={0} graphics={true} />
<Stock6 n={19} from={4.62} dur={10.4} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={4.62} out={7.34} from="fade"><Plate6 at={4.62}><Label6 at={4.62} size={40} color={C6.accent}>1974 · THE COLONEL SUES HEUBLEIN</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.34} from="fade"><Plate6 at={7.34}><Label6 at={7.34} size={60} color={C6.accent}>$122,000,000</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 294.46, to: 298.1, back: (<><Stock6 n={16} dur={3.64} dim={0.6} graphics={true} /></>), el: (<>
<Center y={520}><TwoNums at={0.05} tone="bad" a={{ label: "HE ASKED", value: "$122M" }} b={{ label: "HE GOT · 1975", value: "$1M", at: 1.82 }} /></Center>
</>) },
  { from: 298.1, to: 304.22, back: null, el: (<>
<LiveSeq dir="t19live" dur={6.12} src="KFC TV ADS · 1968 · 1969 · WAVE" clips={[{ f: "k68-col", len: 5.0 }, { f: "k69-col2", len: 4.0, at: 1.58 }, { f: "wv-hq", len: 5.0, at: 3.58 }]} /><Center x={960} y={150}><In at={0.05} out={3.58} from="fade"><Plate6 at={0.05}><Label6 at={0.05} size={42} color={C6.accent}>SAME RECIPE · SAME MAN</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.58} from="fade"><Plate6 at={3.58}><Label6 at={3.58} size={40} color={C6.accent}>NEW PEOPLE COUNTING THE MONEY</Label6></Plate6></In></Center>
</>) },
  { from: 304.22, to: 313.56, back: (<><Stock6 n={37} dur={9.34} dim={0} graphics={true} sepia />
<Stock6 n={40} from={6.08} dur={9.34} dim={0} graphics={true} sepia />
<ArchiveFx /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={6.08} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>SEPTEMBER 1976 · MANHATTAN</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.08} from="fade"><Plate6 at={6.08}><Label6 at={6.08} size={38} color={C6.accent}>NYT CRITIC MIMI SHERATON + THE COLONEL</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons · CC BY-SA 4.0 · public domain</Source6>
</>) },
  { from: 313.56, to: 317.16, back: null, el: (<>
<LiveSeq dir="t19live" dur={3.6} src="KFC TV AD · 1976" clips={[{ f: "k76-col2", len: 5.0 }, { f: "k76-cook", len: 3.5, at: 1.78 }]} /><Center x={960} y={150}><In at={1.78} from="fade"><Plate6 at={1.78}><Label6 at={1.78} size={42} color={C6.accent}>STRAIGHT INTO THE KITCHEN</Label6></Plate6></In></Center>
</>) },
  { from: 317.16, to: 322.44, back: null, el: (<>
<Evidence src="evidence/t19/kottke-colonel.png" size={[2880, 1800]} dur={5.28} frame="screen" marks={[{ x: 1552, y: 1441, w: 236, h: 52, at: 4.02 }]} zoom={0.75} source="KOTTKE · NYT, SEPT 9, 1976" url="kottke.org" />
</>) },
  { from: 322.44, to: 326.38, back: null, el: (<>
<Drift><Center y={520}><Timer12 at={0.05} label="“YOU'RE FRYING FOR 12 MINUTES”" over="6 MINUTES TOO LONG" overAt={2.32} /></Center></Drift>
</>) },
  { from: 326.38, to: 330.3, back: null, el: (<>
<Evidence src="evidence/t19/kottke-colonel.png" size={[2880, 1800]} dur={3.92} frame="screen" marks={[{ x: 1386, y: 1555, w: 324, h: 52, at: 1.56 }]} zoom={0.85} source="KOTTKE · NYT, SEPT 9, 1976" url="kottke.org" />
</>) },
  { from: 330.3, to: 335.3, back: null, el: (<>
<Evidence src="evidence/t19/wiki-history.png" size={[2880, 1800]} dur={5.0} frame="screen" marks={[{ x: 1425, y: 654, w: 224, h: 34, at: 3.06 }]} zoom={0.8} source="WIKIPEDIA · HISTORY OF KFC" url="en.wikipedia.org" />
</>) },
  { from: 335.3, to: 340.58, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.05} text="A damn fried doughball stuck on some chicken." who="COLONEL SANDERS · ON EXTRA CRISPY" src="THE COURIER-JOURNAL VIA WIKIPEDIA" w={1300} /></Center></Drift>
</>) },
  { from: 340.58, to: 343.72, back: null, el: (<>
<LiveSeq dir="t19live" dur={3.14} src="WFAA · 1971" clips={[{ f: "wf-col2", len: 5.0 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={44} color={C6.accent}>“DOESN'T KNOW WHAT IT'S DOING”</Label6></Plate6></In></Center>
</>) },
  { from: 343.72, to: 350.72, back: (<><Stock6 n={20} dur={7.0} dim={0} graphics={true} />
<Stock6 n={19} from={3.86} dur={7.0} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={2.72} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>SUED OVER THE GRAVY LINE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.72} out={3.86} from="fade"><Plate6 at={2.72}><Label6 at={2.72} size={34} color={C6.accent}>1978 · KENTUCKY SUPREME COURT · CASE DISMISSED</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.86} from="fade"><Plate6 at={3.86}><Label6 at={3.86} size={42} color={C6.accent}>HE KEPT TALKING</Label6></Plate6></In></Center><Source6 at={2.72}>Kentucky Supreme Court · 1978</Source6>
</>) },
  { from: 350.72, to: 353.78, back: null, el: (<>
<Drift><Center y={520}><Timer12 at={0.05} label="REMEMBER THESE 12 MINUTES" /></Center></Drift>
</>) },
  { from: 353.78, to: 360.1, tag: [3, "Why It Got Hard", true], hard: true, back: (<><Stock6 n={47} dur={6.32} dim={0} graphics={true} />
<Stock6 n={53} from={3.38} dur={6.32} dim={0} graphics={true} />
<Stock6 n={51} from={4.72} dur={6.32} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={3.38} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>TO BE FAIR · REAL PROBLEMS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.38} from="fade"><Plate6 at={3.38}><Label6 at={3.38} size={40} color={C6.accent}>THE CHICKEN BUSINESS GOT BRUTAL</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons · CC0 · CC BY 2.0 · CC BY 4.0 · CC BY-SA 4.0</Source6>
</>) },
  { from: 360.1, to: 365.84, back: null, el: (<>
<LiveSeq dir="t19live" dur={5.74} src="CBS LA · INSIDE EDITION · 2019" clips={[{ f: "pc-counter", len: 5.0 }, { f: "ie-crowd", len: 5.0, at: 3.26 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>2019 · THE POPEYES SANDWICH</Label6></Plate6></In></Center>
</>) },
  { from: 365.84, to: 370.86, back: null, el: (<>
<Evidence src="evidence/t19/cnbc-popeyes.png" size={[2880, 1800]} dur={5.02} frame="screen" marks={[{ x: 1282, y: 596, w: 114, h: 38, at: 2.54 }]} zoom={0.75} source="CNBC · AUG 27, 2019" url="cnbc.com" />
</>) },
  { from: 370.86, to: 374.2, back: null, el: (<>
<LiveSeq dir="t19live" dur={3.34} src="CBS LA · 2019" clips={[{ f: "pc-line2", len: 5.0 }, { f: "pc-crash", len: 4.0, at: 1.68 }]} /><Center x={960} y={150}><In at={0.1} out={1.68} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>LINES OUT THE DOOR</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.68} from="fade"><Plate6 at={1.68}><Label6 at={1.68} size={42} color={C6.accent}>FIGHTS IN THE PARKING LOT</Label6></Plate6></In></Center>
</>) },
  { from: 374.2, to: 383.12, back: (<><Stock6 n={52} dur={8.92} dim={0.55} graphics={true} />
<Stock6 n={56} from={7.34} dur={8.92} dim={0.55} graphics={true} /></>), el: (<>
<Center y={520}><TwoNums at={0.05} tone="neutral" a={{ label: "BONE-IN · SINCE 2020", value: "−4%" }} b={{ label: "BONELESS", value: "+11%", at: 7.34 }} note="CIRCANA VIA BLOOMBERG" noteAt={5.94} /></Center>
</>) },
  { from: 383.12, to: 388.1, back: null, el: (<>
<LiveSeq dir="t19live" dur={4.98} src="WWMT · TAMPA BAY'S MORNING BLEND" clips={[{ f: "ww-food", len: 5.0 }, { f: "sa-tenders", len: 4.0, at: 3.02 }]} /><Center x={960} y={150}><In at={3.02} from="fade"><Plate6 at={3.02}><Label6 at={3.02} size={42} color={C6.accent}>ONE-HAND FOOD</Label6></Plate6></In></Center>
</>) },
  { from: 388.1, to: 394.26, back: null, el: (<>
<LiveSeq dir="t19live" dur={6.16} src="KTLA · CNBC" clips={[{ f: "kt-buckets2", len: 5.0 }, { f: "cn-bucket2", len: 4.0, at: 2.22 }]} /><Center x={960} y={150}><In at={0.2} out={3.4} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.accent}>BUILT ON THE BUCKET · ON THE BONE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.4} from="fade"><Plate6 at={3.4}><Label6 at={3.4} size={38} color={C6.accent}>A HARD TURN FOR A 70-YEAR-OLD COMPANY</Label6></Plate6></In></Center>
</>) },
  { from: 394.26, to: 405.42, back: null, el: (<>
<LiveSeq dir="t19live" dur={11.16} src="KTLA" clips={[{ f: "kt-old", len: 5.0 }, { f: "k69-rest", len: 3.0, at: 6.3 }, { f: "kt-sign2", len: 5.0, at: 8.12 }]} /><Center x={960} y={150}><In at={3.66} out={8.12} from="fade"><Plate6 at={3.66}><Label6 at={3.66} size={38} color={C6.accent}>1991 · “KENTUCKY FRIED CHICKEN” → “KFC”</Label6></Plate6></In></Center><Center x={960} y={150}><In at={8.12} from="fade"><Plate6 at={8.12}><Label6 at={8.12} size={40} color={C6.accent}>PARTLY TO LOSE THE WORD “FRIED”</Label6></Plate6></In></Center>
</>) },
  { from: 405.42, to: 412.98, back: null, el: (<>
<LiveSeq dir="t19live" dur={7.56} src="WWMT" clips={[{ f: "ww-inside", len: 5.0 }, { f: "ww-traffic", len: 5.0, at: 5.8 }]} /><Center y={440}><BigNum at={5.8} size={200} color={C6.accent} label="CHICKEN AMERICANS EAT · OVER 10 YEARS">+19%</BigNum></Center><Source6 at={5.8}>CoBank via Bloomberg</Source6>
</>) },
  { from: 412.98, to: 417.28, back: null, el: (<>
<LiveSeq dir="t19live" dur={4.3} src="KELOLAND · CNBC" clips={[{ f: "ke-crowd", len: 5.0 }, { f: "cn-canes", len: 4.0, at: 2.28 }]} /><Center x={960} y={150}><In at={0.1} out={2.28} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>THEY DIDN'T DISAPPEAR</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.28} from="fade"><Plate6 at={2.28}><Label6 at={2.28} size={42} color={C6.accent}>THEY WENT SOMEWHERE ELSE</Label6></Plate6></In></Center>
</>) },
  { from: 417.28, to: 426.28, back: null, el: (<>
<LiveSeq dir="t19live" dur={9.0} src="CNBC · KFC IN CHINA" clips={[{ f: "ch-crowd", len: 4.0 }]} /><Center x={960} y={150}><In at={0.2} out={3.96} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>AMERICA BECAME THE SMALL PART</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.96} from="fade"><Plate6 at={3.96}><Label6 at={3.96} size={46} color={C6.accent}>≈ 86% OF KFC · OUTSIDE THE U.S.</Label6></Plate6></In></Center><Source6 at={3.96}>Bloomberg via The Inquirer · Nov 2025</Source6>
</>) },
  { from: 426.28, to: 434.24, back: (<><Stock6 n={55} dur={7.96} dim={0} graphics={true} />
<Stock6 n={50} from={5.8} dur={7.96} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={5.8} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>YUM BRANDS · AT HOME</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.8} from="fade"><Plate6 at={5.8}><Label6 at={5.8} size={48} color={C6.accent}>82% OF U.S. PROFIT · TACO BELL</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons · CC BY 4.0 · CC BY-SA 4.0</Source6>
</>) },
  { from: 434.24, to: 442.44, back: null, el: (<>
<LiveSeq dir="t19live" dur={8.2} src="ABC24 MEMPHIS · WREG" clips={[{ f: "a4-ext4", len: 5.0 }, { f: "wr-ext", len: 5.0, at: 6.64 }]} /><Source6 at={0.3}>Bloomberg via The Inquirer · Nov 2025</Source6><Center x={960} y={150}><In at={4.9} out={6.64} from="fade"><Plate6 at={4.9}><Label6 at={4.9} size={40} color={C6.accent}>LAST BIG INVESTMENT · ~10 YEARS AGO</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.64} from="fade"><Plate6 at={6.64}><Label6 at={6.64} size={42} color={C6.accent}>THEN · NOT MUCH</Label6></Plate6></In></Center>
</>) },
  { from: 442.44, to: 452.22, back: (<><Stock6 n={49} dur={9.78} dim={0.6} graphics={true} />
<Stock6 n={15} from={5.62} dur={9.78} dim={0.6} graphics={true} /></>), el: (<>
<Center y={520}><TwoNums at={0.05} tone="neutral" a={{ label: "KFC · CLOSED", value: "≈300" }} b={{ label: "TACO BELL · OPENED", value: "412", at: 6.92 }} note="2023 → LATE 2025" noteAt={0.3} /></Center>
</>) },
  { from: 452.22, to: 462.46, back: null, el: (<>
<LiveSeq dir="t19live" dur={10.24} src="WAVE LOUISVILLE · CBS TEXAS" clips={[{ f: "wv-hq", len: 5.0 }, { f: "tx-hq", len: 5.0, at: 6.28 }, { f: "tx-sign", len: 4.0, at: 9.04 }]} /><Center x={960} y={150}><In at={0.2} out={6.28} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={38} color={C6.accent}>FEBRUARY 2025 · U.S. HQ LEAVES KENTUCKY</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.28} out={9.04} from="fade"><Plate6 at={6.28}><Label6 at={6.28} size={42} color={C6.accent}>55 YEARS IN LOUISVILLE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={9.04} from="fade"><Plate6 at={9.04}><Label6 at={9.04} size={56} color={C6.accent}>→ PLANO, TEXAS</Label6></Plate6></In></Center>
</>) },
  { from: 462.46, to: 470.1, back: null, el: (<>
<LiveSeq dir="t19live" dur={7.64} src="WAVE LOUISVILLE" clips={[{ f: "wv-hq2", len: 5.0 }, { f: "wv-bust", len: 5.0, at: 3.76 }]} /><Center x={960} y={150}><In at={0.2} out={3.76} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>~100 PEOPLE · PACK UP AND MOVE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.76} from="fade"><Plate6 at={3.76}><Label6 at={3.76} size={44} color={C6.accent}>KENTUCKY FRIED CHICKEN · PLANO, TEXAS</Label6></Plate6></In></Center>
</>) },
  { from: 470.1, to: 476.14, back: (<><Stock6 n={48} dur={6.04} dim={0.4} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>KFC'S U.S. PRESIDENT · TO BLOOMBERG</Label6></Plate6></In></Center><Source6 at={0.3}>KFC · Murphy, N.C. · Photo: Wikimedia Commons · CC BY 4.0</Source6>
</>) },
  { from: 476.14, to: 481.94, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.05} text="We used to be an American icon… Somewhere along the way we stopped acting like one." who="CATHERINE TAN-GILLESPIE · KFC U.S. PRESIDENT" src="BLOOMBERG · 2025" w={1500} /></Center></Drift>
</>) },
  { from: 481.94, to: 488.9, back: null, el: (<>
<LiveSeq dir="t19live" dur={6.96} src="ABC24 MEMPHIS · WREG" clips={[{ f: "a4-ext4", len: 5.0 }, { f: "wr-ext", len: 5.0, at: 3.36 }, { f: "a4-pole", len: 5.0, at: 4.58 }]} /><Center x={960} y={150}><In at={2.0} out={3.36} from="fade"><Plate6 at={2.0}><Label6 at={2.0} size={42} color={C6.accent}>FIERCE COMPETITION</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.36} out={4.58} from="fade"><Plate6 at={3.36}><Label6 at={3.36} size={42} color={C6.accent}>CUSTOMERS DRIFTING</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.58} from="fade"><Plate6 at={4.58}><Label6 at={4.58} size={42} color={C6.accent}>OWNERS SPENDING ELSEWHERE</Label6></Plate6></In></Center>
</>) },
  { from: 488.9, to: 498.52, back: null, el: (<>
<LiveSeq dir="t19live" dur={9.62} src="CBS TEXAS · ABC24 MEMPHIS" clips={[{ f: "tx-drive", len: 5.0 }, { f: "a4-menu", len: 6.0, at: 7.22 }]} /><Center x={960} y={150}><In at={3.84} out={6.18} from="fade"><Plate6 at={3.84}><Label6 at={3.84} size={42} color={C6.accent}>ONE LEVER LEFT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.18} out={7.22} from="fade"><Plate6 at={6.18}><Label6 at={6.18} size={42} color={C6.accent}>WHAT YOU PAY</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.22} from="fade"><Plate6 at={7.22}><Label6 at={7.22} size={42} color={C6.accent}>…OR WHAT YOU GET FOR IT</Label6></Plate6></In></Center>
</>) },
  { from: 498.52, to: 502.02, back: (<><Stock6 n={56} dur={3.5} dim={0.35} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={60} color={C6.accent}>THE PRICE?</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Wikimedia Commons · CC BY-SA 4.0</Source6>
</>) },
  { from: 502.02, to: 509.84, tag: [4, "The Reversal", true], hard: true, back: null, el: (<>
<Drift><Center x={960} y={540}><Bucket at={0.05} year="1957" w={700} rows={[{ label: "14 PIECES", at: 3.46 }, { label: "5 ROLLS", at: 4.7 }, { label: "1 PINT OF GRAVY", at: 5.54 }]} price={{ value: "$3.50", at: 6.78 }} /></Center></Drift>
</>) },
  { from: 509.84, to: 515.74, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="neutral" a={{ label: "1957", value: "$3.50" }} b={{ label: "IN TODAY'S MONEY", value: "≈ $40", at: 3.78 }} note="BLS CPI · OUR MATH" noteAt={3.78} /></Center></Drift>
</>) },
  { from: 515.74, to: 517.76, back: null, el: (<>
<LiveSeq dir="t19live" dur={2.02} src="CBS19" clips={[{ f: "cb-bucket", len: 5.0 }]} /><Center x={960} y={150}><In at={1.34} from="fade"><Plate6 at={1.34}><Label6 at={1.34} size={50} color={C6.accent}>TODAY · 16 PIECES · ≈ $37</Label6></Plate6></In></Center>
</>) },
  { from: 517.76, to: 525.46, back: null, el: (<>
<Evidence src="evidence/t19/chow-bucket.png" size={[2880, 1800]} dur={7.7} frame="screen" marks={[{ x: 1594, y: 1002, w: 76, h: 42, at: 6.2 }]} zoom={0.8} source="CHOWHOUND · MAY 2026" url="chowhound.com" />
</>) },
  { from: 525.46, to: 528.02, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="neutral" a={{ label: "1967 · 15 PIECES + ROLLS + GRAVY", value: "$3.75" }} b={{ label: "IN TODAY'S MONEY", value: "≈ $37", at: 0.2 }} note="BLS CPI · OUR MATH" noteAt={0.4} /></Center></Drift>
</>) },
  { from: 528.02, to: 533.72, back: null, el: (<>
<LiveSeq dir="t19live" dur={5.7} src="KFC TV AD · 1968" clips={[{ f: "k68-bucket", len: 4.0 }]} /><Center x={960} y={150}><In at={0.1} out={2.66} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>THE PRICE BARELY MOVED</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.66} from="fade"><Plate6 at={2.66}><Label6 at={2.66} size={42} color={C6.accent}>ABOUT WHERE IT ALWAYS WAS</Label6></Plate6></In></Center>
</>) },
  { from: 533.72, to: 538.3, back: (<><Stock6 n={46} dur={4.58} dim={0.5} graphics={true} /></>), el: (<>
<Center y={420}><Words text="Not greedy on the price tag." at={0.1} size={92} maxW={1500} hl={["price"]} /></Center><Center y={640}><In at={2.96} from="fade"><Words text="Smarter than that." at={2.96} size={92} hl={["Smarter"]} /></In></Center>
</>) },
  { from: 538.3, to: 546.42, back: null, el: (<>
<Drift><Center x={960} y={540}><Bucket at={0.05} year="2026" w={700} rows={[{ label: "16 PIECES  (+2)", at: 0.6 }, { label: "ROLLS", at: 0.1, out: 2.26, extra: "+$7.14 EXTRA" }, { label: "GRAVY", at: 0.1, out: 5.82, extra: "+$3.49 EXTRA" }]} price={{ value: "≈ $37", at: 0.2 }} /></Center></Drift>
</>) },
  { from: 546.42, to: 552.34, back: null, el: (<>
<Drift><Center y={520}><Timer12 at={0.05} label="TODAY · STILL 12 MINUTES" over="…AND THEN IT SITS" overAt={4.24} /></Center></Drift>
</>) },
  { from: 552.34, to: 555.58, back: null, el: (<>
<LiveSeq dir="t19live" dur={3.24} src="ABANDONED KFC · CUMBERLAND, MD · 2026" clips={[{ f: "ab-2", len: 4.0 }, { f: "ab-3", len: 4.0, at: 2.02 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>OLDER AND TIRED</Label6></Plate6></In></Center>
</>) },
  { from: 555.58, to: 558.22, back: (<><Stock6 n={43} dur={2.64} dim={0.55} graphics={true} /></>), el: (<>
<Center y={480}><Words text="Same price. Less of what mattered." at={0.1} size={96} maxW={1500} hl={["Less"]} /></Center>
</>) },
  { from: 558.22, to: 567.96, back: null, el: (<>
<LiveSeq dir="t19live" dur={9.74} src="ABC24 MEMPHIS" clips={[{ f: "a4-menu", len: 6.0 }, { f: "a4-int2", len: 5.0, at: 5.68 }]} /><Center x={960} y={150}><In at={1.3} out={5.68} from="fade"><Plate6 at={1.3}><Label6 at={1.3} size={40} color={C6.accent}>NO BIG JUMP ON THE MENU BOARD</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.68} from="fade"><Plate6 at={5.68}><Label6 at={5.68} size={42} color={C6.accent}>EVERY VISIT · A LITTLE LESS</Label6></Plate6></In></Center>
</>) },
  { from: 567.96, to: 573.56, back: null, el: (<>
<LiveSeq dir="t19live" dur={5.6} src="KFC TV ADS · 1977 · 1969" clips={[{ f: "k77-table", len: 4.0 }, { f: "k77-rest", len: 3.0, at: 2.04 }]} /><Center x={960} y={150}><In at={2.04} from="fade"><Plate6 at={2.04}><Label6 at={2.04} size={42} color={C6.accent}>THEY CAN FEEL THE DIFFERENCE</Label6></Plate6></In></Center>
</>) },
  { from: 573.56, to: 579.98, back: null, el: (<>
<LiveSeq dir="t19live" dur={6.42} src="KFC TV AD · 1976" clips={[{ f: "k76-col3", len: 5.0 }, { f: "k76-cook", len: 3.5, at: 3.64 }]} /><Center x={960} y={150}><In at={1.86} out={3.64} from="fade"><Plate6 at={1.86}><Label6 at={1.86} size={56} color={C6.accent}>“EMBARRASSING”</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.64} from="fade"><Plate6 at={3.64}><Label6 at={3.64} size={42} color={C6.accent}>HE SAID IT · IN 1976</Label6></Plate6></In></Center>
</>) },
  { from: 579.98, to: 583.82, tag: [5, "The Verdict", true], hard: true, back: null, el: (<>
<LiveSeq dir="t19live" dur={3.84} src="WREG · ABC24 MEMPHIS" clips={[{ f: "wr-col", len: 4.0 }, { f: "a4-ext2", len: 5.0, at: 1.84 }]} /><Center x={960} y={150}><In at={1.84} from="fade"><Plate6 at={1.84}><Label6 at={1.84} size={44} color={C6.accent}>AMERICA ANSWERED WITH ITS FEET</Label6></Plate6></In></Center>
</>) },
  { from: 583.82, to: 593.76, back: (<><Stock6 n={46} dur={9.94} dim={0.6} graphics={true} />
<Stock6 n={47} from={6.0} dur={9.94} dim={0.6} graphics={true} /></>), el: (<>
<Center y={520}><TwoNums at={0.05} tone="bad" a={{ label: "2019 · KFC SHARE OF CHICKEN", value: "15%" }} b={{ label: "2024", value: "9.4%", at: 6.0 }} note="BARCLAYS VIA SHERWOOD NEWS" noteAt={6.0} /></Center>
</>) },
  { from: 593.76, to: 602.12, back: null, el: (<>
<Evidence src="evidence/t19/sherwood-76.png" size={[2880, 1800]} dur={8.36} frame="screen" marks={[{ x: 1834, y: 732, w: 86, h: 46, at: 5.08 }]} zoom={0.8} source="SHERWOOD NEWS · JAN 2026" url="sherwood.news" />
</>) },
  { from: 602.12, to: 605.56, back: null, el: (<>
<Evidence src="evidence/t19/cnbc-overtake.png" size={[2880, 1800]} dur={3.44} frame="screen" marks={[{ x: 370, y: 556, w: 422, h: 160, at: 0.05 }]} zoom={0.75} source="CNBC · OCT 2023" url="cnbc.com" />
</>) },
  { from: 605.56, to: 612.96, back: null, el: (<>
<LiveSeq dir="t19live" dur={7.4} src="KELOLAND · WWMT" clips={[{ f: "ke-line", len: 4.0 }, { f: "ww-fries", len: 4.0, at: 2.72 }]} /><Center x={960} y={150}><In at={0.1} out={2.72} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>RAISING CANE'S PASSED IT TOO</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.72} from="fade"><Plate6 at={2.72}><Label6 at={2.72} size={40} color={C6.accent}>FINGERS · FRIES · TOAST · ONE SAUCE</Label6></Plate6></In></Center>
</>) },
  { from: 612.96, to: 621.92, back: (<><Stock6 n={51} dur={8.96} dim={0.55} graphics={true} /></>), el: (<>
<Center y={440}><BigNum at={3.64} size={200} color={C6.accent} label="RAISING CANE'S · 2024 · 900+ RESTAURANTS">$5.1B</BigNum></Center><Source6 at={3.64}>CNBC via NBC New York · June 2025</Source6>
</>) },
  { from: 621.92, to: 629.68, back: null, el: (<>
<Drift><Center y={500}><TwoChains at={0.05} a={{ name: "RAISING CANE'S", rest: "900+ RESTAURANTS", money: "$5.1B" }} b={{ name: "KFC U.S.", rest: "≈ 3,500 RESTAURANTS", money: "≈ $5B", at: 0.3 }} note="SAME MONEY · ~4× THE RESTAURANTS" noteAt={5.26} /></Center></Drift>
</>) },
  { from: 629.68, to: 631.92, back: null, el: (<>
<LiveSeq dir="t19live" dur={2.24} src="WXYZ · ABC24 MEMPHIS" clips={[{ f: "wx-aerial3", len: 6.0 }, { f: "a3-ext2", len: 5.0, at: 1.06 }]} /><Center x={960} y={150}><In at={0.1} out={1.06} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>SAME COUNTRY</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.06} from="fade"><Plate6 at={1.06}><Label6 at={1.06} size={42} color={C6.accent}>SAME CUSTOMERS</Label6></Plate6></In></Center>
</>) },
  { from: 631.92, to: 644.2, back: null, el: (<>
<LiveSeq dir="t19live" dur={12.28} src="FOX 32 · 13 WREX" clips={[{ f: "fx-ext", len: 4.0 }, { f: "wx2-door", len: 4.0, at: 6.88 }]} /><Center x={960} y={150}><In at={2.32} out={6.88} from="fade"><Plate6 at={2.32}><Label6 at={2.32} size={44} color={C6.accent}>7 QUARTERS IN A ROW · SALES DOWN</Label6></Plate6></In></Center><Center x={960} y={150}><In at={8.54} from="fade"><Plate6 at={8.54}><Label6 at={8.54} size={44} color={C6.accent}>2025 · OUT OF THE TOP 20 CHAINS</Label6></Plate6></In></Center><Source6 at={2.32}>Technomic via Restaurant Business</Source6>
</>) },
  { from: 644.2, to: 652.82, back: null, el: (<>
<Evidence src="evidence/t19/yum-units-2025.png" size={[2200, 1700]} dur={8.62} frame="screen" marks={[{ x: 860, y: 350, w: 30, h: 14, at: 7.5 }]} zoom={0.8} source="YUM! BRANDS · 2025 UNIT COUNT" url="s2.q4cdn.com" />
</>) },
  { from: 652.82, to: 656.92, back: null, el: (<>
<LiveSeq dir="t19live" dur={4.1} src="WCAX · CHANNEL 3 NEWS · FOX 32" clips={[{ f: "rt-window", len: 4.0 }, { f: "fx-closed", len: 4.0, at: 2.66 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={50} color={C6.accent}>10+ CLOSINGS FOR EVERY OPENING</Label6></Plate6></In></Center>
</>) },
  { from: 656.92, to: 665.98, back: null, el: (<>
<Evidence src="evidence/t19/chow-closures.png" size={[2880, 1800]} dur={9.06} frame="screen" marks={[{ x: 916, y: 716, w: 64, h: 42, at: 1.34 }]} zoom={0.8} source="CHOWHOUND · LOCAL FALCON · AUG 2026" url="chowhound.com" />
</>) },
  { from: 665.98, to: 675.3, back: null, el: (<>
<LiveSeq dir="t19live" dur={9.32} src="WCAX · CHANNEL 3 NEWS" clips={[{ f: "wc-ext1", len: 4.0 }, { f: "wc-sign2", len: 3.0, at: 5.2 }]} /><Center x={960} y={150}><In at={0.2} out={5.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>APRIL 2026 · BERLIN, VERMONT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.42} from="fade"><Plate6 at={7.42}><Label6 at={7.42} size={40} color={C6.accent}>STAFF: “BUSINESS HAD DROPPED OFF”</Label6></Plate6></In></Center>
</>) },
  { from: 675.3, to: 687.34, back: null, el: (<>
<LiveSeq dir="t19live" dur={12.04} src="PHOTOS: JOHN ORMSBY · VIA WCAX · CHANNEL 3 NEWS" clips={[{ f: "wc-col1", len: 3.0 }, { f: "wc-col2", len: 4.0, at: 3.22 }, { f: "wc-col3", len: 4.0, at: 8.76 }]} /><Center x={960} y={150}><In at={3.22} out={8.76} from="fade"><Plate6 at={3.22}><Label6 at={3.22} size={40} color={C6.accent}>1970 · BARRE HERITAGE FESTIVAL</Label6></Plate6></In></Center><Center x={960} y={150}><In at={8.76} from="fade"><Plate6 at={8.76}><Label6 at={8.76} size={42} color={C6.accent}>JUDIE COPPING · AGE 11</Label6></Plate6></In></Center>
</>) },
  { from: 687.34, to: 695.8, back: null, el: (<>
<LiveSeq dir="t19live" dur={8.46} src="WCAX · CHANNEL 3 NEWS" clips={[{ f: "wc-copping", len: 12.0 }, { f: "wc-col4", len: 4.0, at: 4.18 }]} /><Center x={960} y={150}><In at={0.2} out={4.18} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.accent}>“YOU DIDN'T KNOW IF THE GUY WAS REAL”</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.14} from="fade"><Plate6 at={6.14}><Label6 at={6.14} size={40} color={C6.accent}>“…WE DIDN'T HAVE KFC AROUND”</Label6></Plate6></In></Center>
</>) },
  { from: 695.8, to: 700.68, back: null, el: (<>
<LiveSeq dir="t19live" dur={4.88} src="WCAX · CHANNEL 3 NEWS" clips={[{ f: "wc-ext3", len: 5.0 }]} /><Center x={960} y={150}><In at={1.74} from="fade"><Plate6 at={1.74}><Label6 at={1.74} size={50} color={C6.accent}>56 YEARS LATER · GONE</Label6></Plate6></In></Center>
</>) },
  { from: 700.68, to: 704.62, back: (<><Stock6 n={30} dur={3.94} dim={0.55} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={3.18} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>THE REPORT THEY STOPPED GIVING</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.18} from="fade"><Plate6 at={3.18}><Label6 at={3.18} size={60} color={C6.accent}>HERE'S WHY</Label6></Plate6></In></Center>
</>) },
  { from: 704.62, to: 713.48, back: null, el: (<>
<Evidence src="evidence/t19/yum-units-2025.png" size={[2200, 1700]} dur={8.86} frame="screen" zoom={0.7} source="YUM! BRANDS · REPORTS" url="s2.q4cdn.com" /><Center x={960} y={150}><In at={0.2} out={6.54} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>FOR YEARS · KFC U.S. IN DETAIL</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.54} from="fade"><Plate6 at={6.54}><Label6 at={6.54} size={42} color={C6.accent}>QUARTER AFTER QUARTER</Label6></Plate6></In></Center>
</>) },
  { from: 713.48, to: 727.24, back: null, el: (<>
<LiveSeq dir="t19live" dur={13.76} src="CNBC · RESTAURANT BUSINESS, APR 29, 2026" clips={[{ f: "cn-rb", len: 4.0 }, { f: "a4-posters", len: 5.0, at: 6.98 }, { f: "a3-ext", len: 4.0, at: 11.84 }]} /><Center x={960} y={150}><In at={4.02} out={6.98} from="fade"><Plate6 at={4.02}><Label6 at={4.02} size={40} color={C6.accent}>2026 · FOLDED INTO A BIGGER TABLE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={11.84} from="fade"><Plate6 at={11.84}><Label6 at={11.84} size={44} color={C6.accent}>U.S. SAME-STORE SALES · GONE</Label6></Plate6></In></Center>
</>) },
  { from: 727.24, to: 733.5, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.05} text="Materially less than 5% of Yum! operating profit, excluding Pizza Hut." who="RANJITH ROY · YUM! CFO · ON KFC U.S." src="YUM! Q1 2026 EARNINGS CALL" w={1500} /></Center></Drift>
</>) },
  { from: 733.5, to: 744.92, back: null, el: (<>
<LiveSeq dir="t19live" dur={11.42} src="FIRST KFC · KFC TV AD 1968" clips={[{ f: "hk-bucket", len: 4.0 }, { f: "k68-bucket", len: 4.0, at: 8.52 }, { f: "k68-col", len: 5.0, at: 9.52 }]} /><Center x={960} y={150}><In at={0.1} out={7.06} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={80} color={C6.accent}>UNDER 5%</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.06} from="fade"><Plate6 at={7.06}><Label6 at={7.06} size={36} color={C6.accent}>THE ORIGINAL · THE BUCKET · HIS HOME COUNTRY</Label6></Plate6></In></Center>
</>) },
  { from: 744.92, to: 749.68, back: (<><Stock6 n={28} dur={4.76} dim={0.6} graphics={true} /></>), el: (<>
<Center y={480}><Words text="Nothing to brag about? Leave it out of the report." at={0.1} size={84} maxW={1500} hl={["brag"]} /></Center><Source6 at={0.3}>OUR VIEW</Source6>
</>) },
  { from: 749.68, to: 758.8, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.05} text="We've been dissatisfied with the trajectory of performance in that business." who="CHRIS TURNER · YUM! CEO" src="YUM! Q1 2026 EARNINGS CALL" w={1500} /></Center></Drift>
</>) },
  { from: 758.8, to: 761.76, back: null, el: (<>
<LiveSeq dir="t19live" dur={2.96} src="WHAS11" clips={[{ f: "ph-sign", len: 3.0 }, { f: "ph-ext", len: 4.0, at: 1.74 }]} /><Center x={960} y={150}><In at={1.74} from="fade"><Plate6 at={1.74}><Label6 at={1.74} size={50} color={C6.accent}>2026 · PIZZA HUT · SOLD</Label6></Plate6></In></Center><Source6 at={1.74}>Nation's Restaurant News</Source6>
</>) },
  { from: 761.76, to: 768.56, back: null, el: (<>
<LiveSeq dir="t19live" dur={6.8} src="ABC24 MEMPHIS · WREG" clips={[{ f: "a3-sign", len: 4.0 }, { f: "wr-ext", len: 5.0, at: 3.9 }]} /><Center x={960} y={150}><In at={0.2} out={3.9} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>THE FRANCHISE OWNERS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.9} from="fade"><Plate6 at={3.9}><Label6 at={3.9} size={40} color={C6.accent}>THE PEOPLE WHO RUN THE RESTAURANTS</Label6></Plate6></In></Center>
</>) },
  { from: 768.56, to: 773.28, back: null, el: (<>
<Evidence src="evidence/t19/abc7-tasty.png" size={[2880, 1800]} dur={4.72} frame="screen" marks={[{ x: 623, y: 594, w: 194, h: 52, at: 2.1 }]} zoom={0.8} source="ABC7 · NOV 2026" url="abc7chicago.com" />
</>) },
  { from: 773.28, to: 779.42, back: null, el: (<>
<LiveSeq dir="t19live" dur={6.14} src="ABC24 MEMPHIS" clips={[{ f: "a4-ext4", len: 5.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={40} color={C6.accent}>75 KFC + 9 KFC/TACO BELL · 10 STATES</Label6></Plate6></In></Center>
</>) },
  { from: 779.42, to: 793.12, back: (<><Stock6 n={49} dur={13.7} dim={0.55} graphics={true} />
<Stock6 n={50} from={7.76} dur={13.7} dim={0.55} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={9.84} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={34} color={C6.accent}>FALLING SALES · RISING COSTS · REQUIRED REMODELS</Label6></Plate6></In></Center><Center y={440}><BigNum at={9.84} size={190} color={C6.accent} label="UNPAID ROYALTIES OWED TO KFC">$15.6M+</BigNum></Center><Source6 at={9.84}>Bankruptcy filing via Newsweek · Nov 2026</Source6>
</>) },
  { from: 793.12, to: 806.18, back: null, el: (<>
<LiveSeq dir="t19live" dur={13.06} src="ABC24 MEMPHIS · WCAX · FOX 32" clips={[{ f: "a4-ext1", len: 5.0 }, { f: "rt-door", len: 3.0, at: 4.5 }, { f: "fx-ext2", len: 4.0, at: 7.7 }]} /><Center x={960} y={150}><In at={1.1} out={4.5} from="fade"><Plate6 at={1.1}><Label6 at={1.1} size={40} color={C6.accent}>PROFIT · ALMOST −16% SINCE 2023</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.5} out={7.7} from="fade"><Plate6 at={4.5}><Label6 at={4.5} size={42} color={C6.accent}>44 CLOSED BEFORE THE FILING</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.7} from="fade"><Plate6 at={7.7}><Label6 at={7.7} size={40} color={C6.accent}>KFC: NOTICE TO END THE FRANCHISE</Label6></Plate6></In></Center>
</>) },
  { from: 806.18, to: 812.2, back: null, el: (<>
<LiveSeq dir="t19live" dur={6.02} src="ABC24 MEMPHIS · WREG" clips={[{ f: "a4-ext2", len: 5.0 }, { f: "wr-sign", len: 3.0, at: 1.64 }]} /><Center x={960} y={150}><In at={0.1} out={1.64} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>NOT STRANGERS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.64} from="fade"><Plate6 at={1.64}><Label6 at={1.64} size={40} color={C6.accent}>THEY PAID TO CARRY THE COLONEL'S NAME</Label6></Plate6></In></Center>
</>) },
  { from: 812.2, to: 820.92, tag: [6, "The Comeback", true], hard: true, back: null, el: (<>
<LiveSeq dir="t19live" dur={8.72} src="KTLA" clips={[{ f: "kt-sign2", len: 5.0 }, { f: "kt-buckets2", len: 5.0, at: 5.94 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>KFC KNOWS</Label6></Plate6></In></Center>
</>) },
  { from: 820.92, to: 822.34, back: null, el: (<>
<LiveSeq dir="t19live" dur={1.42} src="CNBC" clips={[{ f: "cn-new", len: 5.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={56} color={C6.accent}>IT ADMITTED IT</Label6></Plate6></In></Center>
</>) },
  { from: 822.34, to: 827.66, back: null, el: (<>
<LiveSeq dir="t19live" dur={5.32} src="CNBC" clips={[{ f: "cn-bucket", len: 4.0 }, { f: "cn-bucket3", len: 3.0, at: 2.62 }]} /><Center x={960} y={150}><In at={2.62} from="fade"><Plate6 at={2.62}><Label6 at={2.62} size={42} color={C6.accent}>THE STRANGEST PART</Label6></Plate6></In></Center>
</>) },
  { from: 827.66, to: 835.82, back: null, el: (<>
<Evidence src="evidence/t19/abc-freebucket.png" size={[2880, 1800]} dur={8.16} frame="screen" marks={[{ x: 519, y: 652, w: 175, h: 52, at: 3.94 }]} zoom={0.8} source="ABC NEWS · JULY 2025" url="abcnews.com" /><Center x={960} y={860}><In at={1.8} out={3.94} from="fade"><Plate6 at={1.8}><Label6 at={1.8} size={42} color={C6.accent}>“KENTUCKY FRIED COMEBACK”</Label6></Plate6></In></Center><Center x={960} y={860}><In at={3.94} from="fade"><Plate6 at={3.94}><Label6 at={3.94} size={40} color={C6.accent}>FREE BUCKET · WITH A $15 ONLINE ORDER</Label6></Plate6></In></Center>
</>) },
  { from: 835.82, to: 837.78, back: null, el: (<>
<LiveSeq dir="t19live" dur={1.96} src="WREG" clips={[{ f: "wr-col", len: 4.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={40} color={C6.accent}>THE COLONEL · BACK FRONT AND CENTER</Label6></Plate6></In></Center>
</>) },
  { from: 837.78, to: 842.8, back: null, el: (<>
<LiveSeq dir="t19live" dur={5.02} src="CNBC" clips={[{ f: "cn-new", len: 5.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={36} color={C6.accent}>CATHERINE TAN-GILLESPIE · KFC U.S. PRESIDENT</Label6></Plate6></In></Center>
</>) },
  { from: 842.8, to: 850.22, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.05} text="Most incumbent brands and legacy brands, sometimes we lose some ground. So now is the time to come back." who="CATHERINE TAN-GILLESPIE · KFC U.S. PRESIDENT" src="ABC NEWS · 2025" w={1500} /></Center></Drift>
</>) },
  { from: 850.22, to: 856.82, back: null, el: (<>
<Evidence src="evidence/t19/ent-ex.png" size={[2880, 1800]} dur={6.6} frame="screen" marks={[{ x: 964, y: 730, w: 248, h: 48, at: 2.4 }]} zoom={0.8} source="ENTREPRENEUR · JUNE 2026" url="entrepreneur.com" />
</>) },
  { from: 856.82, to: 861.0, back: null, el: (<>
<LiveSeq dir="t19live" dur={4.18} src="CNBC" clips={[{ f: "cn-eat", len: 4.0 }]} /><Center x={960} y={150}><In at={2.14} from="fade"><Plate6 at={2.14}><Label6 at={2.14} size={60} color={C6.accent}>AMERICA IS THE EX</Label6></Plate6></In></Center>
</>) },
  { from: 861.0, to: 874.22, back: null, el: (<>
<LiveSeq dir="t19live" dur={13.22} src="CBS19 · WREG · KTLA" clips={[{ f: "cb-bucket", len: 5.0 }, { f: "wr-tues", len: 3.0, at: 4.16 }, { f: "kt-buckets", len: 5.0, at: 8.4 }]} /><Center x={960} y={150}><In at={1.68} out={4.16} from="fade"><Plate6 at={1.68}><Label6 at={1.68} size={42} color={C6.accent}>POTATO WEDGES · BACK</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.16} out={8.4} from="fade"><Plate6 at={4.16}><Label6 at={4.16} size={42} color={C6.accent}>SANDWICH · $5.49 → $3.99</Label6></Plate6></In></Center><Center x={960} y={150}><In at={8.4} from="fade"><Plate6 at={8.4}><Label6 at={8.4} size={40} color={C6.accent}>$10 TUESDAYS · $20 BUILD-A-BUCKET</Label6></Plate6></In></Center>
</>) },
  { from: 874.22, to: 877.76, back: null, el: (<>
<LiveSeq dir="t19live" dur={3.54} src="CBS TEXAS" clips={[{ f: "tx-food", len: 5.0 }]} /><Center x={960} y={150}><In at={0.94} from="fade"><Plate6 at={0.94}><Label6 at={0.94} size={64} color={C6.accent}>$7 · $9 · $11</Label6></Plate6></In></Center>
</>) },
  { from: 877.76, to: 880.86, back: null, el: (<>
<Drift><Center x={960} y={540}><Bucket at={0.05} year="2026 · COMEBACK" w={700} rows={[{ label: "16 PIECES", at: 0.05 }, { label: "ROLLS", at: 0.05, out: 0.06, extra: "+$7.14 EXTRA", back: 1.72 }, { label: "GRAVY", at: 0.05, out: 0.06, extra: "+$3.49 EXTRA", back: 1.72 }, { label: "A SIDE", at: 1.72 }]} price={{ value: "DEALS", at: 0.3 }} /></Center></Drift>
</>) },
  { from: 880.86, to: 893.96, back: null, el: (<>
<LiveSeq dir="t19live" dur={13.1} src="CNBC · TAMPA BAY'S MORNING BLEND" clips={[{ f: "cc-ext", len: 5.0 }, { f: "cn-new", len: 5.0, at: 3.16 }, { f: "sa-sauces", len: 4.0, at: 10.42 }]} /><Center x={960} y={150}><In at={1.58} out={3.16} from="fade"><Plate6 at={1.58}><Label6 at={1.58} size={42} color={C6.accent}>REMEMBER WHO BEAT THEM?</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.16} out={10.42} from="fade"><Plate6 at={3.16}><Label6 at={3.16} size={36} color={C6.accent}>JUNE 2026 · GLOBAL RELAUNCH · TENDERS & SAUCES</Label6></Plate6></In></Center><Center x={960} y={150}><In at={10.42} from="fade"><Plate6 at={10.42}><Label6 at={10.42} size={40} color={C6.accent}>UK & IRELAND FIRST · AMERICA NEXT</Label6></Plate6></In></Center>
</>) },
  { from: 893.96, to: 902.88, back: null, el: (<>
<LiveSeq dir="t19live" dur={8.92} src="TAMPA BAY'S MORNING BLEND · CNBC" clips={[{ f: "sa-tenders", len: 4.0 }, { f: "cc-food", len: 5.0, at: 3.82 }]} /><Center x={960} y={150}><In at={2.72} out={3.82} from="fade"><Plate6 at={2.72}><Label6 at={2.72} size={42} color={C6.accent}>SOUND FAMILIAR?</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.0} from="fade"><Plate6 at={7.0}><Label6 at={7.0} size={40} color={C6.accent}>LOOKING LIKE THE PLACES THAT BEAT IT</Label6></Plate6></In></Center>
</>) },
  { from: 902.88, to: 912.24, back: (<><Stock6 n={30} dur={9.36} dim={0.6} graphics={true} />
<Stock6 n={16} from={5.72} dur={9.36} dim={0.6} graphics={true} /></>), el: (<>
<Center x={960} y={420}><In at={4.4} out={5.72} from="fade"><Plate6 at={4.4}><Label6 at={4.4} size={70} color={C6.accent}>+2%</Label6></Plate6></In></Center><Center x={960} y={420}><In at={5.72} out={7.74} from="fade"><Plate6 at={5.72}><Label6 at={5.72} size={70} color={C6.accent}>+1%</Label6></Plate6></In></Center><Center x={960} y={420}><In at={7.74} from="fade"><Plate6 at={7.74}><Label6 at={7.74} size={70} color={C6.accent}>+1%</Label6></Plate6></In></Center><Center x={960} y={640}><In at={2.42} from="fade"><Plate6 at={2.42}><Label6 at={2.42} size={40} color={C6.accent}>SALES AT EXISTING KFCs · IT WORKED</Label6></Plate6></In></Center><Source6 at={4.4}>Restaurant Business · Entrepreneur</Source6>
</>) },
  { from: 912.24, to: 920.12, back: null, el: (<>
<LiveSeq dir="t19live" dur={7.88} src="WCAX · CHANNEL 3 NEWS · FOX 32" clips={[{ f: "rt-notice", len: 5.0 }, { f: "fx-ext2", len: 4.0, at: 2.98 }]} /><Center x={960} y={150}><In at={0.1} out={2.98} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>THE CLOSINGS KEPT COMING</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.98} from="fade"><Plate6 at={2.98}><Label6 at={2.98} size={40} color={C6.accent}>ONE NUMBER LEFT · TOTAL SALES</Label6></Plate6></In></Center>
</>) },
  { from: 920.12, to: 924.54, back: null, el: (<>
<LiveSeq dir="t19live" dur={4.42} src="13 WREX" clips={[{ f: "wx2-ext", len: 4.0 }]} /><Center y={440}><BigNum at={2.34} size={240} color={C6.loss} label="KFC U.S. SALES · Q3 2026">−6%</BigNum></Center><Source6 at={2.34}>Yum! Brands Q3 2026 · via Moneywise</Source6>
</>) },
  { from: 924.54, to: 929.1, back: (<><Stock6 n={33} dur={4.56} dim={0} graphics={true} />
<Stock6 n={31} from={2.6} dur={4.56} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={2.6} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>THIS MONTH · SALT LAKE CITY</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.6} from="fade"><Plate6 at={2.6}><Label6 at={2.6} size={42} color={C6.accent}>PETE HARMAN'S OLD NEIGHBORHOOD</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Trent Nelson · The Salt Lake Tribune</Source6>
</>) },
  { from: 929.1, to: 937.42, back: null, el: (<>
<LiveSeq dir="t19live" dur={8.32} src="WFAA · 1971 · KELOLAND" clips={[{ f: "wf-col2", len: 5.0 }, { f: "ke-line", len: 4.0, at: 4.94 }]} /><Center x={960} y={150}><In at={0.2} out={4.94} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.accent}>HOW DO YOU LOSE YOUR OWN COUNTRY?</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.94} from="fade"><Plate6 at={4.94}><Label6 at={4.94} size={40} color={C6.accent}>AMERICANS EAT MORE CHICKEN THAN EVER</Label6></Plate6></In></Center>
</>) },
  { from: 937.42, to: 940.76, back: (<><Stock6 n={50} dur={3.34} dim={0.4} graphics={true} /></>), el: (<>
<Center y={480}><Words text="America got tired of being taken for granted." at={0.1} size={88} maxW={1500} hl={["granted"]} /></Center>
</>) },
  { from: 940.76, to: 949.24, back: null, el: (<>
<LiveSeq dir="t19live" dur={8.48} src="KFC TV AD · 1969 · ABC24 MEMPHIS" clips={[{ f: "k69-rest", len: 3.0 }, { f: "a4-kitchen", len: 5.0, at: 4.0 }, { f: "a4-menu", len: 6.0, at: 6.14 }]} /><Center x={960} y={150}><In at={0.2} out={4.0} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.accent}>THE NAME + YOUR MEMORIES</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.0} out={6.14} from="fade"><Plate6 at={4.0}><Label6 at={4.0} size={40} color={C6.accent}>EVEN IF IT WAITED UNDER A LAMP</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.14} from="fade"><Plate6 at={6.14}><Label6 at={6.14} size={40} color={C6.accent}>EVEN IF THE ROLLS COST EXTRA</Label6></Plate6></In></Center>
</>) },
  { from: 949.24, to: 955.38, back: null, el: (<>
<LiveSeq dir="t19live" dur={6.14} src="KFC TV AD · 1976" clips={[{ f: "k76-col", len: 5.0 }, { f: "k76-col2", len: 5.0, at: 3.12 }]} /><Center x={960} y={150}><In at={1.96} from="fade"><Plate6 at={1.96}><Label6 at={1.96} size={44} color={C6.accent}>HE WARNED THEM · 50 YEARS AGO</Label6></Plate6></In></Center>
</>) },
  { from: 955.38, to: 961.64, tag: [7, "The Answer", true], hard: true, back: null, el: (<>
<LiveSeq dir="t19live" dur={6.26} src="CNBC" clips={[{ f: "ch-crowd", len: 4.0 }, { f: "cn-new", len: 5.0, at: 3.26 }]} /><Center x={960} y={150}><In at={0.1} out={3.26} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>KFC ISN'T DYING</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.26} from="fade"><Plate6 at={3.26}><Label6 at={3.26} size={44} color={C6.accent}>35,000+ RESTAURANTS WORLDWIDE</Label6></Plate6></In></Center>
</>) },
  { from: 961.64, to: 979.2, back: (<><Stock6 n={48} dur={17.56} dim={0.55} graphics={true} />
<Stock6 n={54} from={9.74} dur={17.56} dim={0.55} graphics={true} />
<Stock6 n={53} from={12.7} dur={17.56} dim={0.55} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={5.16} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>TO BE FAIR</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.16} from="fade"><Plate6 at={5.16}><Label6 at={5.16} size={36} color={C6.accent}>ACSI 2026 · CHICK-FIL-A 83 · KFC 80 · POPEYES 73</Label6></Plate6></In></Center><Source6 at={8.0}>American Customer Satisfaction Index · June 2026</Source6>
</>) },
  { from: 979.2, to: 982.74, back: null, el: (<>
<LiveSeq dir="t19live" dur={3.54} src="CNBC" clips={[{ f: "cn-bucket2", len: 4.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>DONE RIGHT · IT STILL WORKS</Label6></Plate6></In></Center>
</>) },
  { from: 982.74, to: 989.64, back: null, el: (<>
<LiveSeq dir="t19live" dur={6.9} src="WFAA · 1971 · KTLA" clips={[{ f: "wf-col", len: 5.0 }, { f: "kt-sign", len: 4.0, at: 4.2 }]} /><Center x={960} y={150}><In at={2.2} out={4.2} from="fade"><Plate6 at={2.2}><Label6 at={2.2} size={40} color={C6.accent}>THE COLONEL'S CHICKEN AGAIN…</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.2} from="fade"><Plate6 at={4.2}><Label6 at={4.2} size={40} color={C6.accent}>…OR A LOGO WITH A BUCKET ON IT</Label6></Plate6></In></Center>
</>) },
  { from: 989.64, to: 998.38, back: null, el: (<>
<LiveSeq dir="t19live" dur={8.74} src="KFC TV AD 1977 · WCAX · CBS19" clips={[{ f: "k77-table", len: 4.0 }, { f: "rt-notice", len: 5.0, at: 3.12 }, { f: "cb-bucket", len: 5.0, at: 4.88 }]} /><Center x={960} y={150}><In at={0.2} out={3.12} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.accent}>THEY COUNTED ON YOUR MEMORIES</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.12} out={4.88} from="fade"><Plate6 at={3.12}><Label6 at={3.12} size={42} color={C6.accent}>YOU STOPPED BUYING</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.88} from="fade"><Plate6 at={4.88}><Label6 at={4.88} size={40} color={C6.accent}>NOW THEY HAND OUT FREE BUCKETS</Label6></Plate6></In></Center>
</>) },
  { from: 998.38, to: 1000.6, back: (<><Stock6 n={43} dur={2.22} dim={0.5} graphics={true} /></>), el: (<>
<Center y={420}><Words text="They saw you coming once." at={0.05} size={92} maxW={1500} hl={[]} /></Center><Center y={620}><In at={0.6} from="fade"><Words text="Your “no” did that." at={0.6} size={96} hl={["no"]} /></In></Center>
</>) },
  { from: 1000.6, to: 1006.74, back: null, el: (<>
<Drift><Center y={420}><Words text="When did you last buy a KFC bucket?" at={0.1} size={90} maxW={1500} hl={["last"]} /></Center><Center y={640}><In at={4.22} from="fade"><Words text="What did you notice?" at={4.22} size={70} /></In></Center></Drift>
</>) },
  { from: 1006.74, to: 1022.78, back: null, el: (<>
<LiveSeq dir="t19live" dur={16.04} src="KTLA · WHAS11 · WXYZ · KELOLAND" clips={[{ f: "kt-buckets2", len: 5.0 }, { f: "ph-ext", len: 4.0, at: 2.2 }, { f: "wx-aerial1", len: 6.0, at: 3.88 }, { f: "ke-crowd", len: 5.0, at: 6.76 }]} /><Subscribe6 at={3.88} /><Center x={960} y={150}><In at={2.2} out={3.88} from="fade"><Plate6 at={2.2}><Label6 at={2.2} size={42} color={C6.accent}>ANOTHER CHAIN IS NEXT</Label6></Plate6></In></Center><Center x={960} y={880}><In at={6.76} from="fade"><Plate6 at={6.76}><Label6 at={6.76} size={38} color={C6.accent}>ON A TV? SELECT “SUBSCRIBE” WITH YOUR REMOTE</Label6></Plate6></In></Center>
</>) },
];

// звуковые эффекты — только на смысловые события (секунды ролика)
const SFX: [number, string, number][] = [[2.76, "thud", 0.3], [20.58, "ep06-stamp", 0.3], [42.6, "ep06-pop", 0.25], [58.18, "ep06-stamp", 0.3], [70.15, "ep06-whoosh", 0.2], [77.62, "ep06-kaching", 0.25], [83.58, "ep06-pop", 0.25], [86.06, "ep06-pop", 0.25], [87.94, "ep06-kaching", 0.25], [108.67, "impact", 0.35], [116.04, "ep06-scratch", 0.3], [122.5, "click", 0.3], [145.24, "ep06-pop", 0.25], [151.92, "ep06-stamp", 0.3], [183.71, "ep06-whoosh", 0.2], [214.74, "ep06-pop", 0.25], [226.4, "thud", 0.3], [261.48, "ep06-kaching", 0.25], [272.3, "ep06-kaching", 0.25], [281.06, "impact", 0.3], [291.4, "ep06-stamp", 0.3], [296.28, "thud", 0.3], [304.27, "t02-paper", 0.3], [324.76, "impact", 0.3], [326.43, "t02-paper", 0.3], [337.02, "t02-paper", 0.3], [350.82, "click", 0.3], [353.83, "ep06-whoosh", 0.2], [380.14, "ep06-pop", 0.25], [381.54, "ep06-pop", 0.25], [411.22, "ep06-pop", 0.25], [421.24, "impact", 0.3], [432.08, "ep06-kaching", 0.25], [445.42, "thud", 0.3], [449.36, "ep06-kaching", 0.25], [466.22, "ep06-scratch", 0.3], [476.19, "t02-paper", 0.3], [502.07, "ep06-whoosh", 0.2], [508.8, "ep06-kaching", 0.25], [513.62, "ep06-pop", 0.25], [517.08, "ep06-kaching", 0.25], [525.56, "ep06-pop", 0.25], [536.68, "thud", 0.3], [538.9, "ep06-pop", 0.25], [540.56, "ep06-stamp", 0.3], [544.12, "ep06-stamp", 0.3], [550.66, "click", 0.3], [555.63, "impact", 0.35], [575.42, "ep06-stamp", 0.3], [580.03, "ep06-whoosh", 0.2], [591.98, "thud", 0.3], [616.6, "ep06-kaching", 0.25], [627.18, "impact", 0.3], [634.24, "thud", 0.3], [640.46, "ep06-stamp", 0.3], [648.32, "ep06-pop", 0.25], [651.7, "thud", 0.3], [652.92, "impact", 0.3], [697.54, "thud", 0.3], [703.86, "ep06-whoosh", 0.2], [725.32, "ep06-stamp", 0.3], [732.74, "t02-paper", 0.3], [733.55, "impact", 0.35], [749.73, "t02-paper", 0.3], [789.26, "ep06-stamp", 0.3], [812.25, "ep06-whoosh", 0.2], [821.02, "ep06-pop", 0.25], [842.85, "t02-paper", 0.3], [858.96, "ep06-scratch", 0.3], [875.16, "ep06-pop", 0.25], [879.48, "ep06-pop", 0.25], [896.68, "ep06-pop", 0.25], [907.28, "ep06-pop", 0.25], [908.6, "ep06-pop", 0.25], [910.62, "ep06-pop", 0.25], [922.46, "impact", 0.35], [937.47, "impact", 0.35], [955.43, "ep06-whoosh", 0.2], [969.64, "ep06-pop", 0.25], [998.43, "impact", 0.3], [1000.7, "click", 0.3]];

export const T19KFC: React.FC = () => {
  const { fps } = useVideoConfig();
  setClips(CLIP_FN); // свой набор стоков при каждом рендере: в общем Root последним грузится чужой ролик
  return (
    <AbsoluteFill translate="no" className="notranslate" style={{ backgroundColor: C6.bgDeep }}>
      <Bg6 />
      <Sequence from={0}><Audio src={staticFile("audio/t19-voiceover.mp3")} startFrom={0} volume={0.9} /></Sequence>
      <Sequence from={0} durationInFrames={5528}><Audio src={staticFile("audio/t04/music-c0-open.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 5498, 5528], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={5492} durationInFrames={3653}><Audio src={staticFile("audio/t05/music-c2-history.mp3")} volume={(f) => 1 * 0.08 * interpolate(f, [0, 30, 3623, 3653], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={9109} durationInFrames={1523}><Audio src={staticFile("audio/t08/fact-or-friction.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 1493, 1523], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={10595} durationInFrames={4483}><Audio src={staticFile("audio/t08/shady-guise.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 4453, 4483], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={15043} durationInFrames={2375}><Audio src={staticFile("audio/t08/night-falls.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 2345, 2375], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={17381} durationInFrames={7003}><Audio src={staticFile("audio/t08/system-corruption.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 6973, 7003], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={24348} durationInFrames={4331}><Audio src={staticFile("audio/t05/music-c5-how.mp3")} volume={(f) => 1 * 0.08 * interpolate(f, [0, 30, 4301, 4331], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={28643} durationInFrames={2040}><Audio src={staticFile("audio/t12/music-c6-back.mp3")} volume={(f) => 1 * 0.08 * interpolate(f, [0, 30, 2010, 2040], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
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
