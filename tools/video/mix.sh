# mix.sh film music.wav voice.wav out.mp4 : voice over ducked music, -15 LUFS, picture copied
F="[1:a]aresample=48000,volume=-3dB[m];[2:a]aresample=48000,pan=stereo|c0=c0|c1=c0,highpass=f=80,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2,volume=5dB,asplit[v][k];[m][k]sidechaincompress=threshold=0.02:ratio=7:attack=40:release=450[d];[d][v]amix=inputs=2:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000[a]"
ffmpeg -y -loglevel error -i out/$1.mp4 -i $2 -i $3 -filter_complex "$F" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 160k -movflags +faststart -shortest $4
