"use client";

import { motion } from "framer-motion";

export default function BentoSection() {
  return (
    <section className="py-24 bg-[#050505] text-white relative z-10" id="products">
      <div className="container mx-auto px-8 md:px-24">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-16">
          The Craft
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:h-[60vh]">
          {/* Card 1 */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="md:col-span-2 bg-gradient-to-br from-zinc-900 to-black rounded-3xl p-10 flex flex-col justify-end relative overflow-hidden group border border-zinc-900"
          >
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <span className="text-zinc-500 uppercase tracking-widest text-sm font-bold mb-4 block">01</span>
              <h3 className="text-4xl md:text-5xl font-medium tracking-tight mb-4">Precision Roasting</h3>
              <p className="max-w-md text-zinc-400">Our Loring roasters use smart convection technology to consistently unlock specific flavors without the smoke.</p>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-gradient-to-br from-zinc-900 to-black rounded-3xl p-10 flex flex-col justify-end relative overflow-hidden group border border-zinc-900"
          >
             <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <span className="text-zinc-500 uppercase tracking-widest text-sm font-bold mb-4 block">02</span>
              <h3 className="text-3xl font-medium tracking-tight mb-4">Pure Origin</h3>
              <p className="text-zinc-400">Directly from the high-altitude farms of Sumatra and Java.</p>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-gradient-to-br from-zinc-900 to-black rounded-3xl p-10 flex flex-col justify-end relative overflow-hidden group border border-zinc-900"
          >
             <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <span className="text-zinc-500 uppercase tracking-widest text-sm font-bold mb-4 block">03</span>
              <h3 className="text-3xl font-medium tracking-tight mb-4">Zero Waste</h3>
              <p className="text-zinc-400">Compostable packaging.</p>
            </div>
          </motion.div>

          {/* Card 4 */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="md:col-span-2 bg-gradient-to-br from-zinc-900 to-black rounded-3xl p-10 flex flex-col justify-end relative overflow-hidden group border border-zinc-900"
          >
             <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <span className="text-zinc-500 uppercase tracking-widest text-sm font-bold mb-4 block">04</span>
              <h3 className="text-4xl md:text-5xl font-medium tracking-tight mb-4">Master Baristas</h3>
              <p className="max-w-md text-zinc-400">Trained to coax out the finest notes using perfectly dialed espresso extraction methods.</p>
            </div>
          </motion.div>
        
        </div>
      </div>
    </section>
  );
}
