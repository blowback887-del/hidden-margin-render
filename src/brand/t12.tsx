import React from "react";
import { Easing } from "remotion";
import { useT } from "./hm";
import { C6, SANS, SERIF } from "./hm6";

// ===================================================================
// T12 «Pizza Hut Got Greedy. Now It's Empty.» (03.12.2026) — графика выпуска.
// Визуальная идея: БЛАНК ОФИЦИАНТКИ (GuestCheck). В 1997 на бланке — пицца, стол, официантка, refills, аркада.
//   В PART 3 тот же бланк 2025: строки зала зачёркнуты, вместо них коробка, сбор за доставку и чаевые.
//   Сквозной образ — пустая красная кабинка (сток/фото): в начале свет гаснет, в финале зажигается.
//   Отличие от T06 (растущий чек), T07 (след денег), T08 (табло), T09 (бирка), T10 (зал сверху).
// Нормы (урок T04): размеры заданы заранее; новое только проявляется (opacity/transform), соседи не двигаются.
// Цифры — из cloud/voice/t12-text/script.md (исследование — проект claude/t12-research.md).
// ===================================================================

const easeBack = Easing.out(Easing.back(1.4));
const HAND = "'Courier New', 'DejaVu Sans Mono', monospace";
const PAD = "#F4F1E4";
const PADLINE = "rgba(47,110,86,.35)";
const PADGREEN = "#2F6E56";
const INK = "#1F2A44";
const RED = "#C8102E";

export type GLine = { label: string; value?: string; at: number; strikeAt?: number; red?: boolean; hlAt?: number };

/** Бланк официантки «GUEST CHECK»: строки дописываются по одной, строки зала можно зачеркнуть (strikeAt). */
export const GuestCheck: React.FC<{ lines: GLine[]; year?: string; at?: number; w?: number; total?: { label: string; value: string; at: number }; stamp?: string; stampAt?: number; table?: string }> = ({ lines, year = "1997", at = 0.05, w = 640, total, stamp, stampAt, table = "12" }) => {
  const { p } = useT();
  const fs = w * 0.056;
  const lh = fs * 1.75;
  const k = p(at, at + 0.4, easeBack);
  const st = stampAt !== undefined ? p(stampAt, stampAt + 0.3, easeBack) : 0;
  return (
    <div style={{ opacity: Math.min(1, k * 1.4), translate: `0 ${(1 - k) * 40}px`, width: w, position: "relative", rotate: "-1.2deg", filter: "drop-shadow(0 30px 40px rgba(0,0,0,.45))" }}>
      <div style={{ background: PAD, borderRadius: 6, overflow: "hidden", fontFamily: SANS, color: PADGREEN }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: `${fs * 0.5}px ${fs * 0.8}px`, background: PADGREEN, color: PAD }}>
          <span style={{ fontWeight: 800, letterSpacing: "0.2em", fontSize: fs * 0.8 }}>GUEST CHECK</span>
          <span style={{ fontFamily: SERIF, fontSize: fs * 1.25 }}>{year}</span>
        </div>
        <div style={{ display: "flex", fontSize: fs * 0.55, letterSpacing: "0.14em", fontWeight: 700, borderBottom: `2px solid ${PADGREEN}` }}>
          {[["TABLE", table], ["GUESTS", "4"], ["SERVER", "#7"]].map(([a, b], i) => (
            <div key={i} style={{ flex: 1, padding: `${fs * 0.25}px ${fs * 0.5}px`, borderLeft: i ? `2px solid ${PADGREEN}` : undefined }}>
              {a} <span style={{ fontFamily: HAND, color: INK, fontSize: fs * 0.8, letterSpacing: 0 }}>{b}</span>
            </div>
          ))}
        </div>
        <div style={{ padding: `${fs * 0.2}px ${fs * 0.8}px ${fs * 0.4}px` }}>
          {lines.map((l, i) => {
            const o = p(l.at, l.at + 0.3);
            const s = l.strikeAt !== undefined ? p(l.strikeAt, l.strikeAt + 0.35) : 0;
            const hl = l.hlAt !== undefined ? p(l.hlAt, l.hlAt + 0.25) : 0;
            return (
              <div key={i} style={{ height: lh, position: "relative", borderBottom: `1.5px solid ${PADLINE}` }}>
                <div style={{ position: "absolute", left: -8, right: -8, top: 4, bottom: 4, background: "#FFD166", opacity: 0.7 * hl, borderRadius: 4 }} />
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: HAND, fontWeight: 700, fontSize: fs, color: l.red ? RED : INK, clipPath: `inset(-6px ${100 - 100 * o}% -6px -12px)`, opacity: 1 - 0.45 * s }}>
                  <span>{l.label}</span><span>{l.value ?? ""}</span>
                </div>
                <div style={{ position: "absolute", left: -6, right: -6, top: "50%", height: fs * 0.16, background: RED, borderRadius: 4, transform: `scaleX(${s})`, transformOrigin: "left", rotate: "-1.5deg" }} />
              </div>
            );
          })}
          {total && (
            <div style={{ height: lh * 1.1, display: "flex", alignItems: "center", justifyContent: "space-between", opacity: p(total.at, total.at + 0.3), fontFamily: HAND, fontWeight: 700, fontSize: fs * 1.2, color: INK, borderTop: `3px double ${PADGREEN}`, marginTop: 4 }}>
              <span style={{ fontFamily: SANS, letterSpacing: "0.14em", fontSize: fs * 0.7, color: PADGREEN }}>{total.label}</span><span>{total.value}</span>
            </div>
          )}
        </div>
      </div>
      {stamp && st > 0 && (
        <div style={{ position: "absolute", right: -w * 0.08, top: w * 0.12, rotate: "12deg", scale: String(0.6 + 0.4 * st), opacity: st, border: `${fs * 0.16}px solid ${RED}`, color: RED, borderRadius: 10, padding: `${fs * 0.2}px ${fs * 0.5}px`, fontFamily: SANS, fontWeight: 900, letterSpacing: "0.12em", fontSize: fs * 0.85, background: "rgba(244,241,228,.85)" }}>{stamp}</div>
      )}
    </div>
  );
};

