import gsap from 'gsap';

/**
 * Initializes the hero entrance animation immediately on page load.
 * Animates inner media nodes (#hero-portfolio-canvas and #middle-image) so
 * entrance opacity/scale NEVER collides with ScrollTrigger's hero-exit choreography
 * on their parent wrappers (#hero-portfolio-title-wrapper and #middle-image-inner).
 */
export function initHeroEntrance() {
  gsap.set('.site-header', { opacity: 0, y: -16 });
  gsap.set('#hero-portfolio-canvas', { opacity: 0, scale: 0.96 });
  gsap.set('#middle-image', { opacity: 0, scale: 0.96 });

  revealHeroContent();
}

/**
 * Entrance animation for the hero content (PORTFOLIO title, middle image & floating header)
 */
export function revealHeroContent() {
  const tl = gsap.timeline();

  // 1. PORTFOLIO canvas reveals smoothly
  tl.to('#hero-portfolio-canvas', {
    opacity: 1,
    scale: 1.0,
    duration: 0.95,
    ease: 'power3.out',
    clearProps: 'transform,opacity'
  }, 0);

  // 2. Middle image settles smoothly without colliding with wrapper transforms or scroll scrub
  tl.to('#middle-image', {
    opacity: 1,
    scale: 1.0,
    duration: 1.0,
    ease: 'power3.out',
    clearProps: 'transform,opacity'
  }, 0.06);

  // 3. Floating header glides down into view
  tl.to('.site-header', {
    opacity: 1,
    y: 0,
    duration: 0.75,
    ease: 'power2.out',
    clearProps: 'transform,opacity'
  }, 0.1);
}
