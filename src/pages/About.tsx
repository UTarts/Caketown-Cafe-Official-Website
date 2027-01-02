import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { AnimatedHeading } from '@/components/AnimatedHeading';
import { CTA } from '@/components/CTA';
import { useCaketown } from '@/context/CaketownStore';

const PILLARS = [
  {
    num: '01',
    title: 'Baked Fresh Every Morning',
    body: 'Every sponge, loaf, croissant, and cookie batch starts early in our kitchen so what reaches your table is never yesterday’s bake.',
  },
  {
    num: '02',
    title: 'Three Pratapgarh Neighbourhoods',
    body: 'Whether you are near Chowk Bajaja, Bhangwa Chungi, or Ambedkar Chauraha, a warm counter and freshly brewed cup are always close by.',
  },
  {
    num: '03',
    title: 'From The Bandhan Group',
    body: 'Built under the same ownership as Bandhan Sweets & Restaurant — carrying forward decades of local trust into a contemporary cafe experience.',
  },
];

export function About() {
  const { categories, items } = useCaketown();

  useEffect(() => {
    document.title = 'About Caketown Cafe';
  }, []);

  const stats = [
    { value: '03', label: 'Outlets in Pratapgarh' },
    { value: `${items.length}+`, label: 'Bakery & Cafe Items' },
    { value: String(categories.length).padStart(2, '0'), label: 'Curated Categories' },
    { value: '100%', label: 'Baked Fresh Daily' },
  ];

  return (
    <>
      {/* 1. Editorial Hero */}
      <section className="bg-caketown-cream pt-28 pb-16 sm:pb-24 px-5 sm:px-8 lg:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-caketown-orange mb-4">
              About Caketown Cafe
            </p>
          </Reveal>
          <AnimatedHeading
            lines={['MORE THAN', 'JUST CAKE.']}
            className="font-display font-extrabold tracking-tightest leading-[0.9] text-caketown-black text-[14vw] sm:text-[10vw] lg:text-[7rem]"
          />
          <Reveal delay={180}>
            <p className="mt-8 text-base sm:text-lg text-caketown-black/65 max-w-2xl leading-relaxed">
              Caketown Cafe is Pratapgarh’s modern patisserie, bakery, and coffee house — built for birthday celebrations, everyday chai-time crunch, and slow cafe conversations.
            </p>
          </Reveal>

          {/* Architectural Stats Bar */}
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 border-t border-l border-caketown-black/15 bg-white">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 70}>
                <div className="p-6 sm:p-8 border-r border-b border-caketown-black/15">
                  <span className="block font-display font-black text-3xl sm:text-5xl text-caketown-black tracking-tight">
                    {stat.value}
                  </span>
                  <span className="block mt-2 text-[11px] font-bold tracking-[0.2em] uppercase text-caketown-black/50">
                    {stat.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Story & Outlet Craft (Dark Architectural Band) */}
      <section className="bg-caketown-black text-white py-20 sm:py-28 px-5 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <Reveal>
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2 aspect-[16/10] overflow-hidden border border-white/10">
                    <img
                      src="/c1.webp"
                      alt="Caketown Cafe Chowk Bajaja"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-[4/3] overflow-hidden border border-white/10">
                    <img
                      src="/b1.webp"
                      alt="Caketown Cafe Bhangwa Chungi"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-[4/3] overflow-hidden border border-white/10">
                    <img
                      src="/a1.webp"
                      alt="Caketown Cafe Ambedkar Chauraha"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal>
                <p className="text-xs font-semibold tracking-[0.3em] uppercase text-caketown-orange mb-4">
                  Our Story &amp; Standard
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="font-display font-extrabold tracking-tightest leading-[0.92] text-3xl sm:text-4xl lg:text-5xl mb-6">
                  CRAFTED FOR
                  <br />
                  <span className="text-caketown-orange">EVERYDAY CELEBRATIONS.</span>
                </h2>
              </Reveal>
              <Reveal delay={140}>
                <p className="text-white/65 text-sm sm:text-base leading-relaxed mb-8">
                  We started Caketown Cafe with a straightforward promise: bring big-city patisserie quality, freshly baked daily breads, and cafe-grade coffee right into the heart of Pratapgarh — without cutting corners on ingredients or warmth.
                </p>
              </Reveal>

              <div className="space-y-6 border-t border-white/15 pt-8">
                {PILLARS.map((pillar, i) => (
                  <Reveal key={pillar.num} delay={i * 80}>
                    <div className="flex gap-5 items-start">
                      <span className="font-display font-black text-sm text-caketown-orange tracking-widest pt-0.5 shrink-0">
                        {pillar.num}
                      </span>
                      <div>
                        <h3 className="font-display font-bold text-base sm:text-lg text-white uppercase tracking-tight">
                          {pillar.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-white/55 mt-1 leading-relaxed">
                          {pillar.body}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. All Categories Directory (Complete 9-Category Architectural Grid) */}
      <section className="bg-caketown-cream py-20 sm:py-28 px-5 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <Reveal>
                <p className="text-xs font-semibold tracking-[0.3em] uppercase text-caketown-orange mb-3">
                  What We Serve
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="font-display font-extrabold tracking-tightest leading-[0.9] text-caketown-black text-3xl sm:text-5xl lg:text-6xl">
                  FRESHLY BAKED,
                  <br />
                  EVERY DAY.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={120}>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-caketown-black hover:text-caketown-orange transition-colors"
              >
                Explore Full Menu
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {categories.map((cat, i) => {
              const count = items.filter((item) => item.category === cat.id).length;
              return (
                <Reveal key={cat.id} delay={(i % 3) * 70}>
                  <Link
                    to={`/menu?cat=${cat.id}`}
                    className="group bg-white border border-caketown-black/15 hover:border-caketown-black p-5 sm:p-6 flex items-center justify-between gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div
                        className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 flex items-center justify-center p-2 overflow-hidden"
                        style={{ backgroundColor: cat.ambience || '#FFF7EE' }}
                      >
                        <img
                          src={cat.image}
                          alt={cat.label}
                          loading="lazy"
                          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-caketown-orange block">
                          {String(i + 1).padStart(2, '0')} · {count} Items
                        </span>
                        <h3 className="font-display font-extrabold text-lg sm:text-xl text-caketown-black uppercase tracking-tight truncate mt-0.5">
                          {cat.label}
                        </h3>
                        <p className="text-xs text-caketown-black/50 mt-0.5 truncate">
                          {cat.tag}
                        </p>
                      </div>
                    </div>

                    <div className="w-9 h-9 shrink-0 border border-caketown-black/15 flex items-center justify-center text-caketown-black group-hover:bg-caketown-black group-hover:text-white group-hover:border-caketown-black transition-colors duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Closing Statement */}
      <section className="bg-white py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-t border-caketown-black/10">
        <div className="max-w-7xl mx-auto text-center">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-caketown-orange mb-4">
              Visit Caketown Cafe
            </p>
          </Reveal>
          <AnimatedHeading
            lines={['BOLD IN', 'FLAVOUR.']}
            className="font-display font-extrabold tracking-tightest leading-[0.9] text-caketown-black text-[12vw] sm:text-[8vw] lg:text-[6rem] mb-8"
          />
          <Reveal delay={120}>
            <p className="text-base sm:text-lg text-caketown-black/60 max-w-lg mx-auto">
              Drop in for a slice, pick up fresh bakery essentials, or order a custom celebration cake at any of our three Pratapgarh outlets.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <CTA to="/menu" variant="orange">
                Explore Menu
              </CTA>
              <CTA to="/locations" variant="dark">
                Find an Outlet
              </CTA>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}