"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { title: "Home", href: "/" },
  { title: "About", href: "#about" },
  { title: "Roasts", href: "#products" },
  { title: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center mix-blend-difference text-white">
        
        <Link
          href="/"
          className="relative z-50 origin-left hover:scale-105 transition-transform"
        >
          <img
            src="/fore.png"
            alt="Fore Coffee"
            className="h-16 w-auto scale-125"
          />
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative z-50 p-2 focus:outline-none mix-blend-difference text-white hover:opacity-75 transition-opacity"
        >
          {isOpen ? <X size={36} /> : <Menu size={36} />}
        </button>

      </header>

      {/* MENU OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-[#0a0a0a] text-white flex flex-col justify-center px-8 md:px-24"
          >
            <nav className="flex flex-col gap-4 md:gap-6">
              {navLinks.map((link, i) => (
                <div key={i} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "100%" }}
                    transition={{
                      duration: 0.8,
                      delay: isOpen ? 0.2 + i * 0.1 : 0,
                      ease: [0.76, 0, 0.24, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="group inline-block text-6xl md:text-[8vw] leading-none font-medium tracking-tighter uppercase"
                    >
                      <span className="inline-block transition-transform duration-500 group-hover:translate-x-8 group-hover:text-zinc-500">
                        {link.title}
                      </span>
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-20 flex gap-10 text-sm md:text-lg text-zinc-500 uppercase tracking-widest"
            >
              <a 
  href="https://www.instagram.com/fore.coffee?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
  target="_blank" 
  rel="noopener noreferrer"
  className="hover:text-white transition-colors"
>
  Instagram
</a>

<a 
  href="https://x.com/ForeCoffeeID?s=20" 
  target="_blank" 
  rel="noopener noreferrer"
  className="hover:text-white transition-colors"
>
  Twitter
</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}