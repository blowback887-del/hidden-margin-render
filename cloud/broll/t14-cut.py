import subprocess, json, os, sys
L = "/mnt/user-data/uploads/проекты ютуба/live-clips"
R = "/home/claude/hidden-margin-render"
OUT = f"{R}/public/broll/t14"; LIVE = f"{R}/public/broll/t14live"
os.makedirs(OUT, exist_ok=True); os.makedirs(LIVE, exist_ok=True)
SRC = {1:"t14-01-wkbw-garcia",3:"t14-03-fox31-boguski",4:"t14-04-wisn-auction",5:"t14-05-ktxs-50closed",6:"t14-06-nypost-blindsided",7:"t14-07-wgrz-buffalo",
 8:"t14-08-wivb-tempclosed",9:"t14-09-kwwl-auction",10:"t14-10-ad-1977",11:"t14-11-ad-1977b",12:"t14-12-ad-1979",13:"t14-13-lakeland-1968",14:"t14-14-lakeland-tackle",
 15:"t14-15-ad-endless-2023",16:"t14-16-ad-endless-bigdeal",17:"t14-17-ad-endless-2026",18:"t14-18-ad-shrimpfinite",19:"t14-19-wsj-hemorrhaging",20:"t14-20-cnn-ceo",
 21:"t14-21-inside-edition",22:"t14-22-siryacht",23:"t14-23-stonie",24:"t14-24-cbs-timessq",25:"t14-25-abc7-timessq",26:"t14-26-wtvm-columbus",27:"t14-27-abandoned-lakewood",
 28:"t14-28-abandoned-crestwood",29:"t14-29-cbs-ceo",30:"t14-30-abc-bankruptcy",31:"t14-31-gma-endless-back",32:"t14-32-cnbc-pe",33:"t14-33-tallahassee-walk",34:"t14-34-wsfa-montgomery"}
CREDIT = {1:"WKBW 7 News Buffalo",3:"FOX31 Denver",4:"WISN 12 News",5:"KTXS News",6:"New York Post",7:"WGRZ-TV",8:"WIVB News 4",9:"KWWL 7",10:"Red Lobster TV ad, 1977",11:"Red Lobster TV ad, 1977",
 12:"Red Lobster TV ad, 1979",13:"10 Tampa Bay News",14:"10 Tampa Bay News",15:"Red Lobster TV ad, 2023",16:"Red Lobster TV ad",17:"Red Lobster TV ad, 2026",18:"Red Lobster ad, 2026",
 19:"The Wall Street Journal",20:"CNN",21:"Inside Edition",22:"sir yacht (YouTube)",23:"Matt Stonie (YouTube)",24:"CBS New York",25:"ABC7 New York",26:"WTVM News Leader 9",
 27:"lyd wetzel (YouTube)",28:"GRM Adventures (YouTube)",29:"CBS News",30:"ABC News",31:"Good Morning America",32:"CNBC",33:"Trendy Darling (YouTube)",34:"WSFA 12 News"}
PIX43 = {10, 11, 12}
NEWS = {1, 3, 4, 5, 7, 8, 9, 13, 14, 19, 21, 24, 25, 26, 30, 31, 34}  # урок T14: у новостей внизу титры — берём верхние 80 % кадра
# (name, src, from, dur)
P = [l.split() for l in open("/home/claude/work/pieces.txt") if l.strip() and not l.startswith("#")]
clips = json.load(open(f"{R}/cloud/broll/t14.json"))
stock = [c for c in clips["clips"] if not c.get("local")]
loc = []
n0 = len(stock)
for i, (name, s, a, d) in enumerate(P):
    s = int(s); nm = f"{n0 + i + 1:02d}-live-{name}"; dst = f"{OUT}/{nm}.mp4"
    if not os.path.exists(dst) or "--force" in sys.argv:
        crop = "crop=ih*4/3:ih," if s in PIX43 else ("crop=iw*0.8:ih*0.8:iw*0.1:0," if s in NEWS else "")
        subprocess.run(["ffmpeg","-v","error","-y","-ss",a,"-t",d,"-i",f"{L}/{SRC[s]}.mp4","-an","-vf",f"{crop}scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30",
                        "-c:v","libx264","-preset","veryfast","-crf","21","-pix_fmt","yuv420p","-movflags","+faststart",dst], check=True)
    loc.append({"name": nm, "local": True, "credit": f"{CREDIT[s]}, YouTube {SRC[s]} {a}+{d}s"})
clips["clips"] = stock + loc
json.dump(clips, open(f"{R}/cloud/broll/t14.json", "w"), indent=1)
lens = {}
for i, c in enumerate(clips["clips"]):
    f = f"{OUT}/{c['name']}.mp4"
    if os.path.exists(f):
        lens[i + 1] = round(float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f],capture_output=True,text=True).stdout), 2)
json.dump(lens, open(f"{R}/cloud/gen/t14-lens.json", "w"))
print(len(clips["clips"]), "clips;", len(loc), "live pieces")
