"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import HeroStory from "./HeroStory";

const FRAME_COUNT = 240;
const FRAME_PREFIX = "ezgif-frame-";
const FRAME_EXT = ".jpg";

export default function SequenceScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedFrames, setLoadedFrames] = useState(0);

  // Scroll tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, FRAME_COUNT]);

  // Preload Images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loaded = 0;

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      const paddedIndex = i.toString().padStart(3, "0");
      img.src = `/sequence/${FRAME_PREFIX}${paddedIndex}${FRAME_EXT}`;
      img.onload = () => {
        loaded++;
        setLoadedFrames(loaded);
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // Update Canvas
  useEffect(() => {
    // Start drawing when at least 1 image is loaded to show first frame
    if (loadedFrames === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const render = () => {
      // Handle high DPI displays scaling efficiently inside the frame
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      
      // Only set if different to avoid clearing context properties
      if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);
      }

      const currentIndex = Math.floor(frameIndex.get()) - 1;
      const index = Math.max(0, Math.min(currentIndex, FRAME_COUNT - 1));
      
      const img = images[index] || images[0]; // fallback to frame 0 if not loaded yet
      
      if (img && img.complete) {
        // Object-fit: cover logic
        const imgRatio = img.width / img.height;
        const canvasRatio = rect.width / rect.height;
        
        let drawWidth, drawHeight, offsetX, offsetY;
        
        if (canvasRatio > imgRatio) {
          drawWidth = rect.width;
          drawHeight = rect.width / imgRatio;
          offsetX = 0;
          offsetY = (rect.height - drawHeight) / 2;
        } else {
          drawHeight = rect.height;
          drawWidth = rect.height * imgRatio;
          offsetY = 0;
          offsetX = (rect.width - drawWidth) / 2;
        }

        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, rect.width, rect.height);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    render();

    const unsubscribe = frameIndex.on("change", render);
    window.addEventListener("resize", render);

    return () => {
      unsubscribe();
      window.removeEventListener("resize", render);
    };
  }, [images, frameIndex, loadedFrames]);

  const loadProgress = Math.round((loadedFrames / FRAME_COUNT) * 100);
  const isLoading = loadProgress < 15; // Require 15% to be loaded before hiding

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-black">
      {/* Premium Preloader */}
      <motion.div 
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black text-white"
        initial={{ y: 0 }}
        animate={{ y: isLoading ? 0 : "-100%" }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
        onAnimationComplete={() => { window.scrollTo(0,0) }}
      >
        <div className="overflow-hidden mb-4">
          <motion.h1 
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            className="text-4xl md:text-6xl font-bold tracking-tighter uppercase"
          >
            Fore Coffee
          </motion.h1>
        </div>
        <div className="w-64 h-[1px] bg-zinc-800 relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-white"
            initial={{ width: "0%" }}
            animate={{ width: `${loadProgress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
        <p className="mt-4 text-xs tracking-widest uppercase text-zinc-500">{loadProgress}% - Loading Assets</p>
      </motion.div>

      {/* Sticky Header Canvas */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block"
        />
        {/* Story Overlay */}
        <HeroStory scrollProgress={scrollYProgress} />
      </div>
    </div>
  );
}
