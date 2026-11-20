/**
 * Netflix-Style Colossal PORTFOLIO + Framer METABALLTEXT Interactive Effect
 * Features:
 * - Exact colossal Netflix-arched PORTFOLIO wordmark (~92vw, Impact archetype, 13% bottom arc)
 * - Synced with site text color (#FFF3E5 via --color-text-primary)
 * - Proximity-based organic scaling & magnetic liquid pull per letter
 * - Real-time viscous metaball merging via dynamic SVG feGaussianBlur + feColorMatrix filter
 * - Smooth per-letter hover color transition (#FFF3E5 -> warm luminous coral-peach)
 * - Frame-rate-independent spring physics with zero idle CPU usage when at rest
 */

let resizeHandler = null;
let pointerMoveHandler = null;
let pointerLeaveHandler = null;
let blurHandler = null;
let rafId = null;

// Live scene state shared across frames
const scene = {
  canvas: null,
  ctx: null,
  blurNode: null,
  matrixNode: null,
  dpr: 1,
  vw: 0,
  vh: 0,
  totalWidth: 0,
  totalHeight: 0,
  textWidth: 0,
  outGlyphHeight: 0,
  padX: 0,
  padY: 0,
  baseColor: '#FFF3E5',
  hoverColor: '#FF9E85',
  letters: [],
  // Pointer & liquid metaball orb state (canvas-local CSS px)
  pointerActive: false,
  pointerX: 0,
  pointerY: 0,
  orbX: 0,
  orbY: 0,
  orbStrength: 0,
  gooMix: 0,
  filterActive: false,
  lastTime: 0
};

/**
 * Finds the horizontal pixel spans [startCol, endCol] of each letter in the warped word canvas.
 */
function detectLetterSpans(warpedCanvas, expectedCount, measureFallback) {
  const w = warpedCanvas.width;
  const h = warpedCanvas.height;
  const ctx = warpedCanvas.getContext('2d', { willReadFrequently: true });
  const data = ctx.getImageData(0, 0, w, h).data;

  const spans = [];
  let inGlyph = false;
  let startX = 0;

  for (let x = 0; x < w; x++) {
    let hasPixel = false;
    for (let y = 0; y < h; y++) {
      if (data[(y * w + x) * 4 + 3] > 18) {
        hasPixel = true;
        break;
      }
    }
    if (hasPixel && !inGlyph) {
      inGlyph = true;
      startX = x;
    } else if (!hasPixel && inGlyph) {
      inGlyph = false;
      spans.push([startX, x - 1]);
    }
  }
  if (inGlyph) {
    spans.push([startX, w - 1]);
  }

  if (spans.length === expectedCount) {
    return spans;
  }

  return measureFallback();
}

/**
 * Builds the 9 pre-warped Netflix-arched high-DPI letter sprites (base + hover-tinted).
 */
