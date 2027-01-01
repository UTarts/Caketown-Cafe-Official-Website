import { useEffect, useState } from 'react';
import { Reveal } from '@/components/Reveal';
import { AnimatedHeading } from '@/components/AnimatedHeading';
import { locations } from '@/data/locations';
import { MapPin, Clock, Phone, Navigation, ChevronLeft, ChevronRight } from 'lucide-react';

export function Locations() {
  const [activeId, setActiveId] = useState(locations[0].id);
  const [slideIndex, setSlideIndex] = useState(0);

  const active = locations.find((l) => l.id === activeId) ?? locations[0];
  const slides =
    active.images && active.images.length > 0 ? active.images : [active.image];

  useEffect(() => {
    document.title = 'Caketown Cafe Locations';
  }, []);

  useEffect(() => {
    setSlideIndex(0);
  }, [activeId]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [slides.length, activeId]);

  const handlePrev = () =>
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const handleNext = () =>
    setSlideIndex((prev) => (prev + 1) % slides.length);

  return (
    <>
      {/* Hero */}
      <section className="bg-caketown-cream pt-28 pb-16 px-5 sm:px-8 lg:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-caketown-orange mb-4">
              Our Locations
            </p>
          </Reveal>
          <AnimatedHeading
            lines={['FIND YOUR', 'CAKETOWN.']}
            className="font-display font-extrabold tracking-tightest leading-[0.9] text-caketown-black text-[14vw] sm:text-[10vw] lg:text-[7rem]"
          />
        </div>
      </section>

      {/* Location selector */}
      <section className="bg-white py-12 sm:py-16 px-5 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Location list */}
            <div className="space-y-3">
              {locations.map((loc, i) => (
                <Reveal key={loc.id} delay={i * 80}>
                  <button
                    onClick={() => setActiveId(loc.id)}
                    className={`w-full text-left p-5 sm:p-6 rounded-2xl transition-all duration-300 active:scale-[0.98] ${
                      activeId === loc.id
                        ? 'bg-caketown-black text-white'
                        : 'bg-caketown-cream text-caketown-black hover:bg-caketown-peach/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-display font-bold">
                          {loc.name}
                        </h3>
                        <p className={`text-sm mt-1 ${activeId === loc.id ? 'text-white/50' : 'text-caketown-black/50'}`}>
                          {loc.area}
                        </p>
                      </div>
                      <div
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                          activeId === loc.id
                            ? 'bg-caketown-orange scale-125'
                            : 'bg-caketown-black/15'
                        }`}
                      />
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>

            {/* Detail card */}
            <Reveal delay={100}>
              <div className="lg:sticky lg:top-24 rounded-3xl overflow-hidden shadow-xl">
                <div className="relative w-full h-[280px] sm:h-[380px] overflow-hidden bg-caketown-black group">
                  {slides.map((src, i) => {
                    const isCurrent = i === slideIndex;
                    return (
                      <img
                        key={`${active.id}-${src}`}
                        src={src}
                        alt={`${active.name} — view ${i + 1}`}
                        loading={i === 0 ? 'eager' : 'lazy'}
                        className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out ${
                          isCurrent ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0 pointer-events-none'
                        }`}
                      />
                    );
                  })}

                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent z-20 pointer-events-none" />

                  {slides.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous branch photo"
                        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/45 backdrop-blur-sm text-white flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-caketown-orange transition-all duration-300"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next branch photo"
                        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/45 backdrop-blur-sm text-white flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-caketown-orange transition-all duration-300"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>

                      {/* Slide Indicator Bars */}
                      <div className="absolute bottom-4 inset-x-5 z-20 flex items-center gap-1.5">
                        {slides.map((_, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setSlideIndex(i)}
                            aria-label={`View photo ${i + 1}`}
                            className="h-1 flex-1 bg-white/35 overflow-hidden transition-all"
                          >
                            <span
                              className={`block h-full bg-white transition-all duration-500 ${
                                i === slideIndex ? 'w-full' : 'w-0'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <div className="p-6 sm:p-8 bg-caketown-cream">
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-caketown-black mb-4">
                    {active.name}
                  </h3>
                  <div className="space-y-3 text-sm text-caketown-black/70">
                    <p className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-caketown-orange" />
                      {active.address}
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="w-4 h-4 flex-shrink-0 text-caketown-orange" />
                      {active.hours}
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="w-4 h-4 flex-shrink-0 text-caketown-orange" />
                      {active.phone}
                    </p>
                  </div>
                  <a
                    href={active.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-6 rounded-full bg-caketown-orange text-white px-6 py-3 text-sm font-semibold hover:bg-caketown-orange-dark transition-all duration-300 active:scale-95"
                  >
                    <Navigation className="w-4 h-4" />
                    Get Directions
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}