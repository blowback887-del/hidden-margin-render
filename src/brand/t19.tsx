import React from "react";
import { Easing } from "remotion";
import { useT } from "./hm";
import { C6, SANS, SERIF } from "./hm6";

// ===================================================================
// T19 «KFC Got Greedy. Now America Is Done With It.» (12.12.2026) — графика выпуска.
// Визуальная идея: ВЕДРО-ВЕДОМОСТЬ. Бумажное ведро в красно-белую полоску, на нём «опись» того, что внутри,
//   и цена. В 1957 — 14 кусков, булочки, соус, $3.50; в развороте из ведра по одному уходят булочки и соус
//   (строка зачёркивается и уходит вправо красным «+$7.14 EXTRA»); в финале строки возвращаются (Comeback).
//   Отличие от T18 (ценник на стекле), T17 (табличка CLOSED), T16 (ценник на полке).
// Timer12 — таймер «12:00» над подогревателем (семечко Полковника: «двенадцать минут — шесть лишних»).
// Нормы (урок T04): размеры заданы заранее; новое только проявляется (opacity/transform), соседи не двигаются.
// ===================================================================

const easeBack = Easing.out(Easing.back(1.4));
const PAPER = "#F7F5EE";
const RED = "#C8102E";
const INK = "#2A1A14";
const MONO = "'Courier New', 'DejaVu Sans Mono', monospace";

type BRow = { label: string; at: number; out?: number; extra?: string; back?: number };

/** Ведро-ведомость. rows — строки описи; out — секунда, когда строка «уходит из ведра» (зачёркивание + красная цена справа);
 *  back — секунда, когда строка возвращается. price — цена ведра внизу (at — когда видна). */
