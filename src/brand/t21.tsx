import React from "react";
import { Easing, Img, staticFile } from "remotion";
import { useT } from "./hm";
import { C6, SANS, SERIF } from "./hm6";

// ===================================================================
// T21 «Same 20% Fee. Two Restaurants. Who Gets the Money?» (14.12.2026) — графика выпуска.
// Визуальная идея: ПУСТАЯ СТРОКА TIP под суммой. Чек-пример $100 → $120 → $140 открывает ролик и возвращается в финале.
// TwoMenus — две сноски меню рядом (Daniel's и Firn), маркер ложится на строку «retained» / «distributed».
// Цвета — только из C6 (theme), размеры заданы заранее, новое только проявляется.
// ===================================================================

const easeBack = Easing.out(Easing.back(1.4));
const MONO = "'Courier New', 'DejaVu Sans Mono', monospace";

type CRow = { label: string; value: string; at: number; color?: string; blank?: boolean; fill?: { value: string; at: number } };

/** Чек-пример: подпись «EXAMPLE · BEFORE TAX», строки проявляются в свои at, пустая строка TIP — подчёркивание. */
export const CheckMath: React.FC<{ at?: number; rows: CRow[]; total?: { value: string; at: number; color?: string }; head?: string; w?: number }> = ({ at = 0.05, rows, total, head = "EXAMPLE · BEFORE TAX", w = 860 }) => {
  const { p } = useT();
  const k = p(at, at + 0.45, easeBack);
  return (
    <div style={{ width: w, opacity: Math.min(1, k * 1.4), translate: `0 ${(1 - k) * 40}px`, rotate: "-1.5deg", background: C6.ink, color: C6.bgDeep, borderRadius: 6, padding: "36px 46px 40px", boxShadow: "0 30px 60px rgba(0,0,0,.55)", fontFamily: MONO }}>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 24, letterSpacing: "0.16em", color: C6.bgTop, marginBottom: 18 }}>{head}</div>
      {rows.map((r, i) => {
        const q = p(r.at, r.at + 0.35);
        return (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontSize: 44, fontWeight: 700, lineHeight: 1.5, gap: 40, whiteSpace: "nowrap", opacity: q, translate: `${(1 - q) * -16}px 0` }}>
            <span>{r.label}</span>
            {r.blank ? (
              <span style={{ position: "relative", width: 200, borderBottom: `5px solid ${C6.bgDeep}`, height: 44 }}>
                {r.fill && <span style={{ position: "absolute", right: 6, bottom: 2, fontFamily: SERIF, fontStyle: "italic", fontSize: 50, color: C6.loss, opacity: p(r.fill.at, r.fill.at + 0.4), rotate: "-4deg" }}>{r.fill.value}</span>}
              </span>
            ) : <span style={{ color: r.color }}>{r.value}</span>}
          </div>
        );
      })}
      {total && (() => {
        const q = p(total.at, total.at + 0.4, easeBack);
        return (
          <div style={{ marginTop: 14, borderTop: `4px dashed ${C6.bgDeep}`, paddingTop: 14, display: "flex", justifyContent: "space-between", alignItems: "baseline", opacity: Math.min(1, q * 1.4) }}>
            <span style={{ fontSize: 44, fontWeight: 800 }}>TOTAL</span>
            <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 84, color: total.color ?? C6.bgDeep, scale: String(0.8 + 0.2 * q) }}>{total.value}</span>
          </div>
        );
      })()}
    </div>
  );
};

type Box = { x: number; y: number; w: number; h: number };
type MenuSide = { src: string; size: [number, number]; crop: Box; mark?: Box & { at: number }; name: string; tag: string; tagAt: number; tagColor?: string };

