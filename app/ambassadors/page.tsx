import PageHeader from "@/components/PageHeader";

export default function AmbassadorsPage() {
  const ambassadors = [
    { num: "01", name: "Boris Bakouline", role: "Ultra-Endurance Athlete & Strength Coach", loc: "Team Peak" },
    { num: "02", name: "David Zaharakis", role: "Australian Rules Football Player & Triathlete", loc: "Australia" },
    { num: "03", name: "Jack Saunders", role: "Endurance Coach & Triathlete", loc: "Team Peak" },
    { num: "04", name: "Mayah Dooney", role: "Canoe Slalom Athlete", loc: "New Zealand" },
    { num: "05", name: "Charlie Evans", role: "Kayaker", loc: "Team Peak" },
    { num: "06", name: "Chelsea Ribeiro", role: "HYROX World Championship Qualifier, Hybrid Athlete", loc: "Team Peak" },
    { num: "07", name: "Kane Baigent", role: "Co-founder of Bout Fitness & HYROX Athlete", loc: "Team Peak" },
    { num: "08", name: "Estelle Baigent", role: "Co-founder of Bout Fitness & HYROX Competitor", loc: "Team Peak" },
    { num: "09", name: "Ruth Taeiloa", role: "Fitness Trainer & NZIFBB Natural Athlete", loc: "New Zealand" },
    { num: "10", name: "SusieQ Ramadan", role: "World Champion Boxer", loc: "Team Peak" },
    { num: "11", name: "Jessii Elliott", role: "Female Fitness Coach & UGC Creator", loc: "Team Peak" },
    { num: "12", name: "Nita Patel", role: "Fitness Expert", loc: "New Zealand" },
  ];

  return (
    <main className="bg-[#050505] min-h-screen pb-32">
      <PageHeader 
        label="Team Peak"
        title={<>Fuelled by <span className="text-[#00E5FF]">the best.</span></>}
        description="Athletes and active people across Australia and New Zealand who reach for quick, convenient energy during training, competition, and everything between."
      />
      
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ambassadors.map((person, i) => (
            <button key={i} className="group relative block cursor-pointer overflow-hidden border border-white/10 text-left transition duration-300 hover:border-[#00E5FF]/60 focus:outline-none focus-visible:border-[#00E5FF]">
              <div className="relative overflow-hidden border-b border-white/10 bg-[#0c0c0f] aspect-[4/5] flex items-center justify-center">
                <span className="text-white/20 font-bold uppercase tracking-widest text-xs">Image</span>
              </div>
              <span className="absolute right-4 top-3 text-2xl font-black text-white/15">{person.num}</span>
              <span className="block p-5 bg-[#0a0a0c]">
                <span className="block text-[10px] font-black uppercase tracking-[0.24em] text-[#00E5FF]">{person.loc}</span>
                <span className="mt-2 block text-2xl font-bold uppercase text-white">{person.name}</span>
                <span className="mt-2 block text-xs leading-6 text-white/50">{person.role}</span>
              </span>
            </button>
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
