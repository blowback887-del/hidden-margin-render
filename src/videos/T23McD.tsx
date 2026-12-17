import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig, interpolate } from "remotion";
import { Bg6, Bug6, C6, Center, ChapterTag, In, Label6, Scene6, setClips, Source6, Plate6, Words } from "../brand/hm6";
import { CheckMath, QuoteCard } from "../brand/t21";
import { TwoNums } from "../brand/t19";
import { LiveSeq } from "../brand/t18";
import { Drift } from "../brand/t03";
import { Evidence } from "../brand/evidence";

// ===================================================================
// T23McD — сгенерировано cloud/gen/build.py из плана cloud/gen/t23.py и пословной расшифровки.
// Не править руками: правки — в плане сцен, потом заново build.py.
// ===================================================================
export const T23MCD_DURATION_SEC = 599.18;
const CLIPS: Record<number, string> = {};
const LENS: Record<number, number> = {};
const CLIP_FN = (n: number) => ({ src: staticFile(`broll/t23ev/${CLIPS[n]}.mp4`), len: LENS[n] ?? 10 });
setClips(CLIP_FN);

type Beat = { from: number; to: number; tag?: [number, string, boolean]; hard?: boolean; cut?: boolean; back: React.ReactNode; el: React.ReactNode };
const BEATS: Beat[] = [
  { from: 0.0, to: 6.28, tag: [1, "Two Miles", true], hard: true, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={6.28} src="FOOTAGE · REUTERS" clips={[{ f: "rt-order", len: 5.0 }, { f: "rt-717", len: 5.0, at: 4.8 }]} /><Center x={960} y={150}><In at={0.3} out={4.8} from="fade"><Plate6 at={0.3}><Label6 at={0.3-0.5} size={44} color={C6.accent}>NEW YORK CITY · ONE BIG MAC</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.8} from="fade"><Plate6 at={4.8}><Label6 at={4.8-0.5} size={64} color={C6.accent}>$7.17</Label6></Plate6></In></Center>
</>) },
  { from: 6.28, to: 14.42, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={8.14} src="FOOTAGE · REUTERS" clips={[{ f: "rt-drive", len: 5.0 }, { f: "rt-805", len: 6.0, at: 6.88 }]} /><Center x={960} y={150}><In at={0.2} out={6.88} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>2 MILES UP THE ROAD · SAME OPERATOR</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.88} from="fade"><Plate6 at={6.88}><Label6 at={6.88-0.5} size={64} color={C6.accent}>$8.05</Label6></Plate6></In></Center>
