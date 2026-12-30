# Free offline narration: Supertonic voice per scene, checked with Whisper, best take kept -> au/<film>.vo.wav
import json,sys,re,difflib,os,numpy as np,soundfile as sf
from tts import make,say;from asr import rec,hear
V=json.load(open('vo.json'));Q=json.load(open('cues.json'));t=make(2);r=rec();n=lambda x:re.sub(r'[^a-z0-9 ]','',x.lower())
def trim(a):
    i=np.flatnonzero(np.abs(a)>.01);return a[max(0,i[0]-600):i[-1]+2500]
for k in sys.argv[1:]:
    v=V[k];sc=Q[k];assert len(sc)==len(v['lines']),(k,len(sc),len(v['lines']));SR=44100;out=np.zeros(int(sum(d for d,_ in sc)*SR));T=0
    for (d,_),x in zip(sc,v['lines']):
        room=d-(.55 if d>2 else .25);best=None;sp=1.0
        for take in range(5):
            a,sr=say(t,x,v['voice'],sp);a=trim(np.array(a,dtype=np.float32));L=len(a)/sr
            if L>room and sp<1.3: sp=min(1.3,max(sp*L/room*1.02,sp+.04));continue
            h=hear(r,a,sr);q=difflib.SequenceMatcher(None,n(x),n(h)).ratio()
            if L<=room+.15 and (best is None or q>best[0]): best=(q,a,h,L,sp)
            if q>.96: break
        assert best,(k,x,L,room);q,a,h,L,sp=best
        a=a*(.1/max(1e-6,np.sqrt((a[np.abs(a)>.01]**2).mean())));i=int((T+(.35 if d>2 else .12))*SR);out[i:i+len(a)]+=a[:len(out)-i]
        print(k,f'{d}s say {L:.1f}s x{sp:.2f} {q:.2f}',x if q<.93 else '','=>'+h if q<.93 else '',flush=True);T+=d
    sf.write(f'au/{k}.vo.wav',np.clip(out,-1,1),SR)