/** Две сноски меню рядом: кадр документа (crop в пикселях картинки), маркер на строке, сверху имя, снизу вывод. */
export const TwoMenus: React.FC<{ at?: number; a: MenuSide; b: MenuSide & { at?: number }; pw?: number; ph?: number; stack?: boolean }> = ({ at = 0.05, a, b, pw = 820, ph = 520, stack = false }) => {
  const { t, p } = useT();
  const side = (s: MenuSide, t0: number) => {
    const k = p(t0, t0 + 0.4, easeBack);
    const sc = Math.min(pw / s.crop.w, ph / s.crop.h) * (1 + 0.03 * Math.min(1, Math.max(0, t - t0) / 6));
    const cx = s.crop.x + s.crop.w / 2, cy = s.crop.y + s.crop.h / 2;
    const m = s.mark ? p(s.mark.at, s.mark.at + 0.5) : 0;
    const g = p(s.tagAt, s.tagAt + 0.35, easeBack);
    return (
      <div style={{ width: pw, opacity: Math.min(1, k * 1.4), translate: `0 ${(1 - k) * 30}px` }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 30, letterSpacing: "0.14em", color: C6.ink, marginBottom: stack ? 10 : 14, textShadow: "0 2px 10px rgba(0,0,0,.6)" }}>{s.name}</div>
        <div style={{ position: "relative", width: pw, height: ph, overflow: "hidden", borderRadius: 10, background: C6.ink, boxShadow: `inset 0 0 0 2px ${C6.line}, 0 30px 60px rgba(0,0,0,.5)` }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: s.size[0], height: s.size[1], transformOrigin: "0 0", transform: `translate(${pw / 2 - cx * sc}px, ${ph / 2 - cy * sc}px) scale(${sc})` }}>
            <Img src={staticFile(s.src)} style={{ position: "absolute", left: 0, top: 0, width: s.size[0], height: s.size[1] }} />
            {s.mark && <div style={{ position: "absolute", left: s.mark.x - 6, top: s.mark.y - 4, width: (s.mark.w + 12) * m, height: s.mark.h + 8, background: "rgba(255,209,102,.6)", mixBlendMode: "multiply", borderRadius: 4 }} />}
          </div>
        </div>
        <div style={{ marginTop: stack ? 12 : 18, opacity: Math.min(1, g * 1.4), scale: String(0.9 + 0.1 * g), transformOrigin: "left center", display: "inline-block", padding: "10px 22px", borderRadius: 8, background: C6.panel, boxShadow: `inset 0 0 0 2px ${s.tagColor ?? C6.accent}`, fontFamily: SANS, fontWeight: 800, fontSize: 34, letterSpacing: "0.06em", color: s.tagColor ?? C6.accent }}>{s.tag}</div>
      </div>
    );
  };
  return (
    <div style={{ display: "flex", flexDirection: stack ? "column" : "row", gap: stack ? 34 : 70, alignItems: "flex-start" }}>
      {side(a, at)}
      {side(b, b.at ?? at + 0.4)}
    </div>
  );
};

/** Карточка цитаты: текст дословно, имя и источник подписью; размер шрифта задаётся (длинные цитаты — мельче). */
export const QuoteCard: React.FC<{ at?: number; text: string; who: string; src: string; w?: number; size?: number }> = ({ at = 0.05, text, who, src, w = 1500, size = 72 }) => {
  const { p } = useT();
  const k = p(at, at + 0.4, easeBack);
  return (
    <div style={{ width: w, opacity: Math.min(1, k * 1.4), translate: `0 ${(1 - k) * 40}px`, rotate: "-1deg", background: C6.ink, color: C6.bgDeep, borderRadius: 6, padding: "50px 70px", boxShadow: "0 30px 50px rgba(0,0,0,.5)" }}>
      <div style={{ fontFamily: SERIF, fontSize: size, lineHeight: 1.14 }}>{`“${text}”`}</div>
      <div style={{ marginTop: 26, fontFamily: SANS, fontWeight: 800, fontSize: 32, letterSpacing: "0.08em" }}>{who}</div>
      <div style={{ marginTop: 6, fontFamily: SANS, fontWeight: 600, fontSize: 24, letterSpacing: "0.14em", color: C6.bgTop }}>{src}</div>
    </div>
  );
};
