import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { RigMinderLogo } from '../common/Logo';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Product', href: '#product' },
    { label: 'How it works', href: '#how-it-works' },
    { label: 'Features', href: '#features' },
    { label: 'For businesses', href: '#businesses' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E5E9E9] shadow-xs py-3'
          : 'bg-[#F5F6F4]/80 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a href="#top" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#426F87] rounded-lg">
          <RigMinderLogo size="md" />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#202C34]/80 hover:text-[#172B38] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/app/services"
            className="text-sm font-medium text-[#172B38] hover:text-[#426F87] px-3 py-2 rounded-xl transition-colors"
          >
            Sign in
          </Link>
          <Link
            to="/app/services"
            className="inline-flex items-center gap-2 bg-[#426F87] hover:bg-[#355A6E] text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-all active:scale-[0.98]"
          >
            Try interactive demo
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-xl text-[#172B38] hover:bg-[#EEF2F3] min-w-[44px] min-h-[44px] flex items-center justify-center"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#E5E9E9] px-4 py-4 space-y-2 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-medium text-[#202C34] hover:bg-[#EEF2F3]"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-[#E5E9E9] flex flex-col gap-2">
            <Link
              to="/app/services"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center py-2.5 rounded-xl text-sm font-medium text-[#172B38] bg-[#EEF2F3]"
            >
              Sign in
            </Link>
            <Link
              to="/app/services"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center py-2.5 rounded-xl text-sm font-semibold text-white bg-[#426F87]"
            >
              Try interactive demo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
