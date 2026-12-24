// "karuzela": the finished sheet rides round the deck like a horse on a merry-go-round. It swings out
// to the right, turns edge-on at the side, passes behind the other sheets and stops at the back,
// while the rest of the deck steps forward. Both sides of a sheet are printed alike, so once it is
// past the edge-on point the visitor sees its other side, again the right way round.
import type { DeckAnimation, Pose, Slot } from './types';

/** Must match the perspective of .stack in src/components/HeroCard.astro. */
const EYE = 2400;
const DURATION = 920;
/** How far beyond half a sheet the ride swings out, as a share of the sheet width. */
const CLEARANCE = 0.16;
/** How high the sheet rises while it passes behind the others, so it can be seen over their top edge (px). */
const RISE = 46;

const clamp = (value: number): number => Math.min(1, Math.max(0, value));
const easeInOut = (u: number): number => (u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2);
const mix = (a: number, b: number, u: number): number => a + (b - a) * u;
const still: Slot = { x: 0, y: 0, z: 0, turn: 0 };

/** The riding sheet. `tilt` runs from 0 to 180 here; the caller sees the other side after the flip. */
function ride(t: number, width: number, slots: Slot[]): Pose {
  const start = slots[0] ?? still;
  const end = slots[slots.length - 1] ?? still;
  const angle = Math.PI * easeInOut(clamp(t / DURATION));
  const round = (1 - Math.cos(angle)) / 2; // 0 at the front of the ring, 1 at the back
  return {
    x: width * (0.5 + CLEARANCE) * Math.sin(angle) + mix(start.x, end.x, round),
    y: mix(start.y, end.y, round) - RISE * Math.sin(angle) * round * 1.6,
    z: mix(start.z, end.z, round),
    tilt: (angle * 180) / Math.PI,
    turn: mix(start.turn, end.turn, round),
  };
}

/** When the sheet is exactly edge-on to the viewer and therefore invisible. */
function edgeOn(width: number, slots: Slot[]): number {
  let low = 0;
  let high = DURATION;
  for (let i = 0; i < 40; i += 1) {
    const t = (low + high) / 2;
    const pose = ride(t, width, slots);
    if (pose.tilt < (Math.atan2(EYE - pose.z, pose.x) * 180) / Math.PI) low = t;
    else high = t;
  }
  return high;
}

export const carousel: DeckAnimation = {
  blanks: false,
  turnsOver: true,
  duration: () => DURATION,
  order: (size) => Array.from({ length: size }, (_, i) => (i + 1) % size),
  flip: edgeOn,
  pose(from, t, width, slots) {
    if (from === 0) {
      const pose = ride(t, width, slots);
      const past = pose.tilt >= (Math.atan2(EYE - pose.z, pose.x) * 180) / Math.PI; // the other side faces the viewer
      return past ? { ...pose, tilt: pose.tilt - 180 } : pose;
    }
    // The others step forward one after another once the front is clear, leaning a little to the left
    const a = slots[from] ?? still;
    const b = slots[from - 1] ?? still;
    const u = easeInOut(clamp((t - DURATION * 0.3 - (from - 1) * 45) / (DURATION * 0.48)));
    const lean = Math.sin(Math.PI * u);
    return { x: mix(a.x, b.x, u) - 16 * lean, y: mix(a.y, b.y, u), z: mix(a.z, b.z, u), tilt: -7 * lean, turn: mix(a.turn, b.turn, u) };
  },
};
