"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const galleryImages = [
  { src: "/gallery/1-interior.png", alt: "Interijer Barbershop Ildo" },
  { src: "/gallery/2-reception.png", alt: "Recepcija i cjenovnik" },
  { src: "/gallery/3-station.png", alt: "Barber stanica" },
  { src: "/gallery/4-beard.png", alt: "Brijanje brade" },
  { src: "/gallery/5-fade.png", alt: "Burst fade" },
  { src: "/gallery/6-skin-fade.png", alt: "Skin fade" },
  { src: "/gallery/7-styled.png", alt: "Stilizirana kosa" },
  { src: "/gallery/8-client-chair.png", alt: "Klijent u barber stolici" },
  { src: "/gallery/9-client-style.png", alt: "Klijent sa frizurom i bradom" },
];

const container = {
  hidden: { opacity: 0 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  }),
};

const item = {
  hidden: { opacity: 0, filter: "grayscale(100%)", scale: 0.95 },
  visible: {
    opacity: 1,
    filter: "grayscale(0%)",
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="galerija" className="relative py-20 md:py-28 px-6 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none section-gradient-bg"
        style={{
          background: `
            radial-gradient(ellipse 90% 70% at 80% 20%, rgba(196, 30, 58, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse 70% 90% at 15% 80%, rgba(156, 163, 175, 0.1) 0%, transparent 50%),
            linear-gradient(180deg, #0f0e12 0%, #131118 40%, #0d0c10 100%)
          `,
        }}
      />
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-6xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
          Galerija
        </h2>
        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
        >
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.src}
              variants={item}
              className="relative aspect-[4/3] rounded-xl overflow-hidden bg-barber-blue"
            >
              <motion.div
                className="absolute inset-0"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-white/0 hover:bg-white/5 transition-colors duration-300" />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
