import React from "react";
import { Easing } from "remotion";
import { useT } from "./hm";
import { C6, SANS, SERIF } from "./hm6";

// ===================================================================
// T16 «Walmart's New Price Tags Can Change While You Shop» (09.12.2026) — графика выпуска.
// Визуальная идея (своя): ЦЕННИК КАК ОБЕЩАНИЕ. Бумажный ценник (PaperTag) — обещание, которое видно глазами;
//   цифровой (ETag) — экран, цифры которого перещёлкиваются откуда-то издалека.
//   Хук: экран перещёлкивается сам. Середина: телефон менеджера (PhoneEntry) — $10 не встаёт.
//   Разворот: схема патента (PatentFlow) → две корзины Instacart (TwoPhones). Последствия: письма (LetterStack).
//   Финал: бумага 1962 против экрана 2026 (PromisePair). Отличие от T05 (ESL с красным огоньком «смотрит на тебя»),
//   T15 (экран чаевых), T14 (лот), T13 (карточка).
// Нормы (урок T04): размеры заданы заранее; новое только проявляется (opacity/transform), соседи не двигаются.
// ===================================================================

const easeBack = Easing.out(Easing.back(1.4));
const INK = "#15181b";
const EPAPER = "#E9EBE6";

const Note: React.FC<{ children: React.ReactNode; color?: string; size?: number; o?: number }> = ({ children, color = C6.mint, size = 24, o = 1 }) => (
  <div style={{ opacity: o, fontFamily: SANS, fontWeight: 700, fontSize: size, letterSpacing: "0.16em", color, textTransform: "uppercase", textAlign: "center" }}>{children}</div>
);

/** Цена «$4.98» → доллары крупно, центы надстрочно. */
const Price: React.FC<{ v: string; size: number; color?: string; blur?: number }> = ({ v, size, color = INK, blur = 0 }) => {
  const m = v.match(/^(\$?)(\d+)(?:\.(\d\d))?$/);
  if (!m) return <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: size * 0.62, color, filter: `blur(${blur}px)` }}>{v}</span>;
  return (
    <span style={{ display: "inline-flex", alignItems: "flex-start", fontFamily: SANS, fontWeight: 800, color, lineHeight: 1, filter: `blur(${blur}px)` }}>
      <span style={{ fontSize: size * 0.42, marginTop: size * 0.08 }}>{m[1]}</span>
      <span style={{ fontSize: size, letterSpacing: "-0.03em" }}>{m[2]}</span>
      {m[3] && <span style={{ fontSize: size * 0.42, marginTop: size * 0.08 }}>{m[3]}</span>}
    </span>
  );
};

/** Цифровой ценник (e-paper): цена, название, цена за единицу, QR-блок; seq — перещёлкивания [{t, price}];
 *  led — голубой огонёк; off — экран погас (серый). */