export function renderNetflixPortfolioText() {
  const canvas = document.getElementById('hero-portfolio-canvas');
  if (!canvas) return;

  scene.canvas = canvas;
  scene.ctx = canvas.getContext('2d');
  scene.blurNode = document.getElementById('metaball-blur');
  scene.matrixNode = document.getElementById('metaball-matrix');

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  scene.dpr = dpr;
  scene.vw = vw;
  scene.vh = vh;

  const text = 'PORTFOLIO';
  const cssColor = getComputedStyle(document.documentElement)
    .getPropertyValue('--color-text-primary')
    .trim();
  const baseColor = cssColor || '#FFF3E5';
  const hoverColor = '#FF9E85';
  scene.baseColor = baseColor;
  scene.hoverColor = hoverColor;

  const depth = 0.13; // Exact Netflix bottom arc curvature (13%)
  const fontFamily = 'Impact, "Bebas Neue", -apple-system, sans-serif';

  // Measure at reference size to fit ~92% viewport width cleanly
  const measureCanvas = document.createElement('canvas');
  const measureCtx = measureCanvas.getContext('2d');
  const refSize = 200;
  measureCtx.font = `${refSize}px ${fontFamily}`;
  measureCtx.letterSpacing = `${Math.round(refSize * 0.022)}px`;
  const refMetrics = measureCtx.measureText(text);

  const targetWidth = vw * 0.92;
  const fontSize = Math.max(44, refSize * (targetWidth / refMetrics.width));
  const letterSpacing = Math.round(fontSize * 0.022);

  // 1. Render crisp un-warped word onto offscreen canvas
  const offCanvas = document.createElement('canvas');
  const offCtx = offCanvas.getContext('2d');
  offCtx.font = `${fontSize}px ${fontFamily}`;
  offCtx.letterSpacing = `${letterSpacing}px`;
  const metrics = offCtx.measureText(text);

  const textWidth = metrics.width;
  const ascent = metrics.actualBoundingBoxAscent || fontSize * 0.8;
  const descent = metrics.actualBoundingBoxDescent || fontSize * 0.05;
  const glyphHeight = ascent + descent;

  const rawPad = Math.ceil(fontSize * 0.04);
  offCanvas.width = Math.ceil((textWidth + rawPad * 2) * dpr);
  offCanvas.height = Math.ceil((glyphHeight + rawPad * 2) * dpr);

  offCtx.scale(dpr, dpr);
  offCtx.font = `${fontSize}px ${fontFamily}`;
  offCtx.letterSpacing = `${letterSpacing}px`;
  offCtx.fillStyle = baseColor;
  offCtx.textBaseline = 'alphabetic';
  offCtx.fillText(text, rawPad, rawPad + ascent);

  // Match bold colossal poster proportions (~0.285 height/width, capped at 56vh)
  const desiredHeight = Math.min(textWidth * 0.285, vh * 0.56);
  const verticalStretch = Math.max(1.0, desiredHeight / glyphHeight);
  const outGlyphHeight = glyphHeight * verticalStretch;

  // 2. Render full Netflix-arched warped word onto intermediate high-DPI canvas
  const spanW = Math.ceil(textWidth);
  const warpedWord = document.createElement('canvas');
  warpedWord.width = Math.ceil(spanW * dpr);
  warpedWord.height = Math.ceil(outGlyphHeight * dpr);
  const wCtx = warpedWord.getContext('2d');
  wCtx.scale(dpr, dpr);

  for (let i = 0; i < spanW; i++) {
    const srcX = rawPad + i;
    const normX = ((i / spanW) - 0.5) * 2;
    const arcScale = 1.0 - (1.0 - normX * normX) * depth;
    const colHeight = outGlyphHeight * arcScale;

    wCtx.drawImage(
      offCanvas,
      srcX * dpr, rawPad * dpr, 1 * dpr, glyphHeight * dpr,
      i, 0, 1, colHeight
    );
  }

  // 3. Slice exact per-letter warped glyphs (with safe measureText fallback)
  const fallbackSpans = () => {
    const spans = [];
    const mCtx = offCanvas.getContext('2d');
    mCtx.font = `${fontSize}px ${fontFamily}`;
    mCtx.letterSpacing = `${letterSpacing}px`;
    for (let i = 0; i < text.length; i++) {
      const leftPx = i === 0 ? 0 : mCtx.measureText(text.slice(0, i)).width;
      const rightPx = mCtx.measureText(text.slice(0, i + 1)).width;
      spans.push([
        Math.max(0, Math.floor(leftPx * dpr)),
        Math.min(warpedWord.width - 1, Math.ceil(rightPx * dpr))
      ]);
    }
    return spans;
  };

  const pixelSpans = detectLetterSpans(warpedWord, text.length, fallbackSpans);

  // Generous transparent bleed padding around visible canvas so expanding metaballs never clip
  const padX = Math.max(16, Math.round((vw - spanW) / 2));
  const padY = Math.max(28, Math.round(outGlyphHeight * 0.26));
  const totalWidth = Math.ceil(spanW + padX * 2);
  const totalHeight = Math.ceil(outGlyphHeight + padY * 2);

  scene.textWidth = spanW;
  scene.outGlyphHeight = outGlyphHeight;
  scene.padX = padX;
  scene.padY = padY;
  scene.totalWidth = totalWidth;
  scene.totalHeight = totalHeight;

  canvas.width = Math.round(totalWidth * dpr);
  canvas.height = Math.round(totalHeight * dpr);
  canvas.style.width = `${totalWidth}px`;
  canvas.style.height = `${totalHeight}px`;

  // Preserve spring state across minor resizes where letter count matches
  const prevLetters = scene.letters;
  scene.letters = pixelSpans.map(([pxStart, pxEnd], idx) => {
    const cropX = Math.max(0, pxStart - Math.ceil(2 * dpr));
    const cropRight = Math.min(warpedWord.width, pxEnd + Math.ceil(2 * dpr));
    const cropW = Math.max(1, cropRight - cropX);
    const cropH = warpedWord.height;

    const baseSprite = document.createElement('canvas');
    baseSprite.width = cropW;
    baseSprite.height = cropH;
    const bCtx = baseSprite.getContext('2d');
    bCtx.drawImage(warpedWord, cropX, 0, cropW, cropH, 0, 0, cropW, cropH);

    // Create smoothly hover-tinted sprite in coral-peach highlight
    const hoverSprite = document.createElement('canvas');
    hoverSprite.width = cropW;
    hoverSprite.height = cropH;
    const hCtx = hoverSprite.getContext('2d');
    hCtx.drawImage(baseSprite, 0, 0);
    hCtx.globalCompositeOperation = 'source-in';
    hCtx.fillStyle = hoverColor;
    hCtx.fillRect(0, 0, cropW, cropH);

    const cssW = cropW / dpr;
    const cssH = cropH / dpr;
    const homeX = padX + cropX / dpr;
    const homeY = padY;
    const prev = prevLetters[idx];

    return {
      char: text[idx],
      baseSprite,
      hoverSprite,
      w: cssW,
      h: cssH,
      homeX,
      homeY,
      homeCx: homeX + cssW * 0.5,
      homeCy: homeY + cssH * 0.5,
      scaleX: prev ? prev.scaleX : 1,
      scaleY: prev ? prev.scaleY : 1,
      vScaleX: prev ? prev.vScaleX : 0,
      vScaleY: prev ? prev.vScaleY : 0,
      offsetX: prev ? prev.offsetX : 0,
      offsetY: prev ? prev.offsetY : 0,
      vOffsetX: prev ? prev.vOffsetX : 0,
      vOffsetY: prev ? prev.vOffsetY : 0,
      hoverMix: prev ? prev.hoverMix : 0
    };
  });

  drawFrame();
}

