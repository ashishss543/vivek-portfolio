import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FEATURED_WORKS } from './worksData.js';
import {
  smoothScrollTo,
  nudgeSmoothScroll,
  pauseSmoothScroll,
  resumeSmoothScroll
} from './smoothScroll.js';

gsap.registerPlugin(ScrollTrigger);

const worksList = [...FEATURED_WORKS];
let activeLightboxCollection = worksList;
let activeLightboxSyncsParallax = true;
let activeLightboxIndex = 0;

/**
 * Exact motion & visual parameters calibrated to Framer Marketplace's
 * "Horizontal Parallax" (CMS mode) — pinned sticky runway, 25% overscan
 * counter-parallax media frames, subtle distance desaturation, and 3px progress bar.
 */
const PARALLAX_CONFIG = {
  ease: 0.08,
  parallaxPct: 9.5,
  desaturate: 0.32
};

// Horizontal Parallax CMS Gallery Live State
const hp = {
  runway: null,
  stage: null,
  track: null,
  progressFill: null,
  cards: [], // { el, mediaLayer, img, videoLayer, work, index }
  dots: [],
  currentX: 0,
  initialized: false,
  lastActiveIdx: -1,
  previewIdx: -1,
  previewTimer: null,
  inViewport: false,
  isLightboxOpen: false,
  isPointerDown: false,
  isDragging: false,
  didDrag: false,
  pointerId: null,
  dragStartX: 0,
  dragStartY: 0,
  dragLastX: 0,
  rafId: null,
  lastFrameTime: 0,
  layout: {
    stageW: 1440,
    stageH: 900,
    scrollableDist: 1,
    maxTranslate: 0,
    runwayDocTop: 0,
    valid: false
  }
};

function measureParallaxLayout() {
  const { runway, stage, track, cards } = hp;
  if (!runway || !stage || !track) return;

  const stageW = stage.clientWidth || window.innerWidth;
  const stageH = stage.clientHeight || window.innerHeight;
  const scrollableDist = Math.max(1, runway.offsetHeight - stageH);
  const maxTranslate = Math.max(0, track.scrollWidth - stageW);
  const runwayDocTop = runway.getBoundingClientRect().top + window.scrollY;

  for (let i = 0; i < cards.length; i++) {
    const c = cards[i];
    c.centerInTrack = c.el.offsetLeft + c.el.offsetWidth * 0.5;
  }

  hp.layout.stageW = stageW;
  hp.layout.stageH = stageH;
  hp.layout.scrollableDist = scrollableDist;
  hp.layout.maxTranslate = maxTranslate;
  hp.layout.runwayDocTop = runwayDocTop;
  hp.layout.valid = true;
}

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

/**
 * Builds the muted chromeless auto-looping Vimeo URL for card previews,
 * preserving the client's embed parameters and adding a unique player_id for Vimeo postMessage readiness.
 */
function buildPreviewEmbedUrl(work, playerId) {
  const baseWithPlayerId = work.embedBase.replace('player_id=0', `player_id=${encodeURIComponent(playerId)}`);
  return `${baseWithPlayerId}&background=1&autoplay=1&loop=1&muted=1&controls=0&playsinline=1`;
}

/**
 * Builds the full-quality interactive Vimeo URL (with sound, seamless loop & no end-screen) for the Cinema Lightbox.
 */
function buildLightboxEmbedUrl(work) {
  return `${work.embedBase}&autoplay=1&loop=1&playsinline=1&dnt=1&badge=0`;
}

/**
 * Clears any live preview iframe(s) across the strip (used when opening Lightbox or leaving section).
 */
function clearAllCardPreviews() {
  clearTimeout(hp.previewTimer);
  hp.cards.forEach((c) => {
    if (c.videoLayer && c.videoLayer.childElementCount > 0) {
      c.videoLayer.innerHTML = '';
      c.videoLayer.classList.remove('is-ready');
    }
  });
  hp.previewIdx = -1;
}

/**
 * Mounts a single smooth muted auto-looping Vimeo preview iframe inside the centered active CMS card.
 * Keeps horizontal parallax 60fps and never fights the Lightbox player for audio or bandwidth.
 */