</>) },
  { from: 14.42, to: 18.5, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="bad" a={{ label: "STORE 1 · NEW YORK", value: "$7.17" }} b={{ label: "2 MILES AWAY", value: "$8.05", at: 1.0 }} note="SAME BIG MAC · +11%" noteAt={2.04} /></Center><Source6 at={0.3}>SOURCE: REUTERS · SEPT 2026</Source6></Drift>
</>) },
  { from: 18.5, to: 28.38, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={9.88} src="FOOTAGE · REUTERS" clips={[{ f: "rt-ca", len: 5.0 }, { f: "rt-fresno", len: 9.4, at: 3.06 }]} /><Center x={960} y={950}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>FRESNO, CALIF. · McDONALD'S APP · SEPT 2026</Label6></Plate6></In></Center>
</>) },
  { from: 28.38, to: 32.96, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="bad" a={{ label: "FRESNO · STORE A", value: "$5.69" }} b={{ label: "≈2 MILES AWAY · STORE B", value: "$6.89", at: 0.05 }} note="+21% FOR THE SAME BIG MAC" noteAt={0.3} /></Center><Source6 at={0.3}>SOURCE: REUTERS · SEPT 2026</Source6></Drift>
</>) },
  { from: 32.96, to: 38.3, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={5.34} src="FOOTAGE · REUTERS" clips={[{ f: "rt-store", len: 2.8 }, { f: "rt-welcome", len: 2.5, at: 3.22 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={46} color={C6.accent}>BOTH STORES: RUN BY McDONALD'S ITSELF</Label6></Plate6></In></Center>
</>) },
  { from: 38.3, to: 47.28, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={8.98} src="FOOTAGE · ABC NEWS" clips={[{ f: "ab-counter", len: 4.0 }, { f: "ab-counter2", len: 5.0, at: 5.44 }]} /><Center x={960} y={150}><In at={0.2} out={1.44} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={48} color={C6.accent}>DEKALB, ILLINOIS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.44} from="fade"><Plate6 at={1.44}><Label6 at={1.44-0.5} size={40} color={C6.accent}>HIS USUAL: QUARTER POUNDER · FRIES · COKE</Label6></Plate6></In></Center>
</>) },
  { from: 47.28, to: 51.08, back: null, el: (<>
<Evidence src="evidence/t23/complaint.png" size={[1700, 2200]} dur={3.8} frame="screen" marks={[{ x: 617, y: 976, w: 249, h: 46, at: 1.42 }]} zoom={1.0} source="THOMAS v. McDONALD'S USA · FILED OCT 2, 2026" url="classaction.org" /><Center x={960} y={950}><In at={1.42} from="fade"><Plate6 at={1.42}><Label6 at={1.42-0.5} size={48} color={C6.accent}>A FEDERAL LAWSUIT</Label6></Plate6></In></Center>
</>) },
  { from: 51.08, to: 58.18, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={7.1} src="FOOTAGE · FOX NEWS · REUTERS" clips={[{ f: "fl-sign", len: 4.0 }, { f: "rt-fries2", len: 3.4 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={480}><Words text="A machine that figures out how much you'll put up with." at={0.3} size={76} maxW={1500} hl={["machine"]} /></Center><Center y={700}><In at={4.42} from="fade"><Words text="Then charges exactly that." at={4.42} size={70} maxW={1500} hl={[]} /></In></Center><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={36} color={C6.accent}>THE LAWSUIT'S CLAIM</Label6></Plate6></In></Center>
</>) },
  { from: 58.18, to: 60.8, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={2.62} src="FOOTAGE · FOX NEWS" clips={[{ f: "fl-stmt", len: 6.0 }]} /><Center x={960} y={950}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={44} color={C6.accent}>McDONALD'S: “FLAT WRONG”</Label6></Plate6></In></Center>
</>) },
  { from: 60.8, to: 71.82, back: null, el: (<>
<Drift><Center y={480}><Words text="So who's right?" at={0.1} size={110} maxW={1500} hl={[]} /></Center><Center y={660}><In at={3.4} from="fade"><Words text="The strangest part comes later." at={3.4} size={70} maxW={1500} hl={["strangest"]} /></In></Center></Drift>
</>) },
  { from: 71.82, to: 91.24, tag: [2, "The Machine", true], hard: true, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={19.42} src="FOOTAGE · REUTERS · ABC NEWS" clips={[{ f: "rt-neon", len: 2.3 }, { f: "rt-sign", len: 4.5, at: 4.36 }, { f: "rt-crowd", len: 3.0, at: 7.44 }, { f: "rt-crowd2", len: 2.1, at: 10.18 }, { f: "ab-counter", len: 4.0, at: 13.12 }, { f: "rt-boxmac", len: 4.0, at: 15.6 }]} /><Center x={960} y={150}><In at={0.3} out={7.44} from="fade"><Plate6 at={0.3}><Label6 at={0.3-0.5} size={56} color={C6.accent}>“THE PRICING ENGINE”</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.44} out={15.6} from="fade"><Plate6 at={7.44}><Label6 at={7.44-0.5} size={36} color={C6.accent}>≈14,000 U.S. RESTAURANTS · MILLIONS OF ORDERS A DAY</Label6></Plate6></In></Center><Center x={960} y={150}><In at={15.6} from="fade"><Plate6 at={15.6}><Label6 at={15.6-0.5} size={52} color={C6.accent}>→ “THE OPTIMAL PRICE”</Label6></Plate6></In></Center>
</>) },
  { from: 91.24, to: 93.66, back: null, el: (<>
<Drift><Center y={480}><Words text="Optimal for whom?" at={0.05} size={120} maxW={1500} hl={["whom?"]} /></Center></Drift>
</>) },
  { from: 93.66, to: 105.3, back: null, el: (<>
<Evidence src="evidence/t23/reuters.png" size={[2880, 1800]} dur={11.64} frame="screen" marks={[{ x: 1372, y: 568, w: 374, h: 44, at: 3.24 }]} zoom={0.9} source="SOURCE: REUTERS · SEPT 2026" url="thestar.com.my" />
</>) },
  { from: 105.3, to: 108.72, back: null, el: (<>
<Drift><Center y={360}><Words text="Not your income." at={0.05} size={90} maxW={1500} hl={[]} /></Center><Center y={500}><In at={1.06} from="fade"><Words text="Not your name." at={1.06} size={90} maxW={1500} hl={[]} /></In></Center><Center y={670}><In at={2.16} from="fade"><Words text="Your area." at={2.16} size={120} maxW={1500} hl={["area."]} /></In></Center></Drift>
</>) },
  { from: 108.72, to: 118.04, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={9.32} src="FOOTAGE · REUTERS" clips={[{ f: "rt-wendys", len: 2.4 }, { f: "rt-bk", len: 3.0, at: 2.94 }, { f: "rt-store", len: 2.8, at: 4.44 }, { f: "rt-welcome", len: 2.5, at: 7.22 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>IT ALSO READS THE MENUS DOWN THE STREET</Label6></Plate6></In></Center>
</>) },
  { from: 118.04, to: 136.44, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={18.4} src="FOOTAGE · REUTERS · ABC NEWS" clips={[{ f: "rt-menu2", len: 2.5 }, { f: "ab-arches2", len: 4.8, at: 3.12 }, { f: "ab-sign2", len: 5.6, at: 5.92 }, { f: "ab-store", len: 6.2, at: 10.36 }, { f: "ab-truck", len: 7.7, at: 15.18 }, { f: "rt-fries", len: 5.5, at: 17.2 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={34} color={C6.accent}>RULES, PER 2 FORMER EMPLOYEES OF THE VENDOR</Label6></Plate6></In></Center><Center y={380}><In at={5.92} from="fade"><Words text="1 · Raise only items unchanged 2+ years" at={5.92} size={58} maxW={1500} hl={[]} /></In></Center><Center y={520}><In at={10.36} from="fade"><Words text="2 · Raise only where 30%+ of stores already did" at={10.36} size={58} maxW={1500} hl={[]} /></In></Center><Center y={660}><In at={15.18} from="fade"><Words text="3 · Summer: leave ice cream and drinks alone" at={15.18} size={58} maxW={1500} hl={["ice", "cream", "drinks"]} /></In></Center><Source6 at={0.3}>SOURCE: REUTERS · SEPT 2026</Source6>
</>) },
  { from: 136.44, to: 145.04, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={8.6} src="FOOTAGE · REUTERS" clips={[{ f: "rt-fries2", len: 3.4 }, { f: "rt-crowd2", len: 2.1, at: 1.64 }, { f: "rt-burger", len: 2.8, at: 5.98 }]} /><Center x={960} y={150}><In at={3.8} from="fade"><Plate6 at={3.8}><Label6 at={3.8-0.5} size={40} color={C6.accent}>A MILKSHAKE IN JULY: THE PRICE YOU'D NOTICE</Label6></Plate6></In></Center>
</>) },
  { from: 145.04, to: 158.28, back: null, el: (<>
<Evidence src="evidence/t23/nrn.png" size={[2880, 1800]} dur={13.24} frame="screen" marks={[{ x: 1276, y: 927, w: 70, h: 48, at: 9.44 }]} focus={{ x: 1276, y: 927, w: 70, h: 48 }} zoom={1.3} source="NATION'S RESTAURANT NEWS · OCT 2026" url="nrn.com" /><Center x={960} y={150}><In at={9.44} from="fade"><Plate6 at={9.44}><Label6 at={9.44-0.5} size={40} color={C6.accent}>+40% · 2019 → 2024 · McDONALD'S OWN FIGURE</Label6></Plate6></In></Center>
</>) },
  { from: 158.28, to: 162.32, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={4.04} src="FOOTAGE · REUTERS · FOX NEWS" clips={[{ f: "rt-neon", len: 2.3 }, { f: "fl-sign", len: 4.0 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={46} color={C6.accent}>ENGINE IN USE SINCE AT LEAST 2019</Label6></Plate6></In></Center>
</>) },
  { from: 162.32, to: 178.08, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={15.76} src="FOOTAGE · ABC NEWS · REUTERS" clips={[{ f: "ab-crew", len: 4.5 }, { f: "rt-crowd2", len: 2.1, at: 4.06 }, { f: "ab-dining", len: 5.0, at: 5.24 }, { f: "rt-menu", len: 2.7, at: 11.42 }]} /><Center x={960} y={150}><In at={0.2} out={5.24} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>NOT PROOF · BEEF AND WAGES ROSE TOO</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.24} out={11.42} from="fade"><Plate6 at={5.24}><Label6 at={5.24-0.5} size={34} color={C6.accent}>RESTAURANT COSTS +36% SINCE 2019 · NATIONAL RESTAURANT ASSN.</Label6></Plate6></In></Center><Center x={960} y={150}><In at={11.42} from="fade"><Plate6 at={11.42}><Label6 at={11.42-0.5} size={46} color={C6.accent}>CUSTOMERS READ MENU BOARDS</Label6></Plate6></In></Center>
</>) },
  { from: 178.08, to: 183.32, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={5.24} src="FOOTAGE · ABC NEWS · REUTERS" clips={[{ f: "ab-dining", len: 5.0 }, { f: "rt-brick", len: 3.0, at: 4.2 }]} /><Center y={520}><In at={4.2} from="fade"><Words text="They stopped coming." at={4.2} size={110} maxW={1500} hl={[]} /></In></Center>
</>) },
  { from: 183.32, to: 193.5, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={10.18} src="FOOTAGE · ABC NEWS" clips={[{ f: "ab-dusk", len: 2.4 }, { f: "ab-dusk2", len: 4.3, at: 2.62 }, { f: "ab-arches2", len: 4.8, at: 7.28 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={34} color={C6.accent}>U.S. VISITS DOWN VS. A YEAR EARLIER · EVERY FULL MONTH, MAR–AUG</Label6></Plate6></In></Center><Source6 at={0.3}>PLACER.AI · VIA REUTERS</Source6>
</>) },
  { from: 193.5, to: 202.88, back: null, el: (<>
<Evidence src="evidence/t23/ap-sales.png" size={[2880, 1800]} dur={9.38} frame="screen" marks={[{ x: 1193, y: 786, w: 73, h: 34, at: 2.3 }]} focus={{ x: 1193, y: 786, w: 73, h: 34 }} zoom={1.3} source="ASSOCIATED PRESS · NOV 4, 2026" url="dakotanewsnow.com" /><Center x={960} y={150}><In at={4.56} from="fade"><Plate6 at={4.56}><Label6 at={4.56-0.5} size={38} color={C6.accent}>Q3 U.S. SALES −0.2% · FIRST DROP SINCE EARLY 2025</Label6></Plate6></In></Center>
</>) },
  { from: 202.88, to: 206.74, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="bad" a={{ label: "McDONALD'S · U.S. Q3", value: "−0.2%" }} b={{ label: "BURGER KING", value: "+8.4%", at: 0.3 }} /></Center><Source6 at={0.3}>AP · NOV 2026 · BISNOW / BLOOMBERG</Source6></Drift>
</>) },
  { from: 206.74, to: 210.62, back: null, el: (<>
<Drift><Center y={420}><Words text="Customers answered." at={0.05} size={96} maxW={1500} hl={[]} /></Center><Center y={580}><In at={2.36} from="fade"><Words text="Now McDonald's." at={2.36} size={96} maxW={1500} hl={["McDonald's."]} /></In></Center></Drift>
</>) },
  { from: 210.62, to: 221.8, tag: [3, "The Answer", true], hard: true, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={11.18} src="FOOTAGE · CBS NEWS · FOX NEWS" clips={[{ f: "cb-statement", len: 12.0 }, { f: "fl-stmt", len: 6.0, at: 5.72 }]} /><Center x={960} y={950}><In at={5.72} from="fade"><Plate6 at={5.72}><Label6 at={5.72-0.5} size={44} color={C6.accent}>“AI SETS MENU PRICES” → FICTION</Label6></Plate6></In></Center>
</>) },
  { from: 221.8, to: 231.86, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={10.06} src="FOOTAGE · FOX NEWS · CBS NEWS" clips={[{ f: "fl-stmt2", len: 7.0 }, { f: "cb-statement", len: 12.0, at: 3.62 }, { f: "ab-arches", len: 4.9, at: 8.08 }]} /><Center x={960} y={950}><In at={0.2} out={3.62} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={44} color={C6.accent}>ONLY RECOMMENDATIONS</Label6></Plate6></In></Center><Center x={960} y={950}><In at={3.62} out={8.08} from="fade"><Plate6 at={3.62}><Label6 at={3.62-0.5} size={40} color={C6.accent}>NOT PER CUSTOMER · NOT BY THE HOUR</Label6></Plate6></In></Center><Center x={960} y={950}><In at={8.08} from="fade"><Plate6 at={8.08}><Label6 at={8.08-0.5} size={44} color={C6.accent}>“OWNERS ARE FREE TO IGNORE IT”</Label6></Plate6></In></Center>
</>) },
  { from: 231.86, to: 239.82, back: null, el: (<>
<Evidence src="evidence/t23/nrn.png" size={[2880, 1800]} dur={7.96} frame="screen" marks={[{ x: 404, y: 593, w: 278, h: 48, at: 0.98 }]} zoom={0.9} source="NATION'S RESTAURANT NEWS · OCT 6, 2026" url="nrn.com" /><Center x={960} y={950}><In at={0.4} from="fade"><Plate6 at={0.4}><Label6 at={0.4-0.5} size={38} color={C6.accent}>FEDERAL COURT, CHICAGO · OCT 2, 2026</Label6></Plate6></In></Center>
</>) },
  { from: 239.82, to: 243.52, back: null, el: (<>
<Evidence src="evidence/t23/dailyrecord.png" size={[2880, 1800]} dur={3.7} frame="screen" marks={[{ x: 1736, y: 650, w: 252, h: 42, at: 0.42 }]} zoom={0.9} source="REUTERS VIA THE DAILY RECORD · OCT 9, 2026" url="thedailyrecord.com" />
</>) },
  { from: 243.52, to: 252.7, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={9.18} src="FOOTAGE · ABC NEWS" clips={[{ f: "ab-sign", len: 5.5 }, { f: "ab-arches", len: 4.9, at: 5.02 }]} /><Center x={960} y={150}><In at={0.2} out={5.02} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={36} color={C6.accent}>McDONALD'S: “FULL OF INACCURACIES” · WILL FIGHT IT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.02} from="fade"><Plate6 at={5.02}><Label6 at={5.02-0.5} size={36} color={C6.accent}>AN ACCUSATION · NOT PROVEN · McDONALD'S DENIES IT</Label6></Plate6></In></Center>
</>) },
  { from: 252.7, to: 259.3, back: null, el: (<>
<Drift><Center y={420}><Words text="“Owners are free to ignore it.”" at={0.05} size={84} maxW={1500} hl={[]} /></Center><Center y={600}><In at={4.02} from="fade"><Words text="Owners told a different story." at={4.02} size={70} maxW={1500} hl={["different"]} /></In></Center></Drift>
</>) },
  { from: 259.3, to: 274.12, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={14.82} src="FOOTAGE · REUTERS · ABC NEWS" clips={[{ f: "rt-window", len: 4.0 }, { f: "rt-bagman", len: 4.3, at: 2.42 }, { f: "rt-store3", len: 2.3, at: 4.58 }, { f: "ab-truck", len: 7.7, at: 8.5 }]} /><Center x={960} y={150}><In at={0.3} out={8.5} from="fade"><Plate6 at={0.3}><Label6 at={0.3-0.5} size={48} color={C6.accent}>WHO PICKED THAT NUMBER?</Label6></Plate6></In></Center><Center x={960} y={150}><In at={8.5} from="fade"><Plate6 at={8.5}><Label6 at={8.5-0.5} size={38} color={C6.accent}>SUBSCRIBE · NEXT: HOW OPTIONAL IS “OPTIONAL”?</Label6></Plate6></In></Center>
</>) },
  { from: 274.12, to: 291.48, tag: [4, "Optional?", true], hard: true, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={17.36} src="FOOTAGE · ABC NEWS" clips={[{ f: "ab-store", len: 6.2 }, { f: "ab-sign2", len: 5.6, at: 2.48 }, { f: "ab-truck", len: 7.7, at: 5.16 }, { f: "ab-welcome", len: 3.0, at: 9.46 }, { f: "ab-dusk", len: 2.4, at: 14.44 }]} /><Center x={960} y={150}><In at={0.2} out={5.16} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={44} color={C6.accent}>5 OWNERS: PRESSURED TO USE THE TOOLS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.16} out={9.46} from="fade"><Plate6 at={5.16}><Label6 at={5.16-0.5} size={40} color={C6.accent}>CALLS FROM CORPORATE WHEN PRICES STRAYED</Label6></Plate6></In></Center><Center x={960} y={150}><In at={9.46} from="fade"><Plate6 at={9.46}><Label6 at={9.46-0.5} size={36} color={C6.accent}>EVERY DEPARTURE RECORDED · REPORTS 3+ TIMES A YEAR</Label6></Plate6></In></Center><Source6 at={0.3}>SOURCE: REUTERS · SEPT 2026</Source6>
