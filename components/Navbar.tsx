import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './Button';

interface NavbarProps {
  onRequestAccess: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onRequestAccess }) => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === '/';

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 border-b ${scrolled ? 'bg-background/90 backdrop-blur-md border-white/5 py-3' : 'bg-transparent border-transparent py-5'
        }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight text-white hover:opacity-80 transition-opacity flex gap-1.5">
          <img
            src="/logo.png"
            alt="Merit Logo"
            className="h-6 w-6 object-fit"
          />
          Stevve
        </Link>

        <div className="flex items-center gap-8">
          <div className="hidden md:flex items-center gap-6">
            <Link to="/pricing" className="text-sm font-medium text-textMuted hover:text-white transition-colors">
              Pricing
            </Link>
          </div>
          <Button onClick={onRequestAccess}>
            Request Access
          </Button>
        </div>
      </div>
    </nav>
  );
};
