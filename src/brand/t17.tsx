import React from "react";
import { Easing } from "remotion";
import { useT } from "./hm";
import { C6, SANS, SERIF } from "./hm6";

// ===================================================================
// T17 «Your Favorite Restaurants Got Greedy. Now 8 of Them Are Closing» (10.12.2026) — графика выпуска.
// Визуальная идея: ТАБЛИЧКА «CLOSED» НА ДВЕРИ + ТАБЛО ОТСЧЁТА.
//   CountCard — заставка номера: крупный «#8», имя сети и бумажная табличка CLOSED (у каждой главы своя дата).
//   CountBoard — сквозное табло 8 → 1: в начале все строки «?», к «4 down» открыто четыре, к «Two left» шесть, в финале все восемь
//   под штампом CLOSED. ClosedSign — бумажная табличка поверх фото двери (начало и финал).
//   Отличие от T14 (лот аукциона), T16 (ценник как обещание), T12 (бланк официантки).
// Нормы (урок T04): размеры заданы заранее; новое только проявляется (opacity/transform), соседи не двигаются.
// ===================================================================

const easeBack = Easing.out(Easing.back(1.4));
const PAPER = "#F4F1E4";
const INK = "#1F2A44";
const RED = "#C8102E";
const MONO = "'Courier New', 'DejaVu Sans Mono', monospace";
const shadow = "0 4px 24px rgba(0,0,0,.55)";

