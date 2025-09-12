import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const navOptions = [
  { key: 'home', label: 'Home', href: '/' },
  { key: 'menu', label: 'Menu', href: '/menu' },
  { key: 'contact', label: 'Contact', href: '/contact' },
];

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        menuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        hamburgerRef.current &&
        !hamburgerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <header className="header">
      <div className="header-content">
        <h1>
          <Link to="/" className="logo-link">
            <img src="logo.png" alt="Ristorante Logo" />
          </Link>
        </h1>
        <nav ref={menuRef} className={`nav ${menuOpen ? 'open' : ''}`}>
          <ul>
            {navOptions.map(option => (
              <li
                key={option.key}
                onMouseEnter={() => setHovered(option.key)}
                onMouseLeave={() => setHovered(null)}
              >
                {hovered === option.key && <span className="arrow">&#9654;</span>}
                <Link to={option.href} onClick={() => setMenuOpen(false)}>{option.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <button ref={hamburgerRef} className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </div>
    </header>
  );
};

export default Header;
