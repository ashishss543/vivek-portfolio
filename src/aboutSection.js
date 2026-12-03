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

  // 1. Editorial portrait collage subtle parallax & reveal
  const topLeftInset = aboutSection.querySelector('.about-collage-inset.is-top-left');
  const bottomRightInset = aboutSection.querySelector('.about-collage-inset.is-bottom-right');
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

    if (topLeftInset) {
      gsap.fromTo(
        topLeftInset,
        { y: 18 },
        {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: '#about-hero-collage',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6
          }
        }
      );
    }

    if (bottomRightInset) {
      gsap.fromTo(
        bottomRightInset,
        { y: 24 },
        {
          y: -22,
          ease: 'none',
          scrollTrigger: {
            trigger: '#about-hero-collage',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6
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

  // Build exact arc-length node thresholds for an SVG spline (works even when display:none on load)
  const buildSplineRig = (pathEl, sparkEl, nodeIds) => {
    if (!pathEl) return null;
    const totalLen = pathEl.getTotalLength() || 1;
    const findProgressAtPoint = (tx, ty) => {
      const samples = 240;
      let bestD = 0;
      let bestDistSq = Infinity;
      for (let i = 0; i <= samples; i++) {
        const d = (i / samples) * totalLen;
        const pt = pathEl.getPointAtLength(d);
        const dx = pt.x - tx;
        const dy = pt.y - ty;
        const distSq = dx * dx + dy * dy;
        if (distSq < bestDistSq) {
          bestDistSq = distSq;
          bestD = d;
        }
      }
      return bestD / totalLen;
    };

    const nodes = nodeIds.map((id, idx) => {
      const dotEl = document.getElementById(id);
      const circle = dotEl?.querySelector('circle');
      const cx = circle ? parseFloat(circle.getAttribute('cx')) : 0;
      const cy = circle ? parseFloat(circle.getAttribute('cy')) : 0;
      return {
        dotEl,
        at: circle ? Math.max(0.05, findProgressAtPoint(cx, cy) - 0.015) : (idx + 1) * 0.22
      };
    });

    pathEl.style.strokeDasharray = `${totalLen}`;
    pathEl.style.strokeDashoffset = `${totalLen}`;

    return { pathEl, sparkEl, totalLen, nodes };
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

  const applyProgress = (p) => {
    const clamped = Math.max(0, Math.min(1, p));
    const activeRig = getActiveRig();

    // Update both splines cleanly so resizing across 768px stays seamlessly in sync
    [desktopRig, mobileRig].forEach((rig) => {
      if (!rig) return;
      const drawn = clamped * rig.totalLen;
      rig.pathEl.style.strokeDashoffset = (rig.totalLen - drawn).toFixed(1);

      if (rig.sparkEl) {
        if (clamped > 0.01 && clamped < 0.995) {
          const pt = rig.pathEl.getPointAtLength(drawn);
          rig.sparkEl.setAttribute('cx', pt.x.toFixed(1));
          rig.sparkEl.setAttribute('cy', pt.y.toFixed(1));
          rig.sparkEl.style.opacity = '1';
        } else {
          rig.sparkEl.style.opacity = '0';
        }
      }

      for (let i = 0; i < rig.nodes.length; i++) {
        const n = rig.nodes[i];
        if (n.dotEl) n.dotEl.classList.toggle('is-lit', clamped >= n.at);
      }
    });

    if (activeRig) {
      for (let i = 0; i < stepEls.length; i++) {
        const stepEl = stepEls[i];
        const threshold = activeRig.nodes[i]?.at ?? (i + 1) * 0.22;
        if (stepEl) stepEl.classList.toggle('is-lit', clamped >= threshold);
      }
    }
  };

  if (reducedMotion) {
    applyProgress(1);
    return;
  }

  applyProgress(0);

  const state = { progress: 0 };

  gsap.to(state, {
    progress: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: processStage,
      start: 'top 78%',
      end: 'bottom 88%',
      scrub: 0.45,
      invalidateOnRefresh: true
    },
    onUpdate: () => {
      applyProgress(state.progress);
    }
  });

  if (mobileMq?.addEventListener) {
    mobileMq.addEventListener('change', () => {
      applyProgress(state.progress);
      ScrollTrigger.refresh();
    });
  }
}