/** Две ценовые бирки рядом (год → цена); под второй — примечание (note) в noteAt. */
export const TagPair: React.FC<{ at?: number; a: { price: string; year: string; sub?: string }; b: { price: string; year: string; sub?: string; at: number }; note?: string; noteAt?: number; w?: number }> = ({ at = 0.05, a, b, note, noteAt, w = 1300 }) => {
  const { p } = useT();
  const tag = (x: { price: string; year: string; sub?: string }, t0: number, hot: boolean) => {
    const k = p(t0, t0 + 0.4, easeBack);
    return (
      <div style={{ opacity: Math.min(1, k * 1.4), scale: String(0.85 + 0.15 * k), width: w * 0.36, position: "relative" }}>
        <div style={{ background: PAD, color: INK, borderRadius: "18px 18px 18px 18px", padding: "34px 30px 30px", textAlign: "center", boxShadow: "0 30px 60px rgba(0,0,0,.45)", position: "relative" }}>
          <div style={{ position: "absolute", left: "50%", top: 16, width: 22, height: 22, marginLeft: -11, borderRadius: 11, background: "#0a3a45" }} />
          <div style={{ fontFamily: SANS, fontWeight: 800, letterSpacing: "0.22em", fontSize: 30, color: hot ? RED : PADGREEN, marginTop: 18 }}>{x.year}</div>
          <div style={{ fontFamily: SERIF, fontSize: 150, lineHeight: 1.05, color: INK }}>{x.price}</div>
          {x.sub && <div style={{ fontFamily: SANS, fontWeight: 600, letterSpacing: "0.14em", fontSize: 24, color: "#5a5a5a" }}>{x.sub}</div>}
        </div>
      </div>
    );
  };
  return (
    <div style={{ width: w, display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }}>
      <div style={{ display: "flex", gap: w * 0.12, alignItems: "center" }}>
        {tag(a, at, false)}
        <div style={{ opacity: p(b.at - 0.2, b.at + 0.2), fontFamily: SERIF, fontSize: 90, color: C6.mint }}>→</div>
        {tag(b, b.at, true)}
      </div>
      {note && <div style={{ opacity: noteAt !== undefined ? p(noteAt, noteAt + 0.35) : 0, fontFamily: SANS, fontWeight: 700, letterSpacing: "0.16em", fontSize: 32, color: C6.accent, textAlign: "center" }}>{note}</div>}
    </div>
  );
};

