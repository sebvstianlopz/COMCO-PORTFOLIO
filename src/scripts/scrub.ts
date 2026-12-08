/**
 * Scroll-linked effects ("scrubs"), driven by a small script instead of CSS scroll timelines.
 *
 * Each entry below names the elements it applies to, the stretch of scrolling that drives it, and (optionally)
 * the element whose position is measured. The script writes the progress through that stretch as `--p` (0 to 1)
 * on the element, plus `--pm` (0 at both ends, 1 in the middle). The CSS turns those numbers into movement,
 * inside `prefers-reduced-motion: no-preference`, with `var(--p, <rest>)` defaults so nothing depends on the
 * script having run.
 *
 * Why not `animation-timeline`: those animations never finish, so the page never comes to rest (which breaks
 * motion capture and keeps animation bookkeeping busy for ever), and Safari and Firefox do not run them. Here no
 * Animation objects exist, and every browser gets the effect.
 *
 * Ranges follow the CSS named ranges, measured against the viewport:
 *   cover x%  the subject's top is at vh - x% of (vh + height)   (0% = just below the screen, 100% = just above)
 *   entry x%  the subject's top is at vh - x% of min(height, vh)  (100% = fully on screen, or filling it)
 *   top       from the top of the page until the subject reaches the top of the screen
 */
type Edge = { name: 'cover' | 'entry'; at: number };
type Spec = {
  sel: string;
  range: [Edge, Edge] | 'top';
  /** The element whose position drives the effect, when it is not the element itself. */
  source?: (el: HTMLElement) => Element | null;
  /** Mark the element `is-open` once its progress reaches 1 (slides drop their clip then). */
  open?: boolean;
};

const e = (name: Edge['name'], at: number): Edge => ({ name, at: at / 100 });
const SPECS: Spec[] = [
  { sel: '[data-slide]', range: [e('entry', 0), e('entry', 45)], open: true },
  { sel: '.feat', range: [e('entry', 0), e('entry', 70)] },
  { sel: '.collage .print-wrap, .cta__ghost, .gallery__grid > li', range: [e('cover', 0), e('cover', 100)] },
  { sel: '.next__thumb', range: [e('entry', 10), e('entry', 100)] },
  { sel: '.pillar__work .print-wrap', range: [e('cover', 20), e('cover', 80)], source: (el) => el.closest('.pillar') },
  { sel: '.owner__big, .owner__small', range: [e('entry', 10), e('cover', 50)], source: (el) => el.closest('.owner__prints') },
  { sel: '.micros__big, .micros__small', range: [e('cover', 0), e('cover', 100)], source: (el) => el.closest('.micros__grid') },
  { sel: '.brands__list li', range: [e('cover', 0), e('cover', 35)] },
  // Home hand-off: the pinned hero recedes as Selected work comes in.
  { sel: '.handoff .hero > .poster, .handoff .hero > .hero__copy', range: [e('entry', 0), e('entry', 100)], source: (el) => el.closest('.handoff')?.querySelector('.work') ?? null },
  // Work hand-off: the pinned title recedes over exactly the scroll it takes the reel to cover it.
  { sel: '.handoff > .page-head', range: 'top', source: (el) => el.closest('.handoff')?.querySelector('.reel') ?? null },
];

type Item = { el: HTMLElement; spec: Spec; src: Element; p: number };
let items: Item[] = [];
let active = new Set<Item>();
let io: IntersectionObserver | undefined;
let raf = 0;
let vh = 0;

/** The subject's top (relative to the viewport) at which a named edge is reached. */
const edgeTop = (edge: Edge, h: number) =>
  edge.name === 'cover' ? vh - edge.at * (vh + h) : vh - edge.at * Math.min(h, vh);

function progress(item: Item, rect: DOMRect): number {
  const { range } = item.spec;
  if (range === 'top') {
    const start = rect.top + window.scrollY; // where the subject sits with the page at the top
    return start > 0 ? Math.min(1, Math.max(0, window.scrollY / start)) : 1;
  }
  const from = edgeTop(range[0], rect.height);
  const to = edgeTop(range[1], rect.height);
  return from === to ? (rect.top <= to ? 1 : 0) : Math.min(1, Math.max(0, (from - rect.top) / (from - to)));
}

function update(list: Iterable<Item>) {
  vh = window.innerHeight;
  // Read every position first, then write, so the browser lays out once.
  const next: [Item, number][] = [];
  for (const item of list) next.push([item, progress(item, item.src.getBoundingClientRect())]);
  for (const [item, p] of next) {
    if (Math.abs(p - item.p) < 0.0005) continue;
    item.p = p;
    item.el.style.setProperty('--p', p.toFixed(4));
    item.el.style.setProperty('--pm', (1 - Math.abs(2 * p - 1)).toFixed(4));
    if (item.spec.open) item.el.classList.toggle('is-open', p >= 1);
  }
}

const frame = () => { raf = 0; update(active); };
const schedule = () => { if (!raf && active.size) raf = requestAnimationFrame(frame); };
const resize = () => { cancelAnimationFrame(raf); raf = 0; update(items); };

export function stopScrubs() {
  io?.disconnect();
  io = undefined;
  cancelAnimationFrame(raf);
  raf = 0;
  window.removeEventListener('scroll', schedule);
  window.removeEventListener('resize', resize);
  for (const { el } of items) { el.style.removeProperty('--p'); el.style.removeProperty('--pm'); el.classList.remove('is-open'); }
  items = [];
  active = new Set();
}

export function startScrubs() {
  stopScrubs();
  for (const spec of SPECS) {
    document.querySelectorAll<HTMLElement>(spec.sel).forEach((el) => {
      const src = spec.source ? spec.source(el) : el;
      if (src) items.push({ el, spec, src, p: -1 });
    });
  }
  if (!items.length) return;
  // Every element gets its starting value at once; after that only the ones near the screen are updated.
  update(items);
  const bySource = new Map<Element, Item[]>();
  for (const item of items) bySource.set(item.src, [...(bySource.get(item.src) ?? []), item]);
  io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const group = bySource.get(entry.target) ?? [];
      for (const item of group) entry.isIntersecting ? active.add(item) : active.delete(item);
      update(group); // one last exact value as it leaves, the first as it arrives
    }
  }, { rootMargin: '25% 0px' });
  for (const src of bySource.keys()) io.observe(src);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', resize);
}
