import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig, interpolate } from "remotion";
import { Bg6, Bug6, C6, Center, ChapterTag, In, Label6, Scene6, setClips, Source6, Plate6, Words } from "../brand/hm6";
import { CheckMath, QuoteCard } from "../brand/t21";
import { TwoNums } from "../brand/t19";
import { LiveSeq } from "../brand/t18";
import { LiveClip } from "../brand/t14";
import { Drift } from "../brand/t03";
import { Evidence } from "../brand/evidence";

// ===================================================================
// T24Tips — сгенерировано cloud/gen/build.py из плана cloud/gen/t24.py и пословной расшифровки.
// Не править руками: правки — в плане сцен, потом заново build.py.
// ===================================================================
export const T24TIPS_DURATION_SEC = 650.41;
const CLIPS: Record<number, string> = {};
const LENS: Record<number, number> = {};
const CLIP_FN = (n: number) => ({ src: staticFile(`broll/t24ev/${CLIPS[n]}.mp4`), len: LENS[n] ?? 10 });
setClips(CLIP_FN);

type Beat = { from: number; to: number; tag?: [number, string, boolean]; hard?: boolean; cut?: boolean; back: React.ReactNode; el: React.ReactNode };
const BEATS: Beat[] = [
  { from: 0.0, to: 10.8, tag: [1, "Keep Your Receipts", true], hard: true, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={10.8} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-sign", len: 4.6 }, { f: "w-receipt", len: 2.1, at: 8.3 }]} /><Center x={960} y={150}><In at={0.2} out={3.72} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={44} color={C6.accent}>GREENSBORO, N.C. · A PUB DOOR</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.72} out={8.3} from="fade"><Plate6 at={3.72}><Label6 at={3.72-0.5} size={50} color={C6.accent}>TIP BADLY TWICE → VISIT 3: +20%</Label6></Plate6></In></Center><Center x={960} y={150}><In at={8.3} from="fade"><Plate6 at={8.3}><Label6 at={8.3-0.5} size={50} color={C6.accent}>“YOUR RECEIPTS WILL BE SAVED”</Label6></Plate6></In></Center>
</>) },
  { from: 10.8, to: 23.66, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={12.86} src="ILLUSTRATIVE · ATLANTA RESTAURANTS · FOX 5 ATLANTA" clips={[{ f: "f-dining", len: 3.8 }, { f: "f-counter", len: 3.2, at: 7.28 }, { f: "f-food", len: 2.2, at: 9.92 }]} /><Center x={960} y={950}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>ATLANTA · A DIVE BAR · +18% AT THE COUNTER</Label6></Plate6></In></Center>
</>) },
  { from: 23.66, to: 28.56, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={4.9} src="ILLUSTRATIVE · ATLANTA RESTAURANTS · FOX 5 ATLANTA" clips={[{ f: "f-tray", len: 2.8 }, { f: "f-pos", len: 2.6 }]} /><Center x={960} y={150}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3-0.5} size={50} color={C6.accent}>“WHAT IS THIS FEE FOR?”</Label6></Plate6></In></Center>
</>) },
  { from: 28.56, to: 33.48, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={4.92} src="ILLUSTRATIVE · ATLANTA RESTAURANTS · FOX 5 ATLANTA" clips={[{ f: "f-room", len: 2.0 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={520}><QuoteCard at={3.14} text="You're free to go elsewhere." who="THE OWNER'S REPLY · THE LOCAL, ATLANTA" src="GOOGLE REVIEW · VIA FOX NEWS" size={96} w={1500} /></Center>
</>) },
  { from: 33.48, to: 39.78, back: null, el: (<>
<Drift><Center y={400}><Words text="Two places. Two rules. One message." at={0.05} size={78} maxW={1500} hl={[]} /></Center><Center y={580}><In at={3.3} from="fade"><Words text="If you won't tip, we'll tip for you." at={3.3} size={86} maxW={1500} hl={["for", "you."]} /></In></Center></Drift>
</>) },
  { from: 39.78, to: 45.58, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={5.8} src="FOOTAGE · WFMY NEWS 2 · FOX 5 ATLANTA" clips={[{ f: "w-cust", len: 3.9 }, { f: "f-tables", len: 2.6, at: 3.3 }]} /><Center x={960} y={150}><In at={0.2} out={3.3} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={46} color={C6.accent}>WHY PLAY HARDBALL NOW?</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.3} from="fade"><Plate6 at={3.3}><Label6 at={3.3-0.5} size={52} color={C6.accent}>CUSTOMERS MOVED FIRST</Label6></Plate6></In></Center>
</>) },
  { from: 45.58, to: 53.68, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="bad" a={{ label: "PICKUP ORDERS WITH A TIP · 2022", value: "78%" }} b={{ label: "2026", value: "62%", at: 5.86 }} note="NO BOYCOTT · JUST FEWER TIPS" noteAt={5.86} /></Center><Source6 at={0.3}>POPMENU ORDER DATA · VIA RESTAURANT DIVE · APR 2026</Source6></Drift>
</>) },
  { from: 53.68, to: 63.0, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={9.32} src="FOOTAGE · WFMY NEWS 2 · FOX 5 ATLANTA" clips={[{ f: "w-pos", len: 3.7 }, { f: "f-pos", len: 2.6, at: 5.6 }]} /><Center x={960} y={150}><In at={0.2} out={5.6} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={46} color={C6.accent}>NO BOYCOTT · NO MARCH</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.6} from="fade"><Plate6 at={5.6}><Label6 at={5.6-0.5} size={50} color={C6.accent}>A SMALLER BUTTON. OR NONE.</Label6></Plate6></In></Center>
