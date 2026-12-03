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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#28050B]/88 backdrop-blur-md p-4 sm:p-6 animate-modal-backdrop"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-gradient-to-br from-[#4D0B16] via-[#3B0810] to-[#2B060C] border border-[#FFFDF8]/30 rounded-sm overflow-hidden animate-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#FFFDF8]/20">
          <div>
            {current.subtitle && (
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFE9C7]">
                {current.subtitle}
              </p>
            )}
            <h3 className="font-display text-2xl font-bold text-[#FFFDF8]">
              {current.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="w-10 h-10 inline-flex items-center justify-center rounded-sm text-[#FFFDF8] hover:bg-[#C8192B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative bg-[#35070E] flex items-center justify-center max-h-[70vh] overflow-hidden">
          <img
            src={current.image}
            alt={current.title}
            referrerPolicy="no-referrer"
            className="max-h-[70vh] w-auto max-w-full object-contain brightness-[1.2] contrast-[1.1] saturate-[1.15]"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  onNavigate((activeIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center rounded-sm bg-[#3B0810]/85 hover:bg-[#C8192B] text-[#FFFDF8] border border-[#FFFDF8]/35 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center rounded-sm bg-[#3B0810]/85 hover:bg-[#C8192B] text-[#FFFDF8] border border-[#FFFDF8]/35 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <div className="px-5 py-4 border-t border-[#FFFDF8]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-xs text-[#FFE9C7] tabular-nums">
            {items.length > 1
              ? `Photo ${activeIndex + 1} of ${items.length}`
              : 'Appetite Restaurant · Port Harcourt'}
          </span>
          <a
            href={getWhatsAppOrderUrl(current.title)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold tracking-wider uppercase text-[#FFFDF8] bg-[#C8192B] hover:bg-[#E02034] border border-[#FFFDF8]/40 rounded-sm shadow-[0_4px_12px_rgba(200,25,43,0.35)] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Order via WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
