"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const mapUrl =
    "https://www.google.com/maps/search/?api=1&query=Porodice+Ribar+35+Sarajevo";

  return (
    <section id="kontakt" className="relative py-20 md:py-28 px-6 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none section-gradient-bg"
        style={{
          background: `
            radial-gradient(ellipse 90% 80% at 15% 30%, rgba(245, 245, 245, 0.05) 0%, transparent 50%),
            radial-gradient(ellipse 70% 90% at 88% 70%, rgba(196, 30, 58, 0.1) 0%, transparent 50%),
            linear-gradient(185deg, #121018 0%, #0f0e12 60%, #0d0c10 100%)
          `,
        }}
      />
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-2xl mx-auto text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-white">
          Kontakt
        </h2>
        <div className="space-y-6 text-gray-300 text-lg">
          <p>
            <span className="text-gray-500 block text-sm mb-1">Adresa</span>
            Porodice Ribar 35, Sarajevo 71000
          </p>
          <p>
            <span className="text-gray-500 block text-sm mb-1">Telefon</span>
            <a
              href="tel:+38761011852"
              className="text-barber-red hover:underline font-medium"
            >
              061 011 852
            </a>
          </p>
          <p>
            <span className="text-gray-500 block text-sm mb-1">Radno vrijeme</span>
            Otvoreno od 9:00
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <motion.a
            href="tel:+38761011852"
            className="inline-flex items-center px-6 py-3 rounded-lg bg-barber-red text-white font-semibold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Pozovi
          </motion.a>
          <motion.a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 rounded-lg border border-barber-red text-barber-red font-semibold hover:bg-barber-red/10 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Prikaži na mapi
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
