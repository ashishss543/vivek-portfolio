import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Initializes the Contact section (#contact):
 * - Restrained scroll-in entrance for the asymmetrical editorial spread
 * - Quiet inline clipboard copy for WhatsApp number and email address
 */
export function initContactSection() {
  const section = document.getElementById('contact');
  if (!section) return;

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

  if (!reducedMotion) {
    const revealEls = section.querySelectorAll('.contact-reveal');
    if (revealEls.length > 0) {
      gsap.fromTo(
        revealEls,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true
          }
        }
      );
    }
  }

  const copyButtons = section.querySelectorAll('.contact-copy-btn[data-copy]');
  copyButtons.forEach((btn) => {
    let resetTimer = null;
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;

      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(value);
        } else {
          const tmp = document.createElement('textarea');
          tmp.value = value;
          tmp.setAttribute('readonly', '');
          tmp.style.position = 'fixed';
          tmp.style.opacity = '0';
          document.body.appendChild(tmp);
          tmp.select();
          document.execCommand('copy');
          document.body.removeChild(tmp);
        }
      } catch {
        // Fallback no-op if clipboard permission blocked
      }

      btn.classList.add('is-copied');
      btn.textContent = 'Copied';

      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        btn.classList.remove('is-copied');
        btn.textContent = 'Copy';
      }, 2000);
    });
  });
}
