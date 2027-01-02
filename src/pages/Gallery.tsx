import { useEffect, useState, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Reveal } from '@/components/Reveal';
import { AnimatedHeading } from '@/components/AnimatedHeading';
import { galleryImages, GalleryImage } from '@/data/gallery';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

type KineticTileId = 'monogram' | 'cake' | 'coffee' | 'pastry' | 'starburst';

type GridEntry =
  | { kind: 'photo'; img: GalleryImage; photoIndex: number }
  | { kind: 'tile'; tileId: KineticTileId };

function KineticBrandTile({ tileId }: { tileId: KineticTileId }) {
  if (tileId === 'monogram') {
    return (
      <div className="relative w-full h-full bg-[#111111] text-white border border-[#111111] flex items-center justify-center overflow-hidden select-none p-4">
        {/* Slowly Rotating Circular Typographic Seal */}
        <motion.svg
          viewBox="0 0 140 140"
          className="w-36 h-36 sm:w-44 sm:h-44 text-white/75"
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        >
          <defs>
            <path
              id="ctSealPath"
              d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
            />
          </defs>
          <text
            fill="currentColor"
            fontSize="9.5"
            fontWeight="700"
            letterSpacing="3.4"
            className="uppercase font-display"
          >
            <textPath href="#ctSealPath" startOffset="0%">
              CAKETOWN CAFE • BAKED FRESH DAILY •
            </textPath>
          </text>
        </motion.svg>

        {/* Crisp Architectural "C" Monogram */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative flex items-center justify-center">
            <span className="font-display font-black text-4xl sm:text-5xl tracking-tighter text-white">
              C
            </span>
            <span className="w-2 h-2 bg-[#F47A1F] rounded-full absolute -right-2.5 bottom-2" />
          </div>
        </div>
      </div>
    );
  }

  if (tileId === 'cake') {
    return (
      <div className="relative w-full h-full bg-[#FFF7EE] text-[#111111] border border-[#111111]/15 flex flex-col items-center justify-between p-5 overflow-hidden select-none">
        <div className="w-full flex items-center justify-between text-[9px] font-bold tracking-[0.22em] uppercase text-[#111111]/45">
          <span>PATISSERIE</span>
          <span>01</span>
        </div>

        {/* Floating Minimalist Geometric Layered Cake Slice */}
        <motion.svg
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
          className="w-14 h-14 sm:w-16 sm:h-16 text-[#111111]"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M10 48H54V28L32 16L10 28V48Z" />
          <path d="M10 35H54" stroke="#F47A1F" />
          <path d="M10 41.5H54" />
          <circle cx="32" cy="11.5" r="3" fill="#F47A1F" stroke="#F47A1F" />
        </motion.svg>

        <span className="text-[10px] font-display font-extrabold tracking-[0.22em] uppercase text-[#111111]">
          FRESHLY BAKED
        </span>
      </div>
    );
  }

  if (tileId === 'coffee') {
    return (
      <div className="relative w-full h-full bg-[#F47A1F] text-white border border-[#F47A1F] flex flex-col items-center justify-between p-5 overflow-hidden select-none">
        <div className="w-full flex items-center justify-between text-[9px] font-bold tracking-[0.22em] uppercase text-white/70">
          <span>ESPRESSO BAR</span>
          <span>02</span>
        </div>

        {/* Minimalist Coffee Cup with Rising Animated Steam */}
        <svg
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-14 h-14 sm:w-16 sm:h-16 text-white"
        >
          <motion.path
            d="M23 19C23 15 26 15 26 11"
            animate={{ y: [2, -3, 2], opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M32 18C32 14 35 14 35 10"
            animate={{ y: [2, -3, 2], opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 2.6, delay: 0.45, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M41 19C41 15 44 15 44 11"
            animate={{ y: [2, -3, 2], opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 2.6, delay: 0.9, repeat: Infinity, ease: 'easeInOut' }}
          />
          <path d="M16 26H46V39C46 46 40.5 51 31 51C21.5 51 16 46 16 39V26Z" />
          <path d="M46 29H50.5C53 29 55 31 55 33.5C55 36 53 38 50.5 38H46" />
          <path d="M13 55H49" />
        </svg>

        <span className="text-[10px] font-display font-extrabold tracking-[0.22em] uppercase text-white">
          ARTISAN BREWS
        </span>
      </div>
    );
  }

  if (tileId === 'pastry') {
    return (
      <div className="relative w-full h-full bg-[#111111] text-white border border-[#111111] flex flex-col items-center justify-between p-5 overflow-hidden select-none">
        <div className="w-full flex items-center justify-between text-[9px] font-bold tracking-[0.22em] uppercase text-white/40">
          <span>CRAFT</span>
          <span className="text-[#F47A1F]">03</span>
        </div>

        {/* Breathing Minimalist Croissant / Pastry Crest */}
        <motion.svg
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-14 h-14 sm:w-16 sm:h-16 text-white"
          animate={{ rotate: [-3, 3, -3], scale: [1, 1.05, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M12 40C12 27 21 18 32 18C43 18 52 27 52 40C52 44 48.5 46 45 45C42 44 39 41 32 41C25 41 22 44 19 45C15.5 46 12 44 12 40Z" />
          <path d="M23 21L26 41" stroke="#F47A1F" />
          <path d="M41 21L38 41" stroke="#F47A1F" />
          <path d="M32 18V41" />
        </motion.svg>

        <span className="text-[10px] font-display font-extrabold tracking-[0.22em] uppercase text-white/90">
          90+ CREATIONS
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#FFF7EE] text-[#111111] border border-[#111111]/15 flex flex-col items-center justify-between p-5 overflow-hidden select-none">
      <div className="w-full flex items-center justify-between text-[9px] font-bold tracking-[0.22em] uppercase text-[#111111]/45">
        <span>PRATAPGARH</span>
        <span>03 OUTLETS</span>
      </div>

      {/* Slowly Rotating Architectural 8-Point Bakery Star */}
      <motion.svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="w-14 h-14 sm:w-16 sm:h-16 text-[#F47A1F]"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
      >
        <line x1="32" y1="6" x2="32" y2="58" />
        <line x1="6" y1="32" x2="58" y2="32" />
        <line x1="13.6" y1="13.6" x2="50.4" y2="50.4" />
        <line x1="50.4" y1="13.6" x2="13.6" y2="50.4" />
        <circle cx="32" cy="32" r="7" fill="#FFF7EE" stroke="#111111" strokeWidth="1.8" />
      </motion.svg>

      <span className="text-[10px] font-display font-extrabold tracking-[0.22em] uppercase text-[#111111]">
        CAKETOWN CAFE
      </span>
    </div>
  );
}

export function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    document.title = 'Caketown Cafe Gallery';
  }, []);

  // Balanced dense masonry layout: 14 photos + 5 kinetic tiles = 24 cells (0 gaps on 2, 3, and 4 columns)
  const gridEntries = useMemo<GridEntry[]>(() => {
    const p = (idx: number): GridEntry | null =>
      galleryImages[idx] ? { kind: 'photo', img: galleryImages[idx], photoIndex: idx } : null;

    const planned: (GridEntry | null)[] = [
      p(0),
      { kind: 'tile', tileId: 'monogram' },
      p(1),
      p(2),
      { kind: 'tile', tileId: 'cake' },
      p(3),
      p(4),
      p(5),
      { kind: 'tile', tileId: 'coffee' },
      p(6),
      p(7),
      p(9),
      { kind: 'tile', tileId: 'pastry' },
      p(8),
      p(10),
      p(11),
      p(12),
      { kind: 'tile', tileId: 'starburst' },
      p(13),
    ];

    const entries = planned.filter(Boolean) as GridEntry[];

    // Append any future photos added beyond index 13
    for (let i = 14; i < galleryImages.length; i++) {
      entries.push({ kind: 'photo', img: galleryImages[i], photoIndex: i });
    }

    return entries;
  }, []);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const nextImage = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % galleryImages.length));
  }, []);
  const prevImage = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryImages.length) % galleryImages.length
    );
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, closeLightbox, nextImage, prevImage]);

  const spanClass = (span?: string) => {
    if (span === 'tall') return 'row-span-2';
    if (span === 'wide') return 'col-span-2';
    return '';
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-caketown-cream pt-28 pb-16 px-5 sm:px-8 lg:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-caketown-orange mb-4">
              Gallery
            </p>
          </Reveal>
          <AnimatedHeading
            lines={['MOMENTS', 'WORTH', 'TASTING.']}
            className="font-display font-extrabold tracking-tightest leading-[0.9] text-caketown-black text-[14vw] sm:text-[10vw] lg:text-[7rem]"
          />
        </div>
      </section>

      {/* Dense Architectural Masonry Grid with Kinetic Brand Tiles */}
      <section className="bg-white py-12 sm:py-16 px-5 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 grid-flow-dense auto-rows-[180px] sm:auto-rows-[220px] gap-3 sm:gap-4">
            {gridEntries.map((entry, i) => {
              if (entry.kind === 'tile') {
                return (
                  <Reveal key={`tile-${entry.tileId}`} delay={(i % 4) * 60}>
                    <div className="w-full h-full">
                      <KineticBrandTile tileId={entry.tileId} />
                    </div>
                  </Reveal>
                );
              }

              return (
                <Reveal
                  key={entry.img.id}
                  delay={(i % 4) * 60}
                  className={spanClass(entry.img.span)}
                >
                  <button
                    onClick={() => setLightboxIndex(entry.photoIndex)}
                    className="group relative w-full h-full overflow-hidden border border-caketown-black/10 active:scale-[0.98] transition-all duration-300"
                  >
                    <img
                      src={entry.img.url}
                      alt={entry.img.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-caketown-black/0 group-hover:bg-caketown-black/20 transition-colors duration-300" />
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-caketown-black/95 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 text-white p-2 z-10 hover:text-caketown-orange transition-colors"
            aria-label="Close"
          >
            <X className="w-7 h-7" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-3 sm:left-5 text-white p-2 z-10 hover:text-caketown-orange transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <img
            src={galleryImages[lightboxIndex].url}
            alt={galleryImages[lightboxIndex].alt}
            className="max-w-[90vw] max-h-[80vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-3 sm:right-5 text-white p-2 z-10 hover:text-caketown-orange transition-colors"
            aria-label="Next"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-xs font-bold tracking-[0.2em] uppercase">
            {lightboxIndex + 1} / {galleryImages.length}
          </div>
        </div>
      )}
    </>
  );
}