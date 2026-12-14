// Line illustrations for the five C.A.T.U.R. values (About page). Decorative: the meaning is in the text.
// The drawing below is the final frame; site.js adds .cv-js to the row and .cv-on per item to play
// a one-off entrance (CSS in site.css, "C.A.T.U.R. illustrations"). No JS or reduced motion = this frame.
const { raw } = require('./html');

const ART = {
  // Two tread patterns: the lower one slides into line, a red line marks where the grooves differ.
  C: `<rect x="12" y="18" width="136" height="24" rx="5"/>
<polyline points="20,30 32,22 44,38 56,22 68,38 80,22 92,38 104,22 116,38 128,22 140,30"/>
<g class="cv-c-b"><rect x="12" y="58" width="136" height="24" rx="5"/>
<path d="M28 60v20M44 60v20M60 60v20M76 60v20M92 60v20M108 60v20M124 60v20M140 60v20"/></g>
<path class="cv-red cv-draw" pathLength="1" d="M68 14v72M62 14h12M62 86h12"/>`,
  // A wheel rolls from flat road onto a bump and settles on the crest.
  A: `<path d="M6 86H64C76 86 82 74 94 74S108 86 120 86H154"/>
<g class="cv-a-w"><circle r="13"/><g class="cv-red"><circle r="3.5"/><path d="M0-12V-4M0 4V12M-12 0H-4M4 0H12"/></g></g>`,
  // A checklist: three rows appear in turn, the last check is drawn in red.
  T: `<rect x="44" y="8" width="72" height="86" rx="5"/>
<g class="cv-t-r cv-t-1"><rect x="54" y="22" width="10" height="10" rx="2"/><path d="M72 27H106"/><path d="M56 27l3 3 4-6"/></g>
<g class="cv-t-r cv-t-2"><rect x="54" y="44" width="10" height="10" rx="2"/><path d="M72 49H100"/><path d="M56 49l3 3 4-6"/></g>
<g class="cv-t-r cv-t-3"><rect x="54" y="66" width="10" height="10" rx="2"/><path d="M72 71H104"/></g>
<path class="cv-red cv-draw" pathLength="1" d="M55 71l4 4 7-9"/>`,
  // Warehouse on the left, a unit on site on the right, joined by a red line.
  U: `<path d="M8 86V48L32 32L56 48V86Z"/><path d="M24 86V66H40V86"/><path d="M4 86H156"/>
<path d="M102 76V58H124L130 48H148V76Z"/><path d="M124 58H148"/><circle cx="112" cy="80" r="6"/><circle cx="140" cy="80" r="6"/>
<path class="cv-red cv-draw" pathLength="1" d="M56 58C72 40 88 40 102 56"/><circle class="cv-red cv-dot" cx="102" cy="56" r="3"/>`,
  // Two comparison bars rise to different heights; the label appears. Illustrative only, no figures.
  R: `<path d="M28 88H132"/>
<rect class="cv-r-bar cv-r-1" x="46" y="50" width="26" height="38" rx="3"/>
<rect class="cv-r-bar cv-r-2 cv-red-fill" x="88" y="28" width="26" height="60" rx="3"/>
<text class="cv-r-lbl" x="80" y="16" text-anchor="middle">Rp/km</text>`,
};

const art = (letter) => raw(`<svg class="cv-art cv-${letter}" viewBox="0 0 160 100" aria-hidden="true" focusable="false"><g class="cv-ln">${ART[letter]}</g></svg>`);
module.exports = { art };
