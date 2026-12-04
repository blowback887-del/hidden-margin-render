import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig, interpolate } from "remotion";
import { Bg6, BigNum, Bug6, C6, Center, ChapterTag, CorpSub, In, Label6, Scene6, setClips, Source6, Stock6, Subscribe6, Plate6, TwoBars, Words } from "../brand/hm6";
import { StampCard, PriceFlip13, StoreGrid, RevProfit, ThreeArrows, RewardMath } from "../brand/t13";
import { TagPair, MoneyStacks } from "../brand/t12";
import { Checklist } from "../brand/t07";
import { Drift } from "../brand/t03";
import { Evidence } from "../brand/evidence";

// ===================================================================
// T13Subway — сгенерировано cloud/gen/build.py из плана cloud/gen/t13.py и пословной расшифровки.
// Не править руками: правки — в плане сцен, потом заново build.py.
// ===================================================================
export const T13SUBWAY_DURATION_SEC = 582.84;
const CLIPS: Record<number, string> = {"1": "01-empty-restaurant", "2": "02-empty-tables", "3": "03-office-night", "4": "04-truck-loading", "5": "05-card-payment", "6": "06-phone-closeup", "7": "07-man-choosing", "8": "08-counting-pennies", "9": "09-people-ordering", "10": "10-calculator", "11": "11-documents", "12": "12-counting-money", "13": "13-stacking-bills", "14": "14-stock-market", "15": "15-calendar", "16": "16-terminal-receipt", "17": "17-phone-app", "18": "18-highway-night", "19": "19-closed-sign", "20": "20-door-sign-turn", "21": "21-vintage-super8", "22": "22-wm-closed-miami22", "23": "23-wm-closed-miami23", "24": "24-wm-interior-miami", "25": "25-wm-lowndes", "26": "26-wm-stripmall-nc", "27": "27-wm-hwy101", "28": "28-wm-valdosta", "29": "29-wm-margolies-sign", "30": "30-wm-shell-lloyd", "31": "31-wm-dollargeneral", "32": "32-wm-pizzahut-subway", "33": "33-wm-freehome", "34": "34-wm-rockville", "35": "35-wm-foggybottom", "36": "36-wm-footlongs", "37": "37-wm-spicy-italian", "38": "38-wm-pessar-2014", "39": "39-wm-cross-city", "40": "40-wm-street-sign-pa", "41": "41-live-ad-title", "42": "42-live-ad-hand", "43": "43-live-ad-hands-ft", "44": "44-live-ad-grid", "45": "45-live-ad-2010-host", "46": "46-live-ad-2010-any", "47": "47-live-subclub-app", "48": "48-live-subclub-bogo", "49": "49-live-subclub-free", "50": "50-live-699", "51": "51-live-koin-sign", "52": "52-live-koin-front", "53": "53-live-koin-banner", "54": "54-live-koin-counter", "55": "55-live-koin-menu", "56": "56-live-koin-worker", "57": "57-live-cbsphl-bag", "58": "58-live-cbsphl-make", "59": "59-live-cbs-signs", "60": "60-live-cbs-signs2", "61": "61-live-news24-banner", "62": "62-live-news24-artist", "63": "63-live-news24-bread", "64": "64-live-news24-oven", "65": "65-live-cbs19-stack", "66": "66-live-cbs19-empty", "67": "67-live-cbs19-toppings", "68": "68-live-aband-1", "69": "69-live-aband-1b", "70": "70-live-aband-lease", "71": "71-live-aband-3b", "72": "72-live-aband-sticker", "73": "73-live-aband-2", "74": "74-live-aband-2b", "75": "75-live-aband-3", "76": "76-live-pov-1", "77": "77-live-pov-2", "78": "78-live-pov-3"};
const LENS: Record<number, number> = {"1": 12.1, "2": 9.07, "3": 13.0, "4": 8.43, "5": 7.2, "6": 8.53, "7": 7.13, "8": 11.73, "9": 14.0, "10": 13.07, "11": 14.0, "12": 14.0, "13": 14.0, "14": 14.0, "15": 8.87, "16": 6.6, "17": 8.9, "18": 9.33, "19": 5.8, "20": 13.93, "21": 3.6, "22": 14.0, "23": 14.0, "24": 14.0, "25": 14.0, "26": 14.0, "27": 14.0, "28": 14.0, "29": 14.0, "30": 14.0, "31": 14.0, "32": 14.0, "33": 14.0, "34": 14.0, "35": 14.0, "36": 14.0, "37": 14.0, "38": 14.0, "39": 14.0, "40": 14.0, "41": 3.0, "42": 5.0, "43": 2.0, "44": 5.9, "45": 2.6, "46": 4.0, "47": 2.2, "48": 2.0, "49": 2.2, "50": 3.2, "51": 4.0, "52": 2.6, "53": 4.0, "54": 3.5, "55": 4.8, "56": 3.0, "57": 4.0, "58": 5.0, "59": 4.8, "60": 4.0, "61": 4.0, "62": 4.0, "63": 3.0, "64": 3.5, "65": 5.0, "66": 3.6, "67": 6.0, "68": 4.3, "69": 4.5, "70": 4.5, "71": 5.0, "72": 4.5, "73": 4.5, "74": 4.5, "75": 4.0, "76": 4.3, "77": 4.5, "78": 4.5};
const CLIP_FN = (n: number) => ({ src: staticFile(`broll/t13/${CLIPS[n]}.mp4`), len: LENS[n] ?? 10 });
setClips(CLIP_FN);

