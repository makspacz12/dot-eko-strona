// Hero behaviour: the headline "types" what the subsidy is for, the matching
// application sheet comes forward, and the visitor can pick a sheet at any time.

const TYPE_MS = 55;
const ERASE_MS = 26;
const HOLD_MS = 2800;

function initHero(hero: HTMLElement): void {
  const sheets = Array.from(hero.querySelectorAll<HTMLButtonElement>('.sheet'));
  const typedEl = hero.querySelector<HTMLElement>('[data-typed]');
  const ask = hero.querySelector<HTMLAnchorElement>('[data-ask]');
  const askName = hero.querySelector<HTMLElement>('[data-ask-name]');
  const tilt = hero.querySelector<HTMLElement>('[data-tilt]');
  const zone = hero.querySelector<HTMLElement>('[data-fan-zone]');
  if (!typedEl || sheets.length === 0) return;
  const typed: HTMLElement = typedEl;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const askBase = hero.dataset.askBase ?? '';
  let active = 0;
  let auto = !reduceMotion;
  let onScreen = true;
  let timer = 0;

  const phraseOf = (index: number) => sheets[index]?.dataset.phrase ?? '';

  function mark(index: number): void {
    active = index;
    sheets.forEach((sheet, i) => {
      const selected = i === index;
      sheet.setAttribute('aria-checked', String(selected));
      sheet.tabIndex = selected ? 0 : -1;
      sheet.style.setProperty('--shift', String(Math.sign(i - index)));
    });
    const name = sheets[index]?.dataset.name ?? '';
    if (askName) askName.textContent = name;
    if (ask) ask.href = askBase + encodeURIComponent(`Dzień dobry, chcę zapytać o dotację: ${name}`);
  }

  // Erase the current phrase, then type the next one, one character at a time
  function retype(target: string, done: () => void): void {
    const step = (): void => {
      const current = typed.textContent ?? '';
      if (!target.startsWith(current)) {
        typed.textContent = current.slice(0, -1);
        timer = window.setTimeout(step, ERASE_MS);
      } else if (current.length < target.length) {
        typed.textContent = target.slice(0, current.length + 1);
        timer = window.setTimeout(step, TYPE_MS);
      } else {
        done();
      }
    };
    step();
  }

  function schedule(): void {
    window.clearTimeout(timer);
    if (!auto || !onScreen || document.hidden) return;
    timer = window.setTimeout(() => {
      const next = (active + 1) % sheets.length;
      mark(next);
      retype(phraseOf(next), schedule);
    }, HOLD_MS);
  }

  // A choice made by the visitor stops the automatic cycle for good
  function choose(index: number): void {
    auto = false;
    window.clearTimeout(timer);
    mark(index);
    if (reduceMotion) typed.textContent = phraseOf(index);
    else retype(phraseOf(index), () => undefined);
  }

  sheets.forEach((sheet, index) => {
    sheet.addEventListener('click', () => choose(index));
    sheet.addEventListener('keydown', (event) => {
      const move = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 0;
      if (move === 0) return;
      event.preventDefault();
      const next = (index + move + sheets.length) % sheets.length;
      choose(next);
      sheets[next]?.focus();
    });
  });

  // Run the cycle only while the hero is on screen and the tab is visible
  new IntersectionObserver(
    ([entry]) => {
      onScreen = entry?.isIntersecting ?? false;
      schedule();
    },
    { threshold: 0.25 },
  ).observe(hero);
  document.addEventListener('visibilitychange', schedule);

  // Slight 3D tilt that follows the pointer, on devices that have one
  if (tilt && zone && !reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let frame = 0;
    zone.addEventListener('pointermove', (event) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = zone.getBoundingClientRect();
        const x = ((event.clientX - box.left) / box.width) * 2 - 1;
        const y = ((event.clientY - box.top) / box.height) * 2 - 1;
        tilt.style.setProperty('--px', x.toFixed(3));
        tilt.style.setProperty('--py', y.toFixed(3));
      });
    });
    zone.addEventListener('pointerleave', () => {
      tilt.style.setProperty('--px', '0');
      tilt.style.setProperty('--py', '0');
    });
  }

  // Size the blank in the headline to the longest phrase, so the line never jumps while typing
  const blank = typed.parentElement;
  if (blank) {
    const probe = blank.cloneNode(true) as HTMLElement;
    probe.style.cssText = 'position:absolute;visibility:hidden;min-width:0;width:auto;display:inline-block';
    const probeText = probe.querySelector<HTMLElement>('[data-typed]');
    blank.after(probe);
    const fit = (): void => {
      if (!probeText) return;
      const fontSize = parseFloat(getComputedStyle(blank).fontSize) || 16;
      let widest = 0;
      sheets.forEach((_, i) => {
        probeText.textContent = phraseOf(i);
        widest = Math.max(widest, probe.getBoundingClientRect().width);
      });
      blank.style.setProperty('--blank-w', `${(widest / fontSize + 0.05).toFixed(3)}em`);
      probe.remove();
    };
    if (document.fonts?.ready) void document.fonts.ready.then(fit);
    else fit();
  }

  schedule();
}

const hero = document.querySelector<HTMLElement>('[data-hero]');
if (hero) initHero(hero);
