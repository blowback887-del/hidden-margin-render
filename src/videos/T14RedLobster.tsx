import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig, interpolate } from "remotion";
import { Bg6, BigNum, Bug6, C6, Center, ChapterTag, In, Label6, NameCard6, Row, Scene6, setClips, Source6, Stamp, Stock6, Subscribe6, Plate6, Words } from "../brand/hm6";
import { LiveClip, LotCard, RentMeter, AllegBadge, ThreeSigns, PaperQuote } from "../brand/t14";
import { TagPair } from "../brand/t12";
import { Drift } from "../brand/t03";
import { Evidence, ArchiveFx } from "../brand/evidence";

// ===================================================================
// T14RedLobster — сгенерировано cloud/gen/build.py из плана cloud/gen/t14.py и пословной расшифровки.
// Не править руками: правки — в плане сцен, потом заново build.py.
// ===================================================================
export const T14REDLOBSTER_DURATION_SEC = 595.34;
const CLIPS: Record<number, string> = {"1": "01-s-sold-sign", "2": "02-s-grandma-porch", "3": "03-s-keys", "4": "04-s-signing", "5": "05-s-nyse", "6": "06-s-wallst", "7": "07-s-fryer", "8": "08-s-lobster-tank", "9": "09-s-surf-turf", "10": "10-s-waiter", "11": "11-s-birthday", "12": "12-s-counting-money", "13": "13-s-office-night", "14": "14-live-sign-pole", "15": "15-live-door-closed", "16": "16-live-sign-close", "17": "17-live-lockbox", "18": "18-live-maps-closed", "19": "19-live-dennys", "20": "20-live-roof-sign", "21": "21-live-dumpster-ny", "22": "22-live-wisn-dumpster", "23": "23-live-wisn-ext", "24": "24-live-wisn-sign", "25": "25-live-wisn-doors", "26": "26-live-wisn-letters", "27": "27-live-wisn-laptop", "28": "28-live-wisn-lots", "29": "29-live-wgrz-ext", "30": "30-live-wgrz-sign", "31": "31-live-wgrz-truck", "32": "32-live-wgrz-decor", "33": "33-live-kwwl-ext", "34": "34-live-kwwl-logo", "35": "35-live-kwwl-doors", "36": "36-live-ad77-ext", "37": "37-live-ad77-inside", "38": "38-live-ad77-family", "39": "39-live-ad77-kid", "40": "40-live-ad77-food", "41": "41-live-ad77-end", "42": "42-live-ad77b-oldman", "43": "43-live-ad77b-family", "44": "44-live-ad77b-kid", "45": "45-live-ad77b-man", "46": "46-live-ad77b-woman", "47": "47-live-ad77b-logo", "48": "48-live-ad79-food", "49": "49-live-ad79-plate", "50": "50-live-ad79-end", "51": "51-live-lk-arch1", "52": "52-live-lk-founders", "53": "53-live-lk-arch2", "54": "54-live-lk-sign", "55": "55-live-tk-aerial", "56": "56-live-ad23-20", "57": "57-live-ad23-end", "58": "58-live-adbd-title", "59": "59-live-adbd-shrimp", "60": "60-live-ad26-title", "61": "61-live-ad26-gimme", "62": "62-live-adsf-back", "63": "63-live-adsf-fried", "64": "64-live-wsj-ext", "65": "65-live-wsj-hiring", "66": "66-live-wsj-timessq", "67": "67-live-wsj-thaiceo", "68": "68-live-wsj-factory", "69": "69-live-wsj-fryer", "70": "70-live-wsj-ues", "71": "71-live-cnn-ext", "72": "72-live-cnn-ceo-walk", "73": "73-live-cnn-kitchen", "74": "74-live-cnn-surfturf", "75": "75-live-cnn-seafood", "76": "76-live-cnn-ceo", "77": "77-live-fox31-ext", "78": "78-live-fox31-ext2", "79": "79-live-fox31-hours", "80": "80-live-fox31-sign", "81": "81-live-ie-plates", "82": "82-live-ie-tsq", "83": "83-live-ie-reporter", "84": "84-live-yacht-ext", "85": "85-live-yacht-menu", "86": "86-live-yacht-eat", "87": "87-live-yacht-shrimp", "88": "88-live-stonie-eat", "89": "89-live-tsq-cbs-door", "90": "90-live-tsq-cbs-sign", "91": "91-live-tsq-cbs-sign2", "92": "92-live-tsq-cbs-ext", "93": "93-live-tsq-abc-ext", "94": "94-live-tsq-abc-close", "95": "95-live-col-notice", "96": "96-live-col-doors", "97": "97-live-col-ext", "98": "98-live-tal-sign", "99": "99-live-tal-ext", "100": "100-live-tal-sign2", "101": "101-live-tal-door", "102": "102-live-ab-sign", "103": "103-live-ab-building", "104": "104-live-ab-door", "105": "105-live-ab-roof", "106": "106-live-ab2-notice", "107": "107-live-ab2-inside", "108": "108-live-gma-endless", "109": "109-live-gma-sign", "110": "110-live-abc-diners", "111": "111-live-abc-closed"};
const LENS: Record<number, number> = {"1": 14.0, "2": 7.13, "3": 14.0, "4": 9.0, "5": 10.07, "6": 14.0, "7": 11.57, "8": 14.0, "9": 14.0, "10": 9.43, "11": 8.43, "12": 14.0, "13": 13.0, "14": 2.8, "15": 5.17, "16": 2.8, "17": 3.4, "18": 4.6, "19": 4.2, "20": 3.5, "21": 2.5, "22": 1.43, "23": 2.8, "24": 1.97, "25": 1.57, "26": 1.93, "27": 4.23, "28": 5.27, "29": 2.13, "30": 1.97, "31": 2.0, "32": 4.53, "33": 2.8, "34": 2.0, "35": 3.0, "36": 2.6, "37": 2.6, "38": 2.6, "39": 2.6, "40": 2.0, "41": 4.53, "42": 2.6, "43": 2.6, "44": 1.6, "45": 2.63, "46": 2.63, "47": 4.53, "48": 4.6, "49": 3.03, "50": 3.73, "51": 2.03, "52": 2.6, "53": 3.43, "54": 1.9, "55": 2.0, "56": 1.8, "57": 2.8, "58": 1.47, "59": 1.43, "60": 2.0, "61": 1.4, "62": 3.5, "63": 2.0, "64": 3.83, "65": 3.0, "66": 2.47, "67": 4.8, "68": 3.2, "69": 3.53, "70": 5.03, "71": 3.03, "72": 3.53, "73": 2.73, "74": 2.0, "75": 3.63, "76": 3.5, "77": 3.03, "78": 3.8, "79": 3.0, "80": 3.47, "81": 6.03, "82": 6.03, "83": 6.0, "84": 1.77, "85": 3.5, "86": 1.9, "87": 2.57, "88": 3.03, "89": 2.6, "90": 2.8, "91": 2.83, "92": 3.13, "93": 5.7, "94": 4.03, "95": 3.0, "96": 2.43, "97": 4.03, "98": 3.0, "99": 3.0, "100": 2.17, "101": 2.7, "102": 3.03, "103": 3.0, "104": 3.03, "105": 3.0, "106": 3.0, "107": 3.0, "108": 3.0, "109": 3.03, "110": 3.03, "111": 3.0};
const CLIP_FN = (n: number) => ({ src: staticFile(`broll/t14/${CLIPS[n]}.mp4`), len: LENS[n] ?? 10 });
setClips(CLIP_FN);

