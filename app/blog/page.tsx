import PageHeader from "@/components/PageHeader";

export default function BlogPage() {
  const featuredPost = {
    title: "7 Ways to Stay Energized Without Coffee",
    category: "Energy Habits",
    date: "July 2026",
    excerpt: "Coffee is not the only way through a long workday. These seven practical habits help you stay alert, focused, and productive without relying on another cup.",
    imgPlaceholder: "use-study",
    link: "#"
  };

  const posts = [
    {
      title: "How to Stay Energized All Day Without the Crash",
      category: "No Crash",
      date: "July 2026",
      excerpt: "Avoiding energy crashes starts with smarter daily habits: hydration, balanced snacks, movement, short naps, and fast portable fuel like Peak Energy Gum.",
      imgPlaceholder: "use-creative",
      link: "#"
    },
    {
      title: "Fastest Way to Wake Up from the Midday Slump",
      category: "Focus",
      date: "July 2026",
      excerpt: "The afternoon crash is real. Here is why caffeine gum can work faster than waiting on another coffee.",
      imgPlaceholder: "how-it-works",
      link: "#"
    },
    {
      title: "Why Caffeine Before Working Out?",
      category: "Fitness",
      date: "July 2026",
      excerpt: "Caffeine can sharpen focus, reduce perceived effort, and help you push harder. Here is why gum can be a cleaner pre-workout option.",
      imgPlaceholder: "use-fitness",
      link: "#"
    }
  ];

  return (
    <main className="bg-[#050505] min-h-screen pb-32">
      <PageHeader 
        label="The Peak Blog"
        title={<>Fuel for your <span className="text-[#00E5FF]">head.</span></>}
        description="Science, performance, and lifestyle stories from Team Peak - how to get the most out of every chew."
      />
      
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        {/* Featured Post */}
        <a className="group grid gap-8 border border-white/10 bg-[#0a0a0c] p-5 transition hover:border-[#00E5FF]/60 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:p-8" href={featuredPost.link}>
          <div className="relative overflow-hidden border border-white/10 bg-[#0c0c0f] aspect-[16/9] flex items-center justify-center">
            <span className="text-white/20 font-bold uppercase tracking-widest text-sm">{featuredPost.imgPlaceholder}</span>
          </div>
          <div>
            <p className="flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.24em] text-[#00E5FF]">
              {featuredPost.category}
              <span className="h-px w-6 bg-white/20"></span>
              <span className="text-white/40">{featuredPost.date}</span>
            </p>
            <h2 className="mt-4 text-4xl font-bold uppercase leading-[0.95] text-white sm:text-5xl">{featuredPost.title}</h2>
            <p className="mt-4 text-sm leading-7 text-white/55">{featuredPost.excerpt}</p>
            <span className="mt-6 inline-flex items-center gap-3 text-sm font-black uppercase tracking-[0.18em] text-[#00E5FF]">
              Read story
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 transition-transform group-hover:translate-x-1"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg>
            </span>
          </div>
        </a>

        {/* Post Grid */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {posts.map((post, i) => (
            <a key={i} className="group flex h-full flex-col border border-white/10 transition hover:border-[#00E5FF]/60" href={post.link}>
              <div className="relative overflow-hidden border-b border-white/10 bg-[#0c0c0f] aspect-[16/10] flex items-center justify-center">
                <span className="text-white/20 font-bold uppercase tracking-widest text-xs">{post.imgPlaceholder}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.22em] text-[#00E5FF]">
                  {post.category}
                  <span className="text-white/35">{post.date}</span>
                </p>
                <h3 className="mt-3 text-2xl font-bold uppercase leading-tight text-white">{post.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-white/55">{post.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-white/60 transition group-hover:text-[#00E5FF]">
                  Read story <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Newsletter CTA */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border border-white/10 bg-[#0a0a0c] p-8">
          <div>
            <h2 className="text-3xl font-bold uppercase text-white">Never miss a story.</h2>
            <p className="mt-2 text-sm text-white/55">Sign up for our newsletter and receive 10% off your first order.</p>
          </div>
          <a className="bg-[#00E5FF] px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-black transition hover:bg-white" href="/contact">
            Subscribe
          </a>
        </div>
      </section>
    </main>
  );
}
