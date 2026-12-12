import './style.css';
import gsap from 'gsap';
import { WORK_CATEGORIES } from './workCategoriesData.js';
import {
  initSmoothScroll,
  pauseSmoothScroll,
  resumeSmoothScroll
} from './smoothScroll.js';

function buildLightboxEmbedUrl(work) {
  return `${work.embedBase}&autoplay=1&loop=1&playsinline=1&dnt=1&badge=0`;
}

function initCategoryPage() {
  const root = document.getElementById('category-page-root');
  if (!root) return;

  initSmoothScroll();

  const slug = document.body.dataset.workCategory || 'events';
  const catIdx = Math.max(0, WORK_CATEGORIES.findIndex((c) => c.id === slug));
  const category = WORK_CATEGORIES[catIdx];
  const nextCategory = WORK_CATEGORIES[(catIdx + 1) % WORK_CATEGORIES.length];
  const prevCategory = WORK_CATEGORIES[(catIdx - 1 + WORK_CATEGORIES.length) % WORK_CATEGORIES.length];

  document.title = `${category.name} — VIVEK Cinematographer Portfolio`;

  root.innerHTML = `
    <!-- FLOATING HEADER / NAVIGATION -->
    <header class="site-header" id="site-header">
      <div class="header-inner">
        <a href="/" class="brand-logo" aria-label="Vivek Films Portfolio Home">
          <img
            src="/assets/vivek-films-header-logo.png"
            alt="VS Vivek Films"
            class="brand-logo-img"
            width="560"
            height="431"
            decoding="async"
            draggable="false"
          />
        </a>
        <nav class="main-nav" aria-label="Main Navigation">
          <ul class="nav-list">
            <li class="nav-item">
              <a href="/#work" class="nav-link is-current">
                <span class="link-label">WORK</span>
              </a>
            </li>
            <li class="nav-separator" aria-hidden="true">/</li>
            <li class="nav-item">
              <a href="/#about" class="nav-link">
                <span class="link-label">ABOUT</span>
              </a>
            </li>
            <li class="nav-separator" aria-hidden="true">/</li>
            <li class="nav-item">
              <a href="/#contact" class="nav-link">
                <span class="link-label">CONTACT</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>

    <main class="category-page-main">
      <div class="works-container">

        <!-- Category Top Breadcrumb & Editorial Hero -->
        <header class="category-hero" id="category-hero">
          <div class="category-breadcrumb-row">
            <a href="/#work" class="category-back-link">
              <span aria-hidden="true">←</span>
              <span>Work</span>
            </a>
          </div>

          <h1 class="category-hero-title">${category.name}</h1>
          <p class="category-hero-tagline">${category.tagline}</p>

          <!-- Direct Switcher Between Dedicated Category Pages -->
          <nav class="category-page-nav" aria-label="Switch work category">
            ${WORK_CATEGORIES.map(
              (c) => `
              <a
                href="${c.href}"
                class="work-cat-tab ${c.id === category.id ? 'is-active' : ''}"
                ${c.id === category.id ? 'aria-current="page"' : ''}
              >
                <span class="work-cat-tab-idx">${c.index}</span>
                <span class="work-cat-tab-label">${c.name}</span>
              </a>
            `
            ).join('')}
          </nav>

          ${
            Array.isArray(category.groups) && category.groups.length > 1
              ? `<nav class="category-subnav" aria-label="Jump to section">
                  ${category.groups
                    .map(
                      (g, gi) => `
                    <a href="#group-${g.id}" class="category-subnav-link">
                      <span class="category-subnav-idx">${String(gi + 1).padStart(2, '0')}</span>
                      <span>${g.name}</span>
                      <span class="category-subnav-count">(${g.items.length})</span>
                    </a>
                  `
                    )
                    .join('')}
                </nav>`
              : ''
          }
        </header>

        <!-- Dedicated Category Works Gallery -->
        <section class="category-gallery-section" id="category-gallery-section" aria-label="${category.name} Works">
          <div class="category-works-grid" id="category-works-grid"></div>
        </section>

        <!-- Next / Previous Category Bar -->
        <nav class="category-pagination" aria-label="Adjacent work categories">
          <a href="${prevCategory.href}" class="category-page-jump is-prev">
            <span class="category-jump-eyebrow">← Previous</span>
            <span class="category-jump-name">${prevCategory.name}</span>
          </a>
          <a href="${nextCategory.href}" class="category-page-jump is-next">
            <span class="category-jump-eyebrow">Next →</span>
            <span class="category-jump-name">${nextCategory.name}</span>
          </a>
        </nav>

        <!-- Closing Credit Bar -->
        <footer class="works-outro-bar">
          <span class="outro-credit">VS Films — Mumbai</span>
          <a href="/#work" class="btn-back-top">
            <span aria-hidden="true">←</span>
            <span>Back to Work</span>
          </a>
        </footer>
      </div>
    </main>

    <!-- FULL-SCREEN BORDERLESS CINEMA SCREENING OVERLAY -->
    <div class="work-lightbox" id="work-lightbox" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="lightbox-title">
      <div class="lightbox-backdrop" id="lightbox-backdrop"></div>
      <div class="lightbox-dialog" id="lightbox-dialog">
        <div class="lightbox-topbar">
          <span class="lightbox-counter" id="lightbox-counter">01 / 03</span>
          <button type="button" class="lightbox-close" id="lightbox-close" aria-label="Close screening view">✕</button>
        </div>

        <div class="lightbox-stage is-landscape" id="lightbox-stage">
          <img
            id="lightbox-poster"
            class="lightbox-poster"
            alt=""
            aria-hidden="true"
            draggable="false"
          />
          <iframe
            id="lightbox-iframe"
            class="lightbox-iframe"
            src="about:blank"
            frameborder="0"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            title="Film Player"
            allowfullscreen
          ></iframe>
        </div>

        <div class="lightbox-details">
          <div class="lightbox-details-main">
            <span class="lightbox-meta" id="lightbox-meta"></span>
            <h3 class="lightbox-title" id="lightbox-title"></h3>
          </div>
          <div class="lightbox-nav">
            <button type="button" class="lightbox-nav-btn" id="lightbox-prev" aria-label="Previous work">← Prev</button>
            <button type="button" class="lightbox-nav-btn" id="lightbox-next" aria-label="Next work">Next →</button>
          </div>
        </div>
      </div>
    </div>
  `;

  // Populate only this category's works (supports grouped subsections or single flat gallery)
  const gallerySection = document.getElementById('category-gallery-section');
  const defaultGrid = document.getElementById('category-works-grid');
  const items = category.items;
  let activeIndex = 0;

  const isVerticalList = (list) => {
    const verticalCount = list.filter((it) => it.orientation === 'vertical').length;
    return list.length >= 1 && verticalCount >= Math.ceil(list.length * 0.75);
  };

  const renderCardInto = (gridEl, item, globalIdx, localIdx, verticalWall, listLength) => {
    const card = document.createElement('article');
    const leadClass = !verticalWall && localIdx === 0 && listLength % 2 === 1 ? 'is-lead' : '';
    const wideClass = item.wideInGrid ? 'is-wide-feature' : '';
    card.className = `category-work-card ${leadClass} ${wideClass}`.trim();
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute(
      'aria-label',
      `${item.title} — ${item.groupName || category.name}. ${item.type === 'video' ? 'Click to watch film.' : 'Click to inspect frame.'}`
    );

    const isVideo = item.type === 'video' && Boolean(item.vimeoId);
    const hasThumb = typeof item.thumbnail === 'string' && item.thumbnail.length > 0;
    const cardThumb =
      hasThumb && !item.wideInGrid && verticalWall && item.thumbnail.includes('-d_1280')
        ? item.thumbnail.replace('-d_1280', '-d_640')
        : item.thumbnail;

    card.innerHTML = `
      <div class="category-work-media ${hasThumb ? '' : 'is-no-thumb'}">
        ${
          hasThumb
            ? `<img
                src="${cardThumb}"
                alt="${item.vimeoTitle || item.title}"
                class="work-item-img"
                loading="${globalIdx < 4 ? 'eager' : 'lazy'}"
                decoding="async"
                draggable="false"
              />`
            : ''
        }
        <div class="work-item-scrim" aria-hidden="true"></div>
        ${
          isVideo
            ? `<div class="work-item-play ${hasThumb ? '' : 'is-always-visible'}" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/>
                </svg>
              </div>`
            : `<div class="work-item-play is-inspect" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                </svg>
              </div>`
        }
        <div class="category-work-overlay">
          <h2 class="category-work-title">${item.title}</h2>
        </div>
      </div>
    `;

    card.addEventListener('click', () => openLightbox(globalIdx));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(globalIdx);
      }
    });

    gridEl.appendChild(card);
    return card;
  };

  const renderedCards = [];

  if (Array.isArray(category.groups) && category.groups.length > 0 && gallerySection) {
    gallerySection.innerHTML = '';
    let globalCursor = 0;

    category.groups.forEach((group, groupIdx) => {
      const groupItems = group.items || [];
      if (groupItems.length === 0) return;

      const block = document.createElement('div');
      block.className = 'category-group-block';
      block.id = `group-${group.id}`;

      const unit = groupItems.length === 1 ? 'film' : 'films';
      const numLabel = String(groupIdx + 1).padStart(2, '0');
      block.innerHTML = `
        <div class="category-group-header">
          <div class="category-group-title-wrap">
            <span class="category-group-index">${numLabel}</span>
            <h2 class="category-group-title">${group.name}</h2>
          </div>
          <span class="category-group-count">${groupItems.length} ${unit}</span>
        </div>
        <div class="category-works-grid"></div>
      `;

      const groupGrid = block.querySelector('.category-works-grid');
      const verticalWall = isVerticalList(groupItems);
      if (verticalWall) {
        groupGrid.classList.add('is-vertical-grid');
        if (groupItems.length === 3) {
          groupGrid.classList.add('is-cols-3');
        } else if (groupItems.length === 2) {
          groupGrid.classList.add('is-cols-2');
        } else if (groupItems.length === 1) {
          groupGrid.classList.add('is-cols-1');
        }
      }

      groupItems.forEach((item, localIdx) => {
        const card = renderCardInto(groupGrid, item, globalCursor, localIdx, verticalWall, groupItems.length);
        renderedCards.push(card);
        globalCursor += 1;
      });

      gallerySection.appendChild(block);
    });
  } else if (defaultGrid) {
    const verticalWall = isVerticalList(items);
    if (verticalWall) {
      defaultGrid.classList.add('is-vertical-grid');
      if (items.length === 3) {
        defaultGrid.classList.add('is-cols-3');
      } else if (items.length === 2) {
        defaultGrid.classList.add('is-cols-2');
      } else if (items.length === 1) {
        defaultGrid.classList.add('is-cols-1');
      }
    }
    items.forEach((item, idx) => {
      const card = renderCardInto(defaultGrid, item, idx, idx, verticalWall, items.length);
      renderedCards.push(card);
    });
  }

  // Full-Screen Borderless Screening Overlay Logic
  const modal = document.getElementById('work-lightbox');
  const backdrop = document.getElementById('lightbox-backdrop');
  const dialog = document.getElementById('lightbox-dialog');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const counterEl = document.getElementById('lightbox-counter');
  const stageEl = document.getElementById('lightbox-stage');
  const posterEl = document.getElementById('lightbox-poster');
  const iframeEl = document.getElementById('lightbox-iframe');
  const metaEl = document.getElementById('lightbox-meta');
  const titleEl = document.getElementById('lightbox-title');

  let isLightboxOpen = false;

  function updateLightbox() {
    const work = items[activeIndex];
    if (!work) return;

    const isLandscape = work.orientation === 'landscape';
    const isStill = work.type === 'still' || !work.embedBase;

    counterEl.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
    stageEl.classList.toggle('is-landscape', isLandscape);
    stageEl.classList.toggle('is-vertical', !isLandscape);
    stageEl.classList.toggle('is-still', isStill);

    if (work.thumbnail) {
      posterEl.style.display = '';
      posterEl.src = work.thumbnail;
      posterEl.alt = work.vimeoTitle || work.title;
    } else {
      posterEl.style.display = 'none';
      posterEl.removeAttribute('src');
      posterEl.alt = '';
    }

    if (isStill) {
      iframeEl.src = 'about:blank';
      iframeEl.style.display = 'none';
    } else {
      iframeEl.style.display = 'block';
      iframeEl.src = buildLightboxEmbedUrl(work);
      iframeEl.title = work.vimeoTitle || work.title;
    }

    const labelPrefix = work.groupName ? `${category.name} / ${work.groupName}` : category.name;
    metaEl.textContent = work.runtime ? `${labelPrefix} • ${work.runtime}` : labelPrefix;
    titleEl.textContent = work.title;
  }

  function openLightbox(idx) {
    activeIndex = idx;
    isLightboxOpen = true;
    updateLightbox();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    pauseSmoothScroll();
  }

  function closeLightbox() {
    if (!isLightboxOpen) return;
    isLightboxOpen = false;
    iframeEl.src = 'about:blank';
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    resumeSmoothScroll();
  }

  function stepLightbox(dir) {
    activeIndex = (activeIndex + dir + items.length) % items.length;
    updateLightbox();
  }

  backdrop?.addEventListener('click', closeLightbox);
  dialog?.addEventListener('click', (e) => {
    if (e.target === dialog) closeLightbox();
  });
  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => stepLightbox(-1));
  nextBtn?.addEventListener('click', () => stepLightbox(1));

  window.addEventListener('keydown', (e) => {
    if (!isLightboxOpen) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') stepLightbox(-1);
    else if (e.key === 'ArrowRight') stepLightbox(1);
  });

  // Vimeo ready -> autoplay + seamless loop guard (prevents "More from..." end-screen overlay)
  let lastLoopSeek = 0;
  window.addEventListener('message', (event) => {
    if (event.origin !== 'https://player.vimeo.com' || !isLightboxOpen) return;
    let payload = event.data;
    if (typeof payload === 'string') {
      try {
        payload = JSON.parse(payload);
      } catch {
        return;
      }
    }
    if (!payload || typeof payload !== 'object' || iframeEl.contentWindow !== event.source) return;

    const post = (method, value) => {
      iframeEl.contentWindow?.postMessage(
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
      if (dur > 1.5 && sec > 0.5 && dur - sec <= 0.2 && now - lastLoopSeek > 800) {
        lastLoopSeek = now;
        post('setCurrentTime', 0);
        post('play');
      }
    } else if (payload.event === 'ended' || payload.event === 'finish') {
      lastLoopSeek = performance.now();
      post('setCurrentTime', 0);
      post('play');
    }
  });

  // Smooth GSAP entrance for the category page
  const hero = document.getElementById('category-hero');
  if (hero) {
    gsap.fromTo(
      hero.children,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.75, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
  }
  if (renderedCards.length > 0) {
    gsap.fromTo(
      renderedCards.slice(0, 12),
      { opacity: 0, y: 26 },
      { opacity: 1, y: 0, duration: 0.68, delay: 0.14, stagger: 0.06, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCategoryPage);
} else {
  initCategoryPage();
}
