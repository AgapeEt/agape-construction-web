import { useEffect, useState } from 'react';
import { ArrowLeft, Check, HardHat, ShieldCheck } from 'lucide-react';

export default function SectorDetail({ sector, onBack }) {
  // Performance indicators "load in": numbers and bars count up from 0
  // to their target together via requestAnimationFrame.
  const [metricValues, setMetricValues] = useState({});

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
          <span>Back to Main Portfolio</span>
        </button>
        <span className="current-location">Portfolio / {sector.title}</span>
      </div>

      {/* Main Content Layout */}
      <div className="detail-layout">
        {/* Header Information */}
        <header className="detail-header">
          <div className="detail-badge">Dynamic Portfolio View</div>
          <h1 className="detail-title">{sector.title}</h1>
          <p className="detail-subtitle">{sector.description}</p>
        </header>

        {/* Project Image / Gallery */}
        <div className="detail-media-placeholder">
          {sector.image && !sector.image.includes('logo-emblem') ? (
            <img
              src={sector.image}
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
          <div className="accent-bracket top-right"></div>
          <div className="accent-bracket bottom-left"></div>
        </div>

        {/* Project Case Studies & Scope */}
        <div className="detail-grid">
          <div className="detail-card-main">
            <h3>Technical Scope &amp; Execution</h3>
            <p className="scope-intro-text">
              We approach every finishing project with precise architectural coordination.
              Below is the comprehensive scope of workmanship we deliver under this service tier:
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

            {/* Quality Guarantee */}
            <div className="sidebar-widget dark-widget">
              <ShieldCheck size={28} className="gold-text widget-icon" />
              <h3>Quality Guarantee</h3>
              <p>
                All finishing works conform to standard building codes. We offer a 12-month defect liability guarantee on all craftsmanship.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
