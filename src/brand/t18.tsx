import React from "react";
import { AbsoluteFill, Easing, Loop, OffthreadVideo, Sequence, staticFile } from "remotion";
import { useT } from "./hm";
import { C6, SANS, SERIF } from "./hm6";

// ===================================================================
// T18 «Car Companies Got Greedy. Now Americans Are Done» (11.12.2026) — графика выпуска.
// Визуальная идея: ЗАВОДСКОЙ ЦЕНИК НА СТЕКЛЕ (Monroney sticker). Появляется в начале с рекордной средней ценой,
//   возвращается с ценой 1990 года, со строкой «MARKET ADJUSTMENT», со строкой «PROTECTION» и в финале.
//   Отличие от T16 (ценник-обещание на полке), T17 (табличка CLOSED), T14 (лот аукциона).
// LiveSeq — несколько живых кусков подряд внутри одной сцены (без их звука, под наш голос).
// DataChain — цепочка «машина → брокеры → страховщик → твой счёт».
// Нормы (урок T04): размеры заданы заранее; новое только проявляется (opacity/transform), соседи не двигаются.
// ===================================================================

const easeBack = Easing.out(Easing.back(1.4));
const PAPER = "#F7F5EE";
const INK = "#1F2A44";
const RED = "#C8102E";
const MONO = "'Courier New', 'DejaVu Sans Mono', monospace";

type LClip = { f: string; at?: number; from?: number; len?: number };

/** Живые куски подряд (файлы public/broll/t18live/<f>.mp4, уже обрезаны и 1920×1080). at — секунда смены от начала сцены
 *  (по умолчанию — равные доли dur). Звук выключен; лёгкий наезд; подпись источника справа вверху. */
export const LiveSeq: React.FC<{ clips: LClip[]; dur: number; src?: string; srcAt?: number; dir?: string; srcSize?: number; fade?: number }> = ({ clips, dur, src, srcAt = 0.3, dir = "t18live", srcSize = 19, fade = 0 }) => {
  const { t, p } = useT();
  const n = clips.length;
  const starts = clips.map((c, i) => (c.at !== undefined ? c.at : (dur * i) / n));
  const k = src ? p(srcAt, srcAt + 0.4) : 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {clips.map((c, i) => {
        const a = i === 0 ? 0 : starts[i];
        const b = i + 1 < n ? starts[i + 1] : dur + 1;
        const lt = t - a;
        const fs = i === 0 ? 0 : fade / 30; // T23: растворение — следующий кусок начинается на fade кадров раньше и проявляется поверх
        const z = 1.03 + 0.05 * Math.min(1, Math.max(0, lt) / Math.max(1, b - a));
        return (
          <Sequence key={i} from={Math.round((a - fs) * 30)} durationInFrames={Math.max(1, Math.round((b - a + fs) * 30))}>
            <AbsoluteFill style={{ opacity: fs ? Math.min(1, Math.max(0, (t - (a - fs)) / fs)) : 1 }}>
            {(() => {
              const L = Math.max(0.5, (c.len ?? 6) - (c.from ?? 0) - 0.1);
              const r = Math.max(0.6, Math.min(1, L / Math.max(0.1, b - a)));
              return (
                <Loop durationInFrames={Math.max(1, Math.floor((L / r) * 30) - 1)}>
                  <OffthreadVideo src={staticFile(`broll/${dir}/${c.f}.mp4`)} startFrom={Math.round((c.from ?? 0) * 30)} playbackRate={r} muted style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(z) }} />
                </Loop>
              );
            })()}
            </AbsoluteFill>
          </Sequence>
        );
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.25) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 70%, rgba(0,0,0,.45) 100%)" }} />
      {src && <div style={{ position: "absolute", right: 80, top: 50, opacity: (srcSize > 19 ? 1 : 0.85) * k, fontFamily: SANS, fontWeight: 600, fontSize: srcSize, letterSpacing: "0.18em", color: srcSize > 19 ? "rgba(247,244,236,.9)" : "rgba(247,244,236,.75)", textTransform: "uppercase", textShadow: "0 2px 8px rgba(0,0,0,.8)" }}>{src}</div>}
    </AbsoluteFill>
  );
};

type SRow = { label: string; value: string; at: number; red?: boolean };

