# cut.py: режет куски из pieces.txt (имя, исходник, от, длина, доля кадра сверху) → public/broll/t18live/<имя>.mp4
import subprocess, os, sys
SRC = "/mnt/user-data/uploads/проекты ютуба/live-clips"
OUT = "/home/claude/hidden-margin-render/public/broll/t18live"
os.makedirs(OUT, exist_ok=True)
for l in open("/home/claude/live/pieces.txt"):
    if not l.strip() or l.startswith("#"): continue
    n, s, f, d, c = l.split()
    o = f"{OUT}/{n}.mp4"
    if os.path.exists(o) or not os.path.exists(f"{SRC}/{s}.mp4"): continue
    mid = c.endswith("c"); c = float(c.rstrip("c"))
    vf = (f"crop=iw*{c}:ih*{c}:(iw-iw*{c})/2:{'(ih-ih*%s)/2' % c if mid else 0}," if c < 1 else "") + "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30,setsar=1"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f, "-i", f"{SRC}/{s}.mp4", "-t", d, "-an", "-vf", vf, "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", o], check=True)
    print("cut", n)
