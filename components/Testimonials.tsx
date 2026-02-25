"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const testimonials = [
  {
    text: "Odličan salon, uvijek uredan i profesionalan. Preporučujem!",
    author: "Amar H.",
    rating: 5,
  },
  {
    text: "Najbolji fade u gradu. Ildo zna šta radi.",
    author: "Edin K.",
    rating: 5,
  },
  {
    text: "Atmosfera top, usluga još bolja. Redovno dolazim.",
    author: "Dženan M.",
    rating: 5,
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  }),
};

const card = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="recenzije" className="relative py-20 md:py-28 px-6 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none section-gradient-bg"
        style={{
          background: `
            radial-gradient(ellipse 70% 100% at 85% 30%, rgba(196, 30, 58, 0.09) 0%, transparent 50%),
            radial-gradient(ellipse 100% 70% at 20% 70%, rgba(156, 163, 175, 0.08) 0%, transparent 50%),
            linear-gradient(5deg, #0d0c10 0%, #151218 45%, #131118 100%)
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
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-white">
          Recenzije
        </h2>
        <p className="text-center text-gray-400 mb-12">
          Google recenzije: <span className="text-barber-red font-semibold">5.06</span>
        </p>
        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-6"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={card}
              transition={{ duration: 0.4 }}
              className="p-6 rounded-xl bg-[var(--bg-card)] border border-white/5"
            >
              <div className="flex gap-1 mb-3 text-barber-red">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span key={j} aria-hidden>★</span>
                ))}
              </div>
              <p className="text-gray-300 mb-4">&ldquo;{t.text}&rdquo;</p>
              <p className="text-gray-500 text-sm">{t.author}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
