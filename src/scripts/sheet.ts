// The deck of application sheets in the hero.
// The top sheet ticks its four steps, then the deck is shuffled and the next programme lies on top.
// The deck leans towards the mouse pointer. Everything stops while it is off screen.

const TICK_MS = 520; // between two ticks
const HOLD_MS = 420; // completed sheet stays before the shuffle
const BEAT_MS = 165; // one beat of the shuffle; a sheet flies out for one beat and slips under for one
const MOVES = 3; // sheets taken off the top per shuffle (with four sheets, every programme gets its turn)

const root = document.querySelector<HTMLElement>('[data-sheet].live');
const stack = root?.querySelector<HTMLElement>('[data-stack]');

if (root && stack) {
  // Current order of the deck, top sheet first
  let deck = Array.from(root.querySelectorAll<HTMLElement>('[data-card]'));
  let done = 0; // steps ticked on the top sheet
  let timer: number | undefined;
  let onScreen = false;

  const paint = (card: HTMLElement | undefined, ticked: number): void => {
    if (!card) return;
    const rows = card.querySelectorAll('li');
    rows.forEach((row, i) => row.classList.toggle('on', i < ticked));
    const status = card.querySelector<HTMLElement>('[data-status]');
    if (status) {
      status.textContent = ticked === rows.length ? 'gotowe' : `krok ${Math.max(ticked, 1)} z ${rows.length}`;
      status.classList.toggle('done', ticked === rows.length);
    }
  };

  // Sheets leave the top one after another, alternately to the right and to the left, and slip back
  // in at the bottom while the rest moves up. All key moments fall on whole beats.
  const shuffle = (): void => {
    const size = deck.length;
    const beats = MOVES + 1;
    const css = getComputedStyle(stack);
    const slots = deck.map((_, i) => css.getPropertyValue(`--s${i}`).trim());

    deck.forEach((card, start) => {
      const frames: Keyframe[] = [];
      for (let beat = 0; beat <= beats; beat += 1) {
        const taken = Math.min(beat, MOVES); // sheets already taken off the top
        let transform: string | undefined;
        if (start < MOVES && beat === start + 1) {
          // Shorter to the left, where the headline is
          transform = start % 2 === 0 ? 'translate3d(74%, -22px, 30px) rotateZ(11deg)' : 'translate3d(-42%, -22px, 30px) rotateZ(-10deg)';
        } else {
          const slot = beat <= start ? start - taken : start - taken + size;
          transform = slots[slot];
        }
        frames.push({ transform, offset: beat / beats, easing: 'cubic-bezier(0.4, 0, 0.3, 1)' });
      }
      card.animate(frames, { duration: beats * BEAT_MS });

      card.style.zIndex = String(size - start);
      if (start < MOVES) {
        // Fully out to the side: from here on the sheet travels underneath the others
        window.setTimeout(() => {
          card.style.zIndex = String(-start);
          paint(card, 0);
        }, (start + 1) * BEAT_MS);
      }
    });

    // The new order is the resting state; the animation above plays on top of it
    deck = [...deck.slice(MOVES), ...deck.slice(0, MOVES)];
    deck.forEach((card, slot) => {
      card.dataset.slot = String(slot);
      if (slot === 0) card.removeAttribute('aria-hidden');
      else card.setAttribute('aria-hidden', 'true');
    });
    window.setTimeout(() => deck.forEach((card) => (card.style.zIndex = '')), beats * BEAT_MS);
  };

  const wait = (ms: number): void => {
    timer = window.setTimeout(step, ms);
  };
  function step(): void {
    const total = deck[0]?.querySelectorAll('li').length ?? 0;
    if (done === total) {
      shuffle();
      done = 0;
      wait((MOVES + 1) * BEAT_MS + 260);
      return;
    }
    done += 1;
    paint(deck[0], done);
    wait(done === total ? HOLD_MS : TICK_MS);
  }

  const sync = (): void => {
    const shouldRun = onScreen && !document.hidden;
    root.classList.toggle('paused', !shouldRun);
    if (shouldRun && timer === undefined) wait(500);
    if (!shouldRun) {
      window.clearTimeout(timer);
      timer = undefined;
    }
  };

  deck.forEach((card) => paint(card, 0));
  new IntersectionObserver((entries) => {
    onScreen = entries.some((entry) => entry.isIntersecting);
    sync();
  }).observe(root);
  document.addEventListener('visibilitychange', sync);

  // ---- Lean towards the mouse pointer (mouse only; touch screens get the slow sway from CSS) ----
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
