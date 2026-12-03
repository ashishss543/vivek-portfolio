import gsap from 'gsap';

/**
 * Sets clean pre-reveal states on inner hero nodes so entrance opacity/scale
 * never collides with ScrollTrigger's hero-exit choreography on parent wrappers.
 */
export function prepareHeroEntrance() {
  const avatarHost = document.getElementById('hero-avatar-canvas-host');

  gsap.set('.site-header', { opacity: 0, y: -16 });
  gsap.set('#hero-portfolio-canvas', { opacity: 0, scale: 0.96 });
  gsap.set('.hero-avatar-backlight, .hero-avatar-halo-arc', { opacity: 0, scale: 0.92 });
  if (avatarHost) {
    gsap.set(avatarHost, { opacity: 0, scale: 0.9, y: 18 });
  }
}

/**
 * Entrance animation for the hero content (PORTFOLIO title, 3D avatar & floating header)
 */
export function revealHeroContent() {
  const avatarHost = document.getElementById('hero-avatar-canvas-host');
  const tl = gsap.timeline();

  tl.to(
    '#hero-portfolio-canvas',
    {
      opacity: 1,
      scale: 1.0,
      duration: 0.95,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    },
    0
  );

  tl.to(
    '.hero-avatar-backlight, .hero-avatar-halo-arc',
    {
      opacity: 1,
      scale: 1.0,
      duration: 1.15,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    },
    0.06
  );

  if (avatarHost) {
    tl.to(
      avatarHost,
      {
        opacity: 1,
        scale: 1.0,
        y: 0,
        duration: 1.05,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      },
      0.08
    );
  }

  tl.to(
    '.site-header',
    {
      opacity: 1,
      y: 0,
      duration: 0.75,
      ease: 'power2.out',
      clearProps: 'transform,opacity'
    },
    0.1
  );
}
