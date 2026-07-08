import PageHeader from "@/components/PageHeader";

export default function SciencePage() {
  const ingredients = [
    { name: "Caffeine", desc: "Each two-piece serving contains 80mg of caffeine, the equivalent of one 250ml energy drink." },
    { name: "Vitamin B3", desc: "Helps reduce blood pressure and boosts brain function, assisting with mental clarity." },
    { name: "Vitamin B5", desc: "Supports energy levels by assisting in the breakdown of fats and carbohydrates." },
    { name: "Vitamin B6", desc: "Supports brain, nervous, and immune system health while keeping reflex times sharp." },
    { name: "Vitamin B12", desc: "Supports bone health and serotonin production, helping with mood regulation." },
    { name: "Xylitol", desc: "Included in each piece to support the maintenance of good oral and dental health." }
  ];

  return (
    <main className="bg-[#050505] min-h-screen pb-32">
      <PageHeader 
        label="The Science"
        title={<>Energy that <span className="text-[#00E5FF]">hits faster.</span></>}
        description="Caffeine via gum is absorbed through the buccal mucosa — faster than drinks or capsules — delivering smooth, reliable energy and quicker cognitive effects."
      />
      
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative overflow-hidden border border-white/10 bg-[#0c0c0f] aspect-[4/3] flex items-center justify-center">
             <span className="text-white/20 font-bold uppercase tracking-widest text-xs">Image Placeholder</span>
          </div>
          <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
            {[
              { num: "01", title: "Rapid absorption", desc: "Caffeine via gum is absorbed faster through the mouth, delivering smooth, reliable energy." },
              { num: "02", title: "Skips the digestive system", desc: "Peak Gum skips the digestive system, works within minutes, and avoids bloating or crashes." },
              { num: "03", title: "Backed by research", desc: "A MySportScience study demonstrates that chewing gum provides quicker absorption than drinks." },
              { num: "04", title: "Quality manufacturing", desc: "Premium ingredients, rigorous quality control protocols, and state-of-the-art facility production." }
            ].map((stat, i) => (
              <article key={i} className="bg-[#0a0a0c] p-7">
                <span className="text-2xl text-[#00E5FF] font-black">{stat.num}</span>
                <h2 className="mt-5 text-2xl uppercase text-white font-bold">{stat.title}</h2>
                <p className="mt-3 text-sm leading-7 text-white/55">{stat.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#08080a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <p className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] text-[#00E5FF]">
            <span className="h-px w-8 bg-[#00E5FF]"></span>Peer-reviewed research
          </p>
          <h2 className="mt-5 max-w-3xl text-5xl font-black uppercase leading-[0.92] text-white sm:text-7xl">
            Don't take our word for it.
          </h2>
          <div className="mt-12">
            {[
              { cat: "Pharmacokinetics", text: "A Randomized Two-Way Crossover Study to Evaluate the Pharmacokinetics of Caffeine Delivered Using Caffeinated Chewing Gum Versus a Marketed Caffeinated Beverage in Healthy Adult Volunteers." },
              { cat: "Sports performance", text: "Effects of Caffeinated Gum on a Battery of Soccer-Specific Tests in Trained University-Standard Male Soccer Players." },
              { cat: "Cardiovascular", text: "European Journal of Nutrition — cardiovascular strain comparison between caffeine delivery formats." }
            ].map((paper, i) => (
              <article key={i} className="grid gap-4 border-t border-white/10 py-7 last:border-b sm:grid-cols-[200px_1fr]">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-[#00E5FF]">{paper.cat}</p>
                <p className="max-w-3xl text-base leading-8 text-white/70">{paper.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <p className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] text-[#00E5FF]">
          <span className="h-px w-8 bg-[#00E5FF]"></span>What's inside
        </p>
        <h2 className="mt-5 max-w-3xl text-5xl font-black uppercase leading-[0.92] text-white sm:text-7xl">
          Clean, considered ingredients.
        </h2>
        <div className="mt-12 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 xl:grid-cols-3">
          {ingredients.map((ing, i) => (
            <article key={i} className="group bg-[#0a0a0c] p-7 transition hover:bg-[#0d0d10]">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold uppercase text-white">{ing.name}</h3>
                <span className="h-2 w-2 rounded-full bg-[#00E5FF] opacity-40 transition group-hover:opacity-100"></span>
              </div>
              <p className="mt-3 text-sm leading-7 text-white/55">{ing.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
