import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FEATURED_WORKS } from './worksData.js';

gsap.registerPlugin(ScrollTrigger);

const worksList = [...FEATURED_WORKS];
let activeLightboxIndex = 0;

// Fanvoro Curved Arc Gallery Live State
const fanvoro = {
  viewport: null,
  track: null,
  cards: [], // { el, img, videoLayer, work, index, hoverLift, hoverPart, hoverScale }
  dots: [],
  currentPos: 0,
  targetPos: 0,
  velocity: 0,
  dragSpread: 0,
  unfoldProgress: 1, // Scrubbed 0.35 -> 1.0 as user scrolls into Featured Works
  hoveredIdx: -1,
  lastActiveIdx: -1,
  previewIdx: -1,
  previewTimer: null,
  inViewport: false,
  isLightboxOpen: false,
  isPointerDown: false,
  hasCapture: false,
  pointerId: null,
  isDragging: false,
  didDrag: false,
  dragStartX: 0,
  dragStartY: 0,
  dragLastX: 0,
  dragStartPos: 0,
  dragLastTime: 0,
  rafId: null,
  lastFrameTime: 0,
  wheelSnapTimer: null,
  unfoldTrigger: null
};

/**
 * Builds the muted chromeless auto-looping Vimeo URL for card previews,
 * preserving the client's embed parameters and adding a unique player_id for Vimeo postMessage readiness.
 */
function buildPreviewEmbedUrl(work, playerId) {
  const baseWithPlayerId = work.embedBase.replace('player_id=0', `player_id=${encodeURIComponent(playerId)}`);
  return `${baseWithPlayerId}&background=1&autoplay=1&loop=1&muted=1&controls=0&playsinline=1`;
}

/**
 * Builds the full-quality interactive Vimeo URL (with sound & player controls) for the Cinema Lightbox.
 */
function buildLightboxEmbedUrl(work) {
  return `${work.embedBase}&autoplay=1&playsinline=1`;
}

function isCircular() {
  return worksList.length >= 4;
}

/**
 * Shortest signed offset from currentPos to card index i.
 */
function getSignedOffset(cardIndex, pos) {
  const n = worksList.length;
  if (n <= 1) return 0;
  if (!isCircular()) return cardIndex - pos;
  let rel = ((cardIndex - pos) % n + n) % n;
  if (rel > n / 2) rel -= n;
  return rel;
}

/**
 * Normalized active integer index [0 .. N-1] for a continuous position.
 */
function getWrappedIndex(pos) {
  const n = worksList.length;
  if (n === 0) return 0;
  if (!isCircular()) {
    return Math.max(0, Math.min(n - 1, Math.round(pos)));
  }
  return ((Math.round(pos) % n) + n) % n;
}

/**
 * Smoothly moves targetPos along the shortest path to a target card index.
 */
function goToIndex(destIdx) {
  const n = worksList.length;
  if (n === 0) return;

  if (!isCircular()) {
    fanvoro.targetPos = Math.max(0, Math.min(n - 1, destIdx));
  } else {
    const curRounded = Math.round(fanvoro.targetPos);
    let delta = ((destIdx - curRounded) % n + n) % n;
    if (delta > n / 2) delta -= n;
    fanvoro.targetPos = curRounded + delta;
  }
  ensureFanvoroLoop();
}

function stepGallery(dir) {
  const n = worksList.length;
  if (n <= 1) return;
  if (!isCircular()) {
    fanvoro.targetPos = Math.max(0, Math.min(n - 1, Math.round(fanvoro.targetPos) + dir));
  } else {
    fanvoro.targetPos = Math.round(fanvoro.targetPos) + dir;
  }
  ensureFanvoroLoop();
}

/**
 * Clears any live preview iframe(s) across the arc (used when opening Lightbox or leaving section).
 */
function clearAllCardPreviews() {
  clearTimeout(fanvoro.previewTimer);
  fanvoro.cards.forEach((c) => {
    if (c.videoLayer && c.videoLayer.childElementCount > 0) {
      c.videoLayer.innerHTML = '';
      c.videoLayer.classList.remove('is-ready');
    }
  });
  fanvoro.previewIdx = -1;
}