/** Заводской ценник на стекле: шапка, строки с ценами (проявляются в свои at), итог крупно, штамп. */
export const Sticker: React.FC<{ at?: number; model?: string; year?: string; rows?: SRow[]; total?: { label: string; value: string; at: number }; stamp?: string; stampAt?: number; w?: number; tilt?: number }> = ({ at = 0.05, model = "NEW VEHICLE", year = "2026", rows = [], total, stamp, stampAt, w = 760, tilt = -1.5 }) => {
  const { p } = useT();
  const k = p(at, at + 0.4, easeBack);
  const tk = total ? p(total.at, total.at + 0.35, easeBack) : 0;
  const sk = stamp && stampAt !== undefined ? p(stampAt, stampAt + 0.25, easeBack) : 0;
  const s = w / 760;
  return (
    <div style={{ position: "relative", width: w, opacity: k, transform: `translateY(${(1 - k) * 40}px) rotate(${tilt}deg)`, background: PAPER, borderRadius: 6 * s, boxShadow: "0 24px 60px rgba(0,0,0,.6)", padding: `${30 * s}px ${40 * s}px ${34 * s}px`, borderTop: `${14 * s}px solid ${INK}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: `${3 * s}px solid ${INK}`, paddingBottom: 12 * s }}>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 30 * s, letterSpacing: "0.06em", color: INK }}>{model}</div>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 28 * s, color: INK }}>{year}</div>
      </div>
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 17 * s, letterSpacing: "0.2em", color: "#5a6478", margin: `${12 * s}px 0 ${8 * s}px` }}>MANUFACTURER'S SUGGESTED RETAIL PRICE</div>
      {rows.map((r, i) => {
        const rk = p(r.at, r.at + 0.3);
        return (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", height: 52 * s, alignItems: "center", borderBottom: `1px dashed rgba(31,42,68,.25)`, opacity: rk, transform: `translateX(${(1 - rk) * -16}px)`, background: r.red ? `rgba(200,16,46,${0.1 * rk})` : undefined }}>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 28 * s, color: r.red ? RED : INK }}>{r.label}</div>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 30 * s, color: r.red ? RED : INK }}>{r.value}</div>
          </div>
        );
      })}
      {total && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 18 * s, opacity: tk, transform: `scale(${0.9 + 0.1 * tk})`, transformOrigin: "100% 50%" }}>
          <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 30 * s, letterSpacing: "0.08em", color: INK }}>{total.label}</div>
          <div style={{ fontFamily: SERIF, fontSize: 92 * s, lineHeight: 1, color: INK }}>{total.value}</div>
        </div>
      )}
      {stamp && (
        <div style={{ position: "absolute", right: 30 * s, top: 110 * s, opacity: sk, transform: `rotate(-12deg) scale(${1.6 - 0.6 * sk})`, border: `${6 * s}px solid ${RED}`, borderRadius: 10 * s, padding: `${8 * s}px ${22 * s}px`, fontFamily: SANS, fontWeight: 900, fontSize: 46 * s, letterSpacing: "0.12em", color: RED, background: "rgba(247,245,238,.85)" }}>{stamp}</div>
      )}
    </div>
  );
};

/** Цепочка: узлы слева направо со стрелками, каждый проявляется в свой at; последний — красный. */
export const DataChain: React.FC<{ nodes: { text: string; sub?: string; at: number }[]; title?: string; at?: number }> = ({ nodes, title, at = 0.05 }) => {
  const { p } = useT();
  const k = p(at, at + 0.4);
  const W = 380;
  return (
    <div style={{ opacity: k, display: "flex", flexDirection: "column", alignItems: "center", gap: 34 }}>
      {title && <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 34, letterSpacing: "0.2em", color: C6.mint }}>{title}</div>}
      <div style={{ display: "flex", alignItems: "center" }}>
        {nodes.map((n, i) => {
          const nk = p(n.at, n.at + 0.35, easeBack);
          const last = i === nodes.length - 1;
          return (
            <React.Fragment key={i}>
              {i > 0 && (
                <svg width={70} height={40} style={{ opacity: nk }}>
                  <path d="M 6 20 L 70 20 M 56 8 L 76 20 L 56 32" stroke={C6.accent} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              <div style={{ width: W, height: 190, borderRadius: 18, background: last ? "rgba(200,16,46,.92)" : "rgba(4,32,42,.92)", border: `2px solid ${last ? "#ff8a8a" : "rgba(255,209,102,.35)"}`, boxShadow: "0 18px 50px rgba(0,0,0,.55)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, opacity: nk, transform: `translateY(${(1 - nk) * 24}px)` }}>
                <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 48, letterSpacing: "0.04em", color: C6.ink, textAlign: "center" }}>{n.text}</div>
                {n.sub && <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 26, letterSpacing: "0.1em", color: last ? "#ffe0e0" : C6.mint, textAlign: "center" }}>{n.sub}</div>}
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
