import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig, interpolate } from "remotion";
import { Bg6, Bug6, C6, Center, ChapterTag, In, Label6, Scene6, setClips, Source6, Stock6, Plate6, Words } from "../brand/hm6";
import { CheckMath, QuoteCard } from "../brand/t21";
import { TwoNums } from "../brand/t19";
import { LiveSeq } from "../brand/t18";
import { Drift } from "../brand/t03";
import { Evidence } from "../brand/evidence";

// ===================================================================
// T22Health — сгенерировано cloud/gen/build.py из плана cloud/gen/t22.py и пословной расшифровки.
// Не править руками: правки — в плане сцен, потом заново build.py.
// ===================================================================
export const T22HEALTH_DURATION_SEC = 581.78;
const CLIPS: Record<number, string> = {"1": "01-couple-menu", "2": "02-friends-menu", "3": "03-menu-hands", "4": "04-waiter-couple", "5": "05-pay-waiter", "6": "06-couple-dinner", "7": "07-steak-plate", "8": "08-kitchen-grill", "9": "09-chefs-kitchen", "10": "10-chef-focused", "11": "11-kitchen-slowmo", "12": "12-chefs-restaurant", "13": "13-s-check", "14": "14-s-couple-bill", "15": "15-couple-surprised", "16": "16-magnifier-bill", "17": "17-card-terminal", "18": "18-pos-restaurant", "19": "19-cash-tip-bar", "20": "20-waitress-order", "21": "21-s-elderly-bill", "22": "22-pen-paper", "23": "23-dining-room", "24": "24-waitress-wipe", "25": "25-s-waiter", "26": "26-restaurant-night"};
const LENS: Record<number, number> = {};
const CLIP_FN = (n: number) => ({ src: staticFile(`broll/t21/${CLIPS[n]}.mp4`), len: LENS[n] ?? 10 });
setClips(CLIP_FN);

type Beat = { from: number; to: number; tag?: [number, string, boolean]; hard?: boolean; cut?: boolean; back: React.ReactNode; el: React.ReactNode };
const BEATS: Beat[] = [
  { from: 0.0, to: 15.24, tag: [1, "The Line", true], hard: true, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={15.24} src="ILLUSTRATIVE FOOTAGE · FOX 13 TAMPA BAY · NBC 5 CHICAGO" clips={[{ f: "tb-check", len: 4.5 }, { f: "hs-receipt", len: 4.5, at: 7.28 }, { f: "dd-receipt", len: 1.9, at: 11.34 }]} /><Center x={1300} y={540}><CheckMath at={0.05} head="DINNER CHECK · SHERMAN OAKS, CALIF. · JAN 2023" rows={[{ label: "SHORT RIB RAVIOLI", value: "·", at: 0.15 }, { label: "STEAK", value: "·", at: 0.3 }, { label: "EMPLOYEE HEALTH 5%", value: "$4.75", at: 11.34, color: C6.loss }]} /></Center><Center x={560} y={160}><In at={14.18} from="fade"><Plate6 at={14.18}><Label6 at={14.18-0.5} size={46} color={C6.accent}>$4.75 · “EMPLOYEE HEALTH”</Label6></Plate6></In></Center>
</>) },
  { from: 15.24, to: 20.24, back: null, el: (<>
<Evidence src="evidence/t22/nichole.png" size={[2880, 1800]} dur={5.0} frame="screen" marks={[{ x: 312, y: 656, w: 480, h: 76, at: 2.3 }]} zoom={0.85} source="TODAY / YAHOO NEWS · JAN 2023" url="news.yahoo.com" />
</>) },
  { from: 20.24, to: 22.18, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={1.94} src="ILLUSTRATIVE FOOTAGE · CBS12 WPEC" clips={[{ f: "at-server2", len: 4.0 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={520}><QuoteCard at={0.05} text="Oh, that's our health care." who="THE HOSTESS, AS ASHLEY NICHOLE RETOLD IT" src="TIKTOK · VIA TODAY · JAN 2023" size={76} w={1500} /></Center>
</>) },
  { from: 22.18, to: 31.38, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={9.2} src="ILLUSTRATIVE FOOTAGE · FOX 13 TAMPA BAY" clips={[{ f: "tb-white", len: 4.5 }, { f: "tb-reader", len: 3.2, at: 3.98 }]} /><Center y={500}><Words text="Does the health fee buy anybody health care?" at={3.98} size={82} maxW={1500} hl={["health", "care?"]} /></Center>
</>) },
  { from: 31.38, to: 41.04, back: null, el: (<>
<Evidence src="evidence/t22/ap.png" size={[2880, 1800]} dur={9.66} frame="screen" marks={[{ x: 1471, y: 750, w: 136, h: 38, at: 5.6 }]} zoom={0.9} source="ASSOCIATED PRESS · SEPT 2012" url="mprnews.org" /><Center x={960} y={900}><In at={5.6} from="fade"><Plate6 at={5.6}><Label6 at={5.6-0.5} size={44} color={C6.accent}>40¢ OF EVERY $1 → NOT HEALTH CARE</Label6></Plate6></In></Center>
</>) },
  { from: 41.04, to: 48.88, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="bad" a={{ label: "COLLECTED", value: "$40,000" }} b={{ label: "SPENT", value: "$500", at: 5.16 }} note="ONE RESTAURANT · WE'LL GET THERE" noteAt={5.16} /></Center></Drift>
</>) },
  { from: 48.88, to: 55.54, tag: [1, "The Line", true], back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={6.66} src="ILLUSTRATIVE FOOTAGE · TODAY · FOX 13 TAMPA BAY" clips={[{ f: "cb-hand", len: 1.5 }, { f: "tb-glasses", len: 2.3, at: 2.88 }, { f: "hs-receipt2", len: 4.0, at: 4.6 }]} /><Center x={960} y={150}><In at={0.1} out={2.88} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={50} color={C6.accent}>WHAT PEOPLE DID</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.88} from="fade"><Plate6 at={2.88}><Label6 at={2.88-0.5} size={40} color={C6.accent}>LOS ANGELES · DINERS PHOTOGRAPH RECEIPTS</Label6></Plate6></In></Center>
