import { NAV_LINKS, RESTAURANT_INFO } from '../data/restaurant';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="bg-[#2B060C] border-t border-[#FFFDF8]/15 py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#FFFDF8]/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#home"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8]/80 rounded-[11px]"
            >
              <BrandLogo />
            </a>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#FFE9C7] pt-1">
              {RESTAURANT_INFO.name}
            </p>
            <p className="font-display text-xl italic text-[#FFFDF8]">
              {RESTAURANT_INFO.tagline}
            </p>
          </div>

          {/* Address & Phone */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#FFE9C7]">
              Visit &amp; Contact
            </p>
            <p className="text-sm text-[#FFFDF8] leading-relaxed">
              {RESTAURANT_INFO.addressLine1}
              <br />
              {RESTAURANT_INFO.addressLine2} {RESTAURANT_INFO.addressLine3}
            </p>
            <p>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="text-sm font-bold text-[#FFFDF8] hover:text-[#FFE9C7] transition-colors tabular-nums"
              >
                {RESTAURANT_INFO.phoneDisplay}
              </a>
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#FFE9C7]">
              Navigation
            </p>
            <nav aria-label="Footer Navigation" className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-[#FFFDF8] hover:text-[#FFE9C7] transition-colors w-fit"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#FFE9C7]/85">
          <p>&copy; {new Date().getFullYear()} {RESTAURANT_INFO.name}. All rights reserved.</p>
          <p>Port Harcourt City, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
