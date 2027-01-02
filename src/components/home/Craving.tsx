import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from '@/components/DecorativeGraphics';
import { useCaketown } from '@/context/CaketownStore';

const CONTROLS = {
  imgSizeMobile: 'w-20 h-20 sm:w-28 sm:h-28',
  imgSizeDesktop: 'lg:w-40 lg:h-40',
  transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  bgRest: { scale: 1, y: 0 },
  bgHover: { scale: 1.04, y: -10 },
  imgRest: { scale: 1, y: 0, rotate: 0 },
  imgHover: { scale: 1.18, y: -26, rotate: -4 },
};

export function Craving() {
  const { categories } = useCaketown();

  return (
    <section className="bg-caketown-cream py-14 sm:py-20 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header & Link Row */}
        <div className="mb-8 sm:mb-14 flex flex-col lg:flex-row items-center lg:items-end justify-between gap-4 sm:gap-6 text-center lg:text-left">
          <div>
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-caketown-orange block mb-2">
              Find your flavour
            </span>
            <h2 className="font-display font-extrabold tracking-tightest leading-[0.9] text-caketown-black text-[11.5vw] sm:text-[8vw] lg:text-[5rem]">
              WHAT ARE
              <br />
              YOU CRAVING?
            </h2>
          </div>

          <Link
            to="/menu"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-widest uppercase text-caketown-black/60 hover:text-caketown-orange transition-colors pb-1 sm:pb-2"
          >
            Explore all items
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Mobile: Balanced 3x3 App Grid | Tablet/Desktop: Original Centered 3D Pop-Out Flex Grid */}
        <div className="flex flex-wrap justify-center gap-x-2.5 gap-y-6 sm:gap-x-6 sm:gap-y-12 lg:gap-x-6 lg:gap-y-8 mt-6 sm:mt-12">
          {categories.map((cat) => (
            <motion.div
              key={cat.id}
              initial="rest"
              whileHover="hover"
              animate="rest"
              className="w-[calc(33.333%-0.45rem)] sm:w-[calc(33.333%-1rem)] lg:w-[calc(16.666%-1.25rem)]"
            >
              <Link
                to={`/menu?cat=${cat.id}`}
                className="relative block pt-9 sm:pt-12 lg:pt-16 outline-none group active:scale-95 transition-transform duration-200 lg:active:scale-100"
              >
                {/* 1. Coloured Squarish Pedestal */}
                <motion.div
                  variants={{ rest: CONTROLS.bgRest, hover: CONTROLS.bgHover }}
                  transition={CONTROLS.transition}
                  className="w-full aspect-square rounded-2xl sm:rounded-[2rem] flex flex-col items-center justify-end pb-3 sm:pb-5 lg:pb-7 shadow-md sm:shadow-lg"
                  style={{ backgroundColor: cat.bgColor }}
                >
                  <h3
                    className="font-display font-bold text-[12px] leading-tight sm:text-lg lg:text-xl tracking-tight text-center px-1.5 sm:px-2"
                    style={{ color: cat.textColor }}
                  >
                    {cat.label}
                  </h3>
                  <span
                    className="text-[8px] sm:text-[10px] font-semibold tracking-wider sm:tracking-widest uppercase opacity-70 sm:opacity-65 mt-0.5 text-center px-1 sm:px-2 line-clamp-1"
                    style={{ color: cat.textColor }}
                  >
                    {cat.tag}
                  </span>
                </motion.div>

                {/* 2. Floating Frameless 3D Cutout Image */}
                <div className="absolute top-0 left-0 right-0 flex justify-center pointer-events-none">
                  <motion.img
                    variants={{ rest: CONTROLS.imgRest, hover: CONTROLS.imgHover }}
                    transition={CONTROLS.transition}
                    src={cat.image}
                    alt={cat.label}
                    loading="lazy"
                    decoding="async"
                    className={`${CONTROLS.imgSizeMobile} ${CONTROLS.imgSizeDesktop} object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,0.22)] lg:drop-shadow-[0_22px_28px_rgba(0,0,0,0.32)] pointer-events-auto`}
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}