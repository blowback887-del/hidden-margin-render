import React from "react";
import { Easing } from "remotion";
import { useT } from "./hm";
import { C6, SANS, SERIF } from "./hm6";

// ===================================================================
// T15 «Tipping Got Greedy. Now Americans Are Done.» (06.12.2026) — графика выпуска.
// Визуальная идея (своя): ЭКРАН ЧАЕВЫХ (KioskScreen) — сам экран и есть «злодей» ролика.
//   Хук: экран самокассы с водой $6.49 и уже выбранными 18 %. Середина: кнопки 15/18/20 сами становятся 20/25/30.
//   Разворот: экран в спинке такси (TaxiScreen) — счётчик $14.90 → $15.00, кнопки прыгают на проценты.
//   Финал: тот же экран, палец нажимает NO TIP. Отличие от T14 (лот аукциона), T13 (карточка лояльности), T06 (TipScreen).
// Нормы (урок T04): размеры заданы заранее; новое только проявляется (opacity/transform), соседи не двигаются.
// ===================================================================

const easeBack = Easing.out(Easing.back(1.4));
const SCREEN = "#F4F6F5";
const DARK = "#16191b";
const GREEN = "#0E7C66";
const RED = "#C8102E";

type Line = { text: string; value: string; at?: number; hl?: boolean };

/** Экран оплаты самообслуживания. opts — кнопки; sel — выбранная заранее (подсвечена с начала); swapAt — кнопки меняются на opts2;
 *  noTip — кнопка NO TIP, noAt — её нажатие (кнопка зеленеет, строка чаевых исчезает). tip — строка чаевых в чеке. */
