// Hero loop: CPH warehouse shots with a slow dolly, red light sweeps at each cut,
// a moving scan line, grain and vignette. Loops seamlessly (last shot dissolves into the first).
import React from 'react';
import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig, Easing } from 'remotion';

const SHOTS = [
  { src: 'makassar-drum-aisle.jpg', from: [1.06, -1.5, 0], to: [1.16, 1.5, -1] },
  { src: 'kendari-tire-racks.jpg', from: [1.18, 1.5, 1], to: [1.08, -1.5, 0] },
  { src: 'jakarta-racking-aisle.jpg', from: [1.08, 0, -2], to: [1.2, 0, 2] },
  { src: 'kendari-drum-hall.jpg', from: [1.2, -1, 0], to: [1.1, 1.5, 0] },
];
const SHOT = 105; // frames per shot (3.5 s)
const FADE = 24; // cross-dissolve
export const HERO_FRAMES = SHOT * SHOTS.length;

const ease = Easing.bezier(0.45, 0, 0.55, 1);

const Shot: React.FC<{ i: number }> = ({ i }) => {
  const f = useCurrentFrame();
  const s = SHOTS[i];
  // local time; the first shot also plays at the very end so the loop closes
  let t = f - i * SHOT;
  if (i === 0 && f > HERO_FRAMES - FADE) t = f - HERO_FRAMES;
  const p = interpolate(t, [-FADE, SHOT], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
  const op = interpolate(t, [-FADE, 0, SHOT - FADE, SHOT], [0, 1, 1, i === SHOTS.length - 1 ? 1 : 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const vis = t >= -FADE && t <= SHOT ? op : 0;
  const sc = s.from[0] + (s.to[0] - s.from[0]) * p;
  const x = s.from[1] + (s.to[1] - s.from[1]) * p;
  const y = s.from[2] + (s.to[2] - s.from[2]) * p;
  return (
    <AbsoluteFill style={{ opacity: vis }}>
      <Img src={staticFile(s.src)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${sc}) translate(${x}%, ${y}%)`, filter: 'contrast(1.12) saturate(0.78) brightness(0.72)' }} />
    </AbsoluteFill>
  );
};

// Red light sweep that crosses the frame at every cut.
const Sweep: React.FC = () => {
  const f = useCurrentFrame();
  const t = ((f + FADE / 2) % SHOT) / FADE; // 0..1 during the dissolve window
  const on = t <= 1.4;
  const x = interpolate(t, [0, 1.4], [-60, 160], { extrapolateRight: 'clamp' });
  return on ? (
    <AbsoluteFill style={{ mixBlendMode: 'screen', opacity: interpolate(t, [0, 0.4, 1, 1.4], [0, 0.9, 0.6, 0]) }}>
      <div style={{ position: 'absolute', top: '-20%', bottom: '-20%', left: `${x}%`, width: '28%', transform: 'skewX(-18deg)', background: 'linear-gradient(90deg, transparent, rgba(200,16,46,.0) 20%, rgba(200,16,46,.55) 50%, rgba(255,120,120,.25) 56%, transparent 80%)', filter: 'blur(18px)' }} />
    </AbsoluteFill>
  ) : null;
};

// A thin horizontal scan line drifting down, like a light bar in a warehouse.
const Scan: React.FC = () => {
  const f = useCurrentFrame();
  const { height } = useVideoConfig();
  const y = ((f * 2.2) % (height * 1.4)) - height * 0.2;
  return (
    <AbsoluteFill style={{ mixBlendMode: 'screen' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: y, height: 2, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.22) 30%, rgba(200,16,46,.5) 50%, rgba(255,255,255,.22) 70%, transparent)', boxShadow: '0 0 24px 4px rgba(200,16,46,.25)' }} />
    </AbsoluteFill>
  );
};

const Grain: React.FC = () => {
  const f = useCurrentFrame();
  const seed = Math.floor(random(`g${f % 8}`) * 1000);
  return (
    <AbsoluteFill style={{ opacity: 0.16, mixBlendMode: 'overlay' }}>
      <svg width="100%" height="100%"><filter id={`n${seed}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={seed} /></filter><rect width="100%" height="100%" filter={`url(#n${seed})`} /></svg>
    </AbsoluteFill>
  );
};

export const HeroFilm: React.FC = () => (
  <AbsoluteFill style={{ background: '#0C0D0F' }}>
    {SHOTS.map((_, i) => <Shot key={i} i={i} />)}
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 70% 40%, transparent 30%, rgba(12,13,15,.75) 100%)' }} />
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(12,13,15,.35), transparent 30%, transparent 60%, rgba(12,13,15,.6))' }} />
    <Sweep />
    <Scan />
    <Grain />
  </AbsoluteFill>
);
