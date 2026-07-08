"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { Product } from "@/data/products";

export default function ProductTextOverlays({ product }: { product: Product }) {
  const { scrollYProgress } = useScroll();

  // Fading logic for 4 sections over the 500vh scroll
  const opacity1 = useTransform(scrollYProgress, [0, 0.05, 0.15, 0.2], [0, 1, 1, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.25, 0.3, 0.4, 0.45], [0, 1, 1, 0]);
  const opacity3 = useTransform(scrollYProgress, [0.5, 0.55, 0.65, 0.7], [0, 1, 1, 0]);
  const opacity4 = useTransform(scrollYProgress, [0.75, 0.8, 0.9, 0.95], [0, 1, 1, 0]);

  const y1 = useTransform(scrollYProgress, [0, 0.05, 0.15, 0.2], [50, 0, 0, -50]);
  const y2 = useTransform(scrollYProgress, [0.25, 0.3, 0.4, 0.45], [50, 0, 0, -50]);
  const y3 = useTransform(scrollYProgress, [0.5, 0.55, 0.65, 0.7], [50, 0, 0, -50]);
  const y4 = useTransform(scrollYProgress, [0.75, 0.8, 0.9, 0.95], [50, 0, 0, -50]);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 flex flex-col justify-center items-center text-center p-6">
      
      {/* Section 1 */}
      <motion.div style={{ opacity: opacity1, y: y1 }} className="absolute max-w-3xl">
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4" style={{ color: product.themeColor }}>
          {product.section1.title}
        </h1>
        <p className="text-2xl md:text-3xl text-gray-300 font-light">
          {product.section1.subtitle}
        </p>
      </motion.div>

      {/* Section 2 */}
      <motion.div style={{ opacity: opacity2, y: y2 }} className="absolute max-w-3xl">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 text-white">
          {product.section2.title}
        </h2>
        <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed">
          {product.section2.subtitle}
        </p>
      </motion.div>

      {/* Section 3 */}
      <motion.div style={{ opacity: opacity3, y: y3 }} className="absolute max-w-3xl">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 text-white">
          {product.section3.title}
        </h2>
        <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed">
          {product.section3.subtitle}
        </p>
      </motion.div>

      {/* Section 4 */}
      <motion.div style={{ opacity: opacity4, y: y4 }} className="absolute max-w-3xl">
        <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic" style={{ color: product.themeColor }}>
          {product.section4.title}
        </h2>
        <p className="text-xl md:text-2xl text-gray-400 mt-4">
          {product.section4.subtitle}
        </p>
      </motion.div>

    </div>
  );
}