</>) },
  { from: 55.54, to: 62.64, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={7.1} src="ILLUSTRATIVE FOOTAGE · 7NEWS DC" clips={[{ f: "ww-printer", len: 1.6 }]} /><Center x={960} y={150}><In at={3.96} from="fade"><Plate6 at={3.96}><Label6 at={3.96-0.5} size={42} color={C6.accent}>“RESTAURANT SURCHARGE OFFENDERS LIST”</Label6></Plate6></In></Center>
</>) },
  { from: 62.64, to: 67.82, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={5.18} src="ILLUSTRATIVE FOOTAGE · NBC 5 CHICAGO · FOX 13 TAMPA BAY" clips={[{ f: "hs-receipt2", len: 4.0 }, { f: "tb-tip", len: 1.7, at: 2.68 }]} /><Center x={960} y={150}><In at={2.68} from="fade"><Plate6 at={2.68}><Label6 at={2.68-0.5} size={50} color={C6.accent}>≈ 300 RESTAURANTS ON THE LIST</Label6></Plate6></In></Center><Source6 at={0.3}>SOURCE: LAIST · 2023</Source6>
</>) },
  { from: 67.82, to: 71.4, back: null, el: (<>
<Evidence src="evidence/t22/dc-list.png" size={[2880, 1800]} dur={3.58} frame="screen" marks={[{ x: 986, y: 774, w: 242, h: 44, at: 0.05 }]} zoom={0.9} source="WASHINGTONIAN · JAN 2024" url="washingtonian.com" /><Center x={960} y={900}><In at={2.04} from="fade"><Plate6 at={2.04}><Label6 at={2.04-0.5} size={44} color={C6.accent}>CHICAGO TOO</Label6></Plate6></In></Center>
</>) },
  { from: 71.4, to: 81.14, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={9.74} src="ILLUSTRATIVE FOOTAGE · FOX 13 TAMPA BAY" clips={[{ f: "tb-couple", len: 2.6 }, { f: "tb-older", len: 2.2, at: 6.9 }]} /><Center x={960} y={150}><In at={0.2} out={6.9} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>SURVEY · 1,000 AMERICANS · TECHNOMIC</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.9} from="fade"><Plate6 at={6.9}><Label6 at={6.9-0.5} size={46} color={C6.accent}>A FEE ADDED AUTOMATICALLY?</Label6></Plate6></In></Center>
</>) },
  { from: 81.14, to: 85.74, back: null, el: (<>
<Evidence src="evidence/t22/rb.png" size={[2880, 1800]} dur={4.6} frame="screen" marks={[{ x: 1100, y: 711, w: 204, h: 56, at: 0.05 }]} zoom={0.9} source="RESTAURANT BUSINESS · TECHNOMIC SURVEY · 2023" url="restaurantbusinessonline.com" /><Center x={960} y={900}><In at={0.15} from="fade"><Plate6 at={0.15}><Label6 at={0.15-0.5} size={46} color={C6.accent}>4 IN 10 · LESS LIKELY TO COME BACK</Label6></Plate6></In></Center>
</>) },
  { from: 85.74, to: 92.82, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={7.08} src="ILLUSTRATIVE FOOTAGE · GULF COAST NEWS · TODAY" clips={[{ f: "dd-glass", len: 1.5 }, { f: "cb-red", len: 1.6, at: 3.16 }, { f: "dd-street", len: 4.5, at: 4.74 }]} /><Center x={960} y={150}><In at={0.1} out={3.16} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={42} color={C6.accent}>PAY IT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.16} out={4.74} from="fade"><Plate6 at={3.16}><Label6 at={3.16-0.5} size={42} color={C6.accent}>ASK TO REMOVE IT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.74} from="fade"><Plate6 at={4.74}><Label6 at={4.74-0.5} size={50} color={C6.accent}>DON'T COME BACK</Label6></Plate6></In></Center>
