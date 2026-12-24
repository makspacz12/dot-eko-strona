// All saved animations of the hero deck. Which one runs is set by `heroAnimation` in src/data/site.ts.
// To look at another one without changing anything, open the page with ?animacja=tasowanie or ?animacja=karuzela.
import { carousel } from './carousel';
import { riffle } from './riffle';
import type { DeckAnimation } from './types';

export const animations = { karuzela: carousel, tasowanie: riffle } satisfies Record<string, DeckAnimation>;
export type AnimationName = keyof typeof animations;
export const isAnimation = (name: string | null | undefined): name is AnimationName => Boolean(name && name in animations);
