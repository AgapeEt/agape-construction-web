import { Mail, MapPin, Phone, Hammer } from 'lucide-react';
import { CONTACT } from '../data/contact';
import { sectorsData } from '../data/sectors';

// Brand icons removed from lucide-react v1+ — hand-rolled equivalents
const FacebookIcon = ({ size = 24, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const LinkedinIcon = ({ size = 24, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);


export default function Footer({ currentTab, setCurrentTab, onExploreSector }) {
  const handleNavClick = (id) => {
    setCurrentTab(id);
  };

  const handleSectorClick = (sector) => {
    // Navigate home first so SectorDetail overlay can appear
    setCurrentTab('home');
    if (onExploreSector) onExploreSector(sector);
  };

  // Show first 5 sectors in footer links
  const footerSectors = sectorsData.slice(0, 5);

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand-col">
          <div className="footer-logo">
            <img src="/logo-emblem.png" alt="Agape Emblem" className="footer-emblem-image" />
            <span className="footer-brand-title">AGAPE</span>
          </div>
          <p className="footer-brand-desc">
            Agape Construction P.L.C. is a registered building finishes contractor. We transform concrete structures into refined, luxurious living and working spaces.
          </p>
          <div className="footer-social-links">
            <a href={CONTACT.facebook} target="_blank" rel="noreferrer" className="social-link" aria-label="Facebook">
              <FacebookIcon size={18} />
            </a>
            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn">
              <LinkedinIcon size={18} />
            </a>
            <a href={CONTACT.emailHref} className="social-link" aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="footer-links-col">
          <h3>Services Portfolio</h3>
          <ul className="footer-links-list">
            {footerSectors.map((sector) => (
              <li key={sector.id}>
                <button onClick={() => handleSectorClick(sector)}>
                  {sector.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-contact-col">
          <h3>Contact Office</h3>
          <ul className="footer-contact-list">
            <li>
              <MapPin size={18} className="contact-icon" />
              <span>{CONTACT.address}</span>
            </li>
            <li>
              <Phone size={18} className="contact-icon" />
              <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            </li>
            <li>
              <Mail size={18} className="contact-icon" />
              <a href={CONTACT.emailHref}>{CONTACT.email}</a>
            </li>
            <li>
              <Hammer size={18} className="contact-icon" />
              <span>Lic. Finishing Contractor</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Agape Construction P.L.C. All rights reserved.</p>
        <div className="footer-bottom-links">
          <button onClick={() => handleNavClick('about')} className="footer-policy-link">Privacy Policy</button>
          <button onClick={() => handleNavClick('contact')} className="footer-policy-link">Contact Us</button>
        </div>
      </div>
    </footer>
  );
}