function scheduleActiveVideoPreview(activeIdx) {
  clearTimeout(hp.previewTimer);

  // On mobile/touch devices, skip heavy background Vimeo iframes inside swipe cards so touch scrolling
  // stays 60fps; cards show crisp full-bleed Vimeo stills and open the full Vimeo Cinema Lightbox on tap.
  if (isMobileCarousel() || isCoarseTouchDevice()) {
    clearAllCardPreviews();
    return;
  }

  if (!hp.inViewport || hp.isLightboxOpen) {
    clearAllCardPreviews();
    return;
  }

  // Immediately clear previews on non-active cards
  hp.cards.forEach((c, idx) => {
    if (idx !== activeIdx && c.videoLayer && c.videoLayer.childElementCount > 0) {
      c.videoLayer.innerHTML = '';
      c.videoLayer.classList.remove('is-ready');
    }
  });

  if (hp.previewIdx === activeIdx) return;

  // Brief debounce so fast scrolling through the runway never spawns wasted iframes mid-glide
  hp.previewTimer = setTimeout(() => {
    if (!hp.inViewport || hp.isLightboxOpen) return;
    const card = hp.cards[activeIdx];
    if (!card || !card.videoLayer) return;

    const work = card.work;
    const playerId = `hparallax-card-${activeIdx}`;
    const iframe = document.createElement('iframe');
    iframe.className = `hparallax-iframe ${work.orientation === 'landscape' ? 'is-landscape' : 'is-vertical'}`;
    iframe.dataset.playerId = playerId;
    iframe.src = buildPreviewEmbedUrl(work, playerId);
    iframe.title = work.vimeoTitle;
    iframe.setAttribute('frameborder', '0');
    iframe.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share');
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    iframe.setAttribute('tabindex', '-1');
    iframe.setAttribute('aria-hidden', 'true');

    card.videoLayer.innerHTML = '';
    card.videoLayer.classList.remove('is-ready');
    card.videoLayer.appendChild(iframe);
    hp.previewIdx = activeIdx;
  }, 260);
}

/**
 * Listens to official Vimeo Player postMessage events so the live card preview
 * cross-fades cleanly over the HD poster ONLY once actual video frames begin playing
 * (zero black flash, zero broken frames if autoplay is blocked).
 */
function initVimeoMessageBridge() {
  let lastLightboxLoopSeek = 0;

  window.addEventListener('message', (event) => {
    if (event.origin !== 'https://player.vimeo.com') return;

    let payload = event.data;
    if (typeof payload === 'string') {
      try {
        payload = JSON.parse(payload);
      } catch {
        return;
      }
    }
    if (!payload || typeof payload !== 'object') return;

    // 1. Lightbox full Vimeo player: seamless loop & zero "More from..." end-screen overlay
    const lightboxIframe = document.getElementById('lightbox-iframe');
    if (hp.isLightboxOpen && lightboxIframe && lightboxIframe.contentWindow === event.source) {
      const post = (method, value) => {
        lightboxIframe.contentWindow?.postMessage(
          JSON.stringify(value !== undefined ? { method, value } : { method }),
          'https://player.vimeo.com'
        );
      };

      if (payload.event === 'ready') {
        post('setLoop', true);
        post('addEventListener', 'timeupdate');
        post('addEventListener', 'ended');
        post('addEventListener', 'finish');
        post('play');
      } else if (payload.event === 'timeupdate') {
        const dur = Number(payload.data?.duration || 0);
        const sec = Number(payload.data?.seconds || 0);
        const now = performance.now();
        if (dur > 1.5 && sec > 0.5 && dur - sec <= 0.2 && now - lastLightboxLoopSeek > 800) {
          lastLightboxLoopSeek = now;
          post('setCurrentTime', 0);
          post('play');
        }
      } else if (payload.event === 'ended' || payload.event === 'finish') {
        lastLightboxLoopSeek = performance.now();
        post('setCurrentTime', 0);
        post('play');
      }
      return;
    }

    // 2. Active CMS card silent preview
    const activeIdx = hp.previewIdx;
    if (activeIdx < 0 || !hp.cards[activeIdx]) return;

    const card = hp.cards[activeIdx];
    const iframe = card.videoLayer?.querySelector('iframe');
    if (!iframe || iframe.contentWindow !== event.source) return;

    if (payload.event === 'ready') {
      const post = (method, value) => {
        iframe.contentWindow?.postMessage(
          JSON.stringify(value !== undefined ? { method, value } : { method }),
          'https://player.vimeo.com'
        );
      };
      post('addEventListener', 'play');
      post('addEventListener', 'timeupdate');
      post('setVolume', 0);
      post('setLoop', true);
      post('play');
    } else if (payload.event === 'play' || payload.event === 'timeupdate') {
      if (card.videoLayer && !card.videoLayer.classList.contains('is-ready')) {
        card.videoLayer.classList.add('is-ready');
      }
    }
  });
}

/**
 * Keeps the CMS strip HUD, progress dots, arrows, active highlight, and Vimeo preview
 * synced to the card closest to the center of the sticky stage.
 */
