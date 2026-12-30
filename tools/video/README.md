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
