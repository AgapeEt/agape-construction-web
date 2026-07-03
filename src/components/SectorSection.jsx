import { useState, useEffect, useRef } from 'react';
import { CheckCircle2, ArrowRight, Eye, Layers, Layout, Columns, HardHat, Brush, FileCode, Lightbulb, GalleryVertical } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Reveal from './Reveal';
import Magnetic from './Magnetic';

gsap.registerPlugin(ScrollTrigger);

// Map icon string name to component — decoupled from index, driven by sector data
const ICON_MAP = {
  Layers: Layers,
  Layout: Layout,
  Columns: Columns,
  HardHat: HardHat,
  Brush: Brush,
  FileCode: FileCode,
  Lightbulb: Lightbulb,
  GalleryVertical: GalleryVertical,
};

export default function SectorSection({ sector, index, onExplore }) {
  const isEven = index % 2 === 0;
  const [imgError, setImgError] = useState(false);
  const sectionRef = useRef(null);
  const imgWrapRef = useRef(null);

  const IconComponent = ICON_MAP[sector.icon] || HardHat;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('parallax-visible');
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scroll parallax — the photo drifts slower than the page inside its frame
  useEffect(() => {
    const wrap = imgWrapRef.current;
    if (!wrap) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tween = gsap.fromTo(
      wrap,
      { yPercent: -6 },
      {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [imgError]);

  return (
    <section ref={sectionRef} className={`sector-section sector-parallax ${isEven ? 'layout-even' : 'layout-odd'}`}>
      {/* Text Info Column */}
      <div className="sector-info-col">
        <div className="sector-index-num">
          {(index + 1).toString().padStart(2, '0')}
        </div>
        
        <h2 className="sector-title"><Reveal>{sector.title}</Reveal></h2>
        <p className="sector-desc">{sector.description}</p>
        
        <ul className="sector-bullets">
          {sector.highlights.map((bullet, i) => (
            <li key={i} className="sector-bullet-item">
              <CheckCircle2 size={16} className="bullet-check" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <Magnetic>
          <button
            onClick={() => onExplore(sector)}
            className="btn-explore-projects"
          >
            <span>Explore Projects &amp; Specs</span>
            <ArrowRight size={16} />
          </button>
        </Magnetic>
      </div>

      {/* Image Column — real image if available, styled fallback if not */}
      <div className="sector-image-col">
        <div className="sector-real-image-container" onClick={() => onExplore(sector)}>
          <svg className="sector-runner-svg" aria-hidden="true">
            <rect className="sector-runner-rect" x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" rx="8"
              fill="none" stroke="rgba(255,140,40,1)" strokeWidth="3" strokeLinecap="round"
              pathLength="1000" strokeDasharray="500 500"
            />
          </svg>
          <div className="sector-image-inner">
            {sector.image && !imgError ? (
              <div className="sector-img-parallax" ref={imgWrapRef}>
                <img
                  src={sector.image}
                  alt={sector.title}
                  className="sector-real-image"
                  onError={() => setImgError(true)}
                />
              </div>
            ) : (
              <div className="placeholder-content">
                <IconComponent className="placeholder-icon-large" />
                <h3 className="placeholder-title">{sector.title}</h3>
                <p className="placeholder-subtitle">Agape Construction P.L.C. Portfolio</p>
              </div>
            )}

            {/* Accent decoration overlays */}
            <div className="image-bracket-accent top-right-bracket"></div>
            <div className="image-bracket-accent bottom-left-bracket"></div>

            {/* Hover overlay */}
            <div className="image-hover-overlay">
              <Eye size={32} className="eye-hover-icon" />
              <span>View Technical Details</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