/**
 * Mounts a single smooth muted auto-looping Vimeo preview iframe inside the centered active card.
 * Keeps drag physics 60fps and never fights the Lightbox player for audio or bandwidth.
 */
function scheduleActiveVideoPreview(activeIdx) {
  clearTimeout(fanvoro.previewTimer);

  if (!fanvoro.inViewport || fanvoro.isLightboxOpen) {
    clearAllCardPreviews();
    return;
  }

  // Immediately clear previews on non-active cards
  fanvoro.cards.forEach((c, idx) => {
    if (idx !== activeIdx && c.videoLayer && c.videoLayer.childElementCount > 0) {
      c.videoLayer.innerHTML = '';
      c.videoLayer.classList.remove('is-ready');
    }
  });

  if (fanvoro.previewIdx === activeIdx) return;

  // Brief debounce so fast flicking through the arc never spawns wasted iframes mid-spin
  fanvoro.previewTimer = setTimeout(() => {
    if (!fanvoro.inViewport || fanvoro.isLightboxOpen) return;
    const card = fanvoro.cards[activeIdx];
    if (!card || !card.videoLayer) return;

    const work = card.work;
    const playerId = `fanvoro-card-${activeIdx}`;
    const iframe = document.createElement('iframe');
    iframe.className = `fanvoro-iframe ${work.orientation === 'landscape' ? 'is-landscape' : 'is-vertical'}`;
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
    fanvoro.previewIdx = activeIdx;
  }, 260);
}

/**
 * Listens to official Vimeo Player postMessage events so the live card preview
 * cross-fades cleanly over the HD poster ONLY once actual video frames begin playing
 * (zero black flash, zero broken frames if autoplay is blocked).
 */