</>) },
  { from: 92.82, to: 98.98, tag: [2, "Why a Fee", true], hard: true, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={6.16} src="ILLUSTRATIVE FOOTAGE · NBC BAY AREA · NBC 5 CHICAGO" clips={[{ f: "jb-plating", len: 2.9 }, { f: "hs-eat", len: 2.4, at: 3.32 }]} /><Center x={960} y={150}><In at={3.32} from="fade"><Plate6 at={3.32}><Label6 at={3.32-0.5} size={46} color={C6.accent}>WHY NOT JUST RAISE THE PRICE?</Label6></Plate6></In></Center>
</>) },
  { from: 98.98, to: 104.76, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={5.78} src="ILLUSTRATIVE FOOTAGE · NBC BAY AREA · TODAY" clips={[{ f: "jb-pad", len: 3.4 }, { f: "cb-pos", len: 2.9, at: 2.0 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={38} color={C6.accent}>SAM TOIA · ILLINOIS RESTAURANT ASSOCIATION</Label6></Plate6></In></Center>
</>) },
  { from: 104.76, to: 113.0, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={8.24} src="ILLUSTRATIVE FOOTAGE · FOX 13 TAMPA BAY · 10 TAMPA BAY" clips={[{ f: "tb-dining", len: 2.3 }, { f: "pe-dining", len: 2.6, at: 2.4 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={520}><QuoteCard at={0.05} text="If you raise prices 3% or 5%, you could lose 3 to 5% of butts in seats." who="SAM TOIA · ILLINOIS RESTAURANT ASSOCIATION" src="AXIOS CHICAGO · OCT 2026" size={62} w={1500} /></Center>
</>) },
  { from: 113.0, to: 121.4, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={8.4} src="ILLUSTRATIVE FOOTAGE · NBC BAY AREA · FOX 13 TAMPA BAY" clips={[{ f: "jb-pad", len: 3.4 }, { f: "tb-total", len: 3.5, at: 5.82 }]} /><Center x={960} y={150}><In at={0.2} out={5.82} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>A REMOVABLE FEE · “FOR STAFF HEALTH CARE”</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.82} from="fade"><Plate6 at={5.82}><Label6 at={5.82-0.5} size={40} color={C6.accent}>“CONSUMERS COULD BE MORE OK WITH THAT”</Label6></Plate6></In></Center>
</>) },
  { from: 121.4, to: 131.68, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={10.28} src="ILLUSTRATIVE FOOTAGE · TODAY · FOX 13 TAMPA BAY" clips={[{ f: "cb-menus", len: 1.5 }, { f: "tb-tip", len: 1.7, at: 7.78 }, { f: "tb-check", len: 4.5, at: 4.4 }]} /><Center x={960} y={150}><In at={1.86} out={7.78} from="fade"><Plate6 at={1.86}><Label6 at={1.86-0.5} size={42} color={C6.accent}>MENU PRICE: LOW</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.78} from="fade"><Plate6 at={7.78}><Label6 at={7.78-0.5} size={46} color={C6.accent}>THE FEE: AFTER YOU'VE EATEN</Label6></Plate6></In></Center>
</>) },
  { from: 131.68, to: 143.52, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={11.84} src="ILLUSTRATIVE FOOTAGE · FOX 13 TAMPA BAY · GULF COAST NEWS" clips={[{ f: "tb-wine", len: 2.9 }, { f: "dd-room", len: 2.6, at: 4.02 }]} /><Center x={960} y={150}><In at={4.02} from="fade"><Plate6 at={4.02}><Label6 at={4.02-0.5} size={38} color={C6.accent}>BEVERLY HILLS · FUNKE · 4% “WELLNESS CHARGE”</Label6></Plate6></In></Center>
</>) },
  { from: 143.52, to: 147.34, back: null, el: (<>
<Evidence src="evidence/t22/funke.png" size={[2880, 1800]} dur={3.82} frame="screen" marks={[{ x: 982, y: 600, w: 110, h: 50, at: 0.14 }]} zoom={0.9} source="THE DAILY DOT · MAY 2024" url="dailydot.com" />
</>) },
  { from: 147.34, to: 161.24, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={13.9} src="ILLUSTRATIVE FOOTAGE · CBS MORNINGS · FOX 13 TAMPA BAY" clips={[{ f: "tf-phone", len: 4.0 }, { f: "tb-total", len: 3.5, at: 4.16 }, { f: "hs-receipt2", len: 4.0, at: 7.02 }]} /><Center x={960} y={150}><In at={4.16} out={9.48} from="fade"><Plate6 at={4.16}><Label6 at={4.16-0.5} size={48} color={C6.accent}>MOTHER'S DAY · $740 DINNER</Label6></Plate6></In></Center><Center x={960} y={150}><In at={9.48} from="fade"><Plate6 at={9.48}><Label6 at={9.48-0.5} size={40} color={C6.accent}>THE FEE WAS OPTIONAL · HE'D ALREADY PAID</Label6></Plate6></In></Center>
</>) },
  { from: 161.24, to: 165.96, back: (<><Stock6 n={16} dur={4.72} dim={0.55} graphics={true} /></>), el: (<>
<Center y={480}><Words text="1.8 million views" at={0.1} size={110} maxW={1500} hl={["1.8"]} /></Center><Source6 at={0.3}>THE DAILY DOT · 2024 · STOCK IMAGE</Source6>
</>) },
  { from: 165.96, to: 173.06, back: (<><Stock6 n={13} dur={7.1} dim={0.5} graphics={true} /></>), el: (<>
<Center y={430}><Words text="“Removable” only works if you know it's there." at={0.05} size={84} maxW={1500} hl={[]} /></Center><Center y={640}><In at={3.38} from="fade"><Words text="The restaurant picks the font size." at={3.38} size={70} maxW={1500} hl={["font"]} /></In></Center>
</>) },
  { from: 173.06, to: 189.32, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={16.26} src="ILLUSTRATIVE FOOTAGE · 7NEWS DC · FOX 13 TAMPA BAY" clips={[{ f: "ww-couple2", len: 4.0 }, { f: "tb-patio", len: 2.4, at: 8.08 }, { f: "tf-phone", len: 4.0, at: 12.24 }]} /><Center x={960} y={150}><In at={0.2} out={8.08} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>DALLAS · RYE · 3% FOR STAFF HEALTH CARE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={8.08} out={12.24} from="fade"><Plate6 at={8.08}><Label6 at={8.08-0.5} size={42} color={C6.accent}>OWNERS: SIGNS + QR CODES</Label6></Plate6></In></Center><Center x={960} y={150}><In at={12.24} from="fade"><Plate6 at={12.24}><Label6 at={12.24-0.5} size={44} color={C6.accent}>DINERS: YELP + GOOGLE REVIEWS</Label6></Plate6></In></Center>
</>) },
  { from: 189.32, to: 198.52, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={9.2} src="ILLUSTRATIVE FOOTAGE · NBC BAY AREA · NBC 5 CHICAGO" clips={[{ f: "jb-kitchen", len: 3.9 }, { f: "hs-griddle", len: 3.3, at: 4.5 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>LOS ANGELES · ALIMENTO · 4% HEALTH SURCHARGE</Label6></Plate6></In></Center>
</>) },
  { from: 198.52, to: 207.52, back: null, el: (<>
<Evidence src="evidence/t22/alimento.png" size={[2880, 1800]} dur={9.0} frame="screen" marks={[{ x: 1464, y: 602, w: 250, h: 40, at: 2.6 }]} zoom={0.9} source="LOS ANGELES MAGAZINE · JULY 2023" url="lamag.com" /><Center x={960} y={900}><In at={3.92} from="fade"><Plate6 at={3.92}><Label6 at={3.92-0.5} size={40} color={C6.accent}>“HARDLY UNIQUE” · DOZENS, MAYBE HUNDREDS</Label6></Plate6></In></Center>
</>) },
  { from: 207.52, to: 210.58, back: (<><Stock6 n={22} dur={3.06} dim={0.6} graphics={true} /></>), el: (<>
<Center y={480}><Words text="Where does the money go?" at={0.8} size={104} maxW={1500} hl={["go?"]} /></Center>
</>) },
  { from: 210.58, to: 224.84, back: (<><Stock6 n={26} dur={14.26} dim={0.45} graphics={true} />
<Stock6 n={23} from={5.82} dur={14.26} dim={0.45} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={5.82} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={42} color={C6.accent}>THE BOTTOM OF YOUR BILL, EXPLAINED</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.82} from="fade"><Plate6 at={5.82}><Label6 at={5.82-0.5} size={40} color={C6.accent}>SUBSCRIBE · NEXT: SOMEONE OPENED THE BOOKS</Label6></Plate6></In></Center>
</>) },
  { from: 224.84, to: 233.42, tag: [3, "San Francisco", true], hard: true, back: (<><Stock6 n={23} dur={8.58} dim={0.6} graphics={true} /></>), el: (<>
<Center y={430}><Words text="San Francisco" at={0.1} size={120} maxW={1500} hl={[]} /></Center><Center y={600}><In at={2.86} from="fade"><Words text="A law: employers must spend on workers' health care" at={2.86} size={58} maxW={1500} hl={[]} /></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 233.42, to: 237.8, back: (<><Stock6 n={9} dur={4.38} dim={0.6} graphics={true} /></>), el: (<>
<Center y={480}><Words text="$1–$3 per worker, per hour" at={0.05} size={92} maxW={1500} hl={["$1–$3"]} /></Center><Source6 at={0.3}>SAN FRANCISCO LAW · LARGER EMPLOYERS · ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 237.8, to: 248.12, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={10.32} src="ILLUSTRATIVE FOOTAGE · GULF COAST NEWS · NBC 5 CHICAGO" clips={[{ f: "dd-receipt", len: 1.9 }, { f: "hs-receipt", len: 4.5, at: 3.18 }, { f: "tb-check", len: 4.5, at: 6.38 }]} /><Center x={1300} y={540}><CheckMath at={0.05} head="EXAMPLE · A SAN FRANCISCO CHECK" rows={[{ label: "DINNER", value: "·", at: 0.2 }, { label: "HEALTH SURCHARGE", value: "3–5%", at: 3.18, color: C6.loss }]} /></Center><Center x={560} y={150}><In at={7.76} from="fade"><Plate6 at={7.76}><Label6 at={7.76-0.5} size={44} color={C6.accent}>OFTEN IN FINE PRINT</Label6></Plate6></In></Center>
</>) },
  { from: 248.12, to: 254.92, back: null, el: (<>
<Evidence src="evidence/t22/ap.png" size={[2880, 1800]} dur={6.8} frame="screen" marks={[{ x: 1697, y: 656, w: 124, h: 38, at: 3.62 }]} zoom={0.95} source="ASSOCIATED PRESS · SEPT 2012" url="mprnews.org" />
</>) },
  { from: 254.92, to: 264.78, back: null, el: (<>
<Evidence src="evidence/t22/ap.png" size={[2880, 1800]} dur={9.86} frame="screen" marks={[{ x: 1471, y: 750, w: 136, h: 38, at: 4.24 }]} zoom={0.95} source="ASSOCIATED PRESS · SEPT 2012" url="mprnews.org" /><Center x={960} y={900}><In at={4.24} from="fade"><Plate6 at={4.24}><Label6 at={4.24-0.5} size={40} color={C6.accent}>≈ 40% · NOT SPENT ON WORKERS' HEALTH CARE</Label6></Plate6></In></Center>
</>) },
  { from: 264.78, to: 273.1, tag: [4, "The Books", true], hard: true, back: null, el: (<>
<Drift><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={46} color={C6.accent}>THE BLUE PLATE · SAN FRANCISCO</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 273.1, to: 276.14, back: null, el: (<>
<Drift><Center y={520}><TwoNums at={0.05} tone="bad" a={{ label: "THE BLUE PLATE · COLLECTED", value: "$40,000" }} b={{ label: "SPENT", value: "$500", at: 0.05 }} note="SAN FRANCISCO · 2011 · AP" noteAt={0.4} /></Center></Drift>
</>) },
  { from: 276.14, to: 288.76, back: null, el: (<>
<Drift><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={46} color={C6.accent}>SQUAT AND GOBBLE · 5 RESTAURANTS</Label6></Plate6></In></Center><Center x={960} y={900}><In at={6.88} from="fade"><Plate6 at={6.88}><Label6 at={6.88-0.5} size={38} color={C6.accent}>$160,000+ COLLECTED · $0 FROM THE WORKERS' ACCOUNT</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 288.76, to: 296.16, back: (<><Stock6 n={19} dur={7.4} dim={0.55} graphics={true} /></>), el: (<>
<Center y={380}><Words text="Customers paid." at={0.05} size={96} maxW={1500} hl={[]} /></Center><Center y={520}><In at={1.88} from="fade"><Words text="The money sat." at={1.88} size={96} maxW={1500} hl={[]} /></In></Center><Center y={660}><In at={3.16} from="fade"><Words text="The workers never saw most of it." at={3.16} size={70} maxW={1500} hl={["never"]} /></In></Center>
</>) },
  { from: 296.16, to: 308.26, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={12.1} src="ILLUSTRATIVE FOOTAGE · TODAY · FOX 13 TAMPA BAY" clips={[{ f: "cb-crowd", len: 1.9 }, { f: "tb-older", len: 2.2, at: 3.9 }, { f: "tb-man", len: 2.0, at: 7.34 }]} /><Center x={960} y={150}><In at={3.9} out={7.34} from="fade"><Plate6 at={3.9}><Label6 at={3.9-0.5} size={40} color={C6.accent}>CIVIL GRAND JURY · SAN FRANCISCO · 2012</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.34} from="fade"><Plate6 at={7.34}><Label6 at={7.34-0.5} size={42} color={C6.accent}>≈ 3 DOZEN RESTAURANTS THEY ATE AT</Label6></Plate6></In></Center>
</>) },
  { from: 308.26, to: 317.22, back: null, el: (<>
<Evidence src="evidence/t22/ap-jury.png" size={[2880, 1800]} dur={8.96} frame="screen" marks={[{ x: 793, y: 686, w: 96, h: 48, at: 3.06 }]} zoom={0.9} source="ASSOCIATED PRESS · SEPT 2012" url="mprnews.org" />
</>) },
  { from: 317.22, to: 324.06, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={6.84} src="ILLUSTRATIVE FOOTAGE · FOX 13 TAMPA BAY" clips={[{ f: "tb-white2", len: 4.5 }]} /><AbsoluteFill style={{ background: "rgba(4,42,52,0.62)" }} /><Center y={520}><QuoteCard at={0.05} text="To discover they would make profits off surcharges really turned our stomachs." who="MARK BUSSE · LED THE GRAND JURY REVIEW" src="ASSOCIATED PRESS · 2012" size={64} w={1500} /></Center>
</>) },
  { from: 324.06, to: 328.9, tag: [5, "The City Answers", true], hard: true, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={4.84} src="ILLUSTRATIVE FOOTAGE · GULF COAST NEWS · TODAY" clips={[{ f: "dd-street", len: 4.5 }, { f: "cb-outdoor", len: 1.2, at: 1.6 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={46} color={C6.accent}>SAN FRANCISCO · JANUARY 2013</Label6></Plate6></In></Center>
</>) },
  { from: 328.9, to: 337.1, back: null, el: (<>
<Evidence src="evidence/t22/abc7.png" size={[2880, 1800]} dur={8.2} frame="screen" marks={[{ x: 883, y: 654, w: 196, h: 40, at: 1.92 }]} zoom={0.9} source="ABC7 SAN FRANCISCO · JAN 2013" url="abc7news.com" />
</>) },
  { from: 337.1, to: 342.5, back: (<><Stock6 n={22} dur={5.4} dim={0.6} graphics={true} /></>), el: (<>
<Center y={430}><Words text="Spend it on your workers." at={1.96} size={92} maxW={1500} hl={[]} /></Center><Center y={580}><In at={3.5} from="fade"><Words text="Or get sued." at={3.5} size={92} maxW={1500} hl={["sued."]} /></In></Center>
</>) },
  { from: 342.5, to: 354.42, back: null, el: (<>
<Drift><Center y={480}><Words text="$2 million → 4,000 workers" at={0.2} size={90} maxW={1500} hl={[]} /></Center><Center x={960} y={900}><In at={4.72} from="fade"><Plate6 at={4.72}><Label6 at={4.72-0.5} size={36} color={C6.accent}>$2M+ · ≈ 4,000 WORKERS · 38 RESTAURANTS · 0 LAWSUITS</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 354.42, to: 364.2, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={9.78} src="ILLUSTRATIVE FOOTAGE · TODAY · FOX 13 TAMPA BAY" clips={[{ f: "cb-patio", len: 1.6 }, { f: "tb-order", len: 2.3, at: 5.1 }, { f: "cb-outdoor", len: 1.2, at: 6.58 }]} /><Center x={960} y={150}><In at={0.3} out={5.1} from="fade"><Plate6 at={0.3}><Label6 at={0.3-0.5} size={42} color={C6.accent}>GRAB A LITTLE EXTRA</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.1} out={6.58} from="fade"><Plate6 at={5.1}><Label6 at={5.1-0.5} size={42} color={C6.accent}>CUSTOMERS GET MAD</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.58} from="fade"><Plate6 at={6.58}><Label6 at={6.58-0.5} size={42} color={C6.accent}>GOVERNMENT STEPS IN · FEES GO AWAY?</Label6></Plate6></In></Center>
</>) },
  { from: 364.2, to: 374.56, tag: [6, "Minnesota", true], hard: true, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={10.36} src="ILLUSTRATIVE FOOTAGE · GULF COAST NEWS · FOX 13 TAMPA BAY" clips={[{ f: "dd-receipt", len: 1.9 }, { f: "tb-check", len: 4.5, at: 2.0 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>MINNESOTA · JAN 1, 2025 · FEES BANNED</Label6></Plate6></In></Center>
</>) },
  { from: 374.56, to: 381.94, back: (<><Stock6 n={3} dur={7.38} dim={0.6} graphics={true} /></>), el: (<>
<Center y={430}><Words text="Health & wellness fee · Service fee" at={0.05} size={78} maxW={1500} hl={[]} /></Center><Center y={600}><In at={3.74} from="fade"><Words text="→ in the menu price" at={3.74} size={80} maxW={1500} hl={["menu"]} /></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 381.94, to: 388.2, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={6.26} src="ILLUSTRATIVE FOOTAGE · NBC BAY AREA · 7NEWS DC" clips={[{ f: "jb-pos", len: 3.7 }, { f: "ww-printer", len: 1.6, at: 2.2 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={38} color={C6.accent}>RYAN BREVIG · RESTAURANT OWNER · ROCHESTER, MINN.</Label6></Plate6></In></Center>
</>) },
  { from: 388.2, to: 401.7, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={13.5} src="ILLUSTRATIVE FOOTAGE · 10 TAMPA BAY · NBC 5 CHICAGO" clips={[{ f: "pe-kitchen", len: 4.3 }, { f: "hs-receipt2", len: 4.0, at: 5.84 }]} /><Center x={960} y={150}><In at={0.2} out={5.84} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={38} color={C6.accent}>2% WELLNESS FEE → STAFF HEALTH INSURANCE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.84} out={11.44} from="fade"><Plate6 at={5.84}><Label6 at={5.84-0.5} size={44} color={C6.accent}>≈ 98% OF GUESTS: FINE WITH IT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={11.44} from="fade"><Plate6 at={11.44}><Label6 at={11.44-0.5} size={46} color={C6.accent}>THE OTHER 2%: TAKEN OFF</Label6></Plate6></In></Center>
</>) },
  { from: 401.7, to: 408.7, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={7.0} src="ILLUSTRATIVE FOOTAGE · NBC BAY AREA · 7NEWS DC" clips={[{ f: "jb-kitchen", len: 3.9 }, { f: "ww-kitchen", len: 3.6, at: 3.78 }]} /><Center x={960} y={150}><In at={0.1} out={2.06} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={42} color={C6.accent}>FEE: ENDED</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.06} out={3.78} from="fade"><Plate6 at={2.06}><Label6 at={2.06-0.5} size={42} color={C6.accent}>INSURANCE: STILL OFFERED</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.78} from="fade"><Plate6 at={3.78}><Label6 at={3.78-0.5} size={46} color={C6.accent}>PAID FOR DIFFERENTLY</Label6></Plate6></In></Center>
</>) },
  { from: 408.7, to: 415.54, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={6.84} src="ILLUSTRATIVE FOOTAGE · 7NEWS DC" clips={[{ f: "ww-kitchen2", len: 2.3 }]} /><Center x={960} y={150}><In at={0.2} out={3.98} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={40} color={C6.accent}>HE TELLS HIS STAFF: THE PLAN IS CHANGING</Label6></Plate6></In></Center><Center y={480}><Words text="7 workers canceled their coverage" at={3.98} size={88} maxW={1500} hl={["7"]} /></Center>
</>) },
  { from: 415.54, to: 429.9, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={14.36} src="ILLUSTRATIVE FOOTAGE · NBC 5 CHICAGO · NBC BAY AREA" clips={[{ f: "hs-griddle", len: 3.3 }, { f: "jb-pan", len: 4.2, at: 9.24 }]} /><Center x={960} y={150}><In at={0.2} out={9.24} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={36} color={C6.accent}>THE ANGER: MONEY DIDN'T GO WHERE THE RECEIPT SAID</Label6></Plate6></In></Center><Center x={960} y={150}><In at={9.24} from="fade"><Plate6 at={9.24}><Label6 at={9.24-0.5} size={42} color={C6.accent}>HERE IT DID · THE BAN ENDED THAT TOO</Label6></Plate6></In></Center>
</>) },
  { from: 429.9, to: 441.92, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={12.02} src="ILLUSTRATIVE FOOTAGE · NBC BAY AREA · 7NEWS DC" clips={[{ f: "jb-pos", len: 3.7 }, { f: "ww-pos", len: 4.4, at: 6.16 }]} /><Center x={960} y={150}><In at={3.82} out={6.16} from="fade"><Plate6 at={3.82}><Label6 at={3.82-0.5} size={42} color={C6.accent}>MENU PRICES · NUDGED UP</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.16} from="fade"><Plate6 at={6.16}><Label6 at={6.16-0.5} size={42} color={C6.accent}>+3% CREDIT CARD FEE (STILL ALLOWED)</Label6></Plate6></In></Center>
