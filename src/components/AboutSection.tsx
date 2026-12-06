import {ABOUT_IMAGE} from '../data/cafeData';
import {ResilientImage} from './ResilientImage';

const PILLARS = [
  {
    number: '01.',
    title: 'Thoughtfully Prepared Plates',
    body: 'From light sharing starters and wood-fired crusts to hearty main courses and delicate patisserie, every plate is prepared to order with care.',
  },
  {
    number: '02.',
    title: 'Specialty Coffee & Refreshing Beverages',
    body: 'Rich espresso pours, velvety lattes, iced cold brews, and balanced house coolers designed to pair effortlessly with every hour of the day.',
  },
  {
    number: '03.',
    title: 'Warm Kalkaji Hospitality',
    body: 'Set in Block K, Kalkaji, our cream travertine tables, dark walnut textures, and soft golden lighting create a welcoming space for every gathering.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#B68639] mb-3">
                Our Story · Block K, Kalkaji
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#231710] leading-[1.12] text-balance">
                A welcoming table in the heart of Kalkaji
              </h2>
              <p className="mt-5 text-base sm:text-lg text-[#3A271C] leading-relaxed">
                Cafe Belmonte was created as an unhurried neighbourhood sanctuary—where refined café
                warmth meets the comfort of freshly prepared cuisine. Whether you arrive for a quiet
                morning cappuccino, an afternoon catch-up over sandwiches and pasta, or an intimate
                evening meal, every detail is shaped around genuine hospitality.
              </p>
            </div>

            <div className="mt-10 divide-y divide-[#231710]/10 border-t border-b border-[#231710]/10">
              {PILLARS.map((pillar) => (
                <div key={pillar.number} className="py-5 flex gap-4 sm:gap-5 items-start">
                  <span className="font-serif text-xl font-semibold text-[#B68639] tabular-nums shrink-0">
                    {pillar.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#231710]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-[#5C493E] leading-relaxed">
                      {pillar.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[380px] sm:min-h-[460px] rounded-3xl overflow-hidden bg-[#EFE6D8]">
              <ResilientImage
                src={ABOUT_IMAGE}
                alt="Sunlit dining atmosphere at Cafe Belmonte with dark oak tables, olive planters, and arched windows"
                fallbackLabel="Cafe Belmonte Dining Room"
                className="w-full h-full lg:h-full object-cover"
              />
              <div className="absolute bottom-5 left-5 right-5 sm:left-6 sm:right-6 rounded-2xl bg-[#FAF6EF]/95 backdrop-blur-sm px-5 py-4 border border-[#231710]/10">
                <p className="font-serif text-lg sm:text-xl font-semibold text-[#231710]">
                  Designed for slow mornings &amp; memorable evenings
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#5C493E]">
                  Dine-In Restaurant &amp; Café · Block K, Kalkaji, New Delhi
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
