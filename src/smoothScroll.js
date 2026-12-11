import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance = null;
let lenisInitStarted = false;
let desiredPaused = false;
let tickerCallback = null;
let fallbackLastScrollY = 0;
let fallbackVelocity = 0;

/**
 * Exact cubic-bezier(0.625, 0.05, 0, 1) easing curve analyzed from daddyyankee.com
 * for weightless programmatic scroll glides.
 */
function createCubicBezier(x1, y1, x2, y2) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;

  const sampleX = (t) => ((ax * t + bx) * t + cx) * t;
  const sampleY = (t) => ((ay * t + by) * t + cy) * t;

  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0;
    let hi = 1;
    let mid = x;
    for (let i = 0; i < 16; i++) {
      if (sampleX(mid) < x) lo = mid;
      else hi = mid;
      mid = (lo + hi) * 0.5;
    }
    return sampleY(mid);
  };
}

export const WEIGHTLESS_EASE = createCubicBezier(0.625, 0.05, 0, 1);

/**
 * Initializes weightless Lenis inertial smooth scrolling driven directly
 * on GSAP's ticker so ScrollTrigger, Horizontal Parallax, and Liquid Waves
 * stay 100% frame-locked with zero dual-RAF drift.
 */
export function initSmoothScroll({ startPaused = false } = {}) {
  if (lenisInstance || lenisInitStarted) return lenisInstance;

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  const isCoarseTouch = window.matchMedia?.('(pointer: coarse)')?.matches;
  // Let mobile/tablet touch devices use 100% native OS inertial scrolling without even loading Lenis
  if (reducedMotion || isCoarseTouch) return null;

  lenisInitStarted = true;
  desiredPaused = Boolean(startPaused);

  import('lenis')
    .then(({ default: Lenis }) => {
      if (lenisInstance) return;
      lenisInstance = new Lenis({
        lerp: 0.095,
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.8,
        infinite: false,
        autoRaf: false
      });

      lenisInstance.on('scroll', ScrollTrigger.update);

      tickerCallback = (time) => {
        lenisInstance?.raf(time * 1000);
      };
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);

      if (desiredPaused) {
        lenisInstance.stop();
      }
    })
    .catch(() => {
      lenisInitStarted = false;
    });

  return null;
}

export function pauseSmoothScroll() {
  desiredPaused = true;
  lenisInstance?.stop();
}

export function resumeSmoothScroll() {
  desiredPaused = false;
  lenisInstance?.start();
  ScrollTrigger.refresh();
}

export function smoothScrollTo(target, options = {}) {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      duration: options.immediate ? 0 : (options.duration ?? 1.35),
      immediate: Boolean(options.immediate),
      easing: WEIGHTLESS_EASE,
      offset: options.offset ?? 0
    });
    return;
  }

  const top =
    typeof target === 'number'
      ? target
      : target instanceof HTMLElement
        ? target.getBoundingClientRect().top + window.scrollY + (options.offset ?? 0)
        : 0;

  window.scrollTo({
    top,
    behavior: options.immediate ? 'auto' : 'smooth'
  });
}

export function nudgeSmoothScroll(deltaY) {
  if (!Number.isFinite(deltaY) || deltaY === 0) return;

  if (lenisInstance) {
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const next = Math.max(0, Math.min(maxScroll, lenisInstance.targetScroll + deltaY));
    lenisInstance.scrollTo(next, { immediate: true });
    return;
  }

  window.scrollBy(0, deltaY);
}

/**
 * Returns live inertial scroll velocity & scroll position for velocity-reactive
 * liquid wave transitions and buoyant droplet physics.
 */
export function getSmoothScrollVelocity() {
  if (lenisInstance) {
    return lenisInstance.velocity || 0;
  }
  const cur = window.scrollY || 0;
  const delta = cur - fallbackLastScrollY;
  fallbackLastScrollY = cur;
  fallbackVelocity = fallbackVelocity * 0.78 + delta * 0.22;
  return fallbackVelocity;
}