type Beat = { from: number; to: number; tag?: [number, string, boolean]; hard?: boolean; cut?: boolean; back: React.ReactNode; el: React.ReactNode };
const BEATS: Beat[] = [
  { from: 0.0, to: 4.14, back: (<><Stock6 n={41} dur={4.14} dim={0} graphics={false} />
<Stock6 n={42} from={1.78} dur={4.14} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.3}>Footage: Subway TV ad · 2008</Source6>
</>) },
  { from: 4.14, to: 12.54, back: (<><Stock6 n={44} dur={8.4} dim={0} graphics={false} /></>), el: (<>
<Evidence src="evidence/t13/nbc-38.png" size={[2880, 1800]} dur={8.4} frame="screen" marks={[{ x: 1596, y: 595, w: 148, h: 32, at: 3.56 }]} zoom={0.75} source="NBC NEWS · 2009" url="nbcnews.com" />
</>) },
  { from: 12.54, to: 14.68, back: null, el: (<>
<Drift><Center y={440}><BigNum at={0.1} size={230} color={C6.money} label="THE $5 FOOTLONG ALONE · BIGGER THAN ALL OF DOMINO'S">$3.8B</BigNum></Center><Source6 at={0.4}>NBC News / NPD Group · The Hustle</Source6></Drift>
</>) },
  { from: 14.68, to: 20.76, back: (<><Stock6 n={51} dur={6.08} dim={0} graphics={true} />
<Stock6 n={36} from={3.76} dur={6.08} dim={0} graphics={true} /></>), el: (<>
<Center x={1420} y={500}><PriceFlip13 at={3.76} w={520} steps={[{ price: "$5", year: "2008", at: 3.76 }, { price: "$14", year: "2024 · SOME CITIES", at: 4.2, hot: true }]} /></Center><Source6 at={0.3}>Footage: KOIN 6 · CBS News, Aug 2024 (Subway statement)</Source6>
</>) },
  { from: 20.76, to: 23.24, back: (<><Stock6 n={53} dur={2.48} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.3}>Footage: KOIN 6 News</Source6>
</>) },
  { from: 23.24, to: 30.48, back: (<><Stock6 n={22} dur={7.24} dim={0} graphics={true} />
<Stock6 n={68} from={4.14} dur={7.24} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={1.46} out={4.14} from="fade"><Plate6 at={1.46}><Label6 at={1.46} size={52} color={C6.loss}>−729 U.S. LOCATIONS · 2025</Label6></Plate6></In></Center><Center x={960} y={880}><In at={4.14} from="fade"><Plate6 at={4.14}><Label6 at={4.14} size={50} color={C6.accent}>10 YEARS IN A ROW</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Phillip Pessar · CC BY 2.0 (a closed Subway, Miami)</Source6>
</>) },
  { from: 30.48, to: 36.68, back: null, el: (<>
<Evidence src="evidence/t13/rb-profit-top.png" size={[2880, 1800]} dur={6.2} frame="screen" marks={[{ x: 236, y: 378, w: 1582, h: 206, at: 0.05 }]} zoom={0.7} source="RESTAURANT BUSINESS · MAY 2026" url="restaurantbusinessonline.com" />
</>) },
  { from: 36.68, to: 45.02, back: null, el: (<>
<Drift><Center y={420}><TagPair at={1.2} a={{ price: "$15M", year: "2023", sub: "PROFIT" }} b={{ price: "$689M", year: "2025", sub: "PROFIT", at: 3.1 }} note="45× MORE" noteAt={5.64} /></Center><Source6 at={0.4}>Subway franchise disclosure document via Restaurant Business</Source6></Drift>
</>) },
  { from: 45.02, to: 51.02, back: (<><Stock6 n={73} dur={6.0} dim={0} graphics={true} />
<Stock6 n={3} from={2.88} dur={6.0} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.15} out={2.88} from="fade"><Plate6 at={0.15}><Label6 at={0.15} size={42} color={C6.ink}>FEWER STORES · FEWER CUSTOMERS</Label6></Plate6></In></Center><Center x={960} y={880}><In at={2.88} out={4.1} from="fade"><Plate6 at={2.88}><Label6 at={2.88} size={52} color={C6.money}>WAY MORE MONEY</Label6></Plate6></In></Center><Center x={960} y={880}><In at={4.1} from="fade"><Plate6 at={4.1}><Label6 at={4.1} size={50} color={C6.accent}>SO WHO'S PAYING FOR IT?</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Andy's Retail Exploration (YouTube)</Source6>
</>) },
  { from: 51.02, to: 58.1, back: null, el: (<>
<Drift><Center y={500}><StampCard at={0.05} w={1000} stamps={[1.4, 1.4+0.25, 1.4+0.5]} freeAt={2.98} voidAt={4.86} /></Center></Drift>
</>) },
  { from: 58.1, to: 60.04, back: (<><Stock6 n={49} dur={1.94} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.2}>Footage: Subway ad · 2026</Source6>
</>) },
  { from: 60.04, to: 67.06, tag: [2, "Five Bucks", true], hard: true, back: (<><Stock6 n={14} dur={7.02} dim={0} graphics={true} />
<Stock6 n={8} from={4.62} dur={7.02} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={46} color={C6.ink}>MARCH 2008 · A RECESSION</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 67.06, to: 74.28, back: (<><Stock6 n={24} dur={7.22} dim={0} graphics={true} />
<Stock6 n={38} from={5.46} dur={7.22} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.2} out={4.58} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.ink}>MIAMI · A SUBWAY INSIDE A HOSPITAL</Label6></Plate6></In></Center><Center x={960} y={880}><In at={4.58} from="fade"><Plate6 at={4.58}><Label6 at={4.58} size={40} color={C6.accent}>STUART FRANKEL · FRANCHISE OWNER</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Phillip Pessar · CC BY 2.0 (a Subway in Miami)</Source6>
</>) },
  { from: 74.28, to: 78.3, back: null, el: (<>
<Evidence src="evidence/t13/hustle-top.png" size={[2880, 1800]} dur={4.02} frame="screen" marks={[{ x: 804, y: 594, w: 1175, h: 100, at: 0.05 }]} zoom={0.8} source="THE HUSTLE · HOW THE $5 FOOTLONG STARTED" url="thehustle.co" />
</>) },
  { from: 78.3, to: 83.8, back: (<><Stock6 n={43} dur={5.5} dim={0} graphics={false} />
<Stock6 n={51} from={1.62} dur={5.5} dim={0} graphics={false} /></>), el: (<>
<Center x={960} y={880}><In at={1.62} out={3.54} from="fade"><Plate6 at={1.62}><Label6 at={1.62} size={40} color={C6.ink}>CORPORATE: «A TERRIBLE IDEA»</Label6></Plate6></In></Center><Center x={960} y={880}><In at={3.54} from="fade"><Plate6 at={3.54}><Label6 at={3.54} size={44} color={C6.accent}>…THEN A TEST</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Subway TV ad · 2008 · KOIN 6</Source6>
</>) },
  { from: 83.8, to: 87.7, back: (<><Stock6 n={42} dur={3.9} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.3}>Footage: Subway TV ad · 2008</Source6>
</>) },
  { from: 87.7, to: 93.76, back: (<><Stock6 n={45} dur={6.06} dim={0} graphics={false} />
<Stock6 n={46} from={3.5} dur={6.06} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.3}>Footage: Subway TV ads · 2008–2010</Source6><Center x={960} y={150}><In at={1.66} from="fade"><Plate6 at={1.66}><Label6 at={1.66} size={40} color={C6.money}>TRAFFIC ↑ · SALES ↑</Label6></Plate6></In></Center>
</>) },
  { from: 93.76, to: 99.32, back: null, el: (<>
<Drift><Center y={460}><StampCard at={0.05} w={1000} stamps={[0.3, 0.55, 0.8]} freeAt={2.58} sub="ONE FOOTLONG · HALF FOR LUNCH, HALF FOR LATER" mark="$5" year="2008" title="FIVE BUCKS" /></Center><Center x={960} y={900}><In at={3.58} from="fade"><Plate6 at={3.58}><Label6 at={3.58} size={40} color={C6.accent}>THE PROMISE: $5, TWO MEALS</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 99.32, to: 104.76, back: (<><Stock6 n={63} dur={5.44} dim={0} graphics={false} />
<Stock6 n={64} from={4.4} dur={5.44} dim={0} graphics={false} /></>), el: (<>
<Center x={480} y={880}><In at={2.82} from="fade"><Plate6 at={2.82}><Label6 at={2.82} size={40} color={C6.loss}>MEAT ↑</Label6></Plate6></In></Center><Center x={800} y={880}><In at={3.5} from="fade"><Plate6 at={3.5}><Label6 at={3.5} size={40} color={C6.loss}>CHEESE ↑</Label6></Plate6></In></Center><Center x={1120} y={880}><In at={4.4} from="fade"><Plate6 at={4.4}><Label6 at={4.4} size={40} color={C6.loss}>RENT ↑</Label6></Plate6></In></Center><Center x={1440} y={880}><In at={5.12} from="fade"><Plate6 at={5.12}><Label6 at={5.12} size={40} color={C6.loss}>WAGES ↑</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: News24</Source6>
</>) },
  { from: 104.76, to: 110.78, back: (<><Stock6 n={58} dur={6.02} dim={0} graphics={false} />
<Stock6 n={57} from={5.04} dur={6.02} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.3}>Footage: CBS Philadelphia · 2017</Source6>
</>) },
  { from: 110.78, to: 118.32, back: (<><Stock6 n={46} dur={7.54} dim={0} graphics={false} />
<Stock6 n={56} from={5.66} dur={7.54} dim={0} graphics={false} /></>), el: (<>
<Center x={960} y={880}><In at={0.2} out={5.66} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.ink}>2017 · THE $5 DEAL IS BACK</Label6></Plate6></In></Center><Center x={960} y={880}><In at={5.66} from="fade"><Plate6 at={5.66}><Label6 at={5.66} size={46} color={C6.loss}>OWNERS: FURIOUS</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Subway TV ad · KOIN 6</Source6>
</>) },
  { from: 118.32, to: 121.18, back: (<><Stock6 n={54} dur={2.86} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.ink}>2018 · NO LONGER REQUIRED</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: KOIN 6 News</Source6>
</>) },
  { from: 121.18, to: 128.42, back: null, el: (<>
<Evidence src="evidence/t13/hustle-ftc.png" size={[2880, 1800]} dur={7.24} frame="screen" marks={[{ x: 804, y: 594, w: 1272, h: 104, at: 5.82 }]} zoom={0.9} source="THE HUSTLE · 2020" url="thehustle.co" />
</>) },
  { from: 128.42, to: 133.64, tag: [2, "Five Bucks", true], back: (<><Stock6 n={39} dur={5.22} dim={0} graphics={true} />
<Stock6 n={31} from={4.3} dur={5.22} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={2.56} from="fade"><Plate6 at={2.56}><Label6 at={2.56} size={42} color={C6.ink}>BY THEN, SUBWAY WAS EVERYWHERE</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: The Bushranger · John Phelan · CC BY-SA / CC BY (Florida, Georgia)</Source6>
</>) },
  { from: 133.64, to: 136.64, back: (<><Stock6 n={27} dur={3.0} dim={0} graphics={true} />
<Stock6 n={32} from={1.08} dur={3.0} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={1.08} from="fade"><Plate6 at={1.08}><Label6 at={1.08} size={40} color={C6.ink}>SOMETIMES TWO ON THE SAME STREET</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Rick Obst · The Bushranger · CC BY / CC BY-SA</Source6>
</>) },
  { from: 136.64, to: 139.84, back: null, el: (<>
<Drift><Center y={430}><TwoBars at={0.1} h={330} a={{ label: "SUBWAY · U.S.", value: "18,773", v: 18773, color: C6.money }} b={{ label: "McDONALD'S · U.S.", value: "~14,000", v: 14000, color: C6.blue, at: 2.28 }} /></Center><Source6 at={0.4}>Subway FDD 2026 · Restaurant Dive; McDonald's</Source6></Drift>
</>) },
  { from: 139.84, to: 148.16, back: (<><Stock6 n={26} dur={8.32} dim={0} graphics={true} />
<Stock6 n={33} from={3.32} dur={8.32} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={1.88} out={3.32} from="fade"><Plate6 at={1.88}><Label6 at={1.88} size={40} color={C6.money}>EVERY NEW STORE = A FEE + A ROYALTY</Label6></Plate6></In></Center><Center x={960} y={880}><In at={3.32} from="fade"><Plate6 at={3.32}><Label6 at={3.32} size={40} color={C6.loss}>…AND THE SAME CUSTOMERS, SPLIT</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Harrison Keely · John Phelan · CC BY 4.0</Source6>
</>) },
  { from: 148.16, to: 155.72, back: null, el: (<>
<Drift><Center y={500}><PriceFlip13 at={0.05} w={620} steps={[{ price: "$5", year: "2008", at: 0.05 }, { price: "$6", year: "2016", at: 0.6 }, { price: "$8", year: "", at: 1.36 }, { price: "$10", year: "", at: 1.36+0.6 }, { price: "$10–14", year: "2024 · BY CITY", at: 4.64, hot: true }]} /></Center><Source6 at={0.4}>NBC Connecticut · Aug 2024</Source6></Drift>
</>) },
  { from: 155.72, to: 160.56, back: (<><Stock6 n={76} dur={4.84} dim={0} graphics={true} />
<Stock6 n={77} from={2.1} dur={4.84} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.1} out={2.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={40} color={C6.ink}>SAME SANDWICH · SAME BREAD</Label6></Plate6></In></Center><Center x={960} y={880}><In at={3.28} from="fade"><Plate6 at={3.28}><Label6 at={3.28} size={52} color={C6.accent}>“TOASTED?”</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Milad POV (YouTube)</Source6>
</>) },
  { from: 160.56, to: 166.38, back: (<><Stock6 n={52} dur={5.82} dim={0} graphics={true} />
<Stock6 n={7} from={3.96} dur={5.82} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>Footage: KOIN 6 · ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 166.38, to: 170.26, back: (<><Stock6 n={5} dur={3.88} dim={0} graphics={true} />
<Stock6 n={16} from={2.22} dur={3.88} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={2.22} from="fade"><Plate6 at={2.22}><Label6 at={2.22} size={64} color={C6.loss}>$14.29</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 170.26, to: 175.4, back: (<><Stock6 n={68} dur={5.14} dim={0} graphics={true} />
<Stock6 n={66} from={3.72} dur={5.14} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={1.88} out={3.72} from="fade"><Plate6 at={1.88}><Label6 at={1.88} size={44} color={C6.ink}>SOMEWHERE ELSE</Label6></Plate6></In></Center><Center x={960} y={880}><In at={3.72} from="fade"><Plate6 at={3.72}><Label6 at={3.72} size={48} color={C6.accent}>…OR NOWHERE</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Andy's Retail Exploration (YouTube)</Source6>
</>) },
  { from: 175.4, to: 182.3, tag: [3, "Rightsizing", true], hard: true, back: null, el: (<>
<Drift><Center y={470}><StoreGrid at={0.1} from={54} to={38} goneAt={4.2} cols={14} cell={62} aLabel="2015 · ~27,000" bLabel="NOW · 18,773" note="EACH SQUARE = ~500 U.S. RESTAURANTS" /></Center><Source6 at={0.4}>Entrepreneur · QSR · Subway FDD</Source6></Drift>
</>) },
  { from: 182.3, to: 184.8, back: null, el: (<>
<Evidence src="evidence/t13/entre.png" size={[2880, 1800]} dur={2.5} frame="screen" marks={[{ x: 868, y: 482, w: 262, h: 48, at: 0.05 }]} zoom={0.9} inset={{ src: "evidence/t13/entre-top.png", size: [2880, 1800] }} source="ENTREPRENEUR · MAY 2026" url="entrepreneur.com" />
</>) },
  { from: 184.8, to: 195.2, back: (<><Stock6 n={75} dur={10.4} dim={0} graphics={true} />
<Stock6 n={23} from={6.37} dur={10.4} dim={0} graphics={true} /></>), el: (<>
<Center x={600} y={880}><In at={0.1} out={6.37} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={44} color={C6.ink}>2021: ~22,000</Label6></Plate6></In></Center><Center x={1320} y={880}><In at={5.2} out={6.37} from="fade"><Plate6 at={5.2}><Label6 at={5.2} size={44} color={C6.loss}>NOW: UNDER 19,000</Label6></Plate6></In></Center><Center x={960} y={880}><In at={6.37} from="fade"><Plate6 at={6.37}><Label6 at={6.37} size={48} color={C6.loss}>−631 IN 2024</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Andy's Retail Exploration · Photo: Phillip Pessar</Source6>
</>) },
  { from: 195.2, to: 197.7, back: (<><Stock6 n={53} dur={2.5} dim={0} graphics={false} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={52} color={C6.loss}>−729 IN 2025</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: KOIN 6 · Subway FDD</Source6>
</>) },
  { from: 197.7, to: 203.18, back: (<><Stock6 n={69} dur={5.48} dim={0} graphics={true} />
<Stock6 n={70} from={3.28} dur={5.48} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={3.28} from="fade"><Plate6 at={3.28}><Label6 at={3.28} size={42} color={C6.accent}>~800 MORE · «TEMPORARILY CLOSED»</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Andy's Retail Exploration (YouTube)</Source6>
</>) },
  { from: 203.18, to: 206.12, back: null, el: (<>
<Evidence src="evidence/t13/entre.png" size={[2880, 1800]} dur={2.94} frame="screen" marks={[{ x: 970, y: 594, w: 172, h: 48, at: 1.04 }]} zoom={1.1} source="ENTREPRENEUR · SUBWAY MANAGEMENT" url="entrepreneur.com" />
</>) },
  { from: 206.12, to: 210.14, back: (<><Stock6 n={74} dur={4.02} dim={0} graphics={true} /></>), el: (<>
<CorpSub at={0.1} corp="RIGHTSIZING" human="the customers stopped coming" /><Source6 at={0.3}>Footage: WallieB26 (YouTube)</Source6>
</>) },
  { from: 210.14, to: 214.34, back: null, el: (<>
<Evidence src="evidence/t13/fox5-499.png" size={[2880, 1800]} dur={4.2} frame="screen" marks={[{ x: 592, y: 638, w: 364, h: 48, at: 1.38 }]} zoom={0.9} inset={{ src: "evidence/t13/fox5-top.png", size: [2880, 1800] }} source="FOX 5 DC · MAY 2026" url="fox5dc.com" />
</>) },
  { from: 214.34, to: 215.48, back: (<><Stock6 n={35} dur={1.14} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={44} color={C6.ink}>SOUNDS LIKE GROWTH</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Ser Amantio di Nicolao · CC BY-SA 4.0</Source6>
</>) },
  { from: 215.48, to: 225.34, back: (<><Stock6 n={20} dur={9.86} dim={0} graphics={true} />
<Stock6 n={51} from={5.72} dur={9.86} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.1} out={5.72} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={36} color={C6.ink}>MORE THAN HALF: STORES THAT HAD ALREADY CLOSED</Label6></Plate6></In></Center><Center x={960} y={880}><In at={5.72} out={8.32} from="fade"><Plate6 at={5.72}><Label6 at={5.72} size={44} color={C6.ink}>SAME STORE · SAME SIGN</Label6></Plate6></In></Center><Center x={960} y={880}><In at={8.32} from="fade"><Plate6 at={8.32}><Label6 at={8.32} size={50} color={C6.accent}>NEW PRESS RELEASE</Label6></Plate6></In></Center><Source6 at={0.3}>Fox Business (Subway FDD) · Footage: KOIN 6</Source6>
</>) },
  { from: 225.34, to: 233.78, back: (<><Stock6 n={56} dur={8.44} dim={0} graphics={true} />
<Stock6 n={66} from={5.4} dur={8.44} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={1.84} out={5.4} from="fade"><Plate6 at={1.84}><Label6 at={1.84} size={44} color={C6.money}>AVERAGE STORE: ~$500,000 A YEAR</Label6></Plate6></In></Center><Center x={960} y={880}><In at={5.4} from="fade"><Plate6 at={5.4}><Label6 at={5.4} size={42} color={C6.ink}>BEFORE RENT · WAGES · BREAD</Label6></Plate6></In></Center><Source6 at={0.3}>Circana 2026 via Fox Business</Source6>
</>) },
  { from: 233.78, to: 240.36, back: null, el: (<>
<Drift><Center y={440}><BigNum at={0.1} size={230} color={C6.accent} label="ROYALTY · OFF THE TOP OF EVERY SALE">8–10%</BigNum></Center></Drift>
</>) },
  { from: 240.36, to: 243.06, back: (<><Stock6 n={62} dur={2.7} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={38} color={C6.accent}>EVERY SANDWICH · EVERY COOKIE → CORPORATE</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: News24</Source6>
</>) },
  { from: 243.06, to: 253.7, back: (<><Stock6 n={71} dur={10.64} dim={0} graphics={true} />
<Stock6 n={40} from={3.12} dur={10.64} dim={0} graphics={true} /></>), el: (<>
<Subscribe6 at={5.22} /><Center x={960} y={880}><In at={5.76} from="fade"><Plate6 at={5.76}><Label6 at={5.76} size={40} color={C6.accent}>A NEW GREEDY CHAIN EVERY WEEK</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Andy's Retail Exploration (YouTube)</Source6>
</>) },
  { from: 253.7, to: 260.18, tag: [4, "Follow the Money", true], hard: true, back: (<><Stock6 n={59} dur={6.48} dim={0} graphics={false} />
<Stock6 n={28} from={4.96} dur={6.48} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.3}>Footage: CBS Evening News</Source6><Center x={960} y={150}><In at={0.4} from="fade"><Plate6 at={0.4}><Label6 at={0.4} size={36} color={C6.accent}>1965 → 2024 · THE FAMILY SELLS</Label6></Plate6></In></Center>
</>) },
  { from: 260.18, to: 268.41, back: (<><Stock6 n={61} dur={8.23} dim={0} graphics={false} />
<Stock6 n={60} from={3.62} dur={8.23} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.3}>Footage: News24 · CBS Evening News</Source6><Center x={960} y={150}><In at={5.28} from="fade"><Plate6 at={5.28}><Label6 at={5.28} size={36} color={C6.accent}>ROARK CAPITAL · ~$9.6 BILLION (REPORTED)</Label6></Plate6></In></Center>
</>) },
  { from: 268.41, to: 276.22, back: null, el: (<>
<Drift><Center x={960} y={250}><In at={0.05} from="fade"><Plate6 at={0.05}><Label6 at={0.05} size={36} color={C6.mint}>ROARK CAPITAL ALREADY BACKS</Label6></Plate6></In></Center><Center x={560} y={420}><In at={1.03} from="fade"><Plate6 at={1.03}><Label6 at={1.03} size={52} color={C6.ink}>ARBY'S</Label6></Plate6></In></Center><Center x={1300} y={420}><In at={1.85} from="fade"><Plate6 at={1.85}><Label6 at={1.85} size={52} color={C6.ink}>BUFFALO WILD WINGS</Label6></Plate6></In></Center><Center x={480} y={600}><In at={3.09} from="fade"><Plate6 at={3.09}><Label6 at={3.09} size={52} color={C6.ink}>DUNKIN'</Label6></Plate6></In></Center><Center x={960} y={600}><In at={3.69} from="fade"><Plate6 at={3.69}><Label6 at={3.69} size={52} color={C6.ink}>JIMMY JOHN'S</Label6></Plate6></In></Center><Center x={1440} y={600}><In at={4.81} from="fade"><Plate6 at={4.81}><Label6 at={4.81} size={52} color={C6.ink}>SONIC</Label6></Plate6></In></Center><Center x={960} y={820}><In at={6.03} from="fade"><Plate6 at={6.03}><Label6 at={6.03} size={46} color={C6.accent}>NOT THEIR FIRST SANDWICH</Label6></Plate6></In></Center><Source6 at={0.4}>Nation's Restaurant News</Source6></Drift>
</>) },
  { from: 276.22, to: 284.18, back: (<><Stock6 n={11} dur={7.96} dim={0} graphics={true} />
<Stock6 n={13} from={4.78} dur={7.96} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={3.84} out={4.78} from="fade"><Plate6 at={3.84}><Label6 at={3.84} size={42} color={C6.ink}>PART OF THE PRICE: BORROWED</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 284.18, to: 288.14, back: (<><Stock6 n={62} dur={3.96} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.72} from="fade"><Plate6 at={0.72}><Label6 at={0.72} size={46} color={C6.accent}>SECURED BY: FUTURE ROYALTIES</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: News24</Source6>
</>) },
  { from: 288.14, to: 293.2, back: (<><Stock6 n={54} dur={5.06} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.ink}>KEEP THAT IN MIND</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: KOIN 6</Source6>
</>) },
  { from: 293.2, to: 297.92, back: (<><Stock6 n={64} dur={4.72} dim={0} graphics={true} />
<Stock6 n={78} from={2.9} dur={4.72} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.accent}>THE STORES PAY OFF THE PURCHASE</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: News24 · Milad POV</Source6>
</>) },
  { from: 297.92, to: 306.7, back: (<><Stock6 n={23} dur={8.78} dim={0} graphics={true} />
<Stock6 n={73} from={7.78} dur={8.78} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={44} color={C6.ink}>$9.6B FOR A CHAIN THAT SHRINKS?</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Phillip Pessar · Footage: WallieB26</Source6>
</>) },
  { from: 306.7, to: 315.96, back: null, el: (<>
<Drift><Center y={470}><RevProfit at={0.1} bAt={999} h={430} /></Center><Source6 at={0.4}>Subway FDD via Restaurant Business</Source6></Drift>
</>) },
  { from: 315.96, to: 324.98, back: null, el: (<>
<Drift><Center y={470}><RevProfit at={-5} bAt={3.42} h={430} /></Center><Source6 at={0.4}>Subway FDD via Restaurant Business</Source6></Drift>
</>) },
  { from: 324.98, to: 330.0, back: (<><Stock6 n={12} dur={5.02} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={44} color={C6.accent}>LESS IN · 45× MORE KEPT · HOW?</Label6></Plate6></In></Center>
</>) },
  { from: 330.0, to: 339.32, back: (<><Stock6 n={10} dur={9.32} dim={0} graphics={true} />
<Stock6 n={4} from={4.8} dur={9.32} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={2.6} out={4.8} from="fade"><Plate6 at={2.6}><Label6 at={2.6} size={56} color={C6.accent}>VENDOR REBATES</Label6></Plate6></In></Center><Center x={960} y={880}><In at={4.8} from="fade"><Plate6 at={4.8}><Label6 at={4.8} size={36} color={C6.ink}>SUPPLIERS PAY SUBWAY · TO SELL TO THE STORES</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 339.32, to: 349.24, back: null, el: (<>
<Drift><Center y={470}><MoneyStacks at={2.1} H={470} a={{ label: "2021", value: "$44.7M", h: 0.33 }} b={{ label: "2025", value: "$136.5M", h: 1, at: 5.98, sub: "TRIPLED" }} /></Center><Source6 at={0.4}>Subway FDD via Restaurant Business</Source6></Drift>
</>) },
  { from: 349.24, to: 359.64, back: (<><Stock6 n={63} dur={10.4} dim={0} graphics={true} />
<Stock6 n={67} from={5.42} dur={10.4} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.3} out={5.42} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={36} color={C6.ink}>THE STORES BUY THE BREAD, THE MEAT, THE CHEESE</Label6></Plate6></In></Center><Center x={960} y={880}><In at={5.42} from="fade"><Plate6 at={5.42}><Label6 at={5.42} size={40} color={C6.accent}>BIGGER REBATE → THE STORE PAYS IT?</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: News24 · CBS19 · our view</Source6>
</>) },
  { from: 359.64, to: 364.4, back: (<><Stock6 n={78} dur={4.76} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={3.28} from="fade"><Plate6 at={3.28}><Label6 at={3.28} size={60} color={C6.accent}>YOUR SANDWICH</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Milad POV (YouTube)</Source6>
</>) },
  { from: 364.4, to: 374.26, back: (<><Stock6 n={60} dur={9.86} dim={0} graphics={false} />
<Stock6 n={13} from={7.4} dur={9.86} dim={0} graphics={false} /></>), el: (<>
<div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 270, background: "linear-gradient(180deg, rgba(4,30,38,0) 0%, rgba(4,30,38,.96) 28%, #04202a 100%)" }} /><Center x={960} y={900}><In at={4.32} out={7.4} from="fade"><Plate6 at={4.32}><Label6 at={4.32} size={52} color={C6.loss}>$5.7 BILLION OF DEBT · END OF 2025</Label6></Plate6></In></Center><Center x={960} y={900}><In at={7.4} from="fade"><Plate6 at={7.4}><Label6 at={7.4} size={42} color={C6.accent}>DEBT IT DIDN'T HAVE BEFORE THE SALE</Label6></Plate6></In></Center><Source6 at={0.3}>Subway FDD via Restaurant Business · Footage: CBS Evening News</Source6>
</>) },
  { from: 374.26, to: 381.18, back: null, el: (<>
<Drift><Center x={960} y={150}><In at={0.05} from="fade"><Plate6 at={0.05}><Label6 at={0.05} size={36} color={C6.mint}>PUT IT TOGETHER</Label6></Plate6></In></Center><Center y={500}><ThreeArrows items={[{ label: "CORPORATE PROFIT", up: true, at: 1.26 }, { label: "STORES", up: false, at: 3.04 }, { label: "YOUR FOOTLONG", up: true, at: 4.92, color: C6.loss }]} /></Center></Drift>
</>) },
  { from: 381.18, to: 386.58, back: (<><Stock6 n={3} dur={5.4} dim={0} graphics={true} />
<Stock6 n={56} from={1.24} dur={5.4} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.1} out={1.24} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={46} color={C6.ink}>SOMEBODY'S WINNING</Label6></Plate6></In></Center><Center x={960} y={880}><In at={1.24} out={3.02} from="fade"><Plate6 at={1.24}><Label6 at={1.24} size={40} color={C6.ink}>NOT THE GUY MAKING YOUR SANDWICH</Label6></Plate6></In></Center><Center x={960} y={880}><In at={3.02} from="fade"><Plate6 at={3.02}><Label6 at={3.02} size={56} color={C6.accent}>AND NOT YOU</Label6></Plate6></In></Center><Source6 at={1.24}>Footage: KOIN 6</Source6>
</>) },
  { from: 386.58, to: 393.92, tag: [5, "The Free Sandwich", true], hard: true, back: (<><Stock6 n={40} dur={7.34} dim={0} graphics={true} />
<Stock6 n={47} from={5.2} dur={7.34} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>Footage: Subway ad · 2026</Source6><Center x={960} y={150}><In at={5.2} from="fade"><Plate6 at={5.2}><Label6 at={5.2} size={38} color={C6.accent}>DECEMBER 2025 · SUB CLUB IS BACK</Label6></Plate6></In></Center>
</>) },
  { from: 393.92, to: 397.8, back: (<><Stock6 n={29} dur={3.88} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={44} color={C6.ink}>GONE FOR ~20 YEARS</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: John Margolies · Library of Congress · 2004</Source6>
</>) },
  { from: 397.8, to: 404.98, back: null, el: (<>
<Drift><Center y={480}><StampCard at={0.05} w={1050} stamps={[1.4, 1.4+0.3, 1.4+0.6]} freeAt={2.72} /></Center><Center x={960} y={930}><In at={4.12} from="fade"><Plate6 at={4.12}><Label6 at={4.12} size={36} color={C6.accent}>FOR ONCE, SUBWAY GAVE SOMETHING BACK</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 404.98, to: 406.24, back: (<><Stock6 n={49} dur={1.26} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.2}>Footage: Subway ad · 2026</Source6>
</>) },
  { from: 406.24, to: 417.3, back: (<><Stock6 n={17} dur={11.06} dim={0} graphics={true} />
<Stock6 n={46} from={7.78} dur={11.06} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.1} out={5.08} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={38} color={C6.ink}>A SUB CLUB MEMBER ON REDDIT DID THE MATH</Label6></Plate6></In></Center><Center x={960} y={880}><In at={5.08} out={7.78} from="fade"><Plate6 at={5.08}><Label6 at={5.08} size={56} color={C6.money}>~$7 PER FOOTLONG</Label6></Plate6></In></Center><Center x={960} y={880}><In at={7.78} from="fade"><Plate6 at={7.78}><Label6 at={7.78} size={48} color={C6.accent}>NOT $5 · BUT CLOSE</Label6></Plate6></In></Center><Source6 at={0.3}>r/subway (paraphrased) · Footage: Subway TV ad 2010</Source6>
</>) },
  { from: 417.3, to: 421.24, back: (<><Stock6 n={72} dur={3.94} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.3} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={36} color={C6.ink}>AN OLD $5 FOOTLONG STICKER · A CLOSED SUBWAY</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Andy's Retail Exploration (YouTube)</Source6>
</>) },
  { from: 421.24, to: 427.4, back: null, el: (<>
<Evidence src="evidence/t13/rbp-top.png" size={[2880, 1800]} dur={6.16} frame="screen" marks={[{ x: 966, y: 499, w: 128, h: 42, at: 4.8 }]} zoom={0.75} source="RESTAURANT BUSINESS · JAN 2026" url="restaurantbusinessonline.com" /><Center x={960} y={960}><In at={2.9} from="fade"><Plate6 at={2.9}><Label6 at={2.9} size={38} color={C6.accent}>FRANCHISEES OF 5,000+ RESTAURANTS · A PETITION</Label6></Plate6></In></Center>
</>) },
  { from: 427.4, to: 430.68, back: null, el: (<>
<Evidence src="evidence/t13/rbl-suicide.png" size={[2880, 1800]} dur={3.28} frame="screen" marks={[{ x: 1396, y: 1491, w: 120, h: 24, at: 1.86 }]} zoom={0.9} inset={{ src: "evidence/t13/rbl-top.png", size: [2880, 1800] }} source="RESTAURANT BUSINESS · 2026" url="restaurantbusinessonline.com" />
</>) },
  { from: 430.68, to: 435.76, back: null, el: (<>
<Evidence src="evidence/t13/rbl-suicide.png" size={[2880, 1800]} dur={5.08} frame="screen" marks={[{ x: 1490, y: 551, w: 274, h: 42, at: 3.0 }]} zoom={1.0} source="RESTAURANT BUSINESS · A FRANCHISEE" url="restaurantbusinessonline.com" />
</>) },
  { from: 435.76, to: 443.86, back: (<><Stock6 n={48} dur={8.1} dim={0} graphics={false} />
<Stock6 n={15} from={2.82} dur={8.1} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.3}>Footage: Subway ad · 2026</Source6><Center x={960} y={880}><In at={2.82} from="fade"><Plate6 at={2.82}><Label6 at={2.82} size={42} color={C6.ink}>~2 MONTHS AFTER THE RELAUNCH</Label6></Plate6></In></Center>
</>) },
  { from: 443.86, to: 445.74, back: null, el: (<>
<Drift><Center y={470}><StampCard at={0.05} w={1050} stamps={[0.05, 0.05, 0.05]} freeAt={0.05} voidAt={1.22} /></Center><Center x={960} y={930}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={44} color={C6.loss}>APRIL 1, 2026</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 445.74, to: 453.42, back: null, el: (<>
<Evidence src="evidence/t13/ktvu-points.png" size={[2880, 1800]} dur={7.68} frame="screen" marks={[{ x: 976, y: 598, w: 530, h: 48, at: 4.3 }]} zoom={0.9} inset={{ src: "evidence/t13/ktvu-top.png", size: [2880, 1800] }} source="KTVU FOX 2 · FEB 2026" url="ktvu.com" />
</>) },
  { from: 453.42, to: 467.1, back: null, el: (<>
<Drift><Center x={960} y={120}><In at={0.05} from="fade"><Plate6 at={0.05}><Label6 at={0.05} size={34} color={C6.mint}>LET'S DO THE MATH</Label6></Plate6></In></Center><Center y={500}><RewardMath at={0.4} bAt={6.92} noteAt={10.86} /></Center></Drift>
</>) },
  { from: 467.1, to: 476.14, back: null, el: (<>
<Evidence src="evidence/t13/ktvu-quotes.png" size={[2880, 1800]} dur={9.04} frame="screen" marks={[{ x: 772, y: 638, w: 294, h: 48, at: 2.48 }, { x: 1134, y: 1366, w: 430, h: 48, at: 6.96 }]} zoom={0.9} inset={{ src: "evidence/t13/ktvu-top.png", size: [2880, 1800] }} source="KTVU FOX 2 · POSTS ON X" url="ktvu.com" />
</>) },
  { from: 476.14, to: 478.9, back: (<><Stock6 n={52} dur={2.76} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.ink}>“I JUST STARTED COMING BACK”</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: KOIN 6</Source6>
</>) },
  { from: 478.9, to: 485.66, back: null, el: (<>
<Evidence src="evidence/t13/ktvu-bankrupt.png" size={[2880, 1800]} dur={6.76} frame="screen" marks={[{ x: 700, y: 638, w: 344, h: 48, at: 2.06 }]} zoom={1.0} source="KTVU FOX 2 · A POST ON X" url="ktvu.com" />
</>) },
  { from: 485.66, to: 494.3, back: (<><Stock6 n={42} dur={8.64} dim={0} graphics={false} />
<Stock6 n={55} from={5.74} dur={8.64} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.3}>Footage: Subway TV ad · 2008 · KOIN 6</Source6><Center x={960} y={880}><In at={5.74} from="fade"><Plate6 at={5.74}><Label6 at={5.74} size={42} color={C6.accent}>$5 → TAKEN AWAY → UP TO $14</Label6></Plate6></In></Center>
</>) },
  { from: 494.3, to: 501.44, back: (<><Stock6 n={47} dur={7.14} dim={0} graphics={false} />
<Stock6 n={75} from={5.0} dur={7.14} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.3}>Footage: Subway ad · Andy's Retail Exploration</Source6><Center x={960} y={880}><In at={5.7} from="fade"><Plate6 at={5.7}><Label6 at={5.7} size={50} color={C6.loss}>…«TOO GENEROUS»</Label6></Plate6></In></Center>
</>) },
  { from: 501.44, to: 509.24, back: (<><Stock6 n={69} dur={7.8} dim={0} graphics={true} />
<Stock6 n={74} from={3.92} dur={7.8} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={3.92} from="fade"><Plate6 at={3.92}><Label6 at={3.92} size={36} color={C6.accent}>IT KEEPS CHECKING HOW MUCH YOU'LL PUT UP WITH</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Andy's Retail Exploration · WallieB26</Source6>
</>) },
  { from: 509.24, to: 515.88, tag: [6, "Don't Pay the Board", true], hard: true, back: (<><Stock6 n={55} dur={6.64} dim={0} graphics={false} />
<Stock6 n={17} from={4.36} dur={6.64} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.3}>Footage: KOIN 6</Source6><Center x={960} y={880}><In at={4.36} from="fade"><Plate6 at={4.36}><Label6 at={4.36} size={40} color={C6.accent}>THE DEALS AREN'T ON THE MENU BOARD</Label6></Plate6></In></Center>
</>) },
  { from: 515.88, to: 522.44, back: (<><Stock6 n={50} dur={6.56} dim={0} graphics={false} />
<Stock6 n={48} from={2.76} dur={6.56} dim={0} graphics={false} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={2.76} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={40} color={C6.accent}>$6.99 FOOTLONG CODES</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.76} from="fade"><Plate6 at={2.76}><Label6 at={2.76} size={40} color={C6.accent}>BOGO FOOTLONGS · TWICE IN 2026</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Subway ads · 2024–2026</Source6>
</>) },
  { from: 522.44, to: 525.94, back: (<><Stock6 n={65} dur={3.5} dim={0} graphics={false} /></>), el: (<>
<Center x={960} y={150}><In at={1.06} from="fade"><Plate6 at={1.06}><Label6 at={1.06} size={44} color={C6.accent}>15 ITEMS UNDER $5</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: CBS19</Source6>
</>) },
  { from: 525.94, to: 535.96, back: null, el: (<>
<Drift><Center y={540}><div style={{ scale: "1.4" }}><Checklist w={1000} items={[{ text: "Never pay the menu board price", at: 1.76 }, { text: "Open the app before you order", at: 4.24 }, { text: "No deal today? Wait a week", at: 7.6 }]} /></div></Center><Center x={960} y={150}><In at={0.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={36} color={C6.accent}>THE RULE</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 535.96, to: 541.58, back: (<><Stock6 n={50} dur={5.62} dim={0} graphics={false} /></>), el: (<>
<div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 270, background: "linear-gradient(180deg, rgba(4,30,38,0) 0%, rgba(4,30,38,.96) 28%, #04202a 100%)" }} /><Center x={960} y={900}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.accent}>APP / ONLINE ONLY · PARTICIPATING STORES</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Subway ad · fine print: Subway newsroom</Source6>
</>) },
  { from: 541.58, to: 547.38, back: (<><Stock6 n={6} dur={5.8} dim={0} graphics={true} />
<Stock6 n={54} from={2.46} dur={5.8} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={0.1} out={2.46} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={42} color={C6.ink}>CHECK BEFORE THE COUNTER</Label6></Plate6></In></Center><Center x={960} y={880}><In at={2.46} from="fade"><Plate6 at={2.46}><Label6 at={2.46} size={36} color={C6.accent}>WON'T HONOR IT? THAT TELLS YOU SOMETHING</Label6></Plate6></In></Center><Source6 at={2.46}>Footage: KOIN 6</Source6>
</>) },
  { from: 547.38, to: 554.36, back: (<><Stock6 n={77} dur={6.98} dim={0} graphics={true} />
<Stock6 n={58} from={5.4} dur={6.98} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={880}><In at={1.9} out={5.4} from="fade"><Plate6 at={1.9}><Label6 at={1.9} size={52} color={C6.accent}>“TOASTED?”</Label6></Plate6></In></Center><Center x={960} y={880}><In at={5.4} from="fade"><Plate6 at={5.4}><Label6 at={5.4} size={44} color={C6.ink}>YOU KNOW WHAT YOU'RE PAYING</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Milad POV · CBS Philadelphia</Source6>
</>) },
  { from: 554.36, to: 560.18, back: (<><Stock6 n={42} dur={5.82} dim={0} graphics={false} />
<Stock6 n={55} from={3.62} dur={5.82} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.3}>Footage: Subway TV ad · 2008 · KOIN 6</Source6>
</>) },
  { from: 560.18, to: 566.2, back: (<><Stock6 n={25} dur={6.02} dim={0} graphics={true} />
<Stock6 n={37} from={3.2} dur={6.02} dim={0} graphics={true} /></>), el: (<>
<Subscribe6 at={3.2} /><Center x={960} y={880}><In at={1.62} from="fade"><Plate6 at={1.62}><Label6 at={1.62} size={40} color={C6.accent}>A NEW GREEDY CHAIN EVERY WEEK</Label6></Plate6></In></Center><Source6 at={0.3}>Photo: Michael Rivera · CC BY-SA 4.0</Source6>
</>) },
  { from: 566.2, to: 574.04, back: null, el: (<>
<Drift><Center y={470}><PriceFlip13 at={0.05} w={620} steps={[{ price: "$5", year: "2008", at: 0.05 }, { price: "$14", year: "SOME CITIES · NOW", at: 3.9, hot: true }]} /></Center><Center x={960} y={930}><In at={6.08} from="fade"><Plate6 at={6.08}><Label6 at={6.08} size={42} color={C6.accent}>NOW YOU KNOW THE TRICK</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 574.04, to: 582.84, back: null, el: (<>
<Drift><Center y={440}><Words text="What's the most you've ever paid for a Subway sandwich?" at={0.1} size={88} maxW={1500} hl={["most", "Subway"]} /></Center><Center x={960} y={740}><In at={2.46} from="fade"><Plate6 at={2.46}><Label6 at={2.46} size={40} color={C6.accent}>TELL ME IN THE COMMENTS ↓</Label6></Plate6></In></Center></Drift>
</>) },
];