</>) },
  { from: 63.0, to: 78.52, back: null, el: (<>
<Drift><Center y={360}><Words text="Some punish you." at={0.05} size={90} maxW={1500} hl={[]} /></Center><Center y={500}><In at={3.62} from="fade"><Words text="Some do the exact opposite." at={3.62} size={80} maxW={1500} hl={[]} /></In></Center><Center y={660}><In at={12.76} from="fade"><Words text="One answer backfires — with the IRS." at={12.76} size={72} maxW={1500} hl={["IRS."]} /></In></Center></Drift>
</>) },
  { from: 78.52, to: 85.14, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={6.62} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-salad", len: 2.4 }, { f: "w-bar", len: 5.9, at: 3.64 }]} /><Center x={960} y={150}><In at={3.64} from="fade"><Plate6 at={3.64}><Label6 at={3.64-0.5} size={44} color={C6.accent}>OVER 60? YOU'RE THE MOST LOYAL TIPPER</Label6></Plate6></In></Center>
</>) },
  { from: 85.14, to: 93.96, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="neutral" a={{ label: "BABY BOOMERS · ALWAYS TIP AT SIT-DOWN", value: "84%" }} b={{ label: "GEN Z", value: "43%", at: 6.28 }} /></Center><Source6 at={0.3}>BANKRATE TIPPING SURVEY · 2025</Source6></Drift>
</>) },
  { from: 93.96, to: 103.4, back: null, el: (<>
<Drift><Center y={380}><Words text="45%" at={0.1} size={180} maxW={1500} hl={[]} /></Center><Center y={600}><In at={0.4} from="fade"><Words text="of boomers & Gen X: tipping is “out of control”" at={0.4} size={64} maxW={1500} hl={["control”"]} /></In></Center><Source6 at={0.3}>BANKRATE · 2025</Source6></Drift>
</>) },
  { from: 103.4, to: 107.44, back: null, el: (<>
<Drift><Center y={420}><Words text="The people who tip the most" at={0.05} size={84} maxW={1500} hl={[]} /></Center><Center y={560}><In at={1.46} from="fade"><Words text="are the ones who are tired of it." at={1.46} size={84} maxW={1500} hl={["tired"]} /></In></Center></Drift>
</>) },
  { from: 107.44, to: 113.54, tag: [2, "The List", true], hard: true, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={6.1} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-table", len: 3.2 }, { f: "w-glasses", len: 2.8, at: 4.42 }]} /><Center x={960} y={950}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>FREEMAN'S GRUB & PUB · SPRING GARDEN ST.</Label6></Plate6></In></Center>
</>) },
  { from: 113.54, to: 121.76, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={8.22} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-bar", len: 5.9 }]} /><Center x={960} y={150}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3-0.5} size={48} color={C6.accent}>YELP TOP 100 IN THE U.S. · #75</Label6></Plate6></In></Center>
</>) },
  { from: 121.76, to: 130.7, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={8.94} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-sign2", len: 2.9 }, { f: "w-menu", len: 3.4, at: 6.12 }]} /><Center x={960} y={150}><In at={0.2} out={6.12} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={46} color={C6.accent}>REDDIT · r/EndTipping · NOV 15</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.12} from="fade"><Plate6 at={6.12}><Label6 at={6.12-0.5} size={42} color={C6.accent}>“A FAMILY MEMBER BROUGHT ME HERE”</Label6></Plate6></In></Center>
</>) },
  { from: 130.7, to: 141.7, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={11.0} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-sign", len: 4.6 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={520}><QuoteCard at={0.05} text="If our employees have two separate instances of you not tipping well without any explanation, we will add a 20% autograt fee to your bill." who="THE SIGN · FREEMAN'S GRUB & PUB" src="VIA REDDIT · NOV 2026" size={54} w={1500} /></Center>
</>) },
  { from: 141.7, to: 148.44, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={6.74} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-receipt", len: 2.1 }, { f: "w-sign2", len: 2.9, at: 3.1 }]} /><Center x={960} y={150}><In at={0.2} out={3.1} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={44} color={C6.accent}>RECEIPTS SAVED · YOU MAY QUESTION IT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.1} from="fade"><Plate6 at={3.1}><Label6 at={3.1-0.5} size={44} color={C6.accent}>BAD SERVICE? LEAVE NAME & NUMBER</Label6></Plate6></In></Center>
</>) },
  { from: 148.44, to: 155.58, back: null, el: (<>
<Drift><Center y={440}><Words text="“What's considered tipping well?”" at={0.1} size={90} maxW={1500} hl={["well?”"]} /></Center><Center y={620}><In at={5.98} from="fade"><Words text="Hold on to it." at={5.98} size={66} maxW={1500} hl={[]} /></In></Center></Drift>
</>) },
  { from: 155.58, to: 167.22, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={11.64} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-menu", len: 3.4 }, { f: "w-cup", len: 2.4, at: 5.46 }]} /><Center x={960} y={150}><In at={0.3} out={5.46} from="fade"><Plate6 at={0.3}><Label6 at={0.3-0.5} size={52} color={C6.accent}>★☆☆☆☆ · GOOGLE · YELP</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.46} from="fade"><Plate6 at={5.46}><Label6 at={5.46-0.5} size={42} color={C6.accent}>MANY FROM PEOPLE WHO NEVER WENT IN</Label6></Plate6></In></Center>
</>) },
  { from: 167.22, to: 173.97, back: null, el: (<>
<LiveClip file="broll/t24live/w-emily-rev.mp4" from={0} dur={6.75} vol={1.0} whoAt={0.3} who="EMILY PURCELL" role="CO-OWNER · FREEMAN'S" src="WFMY NEWS 2" />
</>) },
  { from: 173.97, to: 182.01, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={8.04} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-owners", len: 5.0 }]} /><Center x={960} y={950}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={44} color={C6.accent}>KEVIN & EMILY PURCELL · OWNERS</Label6></Plate6></In></Center>
</>) },
  { from: 182.01, to: 189.85, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={7.84} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-emily", len: 6.0 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={520}><QuoteCard at={0.05} text="It is 2026, and you should know by now the rules of engagement and expectations to tip at a bar or restaurant." who="KEVIN PURCELL · CO-OWNER" src="HIS VIDEO · NOV 2026" size={60} w={1500} /></Center>
</>) },
  { from: 189.85, to: 199.09, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={9.24} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-owners", len: 5.0 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={520}><QuoteCard at={5.48} text="We don't really want them at Freeman's, and neither does our staff." who="EMILY PURCELL · CO-OWNER" src="TO THE NEW YORK POST · NOV 2026" size={70} w={1500} /></Center>
</>) },
  { from: 199.09, to: 206.03, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="neutral" a={{ label: "THE RULE · POSTED", value: "5 MONTHS AGO" }} b={{ label: "ON THE LIST", value: "≈10 REGULARS", at: 4.38 }} /></Center><Source6 at={0.3}>OWNERS · VIA NEW YORK POST</Source6></Drift>
</>) },
  { from: 206.03, to: 216.68, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={10.65} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-kitchen", len: 2.8 }, { f: "w-bar", len: 5.9, at: 5.78 }]} /><Center x={960} y={150}><In at={3.26} from="fade"><Plate6 at={3.26}><Label6 at={3.26-0.5} size={46} color={C6.accent}>THE IDEA CAME FROM AN EMPLOYEE</Label6></Plate6></In></Center>
</>) },
  { from: 216.68, to: 220.38, back: null, el: (<>
<LiveClip file="broll/t24live/w-emily-sugg.mp4" from={0} dur={3.7} vol={1.0} whoAt={0.3} who="EMILY PURCELL" role="CO-OWNER" src="WFMY NEWS 2" />
</>) },
  { from: 220.38, to: 225.41, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={5.03} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-salad", len: 2.4 }, { f: "w-glasses", len: 2.8, at: 3.51 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={44} color={C6.accent}>STAFF: TIPS ARE HIGHER SINCE THE SIGN</Label6></Plate6></In></Center><Source6 at={0.3}>WFMY NEWS 2 · NOV 17, 2026</Source6>
</>) },
  { from: 225.41, to: 228.16, back: null, el: (<>
<Drift><Center y={480}><Words text="From behind the bar, it worked." at={0.05} size={90} maxW={1500} hl={["worked."]} /></Center></Drift>
</>) },
  { from: 228.16, to: 237.86, back: null, el: (<>
<LiveClip file="broll/t24live/w-mia.mp4" from={0} dur={9.7} vol={1.0} whoAt={0.3} who="MIA ALSUP" role="REGULAR · FREEMAN'S" src="WFMY NEWS 2" />
</>) },
  { from: 237.86, to: 255.97, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={18.11} src="ILLUSTRATIVE · ATLANTA RESTAURANTS · FOX 5 ATLANTA" clips={[{ f: "f-signbar", len: 5.0 }, { f: "f-dining", len: 3.8, at: 7.67 }, { f: "f-waitress", len: 2.2, at: 9.79 }, { f: "f-room", len: 2.0, at: 13.93 }]} /><Center x={960} y={950}><In at={0.3} out={13.93} from="fade"><Plate6 at={0.3}><Label6 at={0.3-0.5} size={36} color={C6.accent}>THE LOCAL: CHARGE SHOWN CLEARLY · TABLE SERVICE OFFERED</Label6></Plate6></In></Center><Center x={960} y={950}><In at={13.93} from="fade"><Plate6 at={13.93}><Label6 at={13.93-0.5} size={44} color={C6.accent}>16 STAFF · “NOT CHANGING A THING”</Label6></Plate6></In></Center>
</>) },
  { from: 255.97, to: 261.69, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={5.72} src="ILLUSTRATIVE · ATLANTA RESTAURANTS · FOX 5 ATLANTA" clips={[{ f: "f-tables", len: 2.6 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={520}><QuoteCard at={0.05} text="I like y'all, and I'll be coming back, but y'all don't provide service anymore." who="A REGULAR · ON THE LOCAL'S INSTAGRAM" src="VIA FOX NEWS · DEC 2026" size={66} w={1500} /></Center>
</>) },
  { from: 261.69, to: 266.59, tag: [3, "Tipping Well", true], hard: true, back: null, el: (<>
<Drift><Center y={480}><Words text="What does “tipping well” mean?" at={0.05} size={92} maxW={1500} hl={["well”"]} /></Center></Drift>
</>) },
  { from: 266.59, to: 275.63, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={9.04} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-sign2", len: 2.9 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={520}><QuoteCard at={0.05} text="On average, the tip percentage in the US is 20% or above any time you are provided service." who="THE SIGN · FREEMAN'S" src="VIA REDDIT" size={62} w={1500} /></Center>
</>) },
  { from: 275.63, to: 278.25, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={2.62} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-cup", len: 2.4 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={50} color={C6.accent}>LET'S CHECK THE SIGN</Label6></Plate6></In></Center>
</>) },
  { from: 278.25, to: 285.39, back: null, el: (<>
<Drift><Center y={480}><Words text="Toast: what people actually tip." at={0.05} size={86} maxW={1500} hl={["actually"]} /></Center></Drift>
</>) },
  { from: 285.39, to: 295.45, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="neutral" a={{ label: "AVERAGE TIP · FULL-SERVICE", value: "19.1%" }} b={{ label: "COUNTER-SERVICE", value: "15.8%", at: 6.8 }} /></Center><Source6 at={0.3}>TOAST · Q2 2026</Source6></Drift>
</>) },
  { from: 295.45, to: 302.81, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="bad" a={{ label: "THE SIGN: AVERAGE TIP", value: "20%+" }} b={{ label: "REAL AVERAGE · FULL-SERVICE", value: "19.1%", at: 0.3 }} note="BY THE SIGN'S YARDSTICK, THE AVERAGE DINER FALLS SHORT" noteAt={6.32} /></Center><Source6 at={0.3}>TOAST · Q2 2026</Source6></Drift>
</>) },
  { from: 302.81, to: 307.29, back: null, el: (<>
<Drift><Center x={960} y={540}><CheckMath at={0.05} head="EXAMPLE · BEFORE TAX" rows={[{ label: "DINNER", value: "$50.00", at: 0.1 }, { label: "20% · THE SIGN'S BAR", value: "$10.00", at: 0.4 }, { label: "19.1% · THE AVERAGE", value: "$9.55", at: 0.7 }]} total={{ value: "GAP: $0.45", at: 3.02 }} /></Center></Drift>
</>) },
  { from: 307.29, to: 318.85, back: null, el: (<>
<Drift><Center y={400}><Words text="“Well” isn't a number." at={0.05} size={96} maxW={1500} hl={[]} /></Center><Center y={560}><In at={5.46} from="fade"><Words text="It's a feeling behind the bar." at={5.46} size={80} maxW={1500} hl={["feeling"]} /></In></Center></Drift>
</>) },
  { from: 318.85, to: 330.69, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={11.84} src="FOOTAGE · WFMY NEWS 2 · FOX 5 ATLANTA" clips={[{ f: "w-cust", len: 3.9 }, { f: "f-tray", len: 2.8, at: 5.26 }]} /><Center x={960} y={150}><In at={0.3} out={5.26} from="fade"><Plate6 at={0.3}><Label6 at={0.3-0.5} size={44} color={C6.accent}>WHO DECIDES WHAT “WELL” MEANS?</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.26} from="fade"><Plate6 at={5.26}><Label6 at={5.26-0.5} size={38} color={C6.accent}>SUBSCRIBE · NEXT: THE RULE TURNS ON THE SERVER</Label6></Plate6></In></Center>