type Beat = { from: number; to: number; tag?: [number, string, boolean]; hard?: boolean; cut?: boolean; back: React.ReactNode; el: React.ReactNode };
const BEATS: Beat[] = [
  { from: 0.0, to: 4.2, back: (<><Stock6 n={28} dur={4.2} dim={0} graphics={false} /></>), el: (<>
<Center x={960} y={900}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.accent}>MAY 2024 · ONLINE AUCTION</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: WISN 12 News (auction listing photos)</Source6>
</>) },
  { from: 4.2, to: 12.72, back: null, el: (<>
<Drift><Center y={520}><LotCard at={0.05} lot="LOT 0417" items={[{ text: "OVENS", at: 2.9 }, { text: "FRIDGES", at: 3.84 }, { text: "FURNITURE", at: 4.62 }, { text: "THE LOBSTER TANK", at: 5.46 }]} stampAt={7.26} /></Center></Drift>
</>) },
  { from: 12.72, to: 15.26, back: null, el: (<>
<Evidence src="evidence/t14/co-winner.png" size={[2880, 1800]} dur={2.54} frame="screen" marks={[{ x: 1094, y: 594, w: 888, h: 96, at: 0.05 }]} zoom={0.75} source="NEWS 6 CLICKORLANDO · MAY 13, 2024" url="clickorlando.com" />
</>) },
  { from: 15.26, to: 19.92, back: (<><Stock6 n={23} dur={4.66} dim={0} graphics={true} />
<Stock6 n={29} from={1.86} dur={4.66} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.86} from="fade"><Plate6 at={1.86}><Label6 at={1.86} size={46} color={C6.loss}>~50 RESTAURANTS · CLOSED OVERNIGHT</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: WISN 12 News · WGRZ-TV</Source6>
</>) },
  { from: 19.92, to: 22.2, back: (<><Stock6 n={15} dur={2.28} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.3}>Footage: WKBW 7 News Buffalo · May 13, 2024</Source6>
</>) },
  { from: 22.2, to: 26.76, back: (<><Stock6 n={17} dur={4.56} dim={0} graphics={true} />
<Stock6 n={18} from={1.98} dur={4.56} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>Footage: WKBW 7 News Buffalo</Source6>
</>) },
  { from: 26.76, to: 39.06, back: null, el: (<>
<LiveClip file="broll/t14live/garcia.mp4" from={0} dur={11.9} vol={1.0} who="RAMON GARCIA" role="RED LOBSTER EMPLOYEE · HAMBURG, NY" src="WKBW 7 NEWS BUFFALO · MAY 2024" />
</>) },
  { from: 39.06, to: 47.77, back: (<><Stock6 n={110} dur={8.71} dim={0} graphics={true} />
<Stock6 n={79} from={5.7} dur={8.71} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.14} out={5.7} from="fade"><Plate6 at={2.14}><Label6 at={2.14} size={42} color={C6.ink}>MOTHER'S DAY · BUSY SHIFT</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: ABC News · FOX31 Denver</Source6>
</>) },
  { from: 47.77, to: 60.27, back: null, el: (<>
<LiveClip file="broll/t14live/naomi.mp4" from={0} dur={12.1} vol={1.0} who="NAOMI" role="RED LOBSTER SERVER" src="TIKTOK @NAOMIJAAEE · MAY 2024" vertical />
</>) },
  { from: 60.27, to: 67.12, back: (<><Stock6 n={27} dur={6.85} dim={0} graphics={true} />
<Stock6 n={21} from={4.99} dur={6.85} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>Footage: WISN 12 News · WKBW</Source6>
</>) },
  { from: 67.12, to: 69.62, back: null, el: (<>
<Drift><Center y={520}><LotCard at={0.05} lot="LOT 0417" items={[{ text: "OVENS", at: 0.05 }, { text: "FRIDGES", at: 0.05 }, { text: "FURNITURE", at: 0.05 }, { text: "THE LOBSTER TANK", at: 0.05 }]} bid="SEVERAL THOUSAND" bidAt={0.46} stampAt={0.05} /></Center><Source6 at={0.4}>NPR · May 2024</Source6></Drift>
</>) },
  { from: 69.62, to: 75.18, back: (<><Stock6 n={58} dur={5.56} dim={0} graphics={false} />
<Stock6 n={59} from={3.1} dur={5.56} dim={0} graphics={false} /></>), el: (<>
<Center x={960} y={150}><In at={3.1} from="fade"><Plate6 at={3.1}><Label6 at={3.1} size={44} color={C6.accent}>$20 · ALL THE SHRIMP YOU CAN EAT</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Red Lobster TV ad</Source6>
</>) },
  { from: 75.18, to: 76.94, back: (<><Stock6 n={88} dur={1.76} dim={0} graphics={true} />
<Stock6 n={87} from={0.98} dur={1.76} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>Footage: Matt Stonie · sir yacht (YouTube)</Source6>
</>) },
  { from: 76.94, to: 82.62, back: (<><Stock6 n={78} dur={5.68} dim={0} graphics={true} />
<Stock6 n={103} from={4.06} dur={5.68} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={4.06} from="fade"><Plate6 at={4.06}><Label6 at={4.06} size={52} color={C6.accent}>SOMEBODY ELSE DID.</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: FOX31 Denver · lyd wetzel (YouTube)</Source6>
</>) },
  { from: 82.62, to: 89.56, back: (<><Stock6 n={56} dur={6.94} dim={0} graphics={false} />
<Stock6 n={108} from={2.46} dur={6.94} dim={0} graphics={false} /></>), el: (<>
<Center x={960} y={150}><In at={2.46} from="fade"><Plate6 at={2.46}><Label6 at={2.46} size={44} color={C6.ink}>A LAWSUIT SAYS HE HAD A REASON</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Red Lobster TV ad · 2023 · Good Morning America</Source6>
</>) },
  { from: 89.56, to: 96.02, tag: [2, "Who Owned the Floor", true], hard: true, back: (<><Stock6 n={51} dur={6.46} dim={0} graphics={true} sepia />
<Stock6 n={53} from={3.92} dur={6.46} dim={0} graphics={true} sepia />
<ArchiveFx /></>), el: (<>
<Center x={960} y={150}><In at={0.3} out={3.92} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={42} color={C6.ink}>LAKELAND, FLORIDA · 1968</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.92} from="fade"><Plate6 at={3.92}><Label6 at={3.92} size={50} color={C6.accent}>STEAK & LOBSTER · $2.95</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: 10 Tampa Bay News (archive photo)</Source6>
</>) },
  { from: 96.02, to: 100.22, back: (<><Stock6 n={43} dur={4.2} dim={0} graphics={false} />
<Stock6 n={39} from={2.94} dur={4.2} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.3}>Footage: Red Lobster TV ad · 1977</Source6>
</>) },
  { from: 100.22, to: 103.5, back: (<><Stock6 n={44} dur={3.28} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.3}>Footage: Red Lobster TV ad · 1977</Source6>
</>) },
  { from: 103.5, to: 108.74, back: (<><Stock6 n={36} dur={5.24} dim={0} graphics={true} />
<Stock6 n={37} from={2.3} dur={5.24} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={2.3} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={50} color={C6.accent}>64,000,000 GUESTS A YEAR</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.3} from="fade"><Plate6 at={2.3}><Label6 at={2.3} size={46} color={C6.ink}>AMERICA'S BIGGEST SEAFOOD CHAIN</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Red Lobster TV ad · 1977</Source6>
</>) },
  { from: 108.74, to: 112.28, back: (<><Stock6 n={41} dur={3.54} dim={0} graphics={false} />
<Stock6 n={105} from={0.94} dur={3.54} dim={0} graphics={false} /></>), el: (<>
<Source6 at={0.3}>Footage: Red Lobster TV ad · 1977 · lyd wetzel (YouTube)</Source6>
</>) },
  { from: 112.28, to: 119.68, back: (<><Stock6 n={5} dur={7.4} dim={0} graphics={true} />
<Stock6 n={6} from={5.94} dur={7.4} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={5.94} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={42} color={C6.ink}>MAY 2014 · SOLD TO PRIVATE EQUITY</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.94} from="fade"><Plate6 at={5.94}><Label6 at={5.94} size={42} color={C6.accent}>GOLDEN GATE CAPITAL · SAN FRANCISCO</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 119.68, to: 122.92, back: null, el: (<>
<Drift><Center y={440}><BigNum at={0.1} size={230} color={C6.accent} label="THE PRICE · MAY 2014">$2.1B</BigNum></Center><Source6 at={0.4}>SEC filing · NBC News</Source6></Drift>
</>) },
  { from: 122.92, to: 126.0, back: null, el: (<>
<Evidence src="evidence/t14/nbc-brand.png" size={[2880, 1800]} dur={3.08} frame="screen" marks={[{ x: 1186, y: 708, w: 468, h: 42, at: 0.98 }]} zoom={0.9} source="NBC NEWS · 2024" url="nbcnews.com" />
</>) },
  { from: 126.0, to: 129.14, back: (<><Stock6 n={64} dur={3.14} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>Footage: The Wall Street Journal</Source6>
</>) },
  { from: 129.14, to: 135.06, back: null, el: (<>
<Drift><Center y={520}><LotCard at={0.05} lot="LOT 2014" items={[{ text: "THE LAND UNDER 500 RESTAURANTS", at: 0.1 }]} bid="$1.5 BILLION" bidAt={3.72} stampAt={2.72} stamp="SOLD" place="RED LOBSTER · REAL ESTATE" /></Center></Drift>
</>) },
  { from: 135.06, to: 141.04, back: null, el: (<>
<Evidence src="evidence/t14/nbc-land.png" size={[2880, 1800]} dur={5.98} frame="screen" marks={[{ x: 1198, y: 544, w: 210, h: 54, at: 3.26 }]} zoom={0.9} source="NBC NEWS · 2024" url="nbcnews.com" />
</>) },
  { from: 141.04, to: 146.8, back: (<><Stock6 n={2} dur={5.76} dim={0} graphics={true} />
<Stock6 n={4} from={3.22} dur={5.76} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.46} out={3.22} from="fade"><Plate6 at={1.46}><Label6 at={1.46} size={44} color={C6.ink}>YOU BUY GRANDMA'S HOUSE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.22} from="fade"><Plate6 at={3.22}><Label6 at={3.22} size={44} color={C6.accent}>…THEN SELL IT TO PAY FOR IT</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 146.8, to: 150.34, back: (<><Stock6 n={3} dur={3.54} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.1} out={2.1} from="fade"><Plate6 at={0.1}><Label6 at={0.1} size={50} color={C6.loss}>NOW GRANDMA PAYS RENT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={2.1} from="fade"><Plate6 at={2.1}><Label6 at={2.1} size={50} color={C6.loss}>FOR DECADES</Label6></Plate6></In></Center><Source6 at={0.3}>ILLUSTRATIVE FOOTAGE</Source6>
</>) },
  { from: 150.34, to: 154.16, back: (<><Stock6 n={75} dur={3.82} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.3} from="fade"><Plate6 at={1.3}><Label6 at={1.3} size={44} color={C6.accent}>THE FLOOR UNDER YOUR TABLE · RENTED</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: CNN</Source6>
</>) },
  { from: 154.16, to: 164.34, back: null, el: (<>
<Drift><Center y={500}><RentMeter at={0.1} upAt={6.18} yearsAt={8.74} /></Center><Source6 at={0.4}>NBC News · Fortune · later years: our calculation at +2%/yr</Source6></Drift>
</>) },
  { from: 164.34, to: 172.76, back: null, el: (<>
<Evidence src="evidence/t14/tibus-leases.png" size={[1700, 2200]} dur={8.42} frame="paper" marks={[{ x: 1073, y: 1815, w: 361, h: 28, at: 6.08 }]} zoom={0.9} inset={{ src: "evidence/t14/tibus-cover.png", size: [1700, 2200] }} source="BANKRUPTCY DECLARATION · MAY 2024" />
</>) },
  { from: 172.76, to: 174.58, back: (<><Stock6 n={32} dur={1.82} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>Footage: WGRZ-TV</Source6>
</>) },
  { from: 174.58, to: 189.2, back: null, el: (<>
<Drift><Center y={430}><TagPair a={{ price: "~4,000", year: "2000", sub: "GUESTS A WEEK · ~$15 EACH" }} b={{ price: "~2,000", year: "2019", sub: "GUESTS A WEEK · ~$25 EACH", at: 6.78 }} note="HALF THE PEOPLE · BIGGER CHECKS" noteAt={12.28} /></Center><Source6 at={0.4}>Fortune · Oct 2026 (typical restaurant, per week)</Source6></Drift>
</>) },
  { from: 189.2, to: 190.7, back: (<><Stock6 n={82} dur={1.5} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>Footage: Inside Edition</Source6>
</>) },
  { from: 190.7, to: 201.86, back: (<><Stock6 n={35} dur={11.16} dim={0} graphics={true} />
<Stock6 n={24} from={4.1} dur={11.16} dim={0} graphics={true} />
<Stock6 n={33} from={7.4} dur={11.16} dim={0} graphics={true} /></>), el: (<>
<Subscribe6 at={6.22} /><Center x={960} y={150}><In at={7.4} from="fade"><Plate6 at={7.4}><Label6 at={7.4} size={40} color={C6.accent}>A NEW GREEDY CHAIN EVERY WEEK</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: KWWL 7</Source6>
</>) },
  { from: 201.86, to: 209.62, tag: [3, "The Shrimp Owner", true], hard: true, back: (<><Stock6 n={69} dur={7.76} dim={0} graphics={true} />
<Stock6 n={68} from={2.26} dur={7.76} dim={0} graphics={true} />
<Stock6 n={73} from={5.72} dur={7.76} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={4.58} from="fade"><Plate6 at={4.58}><Label6 at={4.58} size={44} color={C6.accent}>THAI UNION · SEAFOOD SUPPLIER</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: The Wall Street Journal</Source6>
</>) },
  { from: 209.62, to: 215.94, back: (<><Stock6 n={67} dur={6.32} dim={0} graphics={true} />
<Stock6 n={7} from={4.36} dur={6.32} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.74} out={4.36} from="fade"><Plate6 at={1.74}><Label6 at={1.74} size={44} color={C6.ink}>CHICKEN OF THE SEA</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.36} from="fade"><Plate6 at={4.36}><Label6 at={4.36} size={42} color={C6.accent}>…AND RED LOBSTER'S SHRIMP SUPPLIER</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: The Wall Street Journal</Source6>
</>) },
  { from: 215.94, to: 223.76, back: (<><Stock6 n={109} dur={7.82} dim={0} graphics={true} />
<Stock6 n={71} from={6.5} dur={7.82} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={6.5} from="fade"><Plate6 at={6.5}><Label6 at={6.5} size={46} color={C6.accent}>2020 · THAI UNION TAKES CONTROL</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Good Morning America · CNN</Source6>
</>) },
  { from: 223.76, to: 231.58, back: null, el: (<>
<Drift><Center x={960} y={170}><In at={0.05} from="fade"><Plate6 at={0.05}><Label6 at={0.05} size={40} color={C6.accent}>SO NOW…</Label6></Plate6></In></Center><Center y={470}><Words text="The company that SELLS the shrimp now OWNS the restaurant that BUYS it." at={0.1} size={84} maxW={1500} hl={["SELLS", "OWNS", "BUYS"]} /></Center><Center x={960} y={860}><In at={5.54} from="fade"><Plate6 at={5.54}><Label6 at={5.54} size={42} color={C6.accent}>HOLD ON TO THAT.</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 231.58, to: 243.41, back: (<><Stock6 n={59} dur={11.83} dim={0} graphics={false} />
<Stock6 n={56} from={5.56} dur={11.83} dim={0} graphics={false} />
<Stock6 n={57} from={8.84} dur={11.83} dim={0} graphics={false} /></>), el: (<>
<Center x={960} y={150}><In at={6.66} out={7.86} from="fade"><Plate6 at={6.66}><Label6 at={6.66} size={42} color={C6.ink}>2023 · ENDLESS SHRIMP GOES PERMANENT</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.86} from="fade"><Plate6 at={7.86}><Label6 at={7.86} size={52} color={C6.accent}>$20 · ALL DAY, EVERY DAY</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Red Lobster TV ads</Source6>
</>) },
  { from: 243.41, to: 254.21, back: null, el: (<>
<LiveClip file="broll/t14live/ie-shrimp.mp4" from={0} dur={10.5} vol={1.0} who="THE ENDLESS SHRIMP CHALLENGE" role="TIKTOK · 2023–24" src="VIA INSIDE EDITION" />
</>) },
  { from: 254.21, to: 260.12, back: (<><Stock6 n={81} dur={5.91} dim={0} graphics={true} />
<Stock6 n={110} from={2.13} dur={5.91} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.27} from="fade"><Plate6 at={3.27}><Label6 at={3.27} size={44} color={C6.accent}>DEMAND: ABOUT 2× WHAT THEY EXPECTED</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Inside Edition · ABC News</Source6>
</>) },
  { from: 260.12, to: 267.24, back: null, el: (<>
<Drift><Center x={960} y={170}><In at={0.05} from="fade"><Plate6 at={0.05}><Label6 at={0.05} size={40} color={C6.accent}>LOSSES ON ENDLESS SHRIMP</Label6></Plate6></In></Center><Center y={500}><Row gap={120}><BigNum at={0.94} size={190} color={C6.loss} label="Q3 2023">−$11M</BigNum><BigNum at={4.74} size={190} color={C6.loss} label="Q4 2023">−$12.5M</BigNum></Row></Center><Source6 at={0.4}>Fortune · Thai Union filings</Source6></Drift>
</>) },
  { from: 267.24, to: 272.81, back: (<><Stock6 n={73} dur={5.57} dim={0} graphics={true} />
<Stock6 n={69} from={2.28} dur={5.57} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>Footage: CNN · The Wall Street Journal</Source6>
</>) },
  { from: 272.81, to: 277.11, back: null, el: (<>
<LiveClip file="broll/t14live/wsj-cfo.mp4" from={0} dur={3.9} vol={1.0} src="THAI UNION CFO · VIA THE WALL STREET JOURNAL" />
</>) },
  { from: 277.11, to: 291.26, back: (<><Stock6 n={70} dur={14.15} dim={0} graphics={true} />
<Stock6 n={63} from={5.77} dur={14.15} dim={0} graphics={true} />
<Stock6 n={106} from={8.91} dur={14.15} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.97} out={8.91} from="fade"><Plate6 at={3.97}><Label6 at={3.97} size={38} color={C6.ink}>PAYING TO GIVE IT AWAY · BOUGHT FROM ITS OWNER</Label6></Plate6></In></Center><Center x={960} y={150}><In at={8.91} from="fade"><Plate6 at={8.91}><Label6 at={8.91} size={46} color={C6.accent}>A LAWSUIT SAYS: IT WAS A PLAN</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: The Wall Street Journal · Red Lobster ad · GRM Adventures</Source6>
</>) },
  { from: 291.26, to: 304.52, tag: [4, "The Lawsuit", true], hard: true, back: null, el: (<>
<Evidence src="evidence/t14/f26-top.png" size={[2880, 1800]} dur={13.26} frame="screen" zoom={0.7} source="FORTUNE · OCT 2026" url="fortune.com" /><Center x={960} y={150}><In at={0.3} out={5.44} from="fade"><Plate6 at={0.3}><Label6 at={0.3} size={44} color={C6.ink}>MAY 2026 · CREDITORS SUE</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.44} out={12.24} from="fade"><Plate6 at={5.44}><Label6 at={5.44} size={40} color={C6.ink}>SUED: THAI UNION + FORMER EXECUTIVES</Label6></Plate6></In></Center><Center x={960} y={150}><In at={12.24} from="fade"><Plate6 at={12.24}><Label6 at={12.24} size={42} color={C6.accent}>INCLUDING PAUL KENNY · CEO IN 2023</Label6></Plate6></In></Center>
</>) },
  { from: 304.52, to: 312.8, back: null, el: (<>
<Drift><Center y={470}><Words text="These are ALLEGATIONS. Thai Union DENIES them." at={0.1} size={86} maxW={1500} hl={["ALLEGATIONS.", "DENIES"]} /></Center><Center x={960} y={860}><In at={5.56} from="fade"><Plate6 at={5.56}><Label6 at={5.56} size={40} color={C6.accent}>THE LAWSUIT'S STORY:</Label6></Plate6></In></Center></Drift>
</>) },
  { from: 312.8, to: 318.14, back: null, el: (<>
<Drift><AllegBadge /><Center y={440}><BigNum at={0.1} size={230} color={C6.accent} label="THE “MAGIC NUMBER”">$20</BigNum></Center><Source6 at={0.4}>Creditors' lawsuit (May 2026), as reported by Fortune · Oct 2026</Source6></Drift>
</>) },
  { from: 318.14, to: 324.68, back: null, el: (<>
<Evidence src="evidence/t14/tibus-ues.png" size={[1700, 2200]} dur={6.54} frame="paper" marks={[{ x: 202, y: 824, w: 279, h: 28, at: 0.78 }]} zoom={0.9} inset={{ src: "evidence/t14/tibus-cover.png", size: [1700, 2200] }} source="EARLIER: RED LOBSTER BANKRUPTCY DECLARATION · MAY 2024" />
</>) },
  { from: 324.68, to: 334.22, back: null, el: (<>
<Evidence src="evidence/t14/tibus-quality.png" size={[1700, 2200]} dur={9.54} frame="paper" marks={[{ x: 1111, y: 517, w: 229, h: 28, at: 2.54 }]} zoom={0.9} inset={{ src: "evidence/t14/tibus-cover.png", size: [1700, 2200] }} source="SAME CLAIM, EARLIER: RED LOBSTER BANKRUPTCY DECLARATION · MAY 2024" />
</>) },
  { from: 334.22, to: 340.5, back: (<><Stock6 n={59} dur={6.28} dim={0} graphics={true} /></>), el: (<>
<AllegBadge /><Center x={960} y={150}><In at={3.56} from="fade"><Plate6 at={3.56}><Label6 at={3.56} size={40} color={C6.accent}>EVERY BREADED SHRIMP CONTRACT → THAI UNION</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Red Lobster TV ad</Source6>
</>) },
  { from: 340.5, to: 347.18, back: null, el: (<>
<Drift><AllegBadge /><Center y={440}><TagPair a={{ price: "$4.27", year: "BEFORE", sub: "PER POUND" }} b={{ price: "$4.83", year: "AFTER", sub: "PER POUND", at: 4.92 }} /></Center><Source6 at={0.4}>Creditors' lawsuit (May 2026), as reported by Fortune · Oct 2026</Source6></Drift>
</>) },
  { from: 347.18, to: 352.62, back: null, el: (<>
<Drift><AllegBadge /><Center y={440}><BigNum at={0.1} size={230} color={C6.loss} label="EXTRA SHRIMP COST · ALLEGED">$32M</BigNum></Center><Source6 at={0.4}>Creditors' lawsuit (May 2026), as reported by Fortune · Oct 2026</Source6></Drift>
</>) },
  { from: 352.62, to: 367.28, back: (<><Stock6 n={68} dur={14.66} dim={0} graphics={true} />
<Stock6 n={75} from={4.12} dur={14.66} dim={0} graphics={true} />
<Stock6 n={64} from={12.26} dur={14.66} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.76} out={4.46} from="fade"><Plate6 at={1.76}><Label6 at={1.76} size={42} color={C6.ink}>THAI UNION: “IT MAKES NO SENSE”</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.46} from="fade"><Plate6 at={4.46}><Label6 at={4.46} size={40} color={C6.accent}>$575M INVESTED · SHRIMP DEALS UNDER $33M</Label6></Plate6></In></Center><Source6 at={0.3}>Thai Union's response, via Fortune · Oct 2026</Source6>
</>) },
  { from: 367.28, to: 372.52, back: null, el: (<>
<Drift><Center y={440}><BigNum at={0.1} size={230} color={C6.loss} label="THAI UNION WRITE-OFF · JAN 2024">$530M</BigNum></Center><Source6 at={0.4}>Fortune</Source6></Drift>
</>) },
  { from: 372.52, to: 384.12, back: (<><Stock6 n={104} dur={11.6} dim={0} graphics={false} />
<Stock6 n={25} from={6.94} dur={11.6} dim={0} graphics={false} />
<Stock6 n={22} from={9.68} dur={11.6} dim={0} graphics={false} /></>), el: (<>
<Center x={960} y={150}><In at={1.52} out={6.94} from="fade"><Plate6 at={1.52}><Label6 at={1.52} size={46} color={C6.ink}>TRIAL · 2028</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.94} from="fade"><Plate6 at={6.94}><Label6 at={6.94} size={40} color={C6.accent}>WHO PAID: THE RESTAURANT — AND ITS PEOPLE</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: lyd wetzel (YouTube) · WISN 12 News</Source6>
</>) },
  { from: 384.12, to: 391.14, tag: [5, "Who Paid", true], hard: true, back: (<><Stock6 n={26} dur={7.02} dim={0} graphics={true} />
<Stock6 n={21} from={3.94} dur={7.02} dim={0} graphics={true} />
<Stock6 n={111} from={5.42} dur={7.02} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>Footage: WISN 12 News · WKBW · ABC News</Source6>
</>) },
  { from: 391.14, to: 399.27, back: null, el: (<>
<Evidence src="evidence/t14/tibus-cover.png" size={[1700, 2200]} dur={8.13} frame="paper" marks={[{ x: 414, y: 1207, w: 608, h: 27, at: 2.14 }]} zoom={0.7} source="U.S. BANKRUPTCY COURT · MAY 19, 2024" /><Center x={960} y={880}><In at={4.22} from="fade"><Plate6 at={4.22}><Label6 at={4.22} size={44} color={C6.loss}>~130 LOCATIONS CLOSED IN ALL</Label6></Plate6></In></Center>
</>) },
  { from: 399.27, to: 415.77, back: null, el: (<>
<LiveClip file="broll/t14live/boguski.mp4" from={0} dur={16.1} vol={1.0} who="JESSICA BOGUSKI" role="FORMER RED LOBSTER SERVER · DENVER" src="FOX31 DENVER · MAY 2024" />
</>) },
  { from: 415.77, to: 426.08, back: null, el: (<>
<Drift><Center y={400}><BigNum at={0.1} size={230} color={C6.loss} label="UNPAID WAGES">$16.7M</BigNum></Center><Center x={960} y={820}><In at={5.85} from="fade"><Plate6 at={5.85}><Label6 at={5.85} size={40} color={C6.accent}>+ OVER $12M IN DEFERRED PAY · NEVER PAID</Label6></Plate6></In></Center><Source6 at={0.4}>Bankruptcy court papers, via Fortune · Oct 2026</Source6></Drift>
</>) },
  { from: 426.08, to: 431.38, back: null, el: (<>
<Drift><Center x={960} y={170}><In at={0.05} from="fade"><Plate6 at={0.05}><Label6 at={0.05} size={40} color={C6.accent}>ONE OF THEM</Label6></Plate6></In></Center><Center y={380}><NameCard6 at={0.1} name="Pete Gaston" role="RETIRED RED LOBSTER VETERAN" /></Center><Center y={700}><BigNum at={2.84} size={170} color={C6.accent} label="WITH THE COMPANY">42 YEARS</BigNum></Center><Source6 at={0.4}>Fortune · Oct 2026</Source6></Drift>
</>) },
  { from: 431.38, to: 444.62, back: null, el: (<>
<Drift><Center y={420}><BigNum at={0.1} size={200} color={C6.accent} label="DEFERRED PAY HE WAS OWED">$175,000</BigNum></Center><Center x={1460} y={760}><Stamp at={9.56} text="DENIED" out={10.98} /></Center><Center x={1460} y={760}><Stamp at={10.98} text="GONE" /></Center><Source6 at={0.4}>Fortune · Oct 2026</Source6></Drift>
</>) },
  { from: 444.62, to: 454.5, back: (<><Stock6 n={99} dur={9.88} dim={0} graphics={true} />
<Stock6 n={98} from={7.64} dur={9.88} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={5.7} out={7.64} from="fade"><Plate6 at={5.7}><Label6 at={5.7} size={44} color={C6.ink}>TALLAHASSEE · OPEN SINCE 1970</Label6></Plate6></In></Center><Center x={960} y={150}><In at={7.64} from="fade"><Plate6 at={7.64}><Label6 at={7.64} size={42} color={C6.accent}>THE OLDEST RED LOBSTER STILL RUNNING</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Trendy Darling (YouTube)</Source6>
</>) },
  { from: 454.5, to: 461.4, back: (<><Stock6 n={100} dur={6.9} dim={0} graphics={true} /></>), el: (<>
<Source6 at={0.3}>Footage: Trendy Darling (YouTube), Tallahassee</Source6>
</>) },
  { from: 461.4, to: 466.6, back: null, el: (<>
<Drift><Center y={520}><PaperQuote at={0.2} text="Things have changed; give us a chance." who="NICHOLAS SOUTHERLAND · RESTAURANT MANAGER, 2024" src="TALLAHASSEE DEMOCRAT · VIA THE WASHINGTON TIMES" /></Center></Drift>
</>) },
  { from: 466.6, to: 473.68, back: (<><Stock6 n={101} dur={7.08} dim={0} graphics={true} />
<Stock6 n={98} from={4.9} dur={7.08} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.88} out={4.9} from="fade"><Plate6 at={3.88}><Label6 at={3.88} size={46} color={C6.loss}>CLOSED · MAY 24, 2026</Label6></Plate6></In></Center><Center x={960} y={150}><In at={4.9} from="fade"><Plate6 at={4.9}><Label6 at={4.9} size={56} color={C6.loss}>56 YEARS</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Trendy Darling (YouTube)</Source6>
</>) },
  { from: 473.68, to: 478.24, back: (<><Stock6 n={90} dur={4.56} dim={0} graphics={true} />
<Stock6 n={93} from={2.7} dur={4.56} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={2.7} from="fade"><Plate6 at={2.7}><Label6 at={2.7} size={50} color={C6.loss}>TIMES SQUARE · 23 YEARS</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: CBS New York · ABC7 New York</Source6>
</>) },
  { from: 478.24, to: 481.98, back: (<><Stock6 n={97} dur={3.74} dim={0} graphics={true} />
<Stock6 n={95} from={1.84} dur={3.74} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.84} from="fade"><Plate6 at={1.84}><Label6 at={1.84} size={50} color={C6.loss}>COLUMBUS, GA · 55 YEARS</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: WTVM News Leader 9</Source6>
</>) },
  { from: 481.98, to: 490.64, back: null, el: (<>
<Evidence src="evidence/t14/nrn-484.png" size={[2880, 1800]} dur={8.66} frame="screen" marks={[{ x: 760, y: 596, w: 54, h: 44, at: 6.76 }]} zoom={0.9} source="NATION'S RESTAURANT NEWS · 2026" url="nrn.com" />
</>) },
  { from: 490.64, to: 497.48, back: (<><Stock6 n={76} dur={6.84} dim={0} graphics={true} />
<Stock6 n={72} from={4.5} dur={6.84} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} out={3.04} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={40} color={C6.ink}>DAMOLA ADAMOLEKUN · CEO</Label6></Plate6></In></Center><Center x={960} y={150}><In at={3.04} from="fade"><Plate6 at={3.04}><Label6 at={3.04} size={46} color={C6.money}>SALES UP ~10%</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: CNN</Source6>
</>) },
  { from: 497.48, to: 502.24, back: null, el: (<>
<Evidence src="evidence/t14/fox5-damaged.png" size={[2880, 1800]} dur={4.76} frame="screen" marks={[{ x: 1394, y: 1290, w: 270, h: 48, at: 2.56 }]} zoom={1.4} source="FOX 5 DC (WSJ INTERVIEW) · FEB 2026" url="fox5dc.com" />
</>) },
  { from: 502.24, to: 512.98, tag: [6, "Don't Pay Their Rent", true], hard: true, back: (<><Stock6 n={62} dur={10.74} dim={0} graphics={false} />
<Stock6 n={60} from={6.86} dur={10.74} dim={0} graphics={false} />
<Stock6 n={57} from={9.3} dur={10.74} dim={0} graphics={false} /></>), el: (<>
<Center x={960} y={150}><In at={3.58} out={6.86} from="fade"><Plate6 at={3.58}><Label6 at={3.58} size={44} color={C6.ink}>2026 · ENDLESS SHRIMP IS BACK</Label6></Plate6></In></Center><Center x={960} y={150}><In at={6.86} from="fade"><Plate6 at={6.86}><Label6 at={6.86} size={48} color={C6.accent}>$24.99 · $29.99 IN SOME PLACES</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Red Lobster ads · 2026</Source6>
</>) },
  { from: 512.98, to: 519.66, back: (<><Stock6 n={108} dur={6.68} dim={0} graphics={false} />
<Stock6 n={63} from={3.76} dur={6.68} dim={0} graphics={false} /></>), el: (<>
<Center x={960} y={150}><In at={3.76} from="fade"><Plate6 at={3.76}><Label6 at={3.76} size={56} color={C6.loss}>SAME DEAL · +$5</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Red Lobster ads · 2026</Source6>
</>) },
  { from: 519.66, to: 529.44, back: (<><Stock6 n={49} dur={9.78} dim={0} graphics={true} sepia />
<Stock6 n={74} from={5.92} dur={9.78} dim={0} graphics={true} sepia />
<ArchiveFx /></>), el: (<>
<Center x={960} y={150}><In at={4.8} out={5.92} from="fade"><Plate6 at={4.8}><Label6 at={4.8} size={40} color={C6.accent}>TALLAHASSEE, 1970 · STEAK & LOBSTER $3.55</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Red Lobster TV ad · 1979 · CNN</Source6>
</>) },
  { from: 529.44, to: 538.94, back: null, el: (<>
<Drift><Center y={430}><TagPair a={{ price: "~$30", year: "1970 PRICE + INFLATION", sub: "WHAT IT SHOULD COST" }} b={{ price: "~$50", year: "SURF & TURF TODAY", sub: "DEPENDS ON LOCATION", at: 2.64 }} note="INFLATION EXPLAINS $30. NOT $50." noteAt={5.3} /></Center><Source6 at={0.4}>Tallahassee Democrat via NBC · BLS CPI (our calculation)</Source6></Drift>
</>) },
  { from: 538.94, to: 543.38, back: (<><Stock6 n={78} dur={4.44} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={44} color={C6.accent}>3 SIGNS A CHAIN IS BEING DRAINED</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: FOX31 Denver</Source6>
</>) },
  { from: 543.38, to: 558.08, back: null, el: (<>
<Drift><Center x={960} y={150}><In at={0.05} from="fade"><Plate6 at={0.05}><Label6 at={0.05} size={40} color={C6.accent}>3 SIGNS A CHAIN IS BEING DRAINED</Label6></Plate6></In></Center><Center y={560}><ThreeSigns signs={[{ text: "Bought by a Wall Street firm", at: 0.6 }, { text: "Sells the buildings it owned", at: 4.22 }, { text: "Prices up, room emptier", at: 7.68 }]} sumAt={12.56} /></Center></Drift>
</>) },
  { from: 558.08, to: 563.0, back: (<><Stock6 n={83} dur={4.92} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={3.4} from="fade"><Plate6 at={3.4}><Label6 at={3.4} size={46} color={C6.loss}>…YOU'RE PAYING THEIR RENT</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Inside Edition</Source6>
</>) },
  { from: 563.0, to: 572.54, back: (<><Stock6 n={74} dur={9.54} dim={0} graphics={true} />
<Stock6 n={45} from={5.06} dur={9.54} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={1.82} out={5.06} from="fade"><Plate6 at={1.82}><Label6 at={1.82} size={42} color={C6.accent}>GO KNOWING WHOSE RENT YOU'RE PAYING</Label6></Plate6></In></Center><Center x={960} y={150}><In at={5.06} from="fade"><Plate6 at={5.06}><Label6 at={5.06} size={42} color={C6.ink}>ORDER WHAT'S WORTH IT TO YOU</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: CNN · Red Lobster TV ad, 1977</Source6>
</>) },
  { from: 572.54, to: 579.06, back: (<><Stock6 n={20} dur={6.52} dim={0} graphics={true} /></>), el: (<>
<Subscribe6 at={3.74} /><Center x={960} y={150}><In at={2.02} from="fade"><Plate6 at={2.02}><Label6 at={2.02} size={40} color={C6.accent}>A NEW GREEDY CHAIN EVERY WEEK</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: WKBW 7 News Buffalo</Source6>
</>) },
  { from: 579.06, to: 589.6, back: null, el: (<>
<Drift><Center y={520}><LotCard at={0.05} lot="LOT 0417" items={[{ text: "OVENS", at: 0.05 }, { text: "FRIDGES", at: 0.05 }, { text: "FURNITURE", at: 0.05 }, { text: "THE LOBSTER TANK", at: 0.05 }]} stampAt={1.5} winner="NOT YOU" winnerAt={8.16} /></Center></Drift>
</>) },
  { from: 589.6, to: 595.34, back: (<><Stock6 n={43} dur={5.74} dim={0} graphics={true} />
<Stock6 n={47} from={1.86} dur={5.74} dim={0} graphics={true} /></>), el: (<>
<Center x={960} y={150}><In at={0.2} from="fade"><Plate6 at={0.2}><Label6 at={0.2} size={46} color={C6.accent}>WHAT'S YOUR RED LOBSTER MEMORY?</Label6></Plate6></In></Center><Source6 at={0.3}>Footage: Red Lobster TV ad · 1977</Source6>
</>) },
];

