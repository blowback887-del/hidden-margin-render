import React from "react";
import { AbsoluteFill, Easing, OffthreadVideo, Sequence, staticFile, interpolate } from "remotion";
import { useT } from "./hm";
import { C6, SANS, SERIF } from "./hm6";

// ===================================================================
// T14 «Red Lobster Got Greedy. Now It's Paying the Price.» (05.12.2026) — графика выпуска.
// Визуальная идея: ЛОТ АУКЦИОНА (LotCard) — карточка лота «WINNER TAKES ALL» с описью вещей и ставкой.
//   Хук: опись ресторана → ставка «SEVERAL THOUSAND». В середине: тот же лот, но в строке — ЗЕМЛЯ ПОД 500 РЕСТОРАНАМИ.
//   Финал: лот возвращается, в графе WINNER — «NOT YOU». Сквозной образ — счётчик аренды (RentMeter).
//   Отличие от T13 (карточка лояльности), T12 (бланк официантки), T10 (зал сверху).
// Живые куски со звуком (LiveClip) — 05.12.2026: голос рассказчика молчит, кусок ≤ ~20 с, подпись кто это и источник.
// Нормы (урок T04): размеры заданы заранее; новое только проявляется (opacity/transform), соседи не двигаются.
// ===================================================================

const easeBack = Easing.out(Easing.back(1.4));
const PAPER = "#F4F1E4";
const INK = "#1F2A44";
const RED = "#C8102E";
const MONO = "'Courier New', 'DejaVu Sans Mono', monospace";

/** Живой кусок со своим звуком. file — путь от public; from/dur — секунды; vertical — TikTok: в центре, по бокам размытая копия. */
export const LiveClip: React.FC<{ file: string; from: number; dur: number; vol?: number; vertical?: boolean; who?: string; role?: string; src?: string; whoAt?: number; zoom?: number }> = ({ file, from, dur, vol = 1, vertical, who, role, src, whoAt = 0.4, zoom = 1 }) => {
  const { t, p } = useT();
  const s = staticFile(file);
  const fade = (f: number) => interpolate(f, [0, 6, dur * 30 - 8, dur * 30], [0, vol, vol, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const k = p(whoAt, whoAt + 0.4);
  const z = zoom * (1 + 0.02 * Math.min(1, t / Math.max(1, dur)));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Sequence>
        {vertical ? (
          <>
            <OffthreadVideo src={s} startFrom={Math.round(from * 30)} muted style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(38px) brightness(.45)", scale: "1.15" }} />
            <OffthreadVideo src={s} startFrom={Math.round(from * 30)} volume={fade} style={{ position: "absolute", left: "50%", top: 0, height: "100%", translate: "-50% 0", objectFit: "contain", boxShadow: "0 0 80px rgba(0,0,0,.7)" }} />
          </>
        ) : (
          <OffthreadVideo src={s} startFrom={Math.round(from * 30)} volume={fade} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(z) }} />
        )}
      </Sequence>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 62%, rgba(0,0,0,.55) 100%)" }} />
      {who && (
        <div style={{ position: "absolute", left: 80, bottom: 110, opacity: k, translate: `${(1 - k) * -30}px 0`, display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ background: C6.accent, color: "#062a33", fontFamily: SANS, fontWeight: 800, fontSize: 34, padding: "8px 22px", borderRadius: 8, alignSelf: "flex-start" }}>{who}</div>
          {role && <div style={{ background: "rgba(4,32,42,.88)", color: C6.ink, fontFamily: SANS, fontWeight: 600, fontSize: 26, letterSpacing: "0.06em", padding: "8px 22px", borderRadius: 8, alignSelf: "flex-start" }}>{role}</div>}
        </div>
      )}
      {src && <div style={{ position: "absolute", right: 80, top: 50, opacity: 0.85 * k, fontFamily: SANS, fontWeight: 600, fontSize: 19, letterSpacing: "0.18em", color: "rgba(247,244,236,.7)", textTransform: "uppercase", textShadow: "0 2px 8px rgba(0,0,0,.8)" }}>{src}</div>}
    </AbsoluteFill>
  );
};

