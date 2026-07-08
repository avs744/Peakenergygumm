"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform } from "framer-motion";
import { Product } from "@/data/products";

export default function ProductBottleScroll({ product }: { product: Product }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [images, setImages] = useState<HTMLImageElement[]>([]);
  
  // Frame logic based on scroll
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, 160]);

  useEffect(() => {
    // Preload images
    const loadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      for (let i = 1; i <= 160; i++) {
        const img = new Image();
        img.src = `${product.folderPath}/ezgif-frame-${i.toString().padStart(3, '0')}.jpg`;
        await new Promise((resolve) => {
          img.onload = resolve;
          img.onerror = resolve; // Continue on error to not break the loop
        });
        loadedImages.push(img);
      }
      setImages(loadedImages);
    };

    loadImages();
  }, [product.folderPath]);

  useEffect(() => {
    if (images.length === 0) return;

    const render = (index: number) => {
      if (!canvasRef.current || !images[index - 1]) return;
      
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const img = images[index - 1];
      
      // Calculate aspect ratio to fit image into canvas ("contain" mode)
      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      const ratio = Math.max(hRatio, vRatio);
      
      const centerShift_x = (canvas.width - img.width * ratio) / 2;
      const centerShift_y = (canvas.height - img.height * ratio) / 2;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(
        img, 
        0, 0, img.width, img.height,
        centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
      );
    };

    // Draw first frame immediately
    render(1);

    const unsubscribe = frameIndex.on("change", (latest) => {
      const currentFrame = Math.min(Math.max(Math.floor(latest), 1), 160);
      requestAnimationFrame(() => render(currentFrame));
    });

    return () => unsubscribe();
  }, [images, frameIndex]);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        const dpr = window.devicePixelRatio || 1;
        canvasRef.current.width = window.innerWidth * dpr;
        canvasRef.current.height = window.innerHeight * dpr;
        // Re-render current frame on resize
        const currentFrame = Math.min(Math.max(Math.floor(frameIndex.get()), 1), 160);
        
        // Trigger a tiny fake scroll event to force re-render if needed or just re-draw directly
        if(images[currentFrame - 1]) {
           const canvas = canvasRef.current;
           const ctx = canvas.getContext("2d");
           const img = images[currentFrame - 1];
           if (ctx && img) {
               const hRatio = canvas.width / img.width;
               const vRatio = canvas.height / img.height;
               const ratio = Math.max(hRatio, vRatio);
               const centerShift_x = (canvas.width - img.width * ratio) / 2;
               const centerShift_y = (canvas.height - img.height * ratio) / 2;
               ctx.clearRect(0, 0, canvas.width, canvas.height);
               ctx.imageSmoothingEnabled = true;
               ctx.imageSmoothingQuality = "high";
               ctx.drawImage(img, 0, 0, img.width, img.height, centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
           }
        }
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [images, frameIndex]);


  return (
    <div ref={containerRef} className="h-[500vh] w-full relative z-0">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden pointer-events-none">
        <canvas 
          ref={canvasRef} 
          className="w-full h-full max-w-full max-h-full"
        />
      </div>
    </div>
  );
}
