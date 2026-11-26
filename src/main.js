import './style.css';
import { initHeroEntrance } from './animation.js';
import { initNetflixPortfolioText } from './netflixPortfolio.js';
import { initHeroAvatar3D } from './heroAvatar3D.js';
import { initFeaturedWorks } from './featuredWorks.js';

function startApp() {
  // Render colossal Netflix-style PORTFOLIO typography with MetaballText effect
  initNetflixPortfolioText();

  // Initialize cursor-responsive 3D stylized Vivek avatar in the center of the hero
  initHeroAvatar3D();

  // Trigger clean hero entrance immediately
  initHeroEntrance();

  // Initialize seamless Hero -> Featured Works scroll extension & screening lightbox
  initFeaturedWorks();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startApp);
} else {
  startApp();
}
