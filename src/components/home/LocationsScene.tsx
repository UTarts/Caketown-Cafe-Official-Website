import { useEffect, useRef, useState } from 'react';
import { Reveal } from '@/components/Reveal';
import { AnimatedHeading } from '@/components/AnimatedHeading';
import { useCaketown } from '@/context/CaketownStore';
import { MapPin, Clock, Phone, Navigation, ChevronLeft, ChevronRight } from 'lucide-react';

export function LocationsScene() {
  const { locationsList } = useCaketown();
  const sectionRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);

  const [activeId, setActiveId] = useState(locationsList[0]?.id || 'chowk-bajaja');
  const [slideIndex, setSlideIndex] = useState(0);
  const [inView, setInView] = useState(false);

  const active = locationsList.find((l) => l.id === activeId) ?? locationsList[0];
  const slides =
    active?.images && active.images.length > 0
      ? active.images
      : active?.image
      ? [active.image]
      : [];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '100px 0px', threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setSlideIndex(0);
  }, [activeId]);

  // Only advance slides while section is visible on screen
  useEffect(() => {
    if (slides.length <= 1 || !inView) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [slides.length, activeId, inView]);

  if (!active) return null;

  const handlePrev = () =>
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const handleNext = () =>
    setSlideIndex((prev) => (prev + 1) % slides.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || slides.length <= 1) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 40) handlePrev();
    else if (delta < -40) handleNext();
    touchStartX.current = null;
  };

  const nextSlideIndex = slides.length > 0 ? (slideIndex + 1) % slides.length : 0;

  return (
    <section
      ref={sectionRef}
      className="bg-caketown-cream py-16 sm:py-24 lg:py-32 px-4 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 sm:mb-12 gap-5 sm:gap-6">
          <div>
            <Reveal>
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-caketown-orange mb-2 sm:mb-3">
                3 Outlets in Pratapgarh
              </p>
            </Reveal>
            <AnimatedHeading
              lines={['FIND YOUR', 'CAKETOWN.']}
              className="font-display font-extrabold tracking-tightest leading-[0.9] text-caketown-black text-[12vw] sm:text-[9vw] lg:text-[6rem]"
            />
          </div>

          {/* Mobile: Horizontal Swipeable Tabs | Desktop: Original Flex Wrap Pills */}
          <div className="flex overflow-x-auto no-scrollbar sm:overflow-visible sm:flex-wrap gap-2 sm:gap-2.5 pb-1 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
            {locationsList.map((loc) => {
              const isSelected = active.id === loc.id;
              return (
                <button
                  key={loc.id}
                  onClick={() => setActiveId(loc.id)}
                  className={`shrink-0 whitespace-nowrap px-4 py-2.5 sm:px-6 sm:py-3 text-[11px] sm:text-xs font-display font-bold tracking-[0.14em] sm:tracking-[0.15em] uppercase transition-all duration-300 ${
                    isSelected
                      ? 'bg-caketown-black text-white shadow-lg sm:scale-105'
                      : 'bg-white text-caketown-black/70 hover:bg-caketown-black/5'
                  }`}
                >
                  {loc.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sleek Split Outlet Showcase Card */}
        <div className="bg-white overflow-hidden shadow-xl border border-black/5 grid grid-cols-1 lg:grid-cols-12">
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="lg:col-span-7 relative h-[250px] sm:h-[420px] overflow-hidden bg-caketown-black group select-none"
          >
            {/* Only mount active + next slide to avoid downloading all 6 branch photos at once */}
            {slides.map((src, i) => {
              const isCurrent = i === slideIndex;
              const shouldMount = i === 0 || isCurrent || i === nextSlideIndex;
              if (!shouldMount) return null;

              return (
                <img
                  key={`${active.id}-${src}`}
                  src={src}
                  alt={`${active.name} — view ${i + 1}`}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out ${
                    isCurrent
                      ? 'opacity-100 scale-100 z-10'
                      : 'opacity-0 scale-105 z-0 pointer-events-none'
                  }`}
                />
              );
            })}

            {/* Subtle bottom vignette for indicator readability */}
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent z-20 pointer-events-none" />

            <div className="absolute top-4 left-4 sm:top-5 sm:left-5 z-20">
              <span className="px-3.5 py-1.5 sm:px-4 rounded-full bg-caketown-orange text-white text-[10px] sm:text-xs font-bold tracking-widest uppercase shadow-md">
                {active.area}
              </span>
            </div>

            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous branch photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 bg-black/45 backdrop-blur-sm text-white flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-caketown-orange transition-all duration-300"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next branch photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 bg-black/45 backdrop-blur-sm text-white flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-caketown-orange transition-all duration-300"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Sharp Slide Indicator Bars */}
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

          <div className="lg:col-span-5 p-6 sm:p-12 flex flex-col justify-between bg-white">
            <div>
              <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.25em] uppercase text-caketown-orange block mb-1.5 sm:mb-2">
                CAKETOWN CAFE OUTLET
              </span>
              <h3 className="text-2xl sm:text-4xl font-display font-extrabold text-caketown-black mb-5 sm:mb-6">
                {active.name}
              </h3>

              <div className="space-y-3.5 sm:space-y-4 text-sm text-caketown-black/75">
                <p className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-caketown-orange" />
                  <span>{active.address}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="w-5 h-5 flex-shrink-0 text-caketown-orange" />
                  <span>{active.hours}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-5 h-5 flex-shrink-0 text-caketown-orange" />
                  <span>{active.phone}</span>
                </p>
              </div>
            </div>

            <div className="pt-6 mt-6 sm:pt-8 sm:mt-8 border-t border-black/10 grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
              <a
                href={active.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-caketown-black text-white px-4 sm:px-7 py-3.5 text-[11px] sm:text-xs font-bold tracking-[0.14em] sm:tracking-[0.18em] uppercase hover:bg-caketown-orange transition-all duration-300"
              >
                <Navigation className="w-4 h-4 shrink-0" />
                Directions
              </a>

              {/* Mobile-only instant tap-to-call button (hidden on desktop) */}
              <a
                href="tel:+919918100055"
                className="sm:hidden inline-flex items-center justify-center gap-2 rounded-full border border-caketown-black/20 text-caketown-black px-4 py-3.5 text-[11px] font-bold tracking-[0.14em] uppercase active:scale-95 transition-all"
              >
                <Phone className="w-4 h-4 text-caketown-orange shrink-0" />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}