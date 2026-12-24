// Geometry and timing of the riffle shuffle in the hero. Pure maths with no DOM, so it can be tested.
//
// The deck is cut in two. The top half lifts off and stands up at the right, the bottom half stands
// up at the left; every sheet turns around its outer edge, so the inner edges rise towards the viewer.
// Then the sheets drop flat again one by one, bottom sheet first, into the middle.
// The path is physically possible: no sheet ever passes through another one. Browsers that sort the
// sheets by real depth and browsers that go by z-index therefore draw exactly the same picture.

export interface Slot {
  x: number;
  y: number;
  z: number;
  turn: number;
}

/** Position of a sheet: its centre (px), the tilt around the vertical axis and the turn in the plane (degrees). */
export interface Pose {
  x: number;
  y: number;
  z: number;
  tilt: number;
  turn: number;
}

export const RIFFLE = {
  /** The halves stand up (ms). */
  open: 300,
  /** The halves stand open before the first sheet drops (ms). */
  wait: 50,
  /** Between two sheets dropping (ms). */
  gap: 80,
  /** One sheet dropping flat (ms). */
  fall: 240,
  /** How far the top sheet of each half stands up (degrees). */
  raise: 74,
  /** Each sheet below it stands up this much less, so the halves fan out (degrees). */
  fan: 6,
  /** Sheets in the top half; they go to the right, the rest to the left. */
  half: 3,
  /** The top half lifts off the bottom half by this share of the sheet width, so the bottom half can rise under it. */
  lift: 0.3,
  /** The bottom half starts to rise this long after the top half (ms). */
  leftDelay: 95,
  /**
   * Where each sheet lands, top first, named by its place before the shuffle. Read from the end it is
   * the order in which the sheets drop: right, right, left, right, left, left. An uneven riffle, like a
   * real one, and the interleaving that brings the four programme sheets to the top in turn.
   */
  landing: [3, 4, 0, 5, 1, 2],
};

const clamp = (value: number): number => Math.min(1, Math.max(0, value));
const easeInOut = (u: number): number => (u < 0.5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2);
const easeOut = (u: number): number => 1 - (1 - u) ** 3;

export const riffleDuration = (size: number): number => RIFFLE.open + RIFFLE.wait + (size - 1) * RIFFLE.gap + RIFFLE.fall;

/** The moment the drawing order changes: both halves stand apart and no sheet covers another. */
export const riffleFlip = (): number => RIFFLE.open + RIFFLE.wait - 12;

/** Place in the deck (0 is the top) a sheet lands on. */
export const riffleLanding = (from: number): number => RIFFLE.landing.indexOf(from);

/** Pose of the sheet that starts at place `from`, `t` ms into the shuffle. */
export function rifflePose(from: number, t: number, width: number, slots: Slot[]): Pose {
  const size = slots.length;
  const to = riffleLanding(from);
  const right = from < RIFFLE.half;
  const side = right ? 1 : -1;
  const depth = right ? from : from - RIFFLE.half; // place within its half, 0 is the sheet on top
  const angle = RIFFLE.raise - depth * RIFFLE.fan;
  const fallAt = RIFFLE.open + RIFFLE.wait + (size - 1 - to) * RIFFLE.gap; // the bottom sheet drops first

  let up: number; // 0 flat in its slot, 1 standing
  let slot: Slot | undefined;
  let lifted = 0;
  let sunk: number | undefined; // how far the sheet has come down to the depth of its slot, 0 to 1
  if (t < fallAt) {
    slot = slots[from];
    const begin = (right ? 0 : RIFFLE.leftDelay) + depth * 10;
    const length = (right ? 175 : RIFFLE.open - RIFFLE.leftDelay) - 20;
    up = easeInOut(clamp((t - begin) / length));
    // The top half comes up off the deck, and settles level with the other half once both stand apart
    if (right) lifted = width * RIFFLE.lift * Math.min(easeOut(clamp(t / 120)), 1 - easeInOut(clamp((t - 255) / 80)));
  } else {
    slot = slots[to];
    const u = clamp((t - fallAt) / RIFFLE.fall);
    up = 1 - u ** 2; // speeds up like a falling sheet
    sunk = u ** 1.5; // and comes down a little ahead of its turn, which keeps it clear of the sheet that follows
  }

  const flat = 1 - up;
  const degrees = up * angle;
  const radians = (degrees * Math.PI) / 180;
  return {
    x: side * (width / 2) * (1 - Math.cos(radians)) + flat * (slot?.x ?? 0),
    y: flat * (slot?.y ?? 0),
    z: (width / 2) * Math.sin(radians) + (sunk ?? flat) * (slot?.z ?? 0) + lifted,
    tilt: side * degrees,
    turn: flat * (slot?.turn ?? 0),
  };
}
