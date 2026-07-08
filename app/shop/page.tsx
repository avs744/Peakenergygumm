"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";

export default function ShopPage() {
  const [flavor, setFlavor] = useState("mint");
  const [packSize, setPackSize] = useState(12);
  const [purchaseType, setPurchaseType] = useState("one-time");
  
  const flavors = [
    { id: "mint", name: "Peak Mint", desc: "Ice-cold mint", color: "#41CFFF", activeColor: "rgba(65, 207, 255, 0.1)", imgPlaceholder: "Mint Pack" },
    { id: "original", name: "Peak Original", desc: "Original energy", color: "#8DF23F", activeColor: "rgba(141, 242, 63, 0.1)", imgPlaceholder: "Original Pack" },
    { id: "lemonlime", name: "Peak Lemon Lime", desc: "Zesty lemon lime", color: "#D7F23F", activeColor: "rgba(215, 242, 63, 0.1)", imgPlaceholder: "Lemon Lime Pack" }
  ];

  const packSizes = [
    { size: 6, label: "6 Pack", price: 19.90, oldPrice: 47.94, tag: "Save 58%" },
    { size: 12, label: "12 Pack", price: 35.94, oldPrice: 95.88, tag: "Most popular" },
    { size: 24, label: "24 Pack", price: 59.90, oldPrice: 191.76, tag: "Best value" }
  ];

  const activeFlavor = flavors.find(f => f.id === flavor) || flavors[0];
  const activePack = packSizes.find(p => p.size === packSize) || packSizes[1];

  return (
    <main className="bg-[#050505] min-h-screen pb-32">
      <section id="shop" className="scroll-mt-28 border-b border-white/10 bg-[#08080a]">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] text-[#00E5FF]">
              <span className="h-px w-8 bg-[#00E5FF]"></span>Shop Peak
            </p>
            <h2 className="mt-5 text-5xl font-black uppercase leading-[0.92] text-white sm:text-7xl">
              Pick your pack.
            </h2>
            <p className="mt-5 text-lg leading-8 text-white/60">Save up to 40% OFF for a limited time.</p>
          </div>
          
          <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-start">
            <div>
              <div className="grid grid-cols-2 gap-4">
                {flavors.map(f => (
                  <button 
                    key={f.id}
                    onClick={() => setFlavor(f.id)}
                    className={`group border p-4 text-left transition duration-300 ${flavor === f.id ? 'border-[#00E5FF]' : 'border-white/10 opacity-60 hover:opacity-100'}`}
                    style={flavor === f.id ? { backgroundColor: f.activeColor, borderColor: f.color } : {}}
                  >
                    <div className="relative overflow-hidden border border-white/10 bg-[#0c0c0f] aspect-[4/5] flex items-center justify-center">
                       <span className="text-white/20 font-bold uppercase tracking-widest text-xs">{f.imgPlaceholder}</span>
                    </div>
                    <span className="mt-4 flex items-center justify-between">
                      <span className="text-xl font-bold uppercase text-white">{f.name}</span>
                      <span className="h-3 w-3 rounded-full" style={{ background: f.color }}></span>
                    </span>
                    <span className="mt-1 block text-xs text-white/50">{f.desc}</span>
                  </button>
                ))}
              </div>
              <p className="mt-6 border-l-2 border-[#00E5FF] pl-4 text-sm leading-7 text-white/55">
                Peak Energy Gum™ is designed to be your perfect companion in every aspect of life. Ice-cold mint with a hybrid centre-fill core built for long-lasting flavour.
              </p>
            </div>

            <div className="lg:sticky lg:top-36">
              <div className="border border-white/12 bg-[#0a0a0c] p-6 lg:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.24em] text-[#00E5FF]">Flow</p>
                    <h3 className="mt-2 text-3xl font-bold uppercase text-white">{activeFlavor.name}</h3>
                    <p className="mt-1 text-sm text-white/50">{activeFlavor.desc} · 14 pieces per pack</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-white">${activePack.price.toFixed(2)}</p>
                    <p className="text-sm text-white/35 line-through">${activePack.oldPrice.toFixed(2)}</p>
                  </div>
                </div>

                <ul className="mt-6 space-y-2.5">
                  <li className="flex items-center gap-3 text-sm text-white/65">
                    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 shrink-0 text-[#00E5FF]"><path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                    80mg caffeine per 2-piece serving
                  </li>
                  <li className="flex items-center gap-3 text-sm text-white/65">
                    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 shrink-0 text-[#00E5FF]"><path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                    Sugar-free with B3, B5, B6 & B12
                  </li>
                  <li className="flex items-center gap-3 text-sm text-white/65">
                    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 shrink-0 text-[#00E5FF]"><path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                    14 pieces — a week's worth of energy
                  </li>
                </ul>

                <div className="mt-7 grid gap-2">
                  <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/40">Bundle size</p>
                  {packSizes.map(p => (
                    <button 
                      key={p.size}
                      onClick={() => setPackSize(p.size)}
                      className={`flex items-center justify-between border px-4 py-3.5 text-left transition ${packSize === p.size ? 'border-[#00E5FF] bg-[#00E5FF]/10' : 'border-white/10 hover:border-white/30'}`}
                    >
                      <span className="flex items-center gap-3">
                        <span className={`grid h-4 w-4 place-items-center rounded-full border ${packSize === p.size ? 'border-[#00E5FF]' : 'border-white/30'}`}>
                          {packSize === p.size && <span className="h-2 w-2 rounded-full bg-[#00E5FF]"></span>}
                        </span>
                        <span className="text-sm font-black uppercase tracking-[0.1em] text-white">{p.label}</span>
                        <span className="hidden text-[10px] font-black uppercase tracking-[0.12em] text-[#00E5FF] sm:inline">{p.tag}</span>
                      </span>
                      <span className="text-sm text-white/70">
                        <span className="font-bold text-white">${p.price.toFixed(2)}</span>{" "}
                        <span className="text-white/35 line-through">${p.oldPrice.toFixed(2)}</span>
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => setPurchaseType("one-time")}
                    className={`border px-4 py-3 text-left transition ${purchaseType === "one-time" ? 'border-[#00E5FF] bg-[#00E5FF]/10' : 'border-white/10 hover:border-white/30'}`}
                  >
                    <span className="block text-xs font-black uppercase tracking-[0.12em] text-white">One-time</span>
                    <span className="mt-1 block text-[11px] text-white/45">Single purchase</span>
                  </button>
                  <button 
                    onClick={() => setPurchaseType("subscribe")}
                    className={`border px-4 py-3 text-left transition ${purchaseType === "subscribe" ? 'border-[#00E5FF] bg-[#00E5FF]/10' : 'border-white/10 hover:border-white/30'}`}
                  >
                    <span className="block text-xs font-black uppercase tracking-[0.12em] text-white">Subscribe</span>
                    <span className="mt-1 block text-[11px] text-[#00E5FF]">Extra 15% off</span>
                  </button>
                </div>

                <div className="mt-4 flex gap-2">
                  <div className="flex items-center border border-white/15">
                    <button className="grid h-full w-11 place-items-center text-white"><svg viewBox="0 0 24 24" fill="none" className="h-4 w-4"><path d="M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg></button>
                    <span className="w-8 text-center font-black text-white">1</span>
                    <button className="grid h-full w-11 place-items-center text-white"><svg viewBox="0 0 24 24" fill="none" className="h-4 w-4"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg></button>
                  </div>
                  <button className="flex-1 bg-[#00E5FF] px-5 py-4 text-sm font-black uppercase tracking-[0.16em] text-black transition hover:bg-white">
                    Add to cart — ${activePack.price.toFixed(2)}
                  </button>
                </div>
                <p className="mt-3 text-center text-[11px] text-white/35">Free shipping over $60 AUD · 30-day guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
