import PageHeader from "@/components/PageHeader";

export default function ContactPage() {
  return (
    <main className="bg-[#050505] min-h-screen pb-32">
      <PageHeader 
        label="Contact"
        title={<>Talk to <span className="text-[#00E5FF]">Team Peak.</span></>}
        description="Product questions, stockist information, or ambassador interest — we're quick to reply."
      />
      
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="grid content-start gap-4">
            <article className="border border-white/10 bg-white/[0.02] p-6 transition hover:border-[#00E5FF]/50">
              <h2 className="text-2xl font-bold uppercase text-white">Product & orders</h2>
              <p className="mt-3 text-sm leading-7 text-white/55">Questions about Peak, your order, shipping, or returns.</p>
            </article>
            <article className="border border-white/10 bg-white/[0.02] p-6 transition hover:border-[#00E5FF]/50">
              <h2 className="text-2xl font-bold uppercase text-white">Stockists</h2>
              <p className="mt-3 text-sm leading-7 text-white/55">Want to stock Peak in your gym, store, or venue? Let's talk.</p>
            </article>
            <article className="border border-white/10 bg-white/[0.02] p-6 transition hover:border-[#00E5FF]/50">
              <h2 className="text-2xl font-bold uppercase text-white">Ambassadors</h2>
              <p className="mt-3 text-sm leading-7 text-white/55">Athletes and creators — tell us how you chase your Peak.</p>
            </article>
            <div className="border border-[#00E5FF]/40 bg-[#00E5FF]/10 p-6">
              <h2 className="text-2xl font-bold uppercase text-white">Get 10% off</h2>
              <p className="mt-3 text-sm leading-7 text-white/65">Sign up for our newsletter and receive 10% off your first order — via the signup in the footer.</p>
            </div>
          </div>

          <form className="border border-white/12 bg-[#0a0a0c] p-6 sm:p-8">
            <p className="text-[11px] font-black uppercase tracking-[0.24em] text-white/40">Send a message</p>
            <div className="mt-6 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-white/50">Name</span>
                  <input placeholder="Your name" className="w-full border border-white/12 bg-white/[0.03] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#00E5FF]" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-white/50">Email</span>
                  <input placeholder="you@email.com" className="w-full border border-white/12 bg-white/[0.03] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#00E5FF]" />
                </label>
              </div>
              <label className="block">
                <span className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-white/50">Topic</span>
                <select className="w-full border border-white/12 bg-white/[0.03] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#00E5FF] bg-[#0a0a0c]">
                  <option>Product question</option>
                  <option>Stockist information</option>
                  <option>Ambassador interest</option>
                  <option>General enquiry</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-white/50">Message</span>
                <textarea placeholder="How can Peak help?" rows={6} className="w-full border border-white/12 bg-white/[0.03] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#00E5FF] resize-none"></textarea>
              </label>
            </div>
            <button type="button" className="mt-6 w-full bg-[#00E5FF] px-5 py-4 text-sm font-black uppercase tracking-[0.18em] text-black transition hover:bg-white">
              Send message
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
