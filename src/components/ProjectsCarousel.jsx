import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Reveal from './Reveal';
import { photo } from '../data/photos';

gsap.registerPlugin(ScrollTrigger);

const PLACEHOLDER = '/logo-emblem.png';

// Awwwards-style pinned gallery — the section locks to the viewport and
// vertical scrolling drives the strip horizontally. Ghost index numbers,
// varied image sizes, and inner parallax as each image travels.
// On mobile / reduced-motion it degrades to a native horizontal scroll.
export default function ProjectsCarousel({ sectors, onExplore }) {
  const displaySectors = sectors.filter((s) => s.image && s.image !== PLACEHOLDER);
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const fillRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 769px) and (prefers-reduced-motion: no-preference)', () => {
      const getDistance = () => track.scrollWidth - window.innerWidth;

      const scrollTween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (fillRef.current) {
              fillRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      // Inner parallax — each photo drifts within its frame as it travels
      track.querySelectorAll('.hg-img').forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -5 },
          {
            xPercent: 5,
            ease: 'none',
            scrollTrigger: {
              containerAnimation: scrollTween,
              trigger: img.closest('.hg-item'),
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="hg-section" ref={sectionRef}>
      <div className="hg-inner">
        <div className="hg-header">
          <div>
            <span className="section-tag"><Reveal>FEATURED EXECUTIONS</Reveal></span>
            <h2 className="section-title"><Reveal delay={120}>Recent Finishing Work</Reveal></h2>
          </div>
          <span className="gallery-drag-hint">( Keep scrolling )</span>
        </div>

        <div className="hg-viewport">
          <div className="hg-track" ref={trackRef}>
            {displaySectors.map((sector, i) => (
              <figure
                key={sector.id}
                className={`hg-item gallery-item ${i % 2 === 1 ? 'hg-item--low' : ''}`}
                onClick={() => onExplore(sector)}
              >
                <span className="hg-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div className="hg-img-wrap">
                  <img {...photo(sector.image, '(max-width: 768px) 80vw, 45vw')} alt={sector.title} className="hg-img" loading="lazy" />
                </div>
                <figcaption className="hg-caption">
                  <h3 className="hg-title">{sector.title}</h3>
                  <span className="hg-cta">View project</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="hg-progress" aria-hidden="true">
          <div className="hg-progress-fill" ref={fillRef}></div>
        </div>
      </div>
    </section>
  );
}
