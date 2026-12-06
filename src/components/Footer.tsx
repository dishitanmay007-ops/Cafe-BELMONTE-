import {Instagram, MapPin, MessageCircle, Phone} from 'lucide-react';
import {BUSINESS_INFO} from '../data/cafeData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#EFE6D8] border-t border-[#231710]/10 text-[#3A271C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#231710]/10">
          <div className="md:col-span-5 space-y-3">
            <a
              href="#top"
              className="font-serif text-3xl font-semibold tracking-tight text-[#231710]"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="font-serif italic text-lg text-[#5C493E]">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="text-sm text-[#5C493E] max-w-sm leading-relaxed">
              A warm restaurant &amp; café destination in Block K, Kalkaji, New Delhi crafted for
              thoughtful plates, freshly brewed coffee, and memorable hospitality.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#B68639] uppercase">
              Explore
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-[#231710] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#231710] transition-colors">
                  Our Menu
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#231710] transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[#231710] transition-colors">
                  Guest Testimonials
                </a>
              </li>
              <li>
                <a href="#reservation" className="hover:text-[#231710] transition-colors">
                  Reserve a Table
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#B68639] uppercase">
              Visit Us
            </h3>
            <div className="space-y-2.5 text-sm">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B68639] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.fullAddress}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B68639] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="tabular-nums hover:text-[#231710] transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#231710] hover:text-[#B68639] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <span aria-hidden="true" className="text-[#231710]/30">
                  ·
                </span>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#231710] hover:text-[#B68639] transition-colors"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                  <span>{BUSINESS_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E5B4F]">
          <p>
            © {year} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>Block K, Kalkaji, New Delhi 110019</p>
        </div>
      </div>
    </footer>
  );
}