export const ETag: React.FC<{ at?: number; price: string; item?: string; unit?: string; w?: number; seq?: { t: number; price: string }[]; led?: boolean; offAt?: number; onAt?: number }> = ({ at = 0.05, price, item = "", unit = "", w = 560, seq = [], led = false, offAt, onAt }) => {
  const { t, p } = useT();
  const k = p(at, at + 0.35, easeBack);
  let shown = price, blur = 0;
  for (const s of seq) {
    if (t >= s.t) shown = s.price;
    if (t >= s.t - 0.06 && t < s.t + 0.08) blur = 4;
  }
  const dark = offAt !== undefined ? p(offAt, offAt + 0.15) * (onAt !== undefined ? 1 - p(onAt, onAt + 0.25) : 1) : 0;
  const u = w / 560;
  return (
    <div style={{ opacity: Math.min(1, k * 1.3), scale: String(0.9 + 0.1 * k), width: w, height: 300 * u, borderRadius: 14 * u, background: "#2b3034", padding: 12 * u, boxShadow: "0 30px 70px rgba(0,0,0,.55)", position: "relative" }}>
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 6 * u, background: EPAPER, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 24 * u, top: 18 * u, right: 150 * u, fontFamily: SANS, fontWeight: 700, fontSize: 24 * u, color: "#3d4347", textTransform: "uppercase", letterSpacing: "0.04em", whiteSpace: "nowrap", overflow: "hidden" }}>{item}</div>
        <div style={{ position: "absolute", left: 22 * u, top: 62 * u }}><Price v={shown} size={150 * u} blur={blur * u} /></div>
        {unit && <div style={{ position: "absolute", left: 24 * u, bottom: 16 * u, fontFamily: SANS, fontWeight: 600, fontSize: 20 * u, color: "#555c61" }}>{unit}</div>}
        <div style={{ position: "absolute", right: 22 * u, top: 70 * u, width: 110 * u, height: 110 * u, background: `repeating-linear-gradient(90deg, ${INK} 0 ${7 * u}px, transparent ${7 * u}px ${12 * u}px), repeating-linear-gradient(0deg, ${INK} 0 ${6 * u}px, transparent ${6 * u}px ${13 * u}px)`, backgroundBlendMode: "multiply", opacity: 0.85, borderRadius: 3 }} />
        <div style={{ position: "absolute", inset: 0, background: "#4a5054", opacity: dark * 0.92 }} />
      </div>
      {led && <div style={{ position: "absolute", right: -6 * u, top: 18 * u, width: 18 * u, height: 18 * u, borderRadius: "50%", background: "#46a8ff", opacity: 0.45 + 0.55 * (Math.sin((t - at) * 7) > 0 ? 1 : 0.2), boxShadow: `0 0 ${22 * u}px #46a8ff` }} />}
    </div>
  );
};

/** Бумажный ценник: бумага, напечатанная цена, пунктирный край. */
export const PaperTag: React.FC<{ at?: number; price: string; item?: string; w?: number; year?: string; tear?: number }> = ({ at = 0.05, price, item = "", w = 520, year, tear }) => {
  const { p } = useT();
  const k = p(at, at + 0.35, easeBack);
  const tr = tear !== undefined ? p(tear, tear + 0.5, Easing.in(Easing.cubic)) : 0;
  const u = w / 520;
  return (
    <div style={{ opacity: Math.min(1, k * 1.3) * (1 - tr), rotate: `${-2 - 14 * tr}deg`, translate: `${-120 * tr}px ${260 * tr}px`, width: w, height: 290 * u, borderRadius: 6 * u, background: "linear-gradient(160deg,#fbf6e6,#efe5c8)", boxShadow: "0 24px 50px rgba(0,0,0,.45)", border: `${3 * u}px dashed #b9a982`, padding: `${22 * u}px ${28 * u}px`, position: "relative" }}>
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 24 * u, color: "#5a4f37", textTransform: "uppercase", letterSpacing: "0.05em" }}>{item}</div>
      <div style={{ marginTop: 18 * u }}><Price v={price} size={140 * u} color="#2a2418" /></div>
      {year && <div style={{ position: "absolute", right: 24 * u, bottom: 18 * u, fontFamily: SERIF, fontSize: 40 * u, color: "#8a7650" }}>{year}</div>}
    </div>
  );
};

