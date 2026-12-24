// The application sheet in the hero: ticks the four steps one by one, then starts again with the next programme.
// Runs only while the sheet is on screen and the tab is in front.

interface Sheet {
  name: string;
  investment: string;
  figure: string;
}

const TICK_MS = 1100; // between two ticks
const HOLD_MS = 2600; // completed sheet stays on screen
const SWAP_MS = 280; // programme text fades out before it changes

const root = document.querySelector<HTMLElement>('[data-sheet].live');

if (root) {
  const sheets = JSON.parse(root.dataset.sheets ?? '[]') as Sheet[];
  const rows = Array.from(root.querySelectorAll<HTMLElement>('li'));
  const status = root.querySelector<HTMLElement>('[data-status]');
  const what = root.querySelector<HTMLElement>('[data-what]');
  const fields = {
    name: root.querySelector<HTMLElement>('[data-name]'),
    investment: root.querySelector<HTMLElement>('[data-investment]'),
    figure: root.querySelector<HTMLElement>('[data-figure]'),
  };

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

  const next = (): void => {
    if (done < rows.length) {
      done += 1;
      paint();
      timer = window.setTimeout(next, done === rows.length ? HOLD_MS : TICK_MS);
      return;
    }
    // Completed: fade the programme out, clear the ticks, show the next programme
    what?.classList.add('swap');
    timer = window.setTimeout(() => {
      sheet = (sheet + 1) % sheets.length;
      const data = sheets[sheet];
      if (data) {
        if (fields.name) fields.name.textContent = data.name;
        if (fields.investment) fields.investment.textContent = data.investment;
        if (fields.figure) fields.figure.textContent = data.figure;
      }
      done = 0;
      paint();
      what?.classList.remove('swap');
      timer = window.setTimeout(next, TICK_MS);
    }, SWAP_MS);
  };

  const sync = (): void => {
    const shouldRun = onScreen && !document.hidden;
    if (shouldRun && timer === undefined) timer = window.setTimeout(next, 500);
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
}