export const Bucket: React.FC<{ at?: number; year: string; rows: BRow[]; price?: { value: string; at: number; note?: string }; stamp?: string; stampAt?: number; w?: number; tilt?: number }> = ({ at = 0.05, year, rows, price, stamp, stampAt, w = 620, tilt = -1.5 }) => {
  const { p } = useT();
  const k = p(at, at + 0.45, easeBack);
  const s = w / 620;
  const H = 760 * s;
  const pk = price ? p(price.at, price.at + 0.35, easeBack) : 0;
  const sk = stamp && stampAt !== undefined ? p(stampAt, stampAt + 0.25, easeBack) : 0;
  const stripes = Array.from({ length: 9 }, (_, i) => i);
  return (
    <div style={{ position: "relative", width: w, height: H, opacity: k, transform: `translateY(${(1 - k) * 50}px) rotate(${tilt}deg)` }}>
      {/* корпус ведра: трапеция с полосками */}
      <svg width={w} height={H} viewBox="0 0 620 760" style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 26px 50px rgba(0,0,0,.6))" }}>
        <defs>
          <clipPath id="bk19"><path d="M 20 40 L 600 40 L 540 740 L 80 740 Z" /></clipPath>
        </defs>
        <g clipPath="url(#bk19)">
          <rect x={0} y={0} width={620} height={760} fill={PAPER} />
          {stripes.map((i) => <rect key={i} x={i * 72 - 10} y={0} width={36} height={760} fill={RED} opacity={0.92} />)}
          <rect x={70} y={150} width={480} height={520} rx={18} fill={PAPER} />
        </g>
        <path d="M 10 30 L 610 30 L 604 58 L 16 58 Z" fill={PAPER} stroke="#d9d2c3" strokeWidth={2} />
      </svg>
      {/* шапка: год */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 78 * s, textAlign: "center" }}>
        <span style={{ fontFamily: SERIF, fontSize: 60 * s, color: PAPER, background: RED, padding: `${2 * s}px ${22 * s}px`, borderRadius: 8 * s, boxShadow: "0 6px 16px rgba(0,0,0,.35)" }}>{year}</span>
      </div>
      {/* опись */}
      <div style={{ position: "absolute", left: 100 * s, right: 100 * s, top: 182 * s }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 19 * s, letterSpacing: "0.24em", color: "#7a6a5e", marginBottom: 10 * s }}>IN THE BUCKET</div>
        {rows.map((r, i) => {
          const rk = p(r.at, r.at + 0.3);
          const ok = r.out !== undefined ? p(r.out, r.out + 0.35) : 0;
          const bk = r.back !== undefined ? p(r.back, r.back + 0.35, easeBack) : 0;
          const gone = ok * (1 - bk);
          return (
            <div key={i} style={{ position: "relative", height: 64 * s, display: "flex", alignItems: "center", borderBottom: "1px dashed rgba(42,26,20,.25)", opacity: rk, transform: `translateX(${(1 - rk) * -14}px)` }}>
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 31 * s, color: INK, opacity: 1 - 0.55 * gone }}>{r.label}</div>
              {/* зачёркивание растёт через scaleX */}
              <div style={{ position: "absolute", left: 0, top: "50%", width: "100%", height: 5 * s, background: RED, transformOrigin: "0 50%", transform: `scaleX(${gone})` }} />
              {r.extra && (
                <div style={{ position: "absolute", right: -150 * s, top: 10 * s, opacity: gone, transform: `translateX(${(1 - ok) * -30}px) rotate(-3deg)`, fontFamily: SANS, fontWeight: 900, fontSize: 27 * s, color: "#fff", background: RED, padding: `${4 * s}px ${12 * s}px`, borderRadius: 6 * s, whiteSpace: "nowrap", boxShadow: "0 8px 20px rgba(0,0,0,.4)" }}>{r.extra}</div>
              )}
            </div>
          );
        })}
      </div>
      {/* цена */}
      {price && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 66 * s, textAlign: "center", opacity: pk, transform: `scale(${0.85 + 0.15 * pk})` }}>
          <div style={{ display: "inline-block", background: INK, color: C6.accent, fontFamily: SERIF, fontSize: 84 * s, lineHeight: 1.05, padding: `${6 * s}px ${30 * s}px`, borderRadius: 12 * s, boxShadow: "0 12px 30px rgba(0,0,0,.5)" }}>{price.value}</div>
          {price.note && <div style={{ marginTop: 8 * s, fontFamily: SANS, fontWeight: 800, fontSize: 22 * s, letterSpacing: "0.18em", color: PAPER, textShadow: "0 2px 8px rgba(0,0,0,.8)" }}>{price.note}</div>}
        </div>
      )}
      {stamp && (
        <div style={{ position: "absolute", left: "50%", top: 330 * s, opacity: sk, transform: `translateX(-50%) rotate(-11deg) scale(${1.6 - 0.6 * sk})`, border: `${7 * s}px solid ${RED}`, borderRadius: 12 * s, padding: `${8 * s}px ${22 * s}px`, fontFamily: SANS, fontWeight: 900, fontSize: 44 * s, letterSpacing: "0.1em", color: RED, background: "rgba(247,245,238,.9)", whiteSpace: "nowrap" }}>{stamp}</div>
      )}
    </div>
  );
};

