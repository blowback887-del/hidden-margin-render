import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill } from "@remotion/renderer";
import path from "node:path";
const [entry, id, out, ...secs] = process.argv.slice(2);
const browserExecutable = process.env.CHROME;
const serveUrl = await bundle({ entryPoint: path.resolve(entry) });
const composition = await selectComposition({ serveUrl, id, browserExecutable });
for (const s of secs) { await renderStill({ composition, serveUrl, output: `${out}/s${s}.jpg`, frame: Math.round(Number(s) * 30), imageFormat: "jpeg", jpegQuality: 70, browserExecutable }); console.log("ok", s); }
