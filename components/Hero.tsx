"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import BarberPole from "./BarberPole";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Pozadinska slika: frizerski salon, crno-bijela, minimalno blurana */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/gallery/3-station.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover grayscale blur-[1px] scale-105"
          priority
        />
        <div className="absolute inset-0 bg-black/35" aria-hidden />
      </div>
      {/* Tamniji gradient iznad teksta – sva prva sekcija čitljiva */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: `
            linear-gradient(105deg, rgba(10,10,12,0.85) 0%, rgba(10,10,12,0.5) 35%, rgba(10,10,12,0.2) 55%, transparent 75%),
            linear-gradient(165deg, rgba(13,12,16,0.5) 0%, rgba(13,12,16,0.25) 50%, transparent 85%),
            radial-gradient(ellipse 70% 80% at 25% 50%, rgba(196, 30, 58, 0.06) 0%, transparent 55%),
            radial-gradient(ellipse 50% 60% at 80% 50%, rgba(245,245,245,0.03) 0%, transparent 50%)
          `,
        }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20 flex items-center justify-between gap-10 md:gap-16 flex-wrap">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex-1 min-w-[280px] text-center md:text-left"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-white leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
            Barbershop <span className="text-barber-red">Ildo</span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-6 text-lg sm:text-xl md:text-2xl text-gray-100 max-w-xl drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
          >
            Vaš frizerski salon u Sarajevu
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-2 text-gray-200 text-sm md:text-base max-w-xl drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
          >
            Šišanje, brijanje i njega brade – kvalitet i atmosfera na jednom mjestu.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-10 flex flex-wrap gap-4 justify-center md:justify-start"
          >
            <motion.a
              href="tel:+38761011852"
              className="inline-flex items-center px-6 py-3 rounded-lg bg-barber-red text-white font-semibold hover:bg-barber-red/90 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Pozovi
            </motion.a>
            <motion.a
              href="#kontakt"
              className="inline-flex items-center px-6 py-3 rounded-lg border border-barber-red text-barber-red font-semibold hover:bg-barber-red/10 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Rezerviši termin
            </motion.a>
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex-shrink-0"
        >
          <BarberPole />
        </motion.div>
      </div>
    </section>
  );
}
