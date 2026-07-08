"use client";

import { motion } from "framer-motion";

interface PageHeaderProps {
  label: string;
  title: React.ReactNode;
  description: string;
}

export default function PageHeader({ label, title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#08080a] pt-32">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:py-28 relative z-10">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] text-[#00E5FF]"
        >
          <span className="h-px w-8 bg-[#00E5FF]"></span>{label}
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-sans mt-6 max-w-5xl text-6xl font-black uppercase leading-[0.88] text-white sm:text-8xl"
        >
          {title}
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-7 max-w-2xl text-lg leading-8 text-white/60"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}
