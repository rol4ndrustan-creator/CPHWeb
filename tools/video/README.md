# CPH Videos

Six films (1920×1080, 30 fps, Bahasa Indonesia): company, mining, smelter, bus and truck, shops, services.
Text, products, order and length of every scene are in `films.js`. `film.html` holds the scene types and motion.

Needs Playwright with Chromium, ffmpeg, FluidSynth with `fluid-soundfont-gm`, Python with `mido`, `numpy`, Pillow, and `bpy` (Blender) for the 3D.

```bash
node land.js
python map.py 120 0 120 1600 900 14
python orbit.py orbit 1000 900 16 90 0 90
python music.py
node srv.js
node render.js 2-tambang 2
python qc.py 2-tambang
```

- `map.py` renders the 3D warehouse map, `orbit.py` the turning tire. Both take several minutes and write into `map/` and `orbit/`.
- The cutaway tire uses 36 frames from `tools/parts/tire.py` in `seq/`, named as in `CUT` at the top of `films.js`.
- `cues.json` holds scene lengths and transitions for the music. Change it together with `films.js`. Lengths are whole seconds so cuts land on the beat (120 BPM).
- Photo credits on screen are required by the Wikimedia licences. Do not remove them.
- No prices, stock or delivery claims. Machine films end with the "saran" remark.
- Rendered files are not kept in the repo.

## Upright Version (WhatsApp Status, Instagram Reels and Stories)

`vert.js` lays out the same scenes at 1080×1920. Text and products stay between y 220 and 1590, because the apps draw their buttons over the top and bottom. Put the finished 16:9 film with sound at `fin/<film>.mp4`, then run `node render.js 2-tambang 2 v`: the picture goes to `out-v/`, the sound is copied from `fin/`. Preview: `http://localhost:4190/film.html?f=v&v=2-tambang`.

## Voice and Music

Everything runs offline and free. Do not use a paid voice or music service (owner's rule, 2026-12-30).

- The owner wants a different sound per film (2026-12-30). The chosen voice and music style of each film are in `vo.json`; keep them.
- `vo.json` holds the narration, one line per scene, and the voice (0 to 4 female, 5 to 9 male). `python vo.py 2-tambang` speaks it with Supertonic 3, checks each take with Whisper and writes `au/2-tambang.vo.wav`. Needs `pip install sherpa-onnx soundfile` and two models from the sherpa-onnx releases on GitHub, unpacked into `models/st/` (`sherpa-onnx-supertonic-3-tts-int8-2026-05-11`) and `models/wh/` (`sherpa-onnx-whisper-small`).
- `python music.py 2-tambang:tegas` composes the bed. Styles: `korporat`, `tegas`, `santai`.
- `bash mix.sh 2-tambang au/2-tambang.tegas.wav au/2-tambang.vo.wav OUT.mp4` lowers the music under the voice. `python hear.py OUT.mp4` transcribes the result.
- Say "Catur Putraharmonis" without "PT" in front: the voice slurs "PT Catur".
