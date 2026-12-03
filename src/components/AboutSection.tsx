import { motion } from 'motion/react';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#0D0708] border-t border-[#FAF3EA]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Real Restaurant Entrance Photo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative overflow-hidden rounded-sm border border-[#FAF3EA]/12 bg-[#16080A] min-h-[340px] sm:min-h-[420px]"
          >
            <img
              src="/assets/aistudio/photo_5802992599701328697_x_80ccd8f2.jpg"
              alt="Entrance doorway of Appetite Restaurant in GRA Phase 2, Port Harcourt"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center brightness-[1.06] contrast-[1.04] lg:absolute lg:inset-0"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(13,7,8,0.05) 0%, rgba(13,7,8,0.56) 100%)',
              }}
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs font-medium text-[#FFFBF5]">
              <span>Appetite Restaurant</span>
              <span>GRA Phase 2</span>
            </div>
          </motion.div>

          {/* Editorial Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between p-7 sm:p-10 lg:p-12 bg-gradient-to-br from-[#260A0E] via-[#18080A] to-[#110607] border border-[#FAF3EA]/15 rounded-sm"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F4CE88] mb-3">
                About Appetite Restaurant
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#FFFBF5] leading-[1.12] [text-wrap:balance] mb-6">
                {RESTAURANT_INFO.tagline}
              </h2>
              <p className="text-base sm:text-lg text-[#F3EAE0] leading-relaxed max-w-[62ch]">
                {RESTAURANT_INFO.aboutCopy}
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#FAF3EA]/15 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#F4CE88] mb-2">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>Location</span>
                </div>
                <p className="text-sm text-[#FFFBF5] leading-relaxed">
                  {RESTAURANT_INFO.fullAddress}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#F4CE88] mb-2">
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  <span>Phone &amp; WhatsApp</span>
                </div>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FFFBF5] hover:text-[#F4CE88] transition-colors tabular-nums"
                >
                  <span>{RESTAURANT_INFO.phoneDisplay}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
