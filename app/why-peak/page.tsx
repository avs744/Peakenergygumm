import PageHeader from "@/components/PageHeader";

export default function WhyPeakPage() {
  const modes = [
    { title: "Gaming", desc: "In competitive gaming, every millisecond counts. Peak Energy Gum gives you the edge to stay ahead with quick absorption.", tags: ["Enhanced focus", "Improved reaction times"] },
    { title: "Music", desc: "Whether you are performing, DJing, or enjoying a festival, Peak Energy Gum helps you stay alert.", tags: ["Quick energy boost", "Sustained stamina"] },
    { title: "Sports", desc: "From the gym to the track, Peak Energy Gum fuels physical performance with rapid absorption.", tags: ["Instant energy boost", "Enhanced endurance"] },
    { title: "Creativity", desc: "Peak Energy Gum provides the cognitive spark you need to keep generating inspiring new ideas.", tags: ["Boosts focus", "Sustains energy"] },
    { title: "Work & Study", desc: "For demanding work and study environments, Peak Energy Gum helps you stay alert and focused.", tags: ["Improved concentration", "Mental sharpness"] },
    { title: "Fitness", desc: "Peak Energy Gum helps you face physical challenges with confidence and push through barriers.", tags: ["Instant energy boost", "Enhanced endurance"] }
  ];

  const benefits = [
    { num: "01", title: "2 pieces = 1 energy drink", desc: "Each two-piece serving contains 80mg of caffeine, the equivalent of one 250ml energy drink." },
    { num: "02", title: "6x faster absorption", desc: "Peak is designed for fast oral absorption: around 5 minutes versus 30 minutes for energy drinks." },
    { num: "03", title: "7 days in one pack", desc: "A 14-piece pack gives you seven two-piece servings. A week's worth of energy in your pocket." },
    { num: "04", title: "Sugar-free", desc: "Sugar-free and packed with essential vitamins like B3, B5, B6, and B12." },
    { num: "05", title: "Better value", desc: "More energy for less than energy drinks, shots, or coffee runs." },
    { num: "06", title: "Anytime. Anywhere.", desc: "No chilled can, shaker, or bottle needed. Press play whenever you need it." },
    { num: "07", title: "Superior chew", desc: "Hybrid centre-fill gum base delivering superior chew and long-lasting flavour." }
  ];

  return (
    <main className="bg-[#050505] min-h-screen pb-32">
      <PageHeader 
        label="Use Peak for"
        title={<>Unlock your <span className="text-[#00E5FF]">potential.</span></>}
        description="Peak Energy Gum is built for high-output moments, delivering fast, portable energy for focus, performance, creativity, and everyday momentum."
      />
      
      <section className="border-t border-white/10 bg-[#08080a] mt-10">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <p className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] text-[#00E5FF]">
            <span className="h-px w-8 bg-[#00E5FF]"></span>Use Peak for
          </p>
          <h2 className="mt-5 max-w-3xl text-5xl font-black uppercase leading-[0.92] text-white sm:text-7xl">
            Every mode that needs more from you.
          </h2>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {modes.map((mode, i) => (
              <article key={i} className="group h-full border border-white/10 transition hover:border-[#00E5FF]/60 flex flex-col bg-[#0a0a0c]">
                <div className="relative overflow-hidden border-b border-white/10 bg-[#0c0c0f] aspect-[16/10] flex items-center justify-center">
                  <span className="text-white/20 font-bold uppercase tracking-widest text-xs">Image</span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-3xl font-bold uppercase text-white">{mode.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/55 flex-1">{mode.desc}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {mode.tags.map((tag, j) => (
                      <span key={j} className="border border-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white/45">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 mt-10">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:px-8">
          <div className="sticky top-32">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-[#00E5FF]">Why Peak?</p>
            <h2 className="mt-5 text-5xl font-black uppercase leading-[0.92] text-white sm:text-7xl">
              Smaller format. Bigger advantage.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/55">
              Peak is made to beat the old energy ritual: no can, no bloating, no waiting around, and no sugar crash.
            </p>
          </div>
          <div>
            {benefits.map((benefit, i) => (
              <article key={i} className="group grid gap-5 border-t border-white/10 py-8 last:border-b sm:grid-cols-[80px_1fr]">
                <span className="text-3xl font-black text-[#00E5FF]/60 transition group-hover:text-[#00E5FF]">{benefit.num}</span>
                <div>
                  <h3 className="text-3xl font-bold uppercase text-white">{benefit.title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-white/55">{benefit.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