/** Телефон сотрудника: поле «Enter new price» набирается по буквам; в rejectAt — ценник рядом не меняется (зелёная пометка). */
export const PhoneEntry: React.FC<{ at?: number; item: string; typed: string; typeAt: number; rejectAt?: number; msg?: string }> = ({ at = 0.05, item, typed, typeAt, rejectAt, msg = "PRICE INCREASE NOT ALLOWED IN STORE" }) => {
  const { t, p } = useT();
  const k = p(at, at + 0.4, easeBack);
  const n = Math.max(0, Math.min(typed.length, Math.floor((t - typeAt) / 0.12)));
  const r = rejectAt !== undefined ? p(rejectAt, rejectAt + 0.3) : 0;
  return (
    <div style={{ opacity: Math.min(1, k * 1.3), scale: String(0.92 + 0.08 * k), width: 470, height: 860, borderRadius: 60, background: "#111", padding: 18, boxShadow: "0 40px 90px rgba(0,0,0,.6), inset 0 0 0 3px #333" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 44, background: "#f3f5f6", padding: "70px 34px 30px", display: "flex", flexDirection: "column", gap: 26 }}>
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 22, letterSpacing: "0.18em", color: "#5d666c", textAlign: "center" }}>STORE APP · PRICE CHANGE</div>
        <div style={{ borderRadius: 18, background: "#fff", padding: "22px 24px", boxShadow: "0 0 0 2px #dde2e5" }}>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 22, color: "#7a8389" }}>ITEM</div>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, color: INK, marginTop: 6 }}>{item}</div>
        </div>
        <div style={{ borderRadius: 18, background: "#fff", padding: "22px 24px", boxShadow: `0 0 0 ${r > 0.5 ? 4 : 2}px ${r > 0.5 ? "#C8102E" : "#2f7de1"}` }}>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 22, color: "#7a8389" }}>ENTER NEW PRICE</div>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 86, color: INK, marginTop: 4, minHeight: 100 }}>{typed.slice(0, n)}<span style={{ opacity: Math.sin(t * 9) > 0 && n < typed.length ? 1 : 0, color: "#2f7de1" }}>|</span></div>
        </div>
        <div style={{ height: 92, borderRadius: 18, background: r > 0.5 ? "#C8102E" : "#2f7de1", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 800, fontSize: r > 0.5 ? 24 : 34, letterSpacing: "0.06em", textAlign: "center", padding: "0 14px" }}>{r > 0.5 ? msg : "UPDATE SHELF TAG"}</div>
      </div>
    </div>
  );
};

