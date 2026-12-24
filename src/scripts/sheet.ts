// The stack of application sheets in the hero.
// The top sheet ticks its four steps, turns over to show "done", then turns again as the next programme.
// The stack leans towards the mouse pointer. Everything stops while the stack is off screen.

interface Sheet {
  name: string;
  investment: string;
  figure: string;
}

const TICK_MS = 1050; // between two ticks
const HOLD_MS = 900; // completed sheet stays before it turns
const TURN_MS = 850; // one half turn (matches the CSS transition)
const REAR_MS = 1500; // how long the back stays in view

const root = document.querySelector<HTMLElement>('[data-sheet].live');
const card = root?.querySelector<HTMLElement>('[data-card]');
const stack = root?.querySelector<HTMLElement>('[data-stack]');

if (root && card && stack) {
  const top: HTMLElement = card; // typed copy; narrowing does not reach into the functions below
  const sheets = JSON.parse(root.dataset.sheets ?? '[]') as Sheet[];
  const rows = Array.from(root.querySelectorAll<HTMLElement>('li'));
  const status = root.querySelector<HTMLElement>('[data-status]');
  const rear = root.querySelector<HTMLElement>('.rear');
  const nextName = root.querySelector<HTMLElement>('[data-next]');
  const fields = {
    name: root.querySelector<HTMLElement>('[data-name]'),
    investment: root.querySelector<HTMLElement>('[data-investment]'),
    figure: root.querySelector<HTMLElement>('[data-figure]'),
  };

  type Phase = 'tick' | 'turn-to-rear' | 'turn-to-front' | 'settle';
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
  const turn = (value: number): void => top.style.setProperty('--turn', String(value));
  const wait = (ms: number): void => {
    timer = window.setTimeout(step, ms);
  };

  function step(): void {
    switch (phase) {
      case 'tick':
        done += 1;
        paint();
        if (done === rows.length) {
          phase = 'turn-to-rear';
          wait(HOLD_MS);
        } else {
          wait(TICK_MS);
        }
        break;

      case 'turn-to-rear': {
        // Show the back: "done", and the name of the programme that comes next
        const upcoming = sheets[(sheet + 1) % sheets.length];
        if (nextName && upcoming) nextName.textContent = upcoming.name;
        turn(1);
        window.setTimeout(() => rear?.classList.add('drawn'), TURN_MS * 0.55);
        phase = 'turn-to-front';
        wait(TURN_MS + REAR_MS);
        break;
      }

      case 'turn-to-front': {
        // The front is hidden now, so the next programme can be written on it unseen
        sheet = (sheet + 1) % sheets.length;
        const data = sheets[sheet];
        if (data) {
          if (fields.name) fields.name.textContent = data.name;
          if (fields.investment) fields.investment.textContent = data.investment;
          if (fields.figure) fields.figure.textContent = data.figure;
        }
        done = 0;
        paint();
        turn(2);
        phase = 'settle';
        wait(TURN_MS);
        break;
      }

      case 'settle':
        // A full turn equals no turn: go back to zero without animating, ready for the next round
        top.classList.add('snap');
        turn(0);
        rear?.classList.remove('drawn');
        void top.offsetWidth;
        top.classList.remove('snap');
        phase = 'tick';
        wait(TICK_MS * 0.6);
        break;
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
