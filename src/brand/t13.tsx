import React from "react";
import { Easing } from "remotion";
import { useT } from "./hm";
import { C6, SANS, SERIF } from "./hm6";

// ===================================================================
// T13 «Subway Got Greedy. Now It's Empty.» (04.12.2026) — графика выпуска.
// Визуальная идея: КАРТОЧКА ЛОЯЛЬНОСТИ со штампами (StampCard). В начале — 3 штампа + «FREE», потом штамп VOID;
//   в PART 2 та же карточка 2008 года с ценой $5 в каждом кружке; в PART 5 возвращается и гасится VOID;
//   в PART 6 её место занимает телефон с кодом. Сквозной образ — ценник футлонга (PriceFlip13: $5 → $14).
//   Отличие от T12 (бланк официантки), T10 (зал сверху), T06 (растущий чек).
// Нормы (урок T04): размеры заданы заранее; новое только проявляется (opacity/transform), соседи не двигаются.
// Оформление своё (бумага, тушь, наши цвета) — не под официальный материал бренда.
// ===================================================================

const easeBack = Easing.out(Easing.back(1.4));
const PAPER = "#F4F1E4";
const INK = "#1F2A44";
const RED = "#C8102E";
const MONO = "'Courier New', 'DejaVu Sans Mono', monospace";