</>) },
  { from: 441.92, to: 450.62, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={8.7} src="ILLUSTRATIVE FOOTAGE · TODAY" clips={[{ f: "cb-pos", len: 2.9 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={38} color={C6.accent}>JULY 2025 · CLASS ACTION OVER A 2.5% CARD FEE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3-0.5} size={34} color={C6.accent}>A LAWSUIT IS AN ALLEGATION</Label6></Plate6></In></Center>
</>) },
  { from: 450.62, to: 455.8, back: (<><Stock6 n={17} dur={5.18} dim={0.55} graphics={true} /></>), el: (<>
<Center y={430}><Words text="The fee changed its name." at={0.05} size={92} maxW={1500} hl={[]} /></Center><Center y={640}><In at={2.08} from="fade"><Words text="The total barely moved." at={2.08} size={80} maxW={1500} hl={["barely"]} /></In></Center>
</>) },
  { from: 455.8, to: 462.72, tag: [7, "What Changed My Mind", true], hard: true, back: (<><Stock6 n={6} dur={6.92} dim={0.55} graphics={true} /></>), el: (<>
<Center y={430}><Words text="I thought the fee was the problem." at={1.46} size={84} maxW={1500} hl={[]} /></Center><Center y={590}><In at={5.42} from="fade"><Words text="I don't anymore." at={5.42} size={90} maxW={1500} hl={["don't"]} /></In></Center>
</>) },
  { from: 462.72, to: 473.82, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={11.1} src="ILLUSTRATIVE FOOTAGE · NBC BAY AREA · CBS12 WPEC" clips={[{ f: "jb-plating", len: 2.9 }, { f: "at-prep", len: 2.1, at: 7.58 }]} /><Center x={960} y={150}><In at={0.2} out={7.58} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={36} color={C6.accent}>BLUE PLATE OWNER: YOUNG, HEALTHY STAFF · FEW BILLS</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.58} from="fade"><Plate6 at={7.58}><Label6 at={7.58-0.5} size={44} color={C6.accent}>NOT EVERY GAP = POCKETED CASH</Label6></Plate6></In></Center>
</>) },
  { from: 473.82, to: 486.82, back: (<><Stock6 n={16} dur={13.0} dim={0.6} graphics={true} />
<Stock6 n={21} from={7.46} dur={13.0} dim={0.6} graphics={true} /></>), el: (<>
<Center y={430}><Words text="You're asked to trust a line you can't check." at={0.1} size={80} maxW={1500} hl={["can't"]} /></Center><Center y={640}><In at={7.46} from="fade"><Words text="San Francisco needed a grand jury and the city attorney." at={7.46} size={54} maxW={1500} hl={[]} /></In></Center>
</>) },
  { from: 486.82, to: 489.0, tag: [8, "Your Next Check", true], hard: true, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={2.18} src="ILLUSTRATIVE FOOTAGE · FOX 13 TAMPA BAY · TODAY" clips={[{ f: "tb-reader", len: 3.2 }, { f: "cb-menus", len: 1.5, at: 1.8 }]} /><Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2-0.5} size={54} color={C6.accent}>YOUR NEXT CHECK</Label6></Plate6></In></Center>
