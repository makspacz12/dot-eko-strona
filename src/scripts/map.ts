// The map in the hero: lights the voivodeships up one after another and names the regional fund.
// The visitor can take over at any time with the list under the map or by pointing at a region.

const STEP_MS = 2200;
const START_MS = 1500; // after the map has assembled itself

const root = document.querySelector<HTMLElement>('[data-map]');
const select = root?.querySelector<HTMLSelectElement>('select[data-region]');
const line = root?.querySelector<HTMLElement>('[data-line]');

if (root && select && line) {
  const paths = Array.from(root.querySelectorAll<SVGPathElement>('path[data-id]'));
  const lights = Array.from(root.querySelectorAll<SVGSVGElement>('svg.light'));
  const fallback = line.textContent ?? '';
  let currentId = '';
  let front = 0; // which of the two highlight layers is showing

  const show = (id: string): void => {
    if (id === currentId) return;
    currentId = id;
    const region = paths.find((path) => path.dataset.id === id);
    // Draw the new region on the hidden layer, then cross-fade the two layers
    const next = lights[1 - front];
    const previous = lights[front];
    if (region && next) {
      next.querySelector('path')?.setAttribute('d', region.getAttribute('d') ?? '');
      next.classList.add('show');
      front = 1 - front;
    }
    previous?.classList.remove('show');
    select.value = region ? id : '';
    line.textContent = region ? `Czyste Powietrze prowadzi tu fundusz wojewódzki ${region.dataset.fund}.` : fallback;
  };

  // ---- Automatic tour, only while the map is on screen and the tab is in front ----
  let auto = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let onScreen = false;
  let index = -1;
  let timer: number | undefined;

  const stop = (): void => {
    window.clearTimeout(timer);
    timer = undefined;
  };
  const step = (): void => {
    index = (index + 1) % paths.length;
    const id = paths[index]?.dataset.id;
    if (id) show(id);
    timer = window.setTimeout(step, STEP_MS);
  };
  const sync = (): void => {
    const shouldRun = auto && onScreen && !document.hidden;
    if (shouldRun && timer === undefined) timer = window.setTimeout(step, index < 0 ? START_MS : STEP_MS);
    if (!shouldRun) stop();
  };
  const takeOver = (id: string): void => {
    auto = false;
    stop();
    show(id);
  };

  new IntersectionObserver((entries) => {
    onScreen = entries.some((entry) => entry.isIntersecting);
    sync();
  }).observe(root);
  document.addEventListener('visibilitychange', sync);

  // ---- The visitor chooses a region ----
  select.addEventListener('change', () => takeOver(select.value));
  for (const path of paths) {
    const id = path.dataset.id ?? '';
    path.addEventListener('click', () => takeOver(id));
    path.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') takeOver(id);
    });
  }
}
