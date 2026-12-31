import React from 'react';
import { Composition } from 'remotion';
import { HeroFilm, HERO_FRAMES } from './HeroFilm';

export const Root: React.FC = () => (
  <>
    <Composition id="HeroFilm" component={HeroFilm} durationInFrames={HERO_FRAMES} fps={30} width={1600} height={900} />
    <Composition id="HeroFilmTall" component={HeroFilm} durationInFrames={HERO_FRAMES} fps={30} width={720} height={1100} />
  </>
);
