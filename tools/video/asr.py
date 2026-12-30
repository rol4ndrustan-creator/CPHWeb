import sherpa_onnx as s,glob,soundfile as sf,numpy as np
W=__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/models/wh/sherpa-onnx-whisper-small/small-'
def rec(): return s.OfflineRecognizer.from_whisper(encoder=W+'encoder.int8.onnx',decoder=W+'decoder.int8.onnx',tokens=W+'tokens.txt',language='id',task='transcribe',num_threads=3)
def hear(r,a,sr):
    st=r.create_stream();st.accept_waveform(sr,np.concatenate([np.asarray(a,dtype=np.float32),np.zeros(int(sr*.4),np.float32)]));r.decode_stream(st);return st.result.text.strip()
