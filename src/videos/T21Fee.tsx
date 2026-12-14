import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig, interpolate } from "remotion";
import { Bg6, Bug6, C6, Center, ChapterTag, In, Label6, Scene6, setClips, Source6, Stock6, Plate6, Words } from "../brand/hm6";
import { CheckMath, TwoMenus, QuoteCard } from "../brand/t21";
import { TwoNums } from "../brand/t19";
import { LiveSeq } from "../brand/t18";
import { Drift } from "../brand/t03";
import { Evidence } from "../brand/evidence";

// ===================================================================
// T21Fee — сгенерировано cloud/gen/build.py из плана cloud/gen/t21.py и пословной расшифровки.
// Не править руками: правки — в плане сцен, потом заново build.py.
// ===================================================================
export const T21FEE_DURATION_SEC = 548.04;
const CLIPS: Record<number, string> = {"1": "01-couple-menu", "2": "02-friends-menu", "3": "03-menu-hands", "4": "04-waiter-couple", "5": "05-pay-waiter", "6": "06-couple-dinner", "7": "07-steak-plate", "8": "08-kitchen-grill", "9": "09-chefs-kitchen", "10": "10-chef-focused", "11": "11-kitchen-slowmo", "12": "12-chefs-restaurant", "13": "13-s-check", "14": "14-s-couple-bill", "15": "15-couple-surprised", "16": "16-magnifier-bill", "17": "17-card-terminal", "18": "18-pos-restaurant", "19": "19-cash-tip-bar", "20": "20-waitress-order", "21": "21-s-elderly-bill", "22": "22-pen-paper", "23": "23-dining-room", "24": "24-waitress-wipe", "25": "25-s-waiter", "26": "26-restaurant-night"};
const LENS: Record<number, number> = {};
const CLIP_FN = (n: number) => ({ src: staticFile(`broll/t21/${CLIPS[n]}.mp4`), len: LENS[n] ?? 10 });
setClips(CLIP_FN);

