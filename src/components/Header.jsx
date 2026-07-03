import { useState, useEffect } from 'react';
import { Menu, X, Phone, Sun, Moon } from 'lucide-react';
import { CONTACT } from '../data/contact';

export default function Header({ currentTab, setCurrentTab }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Initialise from the attribute the inline index.html script already set.
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute('data-theme') || 'light'
  );

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* storage unavailable — non-fatal */
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (id) => {
    setCurrentTab(id);
    setIsOpen(false);
  };

  const ThemeIcon = theme === 'dark' ? Sun : Moon;

  const isTransparent = currentTab === 'home' && !scrolled;

  return (
    <header className={`site-header ${isTransparent ? 'header-transparent' : 'header-solid'} ${scrolled ? 'header-compact' : ''}`}>
      <div className="header-container">
        {/* Logo */}
        <div className="header-logo" onClick={() => handleNavClick('home')}>
          <img src="/logo.png" alt="Agape Construction P.L.C." className="logo-image" />
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`nav-link ${currentTab === item.id ? 'active' : ''}`}
            >
              {item.label}
            </button>
          ))}
          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to bright mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Bright mode' : 'Dark mode'}
          >
            <ThemeIcon size={18} />
          </button>
        </nav>

        {/* Mobile controls */}
        <div className="mobile-controls">
          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to bright mode' : 'Switch to dark mode'}
          >
            <ThemeIcon size={20} />
          </button>
          <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${isOpen ? 'open' : ''}`}>
        <div className="drawer-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`drawer-link ${currentTab === item.id ? 'active' : ''}`}
            >
              {item.label}
            </button>
          ))}
          <a href={CONTACT.phoneHref} className="drawer-cta-btn" onClick={() => setIsOpen(false)}>
            <Phone size={18} />
            <span>Call Us Now</span>
          </a>
        </div>
      </div>
    </header>
  );
}
