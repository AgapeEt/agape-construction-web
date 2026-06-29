import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Intro({ onComplete }) {
  const rootRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl
        /* ── Phase 1: Logo centred ── */
        .from('.intro-logo-wrap', { opacity: 0, scale: 0.85, duration: 1, ease: 'power3.out' })
        .to({}, { duration: 0.8 })
        .to('.intro-logo-wrap', { opacity: 0, scale: 1.05, duration: 0.6, ease: 'power2.in' })

        /* ── Phase 2: Words scatter in ── */
        .from('.intro-w1', { opacity: 0, y: 50, duration: 0.7, ease: 'power3.out' }, '+=0.1')
        .from('.intro-w2', { opacity: 0, y: 50, duration: 0.7, ease: 'power3.out' }, '-=0.35')
        .from('.intro-w3', { opacity: 0, y: 50, duration: 0.7, ease: 'power3.out' }, '-=0.35')
        .to({}, { duration: 0.5 })

        .to({}, { duration: 0.6 })

        /* ── Phase 3: Panel slides up → site revealed ── */
        .to(rootRef.current, {
          yPercent: -100,
          duration: 1,
          ease: 'power3.inOut',
          onComplete: () => {
            document.body.style.overflow = '';
            onComplete();
          },
        });
    }, rootRef);

    return () => { ctx.revert(); document.body.style.overflow = ''; };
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


    </div>
  );
}
