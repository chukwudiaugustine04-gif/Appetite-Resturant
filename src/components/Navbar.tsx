import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, getWhatsAppOrderUrl } from '../data/restaurant';
import { BrandLogo } from './BrandLogo';
import { ActivePanel } from './HeroPanelModal';

interface NavbarProps {
  activePanel: ActivePanel;
  onOpenPanel: (panel: ActivePanel) => void;
}

export function Navbar({ activePanel, onOpenPanel }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (href === '#home') {
      onOpenPanel(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (href === '#menu') {
      onOpenPanel('menu');
    } else if (href === '#about') {
      onOpenPanel('about');
    } else if (href === '#contact') {
      onOpenPanel('contact');
    }
  };

  const isLinkActive = (href: string) => {
    if (href === '#home') return activePanel === null;
    if (href === '#menu') return activePanel === 'menu';
    if (href === '#about') return activePanel === 'about';
    if (href === '#contact') return activePanel === 'contact';
    return false;
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 inset-x-0 z-40 safe-pt-header transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#3B0810]/95 backdrop-blur-md border-b border-[#FFFDF8]/22 shadow-[0_6px_24px_rgba(24,3,7,0.38)]'
          : 'bg-gradient-to-b from-[#3B0810]/80 via-[#3B0810]/36 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] sm:h-[84px] flex items-center justify-between gap-4 md:gap-6 lg:gap-8">
        {/* Zone 1: Uploaded Official Restaurant Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8]/85 rounded-[11px] shrink-0 transition-transform duration-200 hover:scale-[1.02]"
          aria-label="Appetite Restaurant Home"
        >
          <BrandLogo />
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-9 text-sm lg:text-[15px] font-bold tracking-[0.02em] text-[#FFFDF8] [text-shadow:0_2px_10px_rgba(24,3,7,0.9)]"
        >
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <button
                key={link.href}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleNavClick(link.href)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2.5px] after:bg-[#E02034] after:origin-left after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:text-[#FFFDF8] focus-visible:ring-2 focus-visible:ring-[#FFFDF8]/80 rounded-sm ${
                  active
                    ? 'text-[#FFE9C7] after:scale-x-100'
                    : 'hover:text-[#FFE9C7] after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={getWhatsAppOrderUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center px-5 lg:px-6 py-2.5 lg:py-3 text-xs font-bold tracking-wider uppercase text-[#FFFDF8] bg-[#C8192B] hover:bg-[#E02034] active:bg-[#B01424] border border-[#FFFDF8]/55 rounded-sm shadow-[0_6px_22px_rgba(200,25,43,0.5)] transition-all duration-200 hover:-translate-y-[1px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8]"
          >
            Order Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#FFFDF8] bg-[#4A0B14]/75 hover:bg-[#C8192B] border border-[#FFFDF8]/35 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden max-h-[calc(100dvh-68px)] sm:max-h-[calc(100dvh-84px)] overflow-y-auto overscroll-contain bg-[#35070E] border-t border-[#FFFDF8]/20 px-4 sm:px-6 py-5 shadow-2xl animate-modal-backdrop">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <button
                  key={link.href}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => handleNavClick(link.href)}
                  className={`min-h-[44px] py-2.5 text-left text-base font-bold border-b border-[#FFFDF8]/16 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8]/80 rounded-sm ${
                    active
                      ? 'text-[#FFE9C7]'
                      : 'text-[#FFFDF8] hover:text-[#FFE9C7]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <a
              href={getWhatsAppOrderUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center w-full min-h-[48px] py-3.5 px-5 text-xs font-bold tracking-wider uppercase text-[#FFFDF8] bg-[#C8192B] hover:bg-[#E02034] border border-[#FFFDF8]/45 rounded-sm shadow-[0_6px_18px_rgba(200,25,43,0.45)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8]"
            >
              Order on WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