type Beat = { from: number; to: number; tag?: [number, string, boolean]; hard?: boolean; cut?: boolean; back: React.ReactNode; el: React.ReactNode };
const BEATS: Beat[] = [
  { from: 0.0, to: 17.98, tag: [1, "The Blank Line", true], hard: true, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={17.98} src="ILLUSTRATIVE FOOTAGE · 7NEWS DC · TODAY" clips={[{ f: "ww-couple2", len: 4.0 }, { f: "cb-pos", len: 2.9, at: 3.3 }, { f: "cb-sign", len: 2.3, at: 6.05 }, { f: "tb-check", len: 4.5, at: 8.2 }, { f: "tb-total", len: 3.5, at: 12.55 }, { f: "tb-tip", len: 1.7, at: 14.14 }, { f: "tb-glasses", len: 2.3, at: 15.83 }]} /><Center x={1360} y={540}><CheckMath at={0.05} head="EXAMPLE · BEFORE TAX" rows={[{ label: "DINNER FOR TWO", value: "$100.00", at: 0.2 }, { label: "SERVICE CHARGE 20%", value: "+$20.00", at: 3.3 }, { label: "NOW", value: "$120.00", at: 6.66 }, { label: "TIP", value: "", at: 9.02, blank: true, fill: { value: "+$20", at: 14.14 } }]} total={{ value: "$140.00", at: 15.46 }} /></Center>
</>) },
  { from: 17.98, to: 21.28, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={3.3} src="ILLUSTRATIVE FOOTAGE · FOX 13 SEATTLE" clips={[{ f: "sl-patio", len: 2.2 }, { f: "sl-food", len: 2.2, at: 1.7 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={50} color={C6.accent}>TWO SEATTLE MENUS</Label6></Plate6></In></Center>
</>) },
  { from: 21.28, to: 23.92, back: null, el: (<>
<Drift><Center y={590}><TwoMenus at={0.05} stack pw={1700} ph={240} a={{ src: "evidence/t21/daniels-foot.png", size: [2760, 195], crop: { x: 0, y: 0, w: 1060, h: 150 }, mark: { x: 78, y: 47, w: 535, h: 42, at: 0.34 }, name: "DANIEL'S BROILER · SEATTLE", tag: "20% · INCLUDED", tagAt: 0.34, tagColor: C6.accent }} b={{ ...{ src: "evidence/t21/firn-foot.png", size: [2620, 130], crop: { x: 239, y: 0, w: 1060, h: 150 }, mark: { x: 616, y: 34, w: 306, h: 38, at: 0.34 }, name: "FIRN · SEATTLE", tag: "20% · ADDED TO ALL CHECKS", tagAt: 1.48, tagColor: C6.accent }, at: 0.35 }} /></Center><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={48} color={C6.accent}>SAME 20% SERVICE CHARGE</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 23.92, to: 30.88, back: null, el: (<>
<Drift><Center y={590}><TwoMenus at={0.05} stack pw={1700} ph={240} a={{ src: "evidence/t21/daniels-foot.png", size: [2760, 195], crop: { x: 570, y: 0, w: 1171, h: 166 }, mark: { x: 1147, y: 47, w: 534, h: 42, at: 2.24 }, name: "DANIEL'S BROILER · SEATTLE", tag: "→ KEPT BY THE COMPANY", tagAt: 2.24, tagColor: C6.loss }} b={{ ...{ src: "evidence/t21/firn-foot.png", size: [2620, 130], crop: { x: 1109, y: 0, w: 1060, h: 150 }, mark: { x: 1416, y: 34, w: 446, h: 38, at: 5.68 }, name: "FIRN · SEATTLE", tag: "→ PAID TO THE STAFF", tagAt: 5.68, tagColor: C6.money }, at: 3.42 }} /></Center><Center y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={-0.4} size={42} color={C6.accent}>SAME 20% SERVICE CHARGE</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 30.88, to: 33.04, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={2.16} src="ILLUSTRATIVE FOOTAGE · NBC BAY AREA" clips={[{ f: "jb-kitchen", len: 3.9 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={46} color={C6.accent}>THE COOKS · THE SERVERS</Label6></Plate6></In></Center>
</>) },
  { from: 33.04, to: 38.48, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={5.44} src="ILLUSTRATIVE FOOTAGE · FOX 13 TAMPA BAY · NBC BAY AREA" clips={[{ f: "tb-reader", len: 3.2 }, { f: "jb-pad", len: 3.4, at: 3.05 }]} /><Center x={960} y={150}><In at={0.2} out={3.58} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={50} color={C6.accent}>A TIP ON TOP?</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.58} from="fade"><Plate6 at={3.58}><Label6 at={3.58-0.5} size={50} color={C6.accent}>BOTH: “NOT EXPECTED”</Label6></Plate6></In></Center>
</>) },
  { from: 38.48, to: 41.46, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={2.98} src="ILLUSTRATIVE FOOTAGE · TODAY · GULF COAST NEWS" clips={[{ f: "cb-hand", len: 1.5 }, { f: "dd-receipt", len: 1.9, at: 1.35 }]} /><Center x={960} y={150}><In at={0.1} out={1.7} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={46} color={C6.accent}>THE SHORT ANSWER</Label6></Plate6></In></Center>
</>) },
  { from: 41.46, to: 46.9, back: null, el: (<>
<Evidence src="evidence/t21/daniels-foot.png" size={[2760, 195]} dur={5.44} frame="strip" marks={[{ x: 630, y: 47, w: 470, h: 42, at: 3.32 }]} focus={{ x: 630, y: 47, w: 470, h: 42 }} zoom={1.6} source="DANIEL'S BROILER · MENU PAGE · 2026" />
</>) },
  { from: 46.9, to: 50.14, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={3.24} src="ILLUSTRATIVE FOOTAGE · FOX 13 TAMPA BAY" clips={[{ f: "tb-white2", len: 4.5 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={56} color={C6.accent}>WHY ADMIT IT?</Label6></Plate6></In></Center>
</>) },
  { from: 50.14, to: 52.64, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={2.5} src="ILLUSTRATIVE FOOTAGE · FOX 13 TAMPA BAY · 7NEWS DC" clips={[{ f: "tb-check", len: 4.5 }, { f: "ww-printer", len: 1.6, at: 1.2 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={44} color={C6.accent}>HOW IT FEELS AT THE TABLE</Label6></Plate6></In></Center>
</>) },
  { from: 52.64, to: 59.72, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={7.08} src="ILLUSTRATIVE FOOTAGE · CBS12 WPEC · FOX 13 TAMPA BAY" clips={[{ f: "at-patio", len: 2.3 }, { f: "at-patio2", len: 4.5, at: 2.15 }, { f: "tb-older", len: 2.2, at: 3.7 }, { f: "tb-patio", len: 2.4, at: 5.75 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={38} color={C6.accent}>SUMMER 2026 · ORLANDO · SPECTRUM NEWS 13</Label6></Plate6></In></Center>
</>) },
  { from: 59.72, to: 64.66, back: null, el: (<>
<Evidence src="evidence/t21/angelet.png" size={[2880, 1800]} dur={4.94} frame="screen" marks={[{ x: 867, y: 669, w: 138, h: 48, at: 0.98 }]} focus={{ x: 460, y: 640, w: 1940, h: 330 }} zoom={0.9} source="SPECTRUM NEWS 13 · ORLANDO · 2026" url="mynews13.com" />
</>) },
  { from: 64.66, to: 71.22, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={6.56} src="ILLUSTRATIVE FOOTAGE · GULF COAST NEWS · FOX 13 TAMPA BAY" clips={[{ f: "dd-glass", len: 1.5 }, { f: "dd-street", len: 4.5, at: 1.35 }, { f: "tb-wine", len: 2.9, at: 3.81 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={520}><QuoteCard at={0.05} text="If there's no notification and there's nothing, then yeah, it comes a bit of a shock." who="JAYSON ANGELET · CUSTOMER" src="SPECTRUM NEWS 13 · ORLANDO · 2026" size={64} w={1500} /></Center>
</>) },
  { from: 71.22, to: 77.04, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={5.82} src="ILLUSTRATIVE FOOTAGE · FOX 13 TAMPA BAY · TODAY" clips={[{ f: "tb-reader", len: 3.2 }, { f: "cb-crowd", len: 1.9, at: 3.05 }, { f: "cb-outdoor", len: 1.2, at: 4.8 }]} /><Center x={960} y={150}><In at={3.44} from="fade"><Plate6 at={3.44}><Label6 at={3.44-0.5} size={50} color={C6.accent}>UPFRONT = YOUR CHOICE</Label6></Plate6></In></Center>
</>) },
  { from: 77.04, to: 83.82, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={6.78} src="ILLUSTRATIVE FOOTAGE · TODAY · FOX 13 TAMPA BAY" clips={[{ f: "cb-patio", len: 1.6 }, { f: "tb-couple", len: 2.6, at: 1.45 }, { f: "ww-printer", len: 1.6, at: 3.9 }, { f: "tb-older", len: 2.2, at: 5.35 }]} /><Center x={960} y={150}><In at={0.1} out={2.08} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={42} color={C6.accent}>A PRICE · FINE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.08} from="fade"><Plate6 at={2.08}><Label6 at={2.08-0.5} size={44} color={C6.accent}>A SURPRISE AT THE DOOR · NOT FINE</Label6></Plate6></In></Center>
</>) },
  { from: 83.82, to: 89.68, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={5.86} src="ILLUSTRATIVE FOOTAGE · TODAY · NBC BAY AREA" clips={[{ f: "cb-laugh", len: 1.4 }, { f: "cb-server", len: 2.9, at: 1.25 }, { f: "jb-pad", len: 3.4, at: 3.08 }]} /><Center x={960} y={150}><In at={3.08} from="fade"><Plate6 at={3.08}><Label6 at={3.08-0.5} size={50} color={C6.accent}>LET'S READ THE MENU</Label6></Plate6></In></Center>
</>) },
  { from: 89.68, to: 92.28, tag: [2, "Daniel's", true], hard: true, back: null, el: (<>
<Evidence src="evidence/t21/daniels.png" size={[2880, 1800]} dur={2.6} frame="screen" zoom={0.75} source="DANIEL'S BROILER · MENU PAGE · 2026" url="danielsbroiler.com" />
</>) },
  { from: 92.28, to: 97.16, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={4.88} src="ILLUSTRATIVE FOOTAGE · GULF COAST NEWS" clips={[{ f: "dd-street", len: 4.5 }, { f: "dd-room", len: 2.6, at: 2.43 }]} />
</>) },
  { from: 97.16, to: 100.02, back: null, el: (<>
<Evidence src="evidence/t21/daniels-foot.png" size={[2760, 195]} dur={2.86} frame="strip" zoom={0.75} source="DANIEL'S BROILER · MENU PAGE · 2026" />
</>) },
  { from: 100.02, to: 103.58, back: null, el: (<>
<Evidence src="evidence/t21/daniels-foot.png" size={[2760, 195]} dur={3.56} frame="strip" marks={[{ x: 78, y: 47, w: 535, h: 42, at: 0.92 }]} focus={{ x: 78, y: 47, w: 535, h: 42 }} zoom={1.6} source="DANIEL'S BROILER · MENU PAGE · 2026" />
</>) },
  { from: 103.58, to: 108.46, back: null, el: (<>
<Evidence src="evidence/t21/daniels-foot.png" size={[2760, 195]} dur={4.88} frame="strip" marks={[{ x: 630, y: 47, w: 470, h: 42, at: 2.58 }]} focus={{ x: 630, y: 47, w: 470, h: 42 }} zoom={1.6} source="DANIEL'S BROILER · MENU PAGE · 2026" />
</>) },
  { from: 108.46, to: 111.86, back: null, el: (<>
<Evidence src="evidence/t21/daniels-foot.png" size={[2760, 195]} dur={3.4} frame="strip" marks={[{ x: 1147, y: 47, w: 534, h: 42, at: 0.05 }]} focus={{ x: 1147, y: 47, w: 534, h: 42 }} zoom={1.6} source="DANIEL'S BROILER · MENU PAGE · 2026" />
</>) },
  { from: 111.86, to: 114.74, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={2.88} src="ILLUSTRATIVE FOOTAGE · NBC 5 CHICAGO · NBC BAY AREA" clips={[{ f: "hs-spike", len: 2.1 }, { f: "jb-spike", len: 4.0, at: 1.5 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={46} color={C6.accent}>SCHWARTZ BROTHERS = THE OWNER</Label6></Plate6></In></Center>
</>) },
  { from: 114.74, to: 118.42, back: null, el: (<>
<Drift><Center y={420}><Words text="Retained." at={0.05} size={120} maxW={1500} hl={[]} /></Center><Center y={640}><In at={1.28} from="fade"><Words text="In plain English: kept." at={1.28} size={80} maxW={1500} hl={["kept"]} /></In></Center></Drift>
</>) },
  { from: 118.42, to: 124.12, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={5.7} src="ILLUSTRATIVE FOOTAGE · CBS12 WPEC · TODAY" clips={[{ f: "at-server", len: 4.0 }, { f: "cb-server", len: 2.9, at: 3.56 }]} /><Center x={960} y={150}><In at={3.56} from="fade"><Plate6 at={3.56}><Label6 at={3.56-0.5} size={46} color={C6.accent}>READ THE NEXT LINE</Label6></Plate6></In></Center>
</>) },
  { from: 124.12, to: 128.84, back: null, el: (<>
<Evidence src="evidence/t21/daniels-foot.png" size={[2760, 195]} dur={4.72} frame="strip" marks={[{ x: 354, y: 95, w: 178, h: 42, at: 1.36 }]} focus={{ x: 354, y: 95, w: 178, h: 42 }} zoom={1.6} source="DANIEL'S BROILER · MENU PAGE · 2026" />
</>) },
  { from: 128.84, to: 133.88, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={5.04} src="ILLUSTRATIVE FOOTAGE · CBS12 WPEC · WASHINGTON EXAMINER" clips={[{ f: "at-server2", len: 4.0 }, { f: "rb-waiter", len: 4.0, at: 2.98 }]} /><Center x={960} y={150}><In at={2.98} from="fade"><Plate6 at={2.98}><Label6 at={2.98-0.5} size={46} color={C6.accent}>PAID · JUST NOT FROM THE 20%</Label6></Plate6></In></Center>
</>) },
  { from: 133.88, to: 138.9, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={5.02} src="ILLUSTRATIVE FOOTAGE · TODAY · 7NEWS DC" clips={[{ f: "cb-pos", len: 2.9 }, { f: "ww-pos", len: 4.4, at: 1.9 }]} /><Center x={960} y={150}><In at={0.1} out={1.9} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={42} color={C6.accent}>THE COMPANY COLLECTS IT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={1.9} from="fade"><Plate6 at={1.9}><Label6 at={1.9-0.5} size={46} color={C6.accent}>THE COMPANY DECIDES THE PAY</Label6></Plate6></In></Center>
</>) },
  { from: 138.9, to: 144.76, back: null, el: (<>
<Evidence src="evidence/t21/daniels-foot.png" size={[2760, 195]} dur={5.86} frame="strip" marks={[{ x: 2064, y: 95, w: 264, h: 42, at: 3.94 }]} focus={{ x: 2064, y: 95, w: 264, h: 42 }} zoom={1.6} source="DANIEL'S BROILER · MENU PAGE · 2026" />
</>) },
  { from: 144.76, to: 153.48, back: (<><Stock6 n={7} dur={8.72} dim={0} graphics={true} />
<Stock6 n={13} from={4.32} dur={8.72} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={4.32} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>= PART OF THE PRICE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.32} from="fade"><Plate6 at={4.32}><Label6 at={4.32-0.5} size={38} color={C6.accent}>…PRINTED AT THE BOTTOM, NOT NEXT TO THE STEAK</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 153.48, to: 160.24, tag: [3, "Firn", true], hard: true, back: null, el: (<>
<Evidence src="evidence/t21/firn.png" size={[2880, 1800]} dur={6.76} frame="screen" zoom={0.75} source="FIRN · POPULUS SEATTLE · MENU · 2026" url="populusseattle.com" />
</>) },
  { from: 160.24, to: 165.14, back: null, el: (<>
<Evidence src="evidence/t21/firn-foot.png" size={[2620, 130]} dur={4.9} frame="strip" marks={[{ x: 616, y: 34, w: 306, h: 38, at: 3.04 }]} focus={{ x: 616, y: 34, w: 306, h: 38 }} zoom={1.6} source="FIRN · POPULUS SEATTLE · MENU · 2026" />
</>) },
  { from: 165.14, to: 172.3, back: null, el: (<>
<Evidence src="evidence/t21/firn-foot.png" size={[2620, 130]} dur={7.16} frame="strip" marks={[{ x: 1416, y: 34, w: 446, h: 38, at: 5.3 }]} focus={{ x: 1416, y: 34, w: 446, h: 38 }} zoom={1.6} source="FIRN · POPULUS SEATTLE · MENU · 2026" />
</>) },
  { from: 172.3, to: 175.32, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={3.02} src="ILLUSTRATIVE FOOTAGE · NBC BAY AREA · CBS12 WPEC" clips={[{ f: "jb-plating", len: 2.9 }, { f: "at-prep", len: 2.1, at: 2.0 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>ON THE MENU: “…SERVICE AND CULINARY TEAMS”</Label6></Plate6></In></Center>
</>) },
  { from: 175.32, to: 179.92, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={4.6} src="ILLUSTRATIVE FOOTAGE · 10 TAMPA BAY · NBC BAY AREA" clips={[{ f: "pe-kitchen", len: 4.3 }, { f: "jb-pan", len: 4.2, at: 2.22 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={50} color={C6.accent}>CULINARY = THE KITCHEN</Label6></Plate6></In></Center>
</>) },
  { from: 179.92, to: 185.32, back: null, el: (<>
<Evidence src="evidence/t21/firn-foot.png" size={[2620, 130]} dur={5.4} frame="strip" marks={[{ x: 264, y: 72, w: 208, h: 38, at: 4.2 }]} focus={{ x: 264, y: 72, w: 208, h: 38 }} zoom={1.6} source="FIRN · POPULUS SEATTLE · MENU · 2026" />
</>) },
  { from: 185.32, to: 189.74, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={4.42} src="ILLUSTRATIVE FOOTAGE · NBC BAY AREA · NBC 5 CHICAGO" clips={[{ f: "jb-bartender", len: 3.3 }, { f: "hs-eat", len: 2.4, at: 2.2 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>ON THE MENU: TIPS 100% TO THE HOURLY TEAM</Label6></Plate6></In></Center>
</>) },
  { from: 189.74, to: 198.4, back: null, el: (<>
<Drift><Center y={590}><TwoMenus at={0.05} stack pw={1700} ph={240} a={{ src: "evidence/t21/firn-foot.png", size: [2620, 130], crop: { x: 1109, y: 0, w: 1060, h: 150 }, mark: { x: 1416, y: 34, w: 446, h: 38, at: 0.3 }, name: "FIRN · SEATTLE", tag: "→ PAID TO THE STAFF", tagAt: 2.62, tagColor: C6.money }} b={{ ...{ src: "evidence/t21/daniels-foot.png", size: [2760, 195], crop: { x: 570, y: 0, w: 1171, h: 166 }, mark: { x: 1147, y: 47, w: 534, h: 42, at: 4.9 }, name: "DANIEL'S BROILER · SEATTLE", tag: "→ KEPT BY THE COMPANY", tagAt: 4.9, tagColor: C6.loss }, at: 4.9 }} /></Center></Drift>
</>) },
  { from: 198.4, to: 204.32, tag: [4, "The Case for the Fee", true], hard: true, back: (<><Stock6 n={12} dur={5.92} dim={0} graphics={true} />
<Stock6 n={9} from={4.6} dur={5.92} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={48} color={C6.accent}>THE BEST CASE FOR THE FEE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 204.32, to: 210.88, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={6.56} src="ILLUSTRATIVE FOOTAGE · WASHINGTON EXAMINER · NBC 5 CHICAGO" clips={[{ f: "rb-jar", len: 4.0 }, { f: "hs-griddle", len: 3.3, at: 3.54 }]} /><Center x={960} y={150}><In at={0.2} out={3.54} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>SERVER: TIPS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.54} from="fade"><Plate6 at={3.54}><Label6 at={3.54-0.5} size={42} color={C6.accent}>LINE COOK: HOURLY WAGE</Label6></Plate6></In></Center>
</>) },
  { from: 210.88, to: 216.78, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={5.9} src="ILLUSTRATIVE FOOTAGE · 7NEWS DC · NBC 5 CHICAGO" clips={[{ f: "ww-kitchen2", len: 2.3 }, { f: "hs-burger", len: 4.5, at: 2.2 }, { f: "jb-plating", len: 2.9, at: 4.2 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={44} color={C6.accent}>A BUSY SATURDAY · JUST AS HARD</Label6></Plate6></In></Center>
</>) },
  { from: 216.78, to: 224.98, back: (<><Stock6 n={8} dur={8.2} dim={0} graphics={true} />
<Stock6 n={20} from={4.7} dur={8.2} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={4.7} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>ONE CHARGE · THE WHOLE CREW</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.7} from="fade"><Plate6 at={4.7}><Label6 at={4.7-0.5} size={44} color={C6.accent}>NO NEW PRICES ON THE MENU</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 224.98, to: 235.02, back: null, el: (<>
<Evidence src="evidence/t21/davis.png" size={[2880, 1800]} dur={10.04} frame="screen" focus={{ x: 400, y: 180, w: 1360, h: 520 }} zoom={0.9} source="LOS ANGELES TIMES · VIA YAHOO NEWS · 2026" url="yahoo.com" /><Center x={960} y={900}><In at={0.2} out={5.46} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={44} color={C6.accent}>GEOFF DAVIS · CHEF · OAKLAND</Label6></Plate6></In></Center><Center x={960} y={900}><In at={5.46} from="fade"><Plate6 at={5.46}><Label6 at={5.46-0.5} size={44} color={C6.accent}>HIS 20% CHARGE → ANGRY REVIEWS</Label6></Plate6></In></Center>
</>) },
  { from: 235.02, to: 242.06, back: (<><Stock6 n={11} dur={7.04} dim={0.7} graphics={true} /></>), el: (<>
<Center y={520}><QuoteCard at={0.05} text="People want tips so they can not tip. But we have to pay for the labor somewhere." who="GEOFF DAVIS · CHEF · OAKLAND" src="LOS ANGELES TIMES · 2026" size={66} w={1500} /></Center>
</>) },
  { from: 242.06, to: 246.36, back: (<><Stock6 n={8} dur={4.3} dim={0.4} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>THE LABOR GETS PAID · ONE WAY OR ANOTHER</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 246.36, to: 251.12, back: (<><Stock6 n={3} dur={4.76} dim={0.55} graphics={true} /></>), el: (<>
<Center y={480}><Words text="Does anybody tell you how?" at={1.54} size={96} maxW={1500} hl={["tell"]} /></Center>
</>) },
  { from: 251.12, to: 254.88, tag: [5, "Washington", true], hard: true, back: null, el: (<>
<Evidence src="evidence/t21/daniels-foot.png" size={[2760, 195]} dur={3.76} frame="strip" marks={[{ x: 1147, y: 47, w: 534, h: 42, at: 1.34 }]} focus={{ x: 1147, y: 47, w: 534, h: 42 }} zoom={1.6} source="DANIEL'S BROILER · MENU PAGE · 2026" />
</>) },
  { from: 254.88, to: 265.36, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={10.48} src="ILLUSTRATIVE FOOTAGE · FOX 13 SEATTLE" clips={[{ f: "sl-tap", len: 2.1 }, { f: "jb-bar", len: 4.5, at: 1.95 }, { f: "sl-patio", len: 2.2, at: 5.3 }, { f: "sl-food", len: 2.2, at: 7.35 }, { f: "ww-counter", len: 4.1, at: 9.4 }]} /><Center x={960} y={150}><In at={0.2} out={7.98} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>WASHINGTON: SOMEBODY HAS TO TELL YOU</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.98} from="fade"><Plate6 at={7.98}><Label6 at={7.98-0.5} size={46} color={C6.accent}>NOT JUST GOOD MANNERS</Label6></Plate6></In></Center>
</>) },
  { from: 265.36, to: 274.24, back: null, el: (<>
<Evidence src="evidence/t21/rcw-foot.png" size={[2780, 170]} dur={8.88} frame="strip" marks={[{ x: 2120, y: 96, w: 205, h: 34, at: 7.48 }]} focus={{ x: 2120, y: 96, w: 205, h: 34 }} zoom={1.6} source="RCW 49.46.160 · WASHINGTON STATE LAW" />
</>) },
  { from: 274.24, to: 278.32, back: null, el: (<>
<Evidence src="evidence/t21/rcw-foot.png" size={[2780, 170]} dur={4.08} frame="strip" marks={[{ x: 188, y: 132, w: 546, h: 34, at: 0.05 }, { x: 1062, y: 132, w: 310, h: 34, at: 1.1 }]} focus={{ x: 188, y: 132, w: 1184, h: 34 }} zoom={1.39} source="RCW 49.46.160 · WASHINGTON STATE LAW" />
</>) },
  { from: 278.32, to: 287.32, back: null, el: (<>
<Evidence src="evidence/t21/ols-p1.png" size={[1700, 2200]} dur={9.0} frame="strip" marks={[{ x: 620, y: 1298, w: 338, h: 31, at: 3.66 }]} focus={{ x: 620, y: 1298, w: 827, h: 31 }} zoom={1.3} source="SEATTLE OFFICE OF LABOR STANDARDS" />
</>) },
  { from: 287.32, to: 291.7, back: null, el: (<>
<Evidence src="evidence/t21/daniels-foot.png" size={[2760, 195]} dur={4.38} frame="strip" marks={[{ x: 630, y: 47, w: 470, h: 42, at: 2.84 }]} focus={{ x: 630, y: 47, w: 470, h: 42 }} zoom={1.6} source="DANIEL'S BROILER · MENU PAGE · 2026" />
</>) },
  { from: 291.7, to: 296.46, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={4.76} src="ILLUSTRATIVE FOOTAGE · TODAY · FOX 13 TAMPA BAY" clips={[{ f: "cb-hand", len: 1.5 }, { f: "cb-patio2", len: 2.2, at: 1.35 }, { f: "tb-reader", len: 3.2, at: 2.4 }]} /><Center x={960} y={150}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3-0.5} size={48} color={C6.accent}>YOU READ IT BEFORE YOU PAY</Label6></Plate6></In></Center>
</>) },
  { from: 296.46, to: 298.82, back: (<><Stock6 n={16} dur={2.36} dim={0.5} graphics={true} /></>), el: (<>
<Center y={480}><Words text="Not every state asks." at={0.05} size={100} maxW={1500} hl={[]} /></Center>
</>) },
  { from: 298.82, to: 305.94, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={7.12} src="ILLUSTRATIVE FOOTAGE · TODAY · FOX 13 TAMPA BAY" clips={[{ f: "cb-red", len: 1.6 }, { f: "tb-older", len: 2.2, at: 1.45 }, { f: "at-dining", len: 2.5, at: 3.5 }, { f: "at-patio2", len: 4.5, at: 5.85 }]} /><Center x={960} y={150}><In at={0.1} out={2.24} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={42} color={C6.accent}>THE PUSHBACK</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.24} out={3.98} from="fade"><Plate6 at={2.24}><Label6 at={2.24-0.5} size={42} color={C6.accent}>FROM GUESTS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.98} from="fade"><Plate6 at={3.98}><Label6 at={3.98-0.5} size={42} color={C6.accent}>FROM INSPECTORS</Label6></Plate6></In></Center>
</>) },
  { from: 305.94, to: 311.68, tag: [6, "Florida", true], hard: true, back: (<><Stock6 n={26} dur={5.74} dim={0.62} graphics={true} /></>), el: (<>
<Center y={440}><Words text="Duffy's Sports Grill" at={0.1} size={110} maxW={1500} hl={[]} /></Center><Center y={600}><In at={0.8} from="fade"><Words text="FLORIDA" at={0.8} size={64} maxW={1500} hl={[]} /></In></Center><Source6 at={0.3}>SOURCE: FOX NEWS · 2026 · STOCK IMAGE</Source6>
</>) },
  { from: 311.68, to: 317.0, back: (<><Stock6 n={17} dur={5.32} dim={0.62} graphics={true} /></>), el: (<>
<Center y={480}><Words text="3% “operations fee”" at={4.16} size={104} maxW={1500} hl={["3%"]} /></Center><Source6 at={0.3}>SOURCE: FOX NEWS · 2026 · STOCK IMAGE</Source6>
</>) },
  { from: 317.0, to: 323.62, back: (<><Stock6 n={18} dur={6.62} dim={0.6} graphics={true} /></>), el: (<>
<Center y={480}><Words text="October: a state inspection" at={0.1} size={92} maxW={1500} hl={[]} /></Center><Source6 at={0.3}>SOURCE: FOX NEWS · 2026 · STOCK IMAGE</Source6>
</>) },
  { from: 323.62, to: 330.14, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={6.52} src="ILLUSTRATIVE FOOTAGE · CBS MORNINGS · NBC BAY AREA" clips={[{ f: "tf-reader", len: 3.4 }, { f: "jb-pad", len: 3.4, at: 3.27 }]} /><Center x={960} y={150}><In at={0.2} out={2.72} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>ON THE MENU ✓</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.72} from="fade"><Plate6 at={2.72}><Label6 at={2.72-0.5} size={46} color={C6.accent}>ON THE RECEIPT · NOT PROPERLY</Label6></Plate6></In></Center>
</>) },
  { from: 330.14, to: 340.22, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="neutral" a={{ label: "DUFFY'S", value: "3%" }} b={{ label: "SEATTLE", value: "20%", at: 2.2 }} note="THE INSPECTOR LOOKED AT WHERE, NOT HOW BIG" noteAt={3.24} /></Center></Drift>
</>) },
  { from: 340.22, to: 353.1, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={12.88} src="ILLUSTRATIVE FOOTAGE · GULF COAST NEWS · WASHINGTON EXAMINER" clips={[{ f: "dd-glass", len: 1.5 }, { f: "dd-room", len: 2.6, at: 1.35 }, { f: "dd-espresso", len: 3.5, at: 3.12 }, { f: "dd-pitcher", len: 1.6, at: 6.47 }, { f: "dd-street", len: 4.5, at: 7.92 }, { f: "rb-cash", len: 4.0, at: 11.12 }]} /><Center x={960} y={150}><In at={0.1} out={3.12} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={42} color={C6.accent}>DUFFY'S: FEE ENDED</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.12} out={11.12} from="fade"><Plate6 at={3.12}><Label6 at={3.12-0.5} size={42} color={C6.accent}>WHY? FOX DOESN'T SAY</Label6></Plate6></In></Center><Center x={960} y={150}><In at={11.12} from="fade"><Plate6 at={11.12}><Label6 at={11.12-0.5} size={42} color={C6.accent}>SO WE WON'T GUESS</Label6></Plate6></In></Center>
</>) },
  { from: 353.1, to: 356.94, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={3.84} src="ILLUSTRATIVE FOOTAGE · NBC BAY AREA" clips={[{ f: "jb-pos", len: 3.7 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={46} color={C6.accent}>THE RULE DUFFY'S WAS UNDER</Label6></Plate6></In></Center>
</>) },
  { from: 356.94, to: 362.56, back: null, el: (<>
<Evidence src="evidence/t21/fl-law.png" size={[2880, 1800]} dur={5.62} frame="screen" marks={[{ x: 174, y: 784, w: 798, h: 212, at: 0.05 }]} focus={{ x: 130, y: 540, w: 1100, h: 620 }} zoom={0.9} source="FLORIDA LAW · VIA FOX ROTHSCHILD · 2026" url="foxrothschild.com" />
</>) },
  { from: 362.56, to: 368.24, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={5.68} src="ILLUSTRATIVE FOOTAGE · NBC 5 CHICAGO · NBC BAY AREA" clips={[{ f: "hs-clear", len: 4.0 }, { f: "jb-drink", len: 3.0, at: 3.85 }]} /><Center x={960} y={150}><In at={0.1} out={3.98} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={46} color={C6.accent}>AMOUNT + WHAT IT'S FOR</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.98} from="fade"><Plate6 at={3.98}><Label6 at={3.98-0.5} size={54} color={C6.accent}>BEFORE YOU ORDER</Label6></Plate6></In></Center>
</>) },
  { from: 368.24, to: 371.74, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={3.5} src="ILLUSTRATIVE FOOTAGE · TODAY · CBS MORNINGS" clips={[{ f: "cb-menus", len: 1.5 }, { f: "tf-phone", len: 4.0, at: 1.35 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={50} color={C6.accent}>MENU · WEBSITE · APP</Label6></Plate6></In></Center>
</>) },
  { from: 371.74, to: 377.2, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={5.46} src="ILLUSTRATIVE FOOTAGE · NBC 5 CHICAGO · TODAY" clips={[{ f: "hs-receipt", len: 4.5 }, { f: "cb-sign", len: 2.3, at: 3.31 }]} /><Center x={960} y={150}><In at={0.2} out={2.6} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>RECEIPT: THE FEE ON ITS OWN LINE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.6} from="fade"><Plate6 at={2.6}><Label6 at={2.6-0.5} size={46} color={C6.accent}>THE TIP ON ANOTHER</Label6></Plate6></In></Center>
</>) },
  { from: 377.2, to: 382.0, back: (<><Stock6 n={13} dur={4.8} dim={0.55} graphics={true} /></>), el: (<>
<Center y={420}><Words text="Florida didn't ban the fees." at={0.05} size={92} maxW={1500} hl={[]} /></Center><Center y={640}><In at={2.2} from="fade"><Words text="It moved them to the front of the meal." at={2.2} size={74} maxW={1500} hl={["front"]} /></In></Center>
</>) },
  { from: 382.0, to: 391.74, back: null, el: (<>
<Evidence src="evidence/t21/co-bill.png" size={[2880, 1800]} dur={9.74} frame="screen" marks={[{ x: 562, y: 647, w: 194, h: 40, at: 3.52 }, { x: 1328, y: 647, w: 148, h: 40, at: 8.34 }]} focus={{ x: 562, y: 647, w: 914, h: 40 }} zoom={1.3} source="COLORADO HB25-1090" url="leg.colorado.gov" /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>COLORADO · JANUARY 2026</Label6></Plate6></In></Center>
</>) },
  { from: 391.74, to: 397.5, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={5.76} src="ILLUSTRATIVE FOOTAGE · TODAY · 7NEWS DC" clips={[{ f: "cb-patio2", len: 2.2 }, { f: "ww-patio", len: 4.5, at: 2.05 }]} /><Center x={960} y={150}><In at={0.1} out={2.72} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={42} color={C6.accent}>WA · FL · CO: NOT BANNED</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.72} from="fade"><Plate6 at={2.72}><Label6 at={2.72-0.5} size={52} color={C6.accent}>JUST HARDER TO HIDE</Label6></Plate6></In></Center>
</>) },
  { from: 397.5, to: 402.94, tag: [7, "Who Pays", true], hard: true, back: (<><Stock6 n={24} dur={5.44} dim={0.66} graphics={true} /></>), el: (<>
<Center y={400}><Words text="Vicki Parmelee" at={0.1} size={104} maxW={1500} hl={[]} /></Center><Center y={540}><In at={0.9} from="fade"><Words text="Jumby Bay Island Grill · Jupiter, Fla." at={0.9} size={58} maxW={1500} hl={[]} /></In></Center><Source6 at={0.3}>SOURCE: FOX NEWS · 2026 · STOCK IMAGE</Source6>
</>) },
  { from: 402.94, to: 410.5, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={7.56} src="ILLUSTRATIVE FOOTAGE · NBC 5 CHICAGO · GULF COAST NEWS" clips={[{ f: "hs-taco", len: 1.9 }, { f: "hs-burger", len: 4.5, at: 1.75 }, { f: "dd-pitcher", len: 1.6, at: 3.72 }, { f: "dd-espresso", len: 3.5, at: 5.17 }]} /><Center x={960} y={150}><In at={1.22} out={3.72} from="fade"><Plate6 at={1.22}><Label6 at={1.22-0.5} size={50} color={C6.accent}>RAISE MENU PRICES</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.72} from="fade"><Plate6 at={3.72}><Label6 at={3.72-0.5} size={46} color={C6.accent}>RATHER THAN A FEE AT THE END</Label6></Plate6></In></Center>
</>) },
  { from: 410.5, to: 418.66, back: (<><Stock6 n={16} dur={8.16} dim={0.7} graphics={true} /></>), el: (<>
<Center y={520}><QuoteCard at={0.05} text="People see that as a gotcha, and that last impression is what they remember and share online." who="VICKI PARMELEE · JUMBY BAY ISLAND GRILL" src="FOX NEWS · 2026" size={62} w={1500} /></Center>
</>) },
  { from: 418.66, to: 425.38, back: (<><Stock6 n={19} dur={6.72} dim={0.62} graphics={true} /></>), el: (<>
<Center y={430}><Words text="“Nickel and dimed”" at={4.28} size={104} maxW={1500} hl={[]} /></Center><Center y={600}><In at={5.8} from="fade"><Words text="→ they tip less" at={5.8} size={80} maxW={1500} hl={["less"]} /></In></Center><Source6 at={0.3}>SOURCE: FOX NEWS · 2026 · STOCK IMAGE</Source6>
</>) },
  { from: 425.38, to: 433.48, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={8.1} src="ILLUSTRATIVE FOOTAGE · WUSA9 · 7NEWS DC" clips={[{ f: "ds-men", len: 4.0 }, { f: "ww-kitchen", len: 3.6, at: 2.8 }, { f: "ww-couple", len: 4.0, at: 6.25 }]} /><Center x={960} y={150}><In at={0.1} out={2.8} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={42} color={C6.accent}>WHO DOES THAT HURT?</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.8} from="fade"><Plate6 at={2.8}><Label6 at={2.8-0.5} size={40} color={C6.accent}>THAT FEE ALREADY PAYS SERVER + COOK</Label6></Plate6></In></Center>
