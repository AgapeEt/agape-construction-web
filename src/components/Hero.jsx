import { useRef, useLayoutEffect, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import Magnetic from './Magnetic';
import { photo } from '../data/photos';

gsap.registerPlugin(ScrollTrigger);

const SLIDES = [
  { src: '/sectors/Project_01_Club_House/clubhouse-cover.jpg',                   label: 'Club House' },
  { src: '/sectors/Project_06_Defense_Project/defense-05.jpg',               label: 'Etoile — Defense Project' },
  { src: '/sectors/Project_07_Beszawit_Residence_Renovation/beszawit-04.jpg', label: 'Mrs. Beszawit — Residence Renovation' },
  { src: '/sectors/Project_04_Ayzon_Boutique_Clinic/ayzon-cover.jpg',           label: 'Ayzon Boutique Clinic' },
  { src: '/sectors/Project_03_Gift_Real_Estate_Renovation/gift-05.jpg',      label: 'Gift Real Estate — Residential Renovation' },
  { src: '/sectors/Project_08_Arada_Luxury_Mall/arada-cover.jpg',               label: 'Arada Luxury Mall' },
];

const INTERVAL = 4500;

export default function Hero({ onExploreClick }) {
  const rootRef = useRef(null);
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);

  // Auto-advance slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => {
        setPrev(c);
        return (c + 1) % SLIDES.length;
      });
    }, INTERVAL);
    return () => clearInterval(timer);
  }, []);

  // GSAP intro + parallax
  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const ctx = gsap.context((self) => {
      const q = self.selector;
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from(q('.hero-headline'), { y: 50, opacity: 0, duration: 1.2 })
        .from(q('.hero-slide-label'), { y: 20, opacity: 0, duration: 0.8 }, '-=0.6')
        .from(q('.hero-cta-bottom-right'), { y: 20, opacity: 0, duration: 0.7 }, '-=0.5')
        .from(q('.hero-scroll-hint'), { opacity: 0, duration: 0.8 }, '-=0.3');
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero-section" ref={rootRef}>

      {/* Slideshow layers */}
      {SLIDES.map((slide, i) => (
        <div
          key={slide.src}
          className={`hero-slide ${i === current ? 'hero-slide--active' : ''} ${i === prev ? 'hero-slide--prev' : ''}`}
        >
          {/* Only the visible slide, the one fading out and the one up next */}
          {(i === current || i === prev || i === (current + 1) % SLIDES.length) && (
            <img
              {...photo(slide.src, '100vw')}
              alt={slide.label}
              className="hero-bg-img"
              fetchPriority={i === current ? 'high' : 'low'}
            />
          )}
        </div>
      ))}

      <div className="hero-grad-top"></div>
      <div className="hero-grad-bottom"></div>

      {/* Centre headline */}
      <div className="hero-center-content">
        <p className="hero-headline">
          <span className="hero-headline-top">Premium Building</span>
          <span className="hero-headline-main">FINISHING CONTRACTOR</span>
        </p>
      </div>

      {/* Current slide label — bottom left */}
      <div className="hero-slide-label">
        <span className="hero-slide-num">{String(current + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}</span>
        <span className="hero-slide-name">{SLIDES[current].label}</span>
      </div>

      {/* Dot indicators */}
      <div className="hero-dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`hero-dot ${i === current ? 'active' : ''}`}
            onClick={() => { setPrev(current); setCurrent(i); }}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Explore button — bottom right */}
      <div className="hero-cta-bottom-right">
        <Magnetic strength={0.35}>
          <button onClick={onExploreClick} className="hero-cta-link">
            <span>Explore Projects</span>
            <ArrowUpRight size={16} />
          </button>
        </Magnetic>
      </div>

      {/* Scroll hint — bottom centre */}
      <div className="hero-scroll-hint">
        <span>Scroll</span>
        <ChevronDown size={16} className="hero-scroll-icon" />
      </div>

    </section>
  );
}