function initVimeoMessageBridge() {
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

    // 1. Lightbox full Vimeo player: ensure immediate playback on ready
    const lightboxIframe = document.getElementById('lightbox-iframe');
    if (fanvoro.isLightboxOpen && lightboxIframe && lightboxIframe.contentWindow === event.source) {
      if (payload.event === 'ready') {
        lightboxIframe.contentWindow.postMessage(
          JSON.stringify({ method: 'play' }),
          'https://player.vimeo.com'
        );
      }
      return;
    }

    // 2. Active Fanvoro square card silent preview
    const activeIdx = fanvoro.previewIdx;
    if (activeIdx < 0 || !fanvoro.cards[activeIdx]) return;

    const card = fanvoro.cards[activeIdx];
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
 * Updates the active film caption readout, dot indicator & live preview below the curved arc.
 */
function syncActiveCaption(activeIdx, animate = true) {
  if (activeIdx === fanvoro.lastActiveIdx && animate) return;
  fanvoro.lastActiveIdx = activeIdx;

  const work = worksList[activeIdx];
  if (!work) return;

  const counterEl = document.getElementById('fanvoro-active-counter');
  const catEl = document.getElementById('fanvoro-active-category');
  const runtimeEl = document.getElementById('fanvoro-active-runtime');
  const titleEl = document.getElementById('fanvoro-active-title');
  const specEl = document.getElementById('fanvoro-active-spec');
  const metaWrap = document.getElementById('fanvoro-active-meta');

  const curStr = String(activeIdx + 1).padStart(2, '0');
  const totStr = String(worksList.length).padStart(2, '0');

  if (counterEl) counterEl.textContent = `${curStr} / ${totStr}`;
  if (catEl) catEl.textContent = work.category;
  if (runtimeEl) runtimeEl.textContent = work.runtime;
  if (titleEl) titleEl.textContent = work.title;
  if (specEl) specEl.textContent = work.format;

  if (animate && metaWrap) {
    gsap.fromTo(
      [titleEl, specEl],
      { opacity: 0.35, y: 8 },
      { opacity: 1, y: 0, duration: 0.38, stagger: 0.04, ease: 'power2.out', overwrite: true }
    );
  }

  fanvoro.dots.forEach((dot, idx) => {
    const isAct = idx === activeIdx;
    dot.classList.toggle('active', isAct);
    dot.setAttribute('aria-selected', String(isAct));
  });

  fanvoro.cards.forEach((c, idx) => {
    c.el.classList.toggle('is-active', idx === activeIdx);
  });

  scheduleActiveVideoPreview(activeIdx);
}

/**
 * Computes and writes GPU-accelerated Fanvoro curved arc transforms for every card.
 */
function applyFanvoroTransforms() {
  const { cards, viewport, currentPos, velocity, dragSpread, unfoldProgress, hoveredIdx } = fanvoro;
  if (!viewport || cards.length === 0) return;

  const vw = viewport.clientWidth || window.innerWidth;
  const isMobile = vw <= 768;
  const cardWidth = cards[0].el.offsetWidth || (isMobile ? 280 : 460);
  const cardHeight = cards[0].el.offsetHeight || cardWidth;

  // Fanvoro Signature Arc Geometry:
  // Lush overlapping curved spacing that dynamically spreads edge-to-edge across wide screens
  const overlapFactor = isMobile ? 0.8 : 0.86;
  const baseSpacing = cardWidth * overlapFactor;
  const dynamicSpread = 1 + Math.min(1, dragSpread) * 0.22;
  const spacing = baseSpacing * dynamicSpread * unfoldProgress;

  // Parabolic downward curve drop along left/right wings + tangent fan angle
  const arcDrop = cardHeight * (isMobile ? 0.088 : 0.095) * unfoldProgress;
  const fanAngleDeg = (isMobile ? 8.5 : 10) * unfoldProgress;
  const kineticLean = Math.max(-6, Math.min(6, -velocity * 1.8));

  // Find hovered card's relative offset for neighbor parting
  const hoveredRel =
    hoveredIdx >= 0 && hoveredIdx < cards.length && !fanvoro.isDragging
      ? getSignedOffset(hoveredIdx, currentPos)
      : null;

  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    const rel = getSignedOffset(i, currentPos);
    const absRel = Math.abs(rel);

    // Compute smooth per-card hover lift & neighbor parting offsets
    const isThisHovered = i === hoveredIdx && !fanvoro.isDragging;
    let targetPart = 0;
    if (hoveredRel !== null && !isThisHovered) {
      const diff = rel - hoveredRel;
      if (Math.abs(diff) > 0.1 && Math.abs(diff) < 2.2) {
        const push = Math.exp(-(diff * diff) / 1.8) * (isMobile ? 14 : 34);
        targetPart = diff > 0 ? push : -push;
      }
    }

    const targetLift = isThisHovered ? (isMobile ? -10 : -24) : 0;
    const targetScaleBoost = isThisHovered ? 0.045 : 0;

    card.hoverLift += (targetLift - card.hoverLift) * 0.16;
    card.hoverPart += (targetPart - card.hoverPart) * 0.14;
    card.hoverScale += (targetScaleBoost - card.hoverScale) * 0.16;

    // Fanvoro Curved Arc Position & Rotation
    const x = rel * spacing + card.hoverPart;
    const y = rel * rel * arcDrop + card.hoverLift;
    const rotBase = rel * fanAngleDeg + kineticLean;
    const rot = isThisHovered ? rotBase * 0.55 : rotBase;
    const scale = Math.max(0.74, 1.04 - absRel * 0.085) + card.hoverScale;

    // Visibility fade smoothly behind the back of the circular wrap
    let opacity = 1;
    if (absRel > 2.45) {
      opacity = Math.max(0, 1 - (absRel - 2.45) * 1.9);
    }

    // Layered depth: center card cleanly in front, hovered card boosted slightly
    const zIndex = Math.round(60 - absRel * 12) + (isThisHovered ? 8 : 0);

    // Subtle tonal depth for receding side cards
    const brightness = isThisHovered
      ? 1.04
      : Math.max(0.68, 1.0 - absRel * 0.11);

    card.el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
    card.el.style.zIndex = String(zIndex);
    card.el.style.opacity = opacity.toFixed(3);
    card.el.style.pointerEvents = opacity > 0.25 ? 'auto' : 'none';
    card.el.style.filter = `brightness(${brightness.toFixed(3)})`;

    // Horizontal inner poster parallax (moves gently counter to arc position)
    if (card.img) {
      const parallaxPx = Math.max(-32, Math.min(32, -rel * (isMobile ? 10 : 18)));
      card.img.style.transform = `translate3d(${parallaxPx.toFixed(2)}px, 0, 0) scale(${isThisHovered ? 1.06 : 1.01})`;
    }
  }

  // Keep active caption synced smoothly to nearest center card
  const nearestIdx = getWrappedIndex(currentPos);
  syncActiveCaption(nearestIdx, true);
}

