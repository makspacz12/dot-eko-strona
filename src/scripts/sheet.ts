// The deck of application sheets in the hero.
// The top sheet ticks its four steps, then the deck is riffle-shuffled and the next programme lies on top.
// The deck leans towards the mouse pointer. Everything stops while it is off screen.

import { RIFFLE, riffleDuration, riffleFlip, riffleLanding, rifflePose, type Pose, type Slot } from '../lib/riffle';

const TICK_MS = 450; // between two ticks
const HOLD_MS = 380; // completed sheet stays before the shuffle
const REST_MS = 240; // after the shuffle, before the first tick

// "translate3d(26px, 20px, -168px) rotateZ(3deg)" -> numbers
const readSlot = (value: string): Slot => {
  const [x = 0, y = 0, z = 0, turn = 0] = (value.match(/-?\d*\.?\d+(?=px|deg)/g) ?? []).map(Number);
  return { x, y, z, turn };
};

const css = (pose: Pose): string =>
  `translate3d(${pose.x.toFixed(1)}px, ${pose.y.toFixed(1)}px, ${pose.z.toFixed(1)}px) rotateY(${pose.tilt.toFixed(2)}deg) rotateZ(${pose.turn.toFixed(2)}deg)`;

const root = document.querySelector<HTMLElement>('[data-sheet].live');
const stack = root?.querySelector<HTMLElement>('[data-stack]');

if (root && stack && 'animate' in stack && 'KeyframeEffect' in window) {
  // Current order of the deck, top sheet first
  let deck = Array.from(root.querySelectorAll<HTMLElement>('[data-card]'));
  let done = 0; // steps ticked on the top sheet
  let timer: number | undefined;
  let shuffling = false;
  let onScreen = false;

  const paint = (card: HTMLElement | undefined, ticked: number): void => {
    const rows = card?.querySelectorAll('li');
    if (!card || !rows?.length) return; // blank forms have nothing to tick
    rows.forEach((row, i) => row.classList.toggle('on', i < ticked));
    const status = card.querySelector<HTMLElement>('[data-status]');
    if (status) {
      status.textContent = ticked === rows.length ? 'gotowe' : `krok ${Math.max(ticked, 1)} z ${rows.length}`;
      status.classList.toggle('done', ticked === rows.length);
    }
  };

  const shuffle = (): void => {
    const size = deck.length;
    const width = deck[0]?.offsetWidth ?? 0;
    const style = getComputedStyle(stack);
    const slots = deck.map((_, i) => readSlot(style.getPropertyValue(`--s${i}`)));
    const total = riffleDuration(size);
    const samples = Math.round(total / 16);
    const flip = riffleFlip() / total;
    const finished = deck[0];
    let last: Animation | undefined;

    deck.forEach((card, from) => {
      // The whole path is sampled once per frame, so the sheet moves on one smooth curve
      const frames: Keyframe[] = [];
      const shade: Keyframe[] = [];
      for (let i = 0; i <= samples; i += 1) {
        const pose = rifflePose(from, (i / samples) * total, width, slots);
        frames.push({ transform: css(pose), offset: i / samples });
        shade.push({ opacity: Math.min(1, Math.abs(pose.tilt) / 70), offset: i / samples });
      }
      last = card.animate(frames, { duration: total });
      // A sheet that stands up turns away from the light. Skipped where the browser cannot animate
      // a pseudo-element, because the fade would then land on the sheet itself.
      if ('pseudoElement' in KeyframeEffect.prototype) card.animate(shade, { duration: total, pseudoElement: '::after' });

      // The drawing order changes while the two halves stand apart and no sheet covers another
      const before = size - from;
      const after = size - riffleLanding(from);
      card.animate(
        [
          { zIndex: before, offset: 0 },
          { zIndex: before, offset: flip },
          { zIndex: after, offset: flip },
          { zIndex: after, offset: 1 },
        ],
        { duration: total },
      );
    });

    // The new order is the resting state; the animation above plays on top of it
    deck = RIFFLE.landing.map((from) => deck[from]).filter((card): card is HTMLElement => Boolean(card));
    deck.forEach((card, slot) => {
      card.dataset.slot = String(slot);
      if (slot === 0) card.removeAttribute('aria-hidden');
      else card.setAttribute('aria-hidden', 'true');
    });

    shuffling = true;
    const after = (): void => {
      paint(finished, 0); // covered by now, so its ticks can be cleared unseen
      shuffling = false;
      sync();
    };
    if (last) last.finished.then(after, after);
    else after();
  };

  const wait = (ms: number): void => {
    timer = window.setTimeout(step, ms);
  };
  function step(): void {
    timer = undefined;
    const total = deck[0]?.querySelectorAll('li').length ?? 0;
    if (done === total) {
      done = 0;
      shuffle();
      return;
    }
    done += 1;
    paint(deck[0], done);
    wait(done === total ? HOLD_MS : TICK_MS);
  }

  function sync(): void {
    const shouldRun = onScreen && !document.hidden;
    if (shouldRun && timer === undefined && !shuffling) wait(done === 0 ? REST_MS : TICK_MS);
    if (!shouldRun) {
      window.clearTimeout(timer);
      timer = undefined;
    }
  }

  deck.forEach((card) => paint(card, 0));
  new IntersectionObserver((entries) => {
    onScreen = entries.some((entry) => entry.isIntersecting);
    sync();
  }).observe(root);
  document.addEventListener('visibilitychange', sync);

  // ---- Lean towards the mouse pointer (mouse only) ----
  const area = root.closest<HTMLElement>('section') ?? root;
  let frame = 0;
  area.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const box = area.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5; // -0.5 left edge, 0.5 right edge
      const y = (event.clientY - box.top) / box.height - 0.5;
      stack.style.setProperty('--ry', `${(-15 + x * 26).toFixed(1)}deg`);
      stack.style.setProperty('--rx', `${(7 - y * 16).toFixed(1)}deg`);
    });
  });
  area.addEventListener('pointerleave', () => {
    stack.style.removeProperty('--ry');
    stack.style.removeProperty('--rx');
  });
}
