import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, ExternalLink, Instagram, X} from 'lucide-react';
import {BUSINESS_INFO, GALLERY_PHOTOS} from '../data/cafeData';
import {GalleryCategory} from '../types/cafe';
import {ResilientImage} from './ResilientImage';

const GALLERY_FILTERS: GalleryCategory[] = [
  'All',
  'Interiors',
  'Food',
  'Coffee & Beverages',
  'Dining Atmosphere',
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visiblePhotos =
    filter === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === filter);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, visiblePhotos.length]);

  const activePhoto = selectedIndex !== null ? visiblePhotos[selectedIndex] : null;

  return (
    <section id="gallery" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#B68639] mb-2">
              Visual Journal · Interiors &amp; Table
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#231710] leading-tight text-balance">
              Inside Cafe Belmonte
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5C493E] leading-relaxed">
              Sunlit arches, fresh kitchen plates, espresso pours, and the inviting warmth of our
              Kalkaji dining room.
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {GALLERY_FILTERS.map((cat) => {
              const active = cat === filter;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat);
                    setSelectedIndex(null);
                  }}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68639] ${
                    active
                      ? 'bg-[#231710] text-[#FAF6EF]'
                      : 'bg-[#EFE6D8] text-[#3A271C] hover:bg-[#E2D5C1]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={`group relative rounded-3xl overflow-hidden bg-[#EFE6D8] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68639] ${
                photo.aspect === 'wide' && filter === 'All' ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="aspect-[4/3] sm:aspect-auto sm:h-[320px] lg:h-[340px] w-full overflow-hidden">
                <ResilientImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackLabel={photo.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1A100A]/80 via-[#1A100A]/15 to-transparent opacity-90"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#D4AA63]">{photo.category}</p>
                  <h3 className="mt-0.5 font-serif text-xl sm:text-2xl font-semibold text-white">
                    {photo.title}
                  </h3>
                </div>
                <span className="text-xs font-medium text-white/85 group-hover:text-white transition-colors whitespace-nowrap shrink-0">
                  View
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Instagram Integration Strip */}
        <div className="mt-12 rounded-3xl bg-white border border-[#231710]/8 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#EFE6D8] flex items-center justify-center text-[#231710] shrink-0">
              <Instagram className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#B68639]">Instagram · Community</p>
              <h3 className="font-serif text-2xl font-semibold text-[#231710]">
                Follow {BUSINESS_INFO.instagramHandle}
              </h3>
              <p className="mt-1 text-sm text-[#5C493E]">
                Daily coffee pours, kitchen moments, and evening ambience straight from our Kalkaji
                café.
              </p>
            </div>
          </div>

          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#231710] hover:bg-[#3A271C] text-[#FAF6EF] text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68639]"
          >
            <span>Open Instagram</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 bg-[#1A100A]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#231710] rounded-3xl overflow-hidden border border-white/10"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close photo preview"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#1A100A]/70 hover:bg-[#1A100A] text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AA63]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#1A100A]">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackLabel={activePhoto.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="px-6 py-4 flex items-center justify-between gap-4 text-[#FAF6EF]">
              <div>
                <p className="text-xs text-[#D4AA63]">{activePhoto.category}</p>
                <p className="font-serif text-xl font-semibold">{activePhoto.title}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) =>
                      prev === null
                        ? null
                        : (prev - 1 + visiblePhotos.length) % visiblePhotos.length,
                    )
                  }
                  aria-label="Previous photo"
                  className="w-10 h-10 rounded-full border border-white/20 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) =>
                      prev === null ? null : (prev + 1) % visiblePhotos.length,
                    )
                  }
                  aria-label="Next photo"
                  className="w-10 h-10 rounded-full border border-white/20 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