function syncActiveWorkHUD(activeIdx, animate = true) {
  if (activeIdx === hp.lastActiveIdx && animate) return;
  hp.lastActiveIdx = activeIdx;

  const work = worksList[activeIdx];
  if (!work) return;

  const counterEl = document.getElementById('hparallax-active-counter');
  const prevBtn = document.getElementById('hparallax-prev');
  const nextBtn = document.getElementById('hparallax-next');

  const curStr = String(activeIdx + 1).padStart(2, '0');
  const totStr = String(worksList.length).padStart(2, '0');

  if (counterEl) counterEl.textContent = `${curStr} / ${totStr}`;

  if (prevBtn) prevBtn.disabled = activeIdx <= 0;
  if (nextBtn) nextBtn.disabled = activeIdx >= worksList.length - 1;

  hp.dots.forEach((dot, idx) => {
    const isAct = idx === activeIdx;
    dot.classList.toggle('active', isAct);
    dot.setAttribute('aria-selected', String(isAct));
  });

  hp.cards.forEach((c, idx) => {
    c.el.classList.toggle('is-active', idx === activeIdx);
  });

  scheduleActiveVideoPreview(activeIdx);
}

function isMobileCarousel() {
  return Boolean(window.matchMedia?.('(max-width: 768px)')?.matches);
}

function isCoarseTouchDevice() {
  return Boolean(window.matchMedia?.('(pointer: coarse)')?.matches);
}

const mobileCarouselMetrics = {
  viewportW: 0,
  maxScroll: 0,
  cardCenters: [],
  valid: false
};

function measureMobileCarousel() {
  const viewport = document.getElementById('hparallax-viewport');
  const { cards } = hp;
  if (!viewport || cards.length === 0) return;

  mobileCarouselMetrics.viewportW = viewport.clientWidth || window.innerWidth;
  mobileCarouselMetrics.maxScroll = Math.max(0, viewport.scrollWidth - mobileCarouselMetrics.viewportW);
  mobileCarouselMetrics.cardCenters = cards.map((c) => c.el.offsetLeft + c.el.offsetWidth * 0.5);
  mobileCarouselMetrics.valid = true;
}

function syncMobileCarouselState() {
  const viewport = document.getElementById('hparallax-viewport');
  const { progressFill, cards } = hp;
  if (!viewport || cards.length === 0) return;

  if (!mobileCarouselMetrics.valid) {
    measureMobileCarousel();
  }

  const { viewportW, maxScroll, cardCenters } = mobileCarouselMetrics;
  const scrollLeft = viewport.scrollLeft;
  const prog = maxScroll > 0 ? clamp(scrollLeft / maxScroll, 0, 1) : 0;
  if (progressFill) {
    progressFill.style.transform = `scaleX(${prog.toFixed(4)})`;
  }

  const vpCenter = scrollLeft + viewportW * 0.5;
  let closestIdx = 0;
  let closestDist = Infinity;
  for (let i = 0; i < cardCenters.length; i++) {
    const dist = Math.abs(cardCenters[i] - vpCenter);
    if (dist < closestDist) {
      closestDist = dist;
      closestIdx = i;
    }
  }
  syncActiveWorkHUD(closestIdx, true);
}

/**
 * Scrolls the pinned runway (desktop) or native swipe viewport (mobile) smoothly
 * so that the specified film card lands dead-center.
 */
function scrollToCard(destIdx, smooth = true) {
  const idx = clamp(destIdx, 0, worksList.length - 1);
  const runway = hp.runway;
  const stage = hp.stage;
  const track = hp.track;
  const card = hp.cards[idx];
  if (!runway || !stage || !track || !card) return;

  if (isMobileCarousel()) {
    const viewport = document.getElementById('hparallax-viewport');
    if (!viewport) return;
    const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    const targetLeft = clamp(
      card.el.offsetLeft + card.el.offsetWidth * 0.5 - viewport.clientWidth * 0.5,
      0,
      maxScroll
    );
    viewport.scrollTo({
      left: targetLeft,
      behavior: smooth ? 'smooth' : 'auto'
    });
    syncActiveWorkHUD(idx, true);
    return;
  }

  const stageW = stage.clientWidth || window.innerWidth;
  const stageH = stage.clientHeight || window.innerHeight;
  const scrollableDist = Math.max(1, runway.offsetHeight - stageH);
  const maxTranslate = Math.max(0, track.scrollWidth - stageW);

  let targetProgress = worksList.length > 1 ? idx / (worksList.length - 1) : 0;
  if (maxTranslate > 0) {
    const cardCenterInTrack = card.el.offsetLeft + card.el.offsetWidth / 2;
    const desiredTranslate = clamp(cardCenterInTrack - stageW / 2, 0, maxTranslate);
    targetProgress = desiredTranslate / maxTranslate;
  }

  const runwayDocTop = runway.getBoundingClientRect().top + window.scrollY;
  // Account for the 3% lead/tail hold so jumping lands squarely inside active scroll travel
  const rawTargetProgress = 0.03 + targetProgress * 0.94;
  const targetScrollY = runwayDocTop + rawTargetProgress * scrollableDist;

  smoothScrollTo(targetScrollY, {
    duration: 1.15,
    immediate: !smooth
  });
}

