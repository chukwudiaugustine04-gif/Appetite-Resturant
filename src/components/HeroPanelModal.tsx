import { useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  MenuCategory,
  RESTAURANT_INFO,
  TODAYS_MENU,
  getWhatsAppOrderUrl,
} from '../data/restaurant';

export type ActivePanel = 'menu' | 'about' | 'contact' | null;

interface HeroPanelModalProps {
  panel: ActivePanel;
  onClose: () => void;
}

const CATEGORIES: MenuCategory[] = [
  'All',
  'Traditional Soups',
  'Rice Dishes',
  'Parfait & Shawarma',
];

export function HeroPanelModal({ panel, onClose }: HeroPanelModalProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All');
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!panel) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [panel, onClose]);

  if (!panel) return null;

  const filteredItems =
    selectedCategory === 'All'
      ? TODAYS_MENU
      : TODAYS_MENU.filter((item) => item.category === selectedCategory);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-panel-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#28050B]/85 backdrop-blur-md p-3 sm:p-6 animate-modal-backdrop"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90dvh] flex flex-col bg-gradient-to-br from-[#4D0B16] via-[#3B0810] to-[#2B060C] border border-[#FFFDF8]/30 rounded-sm shadow-[0_24px_64px_rgba(14,2,5,0.65)] overflow-hidden animate-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#FFFDF8]/20 shrink-0">
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-[0.08em] text-[#FFE9C7] truncate">
              {RESTAURANT_INFO.name}
            </p>
            <h2
              id="modal-panel-title"
              className="font-display text-xl sm:text-3xl font-bold text-[#FFFDF8] truncate"
            >
              {panel === 'menu' && "Today's Menu"}
              {panel === 'about' && RESTAURANT_INFO.tagline}
              {panel === 'contact' && 'Location & Contact'}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-11 h-11 inline-flex items-center justify-center rounded-sm text-[#FFFDF8] hover:bg-[#C8192B] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8] shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto overscroll-contain">
          {panel === 'menu' && (
            <div>
              <div
                role="tablist"
                aria-label="Filter menu by category"
                className="flex flex-wrap items-center gap-1.5 sm:gap-2 p-1.5 bg-[#32070E] border border-[#FFFDF8]/22 rounded-sm mb-5 sm:mb-6 w-full sm:w-fit"
              >
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`min-h-[40px] px-3 sm:px-3.5 py-2 text-xs font-bold rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8] ${
                        active
                          ? 'bg-[#C8192B] text-[#FFFDF8] shadow-[0_4px_12px_rgba(200,25,43,0.45)]'
                          : 'text-[#FFFDF8] hover:text-[#FFE9C7] hover:bg-[#FFFDF8]/10'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredItems.map((item) => (
                  <article
                    key={item.id}
                    className="group flex flex-col justify-between bg-[#460A14] border border-[#FFFDF8]/25 hover:border-[#FFFDF8]/50 rounded-sm overflow-hidden shadow-[0_6px_18px_rgba(18,2,6,0.32)] transition-all duration-200 hover:-translate-y-[2px]"
                  >
                    {item.image ? (
                      <div className="aspect-[4/3] overflow-hidden bg-[#35070E]">
                        <img
                          src={item.image}
                          alt={item.imageAlt ?? item.name}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover brightness-[1.2] contrast-[1.1] saturate-[1.15] transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : (
                      <div
                        className="aspect-[4/3] flex items-center justify-center border-b border-[#FFFDF8]/18 ring-1 ring-inset ring-[#FFFDF8]/10"
                        style={{
                          background:
                            'radial-gradient(circle at 50% 42%, #721221 0%, #4A0B15 62%, #35070E 100%)',
                        }}
                      >
                        <UtensilsCrossed className="w-7 h-7 text-[#FFE9C7] transition-transform duration-300 ease-out group-hover:scale-110" />
                      </div>
                    )}

                    <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-medium text-[#FFE9C7] mb-1">
                          <span className="tabular-nums text-[#FFFDF8] font-bold">
                            {item.index}
                          </span>{' '}
                          · {item.category}
                        </p>
                        <h3 className="font-display text-xl font-bold text-[#FFFDF8] leading-snug">
                          {item.name}
                        </h3>
                      </div>

                      <a
                        href={getWhatsAppOrderUrl(item.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between w-full min-h-[42px] px-3.5 py-2.5 text-[11px] font-bold tracking-wider uppercase text-[#FFFDF8] bg-[#C8192B] hover:bg-[#E02034] border border-[#FFFDF8]/40 rounded-sm shadow-[0_4px_12px_rgba(200,25,43,0.35)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8]"
                      >
                        <span>Order on WhatsApp</span>
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {panel === 'about' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-center">
              <div className="md:col-span-5 aspect-[3/4] max-w-[230px] sm:max-w-[270px] md:max-w-none mx-auto max-h-[300px] sm:max-h-[340px] md:max-h-[380px] w-full overflow-hidden rounded-sm border border-[#FFFDF8]/25 bg-[#35070E] shadow-[0_10px_28px_rgba(18,2,6,0.4)]">
                <img
                  src="/assets/aistudio/photo_5802992599701328697_x_80ccd8f2.jpg"
                  alt="Appetite Restaurant entrance in GRA Phase 2, Port Harcourt"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover brightness-[1.18] contrast-[1.09] saturate-[1.12]"
                />
              </div>

              <div className="md:col-span-7 space-y-5 sm:space-y-6">
                <p className="text-sm sm:text-base md:text-lg font-medium text-[#FFFDF8] leading-relaxed">
                  {RESTAURANT_INFO.aboutCopy}
                </p>

                <div className="pt-4 sm:pt-5 border-t border-[#FFFDF8]/20 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <p className="text-xs font-bold tracking-wider uppercase text-[#FFE9C7] mb-1.5">
                      Location
                    </p>
                    <p className="text-sm font-medium text-[#FFFDF8] leading-relaxed">
                      {RESTAURANT_INFO.fullAddress}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wider uppercase text-[#FFE9C7] mb-1.5">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href={RESTAURANT_INFO.phoneHref}
                      className="inline-flex items-center min-h-[40px] text-sm font-bold text-[#FFFDF8] hover:text-[#FFE9C7] transition-colors tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8] rounded-sm"
                    >
                      {RESTAURANT_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {panel === 'contact' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-stretch">
              <div className="md:col-span-6 flex flex-col justify-between space-y-5 sm:space-y-6">
                <div className="space-y-4 sm:space-y-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#FFE9C7] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold tracking-wider uppercase text-[#FFE9C7] mb-1">
                        Address
                      </p>
                      <address className="not-italic text-sm sm:text-base font-medium text-[#FFFDF8] leading-relaxed">
                        {RESTAURANT_INFO.addressLine1}
                        <br />
                        {RESTAURANT_INFO.addressLine2}
                        <br />
                        {RESTAURANT_INFO.addressLine3}
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-4 border-t border-[#FFFDF8]/18">
                    <Phone className="w-5 h-5 text-[#FFE9C7] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold tracking-wider uppercase text-[#FFE9C7] mb-1">
                        Phone / WhatsApp
                      </p>
                      <a
                        href={RESTAURANT_INFO.phoneHref}
                        className="inline-flex items-center min-h-[40px] text-base sm:text-lg font-bold text-[#FFFDF8] hover:text-[#FFE9C7] transition-colors tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8] rounded-sm"
                      >
                        {RESTAURANT_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-4 border-t border-[#FFFDF8]/18">
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2.5 w-full min-h-[48px] py-3.5 px-5 text-sm font-bold text-[#FFFDF8] bg-[#C8192B] hover:bg-[#E02034] border border-[#FFFDF8]/45 rounded-sm shadow-[0_6px_20px_rgba(200,25,43,0.45)] transition-all duration-200 hover:-translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8]"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={getWhatsAppOrderUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 w-full min-h-[48px] py-3.5 px-5 text-sm font-bold text-[#6A0915] bg-[#FFF9F0] hover:bg-[#FFFFFF] border border-[#FFFDF8] rounded-sm shadow-[0_6px_18px_rgba(24,3,7,0.3)] transition-all duration-200 hover:-translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>Chat or Order on WhatsApp</span>
                  </a>
                  <a
                    href={RESTAURANT_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] py-2.5 px-5 text-xs font-bold tracking-wider uppercase text-[#FFE9C7] hover:text-[#FFFDF8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8] rounded-sm"
                  >
                    <span>Get Directions in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </div>

              <div className="md:col-span-6 min-h-[220px] sm:min-h-[260px] rounded-sm overflow-hidden border border-[#FFFDF8]/25 bg-[#35070E] shadow-[0_10px_28px_rgba(18,2,6,0.4)]">
                <iframe
                  title="Appetite Restaurant Location Map"
                  src={RESTAURANT_INFO.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[220px] sm:min-h-[260px] border-0"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