export const KioskScreen: React.FC<{
  at?: number; head?: string; lines?: Line[]; total?: string; totalAt?: number; prompt?: string; promptSub?: string;
  opts: string[]; amounts?: string[]; sel?: number; selAt?: number; opts2?: string[]; swapAt?: number;
  noTip?: boolean; noAt?: number; tip?: { text: string; value: string; at: number }; w?: number; sc?: number;
}> = ({ at = 0.05, head = "SELF CHECKOUT", lines = [], total, totalAt, prompt = "ADD A TIP?", promptSub, opts, amounts, sel, selAt, opts2, swapAt, noTip = true, noAt, tip, w = 760, sc = 1 }) => {
  const { p } = useT();
  const k = p(at, at + 0.4, easeBack);
  const sw = swapAt !== undefined ? p(swapAt, swapAt + 0.35) : 0;
  const sk = sel !== undefined ? (selAt !== undefined ? p(selAt, selAt + 0.25) : 1) : 0;
  const nk = noAt !== undefined ? p(noAt, noAt + 0.25) : 0;
  const u = w / 760;
  const btn = (label: string, i: number, list: string[], o: number) => {
    const on = sel === i ? sk * (1 - nk) : 0;
    return (
      <div key={label + i} style={{ position: "absolute", left: (i * (w - 80 * u)) / list.length + 6 * u, width: (w - 80 * u) / list.length - 12 * u, top: 0, height: 150 * u, opacity: o, borderRadius: 14 * u, background: on > 0.5 ? GREEN : "#fff", color: on > 0.5 ? "#fff" : DARK, boxShadow: `0 0 0 ${3 * u}px ${on > 0.5 ? GREEN : "#cfd6da"}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 58 * u }}>{label}</div>
        {amounts && list === opts && <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 28 * u, opacity: 0.75 }}>{amounts[i]}</div>}
      </div>
    );
  };
  return (
    <div style={{ opacity: Math.min(1, k * 1.4), scale: String((0.92 + 0.08 * k) * sc), width: w, padding: 22 * u, borderRadius: 40 * u, background: "#1d2226", boxShadow: "0 40px 90px rgba(0,0,0,.6), inset 0 0 0 4px #3a4248" }}>
      <div style={{ borderRadius: 20 * u, background: SCREEN, padding: `${26 * u}px ${34 * u}px ${30 * u}px`, color: DARK }}>
        <div style={{ textAlign: "center", fontFamily: SANS, fontWeight: 700, fontSize: 24 * u, letterSpacing: "0.22em", color: "#5b6268" }}>{head}</div>
        {lines.map((l, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", fontFamily: SANS, fontWeight: 600, fontSize: 34 * u, marginTop: 12 * u, opacity: l.at !== undefined ? p(l.at, l.at + 0.3) : 1, color: l.hl ? RED : DARK }}>
            <span>{l.text}</span><span>{l.value}</span>
          </div>
        ))}
        {tip && (
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: SANS, fontWeight: 800, fontSize: 34 * u, marginTop: 12 * u, color: RED, opacity: p(tip.at, tip.at + 0.3) * (1 - nk), textDecoration: nk > 0.5 ? "line-through" : "none" }}>
            <span>{tip.text}</span><span>{tip.value}</span>
          </div>
        )}
        {total && (
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: SANS, fontWeight: 800, fontSize: 44 * u, marginTop: 16 * u, paddingTop: 12 * u, borderTop: `2px solid #d5dadd`, opacity: totalAt !== undefined ? p(totalAt, totalAt + 0.3) : 1 }}>
            <span>TOTAL</span><span>{total}</span>
          </div>
        )}
        <div style={{ textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 46 * u, margin: `${26 * u}px 0 ${6 * u}px` }}>{prompt}</div>
        {promptSub && <div style={{ textAlign: "center", fontFamily: SANS, fontWeight: 500, fontSize: 26 * u, color: "#5b6268", marginBottom: 14 * u, lineHeight: 1.25 }}>{promptSub}</div>}
        <div style={{ position: "relative", height: 150 * u, margin: `${16 * u}px ${6 * u}px 0` }}>
          {opts.map((o, i) => btn(o, i, opts, 1 - sw))}
          {opts2 && opts2.map((o, i) => btn(o, i, opts2, sw))}
        </div>
        {noTip && (
          <div style={{ marginTop: 18 * u, height: 84 * u, borderRadius: 14 * u, background: nk > 0.5 ? GREEN : "#fff", color: nk > 0.5 ? "#fff" : "#5b6268", boxShadow: `0 0 0 ${3 * u}px ${nk > 0.5 ? GREEN : "#cfd6da"}`, scale: String(1 - 0.05 * Math.sin(nk * Math.PI)), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 800, fontSize: 38 * u, letterSpacing: "0.06em" }}>NO TIP</div>
        )}
      </div>
    </div>
  );
};

/** Такси NYC 2009: слева счётчик (LCD), справа экран в спинке сиденья. На clickAt счётчик переходит $14.90 → $15.00,
 *  и кнопки $2/$3/$4 меняются на 20/25/30 %. zeroAt — подсветка кнопки NO TIP. */
export const TaxiScreen: React.FC<{ sc?: number; at?: number; clickAt?: number; zeroAt?: number; from?: string; to?: string; a?: string[]; b?: string[] }> = ({ sc = 1, at = 0.05, clickAt, zeroAt, from = "$14.90", to = "$15.00", a = ["$2", "$3", "$4"], b = ["20%", "25%", "30%"] }) => {
  const { p } = useT();
  const k = p(at, at + 0.4, easeBack);
  const c = clickAt !== undefined ? p(clickAt, clickAt + 0.2) : 0;
  const z = zeroAt !== undefined ? p(zeroAt, zeroAt + 0.3, easeBack) : 0;
  const flash = clickAt !== undefined ? Math.max(0, 1 - Math.abs(p(clickAt - 0.1, clickAt + 0.5) - 0.3) * 3) : 0;
  const btn = (s: string, i: number, o: number, col: string) => (
    <div key={s + i} style={{ position: "absolute", left: i * 186, top: 0, width: 170, height: 130, opacity: o, borderRadius: 14, background: "#fff", boxShadow: `0 0 0 3px ${col}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 800, fontSize: 58, color: DARK }}>{s}</div>
  );
  return (
    <div style={{ display: "flex", gap: 70, alignItems: "center", scale: String(sc), opacity: Math.min(1, k * 1.4), translate: `0 ${(1 - k) * 40}px` }}>
      <div style={{ width: 520, padding: 28, borderRadius: 22, background: "#111", boxShadow: "0 30px 70px rgba(0,0,0,.6), inset 0 0 0 4px #333" }}>
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 24, letterSpacing: "0.24em", color: "#FFD166", marginBottom: 10 }}>FARE · NYC TAXI · 2009</div>
        <div style={{ position: "relative", height: 150, background: "#1a0606", borderRadius: 10, boxShadow: `inset 0 0 0 3px #3b1111, 0 0 ${40 * flash}px rgba(255,80,60,${0.8 * flash})` }}>
          {[from, to].map((v, i) => (
            <div key={v} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: i ? c : 1 - c, fontFamily: "'DejaVu Sans Mono', monospace", fontWeight: 700, fontSize: 112, color: "#FF4B3A", textShadow: "0 0 18px rgba(255,75,58,.7)" }}>{v}</div>
          ))}
        </div>
      </div>
      <div style={{ width: 640, padding: 22, borderRadius: 30, background: "#1d2226", boxShadow: "0 40px 90px rgba(0,0,0,.6), inset 0 0 0 4px #3a4248" }}>
        <div style={{ background: SCREEN, borderRadius: 16, padding: "26px 34px 30px", color: DARK }}>
          <div style={{ textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 44, marginBottom: 22 }}>ADD A TIP</div>
          <div style={{ position: "relative", height: 130 }}>
            {a.map((s, i) => btn(s, i, 1 - c, "#cfd6da"))}
            {b.map((s, i) => btn(s, i, c, "#cfd6da"))}
          </div>
          <div style={{ marginTop: 18, height: 80, borderRadius: 14, background: z > 0.5 ? RED : "#fff", color: z > 0.5 ? "#fff" : "#5b6268", boxShadow: `0 0 0 3px ${z > 0.5 ? RED : "#cfd6da"}`, scale: String(1 + 0.08 * z), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 800, fontSize: 38, letterSpacing: "0.06em" }}>NO TIP</div>
        </div>
      </div>
    </div>
  );
};

/** Три дороги: три указателя проявляются по очереди; hl — номер подсвеченной (с hlAt), остальные приглушены. */
export const ThreeRoads: React.FC<{ sc?: number; at?: number; roads: { text: string; sub: string; at: number }[]; hl?: number; hlAt?: number; allAt?: number }> = ({ sc = 1, at = 0.05, roads, hl, hlAt, allAt }) => {
  const { p } = useT();
  const h = hl !== undefined && hlAt !== undefined ? p(hlAt, hlAt + 0.3) : 0;
  const all = allAt !== undefined ? p(allAt, allAt + 0.4) : 0;
  return (
    <div style={{ display: "flex", gap: 44, scale: String(sc), opacity: p(at - 0.1, at + 0.1) }}>
      {roads.map((r, i) => {
        const q = p(r.at, r.at + 0.35, easeBack);
        const dim = hl !== undefined && hl !== i ? 1 - 0.55 * h * (1 - all) : 1;
        const lit = (hl === i ? h : 0) + all > 0.5;
        return (
          <div key={i} style={{ width: 470, height: 430, opacity: Math.min(1, q * 1.4) * dim, translate: `0 ${(1 - q) * 40}px`, background: C6.panel, borderRadius: 26, padding: "36px 40px", display: "flex", flexDirection: "column", gap: 18, boxShadow: `inset 0 0 0 4px ${lit ? C6.accent : C6.accent + "44"}` }}>
            <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 30, letterSpacing: "0.2em", color: C6.mint }}>ROAD {i + 1}</div>
            <div style={{ fontFamily: SERIF, fontSize: 68, lineHeight: 1.05, color: C6.ink }}>{r.text}</div>
            <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 32, lineHeight: 1.25, color: C6.accent }}>{r.sub}</div>
          </div>
        );
      })}
    </div>
  );
};