</>) },
  { from: 291.48, to: 302.06, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={10.58} src="FOOTAGE · ABC NEWS · REUTERS" clips={[{ f: "ab-crew", len: 4.5 }, { f: "rt-store", len: 2.8 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={520}><QuoteCard at={0.05} text="Constructively engaging with McDonald's approved Pricing Consultant and Tools." who="McDONALD'S BUSINESS STANDARDS · JAN 2026" src="SOURCE: REUTERS · SEPT 2026" size={60} w={1500} /></Center>
</>) },
  { from: 302.06, to: 311.02, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={8.96} src="FOOTAGE · ABC NEWS · REUTERS" clips={[{ f: "ab-dusk2", len: 4.3 }, { f: "rt-sign", len: 4.5 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={520}><QuoteCard at={0.05} text="Pricing non-compliance in certain cases is part of those conversations." who="CHRIS KEMPCZINSKI · CEO · AUG 2026" src="EARNINGS CALL · VIA REUTERS" size={62} w={1500} /></Center>
</>) },
  { from: 311.02, to: 317.1, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={6.08} src="FOOTAGE · ABC NEWS" clips={[{ f: "ab-arches", len: 4.9 }, { f: "ab-sign", len: 5.5, at: 4.58 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={38} color={C6.accent}>LAWSUIT: …WHETHER AN OWNER CAN RENEW OR EXPAND</Label6></Plate6></In></Center>
</>) },
  { from: 317.1, to: 322.48, back: null, el: (<>
<Drift><Center y={420}><Words text="Optional." at={0.05} size={110} maxW={1500} hl={[]} /></Center><Center y={600}><In at={2.92} from="fade"><Words text="But somebody is keeping score." at={2.92} size={80} maxW={1500} hl={["score."]} /></In></Center></Drift>
</>) },
  { from: 322.48, to: 335.34, back: null, el: (<>
<Evidence src="evidence/t23/scripps.png" size={[2880, 1800]} dur={12.86} frame="screen" marks={[{ x: 1093, y: 782, w: 105, h: 42, at: 8.98 }]} focus={{ x: 1093, y: 782, w: 105, h: 42 }} zoom={1.3} source="SCRIPPS NEWS · 2023" url="scrippsnews.com" /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>I-95 REST STOP · DARIEN, CONN.</Label6></Plate6></In></Center>
</>) },
  { from: 335.34, to: 340.7, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={5.36} src="FOOTAGE · REUTERS" clips={[{ f: "rt-flag", len: 3.0 }, { f: "rt-bagman", len: 4.3, at: 3.18 }]} /><Center x={960} y={150}><In at={0.1} out={3.18} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={46} color={C6.accent}>McDONALD'S: AN OUTLIER</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.18} from="fade"><Plate6 at={3.18}><Label6 at={3.18-0.5} size={42} color={C6.accent}>HIGHWAY REST STOPS ALWAYS CHARGE MORE</Label6></Plate6></In></Center>
</>) },
  { from: 340.7, to: 351.06, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="bad" a={{ label: "DARIEN REST STOP · BIG MAC MEAL", value: "$17.59" }} b={{ label: "NORWALK, A FEW MILES AWAY", value: "$9.99", at: 6.76 }} note="REST STOPS ALWAYS CHARGE MORE" noteAt={0.3} /></Center><Source6 at={0.3}>McDONALD'S APP · FEB 23, 2024 · NEW HAVEN REGISTER</Source6></Drift>
</>) },
  { from: 351.06, to: 362.9, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={11.84} src="FOOTAGE · REUTERS · FOX NEWS" clips={[{ f: "rt-pole", len: 3.0 }, { f: "fl-sign", len: 4.0 }, { f: "rt-menu2", len: 2.5 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={520}><QuoteCard at={0.05} text="Industry standard advisors." who="THE REST STOP'S FRANCHISEE · HIS OWN LAWSUIT, 2024" src="AS CITED IN THOMAS v. McDONALD'S · AN ALLEGATION" size={80} w={1500} /></Center><Center y={820}><In at={7.92} from="fade"><Words text="The new lawsuit: the same engine." at={7.92} size={56} maxW={1500} hl={[]} /></In></Center>
</>) },
  { from: 362.9, to: 369.38, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={6.48} src="FOOTAGE · REUTERS · ABC NEWS" clips={[{ f: "rt-crowd", len: 3.0 }, { f: "ab-counter", len: 4.0, at: 3.6 }]} /><Center x={960} y={150}><In at={1.96} out={3.6} from="fade"><Plate6 at={1.96}><Label6 at={1.96-0.5} size={44} color={C6.accent}>THE MACHINE RAISED THE PRICE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.6} from="fade"><Plate6 at={3.6}><Label6 at={3.6-0.5} size={44} color={C6.accent}>PEOPLE NOTICED · LEFT · ONE SUED</Label6></Plate6></In></Center>
</>) },
  { from: 369.38, to: 372.66, tag: [5, "What Changed My Mind", true], hard: true, back: null, el: (<>
<Drift><Center y={480}><Words text="Here's where I change my mind." at={0.05} size={92} maxW={1500} hl={["change"]} /></Center></Drift>
</>) },
  { from: 372.66, to: 388.64, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={15.98} src="FOOTAGE · REUTERS · ABC NEWS" clips={[{ f: "rt-burger", len: 2.8 }, { f: "rt-kiosk", len: 3.1, at: 2.7 }, { f: "rt-fries2", len: 3.4, at: 6.5 }, { f: "rt-boxmac", len: 4.0, at: 8.84 }, { f: "ab-counter2", len: 5.0, at: 11.8 }]} /><Center x={960} y={150}><In at={0.2} out={6.5} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>LATELY THE ENGINE SAYS: SMALLER INCREASES</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.5} out={8.84} from="fade"><Plate6 at={6.5}><Label6 at={6.5-0.5} size={52} color={C6.accent}>SOMETIMES: PRICE CUTS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={13.12} from="fade"><Plate6 at={13.12}><Label6 at={13.12-0.5} size={56} color={C6.accent}>NEW GOAL: VALUE</Label6></Plate6></In></Center>
</>) },
  { from: 388.64, to: 400.44, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={11.8} src="FOOTAGE · ABC NEWS" clips={[{ f: "ab-menu", len: 4.0 }, { f: "ab-under3", len: 4.2, at: 2.88 }, { f: "ab-deals", len: 2.3, at: 7.6 }]} /><Center x={960} y={150}><In at={0.2} out={2.88} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={48} color={C6.accent}>McVALUE · APRIL 2026</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.88} out={7.6} from="fade"><Plate6 at={2.88}><Label6 at={2.88-0.5} size={38} color={C6.accent}>$3 OR LESS · 4-PC McNUGGETS · SAUSAGE BISCUIT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.6} from="fade"><Plate6 at={7.6}><Label6 at={7.6-0.5} size={38} color={C6.accent}>$4 BREAKFAST · McMUFFIN · HASH BROWN · COFFEE</Label6></Plate6></In></Center>
</>) },
  { from: 400.44, to: 412.48, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={12.04} src="FOOTAGE · REUTERS · ABC NEWS" clips={[{ f: "rt-sign", len: 4.5 }, { f: "ab-arches2", len: 4.8 }, { f: "ab-dining", len: 5.0 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={520}><QuoteCard at={0.05} text="You need to have good entry-level value, particularly with the low-income consumer." who="CHRIS KEMPCZINSKI · CEO" src="NOV 2026 · AP" size={60} w={1500} /></Center><Center y={860}><In at={8.36} from="fade"><Words text="Not what a company says when business is great." at={8.36} size={50} maxW={1500} hl={[]} /></In></Center>
</>) },
  { from: 412.48, to: 421.34, back: null, el: (<>
<Drift><Center y={360}><Words text="And the owners?" at={0.05} size={90} maxW={1500} hl={[]} /></Center><Center y={540}><In at={1.18} from="fade"><Words text="≈ 1 in 3 ignored the under-$3 guidance" at={1.18} size={74} maxW={1500} hl={["1", "3"]} /></In></Center><Source6 at={5.46}>CEO, AUG 2026 EARNINGS CALL · VIA REUTERS</Source6></Drift>
</>) },
  { from: 421.34, to: 438.26, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={16.92} src="FOOTAGE · REUTERS · FOX NEWS" clips={[{ f: "rt-kiosk", len: 3.1 }, { f: "rt-menu", len: 2.7, at: 4.42 }, { f: "fl-drive", len: 6.0, at: 8.34 }, { f: "ab-store", len: 6.2, at: 14.3 }]} /><Center x={960} y={150}><In at={1.48} out={8.34} from="fade"><Plate6 at={1.48}><Label6 at={1.48-0.5} size={44} color={C6.accent}>SAME MACHINE · NEW GOAL: CHEAPER</Label6></Plate6></In></Center><Center x={960} y={150}><In at={8.34} from="fade"><Plate6 at={8.34}><Label6 at={8.34-0.5} size={42} color={C6.accent}>THE OWNERS PAY THE BILLS · MANY SAY NO</Label6></Plate6></In></Center>
</>) },
  { from: 438.26, to: 455.56, tag: [6, "$800,000", true], hard: true, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={17.3} src="FOOTAGE · FOX NEWS" clips={[{ f: "fu-fight", len: 5.5 }, { f: "fu-85b", len: 10.0, at: 2.84 }, { f: "fu-wsj", len: 8.0, at: 10.86 }]} /><Center x={960} y={950}><In at={2.84} from="fade"><Plate6 at={2.84}><Label6 at={2.84-0.5} size={42} color={C6.accent}>≈ $800,000 PER U.S. RESTAURANT · “NEXT”</Label6></Plate6></In></Center>
</>) },
  { from: 455.56, to: 468.98, back: null, el: (<>
<Drift><Center x={960} y={540}><CheckMath at={0.05} head="ONE McDONALD'S OWNER · ONE RESTAURANT" rows={[{ label: "NEXT UPGRADES", value: "$800K", at: 0.1 }, { label: "REMODEL / DECADE", value: "$400K", at: 0.3 }, { label: "NEW TECH (SPENT)", value: "$35K+", at: 6.64, color: C6.loss }]} /></Center><Source6 at={0.3}>BLOOMBERG VIA BISNOW · NOV 2026</Source6></Drift>
</>) },
  { from: 468.98, to: 477.52, back: null, el: (<>
<Evidence src="evidence/t23/bisnow.png" size={[2880, 1800]} dur={8.54} frame="screen" marks={[{ x: 1432, y: 600, w: 106, h: 40, at: 3.64 }]} zoom={0.9} source="BISNOW · NOV 24, 2026 · CITING BLOOMBERG" url="bisnow.com" /><Center x={960} y={950}><In at={0.2} out={3.64} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>HELP: RENT RELIEF + CAPITAL SUPPORT</Label6></Plate6></In></Center><Center x={960} y={950}><In at={3.64} from="fade"><Plate6 at={3.64}><Label6 at={3.64-0.5} size={46} color={C6.accent}>SOME OWNERS: PROVE IT PAYS FIRST</Label6></Plate6></In></Center>
</>) },
  { from: 477.52, to: 489.52, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={12.0} src="FOOTAGE · FOX NEWS · ABC NEWS" clips={[{ f: "fu-pezold", len: 8.0 }, { f: "ab-sign2", len: 5.6, at: 4.46 }, { f: "rt-store3", len: 2.3, at: 8.58 }]} /><Center x={960} y={950}><In at={0.2} out={4.46} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={34} color={C6.accent}>JOHN PEZOLD · FORMER FRANCHISEE · FOX NEWS, DEC 16</Label6></Plate6></In></Center><Center x={960} y={950}><In at={4.46} from="fade"><Plate6 at={4.46}><Label6 at={4.46-0.5} size={44} color={C6.accent}>HIS CLAIM: ONLY ~1 IN 4 EVER WALK IN</Label6></Plate6></In></Center>
</>) },
  { from: 489.52, to: 500.98, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={11.46} src="FOOTAGE · REUTERS" clips={[{ f: "rt-burger", len: 2.8 }, { f: "rt-fries", len: 5.5, at: 2.98 }, { f: "rt-menu2", len: 2.5, at: 7.16 }, { f: "rt-menu", len: 2.7, at: 10.02 }]} /><Center x={960} y={150}><In at={2.98} out={10.02} from="fade"><Plate6 at={2.98}><Label6 at={2.98-0.5} size={42} color={C6.accent}>$800,000 HAS TO COME BACK FROM SOMEWHERE</Label6></Plate6></In></Center><Center y={520}><In at={10.02} from="fade"><Words text="The menu board." at={10.02} size={110} maxW={1500} hl={[]} /></In></Center>
</>) },
  { from: 500.98, to: 520.26, back: null, el: (<>
<Drift><In at={0.05} out={7.44} from="fade"><Center y={430}><Words text="Did a computer fix your price?" at={0.05} size={84} maxW={1500} hl={[]} /></Center><Center y={590}><In at={3.58} from="fade"><Words text="That's for a judge." at={3.58} size={64} maxW={1500} hl={[]} /></In></Center></In><Center y={300}><Words text="Who's setting your price?" at={7.44} size={92} maxW={1500} hl={["your"]} /></Center><Center y={470}><In at={11.46} from="fade"><Words text="A franchise owner with a loan" at={11.46} size={60} maxW={1500} hl={[]} /></In></Center><Center y={580}><In at={13.32} from="fade"><Words text="A corporate office with a goal" at={13.32} size={60} maxW={1500} hl={[]} /></In></Center><Center y={690}><In at={15.02} from="fade"><Words text="A machine that knows your neighborhood" at={15.02} size={60} maxW={1500} hl={["neighborhood"]} /></In></Center></Drift>
</>) },
  { from: 520.26, to: 523.34, tag: [7, "Your Big Mac", true], hard: true, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={3.08} src="FOOTAGE · REUTERS" clips={[{ f: "rt-window", len: 4.0 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={54} color={C6.accent}>YOUR NEXT BIG MAC</Label6></Plate6></In></Center>
</>) },
  { from: 523.34, to: 528.62, back: null, el: (<>
<Drift><Center y={420}><Words text="There is no “price of a Big Mac.”" at={0.05} size={84} maxW={1500} hl={[]} /></Center><Center y={600}><In at={3.0} from="fade"><Words text="There are 14,000 of them." at={3.0} size={90} maxW={1500} hl={["14,000"]} /></In></Center></Drift>
</>) },
  { from: 528.62, to: 542.92, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={14.3} src="FOOTAGE · REUTERS · ABC NEWS" clips={[{ f: "rt-boxmac", len: 4.0 }, { f: "rt-fresno", len: 9.4, at: 2.84 }, { f: "rt-crowd", len: 3.0, at: 8.26 }, { f: "ab-welcome", len: 3.0, at: 11.08 }]} /><Center x={960} y={950}><In at={4.92} out={8.26} from="fade"><Plate6 at={4.92}><Label6 at={4.92-0.5} size={50} color={C6.accent}>≈ $1 APART · ≈ 2 MILES</Label6></Plate6></In></Center><Center x={960} y={950}><In at={8.26} from="fade"><Plate6 at={8.26}><Label6 at={8.26-0.5} size={40} color={C6.accent}>NOT PROVEN WHY · BUT THE GAPS ARE REAL</Label6></Plate6></In></Center>
</>) },
  { from: 542.92, to: 549.54, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={6.62} src="FOOTAGE · REUTERS" clips={[{ f: "rt-kiosk", len: 3.1 }, { f: "rt-bagman", len: 4.3, at: 2.6 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>1 · SWITCH STORES IN THE APP · COMPARE</Label6></Plate6></In></Center>
</>) },
  { from: 549.54, to: 555.82, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={6.28} src="FOOTAGE · REUTERS" clips={[{ f: "rt-flag", len: 3.0 }, { f: "rt-pole", len: 3.0, at: 4.2 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={38} color={C6.accent}>2 · HIGHWAY · AIRPORT · STADIUM = THE OUTLIERS</Label6></Plate6></In></Center>
</>) },
  { from: 555.82, to: 571.24, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={15.42} src="FOOTAGE · ABC NEWS" clips={[{ f: "ab-under3", len: 4.2 }, { f: "ab-deals", len: 2.3, at: 4.78 }, { f: "ab-menu", len: 4.0, at: 7.16 }, { f: "ab-counter2", len: 5.0, at: 12.54 }]} /><Center x={960} y={150}><In at={0.2} out={7.16} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={44} color={C6.accent}>3 · ASK FOR THE $3 ITEMS BY NAME</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.16} from="fade"><Plate6 at={7.16}><Label6 at={7.16-0.5} size={38} color={C6.accent}>MORE THAN $3? MAYBE AN OWNER WHO SAID NO</Label6></Plate6></In></Center>
</>) },
  { from: 571.24, to: 577.54, hard: true, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={6.3} src="FOOTAGE · REUTERS" clips={[{ f: "rt-717", len: 5.0 }, { f: "rt-805", len: 6.0, at: 3.92 }]} /><Center x={620} y={150}><In at={0.3} out={3.92} from="fade"><Plate6 at={0.3}><Label6 at={0.3-0.5} size={64} color={C6.accent}>$7.17</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.92} from="fade"><Plate6 at={3.92}><Label6 at={3.92-0.5} size={52} color={C6.accent}>$8.05 · 2 MILES UP THE ROAD</Label6></Plate6></In></Center>
</>) },
  { from: 577.54, to: 583.9, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={6.36} src="FOOTAGE · REUTERS" clips={[{ f: "rt-bag", len: 7.4 }, { f: "rt-brick", len: 3.0, at: 3.04 }]} /><Center x={960} y={150}><In at={0.2} out={3.04} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={50} color={C6.accent}>BOTH PRICES WERE REAL</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.04} from="fade"><Plate6 at={3.04}><Label6 at={3.04-0.5} size={46} color={C6.accent}>THE MACHINE KNEW THE NEIGHBORHOOD</Label6></Plate6></In></Center>
</>) },
  { from: 583.9, to: 599.18, back: null, el: (<>
<LiveSeq dir="t23live" fade={8} srcSize={27} dur={15.28} src="FOOTAGE · ABC NEWS · REUTERS" clips={[{ f: "ab-dusk2", len: 4.3 }, { f: "rt-brick", len: 3.0 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={440}><Words text="Does it know yours better than you do?" at={0.05} size={78} maxW={1500} hl={["you"]} /></Center><Center x={960} y={150}><In at={2.26} from="fade"><Plate6 at={2.26}><Label6 at={2.26-0.5} size={38} color={C6.accent}>ON A TV? SELECT “SUBSCRIBE” WITH YOUR REMOTE</Label6></Plate6></In></Center>
</>) },
];

// растворение между сценами, кадров (0 — старое поведение с провалом в фон)
const XF = 8;

// звуковые эффекты — только на смысловые события (секунды ролика)
const SFX: [number, string, number][] = [[16.46, "ep06-stamp", 0.3], [28.48, "ep06-pop", 0.25], [48.7, "ep06-stamp", 0.3], [71.87, "ep06-whoosh", 0.2], [107.46, "thud", 0.3], [154.48, "ep06-pop", 0.25], [195.8, "ep06-stamp", 0.3], [203.08, "ep06-pop", 0.25], [210.67, "ep06-whoosh", 0.2], [274.17, "ep06-whoosh", 0.2], [320.02, "thud", 0.3], [347.46, "ep06-stamp", 0.3], [369.43, "ep06-whoosh", 0.2], [413.66, "ep06-stamp", 0.3], [438.31, "ep06-whoosh", 0.2], [462.2, "ep06-pop", 0.25], [520.31, "ep06-whoosh", 0.2]];

export const T23McD: React.FC = () => {
  const { fps } = useVideoConfig();
  setClips(CLIP_FN); // свой набор стоков при каждом рендере: в общем Root последним грузится чужой ролик
  return (
    <AbsoluteFill translate="no" className="notranslate" style={{ backgroundColor: C6.bgDeep }}>
      <Bg6 />
      <Sequence from={0}><Audio src={staticFile("audio/t23-voiceover.mp3")} startFrom={0} volume={0.9} /></Sequence>
      <Sequence from={0} durationInFrames={2173}><Audio src={staticFile("audio/t08/dollar-signs.mp3")} volume={(f) => 1 * 0.07 * interpolate(f, [0, 30, 2143, 2173], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={2137} durationInFrames={4200}><Audio src={staticFile("audio/t08/system-corruption.mp3")} volume={(f) => 1 * 0.07 * interpolate(f, [0, 30, 4170, 4200], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={6301} durationInFrames={1941}><Audio src={staticFile("audio/t04/music-c4-knew.mp3")} volume={(f) => 1 * 0.07 * interpolate(f, [0, 30, 1911, 1941], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={8206} durationInFrames={2894}><Audio src={staticFile("audio/t05/music-c3-middlemen.mp3")} volume={(f) => 1 * 0.07 * interpolate(f, [0, 30, 2864, 2894], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={11063} durationInFrames={4562}><Audio src={staticFile("audio/t08/free-advice.mp3")} volume={(f) => 1 * 0.065 * interpolate(f, [0, 30, 4532, 4562], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={15590} durationInFrames={2386}><Audio src={staticFile("audio/t12/music-c5-sold.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 2356, 2386], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      {SFX.map(([t, n, v], i) => (
        <Sequence key={"s" + i} from={Math.round(t * fps)} durationInFrames={120}><Audio src={staticFile(`sfx/${n}.wav`)} volume={v} /></Sequence>
      ))}
      {BEATS.map((b, i) => (
        <Sequence key={i} from={Math.round(b.from * fps) - (i ? XF : 0)} durationInFrames={Math.max(1, Math.round(b.to * fps) - Math.round(b.from * fps) + (i ? XF : 0))} name={`Beat ${i + 1}`}>
          {b.back}
          <Scene6 dur={b.to - b.from} hard={b.hard} cut={(XF && i === 0) || b.cut} xf={XF || undefined}>{b.el}</Scene6>
          {b.tag && <ChapterTag n={b.tag[0]} title={b.tag[1]} anim={b.tag[2]} />}
        </Sequence>
      ))}
      <Bug6 />
    </AbsoluteFill>
  );
};