/**
 * Updates the dynamic SVG gooey metaball filter parameters cleanly from 0 (crisp rest) to 1 (molten liquid).
 */
function updateGooFilter(gooMix) {
  const { canvas, blurNode, matrixNode, vw } = scene;
  if (!canvas || !blurNode || !matrixNode) return;

  if (gooMix <= 0.005) {
    if (scene.filterActive) {
      blurNode.setAttribute('stdDeviation', '0');
      matrixNode.setAttribute('values', '1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0');
      canvas.style.filter = 'none';
      scene.filterActive = false;
    }
    return;
  }

  const maxBlur = Math.min(Math.max(vw * 0.0052, 3.5), 7.8);
  const stdDev = (maxBlur * gooMix).toFixed(2);
  const alphaSlope = (1 + 20 * gooMix).toFixed(2);
  const alphaOffset = (-9 * gooMix).toFixed(2);

  blurNode.setAttribute('stdDeviation', stdDev);
  matrixNode.setAttribute(
    'values',
    `1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${alphaSlope} ${alphaOffset}`
  );

  if (!scene.filterActive) {
    canvas.style.filter = 'url(#metaball-goo)';
    scene.filterActive = true;
  }
}

/**
 * Renders one frame of the 9 metaball-reactive letters + optional molten cursor droplet.
 */
