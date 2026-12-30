import subprocess,sys,numpy as np,glob;from asr import rec,hear
r=rec()
for f in sys.argv[1:]:
    e=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr;m=[l.strip() for l in e.splitlines() if l.strip().startswith(('I:','Peak:'))][-2:]
    a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32);d=len(a)/16000
    print('##',f.split('/')[-1],round(d,2),m,flush=True);print('  '+' | '.join(hear(r,a[i:i+16000*15],16000) for i in range(0,len(a),16000*15)),flush=True)
