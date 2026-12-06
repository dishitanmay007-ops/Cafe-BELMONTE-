import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {BUSINESS_INFO} from '../data/cafeData';

const NAV_LINKS = [
  {label: 'About', href: '#about'},
  {label: 'Menu', href: '#menu'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Testimonials', href: '#testimonials'},
  {label: 'Contact', href: '#contact'},
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#FAF6EF]/95 backdrop-blur-md border-b border-[#231710]/10 shadow-xs'
          : 'bg-[#FAF6EF]/90 backdrop-blur-sm border-b border-[#231710]/8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-serif text-2xl sm:text-[1.65rem] font-semibold tracking-tight text-[#231710] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68639] rounded-sm"
        >
          {BUSINESS_INFO.name}
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3A271C]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#231710] transition-colors duration-150 after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#B68639] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68639] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#reservation"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#FAF6EF] bg-[#231710] hover:bg-[#3A271C] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68639] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6EF]"
          >
            Reserve a Table
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#231710]/15 text-[#231710] hover:bg-[#EFE6D8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68639]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#231710]/10 bg-[#FAF6EF] px-4 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="px-3 py-3 text-base font-medium text-[#231710] hover:bg-[#EFE6D8] rounded-xl transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#reservation"
              onClick={handleLinkClick}
              className="mt-2 inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#FAF6EF] bg-[#231710] hover:bg-[#3A271C] rounded-full transition-colors"
            >
              Reserve a Table
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
