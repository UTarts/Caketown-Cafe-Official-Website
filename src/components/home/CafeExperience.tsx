import { useRef, useEffect, useState } from 'react';
import { AnimatedHeading } from '@/components/AnimatedHeading';

// Fast local Cloudflare edge assets only (external Pexels URL removed)
const MEDIA_PLAYLIST = [
  { type: 'video', src: '/bakery.webm' },
  { type: 'image', src: '/b1.webp' },
  { type: 'image', src: '/c1.webp' },
];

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

export function CafeExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaLayerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [inView, setInView] = useState(false);
  const [skipVideo, setSkipVideo] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const slow = isSlowConnection();
    setSkipVideo(slow);
    if (slow) setActiveIndex(1);
  }, []);

  // Track visibility to pause offscreen timers & video decoding
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '120px 0px', threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Zero-re-render Scroll Zoom Physics (Desktop only so mobile scrolling stays locked at 60fps)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    if (!mq.matches) return;

    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const container = sectionRef.current;
        const layer = mediaLayerRef.current;
        if (!container || !layer) return;
        const rect = container.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        if (rect.top < windowHeight && rect.bottom > 0) {
          const progress = 1 - rect.top / windowHeight;
          const nextZoom = 1 + Math.min(Math.max(progress, 0) * 0.12, 0.12);
          layer.style.transform = `scale(${nextZoom})`;
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Slideshow Timer (only runs while visible; skips video slide on slow connections)
  useEffect(() => {
    if (!inView) return;
    const timer = setInterval(() => {
      setActiveIndex((current) => {
        const next = (current + 1) % MEDIA_PLAYLIST.length;
        if (skipVideo && MEDIA_PLAYLIST[next].type === 'video') {
          return (next + 1) % MEDIA_PLAYLIST.length;
        }
        return next;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, [inView, skipVideo]);

  // Play/pause video cleanly
  useEffect(() => {
    const video = videoRef.current;
    if (!video || skipVideo) return;
    if (inView && MEDIA_PLAYLIST[activeIndex]?.type === 'video') {
      video.play().catch(() => setSkipVideo(true));
    } else {
      video.pause();
    }
  }, [inView, activeIndex, skipVideo]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-caketown-black text-white py-0 overflow-hidden h-[52svh] sm:h-[60vh]"
    >
      <div className="relative h-full sm:h-[90vh] overflow-hidden bg-[#111]">
        {/* Media Layer */}
        <div
          ref={mediaLayerRef}
          className="absolute inset-0 w-full h-full will-change-transform"
          style={{ transition: 'transform 0.1s linear' }}
        >
          {MEDIA_PLAYLIST.map((media, i) => {
            if (media.type === 'video' && skipVideo) return null;
            const isActive = i === activeIndex;
            return (
              <div
                key={media.src}
                className="absolute inset-0 w-full h-full transition-opacity duration-500 ease-in-out"
                style={{
                  opacity: isActive ? 1 : 0,
                  zIndex: isActive ? 10 : 0,
                }}
              >
                {media.type === 'image' ? (
                  <img
                    src={media.src}
                    alt="Caketown Cafe Atmosphere"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  inView && (
                    <video
                      ref={videoRef}
                      src={media.src}
                      poster="/c1.webp"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="none"
                      onError={() => setSkipVideo(true)}
                      className="w-full h-full object-cover"
                    />
                  )
                )}
              </div>
            );
          })}
        </div>

        {/* Gradient Overlay & Text Content */}
        <div className="absolute inset-0 bg-gradient-to-t from-caketown-black via-caketown-black/35 to-transparent z-20 pointer-events-none" />

        <div className="absolute bottom-6 sm:bottom-auto sm:top-0 left-0 right-0 p-5 sm:p-8 lg:p-12 z-30 pointer-events-none">
          <div className="max-w-7xl mx-auto">
            <AnimatedHeading
              lines={['COME FOR', 'THE CAKE.', 'STAY FOR', 'THE MOMENT.']}
              className="font-display font-extrabold tracking-tightest leading-[0.9] text-[10.5vw] sm:text-[7vw] lg:text-[5rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}