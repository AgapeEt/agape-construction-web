import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Award, Shield, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onExploreClick }) {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const ctx = gsap.context((self) => {
      const q = self.selector;

      // Intro timeline — hero elements settle into place in sequence.
      // (The header animates itself in Header.jsx so it stays untouched
      //  when the hero re-mounts on tab changes.)
      const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.9 } });
      tl.from(q('.hero-badge'), { y: 24, opacity: 0 })
        .from(q('.hero-title'), { y: 40, opacity: 0 }, '-=0.5')
        .from(q('.hero-description'), { y: 30, opacity: 0 }, '-=0.6')
        .from(q('.hero-actions > *'), { y: 20, opacity: 0, stagger: 0.12 }, '-=0.5')
        .from(q('.hero-mini-badge'), { y: 16, opacity: 0, stagger: 0.1 }, '-=0.4')
        .from(q('.hero-image-wrapper'), { scale: 0.85, opacity: 0, duration: 1.1 }, '-=1.1');

      // Scroll-driven parallax on the 3D visual
      gsap.to(q('.hero-backdrop-graphic'), {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Sky glow drifts slightly slower than scroll for depth
      gsap.to(q('.hero-sky-glow'), {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero-section" ref={rootRef}>
      {/* Dreamy sky backdrop — full-bleed, pure CSS gradients */}
      <div className="hero-sky-glow"></div>
      <div className="hero-overlay"></div>

      <div className="hero-inner">
      <div className="hero-content">
        <div className="hero-badge">
          <Award size={14} className="gold-text" />
          <span>Premier Finishing Contractor</span>
        </div>

        <h1 className="hero-title">
          CRAFTING <span className="highlight-text">MASTERPIECES</span>,<br />
          FINISHING <span className="highlight-text">PERFECTION</span>
        </h1>

        <p className="hero-description">
          Agape Construction P.L.C. is an industry leader in architectural finishing.
          We specialize in high-end plastering, bespoke ceiling systems, precision tiling, custom joinery,
          and luxury wall décor that transforms spaces into works of art.
        </p>

        <div className="hero-actions">
          <button onClick={onExploreClick} className="btn-primary">
            <span>Explore Services</span>
            <ArrowUpRight size={18} />
          </button>
          <a href="#about-us" className="btn-secondary">
            <span>Learn About Us</span>
          </a>
        </div>

        {/* Feature stats / guarantees */}
        <div className="hero-badges-container">
          <div className="hero-mini-badge">
            <Shield size={16} className="badge-icon" />
            <span>Uncompromising Quality</span>
          </div>
          <div className="hero-mini-badge">
            <CheckCircle size={16} className="badge-icon" />
            <span>Precision Engineering</span>
          </div>
        </div>
      </div>

      {/* Decorative 3D Visual */}
      <div className="hero-image-wrapper">
        <div className="hero-backdrop-graphic">
          <img src="/logo-emblem.png" alt="Agape Emblem" className="hero-emblem-watermark" />
          <div className="hero-gyro">
            <div className="gyro-ring gyro-r1"></div>
            <div className="gyro-ring gyro-r2"></div>
            <div className="gyro-ring gyro-r3"></div>
            <div className="gyro-core"></div>
          </div>
        </div>
        <div className="accent-bracket top-right"></div>
        <div className="accent-bracket bottom-left"></div>
      </div>
      </div>
    </section>
  );
}