/** Таймер «12:00»: цифры стоят; круг заполняется (через strokeDashoffset); после over — красная надпись под ним. */
export const Timer12: React.FC<{ at?: number; label?: string; over?: string; overAt?: number; fill?: number }> = ({ at = 0.05, label = "BONE-IN CHICKEN · FRYER", over, overAt, fill = 1 }) => {
  const { p } = useT();
  const k = p(at, at + 0.4, easeBack);
  const f = p(at + 0.2, at + 1.6) * fill;
  const ok = over && overAt !== undefined ? p(overAt, overAt + 0.35, easeBack) : 0;
  const R = 150, L = 2 * Math.PI * R;
  return (
    <div style={{ opacity: k, transform: `scale(${0.9 + 0.1 * k})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
      <div style={{ position: "relative", width: 360, height: 360 }}>
        <svg width={360} height={360} style={{ position: "absolute", inset: 0 }}>
          <circle cx={180} cy={180} r={R} stroke="rgba(255,255,255,.18)" strokeWidth={18} fill="rgba(4,32,42,.85)" />
          <circle cx={180} cy={180} r={R} stroke={C6.accent} strokeWidth={18} fill="none" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - f)} transform="rotate(-90 180 180)" />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SERIF, fontSize: 120, color: C6.ink }}>12:00</div>
      </div>
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 28, letterSpacing: "0.2em", color: C6.mint }}>{label}</div>
      {over && <div style={{ opacity: ok, transform: `translateY(${(1 - ok) * 16}px)`, fontFamily: SANS, fontWeight: 900, fontSize: 44, letterSpacing: "0.08em", color: "#fff", background: RED, padding: "8px 26px", borderRadius: 10 }}>{over}</div>}
    </div>
  );
};

/** Две вывески-колонки рядом: число ресторанов и деньги (Cane's против KFC). Только проявление. */
export const TwoChains: React.FC<{ at?: number; a: { name: string; rest: string; money: string }; b: { name: string; rest: string; money: string; at: number }; note?: string; noteAt?: number }> = ({ at = 0.05, a, b, note, noteAt }) => {
  const { p } = useT();
  const ka = p(at, at + 0.4, easeBack);
  const kb = p(b.at, b.at + 0.4, easeBack);
  const kn = note && noteAt !== undefined ? p(noteAt, noteAt + 0.35) : 0;
  const card = (c: { name: string; rest: string; money: string }, k: number, red: boolean) => (
    <div style={{ width: 560, height: 360, borderRadius: 20, background: red ? "rgba(200,16,46,.9)" : "rgba(4,32,42,.92)", border: `2px solid ${red ? "#ff9a9a" : "rgba(255,209,102,.4)"}`, boxShadow: "0 20px 50px rgba(0,0,0,.55)", opacity: k, transform: `translateY(${(1 - k) * 30}px)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 44, letterSpacing: "0.06em", color: C6.ink }}>{c.name}</div>
      <div style={{ fontFamily: SERIF, fontSize: 96, lineHeight: 1, color: C6.accent }}>{c.money}</div>
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: "0.12em", color: red ? "#ffe2e2" : C6.mint }}>{c.rest}</div>
    </div>
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 34 }}>
      <div style={{ display: "flex", gap: 60 }}>{card(a, ka, false)}{card(b, kb, true)}</div>
      {note && <div style={{ opacity: kn, fontFamily: SANS, fontWeight: 800, fontSize: 40, letterSpacing: "0.1em", color: C6.ink, background: "rgba(0,0,0,.45)", padding: "8px 24px", borderRadius: 10 }}>{note}</div>}
    </div>
  );
};

/** Два числа «было → стало» без стрелок вверх-вниз (UpDown T17 рисует ↑/↓ под цены — здесь вводило в заблуждение).
 *  bad — b красным (потеря), good — зелёным, иначе жёлтым. */
export const TwoNums: React.FC<{ at?: number; a: { label: string; value: string }; b: { label: string; value: string; at: number }; tone?: "bad" | "good" | "neutral"; note?: string; noteAt?: number }> = ({ at = 0.05, a, b, tone = "neutral", note, noteAt }) => {
  const { p } = useT();
  const ka = p(at, at + 0.4, easeBack);
  const kb = p(b.at, b.at + 0.4, easeBack);
  const kar = p(b.at - 0.15, b.at + 0.25);
  const kn = note && noteAt !== undefined ? p(noteAt, noteAt + 0.35) : 0;
  const col = tone === "bad" ? "#FF6B5B" : tone === "good" ? "#5BE49B" : C6.accent;
  const box = (c: { label: string; value: string }, k: number, color: string) => (
    <div style={{ width: 600, height: 300, borderRadius: 20, background: "rgba(4,32,42,.92)", border: "2px solid rgba(255,209,102,.35)", boxShadow: "0 20px 50px rgba(0,0,0,.55)", opacity: k, transform: `translateY(${(1 - k) * 26}px)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
      <div style={{ fontFamily: SERIF, fontSize: 130, lineHeight: 1, color }}>{c.value}</div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 28, letterSpacing: "0.12em", color: C6.mint, textAlign: "center", maxWidth: 540 }}>{c.label}</div>
    </div>
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        {box(a, ka, C6.ink)}
        <svg width={90} height={60} style={{ opacity: kar }}><path d="M 6 30 L 80 30 M 60 10 L 84 30 L 60 50" stroke={C6.accent} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
        {box(b, kb, col)}
      </div>
      {note && <div style={{ opacity: kn, fontFamily: SANS, fontWeight: 700, fontSize: 26, letterSpacing: "0.18em", color: C6.mint }}>{note}</div>}
    </div>
  );
};