/**
 * 60fps spring-damped physics tick for Fanvoro drag, momentum, hover parting & snap.
 */
function tickFanvoro(now) {
  const dt = fanvoro.lastFrameTime
    ? Math.min((now - fanvoro.lastFrameTime) / 1000, 0.05)
    : 1 / 60;
  fanvoro.lastFrameTime = now;

  if (!fanvoro.isDragging) {
    // Spring toward snapped targetPos
    const stiffness = 115;
    const damping = 16.5;
    const diff = fanvoro.targetPos - fanvoro.currentPos;
    fanvoro.velocity += (diff * stiffness - fanvoro.velocity * damping) * dt;
    fanvoro.currentPos += fanvoro.velocity * dt;
  }

  // Smooth kinetic spread response based on speed
  const targetSpread = Math.min(1, Math.abs(fanvoro.velocity) * 0.22 + (fanvoro.isDragging ? 0.38 : 0));
  const spreadEase = 1 - Math.exp(-10 * dt);
  fanvoro.dragSpread += (targetSpread - fanvoro.dragSpread) * spreadEase;

  applyFanvoroTransforms();

  // Check if all motion (position, velocity, dragSpread, hover easing) has settled
  const posSettled =
    !fanvoro.isDragging &&
    Math.abs(fanvoro.targetPos - fanvoro.currentPos) < 0.0008 &&
    Math.abs(fanvoro.velocity) < 0.004 &&
    fanvoro.dragSpread < 0.005;

  const hoverSettled = fanvoro.cards.every(
    (c, idx) =>
      Math.abs(
        c.hoverLift -
          (idx === fanvoro.hoveredIdx && !fanvoro.isDragging ? (window.innerWidth <= 768 ? -10 : -24) : 0)
      ) < 0.15 &&
      Math.abs(c.hoverPart) < (fanvoro.hoveredIdx === -1 ? 0.15 : 999)
  );

  if (!posSettled || !hoverSettled || fanvoro.hoveredIdx !== -1 || fanvoro.isDragging) {
    fanvoro.rafId = requestAnimationFrame(tickFanvoro);
  } else {
    fanvoro.currentPos = fanvoro.targetPos;
    fanvoro.velocity = 0;
    fanvoro.dragSpread = 0;
    applyFanvoroTransforms();
    fanvoro.rafId = null;
    fanvoro.lastFrameTime = 0;
  }
}

function ensureFanvoroLoop() {
  if (!fanvoro.rafId) {
    fanvoro.lastFrameTime = performance.now();
    fanvoro.rafId = requestAnimationFrame(tickFanvoro);
  }
}

/**
 * Builds the 7 Fanvoro curved video cards & progress dots.
 */