/** Бумажная табличка «SORRY, WE'RE CLOSED» на шнурке. sub — строка от руки под словом (дата, «FOR GOOD»). */
export const ClosedSign: React.FC<{ at?: number; text?: string; top?: string; sub?: string; subAt?: number; w?: number; tilt?: number }> = ({ at = 0.05, text = "CLOSED", top = "SORRY, WE'RE", sub, subAt, w = 620, tilt = -3 }) => {
  const { p } = useT();
  const k = p(at, at + 0.35, easeBack);
  const sk = sub ? p(subAt ?? at + 0.3, (subAt ?? at + 0.3) + 0.3) : 0;
  const h = w * 0.56;
  return (
    <div style={{ position: "relative", width: w, height: h + w * 0.2, opacity: k, transform: `translateY(${(1 - k) * -40}px) rotate(${tilt}deg)`, transformOrigin: "50% 0%" }}>
      <svg width={w} height={w * 0.2} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={`M ${w * 0.22} ${w * 0.2} L ${w * 0.5} 6 L ${w * 0.78} ${w * 0.2}`} stroke="#2a2a2a" strokeWidth={4} fill="none" />
        <circle cx={w * 0.5} cy={8} r={9} fill="#9a9a9a" stroke="#555" strokeWidth={2} />
      </svg>
      <div style={{ position: "absolute", top: w * 0.2, left: 0, width: w, height: h, background: PAPER, borderRadius: 10, boxShadow: "0 18px 50px rgba(0,0,0,.6)", border: `6px solid ${RED}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: w * 0.01 }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: w * 0.06, letterSpacing: "0.2em", color: INK }}>{top}</div>
        <div style={{ fontFamily: SERIF, fontSize: w * 0.22, lineHeight: 1, color: RED }}>{text}</div>
        {sub && <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: w * 0.055, color: INK, opacity: sk, letterSpacing: "0.06em" }}>{sub}</div>}
      </div>
    </div>
  );
};

/** Заставка номера отсчёта: «#8» крупно, имя сети, маленькая табличка CLOSED с датой. */
export const CountCard: React.FC<{ n: number; name: string; at?: number; nameAt?: number; sub?: string; hideName?: boolean }> = ({ n, name, at = 0.05, nameAt, sub, hideName }) => {
  const { p } = useT();
  const k = p(at, at + 0.45, easeBack);
  const nk = hideName ? 0 : p(nameAt ?? at + 0.25, (nameAt ?? at + 0.25) + 0.4);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 90 }}>
      <div style={{ fontFamily: SERIF, fontSize: 380, lineHeight: 0.9, color: C6.accent, textShadow: shadow, opacity: k, transform: `scale(${0.85 + 0.15 * k})` }}>#{n}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 26, minWidth: 760 }}>
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: "0.3em", color: C6.mint, opacity: k }}>NUMBER {["", "ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX", "SEVEN", "EIGHT"][n]}</div>
        <div style={{ fontFamily: SERIF, fontSize: 118, lineHeight: 1, color: C6.ink, textShadow: shadow, opacity: nk, transform: `translateY(${(1 - nk) * 24}px)` }}>{name}</div>
        {sub && <div style={{ alignSelf: "flex-start", opacity: nk, background: PAPER, border: `4px solid ${RED}`, borderRadius: 8, padding: "8px 22px", fontFamily: SANS, fontWeight: 800, fontSize: 30, letterSpacing: "0.14em", color: RED, transform: "rotate(-2deg)" }}>{sub}</div>}
      </div>
    </div>
  );
};

/** Табло отсчёта 8 → 1. open — сколько строк сверху открыто (с #8); новые строки проявляются в свои at. stampAt — штамп CLOSED на открытых строках. */
export const CountBoard: React.FC<{ at?: number; names?: string[]; open?: number; openAt?: number[]; stampAt?: number; hl?: number; hlAt?: number; title?: string; stampText?: string }> = ({ stampText = "CLOSING", at = 0.05, names = ["APPLEBEE'S", "JACK IN THE BOX", "RED LOBSTER", "HARDEE'S", "PIZZA HUT", "WENDY'S", "KFC", "DENNY'S"], open = 0, openAt = [], stampAt, hl, hlAt, title = "8 CHAINS · FROM THE MILDEST TO THE WORST" }) => {
  const { p } = useT();
  const k = p(at, at + 0.4);
  const W = 1180, rh = 84;
  return (
    <div style={{ width: W, opacity: k, background: "rgba(4,32,42,.9)", borderRadius: 18, padding: "30px 44px", boxShadow: "0 20px 60px rgba(0,0,0,.55)", border: "1px solid rgba(255,209,102,.25)" }}>
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 24, letterSpacing: "0.22em", color: C6.mint, marginBottom: 14 }}>{title}</div>
      {names.map((nm, i) => {
        const n = 8 - i;
        const isOpen = i < open;
        const ok = isOpen ? (openAt[i] !== undefined ? p(openAt[i], openAt[i] + 0.35) : 1) : 0;
        const sk = isOpen && stampAt !== undefined ? p(stampAt + i * 0.06, stampAt + i * 0.06 + 0.2, easeBack) : 0;
        const hk = hl === n && hlAt !== undefined ? p(hlAt, hlAt + 0.3) : hl === n ? 1 : 0;
        return (
          <div key={i} style={{ position: "relative", height: rh, display: "flex", alignItems: "center", gap: 34, borderTop: i ? "1px solid rgba(247,244,236,.1)" : undefined, background: hk ? `rgba(255,209,102,${0.16 * hk})` : undefined, borderRadius: 8 }}>
            <div style={{ width: 110, fontFamily: SERIF, fontSize: 56, color: C6.accent, textAlign: "right" }}>#{n}</div>
            <div style={{ position: "relative", flex: 1, height: rh }}>
              <div style={{ position: "absolute", left: 0, top: 0, height: rh, display: "flex", alignItems: "center", fontFamily: SERIF, fontSize: 52, color: "rgba(247,244,236,.28)", opacity: 1 - ok }}>?</div>
              <div style={{ position: "absolute", left: 0, top: 0, height: rh, display: "flex", alignItems: "center", fontFamily: SANS, fontWeight: 800, fontSize: 46, letterSpacing: "0.04em", color: C6.ink, opacity: ok }}>{nm}</div>
            </div>
            <div style={{ width: 230, display: "flex", justifyContent: "center", opacity: sk, transform: `scale(${1.6 - 0.6 * sk}) rotate(-6deg)` }}>
              <div style={{ border: `4px solid ${C6.loss}`, color: C6.loss, fontFamily: SANS, fontWeight: 900, fontSize: 30, letterSpacing: "0.14em", padding: "4px 14px", borderRadius: 6 }}>{stampText}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Штаты: фишки с сокращениями, гаснут (становятся тёмными с красной точкой) в darkAt. */
export const StateChips: React.FC<{ at?: number; states: string[]; darkAt?: number; step?: number; title?: string; sub?: string; subAt?: number }> = ({ at = 0.05, states, darkAt, step = 0.12, title, sub, subAt }) => {
  const { p } = useT();
  const k = p(at, at + 0.4);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30, opacity: k }}>
      {title && <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: "0.22em", color: C6.mint, textShadow: shadow }}>{title}</div>}
      <div style={{ display: "flex", gap: 22, flexWrap: "wrap", justifyContent: "center", maxWidth: 1500 }}>
        {states.map((s, i) => {
          const ck = p(at + i * step, at + i * step + 0.3, easeBack);
          const dk = darkAt !== undefined ? p(darkAt + i * 0.1, darkAt + i * 0.1 + 0.3) : 0;
          return (
            <div key={i} style={{ position: "relative", width: 150, height: 120, borderRadius: 14, opacity: ck, transform: `scale(${0.8 + 0.2 * ck})`, background: dk ? `rgba(10,14,18,${0.5 + 0.4 * dk})` : "rgba(255,209,102,.95)", border: `3px solid ${dk ? "rgba(255,107,91,.8)" : C6.accent}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: shadow }}>
              <div style={{ fontFamily: SERIF, fontSize: 64, color: dk > 0.5 ? "rgba(247,244,236,.55)" : "#062a33" }}>{s}</div>
              <div style={{ position: "absolute", right: 12, top: 12, width: 16, height: 16, borderRadius: 8, background: C6.loss, opacity: dk }} />
            </div>
          );
        })}
      </div>
      {sub && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 40, letterSpacing: "0.06em", color: C6.ink, textShadow: shadow, opacity: p(subAt ?? at + 1, (subAt ?? at + 1) + 0.35) }}>{sub}</div>}
    </div>
  );
};

