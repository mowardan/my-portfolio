import { Signature } from './Signature.jsx';

/**
 * Hand-drawn "Amine" signature, rendered as vector strokes so it scales
 * crisply and can draw itself on scroll into view.
 */
const INK_PATHS = [
  {
    d: 'M18 68 C34 60 50 40 60 20 C64 12 72 10 74 18 C76 34 68 54 62 66 C60 72 64 73 70 66 C74 61 78 54 82 46 C86 38 90 34 94 34 C98 34 98 42 96 50 C94 58 92 64 92 66 C94 60 100 46 106 38 C110 33 114 34 114 42 C114 50 110 60 108 66 C108 60 114 46 120 38 C124 33 128 34 128 42 C128 50 124 60 122 66 C126 58 132 44 138 36 C142 32 146 36 144 44 C142 54 138 62 137 66 C137 70 142 68 148 60 C154 50 162 36 168 34 C172 32 174 38 172 46 C170 56 168 62 168 66 C170 60 178 46 184 38 C188 33 192 34 192 42 C192 50 188 60 186 66 C186 62 192 54 198 48 C204 42 210 42 210 48 C210 56 200 64 190 66 C184 67 182 62 188 54 C196 44 214 40 232 42 C242 32 252 18 256 12 C258 9 262 12 261 18 C258 34 250 54 246 66 C244 72 248 72 254 64 C262 52 270 32 274 20 C276 15 280 17 281 24 C282 38 280 54 280 62 C280 70 286 68 294 56 C302 44 310 32 316 26',
    width: 4.4,
    duration: 2.15,
  },
  {
    d: 'M24 86 C80 78 156 76 214 82 C246 86 272 82 296 72',
    stroke: 'var(--red)',
    width: 3,
    duration: 0.85,
    delay: 1.9,
  },
];

const DOTS = [{ cx: 145, cy: 26, r: 4.2, fill: 'var(--red)', delay: 1.08 }];

export function AboutSignature() {
  return (
    <Signature
      paths={INK_PATHS}
      dots={DOTS}
      viewBox="0 0 332 100"
      className="about__signature-svg"
      ariaLabel="Handwritten signature of Mohamed Amine Wardane"
    />
  );
}
