"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

const text = "We believe that exceptional coffee starts at the source. Working directly with farmers across Indonesia, we meticulously hand-roast our beans in small batches to highlight the delicate, nuanced flavor profiles inherent in each unique harvest.";

export default function AboutReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 40%"]
  });

  const words = text.split(" ");
  
  return (
    <section ref={containerRef} className="py-32 md:py-64 bg-[#050505] text-white relative z-10" id="about">
      <div className="container mx-auto px-8 md:px-24">
        <p className="text-3xl md:text-5xl lg:text-7xl font-medium tracking-tighter leading-[1.1] flex flex-wrap gap-x-3 md:gap-x-4 gap-y-2">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + (1 / words.length);
            
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const opacity = useTransform(scrollYProgress, [start, end], [0.1, 1]);
            
            return (
              <span key={i} className="relative inline-block">
                <motion.span style={{ opacity }}>
                  {word}
                </motion.span>
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
