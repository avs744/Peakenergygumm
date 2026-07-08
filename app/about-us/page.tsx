import PageHeader from "@/components/PageHeader";

export default function AboutUsPage() {
  const sections = [
    {
      num: "01",
      title: "Our Journey",
      desc: "Founded by three driven innovators, Peak Energy Gum seeks to be the ultimate support system for individuals to reach their full potential. Born from demanding, competitive environments, the founders recognised that sustained peak performance requires reliable support.",
    },
    {
      num: "02",
      title: "Our Mission",
      desc: "At Peak Energy Gum, our mission is to be the ultimate support system for individuals aiming to reach their full potential — activating peak performance whenever it's needed.",
    },
    {
      num: "03",
      title: "Our Product",
      desc: "Peak Energy Gum delivers energy drink benefits through a gum format that works faster and more affordably. Active ingredients absorb through the mouth lining rather than the digestive system, producing quicker effects.",
    },
    {
      num: "04",
      title: "How It Works",
      desc: "When you chew a piece of Peak Energy Gum, the active ingredients are absorbed directly through the lining of your mouth, allowing you to feel the effects in just a few minutes.",
    },
    {
      num: "05",
      title: "Our Vision",
      desc: "Peak Energy Gum aims to redefine how people view and consume energy products — empowering individuals to handle daily challenges with confidence across work, fitness, and lifestyle.",
    }
  ];

  return (
    <main className="bg-[#050505] min-h-screen pb-32">
      <PageHeader 
        label="About Us"
        title={<>Built to power <span className="text-[#00E5FF]">potential.</span></>}
        description="Founded by three driven innovators, Peak Energy Gum seeks to be the ultimate support system for individuals to reach their full potential."
      />
      
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="space-y-20">
          {sections.map((section, idx) => (
            <article key={idx} className={`grid items-center gap-10 lg:grid-cols-2 ${idx % 2 !== 0 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
              <div>
                <p className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] text-[#00E5FF]">
                  <span className="h-px w-8 bg-[#00E5FF]"></span>{section.num}
                </p>
                <h2 className="mt-5 text-5xl uppercase leading-[0.92] text-white sm:text-6xl font-black">{section.title}</h2>
                <p className="mt-6 max-w-xl text-base leading-8 text-white/60">{section.desc}</p>
              </div>
              <div className="relative overflow-hidden border border-white/10 bg-[#0c0c0f] aspect-[16/10] group">
                <div className="absolute inset-0 flex items-center justify-center text-white/20 font-bold uppercase tracking-widest text-xs">
                  Image Placeholder
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#00E5FF] mt-20">
        <div className="mx-auto max-w-7xl px-6 py-20 text-center lg:px-8">
          <p className="mx-auto max-w-4xl text-5xl font-black uppercase leading-[0.95] text-black sm:text-7xl">
            Press play. Feel your flow. Achieve your Peak.
          </p>
        </div>
      </section>
    </main>
  );
}
