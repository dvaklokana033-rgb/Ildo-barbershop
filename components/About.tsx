"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="o-salonu" className="relative py-20 md:py-28 px-6 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none section-gradient-bg"
        style={{
          background: `
            radial-gradient(ellipse 100% 60% at 10% 50%, rgba(196, 30, 58, 0.1) 0%, transparent 55%),
            radial-gradient(ellipse 80% 80% at 90% 50%, rgba(245, 245, 245, 0.04) 0%, transparent 50%),
            linear-gradient(175deg, #141218 0%, #16131a 50%, #0f0e12 100%)
          `,
        }}
      />
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-3xl mx-auto text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white">
          O salonu
        </h2>
        <p className="text-gray-300 text-lg leading-relaxed mb-4">
          Barbershop Ildo je vaš frizerski salon u srcu Sarajeva. Nudimo
          klasično šišanje, brijanje, njegu brade i modernu stilizaciju kose – sve
          u prijatnoj i muškoj atmosferi.
        </p>
        <p className="text-gray-300 text-lg leading-relaxed">
          Kvalitet, pažnja prema detalju i dugogodišnje iskustvo stoje iza svakog
          termina. Dođite na Porodicu Ribar 35 i uvjerite se sami.
        </p>
      </motion.div>
    </section>
  );
}
