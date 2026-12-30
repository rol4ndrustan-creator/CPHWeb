# Composes one music bed per film (120 BPM, so every cut lands on a beat), renders with FluidSynth, adds soft whooshes, masters to -15 LUFS
import mido,json,subprocess,sys,numpy as np,wave,os
Q=json.load(open('cues.json'));SF='/usr/share/sounds/sf2/FluidR3_GM.sf2';TB=480;os.makedirs('au',exist_ok=True)
KEY={'1-utama-cph':(0,0),'2-tambang':(-3,1),'3-smelter':(2,1),'4-bus-dan-truk':(4,0),'5-untuk-toko':(5,0),'6-layanan':(-2,0)}
PROG=[[(57,'m'),(53,'M'),(60,'M'),(55,'M')],[(57,'m'),(60,'M'),(55,'M'),(50,'m')]]
def other(style,b,t,L,ch,root,n,end):
    lvl=0 if t<4 else 1 if t<12 else 2;ok=lambda x:x<L-.01;brk=end-t<=4
    if style=='tegas':   # driving low strings, taiko and timpani, brass swells
        for p in (root-12,root-5): n(4,p,t,L*.96,40+12*lvl)
        if lvl>=1:
            for p in ch: n(1,p,t,L*.98,54+6*lvl)
        for i in range(16):
            if ok(i*.125): n(0,(root-12 if i%8 not in(3,6) else root-12+(7 if i%8==3 else 10)),t+i*.125,.1,84 if i%4==0 else 58)
        for i in (0,3,6): 
            if ok(i*.25) and lvl>=1: n(3,root-24,t+i*.25,.6,78)
        if lvl>=1:
            for i,v in ((0,104),(1.5,72),(2,92),(3,80),(3.5,66)):
                if ok(i*.5): n(5,root-24 if i%2==0 else root-19,t+i*.5,.3,v)
        if lvl==2 and not brk:
            for i in range(8):
                if ok(i*.25): n(9,42,t+i*.25,.05,40)
            for i in (1,3):
                if ok(i*.5): n(9,38,t+i*.5,.1,60)
        if b%4==3 and lvl==2:
            for i in range(4):
                if ok(1.5+i*.125): n(2,root-12,t+1.5+i*.125,.12,60+12*i)
        if b%8==0 and lvl: n(9,49,t,1,56)
    else:                # fingerpicked steel guitar, upright bass, shaker, light electric piano
        maj=[(60,64,67),(55,59,62),(57,60,64),(53,57,60)][(b//1)%4];tr=root-[57,53,60,55][(b//2)%4] if False else 0
        g=[x+TRN[0] for x in maj];tones=[g[0]-12,g[0],g[1],g[2],g[1]+12]
        for i,x in enumerate((0,2,3,1,4,3,2,3)):
            if ok(i*.25): n(0,tones[x],t+i*.25,.6,72 if i in(0,4) else 54)
        for x,p in ((0,g[0]-24),(1.5,g[0]-24),(2,g[2]-24),(3,g[0]-12)):
            if lvl and ok(x*.5): n(3,p,t+x*.5,.42,80)
        if lvl:
            for i in range(8):
                if ok(i*.25): n(9,70,t+i*.25,.05,54 if i%2 else 36)
            for i in (0,2):
                if ok(i*.5): n(9,36,t+i*.5,.1,70)
            for i in (1,3):
                if ok(i*.5): n(9,37,t+i*.5,.1,54)
        if lvl==2 and not brk:
            for x in (.5,1.75):
                if ok(x):
                    for p in g: n(2,p+12,t+x,.35,42)
            for p in g: n(4,p,t,L*.98,34)
TRN=[0]
def film(k,style='korporat',out=None):
    out=out or k;tr,pi=KEY[k];sc=Q[k];TRN[0]=max(-3,min(3,tr));tot=sum(d for d,_ in sc);end=tot-5;ev=[]
    rng=np.random.default_rng(len(k)+tr+9)
    def n(ch,p,t,d,v):
        v=int(max(1,min(127,v+rng.integers(-5,6))));ev.append((t,1,ch,p,v));ev.append((t+d,0,ch,p,0))
    # 0 piano, 1 strings, 2 muted guitar, 3 picked bass, 4 warm pad
    prog={'korporat':{0:0,1:48,2:28,3:34,4:89},'tegas':{0:45,1:48,2:47,3:43,4:61,5:116},'santai':{0:25,1:24,2:4,3:32,4:49}}[style]
    bars=int(np.ceil(end/2))
    for b in range(bars):
        t=b*2.;L=min(2.,end-t);root,q=PROG[pi][(b//2)%4];root+=tr;third=3 if q=='m' else 4;ch=[root,root+third,root+7]
        if style!='korporat': other(style,b,t,L,ch,root,n,end);continue
        lvl=0 if t<4 else 1 if t<12 else 2; brk=end-t<=4 and L>0
        for p in ch: n(4,p,t,L*.98,52)
        if lvl>=1:
            for p in ch+[root+12]: n(1,p,t,L*.98,44+8*lvl)
        arp=[0,2,1,2,3,2,1,2]; tones=ch+[root+12]
        for i in range(8):
            if i*.25<L-.01: n(0,tones[arp[i]]+12,t+i*.25,.3,(60 if i%4==0 else 46)+4*lvl)
        if lvl>=1:
            for i in range(8):
                if i*.25<L-.01: n(3,root-24,t+i*.25,.22,78 if i%2==0 else 62)
        if lvl==2 and not brk:
            for i in range(16):
                if i*.125<L-.01 and i%4!=0: n(2,ch[i%3]+12,t+i*.125,.08,48)
        if lvl>=1:
            for i in range(4):
                if i*.5<L-.01:
                    n(9,36,t+i*.5,.1,92)
                    if i%2==1 and lvl==2: n(9,38,t+i*.5,.1,74);n(9,39,t+i*.5,.1,50)
            for i in range(8):
                if i*.25<L-.01: n(9,42 if i%4!=3 else 46,t+i*.25,.05,48 if i%2 else 36)
    r=(60+TRN[0] if style=='santai' else PROG[pi][0][0]+tr);third=4 if style=='santai' else 3
    for p,c,v in [(r-24,3,84),(r-12,0,74),(r,0,70),(r+third,0,64),(r+7,0,66),(r+12,0,70),(r,1,60),(r+7,1,58),(r+12,1,58),(r,4,58)]: n(c,p,end,3.6,v)
    n(9,49,end,1,70);n(9,36,end,.2,100)
    m=mido.MidiFile(ticks_per_beat=TB);x=mido.MidiTrack();m.tracks.append(x);x.append(mido.MetaMessage('set_tempo',tempo=500000))
    for c,p in prog.items(): x.append(mido.Message('program_change',channel=c,program=p))
    for c,v,pan in [(0,92,54),(1,78,74),(2,58,96),(3,96,64),(4,70,40),(5,100,58),(9,88,64)]: x.append(mido.Message('control_change',channel=c,control=7,value=v));x.append(mido.Message('control_change',channel=c,control=10,value=pan));x.append(mido.Message('control_change',channel=c,control=91,value=20 if c in(3,9) else 55))
    ev.sort(key=lambda e:(e[0],e[1]));last=0
    for t,on,c,p,v in ev:
        tk=int(round(t*2*TB));x.append(mido.Message('note_on' if on else 'note_off',channel=c,note=int(p),velocity=v,time=tk-last));last=tk
    m.save(f'au/{out}.mid');subprocess.run(['fluidsynth','-ni','-q','-g','.5','-r','48000','-F',f'au/{out}.raw.wav',SF,f'au/{out}.mid'],check=True,capture_output=True)
    w=wave.open(f'au/{out}.raw.wav');a=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2)/32768.;N=int(tot*48000);a=np.pad(a,((0,max(0,N-len(a))),(0,0)))[:N].copy()
    t=0
    for d,trn in sc:
        if trn in('slab','push','up') and t>0:
            L=int(.8*48000);z=rng.normal(size=L);F=np.fft.rfft(z);f=np.fft.rfftfreq(L,1/48000);F*=np.exp(-((np.log2(np.maximum(f,20)/900))**2)/1.6);z=np.fft.irfft(F,L);z/=np.abs(z).max();u=np.arange(L)/L;e=np.where(u<.42,(u/.42)**2.2,((1-u)/.58)**2.4);z*=e*(.16 if trn=='slab' else .10);i=int((t-.34)*48000);pan=np.linspace(.3,.7,L);a[i:i+L,0]+=(z*(1-pan)*1.6)[:N-i];a[i:i+L,1]+=(z*pan*1.6)[:N-i]
        t+=d
    f=int(1.2*48000);a[-f:]*=np.linspace(1,0,f)[:,None]**1.5
    a=np.clip(a,-1,1);o=wave.open(f'au/{out}.mix.wav','wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(48000);o.writeframes((a*32767).astype(np.int16).tobytes());o.close()
    flt='loudnorm=I=-15:TP=-1.5:LRA=9'
    j=subprocess.run(['ffmpeg','-hide_banner','-i',f'au/{out}.mix.wav','-af',flt+':print_format=json','-f','null','-'],capture_output=True,text=True).stderr;j=json.loads(j[j.rindex('{'):])
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'au/{out}.mix.wav','-af',flt+f":measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true",'-ar','48000',f'au/{out}.wav'],check=True)
    print(out,tot,j['input_i'],j['input_tp'],flush=True)
if __name__=='__main__':
    for a in sys.argv[1:] or Q:   # film  or  film:style  ->  au/film.wav  or  au/film.style.wav
        k,_,s=a.partition(':');film(k,s or 'korporat',a.replace(':','.'))
