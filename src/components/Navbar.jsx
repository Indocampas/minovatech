
import { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Automatically close menu when page scrolls
  useEffect(() => {
    const handleScroll = () => {
      setMenuOpen(false);
    };

    if (menuOpen) {
      window.addEventListener('scroll', handleScroll);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [menuOpen]);

  return (
    <header className="navbar">

      <div className="navbar-container">

        {/* Company Logo - Left */}
        <div className="navbar-logo">
          <img src="/logo.png" alt="Minova Technologies" />
        </div>

        {/* Hamburger Button */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        {/* Navigation - Center */}
        <nav className={`nav-menu ${menuOpen ? 'active' : ''}`}>

          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>

          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>

          <a href="#services" onClick={() => setMenuOpen(false)}>
            Services
          </a>

          <a href="#gallery" onClick={() => setMenuOpen(false)}>
            Gallery
          </a>

          <a href="#process" onClick={() => setMenuOpen(false)}>
            Process
          </a>

          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>

        </nav>

      </div>

    </header>
  );
}