// звуковые эффекты — только на смысловые события (секунды ролика)
const SFX: [number, string, number][] = [[7.7, "t02-paper", 0.3], [12.64, "impact", 0.3], [18.88, "ep06-kaching", 0.3], [24.7, "ep06-stamp", 0.3], [30.53, "t02-paper", 0.3], [37.88, "ep06-counter", 0.3], [39.78, "impact", 0.35], [47.9, "ep06-pop", 0.25], [52.42, "ep06-pop", 0.2], [55.88, "ep06-stamp", 0.4], [60.09, "ep06-whoosh", 0.2], [74.33, "t02-paper", 0.3], [76.6, "ep06-pop", 0.25], [81.84, "ep06-pop", 0.2], [89.36, "ep06-pop", 0.2], [90.38, "ep06-pop", 0.2], [96.34, "ding", 0.25], [102.14, "ep06-pop", 0.2], [102.82, "ep06-pop", 0.2], [103.72, "ep06-pop", 0.2], [104.44, "ep06-pop", 0.2], [116.44, "ep06-stamp", 0.3], [121.23, "t02-paper", 0.3], [127.0, "ep06-stamp", 0.3], [138.92, "impact", 0.3], [141.72, "ep06-coin", 0.25], [148.36, "ep06-kaching", 0.2], [149.52, "ep06-kaching", 0.2], [152.8, "ep06-kaching", 0.3], [168.6, "ep06-kaching", 0.25], [175.45, "ep06-whoosh", 0.2], [179.6, "ep06-stamp", 0.3], [182.35, "t02-paper", 0.3], [190.0, "ep06-counter", 0.3], [195.25, "t02-paper", 0.3], [203.23, "t02-paper", 0.3], [204.22, "ep06-pop", 0.25], [207.9, "ding", 0.3], [210.19, "t02-paper", 0.3], [223.8, "ep06-stamp", 0.35], [227.18, "ep06-coin", 0.3], [233.83, "t02-paper", 0.3], [237.34, "ep06-coin", 0.25], [240.46, "ep06-coin", 0.2], [241.62, "ep06-coin", 0.2], [248.28, "ding", 0.3], [253.75, "ep06-whoosh", 0.2], [265.46, "ep06-counter", 0.3], [269.44, "ep06-pop", 0.2], [270.26, "ep06-pop", 0.2], [271.5, "ep06-pop", 0.2], [272.1, "ep06-pop", 0.2], [273.22, "ep06-pop", 0.2], [284.9, "ep06-stamp", 0.3], [311.02, "ep06-counter", 0.3], [322.32, "impact", 0.35], [325.03, "t02-paper", 0.3], [332.6, "ep06-pop", 0.25], [341.42, "ep06-coin", 0.3], [345.3, "impact", 0.35], [347.96, "ding", 0.3], [362.92, "ep06-stamp", 0.35], [368.72, "impact", 0.35], [375.52, "ep06-pop", 0.25], [377.3, "ep06-pop", 0.25], [379.18, "ep06-pop", 0.25], [386.63, "ep06-whoosh", 0.2], [399.2, "ep06-pop", 0.2], [399.5, "ep06-pop", 0.2], [399.8, "ep06-pop", 0.2], [400.52, "ding", 0.3], [406.44, "ep06-pop", 0.25], [411.32, "ep06-kaching", 0.3], [421.29, "t02-paper", 0.3], [427.45, "t02-paper", 0.3], [429.26, "ep06-stamp", 0.3], [430.73, "t02-paper", 0.3], [433.68, "impact", 0.35], [445.08, "ep06-stamp", 0.4], [445.79, "t02-paper", 0.3], [451.32, "ep06-coin", 0.3], [460.34, "ep06-kaching", 0.25], [464.28, "impact", 0.35], [467.15, "t02-paper", 0.3], [474.06, "ep06-pop", 0.25], [478.95, "t02-paper", 0.3], [480.96, "ding", 0.3], [492.52, "ep06-kaching", 0.25], [500.0, "ep06-stamp", 0.3], [509.29, "ep06-whoosh", 0.2], [515.98, "ep06-pop", 0.25], [518.64, "ep06-pop", 0.25], [523.5, "ding", 0.25], [527.7, "ep06-stamp", 0.3], [530.18, "ding", 0.25], [533.54, "ding", 0.25], [536.01, "t02-paper", 0.3], [552.78, "ding", 0.3], [563.38, "ding", 0.3], [570.92, "ep06-stamp", 0.35], [576.5, "ding", 0.3]];

