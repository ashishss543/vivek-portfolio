import gsap from 'gsap';
import { getSmoothScrollVelocity } from './smoothScroll.js';

/**
 * Pure-GPU Smooth Liquid Wave & Buoyant Droplet Engine
 * Delivers velocity-reactive elastic surge + buoyant droplet inertia on Wave 1, Wave 2, Wave 3
 * using 100% GPU-composited transforms (ZERO SVG <path d> / <circle> attribute mutations,
 * ZERO SVG paint-server invalidations, ZERO Blink Layouts, and ZERO full-document repaints!).
 */
export function initSmoothWaves() {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  const isCoarseTouch =
    window.matchMedia?.('(pointer: coarse)')?.matches || window.innerWidth <= 768;
  // On mobile touch devices, keep the sculpted SVG wave dividers static for zero per-frame scroll overhead
  if (reducedMotion || isCoarseTouch) return;

  const waveConfigs = [
    {
      container: document.querySelector('.section-wave-divider.is-wave-1'),
      svg: document.querySelector('.section-wave-divider.is-wave-1 .section-wave-svg'),
      // Wave 1 dots live inside an SVG <mask> — keep mask static to avoid CPU mask re-rasterization
      droplets: [],
      scaleSign: 1
    },
    {
      container: document.querySelector('.section-wave-divider.is-wave-2'),
      svg: document.querySelector('.section-wave-divider.is-wave-2 .section-wave-svg'),
      droplets: [
        { el: document.getElementById('wave-2-dot-1'), lag: 1.25 },
        { el: document.getElementById('wave-2-dot-2'), lag: 0.92 },
        { el: document.getElementById('wave-2-dot-3'), lag: 0.78 }
      ].filter((d) => d.el),
      scaleSign: 1
    },
    {
      container: document.querySelector('.section-wave-divider.is-wave-3'),
      svg: document.querySelector('.section-wave-divider.is-wave-3 .section-wave-svg'),
      droplets: [],
      scaleSign: 1
    }
  ].filter((w) => w.container && w.svg);

  if (waveConfigs.length === 0) return;

  // Cache vertical document positions so the scroll tick performs ZERO getBoundingClientRect() reflows
  const measureWaves = () => {
    const scrollY = window.scrollY || 0;
    for (let i = 0; i < waveConfigs.length; i++) {
      const w = waveConfigs[i];
      const r = w.container.getBoundingClientRect();
      w.docTop = r.top + scrollY;
      w.height = r.height || 220;
    }
  };
  measureWaves();

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(measureWaves, 120);
  });
  window.addEventListener('load', measureWaves, { once: true });

  const spring = {
    bulge: 0,
    bulgeVel: 0,
    isResting: true
  };

  let lastTime = performance.now();
  let isTicking = false;

  const applyWaveTransforms = (bulge) => {
    const scrollY = window.scrollY || 0;
    const vh = window.innerHeight || 1080;
    const clampedBulge = Math.max(-28, Math.min(28, bulge));
    const scaleY = (1 + clampedBulge * 0.0042).toFixed(4);
    const shiftY = (-clampedBulge * 0.18).toFixed(2);
    const isRest = clampedBulge === 0;

    for (let i = 0; i < waveConfigs.length; i++) {
      const w = waveConfigs[i];
      const top = w.docTop - scrollY;
      const bottom = top + w.height;

      if (!isRest && (bottom < -160 || top > vh + 160)) {
        if (w.wasMoved) {
          w.svg.style.transform = '';
          for (let d = 0; d < w.droplets.length; d++) {
            w.droplets[d].el.style.transform = '';
          }
          w.wasMoved = false;
        }
        continue;
      }

      if (isRest) {
        if (w.wasMoved) {
          w.svg.style.transform = '';
          for (let d = 0; d < w.droplets.length; d++) {
            w.droplets[d].el.style.transform = '';
          }
          w.wasMoved = false;
        }
        continue;
      }

      w.svg.style.transform = `translate3d(0, ${shiftY}px, 0) scaleY(${scaleY})`;
      for (let d = 0; d < w.droplets.length; d++) {
        const drop = w.droplets[d];
        const dy = (-clampedBulge * 0.45 * drop.lag).toFixed(2);
        drop.el.style.transform = `translate3d(0, ${dy}px, 0)`;
      }
      w.wasMoved = true;
    }
  };

  const onTick = () => {
    const now = performance.now();
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    const rawVel = getSmoothScrollVelocity();
    const clampedVel = Math.max(-36, Math.min(36, rawVel));
    const targetBulge = clampedVel * 0.72;

    // Crisp, fast-settling elastic spring (settles cleanly in ~400ms, never lingers!)
    const stiffness = 68;
    const damping = 12.5;
    spring.bulgeVel += ((targetBulge - spring.bulge) * stiffness - spring.bulgeVel * damping) * dt;
    spring.bulge += spring.bulgeVel * dt;

    const inMotion =
      Math.abs(clampedVel) > 0.25 ||
      Math.abs(spring.bulge) > 0.25 ||
      Math.abs(spring.bulgeVel) > 0.4;

    if (!inMotion) {
      if (!spring.isResting) {
        spring.bulge = 0;
        spring.bulgeVel = 0;
        spring.isResting = true;
        applyWaveTransforms(0);
      }
      gsap.ticker.remove(onTick);
      isTicking = false;
      return;
    }

    spring.isResting = false;
    applyWaveTransforms(spring.bulge);
  };

  const wakeWaves = () => {
    if (!isTicking) {
      isTicking = true;
      lastTime = performance.now();
      gsap.ticker.add(onTick);
    }
  };

  window.addEventListener('scroll', wakeWaves, { passive: true });
}