/** Карточка «BUY 3, 4TH FREE»: 4 кружка; stamps — время появления штампа в кружке 1..3, freeAt — «FREE» в 4-м, voidAt — штамп VOID. */
export const StampCard: React.FC<{ at?: number; stamps?: number[]; freeAt?: number; voidAt?: number; title?: string; sub?: string; mark?: string; w?: number; year?: string }> = ({ at = 0.05, stamps = [], freeAt, voidAt, title = "SUB CLUB", sub = "BUY 3 FOOTLONGS · 4TH ONE FREE", mark = "✓", w = 1100, year }) => {
  const { p } = useT();
  const k = p(at, at + 0.4, easeBack);
  const v = voidAt !== undefined ? p(voidAt, voidAt + 0.25, easeBack) : 0;
  const d = w * 0.17;
  return (
    <div style={{ opacity: Math.min(1, k * 1.4), translate: `0 ${(1 - k) * 40}px`, width: w, position: "relative", rotate: "-1.5deg", filter: "drop-shadow(0 30px 40px rgba(0,0,0,.5))" }}>
      <div style={{ background: PAPER, borderRadius: 26, padding: `${w * 0.04}px ${w * 0.05}px`, color: INK, fontFamily: SANS, boxShadow: `inset 0 0 0 6px ${C6.bgTop}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontFamily: SERIF, fontSize: w * 0.075, color: C6.bgTop }}>{title}</span>
          {year && <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: w * 0.04 }}>{year}</span>}
        </div>
        <div style={{ fontWeight: 800, letterSpacing: "0.16em", fontSize: w * 0.026, marginTop: 6, color: "#5a6170" }}>{sub}</div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: w * 0.04 }}>
          {[0, 1, 2, 3].map((i) => {
            const isFree = i === 3;
            const t0 = isFree ? freeAt : stamps[i];
            const s = t0 !== undefined ? p(t0, t0 + 0.22, easeBack) : 0;
            return (
              <div key={i} style={{ width: d, height: d, borderRadius: d, border: `${w * 0.006}px dashed ${isFree ? "#B8860B" : "#8b8f99"}`, position: "relative", display: "flex", alignItems: "center", justifyContent: "center", background: isFree ? "rgba(255,209,102,.18)" : undefined }}>
                {!isFree && s === 0 && <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: d * 0.22, color: "#b5b8bf" }}>{i + 1}</span>}
                {isFree && s === 0 && <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: d * 0.17, color: "#B8860B" }}>FREE</span>}
                {s > 0 && (
                  <div style={{ position: "absolute", inset: d * 0.08, borderRadius: d, background: isFree ? C6.accent : C6.bgTop, opacity: s, scale: String(0.4 + 0.6 * s), rotate: `${(i * 23) % 30 - 12}deg`, display: "flex", alignItems: "center", justifyContent: "center", color: isFree ? INK : PAPER, fontFamily: isFree ? SANS : SERIF, fontWeight: 900, fontSize: isFree ? d * 0.2 : d * 0.38 }}>
                    {isFree ? "FREE" : mark}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      {v > 0 && (
        <div style={{ position: "absolute", left: "50%", top: "52%", translate: "-50% -50%", rotate: "-14deg", scale: String(1.6 - 0.6 * v), opacity: v, border: `${w * 0.012}px solid ${RED}`, color: RED, borderRadius: 14, padding: `${w * 0.006}px ${w * 0.04}px`, fontFamily: SANS, fontWeight: 900, letterSpacing: "0.12em", fontSize: w * 0.13, background: "rgba(244,241,228,.78)" }}>VOID</div>
      )}
    </div>
  );
};

/** Один ценник футлонга: цена перелистывается по списку в заданные моменты (без смены размера). */
export const PriceFlip13: React.FC<{ at?: number; steps: { price: string; at: number; year?: string; hot?: boolean }[]; label?: string; w?: number }> = ({ at = 0.05, steps, label = "ONE FOOTLONG", w = 620 }) => {
  const { p, t } = useT();
  const k = p(at, at + 0.4, easeBack);
  let cur = 0;
  steps.forEach((s, i) => { if (t >= s.at) cur = i; });
  const s = steps[cur];
  const flip = p(s.at, s.at + 0.18);
  return (
    <div style={{ opacity: Math.min(1, k * 1.4), scale: String(0.88 + 0.12 * k), width: w, background: PAPER, color: INK, borderRadius: 22, padding: "40px 30px 34px", textAlign: "center", boxShadow: "0 30px 60px rgba(0,0,0,.45)", position: "relative" }}>
      <div style={{ position: "absolute", top: 22, left: "50%", marginLeft: -16, width: 32, height: 32, borderRadius: 16, background: C6.bgDeep }} />
      <div style={{ fontFamily: SANS, fontWeight: 800, letterSpacing: "0.2em", fontSize: 28, marginTop: 30, color: "#5a6170" }}>{label}</div>
      <div style={{ fontFamily: SERIF, fontSize: w * 0.36 * Math.min(1, 3.2 / s.price.length), lineHeight: 1.05, whiteSpace: "nowrap", color: s.hot ? RED : INK, opacity: 0.25 + 0.75 * flip, translate: `0 ${(1 - flip) * -24}px` }}>{s.price}</div>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, minHeight: 40 }}>{s.year ?? ""}</div>
    </div>
  );
};

/** Квадратики-рестораны: from → to (каждый = ~N ресторанов); исчезают в goneAt. */
export const StoreGrid: React.FC<{ at?: number; from: number; to: number; goneAt: number; cols?: number; cell?: number; aLabel: string; bLabel: string; note: string }> = ({ at = 0.05, from, to, goneAt, cols = 14, cell = 62, aLabel, bLabel, note }) => {
  const { p } = useT();
  const gone = p(goneAt, goneAt + 1.8, Easing.inOut(Easing.cubic));
  const lost = from - to;
  const order = Array.from({ length: from }, (_, i) => i).sort((a, b) => ((a * 37) % 89) - ((b * 37) % 89));
  const rank: number[] = []; order.forEach((s, i) => (rank[s] = i));
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30, opacity: p(at, at + 0.4) }}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${cell}px)`, gap: 10 }}>
        {Array.from({ length: from }).map((_, i) => {
          const off = rank[i] < lost * gone ? 1 : 0;
          return <div key={i} style={{ width: cell, height: cell * 0.7, borderRadius: 8, background: off ? "rgba(247,244,236,.06)" : C6.money, boxShadow: off ? "inset 0 0 0 2px rgba(247,244,236,.14)" : `0 0 16px ${C6.money}55` }} />;
        })}
      </div>
      <div style={{ display: "flex", gap: 120, fontFamily: SANS, fontWeight: 800, letterSpacing: "0.14em", fontSize: 32 }}>
        <span style={{ color: C6.ink, opacity: 1 - 0.5 * gone }}>{aLabel}</span>
        <span style={{ color: C6.loss, opacity: gone }}>{bLabel}</span>
      </div>
      <div style={{ fontFamily: SANS, fontWeight: 700, letterSpacing: "0.14em", fontSize: 28, color: C6.mint }}>{note}</div>
    </div>
  );
};

