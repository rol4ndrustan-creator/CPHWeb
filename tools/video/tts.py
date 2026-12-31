import sherpa_onnx as s,glob,time,soundfile as sf,sys
D=glob.glob(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/models/st/*/')[0]
def make(th=3):
    m=s.OfflineTtsSupertonicModelConfig(duration_predictor=D+'duration_predictor.int8.onnx',text_encoder=D+'text_encoder.int8.onnx',vector_estimator=D+'vector_estimator.int8.onnx',vocoder=D+'vocoder.int8.onnx',tts_json=D+'tts.json',unicode_indexer=D+'unicode_indexer.bin',voice_style=D+'voice.bin')
    return s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=m,num_threads=th)))
def say(t,text,sid,speed=1.0,steps=12):
    g=s.GenerationConfig();g.sid=sid;g.speed=speed;g.num_steps=steps;g.extra={'lang':'id'}
    a=t.generate(text,g);return a.samples,a.sample_rate
