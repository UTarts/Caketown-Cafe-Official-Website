import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

type NetworkConnection = {
  saveData?: boolean;
  effectiveType?: string;
};

function isSlowConnection(): boolean {
  if (typeof navigator === 'undefined') return false;
  const conn = (navigator as Navigator & { connection?: NetworkConnection }).connection;
  if (!conn) return false;
  return Boolean(conn.saveData || ['slow-2g', '2g', '3g'].includes(conn.effectiveType || ''));
}

export function MenuCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isDesktop, setIsDesktop] = useState(false);
  const [inView, setInView] = useState(false);
  const [skipVideo, setSkipVideo] = useState(false);

  useEffect(() => {
    setSkipVideo(isSlowConnection());
    const mq = window.matchMedia('(min-width: 1024px)');
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Only load & play the kitchen video when this section is near/in viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '150px 0px', threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || skipVideo) return;
    if (inView) {
      video.play().catch(() => setSkipVideo(true));
    } else {
      video.pause();
    }
  }, [inView, skipVideo]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 100, damping: 28 });
  const imgZoom = useTransform(smoothScroll, [0, 1], [1.02, 1.12]);

  return (
    <section
      ref={sectionRef}
      className="bg-[#FFF7EE] text-[#111111] py-14 sm:py-20 lg:py-28 px-4 sm:px-8 lg:px-12 border-t border-[#111111]/12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Mobile: Sharp 2-Column Asymmetric Bento | Desktop: Exact 12-Column Asymmetric Bento */}
        <div className="grid grid-cols-2 md:grid-cols-12 auto-rows-[165px] sm:auto-rows-[220px] md:auto-rows-[250px] gap-2.5 sm:gap-4">
          {/* BENTO TILE 1 (Top-Left, Tall Portrait: Mobile 1x2 | Desktop 4x2) */}
          <div className="col-span-1 row-span-2 md:col-span-4 md:row-span-2 relative overflow-hidden bg-[#111111] border border-[#111111]/15 group">
            <motion.img
              style={isDesktop ? { scale: imgZoom } : undefined}
              src="/5.webp"
              alt="Caketown Signature Truffle Cake"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-[#111111] text-white px-2 sm:px-2.5 py-1 text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.22em]">
              01 / CAKES
            </span>
          </div>

          {/* BENTO TILE 2 (Top-Center: Mobile 1x1 | Desktop 5x1) */}
          <div className="col-span-1 row-span-1 md:col-span-5 md:row-span-1 relative overflow-hidden bg-white border border-[#111111]/15 group">
            <img
              src="/Cappuccino (1).webp"
              alt="Freshly Brewed Cappuccino"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-[#111111] text-white px-2 sm:px-2.5 py-1 text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.22em]">
              02 / ESPRESSO
            </span>
          </div>

          {/* BENTO TILE 3 (Top-Right: Mobile 1x1 | Desktop 3x1) */}
          <div className="col-span-1 row-span-1 md:col-span-3 md:row-span-1 relative overflow-hidden bg-white border border-[#111111]/15 group">
            <img
              src="/StrawberryShake.webp"
              alt="Strawberry Milkshake"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-[#111111] text-white px-2 sm:px-2.5 py-1 text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.22em]">
              03 / SHAKES
            </span>
          </div>

          {/* BENTO TILE 4 (Editorial Text Block: Mobile Full-Width 2x1 | Desktop Center 4x1) */}
          <div className="col-span-2 row-span-1 md:col-span-4 md:row-span-1 bg-[#111111] text-white p-5 sm:p-8 flex flex-col justify-between border border-[#111111]">
            <span className="text-[10px] font-bold tracking-[0.28em] uppercase text-[#F47A1F]">
              CAKETOWN MOMENTS
            </span>
            <h2 className="font-display font-black tracking-tightest leading-[0.9] text-3xl sm:text-4xl uppercase">
              BAKED FOR <br />
              <span className="text-[#F47A1F]">GOOD TIMES.</span>
            </h2>
            <p className="text-[10px] sm:text-[11px] text-white/60 uppercase tracking-[0.18em] font-semibold">
              CHOWK BAJAJA • BHANGWA CHUNGI
            </p>
          </div>

          {/* BENTO TILE 5 (Middle-Right, Tall Portrait: Mobile 1x2 | Desktop 4x2) */}
          <div className="col-span-1 row-span-2 md:col-span-4 md:row-span-2 relative overflow-hidden bg-[#111111] border border-[#111111]/15 group">
            <motion.img
              style={isDesktop ? { scale: imgZoom } : undefined}
              src="/2.webp"
              alt="Red Velvet Celebration Cake"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-[#111111] text-white px-2 sm:px-2.5 py-1 text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.22em]">
              04 / CELEBRATIONS
            </span>
          </div>

          {/* BENTO TILE 6 (Kitchen Motion Window: Mobile 1x1 | Desktop 5x1) */}
          <div className="col-span-1 row-span-1 md:col-span-5 md:row-span-1 relative overflow-hidden bg-[#111111] border border-[#111111]/15 group">
            {!skipVideo && inView ? (
              <video
                ref={videoRef}
                src="/bakery.webm"
                poster="/c2.webp"
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                onError={() => setSkipVideo(true)}
                className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
              />
            ) : (
              <img
                src="/c2.webp"
                alt="Live From Caketown Kitchen"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover opacity-90"
              />
            )}
            <span className="absolute bottom-2.5 left-2.5 sm:bottom-3 sm:left-3 bg-[#111111]/90 text-white px-2.5 sm:px-3 py-1 text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em]">
              LIVE FROM OUR KITCHEN
            </span>
          </div>

          {/* BENTO TILE 7 (Action Tile: Mobile 1x1 | Desktop 3x1) */}
          <Link
            to="/menu"
            className="col-span-1 row-span-1 md:col-span-3 md:row-span-1 relative overflow-hidden bg-[#F47A1F] text-white p-4 sm:p-6 flex flex-col justify-between group border border-[#111111]/15 hover:bg-[#111111] transition-colors active:scale-[0.98]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.2em] sm:tracking-[0.25em] uppercase">
                FULL COUNTER
              </span>
              <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 shrink-0" />
            </div>

            <div>
              <h3 className="font-display font-black text-xl sm:text-2xl lg:text-3xl uppercase leading-[0.95] sm:leading-none">
                EXPLORE <br />
                ALL 90+ <br />
                CREATIONS.
              </h3>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}