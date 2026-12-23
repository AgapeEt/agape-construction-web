import { useEffect, useState, useMemo, useCallback } from 'react';
import { ArrowLeft, Check, HardHat, Mail, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { CONTACT } from '../data/contact';
import { photo } from '../data/photos';

// Brand icons — this lucide-react version ships no brand glyphs
const FacebookIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function SectorDetail({ sector, onBack }) {
  // Performance indicators "load in": numbers and bars count up from 0
  // to their target together via requestAnimationFrame.
  const [metricValues, setMetricValues] = useState({});

  // Lightbox — cover photo + gallery viewable full-screen
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const allPhotos = useMemo(() => {
    const cover = sector.image && !sector.image.includes('logo-emblem') ? [sector.image] : [];
    return [...cover, ...(sector.gallery || [])];
  }, [sector]);
  const hasCover = sector.image && !sector.image.includes('logo-emblem');

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const stepLightbox = useCallback(
    (dir) => {
      setLightboxIdx((idx) => {
        if (idx === null) return idx;
        return (idx + dir + allPhotos.length) % allPhotos.length;
      });
    },
    [allPhotos.length]
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx, closeLightbox, stepLightbox]);

  useEffect(() => {
    const targets = sector.metrics || {};
    const keys = Object.keys(targets);
    if (!keys.length) {
      setMetricValues({});
      return;
    }

    // Reduced-motion: show final values immediately, no count-up.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMetricValues(targets);
      return;
    }

    // Start empty so the bars visibly fill from zero.
    setMetricValues(Object.fromEntries(keys.map((k) => [k, 0])));

    const duration = 2800;
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    let raf;
    let startTime;

    const tick = (now) => {
      if (startTime === undefined) startTime = now;
      const p = Math.min((now - startTime) / duration, 1);
      const eased = easeOut(p);
      setMetricValues(
        Object.fromEntries(keys.map((k) => [k, Math.round(targets[k] * eased)]))
      );
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    // Brief delay so the zero state paints before the fill begins.
    const startTimer = setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, 150);

    return () => {
      clearTimeout(startTimer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [sector.id]);

  return (
    <div className="sector-detail-container">
      {/* Back Button Panel */}
      <div className="back-bar">
        <button onClick={onBack} className="btn-back">
          <ArrowLeft size={16} />
          <span>Back to Portfolio</span>
        </button>
        <span className="current-location">Portfolio / {sector.title}</span>
      </div>

      {/* Main Content Layout */}
      <div className="detail-layout">
        {/* Hero: media + editorial content left, sticky project info right */}
        <div className="detail-hero-grid">
          <div className="detail-main-col">
            <div
              className={`detail-hero-media ${hasCover ? 'is-clickable' : ''}`}
              onClick={() => hasCover && setLightboxIdx(0)}
            >
              {hasCover ? (
                <img
                  {...photo(sector.image, '(max-width: 1024px) 100vw, 65vw')}
                  alt={`${sector.title} project`}
                  className="detail-real-image"
                />
              ) : (
                <div className="detail-placeholder-body">
                  <HardHat size={48} className="gold-text pulse-animation" />
                  <h3>Project Gallery</h3>
                  <p>High-resolution finish photos will be added here</p>
                  <span className="placeholder-subtext">Agape Construction P.L.C. Quality Standards</span>
                </div>
              )}
            </div>

            {/* Title + long-form description */}
            <header className="detail-title-block">
              <h1 className="detail-title">{sector.title}</h1>
              <p className="detail-longform">{sector.description}</p>
            </header>

            {/* Site Photo Gallery */}
            {sector.gallery && sector.gallery.length > 0 && (
              <div className="detail-gallery">
                <h3 className="detail-gallery-title">Site Gallery</h3>
                <div className="detail-gallery-grid">
                  {sector.gallery.map((src, idx) => (
                    <div
                      key={src}
                      className="detail-gallery-cell"
                      onClick={() => setLightboxIdx(idx + (hasCover ? 1 : 0))}
                    >
                      <img
                        {...photo(src, '(max-width: 768px) 50vw, 25vw')}
                        alt={`${sector.title} — site photo ${idx + 1}`}
                        loading="lazy"
                        className="detail-gallery-img"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="detail-info-panel">
            <h2 className="detail-info-heading">Project Information</h2>
            <div className="detail-info-rows">
              {Object.entries(sector.specs || {}).map(([label, value]) => (
                <div key={label} className="detail-info-row">
                  <span className="detail-info-label">{label}:</span>
                  <span className="detail-info-value">{value}</span>
                </div>
              ))}
            </div>
            <div className="detail-share-row">
              <span className="detail-share-label">Share:</span>
              <a href={CONTACT.facebook} target="_blank" rel="noreferrer" className="social-link" aria-label="Facebook">
                <FacebookIcon />
              </a>
              <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn">
                <LinkedinIcon />
              </a>
              <a href={CONTACT.emailHref} className="social-link" aria-label="Email">
                <Mail size={15} />
              </a>
            </div>
          </aside>
        </div>

        {/* Project Case Studies & Scope */}
        <div className="detail-grid">
          <div className="detail-card-main">
            <h3>Technical Scope &amp; Execution</h3>
            <p className="scope-intro-text">
              We approach every finishing project with precise architectural coordination.
              Below is the scope of workmanship on this project:
            </p>
            
            <div className="scope-list">
              {sector.technicalScope ? (
                sector.technicalScope.map((scope, idx) => (
                  <div key={idx} className="scope-item">
                    <span className="scope-number">{(idx + 1).toString().padStart(2, '0')}</span>
                    <div>
                      <h4>{scope.title}</h4>
                      <p>{scope.details}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p>Technical details loading...</p>
              )}
            </div>
          </div>

          <div className="detail-card-sidebar">
            {/* Performance Indicators — animated bars */}
            <div className="sidebar-widget">
              <h3>Performance Indicators</h3>
              <p className="widget-desc">Workmanship rating and compliance benchmarks:</p>
              
              <div className="metrics-list">
                {Object.entries(sector.metrics || {}).map(([key, val]) => (
                  <div key={key} className="metric-row">
                    <div className="metric-label-row">
                      <span className="metric-name">{key}</span>
                      <span className="metric-val">{metricValues[key] ?? 0}%</span>
                    </div>
                    <div className="metric-bar-bg">
                      <div
                        className={`metric-bar-fill ${(metricValues[key] ?? 0) < val ? 'is-loading' : ''}`}
                        style={{ width: `${metricValues[key] ?? 0}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Approved Materials */}
            <div className="sidebar-widget">
              <h3>Approved Materials</h3>
              <ul className="materials-list">
                {sector.materials ? (
                  sector.materials.map((mat, idx) => (
                    <li key={idx} className="material-item">
                      <Check size={14} className="gold-text" />
                      <span>{mat}</span>
                    </li>
                  ))
                ) : (
                  <li>Standard industrial materials</li>
                )}
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* Full-screen photo lightbox */}
      {lightboxIdx !== null && allPhotos[lightboxIdx] && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <button
            className="lightbox-close"
            onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
            aria-label="Close viewer"
          >
            <X size={26} />
          </button>

          {allPhotos.length > 1 && (
            <button
              className="lightbox-nav lightbox-prev"
              onClick={(e) => { e.stopPropagation(); stepLightbox(-1); }}
              aria-label="Previous photo"
            >
              <ChevronLeft size={30} />
            </button>
          )}

          <img
            src={allPhotos[lightboxIdx]}
            alt={`${sector.title} — photo ${lightboxIdx + 1} of ${allPhotos.length}`}
            className="lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />

          {allPhotos.length > 1 && (
            <button
              className="lightbox-nav lightbox-next"
              onClick={(e) => { e.stopPropagation(); stepLightbox(1); }}
              aria-label="Next photo"
            >
              <ChevronRight size={30} />
            </button>
          )}

          <span className="lightbox-counter">
            {lightboxIdx + 1} / {allPhotos.length}
          </span>
        </div>
      )}
    </div>
  );
}
