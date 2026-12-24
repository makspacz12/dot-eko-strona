// What every animation of the hero deck provides. Pure maths with no DOM, so it can be tested.

/** Resting place in the deck, read from the CSS variables --s0 to --s5. */
export interface Slot {
  x: number;
  y: number;
  z: number;
  turn: number;
}

/** Position of a sheet: its centre (px), the tilt around the vertical axis and the turn in the plane (degrees). */
export interface Pose extends Slot {
  tilt: number;
}

export interface DeckAnimation {
  /** Whether the two blank forms take part. Without them the deck is just the four programmes in order. */
  blanks: boolean;
  duration(size: number): number;
  /** The new order, top first; each entry is the place that sheet had before. */
  order(size: number): number[];
  /** Pose of the sheet that starts at place `from`, `t` ms into the animation. */
  pose(from: number, t: number, width: number, slots: Slot[]): Pose;
  /** The moment the drawing order changes; no sheet may cover another one it swaps places with. */
  flip(width: number, slots: Slot[]): number;
  /** True if sheet 0 turns its other side to the viewer at the flip, so its tilt jumps by 180 degrees there. */
  turnsOver: boolean;
}
