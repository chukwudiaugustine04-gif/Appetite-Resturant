import { Expand } from 'lucide-react';
import { motion } from 'motion/react';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/restaurant';

interface GallerySectionProps {
  onSelectPhoto: (index: number) => void;
}

export function GallerySection({ onSelectPhoto }: GallerySectionProps) {
  // Ordered cleanly for an editorial 12-column two-row arrangement matching portrait vs landscape shots
  const orderedPhotos: Array<{
    photo: GalleryPhoto;
    originalIndex: number;
    spanClass: string;
    aspectClass: string;
    objectPosClass?: string;
  }> = [
    {
      photo: GALLERY_PHOTOS[0], // Seafood Okro (landscape)
      originalIndex: 0,
      spanClass: 'lg:col-span-5',
      aspectClass: 'aspect-[4/3] lg:h-[320px] lg:aspect-auto',
    },
    {
      photo: GALLERY_PHOTOS[1], // Storefront (portrait)
      originalIndex: 1,
      spanClass: 'lg:col-span-3',
      aspectClass: 'aspect-[3/4] lg:h-[320px] lg:aspect-auto',
      objectPosClass: 'object-[50%_30%]',
    },
    {
      photo: GALLERY_PHOTOS[2], // Jambalaya Rice (landscape)
      originalIndex: 2,
      spanClass: 'lg:col-span-4',
      aspectClass: 'aspect-[4/3] lg:h-[320px] lg:aspect-auto',
    },
    {
      photo: GALLERY_PHOTOS[3], // Ogbono Soup (landscape)
      originalIndex: 3,
      spanClass: 'lg:col-span-4',
      aspectClass: 'aspect-[4/3] lg:h-[320px] lg:aspect-auto',
    },
    {
      photo: GALLERY_PHOTOS[4], // Welcome Inside (portrait)
      originalIndex: 4,
      spanClass: 'lg:col-span-3',
      aspectClass: 'aspect-[3/4] lg:h-[320px] lg:aspect-auto',
      objectPosClass: 'object-[50%_25%]',
    },
    {
      photo: GALLERY_PHOTOS[5], // Afang Soup (landscape)
      originalIndex: 5,
      spanClass: 'lg:col-span-5',
      aspectClass: 'aspect-[4/3] lg:h-[320px] lg:aspect-auto',
    },
  ];

  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#3B0810] via-[#4A0B14] to-[#3B0810] border-t border-[#FFFDF8]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FFE9C7] mb-3">
              Restaurant Experience
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FFFDF8] tracking-tight">
              Inside &amp; On The Plate
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#FFE9C7]">
            Select any photograph to inspect up close
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
          {orderedPhotos.map(
            ({ photo, originalIndex, spanClass, aspectClass, objectPosClass }, idx) => (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => onSelectPhoto(originalIndex)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.05, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group relative ${spanClass} ${aspectClass} w-full overflow-hidden rounded-sm border border-[#FFFDF8]/25 hover:border-[#C8192B] bg-[#35070E] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8]`}
              >
                <img
                  src={photo.image}
                  alt={photo.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover brightness-[1.2] contrast-[1.1] saturate-[1.15] ${
                    objectPosClass ?? 'object-center'
                  } transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                />
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(59,8,16,0) 48%, rgba(59,8,16,0.72) 100%)',
                  }}
                />
                <div className="absolute top-3.5 right-3.5 w-8 h-8 inline-flex items-center justify-center rounded-sm bg-[#3B0810]/85 border border-[#FFFDF8]/35 text-[#FFFDF8] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Expand className="w-3.5 h-3.5" />
                </div>
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#FFE9C7] mb-0.5">
                      {photo.subtitle}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#FFFDF8] leading-tight">
                      {photo.title}
                    </h3>
                  </div>
                </div>
              </motion.button>
            )
          )}
        </div>
      </div>
    </section>
  );
}
