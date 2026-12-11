import './style.css';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prepareHeroEntrance, revealHeroContent } from './animation.js';
import { initNetflixPortfolioText } from './netflixPortfolio.js';
import { initHeroAvatar3D } from './heroAvatar3D.js';
import { initFeaturedWorks } from './featuredWorks.js';
import { initWorkSection } from './workSection.js';
import { initAboutSection } from './aboutSection.js';
import { initContactSection } from './contactSection.js';
import { initSmoothPreloader } from './preloader.js';
import { initSmoothScroll, resumeSmoothScroll } from './smoothScroll.js';
import { initSmoothWaves } from './smoothWaves.js';

function startApp() {
  // Prevent mobile browser URL-bar height changes from forcing mid-scroll ScrollTrigger refreshes
  ScrollTrigger.config({ ignoreMobileResize: true });

  // Initialize weightless Lenis inertial smooth scroll (desktop only; paused during preloader)
  initSmoothScroll({ startPaused: true });

  // Ensure clean pre-reveal state behind the Smooth Preloader curtain
  prepareHeroEntrance();

  // Render colossal Netflix-style PORTFOLIO typography with MetaballText effect
  initNetflixPortfolioText();

  // Initialize cursor-responsive 3D stylized Vivek avatar and capture readiness signal
  const avatarReady = new Promise((resolve) => {
    initHeroAvatar3D({ onReady: resolve });
  });

  // Initialize seamless Hero -> Featured Works Horizontal Parallax CMS showcase & lightbox
  initFeaturedWorks();

  // Initialize Work Archive section with 4 typographic liquid-wipe category cards
  initWorkSection();

  // Initialize editorial About section with sketch portrait & scroll-drawn process timeline
  initAboutSection();

  // Initialize Liquid Glass Contact section with direct WhatsApp, Gmail, Instagram & quick brief
  initContactSection();

  // Activate live velocity-reactive liquid wave physics across all 3 wavy section borders
  initSmoothWaves();

  // Run VS Films Smooth Preloader synchronized with 3D Hero readiness -> slideUp Hero reveal
  initSmoothPreloader({
    readyPromise: avatarReady,
    minDurationMs: 2000,
    maxWaitMs: 3800,
    onRevealStart: () => {
      revealHeroContent();
    },
    onComplete: () => {
      resumeSmoothScroll();
      ScrollTrigger.refresh();
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startApp);
} else {
  startApp();
}
