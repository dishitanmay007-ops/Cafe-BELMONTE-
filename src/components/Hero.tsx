import {motion} from 'motion/react';
import {ArrowRight, MapPin, Phone} from 'lucide-react';
import {BUSINESS_INFO, HERO_IMAGE} from '../data/cafeData';
import {ResilientImage} from './ResilientImage';

export function Hero() {
  return (
    <section id="top" className="pt-4 pb-10 sm:pt-6 sm:pb-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-[#231710] min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex items-end shadow-sm">
          <ResilientImage
            src={HERO_IMAGE}
            alt="Warm sunlit interior of Cafe Belmonte with travertine tables, dark walnut seating, and brushed brass lamps"
            fallbackLabel="Cafe Belmonte — Kalkaji, New Delhi"
            loading="eager"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1A100A]/90 via-[#231710]/50 to-[#231710]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#1A100A]/70 via-[#1A100A]/25 to-transparent"
          />

          <div className="relative z-10 w-full p-6 sm:p-10 lg:p-14">
            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
              className="max-w-3xl"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium tracking-wide text-[#EFE6D8]/90 mb-4">
                <span>{BUSINESS_INFO.category}</span>
                <span aria-hidden="true" className="text-[#D4AA63]">
                  ·
                </span>
                <span>Block K, Kalkaji, New Delhi</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[4rem] font-semibold tracking-tight text-white leading-[1.06] text-balance">
                WELCOME TO CAFE BELMONTE
              </h1>

              <p className="mt-4 font-serif italic text-xl sm:text-2xl lg:text-[1.75rem] text-[#E9D8B8] leading-snug">
                {BUSINESS_INFO.tagline}
              </p>

              <p className="mt-4 text-sm sm:text-base text-[#FAF6EF]/85 max-w-xl leading-relaxed">
                A serene neighbourhood destination in Kalkaji crafted for freshly brewed coffee,
                comforting kitchen plates, and unhurried conversations from morning espresso to
                candlelit dinners.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D4AA63] hover:bg-[#C69749] text-[#231710] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Explore Our Menu</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-white/45 bg-white/10 hover:bg-white/20 backdrop-blur-xs text-white text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AA63]"
                >
                  Contact Us
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 rounded-2xl bg-white border border-[#231710]/8 px-6 py-4">
          <div className="flex items-center gap-3 text-sm text-[#3A271C]">
            <MapPin className="w-4 h-4 text-[#B68639] shrink-0" aria-hidden="true" />
            <div>
              <span className="font-semibold text-[#231710]">Address: </span>
              <span>{BUSINESS_INFO.addressLine}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm text-[#3A271C] md:justify-center">
            <Phone className="w-4 h-4 text-[#B68639] shrink-0" aria-hidden="true" />
            <div>
              <span className="font-semibold text-[#231710]">Reservations: </span>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="tabular-nums underline decoration-[#B68639]/50 underline-offset-4 hover:text-[#B68639] transition-colors"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-[#3A271C] md:justify-end">
            <span className="font-semibold text-[#231710]">Experience:</span>
            <span>All-Day Dining · Specialty Coffee · Patisserie</span>
          </div>
        </div>
      </div>
    </section>
  );
}
