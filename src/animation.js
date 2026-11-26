import gsap from 'gsap';

/**
 * Initializes the hero entrance animation immediately on page load.
 * Animates inner media nodes (#hero-portfolio-canvas, #hero-avatar-canvas-host, optional #middle-image)
 * so entrance opacity/scale NEVER collides with ScrollTrigger's hero-exit choreography on parent wrappers.
 */
export function initHeroEntrance() {
  const avatarHost = document.getElementById('hero-avatar-canvas-host');
  const middleImg = document.getElementById('middle-image');

  gsap.set('.site-header', { opacity: 0, y: -16 });
  gsap.set('#hero-portfolio-canvas', { opacity: 0, scale: 0.96 });
  gsap.set('.hero-avatar-backlight, .hero-avatar-halo-arc', { opacity: 0, scale: 0.92 });
  if (avatarHost) {
    gsap.set(avatarHost, { opacity: 0, scale: 0.9, y: 18 });
  }
  if (middleImg) {
    gsap.set(middleImg, { opacity: 0, scale: 0.96 });
  }

  revealHeroContent();
}

/**
 * Entrance animation for the hero content (PORTFOLIO title, 3D avatar & floating header)
 */
export function revealHeroContent() {
  const avatarHost = document.getElementById('hero-avatar-canvas-host');
  const middleImg = document.getElementById('middle-image');
  const tl = gsap.timeline();

  // 1. PORTFOLIO canvas reveals smoothly
  tl.to('#hero-portfolio-canvas', {
    opacity: 1,
    scale: 1.0,
    duration: 0.95,
    ease: 'power3.out',
    clearProps: 'transform,opacity'
  }, 0);

  // 2. Backlight halo & Center 3D avatar settle smoothly in front of PORTFOLIO
  tl.to('.hero-avatar-backlight, .hero-avatar-halo-arc', {
    opacity: 1,
    scale: 1.0,
    duration: 1.15,
    ease: 'power3.out',
    clearProps: 'transform,opacity'
  }, 0.06);

  if (avatarHost) {
    tl.to(avatarHost, {
      opacity: 1,
      scale: 1.0,
      y: 0,
      duration: 1.05,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    }, 0.08);
  }

  // 3. Optional middle image settles smoothly if present
  if (middleImg) {
    tl.to(middleImg, {
      opacity: 1,
      scale: 1.0,
      duration: 1.0,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    }, 0.06);
  }

  // 4. Floating header glides down into view
  tl.to('.site-header', {
    opacity: 1,
    y: 0,
    duration: 0.75,
    ease: 'power2.out',
    clearProps: 'transform,opacity'
  }, 0.1);
}
