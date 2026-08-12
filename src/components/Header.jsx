import { useState, useEffect } from 'react';
import { flushSync } from 'react-dom';
import { Menu, X, Phone, Sun, Moon } from 'lucide-react';
import { CONTACT } from '../data/contact';

// Bumped from the old 'theme' key: that one was written on every mount, so
// visitors who never touched the toggle had a colour silently stored and
// would keep overriding the dark default. Only an explicit toggle writes this.
const THEME_KEY = 'agape-theme';

export default function Header({ currentTab, setCurrentTab }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Dark is the CSS default (see :root in index.css) and needs no attribute
  // at all — only bright mode is opt-in, marked by data-theme="light". This
  // means the page is guaranteed dark unless a script explicitly, successfully
  // requests light; there is no failure mode that leaves it accidentally light.
  const [theme, setTheme] = useState(
    () => (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark')
  );

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    // Keep mobile browser chrome in step with the page background
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#16171b' : '#f4f5f7');
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Applies the theme to the DOM immediately — the useEffect above also
  // does this, but effects run too late for the view-transition snapshot.
  const applyThemeNow = (t) => {
    if (t === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  };

  const toggleTheme = (e) => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Persist here rather than in the effect above, so the stored value only
    // ever reflects a deliberate choice.
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* storage unavailable — non-fatal */
    }

    // Fallback: instant swap where View Transitions aren't supported
    if (!document.startViewTransition || reduce) {
      setTheme(next);
      return;
    }

    // Circular reveal — the new theme expands from the click point
    const x = e.clientX;
    const y = e.clientY;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    document.documentElement.classList.add('theme-switching');
    const vt = document.startViewTransition(() => {
      applyThemeNow(next);
      flushSync(() => setTheme(next));
    });

    vt.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 650,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    });

    vt.finished.finally(() => {
      document.documentElement.classList.remove('theme-switching');
    });
  };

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