function stepCard(dir) {
  const baseIdx = hp.lastActiveIdx >= 0 ? hp.lastActiveIdx : 0;
  scrollToCard(baseIdx + dir, true);
}

function resetTrackForMobile() {
  const { track, cards } = hp;
  if (hp.rafId) {
    cancelAnimationFrame(hp.rafId);
    hp.rafId = null;
  }
  hp.lastAppliedX = 0;
  hp.currentX = 0;
  if (track) {
    track.style.transform = '';
  }
  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    if (card.mediaLayer) {
      card.mediaLayer.style.transform = '';
      card.mediaLayer.style.opacity = '';
      card.lastParallax = undefined;
      card.lastOp = undefined;
    }
  }
  clearAllCardPreviews();
}

/**
 * Core 60/120fps Horizontal Parallax CMS animation loop (desktop).
 * On mobile (<= 768px), yields cleanly to native horizontal touch-swipe with zero sticky trap.
 */
function tickHorizontalParallax(now) {
  const { runway, stage, track, progressFill, cards, layout } = hp;
  if (!runway || !stage || !track || cards.length === 0) {
    hp.rafId = null;
    return;
  }

  if (isMobileCarousel()) {
    if (hp.lastAppliedX !== 0 || (track && track.style.transform)) {
      resetTrackForMobile();
    } else {
      hp.rafId = null;
    }
    syncMobileCarouselState();
    return;
  }

  if (!layout.valid) {
    measureParallaxLayout();
  }

  const dt = hp.lastFrameTime
    ? Math.min((now - hp.lastFrameTime) / 1000, 0.05)
    : 1 / 60;
  hp.lastFrameTime = now;

  const { stageW, stageH, scrollableDist, maxTranslate, runwayDocTop } = layout;
  const runwayTop = runwayDocTop - window.scrollY;
  const runwayBottom = runwayTop + scrollableDist + stageH;
  const isNearViewport = runwayBottom > -120 && runwayTop < stageH + 120;

  const rawScroll = scrollableDist > 0 ? clamp(-runwayTop / scrollableDist, 0, 1) : 0;
  const rawProgress = clamp((rawScroll - 0.03) / 0.94, 0, 1);
  const targetX = -rawProgress * maxTranslate;

  if (!hp.initialized || !isNearViewport) {
    // Snap immediately when completely off-screen so offscreen parallax NEVER runs 95 tail frames
    // while the visitor is interacting with #work or #about!
    hp.currentX = targetX;
    hp.initialized = true;
  } else {
    const alpha = 1 - Math.pow(1 - PARALLAX_CONFIG.ease, dt * 60);
    hp.currentX += (targetX - hp.currentX) * alpha;
    if (Math.abs(targetX - hp.currentX) < 0.08) {
      hp.currentX = targetX;
    }
  }

  const nextTrackX = Math.round(hp.currentX * 100) / 100;
  if (hp.lastAppliedX !== nextTrackX) {
    hp.lastAppliedX = nextTrackX;
    track.style.transform = `translate3d(${nextTrackX}px, 0, 0)`;

    const smoothProgress = maxTranslate > 0 ? clamp(-hp.currentX / maxTranslate, 0, 1) : rawProgress;
    if (progressFill) {
      progressFill.style.transform = `scaleX(${smoothProgress.toFixed(4)})`;
    }

    const stageCenter = stageW * 0.5;
    const halfStage = stageCenter || 1;
    let closestIdx = 0;
    let closestDist = Infinity;

    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      const cardCenter = (card.centerInTrack || 0) + hp.currentX;
      const norm = clamp((cardCenter - stageCenter) / halfStage, -1, 1);
      const absNorm = norm < 0 ? -norm : norm;

      if (absNorm < closestDist) {
        closestDist = absNorm;
        closestIdx = i;
      }

      const nextParallax = (-norm * PARALLAX_CONFIG.parallaxPct).toFixed(2);
      if (card.mediaLayer && card.lastParallax !== nextParallax) {
        card.lastParallax = nextParallax;
        card.mediaLayer.style.transform = `translate3d(${nextParallax}%, 0, 0)`;
      }

      // Pure GPU compositor opacity focus (eliminates 7x GPU filter:saturate render surfaces!)
      const nextOp = clamp(1 - PARALLAX_CONFIG.desaturate * 0.85 * absNorm, 0.7, 1).toFixed(2);
      if (card.mediaLayer && card.lastOp !== nextOp) {
        card.lastOp = nextOp;
        card.mediaLayer.style.opacity = nextOp;
      }
    }

    syncActiveWorkHUD(closestIdx, isNearViewport);
  }

  if (isNearViewport && Math.abs(targetX - hp.currentX) > 0.08) {
    hp.rafId = requestAnimationFrame(tickHorizontalParallax);
  } else {
    hp.rafId = null;
  }
}

