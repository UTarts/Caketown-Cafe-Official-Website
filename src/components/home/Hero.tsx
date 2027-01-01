import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from '@/components/DecorativeGraphics';
import { useCaketown } from '@/context/CaketownStore';

// ==========================================
// 🎞️ HERO MEDIA (Place these in /public)
// ==========================================
const HERO_VIDEO = '/hero-bg.mp4';

const FALLBACK_SLIDES = [
  '/hero1.webp',
  '/hero2.webp',
  '/hero3.webp',
  '/hero4.webp',
];

export function Hero() {
  const { theme } = useCaketown();
  const videoRef = useRef<HTMLVideoElement>(null);

  const [activeSlide, setActiveSlide] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  // Run fallback slideshow while video is loading or unavailable
  useEffect(() => {
    if (videoReady) return;
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % FALLBACK_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [videoReady]);

  // Safely attempt autoplay; if blocked by browser/Low Power Mode, stay on slideshow
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setVideoFailed(true);
      });
    }
  }, []);

  return (
    <section className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-caketown-black">
      {/* Background Video & Fallback Slideshow Layer */}
      <div className="absolute inset-0 z-0">
        {/* Layer 1: Instant Fallback Image Slideshow */}
        {FALLBACK_SLIDES.map((src, i) => {
          const isActive = i === activeSlide;
          return (
            <div
              key={src}
              className="absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out"
              style={{ opacity: isActive ? 1 : 0, zIndex: isActive ? 5 : 0 }}
            >
              <img
                src={src}
                alt={`Caketown Cafe Atmosphere ${i + 1}`}
                loading={i === 0 ? 'eager' : 'lazy'}
                className="w-full h-full object-cover"
                style={{
                  transform: isActive ? 'scale(1.08)' : 'scale(1)',
                  transition: isActive ? 'transform 7s ease-out' : 'none',
                }}
              />
            </div>
          );
        })}

        {/* Layer 2: Hero Video (Fades in cleanly once actually playing) */}
        {!videoFailed && (
          <video
            ref={videoRef}
            src={HERO_VIDEO}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onPlaying={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
            className={`absolute inset-0 w-full h-full object-cover z-10 transition-opacity duration-1000 ease-in-out ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Multi-Stop Editorial Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/75 z-20 pointer-events-none" />
      </div>

      {/* Top Spacer for Fixed Header */}
      <div className="h-24" />

      {/* Center Kinetic Typography & CTA */}
      <div className="relative z-30 w-full max-w-6xl mx-auto px-5 sm:px-8 text-center my-auto py-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/15 mb-6"
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: theme.brandOrange }}
          />
          <span className="text-[10px] sm:text-xs font-display font-bold tracking-[0.28em] uppercase text-white">
            {theme.heroEyebrow}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold tracking-tightest leading-[0.9] text-white text-[13vw] sm:text-[10vw] lg:text-[6.8rem] drop-shadow-2xl"
        >
          <span className="block">{theme.heroLine1}</span>
          <span className="block">{theme.heroLine2}</span>
          <span className="block" style={{ color: theme.brandOrange }}>
            {theme.heroLine3}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-5 sm:mt-6 text-xs sm:text-base text-white/85 max-w-xl mx-auto font-medium drop-shadow-md"
        >
          {theme.heroSubtext}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            to="/menu"
            style={{ backgroundColor: theme.brandOrange }}
            className="group inline-flex items-center justify-center gap-3 text-white px-12 py-3.5 sm:px-16 sm:py-4 text-xs sm:text-sm font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-caketown-black transition-all duration-300 shadow-2xl active:scale-95"
          >
            Explore Menu
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <Link
            to="/locations"
            className="inline-flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-3.5 sm:py-4 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase hover:bg-white hover:text-caketown-black transition-all duration-300"
          >
            3 Outlets
          </Link>
        </motion.div>
      </div>

      {/* Bottom Infinite Kinetic Bakery Ticker */}
      <div className="relative z-30 border-t border-white/10 bg-black/60 backdrop-blur-md py-3 overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="flex w-max whitespace-nowrap gap-10 text-[11px] font-display font-bold tracking-[0.24em] uppercase text-white/80"
        >
          <span>{theme.tickerText}</span>
          <span>{theme.tickerText}</span>
        </motion.div>
      </div>
    </section>
  );
}