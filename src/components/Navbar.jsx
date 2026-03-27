import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/LegaHubIcon.png';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#vision', label: 'Vision' },
    { href: '#solutions', label: 'Solutions' },
    { href: '#how-it-works', label: 'Process' },
    { href: '#why-us', label: 'Why Us' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? 'border-white/10 bg-[#050505]/90 backdrop-blur-xl shadow-lg shadow-black/20'
          : 'border-white/5 bg-[#050505]/80 backdrop-blur-md'
      }`}
    >
      <div className="flex h-16 max-w-7xl mx-auto px-6 items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <img
            src={logo}
            alt="LegaHub Logo"
            className="w-8 h-8 group-hover:scale-105 transition-transform"
          />
          <span className="text-xl font-semibold tracking-tight text-white font-display">
            LEGA<span className="text-accent-300">HUB</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-400">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-azure-400 after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="hidden sm:inline-flex relative group border border-white/10 bg-white/5 hover:bg-white/10 transition-colors text-sm font-medium text-white rounded-full px-5 py-2 overflow-hidden"
          >
            <span className="relative z-10">Partner with Us</span>
            <div className="absolute inset-0 bg-gradient-to-r from-azure-500/20 to-accent-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>

          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/5 bg-[#050505]/95 backdrop-blur-xl">
          <div className="flex flex-col px-6 py-4 gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-neutral-400 hover:text-white transition-colors py-2"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-2 inline-flex items-center justify-center border border-white/10 bg-white/5 text-sm font-medium text-white rounded-full px-5 py-2.5"
              onClick={() => setMobileOpen(false)}
            >
              Partner with Us
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