</>) },
  { from: 433.48, to: 440.18, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={6.7} src="ILLUSTRATIVE FOOTAGE · CBS12 WPEC" clips={[{ f: "at-dining2", len: 3.0 }, { f: "at-cash", len: 4.0, at: 2.85 }]} /><Center x={960} y={150}><In at={0.1} out={3.02} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={44} color={C6.accent}>KEEPS THE FEE + SMALLER TIP</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.02} from="fade"><Plate6 at={3.02}><Label6 at={3.02-0.5} size={46} color={C6.accent}>→ OUT OF THE SERVER'S POCKET</Label6></Plate6></In></Center>
</>) },
  { from: 440.18, to: 444.7, back: (<><Stock6 n={25} dur={4.52} dim={0.55} graphics={true} /></>), el: (<>
<Center y={420}><Words text="Same surprise." at={0.05} size={100} maxW={1500} hl={[]} /></Center><Center y={640}><In at={1.3} from="fade"><Words text="A different person pays for it." at={1.3} size={80} maxW={1500} hl={["different"]} /></In></Center>
</>) },
  { from: 444.7, to: 453.86, tag: [8, "What I'd Look For", true], hard: true, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={9.16} src="ILLUSTRATIVE FOOTAGE · FOX 13 TAMPA BAY · WASHINGTON EXAMINER" clips={[{ f: "tb-wine", len: 2.9 }, { f: "tb-white", len: 4.5, at: 2.75 }, { f: "rb-table", len: 4.0, at: 5.96 }]} /><Center x={1360} y={540}><CheckMath at={0.05} head="EXAMPLE · BEFORE TAX" rows={[{ label: "DINNER FOR TWO", value: "$100.00", at: 0.2 }, { label: "SERVICE CHARGE 20%", value: "+$20.00", at: 0.4 }, { label: "NOW", value: "$120.00", at: 3.44 }, { label: "TIP", value: "", at: 5.96, blank: true }]} /></Center><Center x={560} y={150}><In at={8.42} from="fade"><Plate6 at={8.42}><Label6 at={8.42-0.5} size={50} color={C6.accent}>WHAT DO YOU DO?</Label6></Plate6></In></Center>
</>) },
  { from: 453.86, to: 458.92, back: (<><Stock6 n={3} dur={5.06} dim={0.35} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={50} color={C6.accent}>3 THINGS · ABOUT 10 SECONDS</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 458.92, to: 462.42, back: (<><Stock6 n={1} dur={3.5} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={56} color={C6.accent}>1 · THE FOOTNOTE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 462.42, to: 465.38, back: (<><Stock6 n={3} dur={2.96} dim={0.3} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={44} color={C6.accent}>BOTH SEATTLE MENUS: IN THE FOOTNOTE</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 465.38, to: 470.16, back: null, el: (<>
<Evidence src="evidence/t21/fl-law.png" size={[2880, 1800]} dur={4.78} frame="screen" marks={[{ x: 174, y: 784, w: 798, h: 212, at: 2.38 }]} focus={{ x: 130, y: 540, w: 1100, h: 620 }} zoom={0.9} source="FLORIDA LAW · VIA FOX ROTHSCHILD · 2026" url="foxrothschild.com" />
</>) },
  { from: 470.16, to: 480.16, back: (<><Stock6 n={22} dur={10.0} dim={0.6} graphics={true} />
<Stock6 n={16} from={6.02} dur={10.0} dim={0.6} graphics={true} /></>), el: (<>
<Center y={470}><Words text="Service charge · Operations fee · Admin fee · Living wage surcharge" at={0.05} size={66} maxW={1500} hl={[]} /></Center><Center y={760}><In at={7.5} from="fade"><Words text="Read the sentence next to it." at={7.5} size={64} maxW={1500} hl={["Read"]} /></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 480.16, to: 495.14, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={14.98} src="ILLUSTRATIVE FOOTAGE · WASHINGTON EXAMINER · CBS MORNINGS" clips={[{ f: "rb-jar", len: 4.0 }, { f: "rb-waiter", len: 4.0, at: 3.85 }, { f: "tf-pos3", len: 2.2, at: 7.7 }, { f: "tf-phone", len: 4.0, at: 9.75 }, { f: "cb-red", len: 1.6, at: 13.53 }]} /><Center x={960} y={150}><In at={0.1} out={8.48} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={56} color={C6.accent}>2 · WHO KEEPS IT?</Label6></Plate6></In></Center><Center x={960} y={150}><In at={8.48} out={12.8} from="fade"><Plate6 at={8.48}><Label6 at={8.48-0.5} size={42} color={C6.accent}>ELSEWHERE: A FOOTNOTE · OR ASK</Label6></Plate6></In></Center><Center x={960} y={150}><In at={12.8} from="fade"><Plate6 at={12.8}><Label6 at={12.8-0.5} size={56} color={C6.accent}>ASKING IS ALLOWED</Label6></Plate6></In></Center>
</>) },
  { from: 495.14, to: 498.7, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={3.56} src="ILLUSTRATIVE FOOTAGE · CBS MORNINGS · TODAY" clips={[{ f: "tf-reader", len: 3.4 }, { f: "cb-hand", len: 1.5, at: 2.2 }]} /><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={46} color={C6.accent}>3 · THE SENTENCE ABOUT TIPPING</Label6></Plate6></In></Center>
</>) },
  { from: 498.7, to: 503.48, back: null, el: (<>
<Drift><Center y={590}><TwoMenus at={0.05} stack pw={1700} ph={240} a={{ src: "evidence/t21/daniels-foot.png", size: [2760, 195], crop: { x: 1666, y: 41, w: 1060, h: 150 }, mark: { x: 2064, y: 95, w: 264, h: 42, at: 3.06 }, name: "DANIEL'S BROILER · SEATTLE", tag: "TIP: “PURELY OPTIONAL”", tagAt: 0.3, tagColor: C6.accent }} b={{ ...{ src: "evidence/t21/firn-foot.png", size: [2620, 130], crop: { x: 0, y: 0, w: 1060, h: 150 }, mark: { x: 264, y: 72, w: 208, h: 38, at: 3.06 }, name: "FIRN · SEATTLE", tag: "TIP: “NOT EXPECTED”", tagAt: 0.6, tagColor: C6.accent }, at: 0.4 }} /></Center></Drift>
</>) },
  { from: 503.48, to: 509.24, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={5.76} src="ILLUSTRATIVE FOOTAGE · 10 TAMPA BAY · TODAY" clips={[{ f: "pe-server", len: 2.3 }, { f: "pe-dining", len: 2.6, at: 2.15 }, { f: "cb-waiter", len: 1.2, at: 3.44 }, { f: "cb-crowd", len: 1.9, at: 4.49 }]} /><Center x={960} y={150}><In at={0.1} out={3.44} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={46} color={C6.accent}>FEE → STAFF + GOOD SERVICE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.44} from="fade"><Plate6 at={3.44}><Label6 at={3.44-0.5} size={48} color={C6.accent}>A BLANK TIP LINE IS FINE</Label6></Plate6></In></Center>
</>) },
  { from: 509.24, to: 517.14, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={7.9} src="ILLUSTRATIVE FOOTAGE · CBS12 WPEC · WASHINGTON EXAMINER" clips={[{ f: "at-cash", len: 4.0 }, { f: "rb-cash", len: 4.0, at: 4.05 }]} /><Center x={960} y={150}><In at={0.1} out={4.14} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={42} color={C6.accent}>COMPANY KEEPS THE FEE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.14} from="fade"><Plate6 at={4.14}><Label6 at={4.14-0.5} size={46} color={C6.accent}>A FEW DOLLARS REACH A PERSON</Label6></Plate6></In></Center>