/** Лот аукциона: шапка «LOT», опись (строки проявляются по времени), строка ставки, штамп WINNER TAKES ALL. */
export const LotCard: React.FC<{ at?: number; lot?: string; place?: string; items: { text: string; at: number }[]; bid?: string; bidAt?: number; stampAt?: number; stamp?: string; winner?: string; winnerAt?: number; w?: number; sc?: number; head?: string }> = ({ head = "ONLINE AUCTION · MAY 2024", at = 0.05, lot = "LOT 0417", place = "RED LOBSTER · ENTIRE CONTENTS", items, bid, bidAt, stampAt, stamp = "WINNER TAKES ALL", winner, winnerAt, w = 1000, sc = 1.35 }) => {
  const { p } = useT();
  const k = p(at, at + 0.4, easeBack);
  const sk = stampAt !== undefined ? p(stampAt, stampAt + 0.22, easeBack) : 0;
  const bk = bidAt !== undefined ? p(bidAt, bidAt + 0.3) : 0;
  const wk = winnerAt !== undefined ? p(winnerAt, winnerAt + 0.3, easeBack) : 0;
  return (
    <div style={{ opacity: Math.min(1, k * 1.4), translate: `0 ${(1 - k) * 40}px`, scale: String(sc), width: w, position: "relative", rotate: "1deg", filter: "drop-shadow(0 30px 40px rgba(0,0,0,.55))" }}>
      <div style={{ background: PAPER, borderRadius: 14, padding: "34px 48px 30px", color: INK, fontFamily: MONO, boxShadow: "inset 0 0 0 3px #d8d2bd" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: `3px dashed ${INK}55`, paddingBottom: 14 }}>
          <span style={{ fontFamily: SERIF, fontSize: 58, color: RED }}>{lot}</span>
          <span style={{ fontWeight: 700, fontSize: 24, letterSpacing: "0.12em" }}>{head}</span>
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 800, letterSpacing: "0.14em", fontSize: 26, marginTop: 14, color: "#5a6170" }}>{place}</div>
        <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8, minHeight: items.length * 52 }}>
          {items.map((it, i) => {
            const q = p(it.at, it.at + 0.25);
            return <div key={i} style={{ opacity: q, translate: `${(1 - q) * 20}px 0`, fontSize: 40, fontWeight: 700 }}>{`☐ ${it.text}`}</div>;
          })}
        </div>
        {bid && (
          <div style={{ marginTop: 18, borderTop: `3px solid ${INK}`, paddingTop: 14, display: "flex", justifyContent: "space-between", alignItems: "baseline", opacity: bk }}>
            <span style={{ fontWeight: 700, fontSize: 30, letterSpacing: "0.1em" }}>WINNING BID</span>
            <span style={{ fontFamily: SERIF, fontSize: 64, color: RED }}>{bid}</span>
          </div>
        )}
        {winner && (
          <div style={{ marginTop: 10, display: "flex", justifyContent: "space-between", alignItems: "baseline", opacity: Math.min(1, wk * 1.4), scale: String(0.9 + 0.1 * wk) }}>
            <span style={{ fontWeight: 700, fontSize: 30, letterSpacing: "0.1em" }}>WINNER</span>
            <span style={{ fontFamily: SERIF, fontSize: 64, color: RED }}>{winner}</span>
          </div>
        )}
      </div>
      {stampAt !== undefined && (
        <div style={{ position: "absolute", right: -40, top: 70, opacity: Math.min(1, sk * 2), scale: String(1.6 - 0.6 * sk), rotate: "-11deg", padding: "10px 28px", border: `7px solid ${RED}`, borderRadius: 12, fontFamily: SANS, fontWeight: 900, fontSize: 50, color: RED, letterSpacing: "0.05em", background: "rgba(244,241,228,.85)", whiteSpace: "nowrap" }}>{stamp}</div>
      )}
    </div>
  );
};

/** Счётчик аренды: крупная сумма в год + строка «+2% каждый год» и годы, бегущие до 2040-х. */
export const RentMeter: React.FC<{ at?: number; amount?: string; per?: string; upAt?: number; yearsAt?: number; y0?: number; y1?: number }> = ({ at = 0.05, amount = "$200,000,000", per = "RENT · PER YEAR", upAt, yearsAt, y0 = 2023, y1 = 2041 }) => {
  const { p } = useT();
  const k = p(at, at + 0.35, easeBack);
  const u = upAt !== undefined ? p(upAt, upAt + 0.3) : 0;
  const yk = yearsAt !== undefined ? p(yearsAt, yearsAt + 2.2, Easing.inOut(Easing.cubic)) : 0;
  const year = Math.round(y0 + (y1 - y0) * yk);
  const val = 200 * Math.pow(1.02, year - y0);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: Math.min(1, k * 1.3), scale: String(0.9 + 0.1 * k) }}>
      <div style={{ fontFamily: SANS, fontWeight: 800, letterSpacing: "0.2em", fontSize: 30, color: C6.mint }}>{per}</div>
      <div style={{ fontFamily: SERIF, fontSize: 170, lineHeight: 1, color: C6.loss, textShadow: "0 8px 30px rgba(0,0,0,.4)" }}>{yearsAt !== undefined && yk > 0 ? `$${Math.round(val)},000,000` : amount}</div>
      <div style={{ opacity: u, fontFamily: SANS, fontWeight: 800, fontSize: 44, color: C6.accent }}>+2% EVERY YEAR</div>
      {yearsAt !== undefined && <div style={{ opacity: Math.min(1, yk * 4), fontFamily: MONO, fontWeight: 700, fontSize: 56, color: C6.ink }}>{year}</div>}
    </div>
  );
};