// звуковые эффекты — только на смысловые события (секунды ролика)
const SFX: [number, string, number][] = [[4.25, "t02-paper", 0.3], [11.46, "ep06-stamp", 0.35], [12.77, "t02-paper", 0.3], [17.12, "ep06-stamp", 0.3], [20.12, "t02-paper", 0.25], [24.18, "ep06-pop", 0.25], [67.58, "ep06-kaching", 0.3], [81.0, "impact", 0.3], [89.61, "ep06-whoosh", 0.2], [103.6, "ep06-counter", 0.3], [120.56, "impact", 0.3], [122.97, "t02-paper", 0.3], [131.86, "ep06-stamp", 0.35], [132.86, "ep06-kaching", 0.3], [135.11, "t02-paper", 0.3], [147.0, "ep06-pop", 0.25], [151.64, "impact", 0.25], [156.62, "ep06-counter", 0.3], [162.9, "tick", 0.3], [164.39, "t02-paper", 0.3], [181.36, "ep06-pop", 0.25], [186.86, "impact", 0.3], [196.92, "ep06-pop", 0.25], [201.91, "ep06-whoosh", 0.2], [222.44, "ep06-stamp", 0.3], [226.16, "impact", 0.3], [239.44, "ep06-kaching", 0.3], [261.06, "ep06-stamp", 0.3], [264.86, "ep06-stamp", 0.3], [286.02, "ep06-pop", 0.25], [291.31, "ep06-whoosh", 0.2], [291.36, "t02-paper", 0.3], [304.62, "ep06-stamp", 0.3], [314.34, "ep06-kaching", 0.3], [316.64, "impact", 0.3], [318.19, "t02-paper", 0.3], [324.73, "t02-paper", 0.3], [337.78, "ep06-stamp", 0.3], [344.02, "ep06-pop", 0.25], [345.42, "ep06-kaching", 0.3], [349.46, "impact", 0.35], [370.02, "ep06-stamp", 0.3], [384.17, "ep06-whoosh", 0.2], [391.19, "t02-paper", 0.3], [395.36, "ep06-stamp", 0.3], [416.88, "ep06-stamp", 0.3], [421.62, "ep06-pop", 0.25], [435.76, "ep06-counter", 0.3], [440.94, "ep06-stamp", 0.35], [442.36, "impact", 0.3], [461.6, "t02-paper", 0.3], [471.5, "ep06-stamp", 0.3], [476.38, "ep06-stamp", 0.3], [480.08, "ep06-stamp", 0.3], [482.03, "t02-paper", 0.3], [497.53, "t02-paper", 0.3], [502.29, "ep06-whoosh", 0.2], [509.1, "ep06-kaching", 0.3], [516.74, "impact", 0.3], [524.46, "ep06-pop", 0.25], [532.08, "ep06-kaching", 0.3], [534.74, "impact", 0.3], [543.98, "ep06-pop", 0.25], [547.6, "ep06-pop", 0.25], [551.06, "ep06-pop", 0.25], [555.94, "ep06-stamp", 0.35], [576.28, "ep06-pop", 0.25], [579.11, "t02-paper", 0.3], [587.22, "ep06-stamp", 0.35]];