</>) },
  { from: 489.0, to: 501.32, back: (<><Stock6 n={1} dur={12.32} dim={0} graphics={true} />
<Stock6 n={3} from={5.74} dur={12.32} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={5.74} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={36} color={C6.accent}>1 · READ THE BOTTOM OF THE MENU · BEFORE YOU ORDER</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.74} from="fade"><Plate6 at={5.74}><Label6 at={5.74-0.5} size={40} color={C6.accent}>ASK: CAN YOU TAKE IT OFF? WHO GETS IT?</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 501.32, to: 506.4, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={5.08} src="ILLUSTRATIVE FOOTAGE · TODAY · CBS12 WPEC" clips={[{ f: "cb-waiter", len: 1.2 }, { f: "at-server", len: 4.0, at: 2.2 }]} /><Center x={960} y={150}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3-0.5} size={58} color={C6.accent}>“PLEASE REMOVE THAT.”</Label6></Plate6></In></Center>
</>) },
  { from: 506.4, to: 523.32, back: (<><Stock6 n={20} dur={16.92} dim={0} graphics={true} />
<Stock6 n={19} from={10.72} dur={16.92} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={3.42} from="fade"><Plate6 at={0.1}><Label6 at={0.1-0.5} size={50} color={C6.accent}>2 · A FEE IS NOT A TIP</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.42} out={10.72} from="fade"><Plate6 at={3.42}><Label6 at={3.42-0.5} size={40} color={C6.accent}>MORE THAN 1 IN 4 WOULD SKIP THE TIP</Label6></Plate6></In></Center><Center x={960} y={150}><In at={10.72} from="fade"><Plate6 at={10.72}><Label6 at={10.72-0.5} size={38} color={C6.accent}>YOUR SERVER MAY STILL BE COUNTING ON YOU</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 523.32, to: 542.78, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={19.46} src="ILLUSTRATIVE FOOTAGE · NBC 5 CHICAGO · NBC BAY AREA" clips={[{ f: "hs-clear", len: 4.0 }, { f: "jb-drink", len: 3.0, at: 10.2 }, { f: "sl-food", len: 2.2, at: 13.74 }]} /><Center x={960} y={150}><In at={4.24} out={10.2} from="fade"><Plate6 at={4.24}><Label6 at={4.24-0.5} size={38} color={C6.accent}>COLORADO: AMOUNT + WHO GETS IT, UP FRONT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={10.2} out={13.74} from="fade"><Plate6 at={10.2}><Label6 at={10.2-0.5} size={40} color={C6.accent}>FLORIDA: DISCLOSED BEFORE YOU ORDER</Label6></Plate6></In></Center><Center x={960} y={150}><In at={13.74} from="fade"><Plate6 at={13.74}><Label6 at={13.74-0.5} size={40} color={C6.accent}>CALIFORNIA: RESTAURANTS CARVED OUT</Label6></Plate6></In></Center>
</>) },
  { from: 542.78, to: 558.98, hard: true, back: null, el: (<>
<LiveSeq dir="t21live" srcSize={27} dur={16.2} src="ILLUSTRATIVE FOOTAGE · FOX 13 TAMPA BAY" clips={[{ f: "tb-check", len: 4.5 }, { f: "tb-glasses", len: 2.3, at: 7.02 }]} /><Center x={1300} y={540}><CheckMath at={0.05} head="DINNER CHECK · SHERMAN OAKS, CALIF. · JAN 2023" rows={[{ label: "SHORT RIB RAVIOLI", value: "·", at: 0.15 }, { label: "STEAK", value: "·", at: 0.3 }, { label: "EMPLOYEE HEALTH 5%", value: "$4.75", at: 0.2, color: C6.loss }]} /></Center><Center x={760} y={160}><In at={8.26} from="fade"><Plate6 at={8.26}><Label6 at={8.26-0.5} size={36} color={C6.accent}>THE ONE TIME A CITY CHECKED: ≈ 40¢ OF $1 MISSED</Label6></Plate6></In></Center>
</>) },
  { from: 558.98, to: 581.78, back: (<><Stock6 n={26} dur={22.8} dim={0.45} graphics={true} />
<Stock6 n={23} from={9.64} dur={22.8} dim={0.45} graphics={true} /></>), el: (<>
<Center y={440}><Words text="“Where does this go?”" at={4.7} size={104} maxW={1500} hl={[]} /></Center><Center y={600}><In at={6.26} from="fade"><Words text="Can't tell you? Ask them to take it off." at={6.26} size={60} maxW={1500} hl={[]} /></In></Center><Center x={960} y={150}><In at={9.64} from="fade"><Plate6 at={9.64}><Label6 at={9.64-0.5} size={38} color={C6.accent}>ON A TV? SELECT “SUBSCRIBE” WITH YOUR REMOTE</Label6></Plate6></In></Center>
</>) },
];