/** Плашка «обвинение» — держится весь блок про иск. */
export const AllegBadge: React.FC<{ at?: number; text?: string }> = ({ at = 0.1, text = "ALLEGATIONS IN A LAWSUIT · THAI UNION DENIES THEM" }) => {
  const { p } = useT();
  return <div style={{ position: "absolute", right: 70, top: 56, opacity: 0.95 * p(at, at + 0.3), background: "rgba(4,32,42,.88)", border: `2px solid ${C6.accent}`, color: C6.accent, fontFamily: SANS, fontWeight: 800, fontSize: 22, letterSpacing: "0.14em", padding: "10px 20px", borderRadius: 8 }}>{text}</div>;
};

/** Три признака — карточки появляются по одной, крупно, потом схлопываются в одну строку-вывод. */
export const ThreeSigns: React.FC<{ at?: number; signs: { text: string; at: number }[]; sumAt?: number; sum?: string }> = ({ at = 0.05, signs, sumAt, sum = "THE OWNER ALREADY GOT PAID" }) => {
  const { p } = useT();
  const s = sumAt !== undefined ? p(sumAt, sumAt + 0.5, Easing.inOut(Easing.cubic)) : 0;
  return (
    <div style={{ position: "relative", width: 1600, height: 640, opacity: p(at - 0.1, at + 0.1) }}>
      <div style={{ position: "absolute", inset: 0, display: "flex", gap: 40, justifyContent: "center", alignItems: "center", opacity: 1 - s, scale: String(1 - 0.15 * s) }}>
        {signs.map((g, i) => {
          const q = p(g.at, g.at + 0.35, easeBack);
          return (
            <div key={i} style={{ width: 470, height: 470, background: C6.panel, borderRadius: 26, padding: 40, opacity: Math.min(1, q * 1.4), translate: `0 ${(1 - q) * 40}px`, display: "flex", flexDirection: "column", gap: 20, border: `3px solid ${C6.accent}55` }}>
              <div style={{ fontFamily: SERIF, fontSize: 130, color: C6.accent, lineHeight: 1 }}>{i + 1}</div>
              <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 46, color: C6.ink, lineHeight: 1.15 }}>{g.text}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "center", alignItems: "center", opacity: s, scale: String(0.85 + 0.15 * s) }}>
        <div style={{ background: PAPER, color: RED, fontFamily: SANS, fontWeight: 900, fontSize: 84, padding: "34px 60px", borderRadius: 16, rotate: "-2deg", border: `8px solid ${RED}`, letterSpacing: "0.02em" }}>{sum}</div>
      </div>
    </div>
  );
};

/** Цитата из газеты: бумажная вырезка с кавычками, имя и источник. */
export const PaperQuote: React.FC<{ at?: number; text: string; who: string; src: string; w?: number }> = ({ at = 0.05, text, who, src, w = 1300 }) => {
  const { p } = useT();
  const k = p(at, at + 0.4, easeBack);
  return (
    <div style={{ width: w, opacity: Math.min(1, k * 1.4), translate: `0 ${(1 - k) * 40}px`, rotate: "-1.2deg", background: PAPER, color: INK, borderRadius: 6, padding: "50px 70px", boxShadow: "0 30px 50px rgba(0,0,0,.5)" }}>
      <div style={{ fontFamily: SERIF, fontSize: 86, lineHeight: 1.12 }}>{`“${text}”`}</div>
      <div style={{ marginTop: 26, fontFamily: SANS, fontWeight: 800, fontSize: 32, letterSpacing: "0.08em" }}>{who}</div>
      <div style={{ marginTop: 6, fontFamily: SANS, fontWeight: 600, fontSize: 24, letterSpacing: "0.14em", color: "#5a6170" }}>{src}</div>
    </div>
  );
};
