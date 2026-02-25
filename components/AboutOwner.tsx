"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function AboutOwner() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="o-vlasniku" className="relative py-20 md:py-28 px-6 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none section-gradient-bg"
        style={{
          background: `
            radial-gradient(ellipse 100% 80% at 75% 25%, rgba(196, 30, 58, 0.1) 0%, transparent 50%),
            radial-gradient(ellipse 80% 100% at 25% 75%, rgba(156, 163, 175, 0.07) 0%, transparent 50%),
            linear-gradient(170deg, #0d0c10 0%, #141218 35%, #111018 100%)
          `,
        }}
      />
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-5xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
          O vlasniku
        </h2>
        <div className="flex flex-col md:flex-row gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex-1 space-y-4 text-gray-300 text-lg leading-relaxed"
          >
            <p>
              Dvanaest godina u zanatu bilo je putovanje puno izazova i učenja.
              Taj put me je naučio strpljenju, vjeri u sebe i poniznosti pred
              poslom i pred ljudima.
            </p>
            <p>
              Danas s ponosom mogu reći: imam svoj salon – mjesto gdje rad i
              ljubav prema zanatu dolaze na ista vrata.
            </p>
            <p className="text-barber-red/90">
              Hvala porodici, prijateljima i svima koji su vjerovali u mene. 💈
              ❤️
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="relative w-full md:max-w-sm aspect-square rounded-xl overflow-hidden bg-[var(--bg-card)]"
          >
            <Image
              src="/gallery/owner.png"
              alt="Vlasnik Barbershop Ildo"
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
