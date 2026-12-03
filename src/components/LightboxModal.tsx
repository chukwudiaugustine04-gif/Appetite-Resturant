import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import { getWhatsAppOrderUrl } from '../data/restaurant';

export interface LightboxItem {
  image: string;
  title: string;
  subtitle?: string;
}

interface LightboxModalProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        onNavigate((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, items.length, onClose, onNavigate]);

  if (activeIndex === null || !items[activeIndex]) {
    return null;
  }

  const current = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0708]/92 backdrop-blur-md p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#16080A] border border-[#FAF3EA]/15 rounded-sm overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#FAF3EA]/10">
          <div>
            {current.subtitle && (
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#E6B96E]">
                {current.subtitle}
              </p>
            )}
            <h3 className="font-display text-2xl font-semibold text-[#FAF3EA]">
              {current.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="w-10 h-10 inline-flex items-center justify-center rounded-sm text-[#FAF3EA] hover:bg-[#FAF3EA]/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF3EA]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative bg-[#0D0708] flex items-center justify-center max-h-[70vh] overflow-hidden">
          <img
            src={current.image}
            alt={current.title}
            referrerPolicy="no-referrer"
            className="max-h-[70vh] w-auto max-w-full object-contain brightness-[1.06] contrast-[1.04]"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  onNavigate((activeIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center rounded-sm bg-[#0D0708]/85 hover:bg-[#9E1725] text-[#FFFBF5] border border-[#FAF3EA]/25 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center rounded-sm bg-[#0D0708]/85 hover:bg-[#9E1725] text-[#FFFBF5] border border-[#FAF3EA]/25 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <div className="px-5 py-4 border-t border-[#FAF3EA]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-xs text-[#EFE2D7] tabular-nums">
            {items.length > 1
              ? `Photo ${activeIndex + 1} of ${items.length}`
              : 'Appetite Restaurant · Port Harcourt'}
          </span>
          <a
            href={getWhatsAppOrderUrl(current.title)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#FFFBF5] bg-[#9E1725] hover:bg-[#B41C2B] rounded-sm transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Order via WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
