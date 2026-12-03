import gsap from 'gsap';
import { smoothScrollTo } from './smoothScroll.js';

/**
 * Smooth Preloader — Inspired by Framer Marketplace's "Smooth Preloader" (Luckyuix)
 * Features:
 * - Centered VS Films client logo with scale-and-fade entrance (0.8 -> 1.0, delay 0.2s, 0.6s)
 * - Bottom-right tabular Geist Mono percentage counter (0% -> 100%)
 * - Synchronized with real 3D Hero avatar WebGL readiness (with safe max timeout)
 * - Signature 200ms beat at 100% followed by slideUp curtain lift using cubic-bezier(0.6, 0.01, 0.05, 0.95)
 */
export function initSmoothPreloader({
  readyPromise = Promise.resolve(),
  minDurationMs = 2000,
  maxWaitMs = 3800,
  onRevealStart,
  onComplete
} = {}) {
  const overlay = document.getElementById('smooth-preloader');
  const logoWrap = document.getElementById('smooth-preloader-logo-wrap');
  const counterEl = document.getElementById('smooth-preloader-counter');
  const digitsEl = document.getElementById('smooth-preloader-digits');

  if (!overlay || !digitsEl) {
    document.body.classList.remove('preloader-active');
    onRevealStart?.();
    onComplete?.();
    return;
  }

  // When returning from a category page directly to /#work, /#about, or /#featured-works,
  // bypass the preloader immediately so anchor navigation lands smoothly without delay.
  if (
    window.location.hash === '#work' ||
    window.location.hash === '#about' ||
    window.location.hash === '#contact' ||
    window.location.hash === '#featured-works'
  ) {
    document.body.classList.remove('preloader-active');
    overlay.classList.add('is-done');
    overlay.setAttribute('aria-hidden', 'true');
    onRevealStart?.();
    onComplete?.();
    const anchorTarget = document.querySelector(window.location.hash);
    if (anchorTarget) {
      const jumpToAnchor = () => {
        const top = Math.max(0, anchorTarget.getBoundingClientRect().top + window.scrollY);
        window.scrollTo(0, top);
        smoothScrollTo(top, { immediate: true });
      };
      jumpToAnchor();
      requestAnimationFrame(() => {
        jumpToAnchor();
        onComplete?.();
      });
    }
    return;
  }

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  const effectiveMinMs = reducedMotion ? 500 : minDurationMs;
  const effectiveMaxMs = reducedMotion ? 1200 : maxWaitMs;

  document.body.classList.add('preloader-active');

  // 1. Exact Smooth Preloader entrances for logo & bottom-right counter
  if (logoWrap) {
    gsap.fromTo(
      logoWrap,
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        delay: reducedMotion ? 0 : 0.2,
        duration: reducedMotion ? 0.25 : 0.65,
        ease: 'power3.out'
      }
    );
  }

  if (counterEl) {
    gsap.fromTo(
      counterEl,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        delay: reducedMotion ? 0 : 0.35,
        duration: reducedMotion ? 0.2 : 0.45,
        ease: 'power3.out'
      }
    );
  }

  let assetsReady = false;
  let exitTriggered = false;
  let displayVal = 0;
  let lastRenderedInt = -1;
  const startTime = performance.now();

  const fontsReady = document.fonts?.ready
    ? document.fonts.ready.catch(() => {})
    : Promise.resolve();

  Promise.all([
    Promise.resolve(readyPromise).catch(() => {}),
    fontsReady
  ]).then(() => {
    assetsReady = true;
  });

  // Safety guard so preloader NEVER hangs even if WebGL or remote assets stall
  const fallbackTimer = setTimeout(() => {
    assetsReady = true;
  }, effectiveMaxMs);

  function triggerSlideUpExit() {
    if (exitTriggered) return;
    exitTriggered = true;
    clearTimeout(fallbackTimer);

    digitsEl.textContent = '100';

    // Exact 200ms beat at 100% before lifting the curtain (matching Framer Smooth Preloader)
    setTimeout(() => {
      // Gently lift inner logo & counter as the curtain slides up
      if (logoWrap && !reducedMotion) {
        gsap.to(logoWrap, {
          y: -34,
          opacity: 0,
          scale: 0.96,
          duration: 0.55,
          ease: 'power2.in'
        });
      }
      if (counterEl && !reducedMotion) {
        gsap.to(counterEl, {
          y: -18,
          opacity: 0,
          duration: 0.42,
          ease: 'power2.in'
        });
      }

      // Engage CSS slideUp curtain exit: cubic-bezier(0.6, 0.01, 0.05, 0.95)
      overlay.classList.add('is-exiting');

      // Kick off Hero entrance right as curtain sweeps past center
      setTimeout(() => {
        onRevealStart?.();
      }, reducedMotion ? 40 : 240);

      // Clean teardown once curtain clears viewport
      setTimeout(() => {
        document.body.classList.remove('preloader-active');
        overlay.classList.add('is-done');
        overlay.setAttribute('aria-hidden', 'true');
        onComplete?.();
      }, reducedMotion ? 160 : 880);
    }, reducedMotion ? 60 : 200);
  }

  function tick(now) {
    if (exitTriggered) return;

    const elapsed = now - startTime;
    const minFraction = Math.min(1, elapsed / effectiveMinMs);

    // Smoothly approach 94% over minDurationMs; once both minDuration and assetsReady pass,
    // finish cleanly through 95% -> 100%
    let targetVal;
    if (assetsReady && minFraction >= 1) {
      targetVal = 100;
    } else {
      // Silky power2-out feel from 10% -> 94%
      const eased = 1 - Math.pow(1 - minFraction, 1.65);
      targetVal = 10 + eased * 84;
    }

    const lerpRate = assetsReady && minFraction >= 1 ? 0.24 : 0.14;
    displayVal += (targetVal - displayVal) * lerpRate;

    if (assetsReady && minFraction >= 1 && displayVal >= 99.4) {
      displayVal = 100;
    }

    const rounded = Math.min(100, Math.round(displayVal));
    if (rounded !== lastRenderedInt) {
      lastRenderedInt = rounded;
      digitsEl.textContent = String(rounded);
    }

    if (rounded >= 100) {
      triggerSlideUpExit();
      return;
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}
