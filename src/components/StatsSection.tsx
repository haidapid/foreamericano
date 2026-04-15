"use client";

import CountUp from "react-countup";
import { motion } from "framer-motion";

export default function StatsSection() {
  return (
    <section className="py-24 bg-[#0a0a0a] text-white relative z-10 border-y border-zinc-900">
      <div className="container mx-auto px-8 md:px-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-6xl md:text-8xl font-bold tracking-tighter mb-2">
              <CountUp end={85} duration={3} />+
            </div>
            <p className="text-zinc-500 uppercase tracking-widest text-sm font-medium">Farms Partnered</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div className="text-6xl md:text-8xl font-bold tracking-tighter mb-2">
              <CountUp end={4} duration={4} suffix="M" />
            </div>
            <p className="text-zinc-500 uppercase tracking-widest text-sm font-medium">Cups Served</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="text-6xl md:text-8xl font-bold tracking-tighter mb-2">
              <CountUp end={100} duration={3} suffix="%" />
            </div>
            <p className="text-zinc-500 uppercase tracking-widest text-sm font-medium">Direct Trade</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="text-6xl md:text-8xl font-bold tracking-tighter mb-2">
              <CountUp end={48} duration={3} />
            </div>
            <p className="text-zinc-500 uppercase tracking-widest text-sm font-medium">Hours to Roast</p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
