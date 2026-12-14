# T21: нарезка живых кусков из raw/t21 (ветка raw-t21) в public/broll/t21live по t21-pieces.txt. Звука нет ни у одного куска.
# Запуск: python3 cloud/broll/t21-cut.py <папка с t21-*.mp4>. Звук — только у строк с флагом a (loudnorm −16 LUFS).
import subprocess, os, sys, json
R = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SRC = sys.argv[1] if len(sys.argv) > 1 else f"{R}/raw/t21"; OUT = f"{R}/public/broll/t21live"
os.makedirs(OUT, exist_ok=True); lens = {}
for l in open(f"{R}/cloud/broll/t21-pieces.txt"):
    if not l.strip() or l.startswith("#"): continue
    p = l.split(); n, s, f, d, c = p[:5]; aud = len(p) > 5 and p[5] == "a"
    o = f"{OUT}/{n}.mp4"; lens[n] = float(d)
    if os.path.exists(o): continue
    mid = c.endswith("c"); k = float(c.rstrip("c")); vf = ""
    if k < 1: vf = f"crop=iw*{k}:ih*{k}:(iw-iw*{k})/2:{'(ih-ih*%s)/2' % k if mid else 0},"
    vf += "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30,setsar=1"
    a = ["-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-c:a", "aac", "-b:a", "160k", "-ar", "48000"] if aud else ["-an"]
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f, "-i", f"{SRC}/t21-{s}.mp4", "-t", d, "-vf", vf, *a,
                    "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", o], check=True)
json.dump(lens, open(f"{R}/cloud/gen/t21-live-lens.json", "w"), indent=0)
print(len(lens), "pieces")
