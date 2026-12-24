// The deck of application sheets in the hero.
// The top sheet ticks its four steps, then the deck moves (see src/lib/animations) and the next programme is on top.
// The deck leans towards the mouse pointer. Everything stops while it is off screen.

import { animations, isAnimation } from '../lib/animations';
import type { DeckAnimation, Pose, Slot } from '../lib/animations/types';

const TICK_MS = 450; // between two ticks
const HOLD_MS = 380; // completed sheet stays before the deck moves
const REST_MS = 240; // after the move, before the first tick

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
  // The animation set for the site, or another saved one asked for in the address (?animacja=...)
  const asked = new URLSearchParams(window.location.search).get('animacja');
  const preset = root.dataset.animation;
  const name = isAnimation(asked) ? asked : isAnimation(preset) ? preset : 'karuzela';
  const move: DeckAnimation = animations[name];
  root.dataset.animation = name;
  root.classList.toggle('no-blanks', !move.blanks);

  // Current order of the deck, top sheet first. In the page the sheets stand in the order the riffle needs.
  let deck = Array.from(root.querySelectorAll<HTMLElement>('[data-card]'));
  if (!move.blanks) deck = deck.filter((card) => card.dataset.n).sort((a, b) => Number(a.dataset.n) - Number(b.dataset.n));
  let done = 0; // steps ticked on the top sheet
  let timer: number | undefined;
  let moving = false;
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

  // Resting places: the slot sets the position and the drawing order in CSS
  const settle = (): void => {
    deck.forEach((card, slot) => {
      card.dataset.slot = String(slot);
      if (slot === 0) card.removeAttribute('aria-hidden');
      else card.setAttribute('aria-hidden', 'true');
    });
  };

  // ---- The next move is prepared ahead, one sheet at a time, so that starting it costs next to nothing ----
  let ready: Animation[][] = []; // per place in the deck; idle until played, so they change nothing yet
  let readyWidth = 0;
  let readySlots: Slot[] = [];
  let preparing: number | undefined;

  const prepare = (from: number): void => {
    const card = deck[from];
    if (!card) return;
    const size = deck.length;
    const total = move.duration(size);
    const flipAt = move.flip(readyWidth, readySlots);
    const flip = flipAt / total;
    // The whole path is sampled every frame, so a sheet moves on one smooth curve
    const samples = Math.round(total / 16);
    const times = Array.from({ length: samples + 1 }, (_, i) => (i / samples) * total);
    // A sheet that turns over needs a clean cut there: the same moment twice, with one side and then the other
    const cut = move.turnsOver && from === 0;
    const moments = cut ? [...times.filter((t) => t < flipAt), flipAt - 1e-6, flipAt, ...times.filter((t) => t > flipAt)] : times;
    const poses = moments.map((t) => ({ pose: move.pose(from, t, readyWidth, readySlots), offset: Math.min(1, t / total) }));
    const before = size - from;
    const after = size - move.order(size).indexOf(from);
    const effects = [
      new KeyframeEffect(
        card,
        poses.map(({ pose, offset }) => ({ transform: css(pose), offset })),
        { duration: total },
      ),
      new KeyframeEffect(
        card,
        [
          { zIndex: before, offset: 0 },
          { zIndex: before, offset: flip },
          { zIndex: after, offset: flip },
          { zIndex: after, offset: 1 },
        ],
        { duration: total },
      ),
    ];
    // A sheet that stands up turns away from the light. Skipped where the browser cannot animate
    // a pseudo-element, because the fade would then land on the sheet itself.
    if ('pseudoElement' in KeyframeEffect.prototype) {
      effects.push(
        new KeyframeEffect(
          card,
          poses.map(({ pose, offset }) => ({ opacity: Math.min(1, Math.abs(pose.tilt) / 70), offset })),
          { duration: total, pseudoElement: '::after' },
        ),
      );
    }
    ready[from] = effects.map((effect) => new Animation(effect));
  };

  const measure = (): void => {
    const style = getComputedStyle(stack);
    ready = [];
    readyWidth = deck[0]?.offsetWidth ?? 0;
    readySlots = deck.map((_, i) => readSlot(style.getPropertyValue(`--s${i}`)));
  };
  const prepareSlowly = (): void => {
    window.clearTimeout(preparing);
    measure();
    let next = 0;
    const one = (): void => {
      prepare(next);
      next += 1;
      if (next < deck.length) preparing = window.setTimeout(one, 90);
    };
    preparing = window.setTimeout(one, 90);
  };

  const advance = (): void => {
    const size = deck.length;
    const order = move.order(size);
    const finished = deck[0];
    window.clearTimeout(preparing);
    if ((deck[0]?.offsetWidth ?? 0) !== readyWidth) measure(); // the window was resized in the meantime
    deck.forEach((_, from) => {
      if (!ready[from]) prepare(from);
    });
    const running = ready.flat();
    ready = [];
    running.forEach((animation) => animation.play());
    const last = running[0];

    // The new order is the resting state; the animation above plays on top of it
    deck = order.map((from) => deck[from]).filter((card): card is HTMLElement => Boolean(card));
    settle();

    moving = true;
    const after = (): void => {
      paint(finished, 0); // covered by now, so its ticks can be cleared unseen
      moving = false;
      prepareSlowly();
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
      advance();
      return;
    }
    done += 1;
    paint(deck[0], done);
    wait(done === total ? HOLD_MS : TICK_MS);
  }

  function sync(): void {
    const shouldRun = onScreen && !document.hidden;
    if (shouldRun && timer === undefined && !moving) wait(done === 0 ? REST_MS : TICK_MS);
    if (!shouldRun) {
      window.clearTimeout(timer);
      timer = undefined;
    }
  }

  settle();
  deck.forEach((card) => paint(card, 0));
  prepareSlowly();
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
