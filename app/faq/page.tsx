"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";

export default function FAQPage() {
  const faqs = [
    {
      category: "The product",
      items: [
        { q: "What is Peak Energy Gum?", a: "Peak Energy Gum™ is designed to be your perfect companion in every aspect of life — the kick of an energy drink with the convenience of chewing gum." },
        { q: "How much caffeine is in a serving?", a: "Each two-piece serving contains 80mg of caffeine, equivalent to one 250ml energy drink." },
        { q: "How fast does it work?", a: "Caffeine is absorbed through your mouth lining — fast and direct — up to 5 times quicker than traditional drinks. You'll feel the effects in just a few minutes." },
        { q: "How many pieces are in a pack?", a: "14 pieces per pack — that's seven two-piece servings, a week's worth of energy in your pocket." },
        { q: "Is it sugar-free?", a: "Yes. Peak is sugar-free and packed with essential vitamins like B3, B5, B6, and B12, plus xylitol for oral health." },
        { q: "What flavours are available?", a: "Peak comes in Mint and Original. Both use a hybrid centre-fill gum base designed for long-lasting flavour." }
      ]
    },
    {
      category: "Ordering & delivery",
      items: [
        { q: "How fast is shipping?", a: "Orders ship within 24 hours from our AU warehouse. Standard delivery is 2–5 business days across Australia and 3–7 to New Zealand, free on orders over $60 AUD." },
        { q: "Can I return my order?", a: "Yes — unopened packs can be returned within 30 days for a full refund under our Return Policy. Reach out via the contact page and we'll sort it." },
        { q: "How does the subscription work?", a: "Subscribe & save takes an extra 15% off every delivery. Skip, pause, change flavour, or cancel anytime from your account — no lock-in." },
        { q: "Which payment methods do you accept?", a: "Amex, Apple Pay, Google Pay, Mastercard, PayPal, Shop Pay, Union Pay, and Visa." }
      ]
    }
  ];

  return (
    <main className="bg-[#050505] min-h-screen pb-32">
      <PageHeader 
        label="FAQ"
        title={<>Everything you <span className="text-[#00E5FF]">need to know.</span></>}
        description="Caffeine content, absorption speed, flavours, shipping, subscriptions — if it's not answered here, our team is one message away."
      />
      
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2">
          {faqs.map((section, i) => (
            <div key={i}>
              <h2 className="text-3xl font-bold uppercase text-white">{section.category}</h2>
              <div className="mt-6">
                {section.items.map((item, j) => (
                  <FAQItem key={j} question={item.q} answer={item.a} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border border-white/10 bg-[#0a0a0c] p-8">
          <div>
            <h2 className="text-3xl font-bold uppercase text-white">Still have a question?</h2>
            <p className="mt-2 text-sm text-white/55">Our team replies within one business day.</p>
          </div>
          <a className="bg-[#00E5FF] px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-black transition hover:bg-white" href="/contact">
            Contact us
          </a>
        </div>
      </section>
    </main>
  );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-t border-white/10 last:border-b">
      <button 
        type="button" 
        className="flex w-full items-center justify-between gap-4 py-6 text-left" 
        onClick={() => setOpen(!open)}
      >
        <span className="text-xl font-bold uppercase text-white sm:text-2xl">{question}</span>
        <span className={`shrink-0 text-[#00E5FF] transition-transform duration-300 ${open ? "rotate-45" : ""}`}>
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg>
        </span>
      </button>
      <div className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="min-h-0 overflow-hidden">
          <p className="max-w-2xl pb-6 text-sm leading-7 text-white/60">{answer}</p>
        </div>
      </div>
    </div>
  );
}
