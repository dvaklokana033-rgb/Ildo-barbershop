"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import AboutOwner from "@/components/AboutOwner";

function AnimatedFooter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <footer className="relative py-12 px-6 overflow-hidden border-t border-white/5">
      <div
        className="absolute inset-0 pointer-events-none section-gradient-bg"
        style={{
          background: `
            radial-gradient(ellipse 100% 60% at 50% 0%, rgba(196, 30, 58, 0.06) 0%, transparent 60%),
            linear-gradient(180deg, #0d0c10 0%, #0a0a0a 100%)
          `,
        }}
      />
      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.4 }}
        className="relative text-center text-gray-500 text-sm z-[1]"
      >
        © {new Date().getFullYear()} Barbershop Ildo
      </motion.div>
    </footer>
  );
}

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Gallery />
      <About />
      <Testimonials />
      <Contact />
      <AboutOwner />
      <AnimatedFooter />
    </main>
  );
}
