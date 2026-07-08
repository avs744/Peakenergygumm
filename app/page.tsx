"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { products } from "@/data/products";
import ProductBottleScroll from "@/components/ProductBottleScroll";
import ProductTextOverlays from "@/components/ProductTextOverlays";
import LiveSiteContent from "@/components/LiveSiteContent";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const activeProduct = products[currentIndex];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentIndex]);

  const nextProduct = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const prevProduct = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={activeProduct.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        className="relative w-full min-h-screen selection:bg-cyan-500 selection:text-black"
        style={{
          background: activeProduct.gradient,
        }}
      >
        {/* Fixed Navigation Arrows */}
        <div className="fixed inset-y-0 left-4 md:left-8 flex items-center z-40">
          <button 
            onClick={prevProduct}
            className="p-3 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 transition-all hover:scale-110"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
        </div>
        <div className="fixed inset-y-0 right-4 md:right-8 flex items-center z-40">
          <button 
            onClick={nextProduct}
            className="p-3 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 transition-all hover:scale-110"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Fixed Bottom Menu Indicators */}
        <div className="fixed bottom-8 left-0 right-0 flex justify-center gap-4 z-40">
          {products.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => setCurrentIndex(idx)}
              className={`w-12 h-1 rounded-full transition-all duration-300 ${
                idx === currentIndex ? "bg-white" : "bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        {/* --- SCROLLYTELLING SECTION --- */}
        <div className="relative">
          <ProductBottleScroll product={activeProduct} />
          <ProductTextOverlays product={activeProduct} />
        </div>

        {/* --- DETAILS & COMMERCE SECTIONS --- */}
        <div className="relative z-20 bg-[#050505]">
          
          <LiveSiteContent themeColor={activeProduct.themeColor} />
          
          {/* Details Section */}
          <motion.section 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="py-32 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
          >
            <div>
              <h3 className="text-4xl md:text-5xl font-bold mb-6 text-white">{activeProduct.detailsSection.title}</h3>
              <p className="text-lg text-gray-400 leading-relaxed mb-8">
                {activeProduct.detailsSection.description}
              </p>
              <div className="grid grid-cols-3 gap-6">
                {activeProduct.stats.map((stat, i) => (
                  <div key={i} className="border-l border-white/20 pl-4">
                    <p className="text-3xl font-bold text-white mb-1">{stat.val}</p>
                    <p className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="aspect-square bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center p-12 overflow-hidden relative group">
                <div 
                  className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-700"
                  style={{ background: `radial-gradient(circle at center, ${activeProduct.themeColor} 0%, transparent 70%)` }}
                />
                <img 
                  src={`${activeProduct.folderPath}/ezgif-frame-060.jpg`} 
                  alt={activeProduct.detailsSection.imageAlt}
                  className="w-full h-full object-contain relative z-10 hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    // Fallback visual if images are not yet placed by user
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                <div className="absolute text-white/30 text-center text-sm z-0">
                  Image Placeholder<br/>(Place {activeProduct.folderPath}/*.jpg files)
                </div>
            </div>
          </motion.section>

          {/* Performance Section */}
          <motion.section 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="py-32 bg-black border-y border-white/10"
          >
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h3 className="text-4xl font-bold mb-6 uppercase tracking-widest text-transparent bg-clip-text" style={{ backgroundImage: `linear-gradient(to right, #fff, ${activeProduct.themeColor})` }}>
                {activeProduct.performanceSection.title}
              </h3>
              <p className="text-xl text-gray-400 leading-relaxed">
                {activeProduct.performanceSection.description}
              </p>
            </div>
          </motion.section>

          {/* Buy Now Section */}
          <motion.section 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="py-32 px-6 max-w-5xl mx-auto"
          >
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-16 text-center relative overflow-hidden">
              <div 
                className="absolute top-0 left-0 w-full h-1"
                style={{ backgroundColor: activeProduct.themeColor }}
              />
              
              <h2 className="text-5xl md:text-6xl font-bold mb-4">{activeProduct.name}</h2>
              <p className="text-xl text-gray-400 mb-12">{activeProduct.description}</p>
              
              <div className="flex flex-col items-center justify-center mb-12">
                <span className="text-6xl font-black">{activeProduct.buyNowSection.price}</span>
                <span className="text-gray-500 mt-2">{activeProduct.buyNowSection.unit}</span>
              </div>

              <div className="flex flex-wrap justify-center gap-4 mb-12">
                {activeProduct.buyNowSection.processingParams.map((param, i) => (
                  <span key={i} className="px-4 py-2 rounded-full border border-white/20 text-sm font-medium flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" style={{ color: activeProduct.themeColor }} />
                    {param}
                  </span>
                ))}
              </div>

              <button 
                className="w-full md:w-auto px-12 py-5 rounded-full text-xl font-bold text-black transition-transform hover:scale-105 active:scale-95"
                style={{ backgroundColor: activeProduct.themeColor, boxShadow: `0 0 40px ${activeProduct.themeColor}80` }}
              >
                Add to Cart - {activeProduct.buyNowSection.price}
              </button>

              <div className="mt-12 text-sm text-gray-500 space-y-2">
                <p>{activeProduct.buyNowSection.deliveryPromise}</p>
                <p>{activeProduct.buyNowSection.returnPolicy}</p>
              </div>
            </div>
          </motion.section>

          {/* Next Flavor Banner */}
          <section className="py-0 relative cursor-pointer group" onClick={nextProduct}>
             <div className="h-64 flex items-center justify-center border-t border-white/10 bg-black overflow-hidden relative">
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-500 z-10" />
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white/30 group-hover:text-white transition-colors duration-500 z-20 flex items-center gap-4">
                  Experience {products[(currentIndex + 1) % products.length].name}
                  <ChevronRight className="w-16 h-16 opacity-0 group-hover:opacity-100 transform -translate-x-10 group-hover:translate-x-0 transition-all duration-500" />
                </h2>
             </div>
          </section>

        </div>
      </motion.main>
    </AnimatePresence>
  );
}