</>) },
  { from: 517.14, to: 524.78, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={7.64} src="ILLUSTRATIVE FOOTAGE · FOX 13 TAMPA BAY" clips={[{ f: "tb-tip1050", len: 2.0 }, { f: "tb-order", len: 2.3, at: 1.85 }, { f: "tb-glasses", len: 2.3, at: 4.0 }, { f: "tb-dining", len: 2.3, at: 6.15 }]} /><Center x={1360} y={540}><CheckMath at={0.05} head="THE BILL" rows={[{ label: "SERVICE CHARGE 20%", value: "THEIR CALL", at: 0.2 }, { label: "TIP", value: "", at: 4.64, blank: true, fill: { value: "YOURS", at: 6.04 } }]} /></Center>
</>) },
  { from: 524.78, to: 534.42, back: (<><Stock6 n={22} dur={9.64} dim={0.35} graphics={true} />
<Stock6 n={1} from={4.4} dur={9.64} dim={0.35} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={4.4} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>NOT LEGAL ADVICE · RULES DIFFER BY STATE</Label6></Plate6></In></Center><Center y={440}><Words text="The menu is a document." at={4.4} size={92} maxW={1500} hl={[]} /></Center><Center y={640}><In at={6.96} from="fade"><Words text="Read it before you order." at={6.96} size={74} maxW={1500} hl={["before"]} /></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 534.42, to: 548.04, back: (<><Stock6 n={26} dur={13.62} dim={0.35} graphics={true} />
<Stock6 n={23} from={3.62} dur={13.62} dim={0.35} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={3.18} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={38} color={C6.accent}>WHAT'S GOING ON WITH YOUR RESTAURANT BILL</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.62} from="fade"><Plate6 at={3.62}><Label6 at={3.62-0.5} size={38} color={C6.accent}>ON A TV? SELECT “SUBSCRIBE” WITH YOUR REMOTE</Label6></Plate6></In></Center>
</>) },
];