function renderFanvoroGallery() {
  const track = document.getElementById('fanvoro-track');
  const dotsWrap = document.getElementById('fanvoro-dots');
  const prevBtn = document.getElementById('fanvoro-prev');
  const nextBtn = document.getElementById('fanvoro-next');
  if (!track) return;

  track.innerHTML = '';
  if (dotsWrap) dotsWrap.innerHTML = '';

  fanvoro.currentPos = 0;
  fanvoro.targetPos = 0;
  fanvoro.velocity = 0;
  fanvoro.dragSpread = 0;
  fanvoro.hoveredIdx = -1;
  fanvoro.lastActiveIdx = -1;
  fanvoro.previewIdx = -1;

  fanvoro.cards = worksList.map((work, idx) => {
    const card = document.createElement('article');
    card.className = 'fanvoro-card';
    card.dataset.index = String(idx);
    card.dataset.vimeoId = work.vimeoId;
    card.setAttribute('aria-label', `${work.title} — ${work.category}`);

    card.innerHTML = `
      <div class="fanvoro-media">
        <img
          src="${work.thumbnail}"
          alt="${work.vimeoTitle} — cinematography frame"
          class="fanvoro-img"
          loading="${idx < 3 || idx === worksList.length - 1 ? 'eager' : 'lazy'}"
          draggable="false"
        />
        <div class="fanvoro-video-layer" aria-hidden="true"></div>
        <div class="fanvoro-scrim" aria-hidden="true"></div>
        <button
          type="button"
          class="fanvoro-play-badge"
          aria-label="Play ${work.title}"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
            <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/>
          </svg>
        </button>
        <div class="fanvoro-card-top">
          <span class="fanvoro-card-idx">${work.index}</span>
          <span class="fanvoro-card-runtime">${work.runtime}</span>
        </div>
        <div class="fanvoro-card-bottom">
          <span class="fanvoro-card-cat">${work.category}</span>
          <h4 class="fanvoro-card-title">${work.title}</h4>
        </div>
      </div>
    `;

    card.addEventListener('pointerenter', () => {
      if (fanvoro.isDragging) return;
      fanvoro.hoveredIdx = idx;
      ensureFanvoroLoop();
    });

    card.addEventListener('pointerleave', () => {
      if (fanvoro.hoveredIdx === idx) {
        fanvoro.hoveredIdx = -1;
        ensureFanvoroLoop();
      }
    });

    const playBtn = card.querySelector('.fanvoro-play-badge');
    if (playBtn) {
      playBtn.addEventListener('click', (e) => {
        if (fanvoro.didDrag) return;
        e.stopPropagation();
        openLightbox(idx);
      });
    }

    card.addEventListener('click', () => {
      if (fanvoro.didDrag) return;
      const rel = Math.abs(getSignedOffset(idx, fanvoro.currentPos));
      if (rel < 0.35) {
        openLightbox(idx);
      } else {
        goToIndex(idx);
      }
    });

    track.appendChild(card);

    return {
      el: card,
      img: card.querySelector('.fanvoro-img'),
      videoLayer: card.querySelector('.fanvoro-video-layer'),
      work,
      index: idx,
      hoverLift: 0,
      hoverPart: 0,
      hoverScale: 0
    };
  });

  // Render clickable progress dots for all 7 films
  fanvoro.dots = [];
  if (dotsWrap) {
    worksList.forEach((work, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'fanvoro-dot';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Go to ${work.title}`);
      dot.addEventListener('click', () => goToIndex(idx));
      dotsWrap.appendChild(dot);
      fanvoro.dots.push(dot);
    });
  }

  const single = worksList.length <= 1;
  if (prevBtn) prevBtn.disabled = single;
  if (nextBtn) nextBtn.disabled = single;

  syncActiveCaption(0, false);
  applyFanvoroTransforms();
}

/**
 * Observes when #fanvoro-showcase enters/leaves viewport so Vimeo card previews
 * only stream while the Featured Works arc is visible.
 */
function initShowcaseVisibilityObserver() {
  const showcase = document.getElementById('fanvoro-showcase');
  if (!showcase || typeof IntersectionObserver === 'undefined') {
    fanvoro.inViewport = true;
    scheduleActiveVideoPreview(getWrappedIndex(fanvoro.currentPos));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.some((entry) => entry.isIntersecting);
      if (visible === fanvoro.inViewport) return;
      fanvoro.inViewport = visible;

      if (visible && !fanvoro.isLightboxOpen) {
        scheduleActiveVideoPreview(getWrappedIndex(fanvoro.currentPos));
      } else if (!visible) {
        clearAllCardPreviews();
      }
    },
    { rootMargin: '180px 0px', threshold: 0.05 }
  );

  observer.observe(showcase);
}

/**
 * Binds pointer drag/swipe, momentum flick, horizontal wheel, arrow buttons & keyboard controls.
 */
function initFanvoroInteractions() {
  const viewport = document.getElementById('fanvoro-viewport');
  const prevBtn = document.getElementById('fanvoro-prev');
  const nextBtn = document.getElementById('fanvoro-next');
  const openBtn = document.getElementById('fanvoro-open-btn');

  fanvoro.viewport = viewport;
  fanvoro.track = document.getElementById('fanvoro-track');

  if (prevBtn) prevBtn.addEventListener('click', () => stepGallery(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepGallery(1));
  if (openBtn) {
    openBtn.addEventListener('click', () => {
      openLightbox(getWrappedIndex(fanvoro.currentPos));
    });
  }

  if (viewport) {
    viewport.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      fanvoro.isPointerDown = true;
      fanvoro.isDragging = false;
      fanvoro.didDrag = false;
      fanvoro.hasCapture = false;
      fanvoro.pointerId = e.pointerId;
      fanvoro.dragStartX = e.clientX;
      fanvoro.dragStartY = e.clientY;
      fanvoro.dragLastX = e.clientX;
      fanvoro.dragStartPos = fanvoro.currentPos;
      fanvoro.dragLastTime = performance.now();
      fanvoro.velocity = 0;
    });

    window.addEventListener('pointermove', (e) => {
      if (!fanvoro.isPointerDown) return;
      if (fanvoro.pointerId !== null && e.pointerId !== fanvoro.pointerId) return;

      const dxTotal = e.clientX - fanvoro.dragStartX;
      const dyTotal = e.clientY - fanvoro.dragStartY;

      // Only engage dragging & pointer capture once movement passes the click threshold,
      // so tapping/clicking the center Play icon or any card always delivers native click events!
      if (!fanvoro.isDragging) {
        if (Math.abs(dxTotal) < 8 && Math.abs(dyTotal) < 8) return;
        // If predominantly vertical scroll on touch/trackpad, let the page scroll naturally
        if (Math.abs(dyTotal) > Math.abs(dxTotal) * 1.25) {
          fanvoro.isPointerDown = false;
          fanvoro.pointerId = null;
          return;
        }
        fanvoro.isDragging = true;
        fanvoro.didDrag = true;
        fanvoro.hoveredIdx = -1;
        viewport.classList.add('is-dragging');
        if (!fanvoro.hasCapture) {
          try {
            viewport.setPointerCapture(e.pointerId);
            fanvoro.hasCapture = true;
          } catch {
            // Pointer capture optional
          }
        }
        ensureFanvoroLoop();
      }

      const now = performance.now();
      const dtSec = Math.max(0.008, (now - fanvoro.dragLastTime) / 1000);
      const dxStep = e.clientX - fanvoro.dragLastX;

      const cardW = fanvoro.cards[0]?.el.offsetWidth || 340;
      const pxPerStep = cardW * 0.78;
      let nextPos = fanvoro.dragStartPos - dxTotal / pxPerStep;

      if (!isCircular()) {
        const maxIdx = Math.max(0, worksList.length - 1);
        if (nextPos < 0) nextPos = nextPos * 0.25;
        if (nextPos > maxIdx) nextPos = maxIdx + (nextPos - maxIdx) * 0.25;
      }

      const instVelocity = -(dxStep / pxPerStep) / dtSec;
      fanvoro.velocity = fanvoro.velocity * 0.55 + instVelocity * 0.45;
      fanvoro.currentPos = nextPos;
      fanvoro.targetPos = nextPos;
      fanvoro.dragLastX = e.clientX;
      fanvoro.dragLastTime = now;
    });

    const releaseDrag = (e) => {
      if (!fanvoro.isPointerDown) return;
      if (fanvoro.pointerId !== null && e.pointerId !== undefined && e.pointerId !== fanvoro.pointerId) return;

      const wasDragging = fanvoro.isDragging;
      const pid = fanvoro.pointerId;
      fanvoro.isPointerDown = false;
      fanvoro.isDragging = false;
      fanvoro.pointerId = null;

      if (fanvoro.hasCapture && pid !== null) {
        try {
          viewport.releasePointerCapture(pid);
        } catch {
          // Ignore if already released
        }
        fanvoro.hasCapture = false;
      }

      viewport.classList.remove('is-dragging');

      if (!wasDragging) {
        fanvoro.didDrag = false;
        return;
      }

      // Apply inertia flick projection before snapping cleanly to nearest card
      const projected = fanvoro.currentPos + fanvoro.velocity * 0.16;
      let snapped = Math.round(projected);

      if (!isCircular()) {
        snapped = Math.max(0, Math.min(worksList.length - 1, snapped));
      }

      fanvoro.targetPos = snapped;
      ensureFanvoroLoop();

      // Clear didDrag right after the post-drag click tick
      setTimeout(() => {
        fanvoro.didDrag = false;
      }, 60);
    };

    window.addEventListener('pointerup', releaseDrag);
    window.addEventListener('pointercancel', releaseDrag);

    // Horizontal trackpad wheel spins Fanvoro smoothly without hijacking vertical scroll
    viewport.addEventListener(
      'wheel',
      (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 3) return;
        e.preventDefault();

        const cardW = fanvoro.cards[0]?.el.offsetWidth || 340;
        const deltaSteps = e.deltaX / (cardW * 0.9);
        let nextTarget = fanvoro.targetPos + deltaSteps;

        if (!isCircular()) {
          nextTarget = Math.max(0, Math.min(worksList.length - 1, nextTarget));
        }
        fanvoro.targetPos = nextTarget;
        ensureFanvoroLoop();

        clearTimeout(fanvoro.wheelSnapTimer);
        fanvoro.wheelSnapTimer = setTimeout(() => {
          fanvoro.targetPos = Math.round(fanvoro.targetPos);
          if (!isCircular()) {
            fanvoro.targetPos = Math.max(0, Math.min(worksList.length - 1, fanvoro.targetPos));
          }
          ensureFanvoroLoop();
        }, 140);
      },
      { passive: false }
    );

    // Keyboard navigation when Fanvoro viewport is focused
    viewport.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepGallery(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepGallery(1);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(getWrappedIndex(fanvoro.currentPos));
      }
    });
  }

  // Re-layout arc cleanly on viewport resize
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      applyFanvoroTransforms();
    }, 60);
  });
}

/**
 * Seamless Hero -> Featured Works ScrollTrigger Choreography + Scroll-Driven Fan Unfold.
 */
function initHeroToWorkChoreography() {
  const heroStage = document.getElementById('hero-scroll-stage');
  const heroTitle = document.getElementById('hero-portfolio-title-wrapper');
  const avatarInner = document.getElementById('hero-avatar-inner');
  const middleInner = document.getElementById('middle-image-inner');
  const scrollCue = document.getElementById('hero-scroll-cue');
  const bridgeLine = document.getElementById('works-bridge-line');
  const worksHeader = document.getElementById('works-header');
  const fanvoroShowcase = document.getElementById('fanvoro-showcase');

  if (heroStage) {
    const heroExitTl = gsap.timeline({
      scrollTrigger: {
        trigger: heroStage,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.9,
        invalidateOnRefresh: true
      }
    });

    if (scrollCue) {
      heroExitTl.fromTo(
        scrollCue,
        { opacity: 1, y: 0, xPercent: -50 },
        { opacity: 0, y: 14, xPercent: -50, duration: 0.22, ease: 'power1.out', immediateRender: false },
        0
      );
    }

    if (heroTitle) {
      heroExitTl.fromTo(
        heroTitle,
        { xPercent: -50, yPercent: -50, y: 0, scale: 1, opacity: 1 },
        { xPercent: -50, yPercent: -50, y: -95, scale: 1.07, opacity: 0, duration: 1, ease: 'none', immediateRender: false },
        0
      );
    }

    if (avatarInner) {
      heroExitTl.fromTo(
        avatarInner,
        { y: 0, scale: 1, opacity: 1 },
        { y: -78, scale: 0.88, opacity: 0, duration: 1, ease: 'none', immediateRender: false },
        0
      );
    }

    if (middleInner) {
      heroExitTl.fromTo(
        middleInner,
        { y: 0, rotation: 0, scale: 1, opacity: 1 },
        { y: -80, rotation: -6, scale: 0.9, opacity: 0, duration: 1, ease: 'none', immediateRender: false },
        0
      );
    }
  }

  // Optical vertical hairline draws downward right from hero lens into Featured Works
  if (bridgeLine) {
    gsap.fromTo(
      bridgeLine,
      { scaleY: 0, transformOrigin: 'top center' },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '#work',
          start: 'top 92%',
          end: 'top 42%',
          scrub: 0.7
        }
      }
    );
  }

  // Editorial header glides smoothly upward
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

  // Scroll-Driven Fanvoro Deck Unfold: cards fan open into the curved arc as you scroll in!
  if (fanvoroShowcase) {
    const unfoldObj = { progress: 0.35 };
    fanvoro.unfoldProgress = unfoldObj.progress;
    applyFanvoroTransforms();

    const unfoldTween = gsap.to(unfoldObj, {
      progress: 1,
      ease: 'power2.out',
      onUpdate: () => {
        fanvoro.unfoldProgress = unfoldObj.progress;
        applyFanvoroTransforms();
      },
      scrollTrigger: {
        trigger: fanvoroShowcase,
        start: 'top 95%',
        end: 'top 42%',
        scrub: 0.65
      }
    });
    fanvoro.unfoldTrigger = unfoldTween.scrollTrigger;
  }
}

/**
 * Cinema Screening Lightbox Modal Controls (Full Interactive Vimeo Embed)
 */
function updateLightboxContent() {
  const work = worksList[activeLightboxIndex];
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
  const totalText = String(worksList.length).padStart(2, '0');
  const isLandscape = work.orientation === 'landscape';

  if (counterEl) counterEl.textContent = `${idxText} / ${totalText}`;
  if (formatEl) formatEl.textContent = work.format;
  if (dialogEl) {
    dialogEl.classList.toggle('is-landscape', isLandscape);
    dialogEl.classList.toggle('is-vertical', !isLandscape);
  }
  if (stageEl) {
    stageEl.classList.toggle('is-landscape', isLandscape);
    stageEl.classList.toggle('is-vertical', !isLandscape);
  }
  if (posterEl) {
    posterEl.src = work.thumbnail;
    posterEl.alt = work.vimeoTitle;
  }
  if (iframeEl) {
    iframeEl.src = buildLightboxEmbedUrl(work);
    iframeEl.title = work.vimeoTitle;
  }
  if (metaEl) metaEl.textContent = `${work.category} • ${work.runtime} • ${work.role}`;
  if (titleEl) titleEl.textContent = work.title;
}

function openLightbox(index) {
  const modal = document.getElementById('work-lightbox');
  if (!modal || !worksList[index]) return;

  fanvoro.isLightboxOpen = true;
  clearAllCardPreviews();

  activeLightboxIndex = index;
  updateLightboxContent();

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('lightbox-open');
}

function closeLightbox() {
  const modal = document.getElementById('work-lightbox');
  if (!modal || !modal.classList.contains('is-open')) return;

  const iframeEl = document.getElementById('lightbox-iframe');
  if (iframeEl) {
    // Unload Vimeo player immediately so audio stops cleanly
    iframeEl.src = '';
  }

  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('lightbox-open');

  fanvoro.isLightboxOpen = false;
  if (fanvoro.inViewport) {
    scheduleActiveVideoPreview(getWrappedIndex(fanvoro.currentPos));
  }
}

function initLightbox() {
  const modal = document.getElementById('work-lightbox');
  if (!modal) return;

  const backdrop = document.getElementById('lightbox-backdrop');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (backdrop) backdrop.addEventListener('click', closeLightbox);
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

  const stepLightbox = (dir) => {
    activeLightboxIndex = (activeLightboxIndex + dir + worksList.length) % worksList.length;
    updateLightboxContent();
    goToIndex(activeLightboxIndex);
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
  const scrollToWork = (e) => {
    const workSection = document.getElementById('work');
    if (!workSection) return;
    e.preventDefault();
    workSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const workNavLink = document.querySelector('a.nav-link[href="#work"]');
  const scrollCue = document.getElementById('hero-scroll-cue');
  if (workNavLink) workNavLink.addEventListener('click', scrollToWork);
  if (scrollCue) scrollCue.addEventListener('click', scrollToWork);

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const brandLogo = document.getElementById('brand-logo');
  const backTopBtn = document.getElementById('btn-back-top');
  if (brandLogo) brandLogo.addEventListener('click', scrollToTop);
  if (backTopBtn) backTopBtn.addEventListener('click', scrollToTop);
}

/**
 * Public entry point initializing the seamless Hero Extension & Fanvoro Curved Gallery.
 */
export function initFeaturedWorks() {
  initVimeoMessageBridge();
  initFanvoroInteractions();
  renderFanvoroGallery();
  initShowcaseVisibilityObserver();
  initHeroToWorkChoreography();
  initLightbox();
  initHeaderAndNavigation();
}
