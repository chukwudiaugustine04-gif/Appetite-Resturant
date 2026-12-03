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
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#0D0708] via-[#17080A] to-[#0D0708] border-t border-[#FAF3EA]/8"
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
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F4CE88] mb-3">
              Signature Menu
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FFFBF5] tracking-tight [text-wrap:balance]">
              Today&apos;s Menu
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="flex flex-wrap items-center gap-2 p-1.5 bg-[#1D090C] border border-[#FAF3EA]/15 rounded-sm"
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
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF3EA]/70 ${
                    active
                      ? 'bg-[#9E1725] text-[#FFFBF5]'
                      : 'text-[#EFE2D7] hover:text-[#FFFBF5] hover:bg-[#FAF3EA]/8'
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
                ? 'pt-8 border-t border-[#FAF3EA]/10'
                : ''
            }
          >
            {photographedItems.length > 0 && (
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#EFE2D7] mb-6">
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
      className="group flex flex-col bg-[#16080A] border border-[#FAF3EA]/10 hover:border-[#A81B29]/60 rounded-sm overflow-hidden transition-colors duration-200"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#230B0E]">
        {item.image ? (
          <img
            src={item.image}
            alt={item.imageAlt ?? item.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center brightness-[1.06] contrast-[1.04] saturate-[1.05] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#D5C6BE]/40">
            <UtensilsCrossed className="w-8 h-8" />
          </div>
        )}

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(13,7,8,0) 65%, rgba(13,7,8,0.35) 100%)',
          }}
        />

        {item.image && (
          <button
            type="button"
            onClick={() => onPreviewPhoto(item.image!, item.name)}
            aria-label={`View larger photo of ${item.name}`}
            className="absolute top-3 right-3 w-9 h-9 inline-flex items-center justify-center bg-[#0D0708]/80 hover:bg-[#9E1725] text-[#FFFBF5] border border-[#FAF3EA]/25 rounded-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF3EA]"
          >
            <Expand className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-5">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#E8D8CC] mb-1.5">
            <span className="tabular-nums text-[#F4CE88] font-semibold">
              {item.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{item.category}</span>
          </div>
          <h3 className="font-display text-2xl font-semibold text-[#FFFBF5] leading-snug">
            {item.name}
          </h3>
        </div>

        <a
          href={getWhatsAppOrderUrl(item.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-between w-full px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#FFFBF5] bg-[#2B0C11] hover:bg-[#9E1725] border border-[#FAF3EA]/20 rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF3EA]"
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
      className="group flex flex-col justify-between p-6 bg-gradient-to-br from-[#21090D] to-[#130709] border border-[#FAF3EA]/12 hover:border-[#A81B29]/65 rounded-sm transition-colors duration-200 min-h-[188px]"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-5">
          <div className="flex items-center gap-2 text-xs text-[#E8D8CC]">
            <span className="tabular-nums text-[#F4CE88] font-semibold">
              {item.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{item.category}</span>
          </div>
          <UtensilsCrossed className="w-4 h-4 text-[#C41E2E] shrink-0" />
        </div>

        <h3 className="font-display text-2xl sm:text-[1.7rem] font-semibold text-[#FFFBF5] leading-snug">
          {item.name}
        </h3>
      </div>

      <a
        href={getWhatsAppOrderUrl(item.name)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center justify-between w-full px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#FFFBF5] bg-[#1C080B] hover:bg-[#9E1725] border border-[#FAF3EA]/20 rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF3EA]"
      >
        <span>Order on WhatsApp</span>
        <MessageCircle className="w-3.5 h-3.5 shrink-0" />
      </a>
    </motion.article>
  );
}
