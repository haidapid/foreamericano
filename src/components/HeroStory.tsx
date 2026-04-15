"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface HeroStoryProps {
  scrollProgress: MotionValue<number>;
}

export default function HeroStory({ scrollProgress }: HeroStoryProps) {
  // 0% Scroll Section
  const opacity0 = useTransform(scrollProgress, [0, 0.15, 0.25], [1, 1, 0]);
  const y0 = useTransform(scrollProgress, [0, 0.25], [0, -50]);

  // 30% Scroll Section
  const opacity30 = useTransform(scrollProgress, [0.2, 0.3, 0.4, 0.5], [0, 1, 1, 0]);
  const y30 = useTransform(scrollProgress, [0.2, 0.5], [50, -50]);

  // 60% Scroll Section
  const opacity60 = useTransform(scrollProgress, [0.45, 0.6, 0.7, 0.8], [0, 1, 1, 0]);
  const y60 = useTransform(scrollProgress, [0.45, 0.8], [50, -50]);

  // 90% Scroll Section
  const opacity90 = useTransform(scrollProgress, [0.75, 0.9, 1], [0, 1, 1]);
  const y90 = useTransform(scrollProgress, [0.75, 1], [50, 0]);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none flex flex-col justify-center items-center p-8 md:p-24 text-white z-10 text-center">
      
      {/* 0% Section - Title */}
      <motion.div 
        style={{ opacity: opacity0, y: y0 }}
        className="absolute inset-0 flex flex-col justify-center items-center"
      >
        <h1 className="text-5xl md:text-8xl lg:text-[10vw] leading-none font-bold tracking-tighter uppercase">
          Strong, <br/> Smooth, Fore You
        </h1>
        <p className="mt-6 text-lg md:text-2xl text-zinc-300 max-w-sm uppercase tracking-widest">
          Sourced with Care. <br/> Brewed with Purpose.
        </p>
      </motion.div>

      {/* 30% Section - Left Slogan */}
      <motion.div 
        style={{ opacity: opacity30, y: y30 }}
        className="absolute inset-0 flex flex-col justify-center items-start text-left p-8 md:p-24 max-w-4xl"
      >
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight">
          Made for Those Who Choose Better Coffee.
        </h2>
      </motion.div>

      {/* 60% Section - Right Slogan */}
      <motion.div 
        style={{ opacity: opacity60, y: y60 }}
        className="absolute inset-0 flex flex-col justify-center items-end text-right p-8 md:p-24 max-w-full"
      >
        <div className="max-w-xl">
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight">
            Elevating your morning ritual, one precise drip at a time.
          </h2>
        </div>
      </motion.div>

      {/* 90% Section - CTA */}
      <motion.div 
        style={{ opacity: opacity90, y: y90 }}
        className="absolute inset-x-0 bottom-24 flex flex-col justify-center items-center pointer-events-auto"
      >
        <h3 className="text-3xl md:text-5xl font-medium tracking-tight mb-8 max-w-2xl text-center">
          Experience the finest selection of Indonesian beans.
        </h3>
        
        {/* Simple Magnetic Button effect */}
        <motion.a
          href="#products"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="px-10 py-5 bg-white text-black rounded-full font-bold uppercase tracking-widest text-sm transition-colors hover:bg-zinc-200"
        >
          Shop Roasts
        </motion.a>
      </motion.div>

    </div>
  );
}