/** Выручка против прибыли: 2023 и 2025, по два столбика (рост через scaleY). */
export const RevProfit: React.FC<{ at?: number; bAt: number; h?: number }> = ({ at = 0.05, bAt, h = 480 }) => {
  const { p } = useT();
  const max = 972;
  const col = (year: string, rev: number, revS: string, prof: number, profS: string, t0: number) => {
    const k = p(t0, t0 + 0.9, Easing.out(Easing.cubic));
    const bar = (v: number, c: string, s: string, lab: string) => (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 200 }}>
        <div style={{ fontFamily: SERIF, fontSize: 66, color: c, opacity: p(t0 + 0.5, t0 + 0.8), marginBottom: 10 }}>{s}</div>
        <div style={{ width: 150, height: h, display: "flex", alignItems: "flex-end" }}>
          <div style={{ width: "100%", height: Math.max(6, (h * v) / max), background: c, borderRadius: "12px 12px 0 0", transform: `scaleY(${k})`, transformOrigin: "bottom" }} />
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 800, letterSpacing: "0.14em", fontSize: 30, color: C6.mint, marginTop: 14 }}>{lab}</div>
      </div>
    );
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", opacity: p(t0 - 0.05, t0 + 0.2) }}>
        <div style={{ display: "flex", gap: 30 }}>{bar(rev, C6.blue, revS, "REVENUE")}{bar(prof, C6.money, profS, "PROFIT")}</div>
        <div style={{ fontFamily: SERIF, fontSize: 64, color: C6.ink, marginTop: 18, borderTop: `3px solid ${C6.line}`, paddingTop: 10, width: 460, textAlign: "center" }}>{year}</div>
      </div>
    );
  };
  return <div style={{ display: "flex", gap: 180 }}>{col("2023", 972, "$972M", 15.4, "$15M", at)}{bAt < 900 && col("2025", 925, "$925M", 689, "$689M", bAt)}</div>;
};

/** Три колонки-итог: подпись + стрелка вверх/вниз, каждая появляется в свой момент. */
export const ThreeArrows: React.FC<{ items: { label: string; up: boolean; at: number; color?: string }[] }> = ({ items }) => {
  const { p } = useT();
  return (
    <div style={{ display: "flex", gap: 90 }}>
      {items.map((it, i) => {
        const k = p(it.at, it.at + 0.35, easeBack);
        const c = it.color ?? (it.up ? C6.money : C6.loss);
        return (
          <div key={i} style={{ width: 420, height: 420, borderRadius: 30, background: C6.panel, boxShadow: `inset 0 0 0 2px ${C6.line}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, opacity: Math.min(1, k * 1.4), scale: String(0.85 + 0.15 * k) }}>
            <div style={{ fontFamily: SERIF, fontSize: 200, lineHeight: 1, color: c }}>{it.up ? "↑" : "↓"}</div>
            <div style={{ fontFamily: SANS, fontWeight: 800, letterSpacing: "0.14em", fontSize: 30, color: C6.ink, textAlign: "center", padding: "0 30px" }}>{it.label}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Два чека-расчёта рядом: было / стало (строки — моноширинным, итог крупно). */
export const RewardMath: React.FC<{ at?: number; bAt: number; noteAt?: number }> = ({ at = 0.05, bAt, noteAt }) => {
  const { p } = useT();
  const card = (t0: number, title: string, rows: [string, string][], total: string, col: string, crossed: boolean) => {
    const k = p(t0, t0 + 0.4, easeBack);
    return (
      <div style={{ opacity: Math.min(1, k * 1.4), translate: `0 ${(1 - k) * 30}px`, width: 600, padding: "34px 44px", background: PAPER, color: INK, fontFamily: MONO, boxShadow: "0 30px 60px rgba(0,0,0,.45)", position: "relative" }}>
        <div style={{ textAlign: "center", fontWeight: 700, fontSize: 30, letterSpacing: "0.18em", paddingBottom: 14, borderBottom: "2px dashed #9a9384" }}>{title}</div>
        {rows.map(([a, b], i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 32, lineHeight: 1.7 }}><span>{a}</span><span>{b}</span></div>)}
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 40, fontWeight: 700, borderTop: "3px double #9a9384", paddingTop: 12, marginTop: 8 }}><span>YOU GET</span><span style={{ color: col }}>{total}</span></div>
        {crossed && <div style={{ position: "absolute", left: 20, right: 20, top: "50%", height: 10, background: RED, borderRadius: 5, rotate: "-8deg", transform: `scaleX(${p(bAt, bAt + 0.4)})`, transformOrigin: "left", opacity: 0.9 }} />}
      </div>
    );
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
      <div style={{ display: "flex", gap: 90, alignItems: "flex-start" }}>
        {card(at, "BEFORE · DEC 2025", [["3 footlongs", "~$30+"]], "1 FOOTLONG", "#1d7a4f", true)}
        {card(bAt, "AFTER · APRIL 2026", [["You spend", "$40"], ["Points", "400"]], "$2", RED, false)}
      </div>
      {noteAt !== undefined && <div style={{ fontFamily: SANS, fontWeight: 800, letterSpacing: "0.14em", fontSize: 40, color: C6.accent, opacity: p(noteAt, noteAt + 0.3) }}>5 CENTS ON THE DOLLAR</div>}
    </div>
  );
};
