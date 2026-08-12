import { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Intro from './components/Intro';
import SectorSection from './components/SectorSection';
import SectorDetail from './components/SectorDetail';
import Footer from './components/Footer';
import { sectorsData } from './data/sectors';
import { CONTACT } from './data/contact';
import {
  VISION,
  MISSION,
  CORE_VALUES,
  CAPABILITIES,
  QUALITY_POLICY,
  QUALITY_OBJECTIVES,
} from './data/company';
import { Phone, Mail, MapPin, Shield, Star, Hammer, Users, Check, ArrowRight } from 'lucide-react';
import TiltCard from './components/TiltCard';
import ProjectsCarousel from './components/ProjectsCarousel';
import AboutVisual from './components/AboutVisual';
import Reveal from './components/Reveal';
import CountUp from './components/CountUp';
import CustomCursor from './components/CustomCursor';
import Magnetic from './components/Magnetic';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [introDone, setIntroDone] = useState(false);
  const [currentTab, setCurrentTab] = useState('home');
  const [selectedSector, setSelectedSector] = useState(null);
  const [formStatus, setFormStatus] = useState('idle'); // idle | sending | success | error
  const formResetTimer = useRef(null);
  const lenisRef = useRef(null);

  const handleIntroComplete = () => {
    setIntroDone(true);
  };

  // Smooth inertia scrolling (Lenis)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const lenis = new Lenis({ duration: 1.15 });
    lenisRef.current = lenis;

    // Keep GSAP scroll-driven animations in step with the smoothed scroll
    lenis.on('scroll', ScrollTrigger.update);

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Auto scroll to top on tab changes or sector selection
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 0.9 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentTab, selectedSector]);

  const handleExploreSector = (sector) => {
    setSelectedSector(sector);
  };

  const handleBackToMain = () => {
    setSelectedSector(null);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    setFormStatus('sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      const data = await response.json();

      if (data.success) {
        setFormStatus('success');
        form.reset();
        clearTimeout(formResetTimer.current);
        formResetTimer.current = setTimeout(() => setFormStatus('idle'), 6000);
      } else {
        setFormStatus('error');
        clearTimeout(formResetTimer.current);
        formResetTimer.current = setTimeout(() => setFormStatus('idle'), 6000);
      }
    } catch {
      setFormStatus('error');
      clearTimeout(formResetTimer.current);
      formResetTimer.current = setTimeout(() => setFormStatus('idle'), 6000);
    }
  };

  return (
    <>
      {!introDone && <Intro onComplete={handleIntroComplete} />}
      <CustomCursor />
      <div className="grain-overlay" aria-hidden="true"></div>
      <Header currentTab={currentTab} setCurrentTab={(tab) => { setCurrentTab(tab); setSelectedSector(null); }} />

      <main className="main-content">
        {/* Dynamic Detail Overlay Page */}
        {selectedSector ? (
          <SectorDetail sector={selectedSector} onBack={handleBackToMain} />
        ) : (
          <>
            {/* TAB: Home */}
            {currentTab === 'home' && (
              <>
                <Hero onExploreClick={() => {
                  const element = document.getElementById('services-portfolio');
                  if (!element) return;
                  if (lenisRef.current) {
                    lenisRef.current.scrollTo(element, { offset: -60 });
                  } else {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }} />

                {/* Services Portfolio Section */}
                <section id="services-portfolio" className="services-section band band-dark">
                  <div className="section-header">
                    <span className="section-tag"><Reveal>AGAPE CORE PORTFOLIO</Reveal></span>
                    <h2 className="section-title"><Reveal delay={120}>High-End Finishing Sectors</Reveal></h2>
                  </div>

                  <div className="sectors-container">
                    {sectorsData.map((sector, index) => (
                      <SectorSection
                        key={sector.id}
                        sector={sector}
                        index={index}
                        onExplore={handleExploreSector}
                      />
                    ))}
                  </div>
                </section>

                {/* Featured Projects Carousel */}
                <div className="band band-light">
                  <ProjectsCarousel sectors={sectorsData} onExplore={handleExploreSector} />
                </div>

                {/* Trust / Stats Row */}
                <section className="stats-row band band-dark">
                  <div className="stat-card">
                    <CountUp end={120} suffix="+" />
                    <span className="stat-label">Completions</span>
                  </div>
                  <div className="stat-card">
                    <CountUp end={100} suffix="%" />
                    <span className="stat-label">Lic. Compliance</span>
                  </div>
                  <div className="stat-card">
                    <CountUp end={12} suffix="mo" />
                    <span className="stat-label">Craft Warranty</span>
                  </div>
                  <div className="stat-card">
                    <CountUp end={5} prefix="L" duration={1000} />
                    <span className="stat-label">Finish Grade</span>
                  </div>
                </section>

                {/* About Section Teaser */}
                <section id="about-us" className="about-teaser-section band band-light">
                  <div className="teaser-grid">
                    <div className="teaser-content-col">
                      <h2 className="teaser-title"><Reveal>Transforming Structures Into Premium Spaces</Reveal></h2>
                      <p>
                        Agape Construction P.L.C. stands at the intersection of architectural vision and structural finishing. As finishing specialists, we collaborate with builders, designers, and developers to render interiors and facades that meet strict international quality and sustainability benchmarks.
                      </p>
                      <div className="icon-features">
                        <div className="icon-feature-item">
                          <Shield size={20} className="gold-text" />
                          <div>
                            <h4>Licensed & Certified</h4>
                            <p>Registered Class-A building finishes specialist with fully certified master artisans.</p>
                          </div>
                        </div>
                        <div className="icon-feature-item">
                          <Users size={20} className="gold-text" />
                          <div>
                            <h4>Collaborative Team</h4>
                            <p>We work directly alongside lead architects and site project managers to ensure design-built accuracy.</p>
                          </div>
                        </div>
                      </div>
                      <Magnetic>
                        <button onClick={() => setCurrentTab('about')} className="btn-primary" style={{ marginTop: '24px' }}>
                          <span>Read Our Full Profile</span>
                          <ArrowRight size={16} />
                        </button>
                      </Magnetic>
                    </div>

                    <div className="teaser-image-col">
                      <AboutVisual />
                      <div className="accent-bracket top-right"></div>
                      <div className="accent-bracket bottom-left"></div>
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* TAB: Portfolio */}
            {currentTab === 'portfolio' && (
              <section className="portfolio-tab-section">
                <div className="section-header">
                  <span className="section-tag"><Reveal>AGAPE PORTFOLIO GRID</Reveal></span>
                  <h2 className="section-title"><Reveal delay={120}>Finishing Services Grid</Reveal></h2>
                  <p className="section-subtitle">
                    Select a service node below to dive into specifications, standard execution steps, and material metrics.
                  </p>
                </div>

                <div className="portfolio-grid-container">
                  {sectorsData.map((sector, index) => (
                    <TiltCard key={sector.id} className="grid-sector-card" onClick={() => handleExploreSector(sector)}>
                      <div className="grid-card-index">{(index + 1).toString().padStart(2, '0')}</div>
                      <h3>{sector.title}</h3>
                      <p>{sector.description.length > 110 ? sector.description.substring(0, 110) + '…' : sector.description}</p>

                      <div className="grid-card-specs">
                        {Object.entries(sector.specs).slice(0, 2).map(([key, val]) => (
                          <div key={key} className="grid-spec-pill">
                            <span className="pill-key">{key}:</span>
                            <span className="pill-val">{val}</span>
                          </div>
                        ))}
                      </div>

                      <div className="grid-card-action">
                        <span>Explore Specs</span>
                        <ArrowRight size={14} />
                      </div>
                    </TiltCard>
                  ))}
                </div>
              </section>
            )}

            {/* TAB: About */}
            {currentTab === 'about' && (
              <section className="about-tab-section">
                <div className="about-header-panel">
                  <span className="section-tag"><Reveal>WHO WE ARE</Reveal></span>
                  <h2 className="section-title"><Reveal delay={120}>Agape Construction P.L.C.</Reveal></h2>
                  <p className="section-subtitle">
                    Crafting finishing masterworks with structural integrity, premium materials, and elite artisanship.
                  </p>
                </div>

                <div className="about-details-container">
                  <div className="about-card-left">
                    <h3>Vision</h3>
                    <p>{VISION}</p>

                    <div className="mission-block">
                      <h4 className="about-sub-heading">Mission</h4>
                      <ul className="mission-list">
                        {MISSION.map((line) => (
                          <li key={line}>
                            <Check size={16} className="gold-text" aria-hidden="true" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="about-card-right">
                    <h3>Core Values</h3>
                    <ul className="standards-list">
                      {CORE_VALUES.map((value, i) => (
                        <li key={value.name}>
                          <div className="std-num">{String(i + 1).padStart(2, '0')}</div>
                          <div>
                            <h4>{value.name}</h4>
                            <p>{value.detail}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="capabilities-panel">
                  <h3>Core Capabilities</h3>
                  <p className="capabilities-intro">
                    Building construction and specialist finishing services across commercial,
                    institutional, healthcare, residential and leisure sectors.
                  </p>
                  <div className="capabilities-grid">
                    {CAPABILITIES.map((column) => (
                      <div key={column.group} className="capability-column">
                        <h4>{column.group}</h4>
                        <ul>
                          {column.items.map((item) => (
                            <li key={item}>
                              <Check size={16} className="gold-text" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="quality-grid">
                  <div className="quality-card">
                    <Shield size={24} className="gold-text" aria-hidden="true" />
                    <h3>Quality Policy</h3>
                    <ul>
                      {QUALITY_POLICY.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="quality-card">
                    <Star size={24} className="gold-text" aria-hidden="true" />
                    <h3>Quality Objectives</h3>
                    <ul>
                      {QUALITY_OBJECTIVES.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            )}

            {/* TAB: Contact */}
            {currentTab === 'contact' && (
              <section className="contact-tab-section">
                <div className="section-header">
                  <span className="section-tag"><Reveal>GET IN TOUCH</Reveal></span>
                  <h2 className="section-title"><Reveal delay={120}>Contact Our Office</Reveal></h2>
                  <p className="section-subtitle">
                    Request technical consultations, finish samples, or project estimations.
                  </p>
                </div>

                <div className="contact-grid">
                  <div className="contact-info-panel">
                    <h3>Agape Construction P.L.C.</h3>
                    <p>Reach out to discuss your architectural project requirements.</p>

                    <div className="contact-details-list">
                      <div className="detail-item">
                        <MapPin size={20} className="gold-text" />
                        <div>
                          <h4>Office Address</h4>
                          <p>{CONTACT.address}</p>
                        </div>
                      </div>
                      <div className="detail-item">
                        <Phone size={20} className="gold-text" />
                        <div>
                          <h4>Phone Lines</h4>
                          <p><a href={CONTACT.phoneHref}>{CONTACT.phone}</a></p>
                        </div>
                      </div>
                      <div className="detail-item">
                        <Mail size={20} className="gold-text" />
                        <div>
                          <h4>Email Address</h4>
                          <p><a href={CONTACT.emailHref}>{CONTACT.email}</a></p>
                        </div>
                      </div>
                    </div>

                    <div className="license-info-card">
                      <Hammer size={24} className="gold-text" />
                      <h4>Official Licensing</h4>
                      <p>Licensed Building Finishes & Finishing Construction Contractor. Registration No. Construction-PLC-0982-12.</p>
                    </div>
                  </div>

                  <div className="contact-form-panel">
                    <h3>Send Inquiry</h3>
                    <form onSubmit={handleContactSubmit} className="contact-form">
                      {/* Web3Forms hidden fields */}
                      <input type="hidden" name="access_key" value={CONTACT.web3formsKey} />
                      <input type="hidden" name="subject" value="New Inquiry — Agape Construction Website" />
                      <input type="hidden" name="from_name" value="Agape Website" />
                      {/* Honeypot for spam bots — humans never see this */}
                      <input type="checkbox" name="botcheck" tabIndex="-1" autoComplete="off" style={{ display: 'none' }} />

                      <div className="form-group">
                        <label htmlFor="name">Full Name</label>
                        <input type="text" id="name" name="name" required placeholder="John Doe" />
                      </div>
                      <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input type="email" id="email" name="email" required placeholder="john@example.com" />
                      </div>
                      <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input type="tel" id="phone" name="phone" placeholder="+251 ..." />
                      </div>
                      <div className="form-group">
                        <label htmlFor="service">Requested Service</label>
                        {/* Options come from the profile's capability list so the
                            form can only offer work the company actually states. */}
                        <select id="service" name="service" defaultValue="" required>
                          <option value="" disabled>Select a service…</option>
                          {CAPABILITIES.map((column) => (
                            <optgroup key={column.group} label={column.group}>
                              {column.items.map((item) => (
                                <option key={item} value={item}>{item}</option>
                              ))}
                            </optgroup>
                          ))}
                          <option value="Other / General enquiry">Other / General enquiry</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label htmlFor="message">Project Description / Message</label>
                        <textarea id="message" name="message" rows="4" placeholder="Briefly describe your finishing project details..."></textarea>
                      </div>
                      {formStatus === 'success' && (
                        <div className="form-success-msg">
                          <span>✓</span>
                          Thank you! Our estimation team will contact you shortly.
                        </div>
                      )}
                      {formStatus === 'error' && (
                        <div className="form-error-msg">
                          <span>!</span>
                          Sorry, something went wrong. Please try again or email us directly.
                        </div>
                      )}
                      <button type="submit" className="btn-primary form-submit-btn" disabled={formStatus === 'sending' || formStatus === 'success'}>
                        <span>{formStatus === 'sending' ? 'Sending…' : 'Submit Inquiry'}</span>
                        <ArrowRight size={16} />
                      </button>
                    </form>
                  </div>
                </div>
              </section>
            )}
          </>
        )}
      </main>

      <Footer
        currentTab={currentTab}
        setCurrentTab={(tab) => { setCurrentTab(tab); setSelectedSector(null); }}
        onExploreSector={handleExploreSector}
      />
    </>
  );
}

export default App;