export const T14RedLobster: React.FC = () => {
  const { fps } = useVideoConfig();
  setClips(CLIP_FN); // свой набор стоков при каждом рендере: в общем Root последним грузится чужой ролик
  return (
    <AbsoluteFill translate="no" className="notranslate" style={{ backgroundColor: C6.bgDeep }}>
      <Bg6 />
      <Sequence from={0}><Audio src={staticFile("audio/t14-voiceover.mp3")} startFrom={0} endAt={803} volume={0.9} /></Sequence>
      <Sequence from={1172}><Audio src={staticFile("audio/t14-voiceover.mp3")} startFrom={803} endAt={1064} volume={0.9} /></Sequence>
      <Sequence from={1808}><Audio src={staticFile("audio/t14-voiceover.mp3")} startFrom={1064} endAt={6558} volume={0.9} /></Sequence>
      <Sequence from={7626}><Audio src={staticFile("audio/t14-voiceover.mp3")} startFrom={6558} endAt={7116} volume={0.9} /></Sequence>
      <Sequence from={8313}><Audio src={staticFile("audio/t14-voiceover.mp3")} startFrom={7116} endAt={10781} volume={0.9} /></Sequence>
      <Sequence from={12473}><Audio src={staticFile("audio/t14-voiceover.mp3")} startFrom={10781} endAt={12150} volume={0.9} /></Sequence>
      <Sequence from={13998}><Audio src={staticFile("audio/t14-voiceover.mp3")} startFrom={12150} volume={0.9} /></Sequence>
      <Sequence from={0} durationInFrames={2705}><Audio src={staticFile("audio/t04/music-c0-open.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 0, [793, 808, 1167, 1182], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 0, [1423, 1438, 1803, 1818], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 0, [7292, 7307, 7621, 7636], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 0, [8174, 8189, 8308, 8323], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 0, [11968, 11983, 12468, 12483], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 0, [13832, 13847, 13993, 14008], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.075 * interpolate(f, [0, 30, 2675, 2705], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={2669} durationInFrames={3405}><Audio src={staticFile("audio/t05/music-c2-history.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 2669, [793, 808, 1167, 1182], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 2669, [1423, 1438, 1803, 1818], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 2669, [7292, 7307, 7621, 7636], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 2669, [8174, 8189, 8308, 8323], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 2669, [11968, 11983, 12468, 12483], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 2669, [13832, 13847, 13993, 14008], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.08 * interpolate(f, [0, 30, 3375, 3405], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={6038} durationInFrames={2718}><Audio src={staticFile("audio/t08/fact-or-friction.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 6038, [793, 808, 1167, 1182], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 6038, [1423, 1438, 1803, 1818], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 6038, [7292, 7307, 7621, 7636], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 6038, [8174, 8189, 8308, 8323], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 6038, [11968, 11983, 12468, 12483], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 6038, [13832, 13847, 13993, 14008], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.075 * interpolate(f, [0, 30, 2688, 2718], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={8720} durationInFrames={2822}><Audio src={staticFile("audio/t08/shady-guise.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 8720, [793, 808, 1167, 1182], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 8720, [1423, 1438, 1803, 1818], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 8720, [7292, 7307, 7621, 7636], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 8720, [8174, 8189, 8308, 8323], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 8720, [11968, 11983, 12468, 12483], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 8720, [13832, 13847, 13993, 14008], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.075 * interpolate(f, [0, 30, 2792, 2822], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={11506} durationInFrames={3580}><Audio src={staticFile("audio/t08/night-falls.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 11506, [793, 808, 1167, 1182], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 11506, [1423, 1438, 1803, 1818], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 11506, [7292, 7307, 7621, 7636], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 11506, [8174, 8189, 8308, 8323], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 11506, [11968, 11983, 12468, 12483], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 11506, [13832, 13847, 13993, 14008], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.075 * interpolate(f, [0, 30, 3550, 3580], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
      <Sequence from={15049} durationInFrames={2811}><Audio src={staticFile("audio/t04/music-c5-how.mp3")} volume={(f) => (1 - 0.85 * interpolate(f + 15049, [793, 808, 1167, 1182], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 15049, [1423, 1438, 1803, 1818], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 15049, [7292, 7307, 7621, 7636], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 15049, [8174, 8189, 8308, 8323], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 15049, [11968, 11983, 12468, 12483], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * (1 - 0.85 * interpolate(f + 15049, [13832, 13847, 13993, 14008], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.08 * interpolate(f, [0, 30, 2781, 2811], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /></Sequence>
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