/** Схема патента: слева блоки данных, стрелки, справа одна цена. */
export const PatentFlow: React.FC<{ at?: number; inputs: { text: string; at: number }[]; outAt: number; out?: string; title?: string }> = ({ at = 0.05, inputs, outAt, out = "RECOMMENDED PRICE", title = "WALMART PATENT · MARCH 2026 · SIMPLIFIED" }) => {
  const { p } = useT();
  const ko = p(outAt, outAt + 0.4, easeBack);
  const H = 150, gap = 40, total = inputs.length * H + (inputs.length - 1) * gap;
  return (
    <div style={{ width: 1500, display: "flex", flexDirection: "column", alignItems: "center", gap: 40, opacity: p(at, at + 0.3) }}>
      <Note size={24}>{title}</Note>
      <div style={{ position: "relative", width: 1500, height: total }}>
        {inputs.map((x, i) => {
          const k = p(x.at, x.at + 0.35, easeBack);
          const y = i * (H + gap);
          const a = p(outAt - 0.3, outAt + 0.2);
          return (
            <React.Fragment key={i}>
              <div style={{ position: "absolute", left: 0, top: y, width: 520, height: H, opacity: Math.min(1, k * 1.3), scale: String(0.9 + 0.1 * k), borderRadius: 18, background: C6.panel, border: `3px solid ${C6.line}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 800, fontSize: 42, color: C6.ink, textAlign: "center" }}>{x.text}</div>
              <svg style={{ position: "absolute", left: 540, top: 0, opacity: a }} width={400} height={total}>
                <defs><marker id={`ah${i}`} markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={C6.accent} /></marker></defs>
                <path d={`M10,${y + H / 2} C200,${y + H / 2} 200,${total / 2} 380,${total / 2}`} stroke={C6.accent} strokeWidth={6} fill="none" strokeDasharray="600" strokeDashoffset={600 * (1 - a)} markerEnd={`url(#ah${i})`} />
              </svg>
            </React.Fragment>
          );
        })}
        <div style={{ position: "absolute", left: 960, top: total / 2 - 110, width: 540, height: 220, opacity: Math.min(1, ko * 1.3), scale: String(0.85 + 0.15 * ko), borderRadius: 22, background: C6.accent, color: "#062a33", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 30px 70px rgba(0,0,0,.45)" }}>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 30, letterSpacing: "0.12em" }}>{out}</div>
          <div style={{ fontFamily: SERIF, fontSize: 110, lineHeight: 1 }}>$ ?</div>
        </div>
      </div>
    </div>
  );
};

/** Два телефона с одной корзиной и разными итогами. */
export const TwoPhones: React.FC<{ at?: number; a: string; b: string; bAt: number; items?: string[]; diff?: string; diffAt?: number; head?: string }> = ({ at = 0.05, a, b, bAt, items = ["Eggs, 1 dozen", "Milk, 1 gal", "Bread", "Bananas", "Coffee"], diff, diffAt, head = "SAME BASKET · SAME SAFEWAY · SAME TIME" }) => {
  const { p } = useT();
  const phone = (total: string, t0: number, hot: boolean, who: string) => {
    const k = p(t0, t0 + 0.4, easeBack);
    return (
      <div style={{ opacity: Math.min(1, k * 1.3), scale: String(0.9 + 0.1 * k), width: 400, height: 720, borderRadius: 52, background: "#111", padding: 16, boxShadow: "0 40px 80px rgba(0,0,0,.55), inset 0 0 0 3px #333" }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 38, background: "#f4f6f4", padding: "54px 30px 26px", display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 20, letterSpacing: "0.16em", color: "#5d666c", textAlign: "center" }}>{who}</div>
          <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 14 }}>
            {items.map((it, i) => (<div key={i} style={{ fontFamily: SANS, fontWeight: 600, fontSize: 28, color: INK, borderBottom: "2px solid #dde2e0", paddingBottom: 10 }}>{it}</div>))}
            <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 24, color: "#7a8389" }}>+ the same items…</div>
          </div>
          <div style={{ marginTop: "auto", borderTop: "3px solid #cdd3d1", paddingTop: 16, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 30, color: INK }}>TOTAL</span>
            <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 50, color: hot ? "#C8102E" : "#0E7C66" }}>{total}</span>
          </div>
        </div>
      </div>
    );
  };
  const d = diffAt !== undefined ? p(diffAt, diffAt + 0.4, easeBack) : 0;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
      <div style={{ opacity: p(at, at + 0.3) }}><Note size={26}>{head}</Note></div>
      <div style={{ display: "flex", gap: 120, alignItems: "center", position: "relative" }}>
        {phone(a, at, false, "SHOPPER A")}
        {phone(b, bAt, true, "SHOPPER B")}
        {diff && <div style={{ position: "absolute", left: "50%", top: -40, translate: "-50% 0", opacity: Math.min(1, d * 1.3), scale: String(0.7 + 0.3 * d), background: C6.accent, color: "#062a33", borderRadius: 18, padding: "16px 28px", fontFamily: SERIF, fontSize: 66, boxShadow: "0 20px 50px rgba(0,0,0,.5)", whiteSpace: "nowrap" }}>{diff}</div>}
      </div>
    </div>
  );
};