/** Две стрелки: «цены ↑» и «продажи ↓». */
export const UpDown: React.FC<{ at?: number; a: { label: string; value: string }; b: { label: string; value: string; at: number }; note?: string; noteAt?: number }> = ({ at = 0.05, a, b, note, noteAt }) => {
  const { p } = useT();
  const ka = p(at, at + 0.4, easeBack);
  const kb = p(b.at, b.at + 0.4, easeBack);
  const box = (lab: string, val: string, k: number, up: boolean) => (
    <div style={{ width: 600, height: 430, borderRadius: 22, background: "rgba(4,32,42,.88)", border: `3px solid ${up ? C6.accent : C6.loss}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, opacity: k, transform: `translateY(${(1 - k) * (up ? 40 : -40)}px)`, boxShadow: shadow }}>
      <svg width={120} height={120} viewBox="0 0 120 120"><path d={up ? "M60 12 L106 70 L76 70 L76 110 L44 110 L44 70 L14 70 Z" : "M60 108 L106 50 L76 50 L76 10 L44 10 L44 50 L14 50 Z"} fill={up ? C6.accent : C6.loss} /></svg>
      <div style={{ fontFamily: SERIF, fontSize: 150, lineHeight: 1, color: up ? C6.accent : C6.loss }}>{val}</div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, letterSpacing: "0.16em", color: C6.ink }}>{lab}</div>
    </div>
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }}>
      <div style={{ display: "flex", gap: 80 }}>{box(a.label, a.value, ka, true)}{box(b.label, b.value, kb, false)}</div>
      {note && <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: "0.18em", color: C6.mint, opacity: p(noteAt ?? b.at + 0.6, (noteAt ?? b.at + 0.6) + 0.3) }}>{note}</div>}
    </div>
  );
};

/** Меню-доска с двумя ценами: старая (зачёркивается) → новая. Для «2 for $20 → 2 for $25». */
export const MenuDeal: React.FC<{ at?: number; title: string; old: string; oldYear: string; now: string; nowYear: string; nowAt: number; note?: string; noteAt?: number }> = ({ at = 0.05, title, old, oldYear, now, nowYear, nowAt, note, noteAt }) => {
  const { p } = useT();
  const k = p(at, at + 0.4, easeBack);
  const st = p(nowAt - 0.15, nowAt + 0.25);
  const nk = p(nowAt, nowAt + 0.4, easeBack);
  const nt = note ? p(noteAt ?? nowAt + 1, (noteAt ?? nowAt + 1) + 0.35) : 0;
  return (
    <div style={{ width: 1200, padding: "40px 60px", borderRadius: 22, background: "#1b1b1b", border: "10px solid #5b3b22", boxShadow: "0 24px 60px rgba(0,0,0,.6)", opacity: k, transform: `scale(${0.92 + 0.08 * k})`, display: "flex", flexDirection: "column", gap: 26 }}>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 32, letterSpacing: "0.24em", color: C6.mint }}>{title}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 60 }}>
        <div style={{ position: "relative" }}>
          <div style={{ fontFamily: SERIF, fontSize: 130, color: "rgba(247,244,236,.9)" }}>{old}</div>
          <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: "0.2em", color: C6.ink, opacity: 0.7 }}>{oldYear}</div>
          <div style={{ position: "absolute", left: -10, right: -10, top: 80, height: 10, background: C6.loss, transform: `scaleX(${st})`, transformOrigin: "left", borderRadius: 5 }} />
        </div>
        <div style={{ opacity: nk, transform: `translateX(${(1 - nk) * 30}px)` }}>
          <div style={{ fontFamily: SERIF, fontSize: 150, color: C6.accent }}>{now}</div>
          <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: "0.2em", color: C6.accent }}>{nowYear}</div>
        </div>
      </div>
      {note && <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C6.ink, opacity: nt, borderTop: "1px solid rgba(247,244,236,.2)", paddingTop: 18 }}>{note}</div>}
    </div>
  );
};

/** Сетка точек-ресторанов: в goneAt все гаснут разом (Hardee's: 77 за один раз). */
export const DotGrid: React.FC<{ at?: number; n: number; goneAt: number; cols?: number; cell?: number; aLabel: string; bLabel: string }> = ({ at = 0.05, n, goneAt, cols = 11, cell = 62, aLabel, bLabel }) => {
  const { p } = useT();
  const g = p(goneAt, goneAt + 0.5);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 34, opacity: p(at, at + 0.4) }}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${cell}px)`, gap: 14 }}>
        {Array.from({ length: n }).map((_, i) => (
          <div key={i} style={{ width: cell, height: cell, borderRadius: cell / 2, background: C6.accent, opacity: 1 - 0.88 * g, boxShadow: g < 0.5 ? `0 0 16px ${C6.accent}88` : undefined }} />
        ))}
      </div>
      <div style={{ display: "flex", gap: 120, fontFamily: SANS, fontWeight: 800, letterSpacing: "0.12em", fontSize: 40, whiteSpace: "nowrap" }}>
        <span style={{ color: C6.ink }}>{aLabel}</span>
        <span style={{ color: C6.loss, opacity: g }}>{bLabel}</span>
      </div>
    </div>
  );
};
