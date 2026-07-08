"use client";

import { motion } from "framer-motion";

export default function LiveSiteContent({ themeColor }: { themeColor: string }) {
  return (
    <div className="bg-[#050505] relative z-20 text-white selection:text-black" style={{ '--accent': themeColor } as any}>
      
      {/* Stat Bar (Directly below Hero) */}
      <div className="relative border-t border-white/15 bg-black/70 backdrop-blur z-30">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-white/10 px-4 sm:px-6 md:grid-cols-4 md:divide-x lg:px-8">
          <div className="px-2 py-6 md:px-8">
            <p className="font-sans text-4xl font-black text-white sm:text-5xl">80mg</p>
            <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">caffeine per 2-piece serving</p>
          </div>
          <div className="px-2 py-6 md:px-8">
            <p className="font-sans text-4xl font-black text-white sm:text-5xl">5x</p>
            <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">quicker than traditional drinks</p>
          </div>
          <div className="px-2 py-6 md:px-8">
            <p className="font-sans text-4xl font-black text-white sm:text-5xl">14</p>
            <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">pieces per pack — a week's worth</p>
          </div>
          <div className="px-2 py-6 md:px-8">
            <p className="font-sans text-4xl font-black text-white sm:text-5xl">0g</p>
            <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">sugar. Packed with B vitamins</p>
          </div>
        </div>
      </div>

      {/* Middle Ticker */}
      <div className="overflow-hidden border-y border-white/10 bg-[#08080a] py-5">
        <div className="flex w-max animate-ticker-slow">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="font-sans mx-6 flex items-center gap-12 whitespace-nowrap text-4xl uppercase sm:text-5xl font-black">
              <span className="text-white/90">Massive energy in every chew -</span>
              <span className="text-transparent" style={{ WebkitTextStroke: `1px ${themeColor}` }}>Massive energy in every chew -</span>
            </span>
          ))}
        </div>
      </div>

      {/* Why Chew Your Energy */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <p className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em]" style={{ color: themeColor }}>
            <span className="h-px w-8" style={{ backgroundColor: themeColor }}></span>Why chew your energy
          </p>
          <h2 className="mt-5 text-5xl uppercase leading-[0.92] sm:text-7xl font-black">
            Energy that <span style={{ color: themeColor }}>hits faster.</span>
          </h2>
          <p className="mt-5 text-lg leading-8 text-white/60">Skip the can. Skip the crash. Skip the digestive system.</p>
        </div>

        <div className="mt-14 grid gap-px border border-white/10 bg-white/10 md:grid-cols-3">
          {[
            { num: "01", title: "Quick Absorption", desc: "The caffeine in our gum is absorbed through your mouth lining — fast and direct — up to 5 times quicker than traditional drinks." },
            { num: "02", title: "Healthy Energy", desc: "Sugar-free and packed with essential vitamins like B3, B5, B6, and B12. Clean energy without the crash." },
            { num: "03", title: "Portable Power", desc: "14 pieces per pack — a week's worth of energy in your pocket. No can, no chill time, no shaker required." }
          ].map((item, i) => (
            <div key={i} className="bg-[#0a0a0c]">
              <article className="group relative h-full overflow-hidden p-8 transition duration-300 hover:bg-[#0d0d10]">
                <span className="absolute -right-3 -top-6 text-[7rem] font-black text-white/[0.04] transition group-hover:opacity-50" style={{ color: themeColor }}>{item.num}</span>
                <span className="grid h-12 w-12 place-items-center border border-white/10" style={{ color: themeColor }}>
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                    <path d="M13 2 4 14h7l-1 8 9-13h-7l1-9Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </span>
                <h3 className="mt-10 text-3xl uppercase font-bold text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/55">{item.desc}</p>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* Our Product */}
      <section className="border-y border-white/10 bg-[#08080a]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="relative overflow-hidden border border-white/10 bg-[#0c0c0f] aspect-[4/3] group flex items-center justify-center">
            <div className="absolute text-white/20 font-bold uppercase tracking-widest text-center">Image<br/>Placeholder</div>
          </div>
          <div>
            <div className="max-w-3xl">
              <p className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em]" style={{ color: themeColor }}>
                <span className="h-px w-8" style={{ backgroundColor: themeColor }}></span>Our product
              </p>
              <h2 className="mt-5 text-5xl uppercase leading-[0.92] sm:text-7xl font-black">
                Energy that fits <span style={{ color: themeColor }}>your pocket.</span>
              </h2>
              <p className="mt-5 text-lg leading-8 text-white/60">
                Peak Energy Gum is a fast, portable caffeine gum built for focus, performance, and everyday momentum without carrying another can.
              </p>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              <div className="border border-white/10 p-5">
                <p className="text-2xl font-bold uppercase text-white">80mg caffeine</p>
                <p className="mt-3 text-sm leading-6 text-white/55">Two pieces delivers the energy of a 250ml energy drink.</p>
              </div>
              <div className="border border-white/10 p-5">
                <p className="text-2xl font-bold uppercase text-white">Sugar-free</p>
                <p className="mt-3 text-sm leading-6 text-white/55">Packed with B3, B5, B6, B12, and xylitol for clean daily energy.</p>
              </div>
              <div className="border border-white/10 p-5">
                <p className="text-2xl font-bold uppercase text-white">Pocket ready</p>
                <p className="mt-3 text-sm leading-6 text-white/55">No can, no shaker, no spill. Carry a full week of energy anywhere.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <div className="max-w-3xl">
                <p className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em]" style={{ color: themeColor }}>
                  <span className="h-px w-8" style={{ backgroundColor: themeColor }}></span>How it works
                </p>
                <h2 className="mt-5 text-5xl font-black uppercase leading-[0.92] text-white sm:text-7xl">
                  Skip the can. <span style={{ color: themeColor }}>Press play.</span>
                </h2>
              </div>
              <div className="mt-10 space-y-0">
                {[
                  { num: "01", title: "Chew 2 pieces", desc: "One serving is two pieces — 80mg of caffeine, the same as a 250ml energy drink." },
                  { num: "02", title: "Absorbs in the mouth", desc: "Active ingredients absorb directly through your mouth lining — fast and direct, skipping the digestive system." },
                  { num: "03", title: "Feel it in minutes", desc: "Smooth, reliable energy up to 5x quicker than traditional drinks. No bloating, no crash." }
                ].map((step, i) => (
                  <div key={i} className="group flex gap-6 border-t border-white/10 py-7 last:border-b">
                    <span className="text-2xl font-black" style={{ color: themeColor }}>{step.num}</span>
                    <div>
                      <h3 className="text-2xl font-bold uppercase text-white">{step.title}</h3>
                      <p className="mt-2 max-w-md text-sm leading-7 text-white/55">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative overflow-hidden border border-white/10 bg-[#0c0c0f] aspect-[4/3] flex items-center justify-center">
              <div className="absolute text-white/20 font-bold uppercase tracking-widest text-center">Image<br/>Placeholder</div>
            </div>
          </div>
        </div>
      </section>

      {/* Built for your grind */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em]" style={{ color: themeColor }}>
              <span className="h-px w-8" style={{ backgroundColor: themeColor }}></span>Built for your grind
            </p>
            <h2 className="mt-5 text-5xl font-black uppercase leading-[0.92] text-white sm:text-7xl">One gum. Every mode.</h2>
          </div>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[
            { tag: "Stay sharp and react fast", title: "Gaming", desc: "In competitive gaming, every millisecond counts. Peak Energy Gum gives you the edge to stay ahead." },
            { tag: "Feel the rhythm", title: "Music", desc: "Whether you are performing, DJing, or enjoying a festival, Peak Energy Gum helps you stay alert." },
            { tag: "Power through workouts", title: "Sports", desc: "From the gym to the track, Peak Energy Gum fuels physical performance with rapid absorption." },
            { tag: "Ignite your imagination", title: "Creativity", desc: "Peak Energy Gum provides the cognitive spark you need to keep generating inspiring new ideas." },
            { tag: "Maximise productivity", title: "Work & Study", desc: "For demanding environments, Peak Energy Gum helps you stay alert and focused." },
            { tag: "Power through your workouts", title: "Fitness", desc: "Face physical challenges with confidence and push through barriers toward new personal bests." },
          ].map((item, i) => (
            <article key={i} className="group relative h-full overflow-hidden border border-white/10 transition duration-300 hover:border-white/30">
              <div className="relative overflow-hidden border-b border-white/10 bg-[#0c0c0f] aspect-[16/10] flex items-center justify-center">
                <div className="absolute text-white/20 font-bold uppercase tracking-widest text-xs text-center">Image<br/>Placeholder</div>
              </div>
              <div className="p-6">
                <p className="text-[11px] font-black uppercase tracking-[0.22em]" style={{ color: themeColor }}>{item.tag}</p>
                <h3 className="mt-3 text-3xl font-bold uppercase text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/55">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Stockists */}
      <section className="border-y border-white/10 bg-black">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-black uppercase tracking-[0.3em]" style={{ color: themeColor }}>Stockists</p>
            <h2 className="mt-5 text-5xl font-black uppercase leading-[0.92] text-white sm:text-7xl">Stores in Australia &amp; New Zealand</h2>
            <p className="mt-5 text-sm leading-7 text-white/55">Find Peak Energy Gum online and across major convenience, grocery, pharmacy, and fuel retailers.</p>
          </div>
          <div className="mt-20 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="flex w-max animate-marquee-x">
               {[...Array(10)].map((_, i) => (
                  <div key={i} className="mx-12 text-2xl font-black text-white/20 uppercase tracking-widest">
                    STOCKIST LOGO
                  </div>
               ))}
               {[...Array(10)].map((_, i) => (
                  <div key={`dup-${i}`} className="mx-12 text-2xl font-black text-white/20 uppercase tracking-widest">
                    STOCKIST LOGO
                  </div>
               ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
