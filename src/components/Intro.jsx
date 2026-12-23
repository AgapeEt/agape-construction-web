import { useEffect, useRef } from 'react';
import gsap from 'gsap';

// About 2.5 seconds, and skippable by button, click or Escape.
export default function Intro({ onComplete }) {
  const rootRef = useRef(null);
  const skipRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    let leaving = false;
    let timeline;
    const leave = () => {
      if (leaving) return;
      leaving = true;
      timeline?.pause();
      gsap.to(rootRef.current, {
        yPercent: -100,
        duration: 0.6,
        ease: 'power3.inOut',
        onComplete,
      });
    };

    const ctx = gsap.context(() => {
      timeline = gsap.timeline({ onComplete: leave })
        /* ── Phase 1: Logo centred ── */
        .from('.intro-logo-wrap', { opacity: 0, scale: 0.9, duration: 0.45, ease: 'power3.out' })
        .to('.intro-logo-wrap', { opacity: 0, scale: 1.05, duration: 0.25, ease: 'power2.in' }, '+=0.3')

        /* ── Phase 2: Words scatter in ── */
        .from('.intro-word', { opacity: 0, y: 50, duration: 0.4, stagger: 0.12, ease: 'power3.out' })
        .to({}, { duration: 0.25 });
    }, rootRef);

    const root = rootRef.current;
    const onKey = (e) => { if (e.key === 'Escape') leave(); };
    root.addEventListener('click', leave);
    window.addEventListener('keydown', onKey);
    skipRef.current?.focus({ preventScroll: true });

    return () => {
      root.removeEventListener('click', leave);
      window.removeEventListener('keydown', onKey);
      gsap.killTweensOf(root);
      ctx.revert();
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  return (
    <div className="intro-overlay" ref={rootRef}>

      {/* Phase 1 — centred logo */}
      <div className="intro-logo-wrap">
        <img src="/logo.png" alt="Agape" className="intro-emblem" />
      </div>

      {/* Phase 2 — scattered words */}
      <div className="intro-scattered" aria-hidden="true">
        <span className="intro-word intro-w1">Craft.</span>
        <span className="intro-word intro-w2 intro-orange">Finish.</span>
        <span className="intro-word intro-w3">Excel.</span>
      </div>

      <button type="button" className="intro-skip" ref={skipRef}>Skip</button>
    </div>
  );
}