function drawFrame() {
  const { ctx, dpr, totalWidth, totalHeight, letters, orbStrength, orbX, orbY, outGlyphHeight, hoverColor } = scene;
  if (!ctx) return;

  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, totalWidth, totalHeight);

  // Draw letters sorted so the most hovered/expanded letters sit cleanly on top during overlap
  const ordered = letters.slice().sort((a, b) => a.hoverMix - b.hoverMix);

  for (let i = 0; i < ordered.length; i++) {
    const l = ordered[i];
    const cx = l.homeCx + l.offsetX;
    const cy = l.homeCy + l.offsetY;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(l.scaleX, l.scaleY);

    // Base #FFF3E5 letter sprite
    ctx.globalAlpha = 1;
    ctx.drawImage(l.baseSprite, -l.w * 0.5, -l.h * 0.5, l.w, l.h);

    // Smooth hover color transition overlay
    if (l.hoverMix > 0.008) {
      ctx.globalAlpha = Math.min(1, l.hoverMix);
      ctx.drawImage(l.hoverSprite, -l.w * 0.5, -l.h * 0.5, l.w, l.h);
    }

    ctx.restore();
  }

  // Subtle molten metaball cursor droplet that fuses with letter contours on proximity
  if (orbStrength > 0.02) {
    const r = Math.max(10, outGlyphHeight * 0.115 * orbStrength);
    ctx.save();
    ctx.globalAlpha = Math.min(1, orbStrength * 1.15);
    ctx.fillStyle = hoverColor;
    ctx.beginPath();
    ctx.arc(orbX, orbY, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Frame-rate-independent spring animation loop for MetaballText physics.
 */
function tick(now) {
  const dt = scene.lastTime ? Math.min((now - scene.lastTime) / 1000, 0.05) : 1 / 60;
  scene.lastTime = now;

  const { letters, pointerActive, pointerX, pointerY, textWidth, outGlyphHeight, padY } = scene;
  const radius = Math.max(textWidth * 0.175, 130);
  const twoR2 = 2 * radius * radius;
  const bandCenterY = padY + outGlyphHeight * 0.5;
  const bandRadiusY = outGlyphHeight * 0.92;

  let bandInf = 0;
  if (pointerActive) {
    const dyBand = pointerY - bandCenterY;
    bandInf = Math.exp(-(dyBand * dyBand) / (2 * bandRadiusY * bandRadiusY));
  }

  const stiffness = 140;
  const damping = 14.5;
  const easeRate = 1 - Math.exp(-10 * dt);

  let maxInf = 0;
  let totalEnergy = 0;

  for (let i = 0; i < letters.length; i++) {
    const l = letters[i];

    let targetScaleX = 1;
    let targetScaleY = 1;
    let targetOffsetX = 0;
    let targetOffsetY = 0;
    let targetHover = 0;

    if (pointerActive && bandInf > 0.01) {
      const dx = pointerX - l.homeCx;
      const dy = pointerY - l.homeCy;
      const dist2 = dx * dx + dy * dy;
      const inf = Math.exp(-dist2 / twoR2) * bandInf;

      if (inf > maxInf) maxInf = inf;

      // Proximity-based fluid expansion & magnetic viscous pull
      targetScaleX = 1 + inf * 0.28;
      targetScaleY = 1 + inf * 0.22;
      targetOffsetX = dx * inf * 0.22;
      targetOffsetY = dy * inf * 0.15;
      targetHover = Math.min(1, inf * 1.35);
    }

    // Spring-damped integration
    l.vScaleX += ((targetScaleX - l.scaleX) * stiffness - l.vScaleX * damping) * dt;
    l.vScaleY += ((targetScaleY - l.scaleY) * stiffness - l.vScaleY * damping) * dt;
    l.vOffsetX += ((targetOffsetX - l.offsetX) * stiffness - l.vOffsetX * damping) * dt;
    l.vOffsetY += ((targetOffsetY - l.offsetY) * stiffness - l.vOffsetY * damping) * dt;

    l.scaleX += l.vScaleX * dt;
    l.scaleY += l.vScaleY * dt;
    l.offsetX += l.vOffsetX * dt;
    l.offsetY += l.vOffsetY * dt;
    l.hoverMix += (targetHover - l.hoverMix) * easeRate;

    totalEnergy +=
      Math.abs(l.scaleX - 1) +
      Math.abs(l.scaleY - 1) +
      Math.abs(l.vScaleX) * 0.1 +
      Math.abs(l.vScaleY) * 0.1 +
      Math.abs(l.offsetX) * 0.01 +
      Math.abs(l.offsetY) * 0.01 +
      Math.abs(l.vOffsetX) * 0.005 +
      Math.abs(l.vOffsetY) * 0.005 +
      l.hoverMix;
  }

  // Smooth liquid metaball orb tracking (only activates right over the text contour)
  const targetOrb = pointerActive && maxInf > 0.22 ? Math.min(1, (maxInf - 0.22) / 0.55) : 0;
  const orbEase = 1 - Math.exp(-16 * dt);
  scene.orbX += (pointerX - scene.orbX) * orbEase;
  scene.orbY += (pointerY - scene.orbY) * orbEase;
  scene.orbStrength += (targetOrb - scene.orbStrength) * easeRate;

  // Smooth global gooey threshold ramp (0 at rest -> 1 on strong overlap/proximity)
  const activeDisplacement = letters.reduce((acc, l) => Math.max(acc, Math.abs(l.scaleX - 1) / 0.22), 0);
  const targetGoo = Math.min(1, Math.max(maxInf * 1.25, activeDisplacement));
  scene.gooMix += (targetGoo - scene.gooMix) * easeRate;

  updateGooFilter(scene.gooMix);
  drawFrame();

  // Keep running while pointer is active or liquid physics are still settling
  if (pointerActive || totalEnergy > 0.008 || scene.gooMix > 0.006 || scene.orbStrength > 0.006) {
    rafId = requestAnimationFrame(tick);
  } else {
    // Snap cleanly to razor-sharp rest state and pause loop (0% idle CPU)
    for (let i = 0; i < letters.length; i++) {
      const l = letters[i];
      l.scaleX = 1;
      l.scaleY = 1;
      l.vScaleX = 0;
      l.vScaleY = 0;
      l.offsetX = 0;
      l.offsetY = 0;
      l.vOffsetX = 0;
      l.vOffsetY = 0;
      l.hoverMix = 0;
    }
    scene.gooMix = 0;
    scene.orbStrength = 0;
    updateGooFilter(0);
    drawFrame();
    rafId = null;
    scene.lastTime = 0;
  }
}

function ensureLoopRunning() {
  if (!rafId) {
    scene.lastTime = performance.now();
    rafId = requestAnimationFrame(tick);
  }
}

/**
 * Initializes the colossal Netflix-style PORTFOLIO text with Framer MetaballText interactivity.
 */
export function initNetflixPortfolioText() {
  renderNetflixPortfolioText();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      renderNetflixPortfolioText();
    });
  }

  if (!pointerMoveHandler) {
    pointerMoveHandler = (e) => {
      const canvas = scene.canvas;
      if (!canvas) return;

      // Deactivate metaball filter when scrolled past hero or inside the film lightbox
      if (
        window.scrollY > window.innerHeight * 0.55 ||
        document.body.classList.contains('lightbox-open')
      ) {
        if (scene.pointerActive) {
          scene.pointerActive = false;
          ensureLoopRunning();
        }
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;

      // Check whether pointer is near the actual PORTFOLIO glyph bounds
      const hitPadX = Math.max(36, scene.padX);
      const hitPadY = 44;
      const isNear =
        localX >= scene.padX - hitPadX &&
        localX <= scene.padX + scene.textWidth + hitPadX &&
        localY >= scene.padY - hitPadY &&
        localY <= scene.padY + scene.outGlyphHeight + hitPadY;

      if (isNear) {
        if (!scene.pointerActive) {
          scene.orbX = localX;
          scene.orbY = localY;
        }
        scene.pointerActive = true;
        scene.pointerX = localX;
        scene.pointerY = localY;
        ensureLoopRunning();
      } else if (scene.pointerActive) {
        scene.pointerActive = false;
        ensureLoopRunning();
      }
    };

    pointerLeaveHandler = () => {
      if (scene.pointerActive) {
        scene.pointerActive = false;
        ensureLoopRunning();
      }
    };

    blurHandler = () => {
      if (scene.pointerActive) {
        scene.pointerActive = false;
        ensureLoopRunning();
      }
    };

    window.addEventListener('pointermove', pointerMoveHandler, { passive: true });
    document.addEventListener('pointerleave', pointerLeaveHandler);
    window.addEventListener('blur', blurHandler);
  }

  if (!resizeHandler) {
    let resizeTimer = null;
    resizeHandler = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        renderNetflixPortfolioText();
      }, 60);
    };
    window.addEventListener('resize', resizeHandler);
  }
}
