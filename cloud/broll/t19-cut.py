import subprocess, os, glob, json
SRC="/mnt/user-data/uploads/проекты ютуба/live-clips"; OUT="/home/claude/hidden-margin-render/public/broll/t19live"
os.makedirs(OUT, exist_ok=True); srcs={os.path.basename(f)[4:6]:f for f in glob.glob(SRC+"/t19-*.mp4")}
lens={}
for l in open("/home/claude/live/pieces.txt"):
    if not l.strip() or l.startswith("#"): continue
    n,s,f,d,c=l.split(); o=f"{OUT}/{n}.mp4"; lens[n]=float(d)
    if os.path.exists(o): continue
    g=c.endswith("g"); c=c.rstrip("g"); vf=""
    if c.startswith("p"): w=float(c[1:]); vf=f"crop=iw*{w}:ih:(iw-iw*{w})/2:0,"
    else:
        mid=c.endswith("c"); k=float(c.rstrip("c"))
        if k<1: vf=f"crop=iw*{k}:ih*{k}:(iw-iw*{k})/2:{'(ih-ih*%s)/2'%k if mid else 0},"
    vf+="scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30,setsar=1"+(",hue=s=0,curves=preset=lighter" if g else "")
    subprocess.run(["ffmpeg","-v","error","-y","-ss",f,"-i",srcs[s],"-t",d,"-an","-vf",vf,"-c:v","libx264","-preset","veryfast","-crf","20","-pix_fmt","yuv420p",o],check=True)
json.dump(lens,open("/home/claude/hidden-margin-render/cloud/gen/t19-live-lens.json","w"),indent=0)
print(len(lens))
