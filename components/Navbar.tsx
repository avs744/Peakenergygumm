"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-black/80 backdrop-blur-xl border-b border-white/10" : "bg-transparent"
      }`}
    >
      {/* Top Ticker */}
      <div className="overflow-hidden bg-[#00E5FF] py-2 text-[11px] font-black uppercase tracking-[0.26em] text-black transition-colors duration-500">
        <div className="flex w-max animate-ticker">
          <span className="mx-10 flex items-center gap-10 whitespace-nowrap">Save up to 40% OFF for a limited time<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-3 w-3"><path d="M13 2 4 14h7l-1 8 9-13h-7l1-9Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg></span>
          <span className="mx-10 flex items-center gap-10 whitespace-nowrap">2 pieces = 1 energy drink<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-3 w-3"><path d="M13 2 4 14h7l-1 8 9-13h-7l1-9Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg></span>
          <span className="mx-10 flex items-center gap-10 whitespace-nowrap">Up to 5x quicker than traditional drinks<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-3 w-3"><path d="M13 2 4 14h7l-1 8 9-13h-7l1-9Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg></span>
          <span className="mx-10 flex items-center gap-10 whitespace-nowrap">Sugar-free - B3 B5 B6 B12<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-3 w-3"><path d="M13 2 4 14h7l-1 8 9-13h-7l1-9Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg></span>
          <span className="mx-10 flex items-center gap-10 whitespace-nowrap">Anytime. Anywhere.<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-3 w-3"><path d="M13 2 4 14h7l-1 8 9-13h-7l1-9Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg></span>
          <span className="mx-10 flex items-center gap-10 whitespace-nowrap">Save up to 40% OFF for a limited time<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-3 w-3"><path d="M13 2 4 14h7l-1 8 9-13h-7l1-9Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg></span>
          <span className="mx-10 flex items-center gap-10 whitespace-nowrap">2 pieces = 1 energy drink<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-3 w-3"><path d="M13 2 4 14h7l-1 8 9-13h-7l1-9Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg></span>
          <span className="mx-10 flex items-center gap-10 whitespace-nowrap">Up to 5x quicker than traditional drinks<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-3 w-3"><path d="M13 2 4 14h7l-1 8 9-13h-7l1-9Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg></span>
          <span className="mx-10 flex items-center gap-10 whitespace-nowrap">Sugar-free - B3 B5 B6 B12<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-3 w-3"><path d="M13 2 4 14h7l-1 8 9-13h-7l1-9Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg></span>
          <span className="mx-10 flex items-center gap-10 whitespace-nowrap">Anytime. Anywhere.<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-3 w-3"><path d="M13 2 4 14h7l-1 8 9-13h-7l1-9Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg></span>
        </div>
      </div>
      
      <div className={`max-w-7xl mx-auto px-6 flex justify-between items-center transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'}`}>
        <Link href="/" className="flex items-center gap-3 group">
          <img src="/logo.svg" alt="Peak Energy Gum" className="h-8 w-auto transition-opacity" />
        </Link>
        
        {/* Centered Desktop Links */}
        <div className="hidden items-center gap-6 xl:flex">
          <Link className="text-[13px] font-bold uppercase tracking-[0.14em] transition text-white/60 hover:text-white" href="/shop">Shop</Link>
          <Link className="text-[13px] font-bold uppercase tracking-[0.14em] transition text-white/60 hover:text-white" href="/why-peak">Why Peak</Link>
          <Link className="text-[13px] font-bold uppercase tracking-[0.14em] transition text-white/60 hover:text-white" href="/science">Science</Link>
          <Link className="text-[13px] font-bold uppercase tracking-[0.14em] transition text-white/60 hover:text-white" href="/ambassadors">Ambassadors</Link>
          <Link className="text-[13px] font-bold uppercase tracking-[0.14em] transition text-white/60 hover:text-white" href="/blog">Blog</Link>
          <Link className="text-[13px] font-bold uppercase tracking-[0.14em] transition text-white/60 hover:text-white" href="/about-us">About Us</Link>
          <Link className="text-[13px] font-bold uppercase tracking-[0.14em] transition text-white/60 hover:text-white" href="/faq">FAQ</Link>
          <Link className="text-[13px] font-bold uppercase tracking-[0.14em] transition text-white/60 hover:text-white" href="/contact">Contact</Link>
        </div>

        {/* Right Side Icons & CTA */}
        <div className="flex items-center gap-2.5">
          <Link className="hidden bg-[#00E5FF] px-5 py-2.5 text-[13px] font-black uppercase tracking-[0.16em] text-black transition hover:bg-white sm:block" href="/shop">
            Shop now
          </Link>
          
          {/* Profile Icon */}
          <Link className="grid h-10 w-10 place-items-center border transition border-white/15 text-white hover:border-[#00E5FF] hover:text-[#00E5FF]" href="/profile">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4.5 w-4.5"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg>
          </Link>

          {/* Cart Icon */}
          <button type="button" className="relative grid h-10 w-10 place-items-center border border-white/15 text-white transition hover:border-[#00E5FF] hover:text-[#00E5FF]">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4.5 w-4.5"><path d="M6 6h15l-1.5 9h-12L6 6Zm0 0-1-3H2m6 17a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm10 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg>
          </button>

          {/* Mobile Hamburger */}
          <button type="button" className="grid h-10 w-10 place-items-center border border-white/15 text-white xl:hidden">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4.5 w-4.5"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg>
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