function startParallaxLoop() {
  if (!hp.rafId) {
    hp.lastFrameTime = performance.now();
    hp.rafId = requestAnimationFrame(tickHorizontalParallax);
  }
}

/**
 * Dynamically populates the Horizontal Parallax CMS track from worksList (7 Vimeo films)
 * and builds quick-jump progress indicators.
 */
function renderHorizontalParallaxCMS() {
  const track = document.getElementById('hparallax-track');
  const dotsWrap = document.getElementById('hparallax-dots');
  if (!track) return;

  track.innerHTML = '';
  if (dotsWrap) dotsWrap.innerHTML = '';

  hp.initialized = false;
  hp.lastActiveIdx = -1;
  hp.previewIdx = -1;

  const useCompactThumb = isMobileCarousel();
  hp.cards = worksList.map((work, idx) => {
    const card = document.createElement('article');
    card.className = 'hparallax-card';
    card.setAttribute('role', 'listitem');
    card.setAttribute('tabindex', '0');
    card.dataset.index = String(idx);
    card.dataset.vimeoId = work.vimeoId;
    card.setAttribute('aria-label', `${work.title} — ${work.category}. Press Enter or click to watch film.`);

    const thumbSrc =
      useCompactThumb && typeof work.thumbnail === 'string'
        ? work.thumbnail.replace('-d_1280', '-d_640').replace('-d_960', '-d_640')
        : work.thumbnail;

    card.innerHTML = `
      <div class="hparallax-media-layer" aria-hidden="true">
        <img
          src="${thumbSrc}"
          alt="${work.vimeoTitle} — cinematography still"
          class="hparallax-img"
          loading="${idx < 2 ? 'eager' : 'lazy'}"
          decoding="async"
          draggable="false"
        />
        <div class="hparallax-video-layer"></div>
      </div>
      <div class="hparallax-scrim" aria-hidden="true"></div>
      <div class="hparallax-play-badge" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/>
        </svg>
      </div>
      <div class="hparallax-card-bottom">
        <div class="hparallax-caption-col">
          <span class="hparallax-card-cat">${work.category}</span>
          <h3 class="hparallax-card-title">${work.title}</h3>
        </div>
      </div>
    `;

    card.addEventListener('click', () => {
      if (hp.didDrag) return;
      openLightbox(idx);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });

    track.appendChild(card);

    return {
      el: card,
      mediaLayer: card.querySelector('.hparallax-media-layer'),
      img: card.querySelector('.hparallax-img'),
      videoLayer: card.querySelector('.hparallax-video-layer'),
      work,
      index: idx
    };
  });

  // Render clickable jump indicators for all 7 films
  hp.dots = [];
  if (dotsWrap) {
    worksList.forEach((work, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'hparallax-dot';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Jump to ${work.title}`);
      dot.addEventListener('click', () => scrollToCard(idx, true));
      dotsWrap.appendChild(dot);
      hp.dots.push(dot);
    });
  }

  syncActiveWorkHUD(0, false);
}

/**
 * Observes when #hparallax-runway is inside/near viewport so live Vimeo card previews
 * only stream while Featured Works is visible.
 */
function initVisibilityObserver() {
  const runway = document.getElementById('hparallax-runway');
  if (!runway || typeof IntersectionObserver === 'undefined') {
    hp.inViewport = true;
    scheduleActiveVideoPreview(Math.max(0, hp.lastActiveIdx));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.some((entry) => entry.isIntersecting);
      if (visible === hp.inViewport) return;
      hp.inViewport = visible;

      if (visible && !hp.isLightboxOpen) {
        if (isMobileCarousel()) {
          if (!mobileCarouselMetrics.valid) measureMobileCarousel();
          syncMobileCarouselState();
        } else {
          measureParallaxLayout();
          startParallaxLoop();
          scheduleActiveVideoPreview(Math.max(0, hp.lastActiveIdx));
        }
      } else if (!visible) {
        clearAllCardPreviews();
      }
    },
    { rootMargin: '0px 0px', threshold: 0.02 }
  );

  observer.observe(runway);

  window.addEventListener(
    'scroll',
    () => {
      // On mobile horizontal swipe carousel, vertical window scroll never moves the horizontal track
      if (isMobileCarousel()) return;
      if (hp.inViewport) {
        startParallaxLoop();
      }
    },
    { passive: true }
  );
}

/**
 * Binds intuitive multi-input controls on top of the native pinned vertical scroll:
 * prev/next jump buttons, horizontal mouse drag-to-scrub, horizontal trackpad swipe, and arrow keys.
 */
function initParallaxInteractions() {
  hp.runway = document.getElementById('hparallax-runway');
  hp.stage = document.getElementById('hparallax-stage');
  hp.track = document.getElementById('hparallax-track');
  hp.progressFill = document.getElementById('hparallax-progress-fill');

  const prevBtn = document.getElementById('hparallax-prev');
  const nextBtn = document.getElementById('hparallax-next');

  if (prevBtn) prevBtn.addEventListener('click', () => stepCard(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepCard(1));

  // Native horizontal touch-swipe sync on mobile (<= 768px)
  const viewport = document.getElementById('hparallax-viewport');
  if (viewport) {
    let mobScrollRaf = null;
    viewport.addEventListener(
      'scroll',
      () => {
        if (!isMobileCarousel() || mobScrollRaf) return;
        mobScrollRaf = requestAnimationFrame(() => {
          mobScrollRaf = null;
          syncMobileCarouselState();
        });
      },
      { passive: true }
    );
  }

  const stage = hp.stage;
  if (stage) {
    // Mouse drag horizontally -> maps smoothly into runway vertical scroll
    stage.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      if (e.target.closest('button')) return;

      hp.isPointerDown = true;
      hp.isDragging = false;
      hp.didDrag = false;
      hp.pointerId = e.pointerId;
      hp.dragStartX = e.clientX;
      hp.dragStartY = e.clientY;
      hp.dragLastX = e.clientX;
    });

    window.addEventListener('pointermove', (e) => {
      if (!hp.isPointerDown || e.pointerId !== hp.pointerId) return;

      const dxTotal = e.clientX - hp.dragStartX;
      const dyTotal = e.clientY - hp.dragStartY;

      if (!hp.isDragging) {
        if (Math.abs(dxTotal) < 8 && Math.abs(dyTotal) < 8) return;
        if (Math.abs(dyTotal) > Math.abs(dxTotal) * 1.2) {
          hp.isPointerDown = false;
          hp.pointerId = null;
          return;
        }
        hp.isDragging = true;
        hp.didDrag = true;
        stage.classList.add('is-dragging');
      }

      const dxStep = e.clientX - hp.dragLastX;
      hp.dragLastX = e.clientX;

      if (!hp.layout.valid) measureParallaxLayout();
      const maxTranslate = Math.max(1, hp.layout.maxTranslate);
      const scrollableDist = Math.max(1, hp.layout.scrollableDist);
      const scrollRatio = scrollableDist / maxTranslate;

      nudgeSmoothScroll(-dxStep * scrollRatio * 1.15);
      startParallaxLoop();
    });

    const endDrag = (e) => {
      if (!hp.isPointerDown) return;
      if (e.pointerId !== undefined && hp.pointerId !== null && e.pointerId !== hp.pointerId) return;

      const wasDragging = hp.isDragging;
      hp.isPointerDown = false;
      hp.isDragging = false;
      hp.pointerId = null;
      stage.classList.remove('is-dragging');

      if (wasDragging) {
        setTimeout(() => {
          hp.didDrag = false;
        }, 60);
      } else {
        hp.didDrag = false;
      }
    };

    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    // Trackpad horizontal swipe smoothly scrolls through the pinned runway
    stage.addEventListener(
      'wheel',
      (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 3) return;
        e.preventDefault();
        nudgeSmoothScroll(e.deltaX * 0.9);
      },
      { passive: false }
    );

    // Keyboard navigation when stage is focused
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepCard(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepCard(1);
      }
    });
  }

  // Refresh ScrollTrigger bounds on genuine width/desktop resizes (ignore mobile URL-bar height shifts!)
  const mobileMq = window.matchMedia?.('(max-width: 768px)');
  let lastResizeW = window.innerWidth;
  let resizeTimer = null;

  const syncBreakpointMode = () => {
    hp.layout.valid = false;
    mobileCarouselMetrics.valid = false;
    hp.lastAppliedX = undefined;
    if (isMobileCarousel()) {
      resetTrackForMobile();
      measureMobileCarousel();
      syncMobileCarouselState();
    } else {
      const vp = document.getElementById('hparallax-viewport');
      if (vp && vp.scrollLeft !== 0) vp.scrollLeft = 0;
      measureParallaxLayout();
      startParallaxLoop();
    }
    ScrollTrigger.refresh();
  };

  if (mobileMq?.addEventListener) {
    mobileMq.addEventListener('change', syncBreakpointMode);
  }

  window.addEventListener('resize', () => {
    if ((isMobileCarousel() || isCoarseTouchDevice()) && window.innerWidth === lastResizeW) {
      return;
    }
    lastResizeW = window.innerWidth;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(syncBreakpointMode, 120);
  });
}

/**
 * Seamless Hero -> Featured Works Two-Phase Curtain Overlay + Lift Choreography.
 * Phase 1 (scroll 0 -> wave reaches middle of viewport): Landing Page stays pinned in place
 * while Wave 1 rises smoothly over its lower half like a liquid curtain overlay.
 * Phase 2 (wave passes middle -> clears viewport top): Landing Page catches the wave's
 * upward momentum and glides smoothly upward with subtle 3D parallax depth.
 */
function initHeroToWorkChoreography() {
  const heroTitleLift = document.getElementById('hero-portfolio-title-lift');
  const avatarInner = document.getElementById('hero-avatar-inner');
  const scrollCue = document.getElementById('hero-scroll-cue');
  const worksHeader = document.getElementById('works-header');
  const isTouch = isCoarseTouchDevice() || isMobileCarousel();

  if (scrollCue) {
    gsap.fromTo(
      scrollCue,
      { opacity: 1 },
      {
        opacity: 0,
        ease: 'power1.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '#featured-works',
          start: 'top bottom',
          end: 'top 76%',
          scrub: isTouch ? true : 0.4,
          invalidateOnRefresh: true
        }
      }
    );
  }

  // Phase 2: Once Wave 1 reaches the middle of the Landing Page, lift the hero smoothly upward
  const heroLiftTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#featured-works',
      start: 'top 48%',
      end: 'top -32%',
      scrub: isTouch ? true : 0.45,
      invalidateOnRefresh: true
    }
  });

  if (heroTitleLift) {
    heroLiftTl.fromTo(
      heroTitleLift,
      { y: 0 },
      {
        y: () => -window.innerHeight * 0.42,
        duration: 1,
        ease: 'power1.in',
        immediateRender: false
      },
      0
    );
  }

  if (avatarInner) {
    heroLiftTl.fromTo(
      avatarInner,
      { y: 0 },
      {
        y: () => -window.innerHeight * 0.50,
        duration: 1,
        ease: 'power1.in',
        immediateRender: false
      },
      0
    );
  }

  // Centered editorial header glides smoothly upward
  if (worksHeader) {
    gsap.fromTo(
      worksHeader.children,
      { opacity: 0, y: 32 },
      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: worksHeader,
          start: 'top 88%',
          once: true
        }
      }
    );
  }
}

/**
 * Cinema Screening Lightbox Modal Controls (Full Interactive Vimeo Embed & High-Res Still Frames)
 */
function updateLightboxContent() {
  const work = activeLightboxCollection[activeLightboxIndex];
  if (!work) return;

  const dialogEl = document.getElementById('lightbox-dialog');
  const counterEl = document.getElementById('lightbox-counter');
  const formatEl = document.getElementById('lightbox-format');
  const stageEl = document.getElementById('lightbox-stage');
  const posterEl = document.getElementById('lightbox-poster');
  const iframeEl = document.getElementById('lightbox-iframe');
  const metaEl = document.getElementById('lightbox-meta');
  const titleEl = document.getElementById('lightbox-title');

  const idxText = String(activeLightboxIndex + 1).padStart(2, '0');
  const totalText = String(activeLightboxCollection.length).padStart(2, '0');
  const isLandscape = work.orientation === 'landscape';
  const isStill = work.type === 'still' || !work.embedBase;

  if (counterEl) counterEl.textContent = `${idxText} / ${totalText}`;
  if (formatEl) formatEl.textContent = work.format;
  if (dialogEl) {
    dialogEl.classList.toggle('is-landscape', isLandscape);
    dialogEl.classList.toggle('is-vertical', !isLandscape);
  }
  if (stageEl) {
    stageEl.classList.toggle('is-landscape', isLandscape);
    stageEl.classList.toggle('is-vertical', !isLandscape);
    stageEl.classList.toggle('is-still', isStill);
  }
  if (posterEl) {
    posterEl.src = work.thumbnail;
    posterEl.alt = work.vimeoTitle || work.title;
  }
  if (iframeEl) {
    if (isStill) {
      iframeEl.src = 'about:blank';
      iframeEl.style.display = 'none';
    } else {
      iframeEl.style.display = 'block';
      iframeEl.src = buildLightboxEmbedUrl(work);
      iframeEl.title = work.vimeoTitle || work.title;
    }
  }
  if (metaEl) metaEl.textContent = work.runtime ? `${work.category} • ${work.runtime}` : work.category;
  if (titleEl) titleEl.textContent = work.title;
}

export function openCollectionLightbox(collection, index = 0) {
  const modal = document.getElementById('work-lightbox');
  if (!modal || !Array.isArray(collection) || !collection[index]) return;

  hp.isLightboxOpen = true;
  clearAllCardPreviews();

  activeLightboxCollection = collection;
  activeLightboxSyncsParallax = collection === worksList;
  activeLightboxIndex = index;
  updateLightboxContent();

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('lightbox-open');
  pauseSmoothScroll();
}

function openLightbox(index) {
  openCollectionLightbox(worksList, index);
}

function closeLightbox() {
  const modal = document.getElementById('work-lightbox');
  if (!modal || !modal.classList.contains('is-open')) return;

  const iframeEl = document.getElementById('lightbox-iframe');
  if (iframeEl) {
    // Unload Vimeo player cleanly without reloading the host document via empty src=""
    iframeEl.src = 'about:blank';
  }

  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('lightbox-open');
  resumeSmoothScroll();

  hp.isLightboxOpen = false;
  if (hp.inViewport) {
    scheduleActiveVideoPreview(Math.max(0, hp.lastActiveIdx));
  }
}

function initLightbox() {
  const modal = document.getElementById('work-lightbox');
  if (!modal) return;

  const backdrop = document.getElementById('lightbox-backdrop');
  const dialog = document.getElementById('lightbox-dialog');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (backdrop) backdrop.addEventListener('click', closeLightbox);
  if (dialog) {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) closeLightbox();
    });
  }
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

  const stepLightbox = (dir) => {
    const len = activeLightboxCollection.length;
    if (len === 0) return;
    activeLightboxIndex = (activeLightboxIndex + dir + len) % len;
    updateLightboxContent();
    if (activeLightboxSyncsParallax) {
      scrollToCard(activeLightboxIndex, false);
    }
  };

  if (prevBtn) prevBtn.addEventListener('click', () => stepLightbox(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepLightbox(1));

  window.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      stepLightbox(-1);
    } else if (e.key === 'ArrowRight') {
      stepLightbox(1);
    }
  });
}

/**
 * Smooth anchor navigation for header links & scroll buttons
 */
function initHeaderAndNavigation() {
  const bindSmoothScroll = (el, targetId) => {
    if (!el) return;
    el.addEventListener('click', (e) => {
      const target = document.getElementById(targetId);
      if (!target) return;
      e.preventDefault();
      smoothScrollTo(target, { duration: 1.45 });
    });
  };

  bindSmoothScroll(document.querySelector('a.nav-link[href="#work"]'), 'work');
  bindSmoothScroll(document.querySelector('a.nav-link[href="#about"]'), 'about');
  bindSmoothScroll(document.querySelector('a.nav-link[href="#contact"]'), 'contact');
  const heroScrollCue = document.getElementById('hero-scroll-cue');
  if (heroScrollCue) {
    heroScrollCue.addEventListener('click', (e) => {
      const surface = document.querySelector('#featured-works .featured-works-surface') || document.getElementById('featured-works');
      if (!surface) return;
      e.preventDefault();
      smoothScrollTo(surface, { duration: 1.5 });
    });
  }

  const scrollToTop = (e) => {
    e.preventDefault();
    smoothScrollTo(0, { duration: 1.55 });
  };

  const brandLogo = document.getElementById('brand-logo');
  const backTopBtn = document.getElementById('btn-back-top');
  if (brandLogo) brandLogo.addEventListener('click', scrollToTop);
  if (backTopBtn) backTopBtn.addEventListener('click', scrollToTop);
}

/**
 * Public entry point initializing the seamless Hero Extension & Horizontal Parallax CMS Gallery.
 */
export function initFeaturedWorks() {
  initVimeoMessageBridge();
  initParallaxInteractions();
  renderHorizontalParallaxCMS();
  initVisibilityObserver();
  initHeroToWorkChoreography();
  initLightbox();
  initHeaderAndNavigation();
  startParallaxLoop();
  ScrollTrigger.refresh();
}
