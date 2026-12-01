import { useEffect, useState } from 'react';

interface NavbarProps {
  onOpenContact?: () => void;
}

export default function Navbar({ onOpenContact }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const heroEl = document.querySelector('.hero');
    const onScroll = () => {
      const threshold = (heroEl?.getBoundingClientRect().height || window.innerHeight) - 80;
      setIsScrolled(window.scrollY > threshold);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleContactClick = (e: React.MouseEvent) => {
    if (onOpenContact) {
      e.preventDefault();
      onOpenContact();
    }
  };

  return (
    <nav className={`nav ${isScrolled ? 'is-scrolled' : 'is-dark'}`} id="nav">
      <div className="container nav__inner">
        <a href="#top" className="logo" aria-label="S A W brandbuilder" style={{ marginLeft: '-12px' }}>
          <img src="logo_dark.svg" alt="S A W brandbuilder" className="logo__img logo__img--light" />
          <img src="logo_light.svg" alt="" className="logo__img logo__img--dark" aria-hidden="true" />
        </a>
        <div className="nav__menu">
          <a href="#philosophy" className="nav__link">Philosophy</a>
          <a href="#values" className="nav__link">Values</a>
          <a href="#services" className="nav__link">Services</a>
          <a href="#portfolio" className="nav__link">Portfolio</a>
          <a href="/resources/" className="nav__link">Resources</a>
        </div>
        <div className="nav__actions">
          <a href="/resources/" className="nav__cta nav__cta--res" aria-label="Resources" title="Resources">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3.5 1.5h6l3 3v10h-9z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
              <path d="M9.5 1.5v3h3" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
              <path d="M8 7v5M5.8 9.8 8 12l2.2-2.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#contact" className="nav__cta" onClick={handleContactClick}>Contact</a>
        </div>
      </div>
    </nav>
  );
}
