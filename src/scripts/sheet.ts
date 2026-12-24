// The stack of application sheets in the hero.
// The top sheet ticks its four steps, then lifts off the stack, spins once (its back says "done")
// and lands as the next programme.
// The stack leans towards the mouse pointer. Everything stops while the stack is off screen.

interface Sheet {
  name: string;
  investment: string;
  figure: string;
}

const TICK_MS = 800; // between two ticks
const HOLD_MS = 550; // completed sheet stays before it spins
const SPIN_MS = 1250; // one full spin, with a short stop on the back

const root = document.querySelector<HTMLElement>('[data-sheet].live');
const card = root?.querySelector<HTMLElement>('[data-card]');
const stack = root?.querySelector<HTMLElement>('[data-stack]');

if (root && card && stack) {
  const top: HTMLElement = card; // typed copy; narrowing does not reach into the functions below
  const sheets = JSON.parse(root.dataset.sheets ?? '[]') as Sheet[];
  const rows = Array.from(root.querySelectorAll<HTMLElement>('li'));
  const status = root.querySelector<HTMLElement>('[data-status]');
  const ghosts = Array.from(root.querySelectorAll<HTMLElement>('.ghost'));
  const nextName = root.querySelector<HTMLElement>('[data-next]');
  const fields = {
    name: root.querySelector<HTMLElement>('[data-name]'),
    investment: root.querySelector<HTMLElement>('[data-investment]'),
    figure: root.querySelector<HTMLElement>('[data-figure]'),
  };

  type Phase = 'tick' | 'spin';
  let phase: Phase = 'tick';
  let sheet = 0;
  let done = 0; // how many steps are ticked
  let timer: number | undefined;
  let onScreen = false;

  const paint = (): void => {
    rows.forEach((row, i) => row.classList.toggle('on', i < done));
    if (status) {
      status.textContent = done === rows.length ? 'gotowe' : `krok ${Math.max(done, 1)} z ${rows.length}`;
      status.classList.toggle('done', done === rows.length);
    }
  };
  const wait = (ms: number): void => {
    timer = window.setTimeout(step, ms);
  };

  // The sheet lifts off the stack, spins once and lands again. Half way round its back faces the
  // visitor ("done"); that is when the front gets the next programme written on it, unseen.
  const spin = (): void => {
    const upcoming = sheets[(sheet + 1) % sheets.length];
    if (nextName && upcoming) nextName.textContent = upcoming.name;
    top.animate(
      [
        { transform: 'translateZ(0) rotateY(0deg) rotateX(0deg)', easing: 'cubic-bezier(0.55, 0, 0.3, 1)' },
        { transform: 'translateZ(140px) rotateY(-180deg) rotateX(7deg)', offset: 0.42, easing: 'linear' },
        { transform: 'translateZ(140px) rotateY(-180deg) rotateX(7deg)', offset: 0.6, easing: 'cubic-bezier(0.55, 0, 0.3, 1)' },
        { transform: 'translateZ(0) rotateY(-360deg) rotateX(0deg)' },
      ],
      { duration: SPIN_MS },
    );
    // The blank sheets underneath shuffle up a little while the top one is in the air
    for (const ghost of ghosts) {
      const rest = getComputedStyle(ghost).transform;
      ghost.animate([{ transform: rest }, { transform: `${rest} translate3d(0, -16px, 50px)`, offset: 0.5 }, { transform: rest }], {
        duration: SPIN_MS,
        easing: 'ease-in-out',
      });
    }
    // Not tied to the pause logic: once a spin has started, the sheet must always get its new text
    window.setTimeout(() => {
      sheet = (sheet + 1) % sheets.length;
      const data = sheets[sheet];
      if (data) {
        if (fields.name) fields.name.textContent = data.name;
        if (fields.investment) fields.investment.textContent = data.investment;
        if (fields.figure) fields.figure.textContent = data.figure;
      }
      done = 0;
      paint();
    }, SPIN_MS * 0.5);
  };

  function step(): void {
    if (phase === 'spin') {
      spin();
      phase = 'tick';
      wait(SPIN_MS + TICK_MS * 0.5);
      return;
    }
    done += 1;
    paint();
    if (done === rows.length) {
      phase = 'spin';
      wait(HOLD_MS);
    } else {
      wait(TICK_MS);
    }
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

  paint();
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