</>) },
  { from: 330.69, to: 343.79, tag: [4, "Nine Dollars", true], hard: true, back: null, el: (<>
<Drift><Center x={960} y={540}><CheckMath at={0.05} head="EXAMPLE · ONE OF THE TEN · BEFORE TAX" rows={[{ label: "BURGER + 2 BEERS", value: "$45.00", at: 6.58 }, { label: "VISIT 3 · AUTO 20%", value: "+$9.00", at: 11.98, color: C6.loss }]} /></Center></Drift>
</>) },
  { from: 343.79, to: 347.43, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={3.64} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-salad", len: 2.4 }]} /><Center x={960} y={150}><In at={1.66} from="fade"><Plate6 at={1.66}><Label6 at={1.66-0.5} size={54} color={C6.accent}>PROBLEM SOLVED?</Label6></Plate6></In></Center>
</>) },
  { from: 347.43, to: 349.79, back: null, el: (<>
<Drift><Center y={480}><Words text="What the sign didn't mention." at={0.05} size={90} maxW={1500} hl={[]} /></Center></Drift>
</>) },
  { from: 349.79, to: 365.01, back: null, el: (<>
<Evidence src="evidence/t24/irs-cap.png" size={[2880, 1800]} dur={15.22} frame="screen" marks={[{ x: 1935, y: 625, w: 102, h: 42, at: 11.64 }]} zoom={0.9} source="IRS · IR-2025-114" url="irs.gov" />
</>) },
  { from: 365.01, to: 374.53, back: null, el: (<>
<Drift><Center y={420}><Words text="IRS final rules · April 2026" at={0.05} size={84} maxW={1500} hl={[]} /></Center><Center y={580}><In at={3.72} from="fade"><Words text="What counts as a tip?" at={3.72} size={70} maxW={1500} hl={["tip?"]} /></In></Center></Drift>
</>) },
  { from: 374.53, to: 387.03, back: null, el: (<>
<Evidence src="evidence/t24/irs.png" size={[2880, 1800]} dur={12.5} frame="screen" marks={[{ x: 1058, y: 599, w: 304, h: 44, at: 6.38 }]} zoom={0.9} source="IRS FINAL RULES · APR 2026 · VIA THOMSON REUTERS" url="tax.thomsonreuters.com" /><Center x={960} y={950}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3-0.5} size={40} color={C6.accent}>MUST BE VOLUNTARY · AUTO-GRATUITY = NOT A TIP</Label6></Plate6></In></Center>
</>) },
  { from: 387.03, to: 401.45, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="bad" a={{ label: "$9 YOU CHOSE TO LEAVE", value: "TIP ✓ DEDUCTIBLE" }} b={{ label: "$9 ADDED BECAUSE OF THE LIST", value: "NOT YOUR CHOICE", at: 9.02 }} /></Center></Drift>
</>) },
  { from: 401.45, to: 410.03, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={8.58} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-table", len: 3.2 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={420}><Words text="To the IRS: not a tip." at={0.05} size={90} maxW={1500} hl={["not"]} /></Center><Center y={580}><In at={4.84} from="fade"><Words text="A service charge. Taxed like the paycheck." at={4.84} size={66} maxW={1500} hl={[]} /></In></Center>
</>) },
  { from: 410.03, to: 417.93, back: null, el: (<>
<Drift><Center y={400}><Words text="A rule written to protect the server's tips…" at={0.05} size={74} maxW={1500} hl={[]} /></Center><Center y={560}><In at={3.28} from="fade"><Words text="…can lose the server the tip break." at={3.28} size={74} maxW={1500} hl={["lose"]} /></In></Center></Drift>
</>) },
  { from: 417.93, to: 429.63, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={11.7} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-sign2", len: 2.9 }, { f: "w-cup", len: 2.4, at: 3.74 }]} /><Center x={960} y={150}><In at={0.2} out={3.74} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>THE SIGN: “YOU ARE WELCOME TO QUESTION IT”</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.74} from="fade"><Plate6 at={3.74}><Label6 at={3.74-0.5} size={38} color={C6.accent}>IF YOU CAN CHANGE IT, THE TAX PICTURE CAN DIFFER</Label6></Plate6></In></Center>
</>) },
  { from: 429.63, to: 440.33, back: null, el: (<>
<Drift><Center x={960} y={540}><CheckMath at={0.05} head="WHO ENDED UP WITH WHAT" rows={[{ label: "THE CUSTOMER", value: "LOST THE CHOICE", at: 2.2 }, { label: "THE SERVER", value: "MAY LOSE THE TAX BREAK", at: 4.28, color: C6.loss }, { label: "THE RULE", value: "KEPT THE 20%", at: 6.36 }]} /></Center></Drift>
</>) },
  { from: 440.33, to: 448.71, tag: [5, "Fifty Miles East", true], hard: true, back: null, el: (<>
<Drift><Center y={420}><Words text="Hillsborough, N.C." at={0.05} size={110} maxW={1500} hl={[]} /></Center><Center y={580}><In at={0.6} from="fade"><Words text="≈ 50 miles east of Greensboro" at={0.6} size={66} maxW={1500} hl={[]} /></In></Center></Drift>
</>) },
  { from: 448.71, to: 460.07, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={11.36} src="ILLUSTRATIVE · ATLANTA RESTAURANTS · FOX 5 ATLANTA" clips={[{ f: "f-booth", len: 2.4 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={400}><Words text="No tip obligation." at={0.05} size={96} maxW={1500} hl={[]} /></Center><Center y={560}><In at={8.62} from="fade"><Words text="Servers start at $20 an hour." at={8.62} size={80} maxW={1500} hl={["$20"]} /></In></Center><Source6 at={0.3}>FOX NEWS · NOV 29, 2026</Source6>
</>) },
  { from: 460.07, to: 470.43, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="good" a={{ label: "N.C. TIPPED CASH WAGE", value: "$2.13/HR" }} b={{ label: "PIZZA CORNICIONE SERVERS", value: "$20/HR", at: 0.4 }} note="+ TIPS MUST REACH $7.25" noteAt={7.08} /></Center><Source6 at={0.3}>N.C. DEPT. OF LABOR · FOX NEWS</Source6></Drift>
</>) },
  { from: 470.43, to: 476.41, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={5.98} src="ILLUSTRATIVE · ATLANTA RESTAURANTS · FOX 5 ATLANTA" clips={[{ f: "f-waitress", len: 2.2 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={440}><Words text="Same $20 an hour." at={0.05} size={110} maxW={1500} hl={["$20"]} /></Center><Center x={960} y={950}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3-0.5} size={42} color={C6.accent}>GENEROUS · CHEAP · BAD MOOD → SAME $20</Label6></Plate6></In></Center>
</>) },
  { from: 476.41, to: 489.21, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={12.8} src="ILLUSTRATIVE · ATLANTA RESTAURANTS · FOX 5 ATLANTA" clips={[{ f: "f-host", len: 2.6 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={520}><QuoteCard at={0.05} text="At Pizza Cornicione, we pay all our employees a living wage. Our menu includes the cost of labor. There is no fee or surcharge added to your check." who="THE MENU · PIZZA CORNICIONE" src="VIA FOX NEWS" size={54} w={1500} /></Center>
</>) },
  { from: 489.21, to: 498.39, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={9.18} src="FOOTAGE · FOX 5 ATLANTA" clips={[{ f: "f-counter", len: 3.2 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={520}><QuoteCard at={0.05} text="The tip… is an obligation. You're paying their salary." who="JIM WALD · CO-OWNER, PIZZA CORNICIONE" src="FOX NEWS DIGITAL · NOV 2026" size={76} w={1500} /></Center>
</>) },
  { from: 498.39, to: 509.03, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={10.64} src="FOOTAGE · WFMY NEWS 2 · FOX 5 ATLANTA" clips={[{ f: "w-pos", len: 3.7 }, { f: "f-pos", len: 2.6 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={520}><QuoteCard at={3.78} text="Every place you go and tap your card, it's asking you for a tip, and the person is standing there looking at the screen." who="JIM WALD" src="FOX NEWS DIGITAL · NOV 2026" size={58} w={1500} /></Center>
</>) },
  { from: 509.03, to: 524.95, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={15.92} src="FOOTAGE · WFMY NEWS 2 · FOX 5 ATLANTA (ILLUSTRATIVE)" clips={[{ f: "w-kitchen", len: 2.8 }, { f: "f-food", len: 2.2, at: 8.54 }, { f: "f-counter", len: 3.2, at: 13.52 }]} /><Center x={960} y={150}><In at={3.88} out={13.52} from="fade"><Plate6 at={3.88}><Label6 at={3.88-0.5} size={48} color={C6.accent}>REASON #2: THE KITCHEN</Label6></Plate6></In></Center><Center x={960} y={150}><In at={13.52} from="fade"><Plate6 at={13.52}><Label6 at={13.52-0.5} size={44} color={C6.accent}>A FLAT WAGE COVERS THE KITCHEN TOO</Label6></Plate6></In></Center>
</>) },
  { from: 524.95, to: 541.45, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={16.5} src="ILLUSTRATIVE FOOTAGE · WFMY NEWS 2 · FOX 5 ATLANTA" clips={[{ f: "f-tables", len: 2.6 }, { f: "f-server", len: 3.0, at: 7.22 }, { f: "w-cust", len: 3.9, at: 11.14 }]} /><Center x={960} y={150}><In at={5.52} out={11.14} from="fade"><Plate6 at={5.52}><Label6 at={5.52-0.5} size={48} color={C6.accent}>AT FIRST: RESISTANCE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={11.14} from="fade"><Plate6 at={11.14}><Label6 at={11.14-0.5} size={42} color={C6.accent}>NOW: “COMING AROUND” · PER THE OWNER</Label6></Plate6></In></Center>
</>) },
  { from: 541.45, to: 551.29, back: null, el: (<>
<Drift><Center y={380}><Words text="When labor is in the menu, prices look higher." at={0.05} size={72} maxW={1500} hl={[]} /></Center><Center y={560}><In at={5.54} from="fade"><Words text="Pepperoni pizza: $16" at={5.54} size={96} maxW={1500} hl={["$16"]} /></In></Center><Source6 at={5.54}>PIZZA CORNICIONE ONLINE MENU · DEC 2026</Source6></Drift>
</>) },
  { from: 551.29, to: 556.65, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={5.36} src="ILLUSTRATIVE · ATLANTA RESTAURANTS · FOX 5 ATLANTA" clips={[{ f: "f-server", len: 3.0 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={420}><Words text="Tipping places: a smaller number on the menu…" at={0.05} size={70} maxW={1500} hl={[]} /></Center><Center y={580}><In at={3.06} from="fade"><Words text="…and the rest shows up at the end." at={3.06} size={70} maxW={1500} hl={["end."]} /></In></Center>
</>) },
  { from: 556.65, to: 566.97, back: null, el: (<>
<Drift><Center y={340}><Words text="Which one is cheaper?" at={0.05} size={90} maxW={1500} hl={[]} /></Center><Center y={500}><In at={6.52} from="fade"><Words text="Top of the menu…" at={6.52} size={84} maxW={1500} hl={[]} /></In></Center><Center y={640}><In at={7.74} from="fade"><Words text="…or bottom of the check." at={7.74} size={84} maxW={1500} hl={["check."]} /></In></Center></Drift>
</>) },
  { from: 566.97, to: 577.73, tag: [6, "Your Friday Night", true], hard: true, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={10.76} src="ILLUSTRATIVE FOOTAGE · FOX 5 ATLANTA · WFMY NEWS 2" clips={[{ f: "f-room", len: 2.0 }, { f: "f-signbar", len: 5.0, at: 7.04 }]} /><Center x={960} y={150}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3-0.5} size={38} color={C6.accent}>2026: PEOPLE PULLED BACK · ONE BUTTON AT A TIME</Label6></Plate6></In></Center>
</>) },
  { from: 577.73, to: 590.03, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="neutral" a={{ label: "GREENSBORO", value: "WE CHOOSE · WE KEEP RECEIPTS" }} b={{ label: "HILLSBOROUGH", value: "WE STOP ASKING · REAL PRICE", at: 6.06 }} /></Center></Drift>
</>) },
  { from: 590.03, to: 592.91, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={2.88} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-table", len: 3.2 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={54} color={C6.accent}>YOUR FRIDAY NIGHT</Label6></Plate6></In></Center>
</>) },
  { from: 592.91, to: 614.35, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={21.44} src="FOOTAGE · WFMY NEWS 2 · FOX 5 ATLANTA (ILLUSTRATIVE)" clips={[{ f: "w-menu", len: 3.4 }, { f: "f-tray", len: 2.8, at: 3.16 }, { f: "w-pos", len: 3.7, at: 9.06 }, { f: "f-dining", len: 3.8, at: 17.52 }]} /><Center x={960} y={150}><In at={0.2} out={3.16} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>1 · READ THE DOOR AND THE MENU FIRST</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.16} out={9.06} from="fade"><Plate6 at={3.16}><Label6 at={3.16-0.5} size={40} color={C6.accent}>2 · AUTO-CHARGE = YOUR TIP · DON'T TIP TWICE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={9.06} out={17.52} from="fade"><Plate6 at={9.06}><Label6 at={9.06-0.5} size={42} color={C6.accent}>3 · YOUR TIP: THE ONE LINE YOU CONTROL</Label6></Plate6></In></Center><Center x={960} y={150}><In at={17.52} from="fade"><Plate6 at={17.52}><Label6 at={17.52-0.5} size={44} color={C6.accent}>SOME PLACES ARE COUNTING NOW</Label6></Plate6></In></Center>
</>) },
  { from: 614.35, to: 623.27, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={8.92} src="FOOTAGE · FOX 5 ATLANTA" clips={[{ f: "f-waitress", len: 2.2 }, { f: "f-server", len: 3.0, at: 4.48 }]} /><Center x={960} y={150}><In at={3.52} from="fade"><Plate6 at={3.52}><Label6 at={3.52-0.5} size={48} color={C6.accent}>THE SERVER FEELS IT FIRST</Label6></Plate6></In></Center>
</>) },
  { from: 623.27, to: 629.57, hard: true, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={6.3} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-sign", len: 4.6 }, { f: "w-receipt", len: 2.1, at: 4.18 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={46} color={C6.accent}>GREENSBORO: SAVING YOUR RECEIPTS</Label6></Plate6></In></Center>
</>) },
  { from: 629.57, to: 635.29, back: null, el: (<>
<Drift><Center y={400}><Words text="50 miles away:" at={0.05} size={90} maxW={1500} hl={[]} /></Center><Center y={560}><In at={2.1} from="fade"><Words text="the whole price on the menu. No asking." at={2.1} size={72} maxW={1500} hl={["whole"]} /></In></Center></Drift>
</>) },
  { from: 635.29, to: 650.41, back: null, el: (<>
<LiveSeq dir="t24live" fade={8} srcSize={27} dur={15.12} src="FOOTAGE · WFMY NEWS 2" clips={[{ f: "w-glasses", len: 2.8 }, { f: "w-owners", len: 5.0, at: 4.98 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={440}><Words text="Both are betting you're tired of guessing." at={0.05} size={80} maxW={1500} hl={["guessing."]} /></Center><Center x={960} y={150}><In at={6.3} from="fade"><Plate6 at={6.3}><Label6 at={6.3-0.5} size={38} color={C6.accent}>ON A TV? SELECT “SUBSCRIBE” WITH YOUR REMOTE</Label6></Plate6></In></Center>
</>) },
];

// растворение между сценами, кадров (0 — старое поведение с провалом в фон)
const XF = 8;

// звуковые эффекты — только на смысловые события (секунды ролика)
const SFX: [number, string, number][] = [[31.7, "ep06-stamp", 0.3], [51.44, "ep06-pop", 0.25], [91.42, "ep06-pop", 0.25], [107.49, "ep06-whoosh", 0.2], [203.47, "ep06-pop", 0.25], [261.74, "ep06-whoosh", 0.2], [290.25, "ep06-pop", 0.25], [301.77, "ep06-stamp", 0.3], [330.74, "ep06-whoosh", 0.2], [342.67, "ep06-pop", 0.25], [406.29, "thud", 0.3], [440.38, "ep06-whoosh", 0.2], [460.37, "ep06-pop", 0.25], [567.02, "ep06-whoosh", 0.2]];

export const T24Tips: React.FC = () => {
  const { fps } = useVideoConfig();
  setClips(CLIP_FN); // свой набор стоков при каждом рендере: в общем Root последним грузится чужой ролик
  return (
    <AbsoluteFill translate="no" className="notranslate" style={{ backgroundColor: C6.bgDeep }}>
      <Bg6 />
      <Sequence from={0}><Audio src={staticFile("audio/t24-voiceover.mp3")} startFrom={0} endAt={5017} volume={0.9} /></Sequence>
      <Sequence from={5219}><Audio src={staticFile("audio/t24-voiceover.mp3")} startFrom={5017} endAt={6298} volume={0.9} /></Sequence>
      <Sequence from={6611}><Audio src={staticFile("audio/t24-voiceover.mp3")} startFrom={6298} endAt={6531} volume={0.9} /></Sequence>
      <Sequence from={7136}><Audio src={staticFile("audio/t24-voiceover.mp3")} startFrom={6531} volume={0.9} /></Sequence>
      <Sequence from={0} durationInFrames={3241}><Audio src={staticFile("audio/t08/shady-guise.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 0, [5007, 5022, 5214, 5229], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 0, [6490, 6505, 6606, 6621], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 0, [6835, 6850, 7131, 7146], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.07 * interpolate(f, [0, 30, 3211, 3241], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={3205} durationInFrames={4664}><Audio src={staticFile("audio/t05/music-c2-history.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 3205, [5007, 5022, 5214, 5229], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 3205, [6490, 6505, 6606, 6621], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 3205, [6835, 6850, 7131, 7146], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.07 * interpolate(f, [0, 30, 4634, 4664], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={7833} durationInFrames={2106}><Audio src={staticFile("audio/t08/fact-or-friction.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 7833, [5007, 5022, 5214, 5229], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 7833, [6490, 6505, 6606, 6621], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 7833, [6835, 6850, 7131, 7146], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.07 * interpolate(f, [0, 30, 2076, 2106], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={9903} durationInFrames={3325}><Audio src={staticFile("audio/t08/night-falls.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 9903, [5007, 5022, 5214, 5229], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 9903, [6490, 6505, 6606, 6621], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 9903, [6835, 6850, 7131, 7146], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.065 * interpolate(f, [0, 30, 3295, 3325], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={13192} durationInFrames={3835}><Audio src={staticFile("audio/t04/music-c0-open.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 13192, [5007, 5022, 5214, 5229], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 13192, [6490, 6505, 6606, 6621], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 13192, [6835, 6850, 7131, 7146], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.07 * interpolate(f, [0, 30, 3805, 3835], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={16991} durationInFrames={2521}><Audio src={staticFile("audio/t12/music-c6-back.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 16991, [5007, 5022, 5214, 5229], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 16991, [6490, 6505, 6606, 6621], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 16991, [6835, 6850, 7131, 7146], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.075 * interpolate(f, [0, 30, 2491, 2521], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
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
