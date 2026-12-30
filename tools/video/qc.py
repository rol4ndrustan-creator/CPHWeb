import subprocess,sys,json
from PIL import Image
Q=json.load(open('cues.json'))
for k in sys.argv[1:]:
    p=json.loads(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,r_frame_rate,duration,pix_fmt','-of','json',f'out/{k}.mp4'],capture_output=True,text=True).stdout)
    print(k,[(s['codec_name'],s.get('width'),s.get('r_frame_rate'),s['duration'],s.get('pix_fmt')) for s in p['streams']])
    b=subprocess.run(['ffmpeg','-hide_banner','-i',f'out/{k}.mp4','-vf','blackdetect=d=0.05:pix_th=0.03','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    print([l.strip() for l in b.splitlines() if 'black_start' in l or l.strip().startswith(('I:','Peak:'))][-4:])
    # frames through every transition: cut-0.15, cut, cut+0.12, cut+0.3, and mid scene
    t=0;im=[]
    for i,(d,tr) in enumerate(Q[k]):
        for x in ([t-.17,t-.03,t+.1,t+.27] if i else [0,.2,.45,.9])+[t+d*.62]: im.append(max(0,x))
        t+=d
    g=Image.new('RGB',(5*324,len(Q[k])*184),'red')
    for i,x in enumerate(im):
        r=subprocess.run(['ffmpeg','-loglevel','error','-ss',f'{x:.3f}','-i',f'out/{k}.mp4','-frames:v','1','-vf','scale=320:180','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
        g.paste(Image.frombytes('RGB',(320,180),r),((i%5)*324,(i//5)*184))
    g.save(f't/Q-{k}.png')
