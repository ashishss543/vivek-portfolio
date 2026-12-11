import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Initializes the editorial About section (#about):
 * - Subtle scroll-in reveals for the portrait collage, colossal "about me" typography, and manifesto
 * - Lightweight 60fps scroll-drawn serpentine SVG "process." timeline with glowing leading spark
 *   and progressive step illumination as the line passes nodes 01. -> 04.
 */
export function initAboutSection() {
  const aboutSection = document.getElementById('about');
  if (!aboutSection) return;

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  const isTouchMobile =
    window.matchMedia?.('(pointer: coarse)')?.matches || window.innerWidth <= 768;

  // 1. Editorial portrait subtle reveal
  const mainPortrait = aboutSection.querySelector('.about-portrait-main');

  if (!reducedMotion) {
    if (mainPortrait) {
      gsap.fromTo(
        mainPortrait,
        { opacity: 0, y: 36, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: mainPortrait,
            start: 'top 90%',
            once: true
          }
        }
      );
    }

    const manifestoBlocks = aboutSection.querySelectorAll('.about-manifesto-reveal');
    if (manifestoBlocks.length > 0) {
      gsap.fromTo(
        manifestoBlocks,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.about-editorial-block',
            start: 'top 86%',
            once: true
          }
        }
      );
    }
  }

  // 2. Scroll-drawn serpentine "process." SVG timeline (Desktop + Portrait Mobile Roadmaps)
  const processStage = document.getElementById('about-process-stage');
  const desktopPath = document.getElementById('about-process-progress');
  const mobilePath = document.getElementById('about-process-progress-mobile');
  if (!processStage || (!desktopPath && !mobilePath)) return;

  const stepEls = [
    document.getElementById('about-step-1'),
    document.getElementById('about-step-2'),
    document.getElementById('about-step-3'),
    document.getElementById('about-step-4')
  ];

  // Build exact arc-length node thresholds + a pre-sampled 160-point LUT so scroll updates
  // perform ZERO SVG getPointAtLength() CPU path walks!
  const buildSplineRig = (pathEl, sparkEl, nodeIds) => {
    if (!pathEl) return null;
    const totalLen = pathEl.getTotalLength() || 1;
    const samples = 160;
    const lutX = new Float32Array(samples + 1);
    const lutY = new Float32Array(samples + 1);

    for (let i = 0; i <= samples; i++) {
      const pt = pathEl.getPointAtLength((i / samples) * totalLen);
      lutX[i] = pt.x;
      lutY[i] = pt.y;
    }

    const findProgressAtPoint = (tx, ty) => {
      let bestIdx = 0;
      let bestDistSq = Infinity;
      for (let i = 0; i <= samples; i++) {
        const dx = lutX[i] - tx;
        const dy = lutY[i] - ty;
        const distSq = dx * dx + dy * dy;
        if (distSq < bestDistSq) {
          bestDistSq = distSq;
          bestIdx = i;
        }
      }
      return bestIdx / samples;
    };

    const nodes = nodeIds.map((id, idx) => {
      const dotEl = document.getElementById(id);
      const circle = dotEl?.querySelector('circle');
      const cx = circle ? parseFloat(circle.getAttribute('cx')) : 0;
      const cy = circle ? parseFloat(circle.getAttribute('cy')) : 0;
      return {
        dotEl,
        lit: false,
        at: circle ? Math.max(0.05, findProgressAtPoint(cx, cy) - 0.015) : (idx + 1) * 0.22
      };
    });

    pathEl.style.strokeDasharray = `${totalLen}`;
    pathEl.style.strokeDashoffset = `${totalLen}`;

    const baseCx = sparkEl ? parseFloat(sparkEl.getAttribute('cx')) || 0 : 0;
    const baseCy = sparkEl ? parseFloat(sparkEl.getAttribute('cy')) || 0 : 0;

    return {
      pathEl,
      sparkEl,
      totalLen,
      samples,
      lutX,
      lutY,
      baseCx,
      baseCy,
      nodes,
      lastDash: '',
      lastSparkVis: false
    };
  };

  const desktopRig = buildSplineRig(
    desktopPath,
    document.getElementById('about-process-spark'),
    ['about-node-1', 'about-node-2', 'about-node-3', 'about-node-4']
  );

  const mobileRig = buildSplineRig(
    mobilePath,
    document.getElementById('about-process-spark-mobile'),
    ['about-node-mobile-1', 'about-node-mobile-2', 'about-node-mobile-3', 'about-node-mobile-4']
  );

  const mobileMq = window.matchMedia?.('(max-width: 768px)');
  const getActiveRig = () => (mobileMq?.matches && mobileRig ? mobileRig : desktopRig || mobileRig);
  const stepLitState = stepEls.map(() => false);

  const applyRigProgress = (rig, clamped) => {
    if (!rig) return;
    const nextDash = (rig.totalLen * (1 - clamped)).toFixed(1);
    if (rig.lastDash !== nextDash) {
      rig.lastDash = nextDash;
      rig.pathEl.style.strokeDashoffset = nextDash;
    }

    if (rig.sparkEl) {
      const showSpark = clamped > 0.01 && clamped < 0.995;
      if (showSpark) {
        const fIdx = clamped * rig.samples;
        const i0 = Math.min(rig.samples, Math.floor(fIdx));
        const i1 = Math.min(rig.samples, i0 + 1);
        const frac = fIdx - i0;
        const x = rig.lutX[i0] + (rig.lutX[i1] - rig.lutX[i0]) * frac;
        const y = rig.lutY[i0] + (rig.lutY[i1] - rig.lutY[i0]) * frac;
        rig.sparkEl.style.transform = `translate3d(${(x - rig.baseCx).toFixed(1)}px, ${(y - rig.baseCy).toFixed(1)}px, 0)`;
        if (!rig.lastSparkVis) {
          rig.sparkEl.style.opacity = '1';
          rig.lastSparkVis = true;
        }
      } else if (rig.lastSparkVis) {
        rig.sparkEl.style.opacity = '0';
        rig.lastSparkVis = false;
      }
    }

    for (let i = 0; i < rig.nodes.length; i++) {
      const n = rig.nodes[i];
      const lit = clamped >= n.at;
      if (n.dotEl && n.lit !== lit) {
        n.lit = lit;
        n.dotEl.classList.toggle('is-lit', lit);
      }
    }
  };

  let lastAppliedProgress = -1;
  const applyProgress = (p, force = false) => {
    const clamped = Math.max(0, Math.min(1, p));
    if (!force && Math.abs(clamped - lastAppliedProgress) < 0.0008) return;
    lastAppliedProgress = clamped;

    const activeRig = getActiveRig();
    if (!activeRig) return;

    applyRigProgress(activeRig, clamped);

    for (let i = 0; i < stepEls.length; i++) {
      const stepEl = stepEls[i];
      const threshold = activeRig.nodes[i]?.at ?? (i + 1) * 0.22;
      const lit = clamped >= threshold;
      if (stepEl && stepLitState[i] !== lit) {
        stepLitState[i] = lit;
        stepEl.classList.toggle('is-lit', lit);
      }
    }
  };

  if (reducedMotion) {
    applyProgress(1, true);
    return;
  }

  applyProgress(0, true);

  const state = { progress: 0 };

  gsap.to(state, {
    progress: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: processStage,
      start: 'top 78%',
      end: 'bottom 88%',
      scrub: isTouchMobile ? true : 0.45,
      invalidateOnRefresh: true
    },
    onUpdate: () => {
      applyProgress(state.progress);
    }
  });

  if (mobileMq?.addEventListener) {
    mobileMq.addEventListener('change', () => {
      applyProgress(state.progress, true);
      ScrollTrigger.refresh();
    });
  }
}
