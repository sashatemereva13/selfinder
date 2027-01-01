import type { StateFamily } from '@selfinder/shared';

// The four feelings Measure asks about, drawn as four kinds of light
// (2027-01-01): charged is two sharp lines crossing, heavy sags, steady is
// level rings, open reaches out. Wire drawings in the philosopher symbols'
// family (PhilosopherObject.tsx): one shape made of many hairlines, some of
// them fainter. The same drawing stands on the button and, once it's tapped,
// on the part of the figure it was said about. All four are the same size
// and strength: none of them is the good one.
//
// Paths around (0, 0). `r0` is where the light starts, `len` how far it
// reaches. `faint` lines sit further back; `live` ones move
// (FeelingLight.tsx).

export interface FeelingPaths {
  still: string[];
  faint: string[];
  live: string[];
}

const f = (v: number) => Math.round(v * 100) / 100;
const polar = (r: number, a: number) => `${f(r * Math.cos(a))},${f(r * Math.sin(a))}`;
const around = (n: number, turn = 0) => Array.from({ length: n }, (_, i) => ((i + turn) / n) * Math.PI * 2 - Math.PI / 2);
const ring = (r: number) => `M${f(-r)},0 A${f(r)},${f(r)} 0 1 1 ${f(r)},0 A${f(r)},${f(r)} 0 1 1 ${f(-r)},0`;

// Uneven on purpose: even points would make a badge, not a charge.
const SPIKES = [1, 0.62, 0.9, 0.7, 1.05, 0.58, 0.95, 0.74, 1, 0.64, 0.88];
function spiky(inner: number, r0: number, len: number, turn: number) {
  const n = SPIKES.length;
  const points = around(n, turn).flatMap((a, i) => [
    polar(r0 + len * SPIKES[(i + Math.round(turn * 8)) % n], a),
    polar(inner, a + Math.PI / n),
  ]);
  return `M${points.join(' L')} Z`;
}

export function feelingLight(feeling: StateFamily, r0: number, len: number): FeelingPaths {
  if (feeling === 'steady') {
    return { still: [ring(r0 + len * 0.2), ring(r0 + len * 0.9)], faint: [ring(r0 + len * 0.43), ring(r0 + len * 0.67)], live: [] };
  }

  if (feeling === 'open') {
    const long = around(16);
    const short = around(16, 0.5);
    return {
      still: long.map((a) => `M${polar(r0, a)} L${polar(r0 + len * 0.72, a)}`),
      faint: short.map((a) => `M${polar(r0 + len * 0.1, a)} L${polar(r0 + len * 0.5, a)}`),
      live: long.map((a) => `M${polar(r0 + len * 0.72, a)} L${polar(r0 + len * 1.05, a)}`),
    };
  }

  if (feeling === 'charged') {
    return { still: [spiky(r0 + len * 0.18, r0, len, 0)], faint: [], live: [spiky(r0 + len * 0.1, r0, len * 0.92, 0.5)] };
  }

  // Heavy: threads between two points, each sagging lower than the last.
  const half = r0 + len * 0.85;
  const sag = (depth: number) => `M${f(-half)},0 C${f(-half * 0.72)},${f(depth * 1.333)} ${f(half * 0.72)},${f(depth * 1.333)} ${f(half)},0`;
  const depth = (k: number) => r0 + len * (0.1 + k * 0.3);
  return { still: [sag(depth(0)), sag(depth(4))], faint: [sag(depth(1)), sag(depth(2)), sag(depth(3))], live: [sag(depth(5))] };
}
