import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { RESTAURANT_INFO, getWhatsAppOrderUrl } from '../data/restaurant';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#0D0708] border-t border-[#FAF3EA]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between p-7 sm:p-10 bg-gradient-to-br from-[#280A0F] via-[#19080A] to-[#110607] border border-[#FAF3EA]/12 rounded-sm"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F4CE88] mb-3">
                Location &amp; Contact
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FFFBF5] tracking-tight mb-8">
                {RESTAURANT_INFO.name}
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#F4CE88] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-[#EFE2D7] mb-1">
                      Address
                    </p>
                    <address className="not-italic text-base text-[#FFFBF5] leading-relaxed">
                      {RESTAURANT_INFO.addressLine1}
                      <br />
                      {RESTAURANT_INFO.addressLine2}
                      <br />
                      {RESTAURANT_INFO.addressLine3}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-5 border-t border-[#FAF3EA]/15">
                  <Phone className="w-5 h-5 text-[#F4CE88] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-[#EFE2D7] mb-1">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={RESTAURANT_INFO.phoneHref}
                      className="text-lg font-medium text-[#FFFBF5] hover:text-[#F4CE88] transition-colors tabular-nums"
                    >
                      {RESTAURANT_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Functional Action Buttons */}
            <div className="mt-10 pt-8 border-t border-[#FAF3EA]/15 flex flex-col gap-3">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 w-full py-3.5 px-6 text-sm font-semibold tracking-wide text-[#FFFBF5] bg-[#9E1725] hover:bg-[#B41C2B] border border-[#FAF3EA]/25 rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF3EA]"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
              </a>

              <a
                href={getWhatsAppOrderUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 w-full py-3.5 px-6 text-sm font-semibold tracking-wide text-[#FFFBF5] bg-[#1C090C] hover:bg-[#320C12] border border-[#FAF3EA]/35 rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF3EA]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Chat or Order on WhatsApp</span>
              </a>

              <a
                href={RESTAURANT_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-6 text-xs font-semibold tracking-wider uppercase text-[#F3EAE0] hover:text-[#FFFBF5] transition-colors"
              >
                <span>Open Directions in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </motion.div>

          {/* Embedded Map & Directions Panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col bg-[#16080A] border border-[#FAF3EA]/12 rounded-sm overflow-hidden min-h-[380px] sm:min-h-[460px]"
          >
            <div className="relative flex-1 min-h-[320px]">
              <iframe
                title="Appetite Restaurant Location Map — 37 King Perekule Road, GRA Phase 2, Port Harcourt City"
                src={RESTAURANT_INFO.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[320px] lg:absolute lg:inset-0 border-0 grayscale-[20%] contrast-[1.05]"
              />
            </div>
            <div className="px-6 py-4 bg-[#140709] border-t border-[#FAF3EA]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-[#F3EAE0]">
                {RESTAURANT_INFO.fullAddress}
              </p>
              <a
                href={RESTAURANT_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#F4CE88] hover:text-[#FFFBF5] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