export const T13Subway: React.FC = () => {
  const { fps } = useVideoConfig();
  setClips(CLIP_FN); // свой набор стоков при каждом рендере: в общем Root последним грузится чужой ролик
  return (
    <AbsoluteFill translate="no" className="notranslate" style={{ backgroundColor: C6.bgDeep }}>
      <Bg6 />
      <Audio src={staticFile("audio/t13-voiceover.mp3")} volume={0.9} />
      <Sequence from={0} durationInFrames={1819}><Audio src={staticFile("audio/t03/music-c0-open.mp3")} volume={(f) => 0.075 * interpolate(f, [0, 30, 1789, 1819], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={1783} durationInFrames={3497}><Audio src={staticFile("audio/t02/music-c4-history.mp3")} volume={(f) => 0.08 * interpolate(f, [0, 30, 3467, 3497], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={5244} durationInFrames={2385}><Audio src={staticFile("audio/t08/night-falls.mp3")} volume={(f) => 0.075 * interpolate(f, [0, 30, 2355, 2385], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={7593} durationInFrames={4022}><Audio src={staticFile("audio/t08/system-corruption.mp3")} volume={(f) => 0.075 * interpolate(f, [0, 30, 3992, 4022], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={11579} durationInFrames={3716}><Audio src={staticFile("audio/t08/shady-guise.mp3")} volume={(f) => 0.075 * interpolate(f, [0, 30, 3686, 3716], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={15259} durationInFrames={2226}><Audio src={staticFile("audio/t07/music-c5-how.mp3")} volume={(f) => 0.08 * interpolate(f, [0, 30, 2196, 2226], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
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
