#!/usr/bin/env python3
"""loudness.py PROJECT  -> PROJECT/final_youtube.mp4: the same picture and timing, brought to about -14 LUFS with peaks under -1 dBTP. final.mp4 is not touched."""
import os,re,subprocess,sys
p=sys.argv[1];src,out=f'{p}/final.mp4',f'{p}/final_youtube.mp4';T=-14.
def measure(f):
    e=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f,'-vn','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr.split('Summary:')[-1]
    return float(re.search(r'I:\s+(-?[\d.]+) LUFS',e)[1]),float(re.search(r'Peak:\s+(-?[\d.]+) dBFS',e)[1])
I,P=measure(src);print(f'final.mp4          {I:.1f} LUFS, peak {P:.1f} dBTP');g=T-I
for _ in range(3): # the limiter takes a little level away, so correct once or twice
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-map','0:v','-map','0:a','-c:v','copy','-af',f'volume={g:.2f}dB,aresample=192000,alimiter=limit=-1.6dB:attack=5:release=80:level=0:latency=1,aresample=48000','-c:a','aac','-b:a','320k','-movflags','+faststart',out],check=True)
    a,b=measure(out)
    if abs(a-T)<.4: break
    g+=T-a
print(f'final_youtube.mp4  {a:.1f} LUFS, peak {b:.1f} dBTP')
if b>-1: print('WARNING: peak above -1 dBTP')
