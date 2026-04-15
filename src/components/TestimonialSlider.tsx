"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote: "The cleanest, most flavorful cup I've had in years. Fore has ruined all other coffee for me.",
    author: "Jane Doe",
    role: "Coffee Enthusiast"
  },
  {
    quote: "Exceptional attention to detail from the sourcing to the roast profile.",
    author: "John Smith",
    role: "Culinary Director"
  },
  {
    quote: "A transformative morning ritual. It's rare to find a brand that delivers on their promises so perfectly.",
    author: "Alice Wonderland",
    role: "Designer"
  }
];

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 md:py-48 bg-black text-white relative z-10 overflow-hidden">
      <div className="container mx-auto px-8 md:px-24">
        <h2 className="text-zinc-600 uppercase tracking-widest text-sm font-medium mb-12 text-center">
          What they say
        </h2>

        <div className="relative h-[40vh] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              className="absolute text-center max-w-4xl"
            >
              <h3 className="text-3xl md:text-5xl lg:text-7xl font-serif italic mb-8 leading-tight text-zinc-100">
                "{testimonials[current].quote}"
              </h3>
              <div>
                <p className="text-xl md:text-2xl font-bold tracking-tight uppercase">{testimonials[current].author}</p>
                <p className="text-zinc-500 uppercase tracking-widest text-xs mt-2">{testimonials[current].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress Indicators */}
        <div className="flex justify-center gap-4 mt-12">
          {testimonials.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrent(i)}
              className="h-1 rounded-full transition-all duration-500"
              style={{ 
                width: current === i ? "40px" : "10px", 
                backgroundColor: current === i ? "#ffffff" : "#333333" 
              }}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