/** Две стопки денег (1977 в сегодняшних деньгах против продажи 2026). Высоты — доли 0..1. */
export const MoneyStacks: React.FC<{ at?: number; a: { label: string; value: string; h: number; sub?: string }; b: { label: string; value: string; h: number; sub?: string; at: number }; H?: number }> = ({ at = 0.05, a, b, H = 520 }) => {
  const { p } = useT();
  const stack = (x: typeof a, t0: number, c: string) => {
    const k = p(t0, t0 + 0.9, Easing.out(Easing.cubic));
    const n = Math.round(x.h * 26);
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        <div style={{ opacity: p(t0 + 0.5, t0 + 0.9), fontFamily: SERIF, fontSize: 92, color: c }}>{x.value}</div>
        <div style={{ height: H, width: 300, display: "flex", flexDirection: "column-reverse", alignItems: "center", transform: `scaleY(${k})`, transformOrigin: "bottom" }}>
          {Array.from({ length: n }).map((_, i) => (
            <div key={i} style={{ width: 280 + ((i * 13) % 9) - 4, height: H / 26 - 3, marginTop: 3, borderRadius: 4, background: `linear-gradient(180deg, #8FD9A8, #3E9E64)`, boxShadow: "inset 0 0 0 2px rgba(20,70,40,.55)", translate: `${((i * 7) % 11) - 5}px 0` }} />
          ))}
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 800, letterSpacing: "0.16em", fontSize: 30, color: C6.ink }}>{x.label}</div>
        {x.sub && <div style={{ fontFamily: SANS, fontWeight: 600, letterSpacing: "0.12em", fontSize: 22, color: C6.mint }}>{x.sub}</div>}
      </div>
    );
  };
  return <div style={{ display: "flex", gap: 220, alignItems: "flex-end" }}>{stack(a, at, C6.money)}{stack(b, b.at, C6.accent)}</div>;
};

