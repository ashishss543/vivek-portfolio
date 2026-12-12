import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WORK_CATEGORIES } from './workCategoriesData.js';

gsap.registerPlugin(ScrollTrigger);

/**
 * Renders the 7 typographic Swiss-editorial Work Category cards (ZERO thumbnails)
 * with colossal hollow outline numbers, bottom-to-top liquid wipe fill on hover,
 * smoothly expanding craft descriptions, bottom tags, and a floating circular cursor follower.
 * Clicking any card navigates directly to its dedicated category page (/work/<category>/).
 */
export function initWorkSection() {
  const portalsWrap = document.getElementById('work-categories-grid');
  if (!portalsWrap) return;

  portalsWrap.innerHTML = '';

  const cardEls = WORK_CATEGORIES.map((cat) => {
    const card = document.createElement('a');
    card.className = 'work-category-card';
    card.href = cat.href;
    card.dataset.category = cat.id;
    card.setAttribute('aria-label', `${cat.name} — ${cat.subtitle}`);

    const count = Array.isArray(cat.items) ? cat.items.length : 0;
    const countLabel = `${count} ${cat.unitLabel || 'films'}`;

    card.innerHTML = `
      <span class="work-card-wipe" aria-hidden="true"></span>
      <span class="work-card-glass-sheen" aria-hidden="true"></span>
      <span class="work-card-glass-glare" aria-hidden="true"></span>
      <span class="work-card-glass-rim" aria-hidden="true"></span>
      <div class="work-card-inner">
        <div class="work-card-num-wrap" aria-hidden="true">
          <span class="work-card-big-num" data-num="${cat.index}">${cat.index}</span>
        </div>

        <div class="work-card-body">
          <div class="work-card-head">
            <h3 class="work-card-title">${cat.name}</h3>
            <p class="work-card-subtitle">${cat.subtitle}</p>
          </div>
          <div class="work-card-footer">
            <span class="work-card-count">${countLabel}</span>
            <span class="work-card-arrow" aria-hidden="true">↗</span>
          </div>
        </div>
      </div>
    `;

    portalsWrap.appendChild(card);
    return card;
  });

  // Floating circular black cursor follower ("View") on fine-pointer hover devices
  const supportsHover = window.matchMedia?.('(hover: hover) and (pointer: fine)')?.matches;
  if (supportsHover) {
    let cursorBadge = document.getElementById('work-cursor-badge');
    if (!cursorBadge) {
      cursorBadge = document.createElement('div');
      cursorBadge.id = 'work-cursor-badge';
      cursorBadge.className = 'work-cursor-badge';
      cursorBadge.setAttribute('aria-hidden', 'true');
      cursorBadge.innerHTML = '<span>View</span>';
      document.body.appendChild(cursorBadge);
    }

    const cursorState = {
      active: false,
      targetX: 0,
      targetY: 0,
      x: 0,
      y: 0,
      scale: 0,
      targetScale: 0,
      lastTx: '',
      lastOp: '',
      glareEl: null,
      glareX: -999,
      glareY: -999,
      glareDirty: false,
      rafId: null
    };

    const tickCursor = () => {
      cursorState.x += (cursorState.targetX - cursorState.x) * 0.2;
      cursorState.y += (cursorState.targetY - cursorState.y) * 0.2;
      cursorState.scale += (cursorState.targetScale - cursorState.scale) * 0.2;

      const nextTx = `translate3d(${cursorState.x.toFixed(1)}px, ${cursorState.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${cursorState.scale.toFixed(3)})`;
      if (cursorState.lastTx !== nextTx) {
        cursorState.lastTx = nextTx;
        cursorBadge.style.transform = nextTx;
      }

      const nextOp = cursorState.scale > 0.04 ? Math.min(1, cursorState.scale * 1.35).toFixed(2) : '0';
      if (cursorState.lastOp !== nextOp) {
        cursorState.lastOp = nextOp;
        cursorBadge.style.opacity = nextOp;
      }

      if (cursorState.glareDirty && cursorState.glareEl) {
        cursorState.glareDirty = false;
        cursorState.glareEl.style.transform = `translate3d(${cursorState.glareX.toFixed(1)}px, ${cursorState.glareY.toFixed(1)}px, 0)`;
      }

      const settled =
        !cursorState.active &&
        cursorState.scale < 0.01 &&
        Math.abs(cursorState.targetX - cursorState.x) < 0.5 &&
        Math.abs(cursorState.targetY - cursorState.y) < 0.5;

      const moving =
        cursorState.glareDirty ||
        Math.abs(cursorState.targetX - cursorState.x) >= 0.4 ||
        Math.abs(cursorState.targetY - cursorState.y) >= 0.4 ||
        Math.abs(cursorState.targetScale - cursorState.scale) >= 0.008;

      if (!settled && moving) {
        cursorState.rafId = requestAnimationFrame(tickCursor);
      } else {
        if (!cursorState.active && cursorState.lastOp !== '0') {
          cursorState.lastOp = '0';
          cursorBadge.style.opacity = '0';
        }
        cursorState.rafId = null;
      }
    };

    const ensureCursorLoop = () => {
      if (!cursorState.rafId) {
        cursorState.rafId = requestAnimationFrame(tickCursor);
      }
    };

    cardEls.forEach((card) => {
      let cachedRect = null;
      const glareEl = card.querySelector('.work-card-glass-glare');
      const queueGlassLight = (e) => {
        if (!glareEl) return;
        if (!cachedRect) cachedRect = card.getBoundingClientRect();
        cursorState.glareEl = glareEl;
        cursorState.glareX = e.clientX - cachedRect.left - 220;
        cursorState.glareY = e.clientY - cachedRect.top - 220;
        cursorState.glareDirty = true;
      };

      card.addEventListener('pointerenter', (e) => {
        if (e.pointerType !== 'mouse') return;
        cachedRect = card.getBoundingClientRect();
        queueGlassLight(e);
        card.classList.add('is-glass-lit');
        if (!cursorState.active) {
          cursorState.x = e.clientX;
          cursorState.y = e.clientY;
        }
        cursorState.targetX = e.clientX;
        cursorState.targetY = e.clientY;
        cursorState.active = true;
        cursorState.targetScale = 1;
        ensureCursorLoop();
      });

      card.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        queueGlassLight(e);
        cursorState.targetX = e.clientX;
        cursorState.targetY = e.clientY;
        ensureCursorLoop();
      });

      card.addEventListener('pointerleave', () => {
        cachedRect = null;
        if (cursorState.glareEl === glareEl) {
          cursorState.glareEl = null;
          cursorState.glareDirty = false;
        }
        card.classList.remove('is-glass-lit');
        cursorState.active = false;
        cursorState.targetScale = 0;
        ensureCursorLoop();
      });
    });

    window.addEventListener(
      'scroll',
      () => {
        if (cursorState.active) {
          cursorState.active = false;
          cursorState.targetScale = 0;
          ensureCursorLoop();
        }
      },
      { passive: true }
    );
  }

  // Clean scroll-in entrance for Work header & 4 typographic category cards
  const workHeader = document.getElementById('work-archive-header');
  if (workHeader) {
    gsap.fromTo(
      workHeader.children,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.78,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: workHeader,
          start: 'top 90%',
          once: true
        }
      }
    );
  }

  if (cardEls.length > 0) {
    cardEls.forEach((c) => c.classList.add('is-entering'));
    gsap.fromTo(
      cardEls,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.62,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        onComplete: () => {
          cardEls.forEach((c) => c.classList.remove('is-entering'));
        },
        scrollTrigger: {
          trigger: portalsWrap,
          start: 'top 96%',
          once: true
        }
      }
    );
  }
}
