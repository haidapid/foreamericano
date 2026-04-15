"use client";

import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="py-48 relative overflow-hidden bg-white text-black z-10">
      {/* Animated subtle grid/noise background */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-multiply" />
      
      <div className="container mx-auto px-8 md:px-24 relative z-10 flex flex-col items-center text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="text-5xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase mb-12"
        >
          Taste the <br /> difference
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
          className="text-xl md:text-3xl font-medium max-w-2xl text-zinc-600 mb-16"
        >
          Join our subscription and get freshly roasted beans delivered to your door every week.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative overflow-hidden rounded-full bg-black text-white px-12 py-6 text-sm font-bold uppercase tracking-widest"
        >
          <span className="relative z-10">Subscribe Now</span>
          <div className="absolute inset-0 bg-zinc-800 scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-500 ease-[0.76,0,0.24,1]" />
        </motion.button>
      </div>
    </section>
  );
}