/** Квартальные столбики вниз (красные), появляются по одному. vals — проценты (отрицательные). */
export const QuarterBars: React.FC<{ at?: number; vals: number[]; labels: string[]; step?: number; w?: number; h?: number; title?: string; hideVals?: boolean; arrow?: boolean }> = ({ at = 0.05, vals, labels, step = 0.18, w = 1400, h = 340, title, hideVals, arrow }) => {
  const { p } = useT();
  const max = Math.max(...vals.map((v) => Math.abs(v)));
  const bw = (w / vals.length) * 0.6;
  return (
    <div style={{ width: w, position: "relative" }}>
      {title && <div style={{ textAlign: "center", fontFamily: SANS, fontWeight: 800, letterSpacing: "0.18em", fontSize: 30, color: C6.mint, marginBottom: 40, opacity: p(at, at + 0.3) }}>{title}</div>}
      <div style={{ height: 3, background: C6.ink, opacity: 0.6 * p(at, at + 0.3) }} />
      <div style={{ display: "flex", justifyContent: "space-around", height: h + 90 }}>
        {vals.map((v, i) => {
          const t0 = at + 0.2 + i * step;
          const k = p(t0, t0 + 0.35);
          return (
            <div key={i} style={{ width: bw, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ width: bw, height: (Math.abs(v) / max) * h, background: `linear-gradient(180deg, ${C6.loss}, ${C6.loss}88)`, borderRadius: "0 0 10px 10px", transform: `scaleY(${k})`, transformOrigin: "top" }} />
              {hideVals ? (arrow && <div style={{ marginTop: 8, opacity: k, fontFamily: SANS, fontWeight: 900, fontSize: 34, color: C6.loss }}>▼</div>) : <div style={{ marginTop: 10, opacity: k, fontFamily: SANS, fontWeight: 700, fontSize: 24, color: C6.loss }}>{v > 0 ? "+" : "−"}{Math.abs(v)}%</div>}
              <div style={{ marginTop: 4, opacity: k, fontFamily: SANS, fontWeight: 600, fontSize: 20, letterSpacing: "0.08em", color: C6.mint }}>{labels[i]}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Сетка точек-ресторанов: каждая точка = 100 ресторанов; в goneAt гаснут (from − to) точек. */
export const StoreDots: React.FC<{ at?: number; from: number; to: number; goneAt: number; aAt?: number; cols?: number; cell?: number; aLabel?: string; bLabel?: string }> = ({ at = 0.05, from, to, goneAt, aAt, cols = 15, cell = 64, aLabel = "2019 · ~7,500", bLabel = "END OF 2025 · ~6,300" }) => {
  const { p } = useT();
  const gone = p(goneAt, goneAt + 1.6, Easing.inOut(Easing.cubic));
  const lost = from - to;
  const order = Array.from({ length: from }, (_, i) => i).sort((a, b) => ((a * 41) % 97) - ((b * 41) % 97));
  const rank: number[] = []; order.forEach((s, i) => (rank[s] = i));
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30, opacity: p(at, at + 0.4) }}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${cell}px)`, gap: 10 }}>
        {Array.from({ length: from }).map((_, i) => {
          const off = rank[i] < lost * gone ? 1 : 0;
          return <div key={i} style={{ width: cell, height: cell * 0.62, borderRadius: 8, background: off ? "rgba(247,244,236,.07)" : RED, boxShadow: off ? `inset 0 0 0 2px rgba(247,244,236,.15)` : `0 0 18px ${RED}66`, clipPath: "polygon(50% 0, 100% 45%, 100% 100%, 0 100%, 0 45%)" }} />;
        })}
      </div>
      <div style={{ display: "flex", gap: 120, fontFamily: SANS, fontWeight: 800, letterSpacing: "0.14em", fontSize: 32 }}>
        <span style={{ color: C6.ink, opacity: aAt !== undefined ? p(aAt, aAt + 0.3) : 1 - 0.5 * gone }}>{aLabel}</span>
        <span style={{ color: C6.loss, opacity: gone }}>{bLabel}</span>
      </div>
      <div style={{ fontFamily: SANS, fontWeight: 700, letterSpacing: "0.14em", fontSize: 30, color: C6.mint }}>EACH ROOF = ~100 U.S. RESTAURANTS</div>
    </div>
  );
};

/** Две полосы-гонки (Pizza Hut против Domino's): в toAt вторая растёт, первая проседает (через scaleX). */
export const SalesRace: React.FC<{ at?: number; a: { label: string; value: string; v: number; v2?: number; value2?: string }; b: { label: string; value: string; v: number; v2?: number; value2?: string }; toAt?: number; w?: number; max?: number; note?: string }> = ({ at = 0.05, a, b, toAt, w = 1300, max, note }) => {
  const { p } = useT();
  const M = max ?? Math.max(a.v, b.v, a.v2 ?? 0, b.v2 ?? 0);
  const go = toAt !== undefined ? p(toAt, toAt + 1.3, Easing.inOut(Easing.cubic)) : 0;
  const bar = (x: typeof a, c: string, i: number) => {
    const k = p(at + i * 0.3, at + i * 0.3 + 0.6);
    const v = x.v + ((x.v2 ?? x.v) - x.v) * go;
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 30, height: 130 }}>
        <div style={{ width: 300, textAlign: "right", fontFamily: SANS, fontWeight: 800, letterSpacing: "0.12em", fontSize: 34, color: C6.ink }}>{x.label}</div>
        <div style={{ width: w - 620, height: 90, position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(90deg, ${c}, ${c}aa)`, borderRadius: 12, transform: `scaleX(${(v / M) * k})`, transformOrigin: "left", boxShadow: `0 0 40px ${c}33` }} />
        </div>
        <div style={{ width: 260, fontFamily: SERIF, fontSize: 64, color: C6.ink, opacity: k, position: "relative" }}>
          <span style={{ position: "absolute", left: 0, top: "50%", translate: "0 -50%", opacity: 1 - go }}>{x.value}</span>
          <span style={{ position: "absolute", left: 0, top: "50%", translate: "0 -50%", opacity: go }}>{x.value2 ?? x.value}</span>
        </div>
      </div>
    );
  };
  return (
    <div style={{ width: w, display: "flex", flexDirection: "column", gap: 20 }}>
      {bar(a, RED, 0)}
      {bar(b, "#3E8EDE", 1)}
      {note && <div style={{ textAlign: "center", marginTop: 20, fontFamily: SANS, fontWeight: 700, letterSpacing: "0.16em", fontSize: 26, color: C6.mint, opacity: go || p(at + 0.8, at + 1.1) }}>{note}</div>}
    </div>
  );
};
