import { useEffect, useRef, useState } from 'react';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { HERO_SLIDES, RESTAURANT_INFO } from '../data/restaurant';
import { ActivePanel } from './HeroPanelModal';

const SLIDE_DURATION_MS = 3000;

interface HeroSectionProps {
  onOpenPanel: (panel: ActivePanel) => void;
}

export function HeroSection({ onOpenPanel }: HeroSectionProps) {
  const [slideState, setSlideState] = useState<{
    activeIndex: number;
    prevIndex: number;
  }>({ activeIndex: 0, prevIndex: 0 });
  const loadedRef = useRef<Record<string, boolean>>({});

  // Preload and decode all hero photographs so transitions happen immediately without blanks
  useEffect(() => {
    let cancelled = false;

    HERO_SLIDES.forEach((slide, idx) => {
      if (idx === 0) {
        loadedRef.current[slide.id] = true;
      }

      const img = new Image();
      img.src = slide.image;

      const markReady = () => {
        if (!cancelled) {
          loadedRef.current[slide.id] = true;
        }
      };

      if (img.complete && img.naturalWidth > 0) {
        if (typeof img.decode === 'function') {
          img.decode().then(markReady).catch(markReady);
        } else {
          markReady();
        }
      } else {
        loadedRef.current[slide.id] = loadedRef.current[slide.id] ?? false;
        img.onload = () => {
          if (typeof img.decode === 'function') {
            img.decode().then(markReady).catch(markReady);
          } else {
            markReady();
          }
        };
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Fast, continuous automatic slideshow: 3s per photograph, 0.5s direct photo-over-photo crossfade
  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideState((prev) => {
        const next = (prev.activeIndex + 1) % HERO_SLIDES.length;
        const nextSlide = HERO_SLIDES[next];
        if (loadedRef.current[nextSlide.id] !== true) {
          return prev;
        }
        return {
          activeIndex: next,
          prevIndex: prev.activeIndex,
        };
      });
    }, SLIDE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, []);

  const { activeIndex, prevIndex } = slideState;

  return (
    <section
      id="home"
      className="relative min-h-[100svh] min-h-[100dvh] w-full flex items-end lg:items-center overflow-hidden bg-[#3B0810]"
    >
      {/* Full-screen direct photo-to-photo crossfading hero background stage */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Aspect-balanced photographic frame on desktop preserving natural 4:3 framing and clarity */}
        <div className="relative w-full h-full lg:ml-auto lg:w-[75%]">
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            const isPrev = index === prevIndex && prevIndex !== activeIndex;

            // Keep the previous photograph at 100% opacity at z-10 while the next photograph
            // fades in smoothly from 0 -> 1 over 500ms at z-20 so no background ever shows between slides.
            const layerClass = isActive
              ? 'opacity-100 z-20 transition-opacity duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)]'
              : isPrev
                ? 'opacity-100 z-10 transition-none'
                : 'opacity-0 z-0 transition-none pointer-events-none';

            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 will-change-opacity ${layerClass}`}
              >
                {/* Desktop / Laptop (lg+): Exact preserved hero photographic framing */}
                <img
                  src={slide.image}
                  alt={slide.alt}
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  onLoad={() => {
                    loadedRef.current[slide.id] = true;
                  }}
                  style={{ objectPosition: slide.objectPosition }}
                  className="hidden lg:block w-full h-full object-cover brightness-[1.24] contrast-[1.12] saturate-[1.16] select-none"
                />

                {/* Mobile / Tablet (< lg): Softly blurred ambient extension + uncropped naturally proportioned food photo */}
                <div className="lg:hidden relative w-full h-full overflow-hidden">
                  <img
                    src={slide.image}
                    alt=""
                    aria-hidden="true"
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: slide.objectPosition }}
                    className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl brightness-[1.08] contrast-[1.06] saturate-[1.18] select-none pointer-events-none"
                  />
                  <div className="relative z-10 w-full h-full flex items-center justify-center hero-mobile-foreground-wrap">
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      onLoad={() => {
                        loadedRef.current[slide.id] = true;
                      }}
                      style={{ objectPosition: slide.objectPosition }}
                      className="w-full max-h-full object-contain hero-mobile-photo-mask brightness-[1.22] contrast-[1.1] saturate-[1.15] select-none"
                    />
                  </div>
                </div>
              </div>
            );
          })}

          {/* Rich burgundy left-edge feather into the brand canvas on desktop */}
          <div
            className="hidden lg:block absolute inset-y-0 left-0 w-48 z-20 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, #3B0810 0%, rgba(59, 8, 16, 0.72) 38%, rgba(59, 8, 16, 0.18) 74%, rgba(59, 8, 16, 0) 100%)',
            }}
          />
        </div>

        {/* Localized rich burgundy contrast veil behind text only — leaves food bright and vivid */}
        <div
          className="hidden lg:block absolute inset-0 z-20 pointer-events-none"
          style={{
            background:
              'linear-gradient(95deg, rgba(59, 8, 16, 0.82) 0%, rgba(78, 11, 22, 0.44) 28%, rgba(59, 8, 16, 0) 48%)',
          }}
        />
        <div
          className="lg:hidden absolute inset-0 z-20 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(59, 8, 16, 0.42) 0%, rgba(59, 8, 16, 0) 14%, rgba(59, 8, 16, 0) 54%, rgba(59, 8, 16, 0.68) 76%, rgba(59, 8, 16, 0.9) 100%)',
          }}
        />
      </div>

      {/* Stationary Hero Branding & Primary Call-to-Action Buttons */}
      <div className="relative z-30 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10 sm:pt-28 sm:pb-16 lg:py-28 safe-pb-hero hero-content-wrap">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-3 mb-3 sm:mb-4">
            <span
              aria-hidden="true"
              className="w-7 sm:w-8 h-[2.5px] bg-[#E02034] shrink-0"
            />
            <p className="text-xs min-[360px]:text-sm sm:text-base font-bold tracking-[0.06em] text-[#FFFDF8] [text-shadow:0_2px_12px_rgba(32,4,8,0.92)]">
              {RESTAURANT_INFO.name}
            </p>
          </div>

          <h1 className="hero-heading-responsive font-display text-[clamp(1.9rem,8.4vw,2.65rem)] sm:text-[clamp(2.65rem,5.4vw,4.75rem)] font-bold leading-[1.06] sm:leading-[1.04] tracking-[-0.015em] text-[#FFFDF8] [text-shadow:0_4px_24px_rgba(32,4,8,0.88),0_1px_4px_rgba(32,4,8,0.92)] [text-wrap:balance] mb-4 sm:mb-5">
            {RESTAURANT_INFO.heroStatement}
          </h1>

          <p className="hero-tagline-responsive text-sm sm:text-lg font-bold tracking-[0.14em] sm:tracking-[0.16em] uppercase text-[#FFE9C7] [text-shadow:0_2px_14px_rgba(32,4,8,0.92)] mb-6 sm:mb-9">
            {RESTAURANT_INFO.tagline}
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => onOpenPanel('menu')}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-5 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-[15px] font-bold tracking-wide text-[#FFFDF8] bg-[#C8192B] hover:bg-[#E02034] active:bg-[#B01424] border border-[#FFFDF8]/55 rounded-sm shadow-[0_10px_28px_rgba(200,25,43,0.52)] transition-all duration-200 hover:-translate-y-[1px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8]"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onOpenPanel('contact')}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-5 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-[15px] font-bold tracking-wide text-[#6A0915] bg-[#FFF9F0] hover:bg-[#FFFFFF] border border-[#FFFDF8] rounded-sm shadow-[0_10px_28px_rgba(24,3,7,0.42)] transition-all duration-200 hover:-translate-y-[1px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8]"
            >
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span>Order / Contact Us</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
