import Lenis from 'lenis';
import { startScrubs, stopScrubs } from './scrub';

let lenis: Lenis | null = null;
let io: IntersectionObserver | null = null;
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function startLenis() {
  if (reduce() || lenis) return;
  lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
  // Scroll speed, for things that respond to it (the Home marquee).
  lenis.on('scroll', (l: Lenis) => window.dispatchEvent(new CustomEvent('comco:velocity', { detail: l.velocity })));
  const raf = (time: number) => { lenis?.raf(time); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  window.addEventListener('comco:lock', (e) => {
    if ((e as CustomEvent<boolean>).detail) lenis?.stop(); else lenis?.start();
  });
}

function reveals() {
  io?.disconnect();
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)');
  if (reduce() || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return; }
  io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io?.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  els.forEach((el) => io!.observe(el));
}

let progressBound = false;
function updateProgress() {
  const rule = document.querySelector<HTMLElement>('[data-progress]');
  if (!rule) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  rule.style.transform = `scaleY(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
}
function progress() {
  updateProgress();
  if (progressBound) return;
  progressBound = true;
  window.addEventListener('scroll', updateProgress, { passive: true });
}

document.addEventListener('astro:page-load', () => {
  startLenis();
  // A link to a section (#id) lands on that section; any other page starts at the top.
  const id = location.hash.slice(1);
  const target = id ? document.getElementById(decodeURIComponent(id)) : null;
  if (target) {
    target.scrollIntoView({ block: 'start' }); // honours the section's scroll-margin
    lenis?.scrollTo(window.scrollY, { immediate: true, force: true });
  } else {
    lenis?.scrollTo(0, { immediate: true });
  }
  reveals();
  progress();
  if (reduce()) stopScrubs(); else startScrubs();
});