// звуковые эффекты — только на смысловые события (секунды ролика)
const SFX: [number, string, number][] = [[26.16, "ep06-pop", 0.25], [44.78, "ep06-stamp", 0.3], [89.73, "ep06-whoosh", 0.2], [108.61, "ep06-stamp", 0.3], [114.79, "thud", 0.3], [153.53, "ep06-whoosh", 0.2], [170.44, "ep06-stamp", 0.3], [194.64, "ep06-pop", 0.25], [198.45, "ep06-whoosh", 0.2], [251.17, "ep06-whoosh", 0.2], [290.16, "ep06-pop", 0.25], [305.99, "ep06-whoosh", 0.2], [332.34, "ep06-pop", 0.25], [357.04, "ep06-stamp", 0.3], [377.25, "thud", 0.3], [397.55, "ep06-whoosh", 0.2], [440.23, "impact", 0.3], [444.75, "ep06-whoosh", 0.2]];

export const T21Fee: React.FC = () => {
  const { fps } = useVideoConfig();
  setClips(CLIP_FN); // свой набор стоков при каждом рендере: в общем Root последним грузится чужой ролик
  return (
    <AbsoluteFill translate="no" className="notranslate" style={{ backgroundColor: C6.bgDeep }}>
      <Bg6 />
      <Sequence from={0}><Audio src={staticFile("audio/t21-voiceover.mp3")} startFrom={0} volume={0.9} /></Sequence>
      <Sequence from={0} durationInFrames={2708}><Audio src={staticFile("audio/t04/music-c0-open.mp3")} volume={(f) => 1 * 0.07 * interpolate(f, [0, 30, 2678, 2708], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={2672} durationInFrames={3298}><Audio src={staticFile("audio/t08/shady-guise.mp3")} volume={(f) => 1 * 0.07 * interpolate(f, [0, 30, 3268, 3298], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={5934} durationInFrames={1618}><Audio src={staticFile("audio/t05/music-c2-history.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 1588, 1618], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={7516} durationInFrames={1681}><Audio src={staticFile("audio/t08/fact-or-friction.mp3")} volume={(f) => 1 * 0.07 * interpolate(f, [0, 30, 1651, 1681], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={9160} durationInFrames={4199}><Audio src={staticFile("audio/t08/night-falls.mp3")} volume={(f) => 1 * 0.07 * interpolate(f, [0, 30, 4169, 4199], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={13323} durationInFrames={3118}><Audio src={staticFile("audio/t12/music-c6-back.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 3088, 3118], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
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