/** Три письма за три месяца: карточки ложатся одна на другую. */
export const LetterStack: React.FC<{ items: { month: string; title: string; from: string; at: number }[] }> = ({ items }) => {
  const { p } = useT();
  return (
    <div style={{ position: "relative", width: 1500, height: 640 }}>
      {items.map((x, i) => {
        const k = p(x.at, x.at + 0.45, easeBack);
        return (
          <div key={i} style={{ position: "absolute", left: 60 + i * 440, top: 40 + i * 50, width: 560, height: 500, opacity: Math.min(1, k * 1.3), rotate: `${(i - 1) * 3}deg`, translate: `0 ${(1 - k) * 60}px`, background: "linear-gradient(170deg,#fffdf7,#f1ecdf)", borderRadius: 8, boxShadow: "0 30px 70px rgba(0,0,0,.5)", padding: "40px 44px", display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 30, letterSpacing: "0.18em", color: "#C8102E" }}>{x.month}</div>
            <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 22, letterSpacing: "0.08em", color: "#6c6656", textTransform: "uppercase" }}>{x.from}</div>
            <div style={{ fontFamily: SERIF, fontSize: 50, lineHeight: 1.12, color: "#1d1a14" }}>{x.title}</div>
            <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 12 }}>
              {[0.95, 0.8, 0.9, 0.6].map((w, j) => (<div key={j} style={{ height: 10, width: `${w * 100}%`, background: "#d8d1bf", borderRadius: 4 }} />))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** «Двое из трёх»: три силуэта, два подсвечены жёлтым. */
export const TwoOfThree: React.FC<{ at?: number; hiAt: number; label?: string; sub?: string }> = ({ at = 0.05, hiAt, label = "2 OUT OF 3 VOTERS", sub = "BACK BANNING ELECTRONIC PRICE TAGS IN GROCERY STORES" }) => {
  const { p } = useT();
  const h = p(hiAt, hiAt + 0.35);
  const fig = (on: boolean, i: number) => {
    const k = p(at + 0.12 * i, at + 0.12 * i + 0.35, easeBack);
    const c = on && h > 0.5 ? C6.accent : "rgba(247,244,236,.35)";
    return (
      <svg key={i} width={200} height={300} viewBox="0 0 200 300" style={{ opacity: Math.min(1, k * 1.3), scale: String(0.9 + 0.1 * k + (on ? 0.06 * h : 0)) }}>
        <circle cx={100} cy={70} r={52} fill={c} />
        <path d="M20,300 L20,200 Q20,140 100,140 Q180,140 180,200 L180,300 Z" fill={c} />
      </svg>
    );
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
      <div style={{ display: "flex", gap: 50 }}>{[true, true, false].map(fig)}</div>
      <div style={{ opacity: h, fontFamily: SERIF, fontSize: 92, color: C6.accent }}>{label}</div>
      <div style={{ opacity: h }}><Note size={28} color={C6.ink}>{sub}</Note></div>
    </div>
  );
};

/** Расчёт столбиком: строки проявляются в свои моменты, итог — крупно. */
export const MathLines: React.FC<{ lines: { text: string; at: number; big?: boolean }[] }> = ({ lines }) => {
  const { p } = useT();
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      {lines.map((l, i) => {
        const k = p(l.at, l.at + 0.35, easeBack);
        return <div key={i} style={{ opacity: Math.min(1, k * 1.3), translate: `0 ${(1 - k) * 20}px`, fontFamily: SERIF, fontSize: l.big ? 170 : 84, color: l.big ? C6.accent : C6.ink, lineHeight: 1.05 }}>{l.text}</div>;
      })}
    </div>
  );
};

/** Бумага 1962 против экрана 2026: подписи под каждым. */
export const PromisePair: React.FC<{ at?: number; bAt: number; a?: string; b?: string; aSub?: string; bSub?: string; price?: string }> = ({ at = 0.05, bAt, a = "1962", b = "2026", aSub = "PRINTED · YOU COULD CHECK", bSub = "SET IN BENTONVILLE · YOU HAVE TO TRUST", price = "$4.98" }) => {
  const { p } = useT();
  return (
    <div style={{ display: "flex", gap: 120, alignItems: "flex-end" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
        <PaperTag at={at} price={price} item="Paper tag" w={560} />
        <div style={{ opacity: p(at + 0.2, at + 0.5), fontFamily: SERIF, fontSize: 70, color: C6.ink }}>{a}</div>
        <Note o={p(at + 0.3, at + 0.6)} size={24}>{aSub}</Note>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
        <ETag at={bAt} price={price} item="Digital tag" w={560} led />
        <div style={{ opacity: p(bAt + 0.2, bAt + 0.5), fontFamily: SERIF, fontSize: 70, color: C6.accent }}>{b}</div>
        <Note o={p(bAt + 0.3, bAt + 0.6)} size={24}>{bSub}</Note>
      </div>
    </div>
  );
};
