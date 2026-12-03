import { NAV_LINKS, RESTAURANT_INFO } from '../data/restaurant';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="bg-[#090405] border-t border-[#FAF3EA]/10 py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#FAF3EA]/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#home"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF3EA]/60 rounded-sm"
            >
              <BrandLogo />
            </a>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F4CE88] pt-1">
              {RESTAURANT_INFO.name}
            </p>
            <p className="font-display text-xl italic text-[#FFFBF5]">
              {RESTAURANT_INFO.tagline}
            </p>
          </div>

          {/* Address & Phone */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#E8D8CC]">
              Visit &amp; Contact
            </p>
            <p className="text-sm text-[#F3EAE0] leading-relaxed">
              {RESTAURANT_INFO.addressLine1}
              <br />
              {RESTAURANT_INFO.addressLine2} {RESTAURANT_INFO.addressLine3}
            </p>
            <p>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="text-sm font-medium text-[#FFFBF5] hover:text-[#F4CE88] transition-colors tabular-nums"
              >
                {RESTAURANT_INFO.phoneDisplay}
              </a>
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#E8D8CC]">
              Navigation
            </p>
            <nav aria-label="Footer Navigation" className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#F3EAE0] hover:text-[#FFFBF5] transition-colors w-fit"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#E8D8CC]/80">
          <p>&copy; {new Date().getFullYear()} Appetite Restaurant. All rights reserved.</p>
          <p>Port Harcourt City, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