// звуковые эффекты — только на смысловые события (секунды ролика)
const SFX: [number, string, number][] = [[36.98, "ep06-stamp", 0.3], [59.5, "ep06-pop", 0.25], [81.24, "ep06-pop", 0.25], [92.87, "ep06-whoosh", 0.2], [166.01, "thud", 0.3], [224.89, "ep06-whoosh", 0.2], [251.74, "ep06-stamp", 0.3], [264.83, "ep06-whoosh", 0.2], [273.15, "impact", 0.3], [290.64, "thud", 0.3], [324.11, "ep06-whoosh", 0.2], [340.6, "ep06-stamp", 0.3], [344.14, "ep06-pop", 0.25], [364.25, "ep06-whoosh", 0.2], [412.68, "impact", 0.3], [450.67, "thud", 0.3], [455.85, "ep06-whoosh", 0.2], [486.87, "ep06-whoosh", 0.2], [533.52, "ep06-pop", 0.25]];

export const T22Health: React.FC = () => {
  const { fps } = useVideoConfig();
  setClips(CLIP_FN); // свой набор стоков при каждом рендере: в общем Root последним грузится чужой ролик
  return (
    <AbsoluteFill translate="no" className="notranslate" style={{ backgroundColor: C6.bgDeep }}>
      <Bg6 />
      <Sequence from={0}><Audio src={staticFile("audio/t22-voiceover.mp3")} startFrom={0} volume={0.9} /></Sequence>
      <Sequence from={0} durationInFrames={2803}><Audio src={staticFile("audio/t04/music-c0-open.mp3")} volume={(f) => 1 * 0.07 * interpolate(f, [0, 30, 2773, 2803], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={2767} durationInFrames={3997}><Audio src={staticFile("audio/t08/shady-guise.mp3")} volume={(f) => 1 * 0.07 * interpolate(f, [0, 30, 3967, 3997], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={6727} durationInFrames={4217}><Audio src={staticFile("audio/t08/fact-or-friction.mp3")} volume={(f) => 1 * 0.07 * interpolate(f, [0, 30, 4187, 4217], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={10908} durationInFrames={2784}><Audio src={staticFile("audio/t05/music-c2-history.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 2754, 2784], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={13656} durationInFrames={967}><Audio src={staticFile("audio/t08/night-falls.mp3")} volume={(f) => 1 * 0.065 * interpolate(f, [0, 30, 937, 967], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={14587} durationInFrames={2867}><Audio src={staticFile("audio/t12/music-c6-back.mp3")} volume={(f) => 1 * 0.075 * interpolate(f, [0, 30, 2837, 2867], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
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
