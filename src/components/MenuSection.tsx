import { useState } from 'react';
import { Expand, MessageCircle, UtensilsCrossed } from 'lucide-react';
import { motion } from 'motion/react';
import {
  MenuCategory,
  MenuItem,
  TODAYS_MENU,
  getWhatsAppOrderUrl,
} from '../data/restaurant';

interface MenuSectionProps {
  onPreviewPhoto: (image: string, title: string) => void;
}

const CATEGORIES: MenuCategory[] = [
  'All',
  'Traditional Soups',
  'Rice Dishes',
  'Parfait & Shawarma',
];

export function MenuSection({ onPreviewPhoto }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All');

  const filteredItems =
    selectedCategory === 'All'
      ? TODAYS_MENU
      : TODAYS_MENU.filter((item) => item.category === selectedCategory);

  const photographedItems = filteredItems.filter((item) => Boolean(item.image));
  const typographicItems = filteredItems.filter((item) => !item.image);

  return (
    <section
      id="menu"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#3B0810] via-[#4A0B14] to-[#3B0810] border-t border-[#FFFDF8]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-16"
        >
          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FFE9C7] mb-3">
              Signature Menu
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FFFDF8] tracking-tight [text-wrap:balance]">
              Today&apos;s Menu
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="flex flex-wrap items-center gap-2 p-1.5 bg-[#32070E] border border-[#FFFDF8]/22 rounded-sm"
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
                  className={`px-3.5 py-2 text-xs font-bold rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8] ${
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
        </motion.div>

        {/* Photographed Dishes Grid */}
        {photographedItems.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {photographedItems.map((item, idx) => (
              <PhotographedMenuCard
                key={item.id}
                item={item}
                delayIndex={idx}
                onPreviewPhoto={onPreviewPhoto}
              />
            ))}
          </div>
        )}

        {/* Editorial Typographic Menu Cards for Dishes Without Separate Uploads */}
        {typographicItems.length > 0 && (
          <div
            className={
              photographedItems.length > 0
                ? 'pt-8 border-t border-[#FFFDF8]/15'
                : ''
            }
          >
            {photographedItems.length > 0 && (
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#FFE9C7] mb-6">
                More On Today&apos;s Menu
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {typographicItems.map((item, idx) => (
                <TypographicMenuCard
                  key={item.id}
                  item={item}
                  delayIndex={idx}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function PhotographedMenuCard({
  item,
  delayIndex,
  onPreviewPhoto,
}: {
  item: MenuItem;
  delayIndex: number;
  onPreviewPhoto: (image: string, title: string) => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: Math.min(delayIndex * 0.06, 0.24),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex flex-col bg-[#460A14] border border-[#FFFDF8]/25 hover:border-[#FFFDF8]/50 rounded-sm overflow-hidden shadow-[0_6px_18px_rgba(18,2,6,0.32)] transition-colors duration-200"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#35070E]">
        {item.image ? (
          <img
            src={item.image}
            alt={item.imageAlt ?? item.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center brightness-[1.2] contrast-[1.1] saturate-[1.15] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#FFE9C7]/60">
            <UtensilsCrossed className="w-8 h-8" />
          </div>
        )}

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(59,8,16,0) 65%, rgba(59,8,16,0.3) 100%)',
          }}
        />

        {item.image && (
          <button
            type="button"
            onClick={() => onPreviewPhoto(item.image!, item.name)}
            aria-label={`View larger photo of ${item.name}`}
            className="absolute top-3 right-3 w-9 h-9 inline-flex items-center justify-center bg-[#3B0810]/85 hover:bg-[#C8192B] text-[#FFFDF8] border border-[#FFFDF8]/35 rounded-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8]"
          >
            <Expand className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-5">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#FFE9C7] mb-1.5">
            <span className="tabular-nums text-[#FFFDF8] font-bold">
              {item.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{item.category}</span>
          </div>
          <h3 className="font-display text-2xl font-bold text-[#FFFDF8] leading-snug">
            {item.name}
          </h3>
        </div>

        <a
          href={getWhatsAppOrderUrl(item.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-between w-full px-4 py-2.5 text-xs font-bold tracking-wider uppercase text-[#FFFDF8] bg-[#C8192B] hover:bg-[#E02034] border border-[#FFFDF8]/40 rounded-sm shadow-[0_4px_12px_rgba(200,25,43,0.35)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8]"
        >
          <span>Order on WhatsApp</span>
          <MessageCircle className="w-3.5 h-3.5 shrink-0" />
        </a>
      </div>
    </motion.article>
  );
}

function TypographicMenuCard({
  item,
  delayIndex,
}: {
  item: MenuItem;
  delayIndex: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: Math.min(delayIndex * 0.06, 0.24),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex flex-col justify-between p-6 bg-gradient-to-br from-[#520C18] to-[#38070F] border border-[#FFFDF8]/25 hover:border-[#FFFDF8]/50 rounded-sm transition-colors duration-200 min-h-[188px]"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-5">
          <div className="flex items-center gap-2 text-xs text-[#FFE9C7]">
            <span className="tabular-nums text-[#FFFDF8] font-bold">
              {item.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{item.category}</span>
          </div>
          <UtensilsCrossed className="w-4 h-4 text-[#FFE9C7] shrink-0" />
        </div>

        <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold text-[#FFFDF8] leading-snug">
          {item.name}
        </h3>
      </div>

      <a
        href={getWhatsAppOrderUrl(item.name)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center justify-between w-full px-4 py-2.5 text-xs font-bold tracking-wider uppercase text-[#FFFDF8] bg-[#C8192B] hover:bg-[#E02034] border border-[#FFFDF8]/40 rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8]"
      >
        <span>Order on WhatsApp</span>
        <MessageCircle className="w-3.5 h-3.5 shrink-0" />
      </a>
    </motion.article>
  );
}
