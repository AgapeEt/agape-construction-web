import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onExploreClick }) {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const ctx = gsap.context((self) => {
      const q = self.selector;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from(q('.hero-eyebrow'), { y: 20, opacity: 0, duration: 0.8 })
        .from(q('.hero-display-line'), { y: 80, opacity: 0, duration: 1.1, stagger: 0.18 }, '-=0.3')
        .from(q('.hero-bottom-bar'), { y: 24, opacity: 0, duration: 0.8 }, '-=0.4');

      gsap.to(q('.hero-bg-img'), {
        yPercent: 18,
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
      <div className="hero-bg-wrap">
        <img
          src="/sectors/Project_01_Exterior_Facades_Cladding/sector-facades.jpg"
          alt=""
          className="hero-bg-img"
        />
      </div>

      <div className="hero-grad-top"></div>
      <div className="hero-grad-bottom"></div>

      <div className="hero-cta-bottom-right">
        <button onClick={onExploreClick} className="hero-cta-link">
          <span>Explore Services</span>
          <ArrowUpRight size={16} />
        </button>
      </div>
    </section>
  );
}
