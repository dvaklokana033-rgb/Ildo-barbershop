"use client";

import { motion } from "framer-motion";

const links = [
  { href: "#galerija", label: "Galerija" },
  { href: "#o-salonu", label: "O salonu" },
  { href: "#recenzije", label: "Recenzije" },
  { href: "#kontakt", label: "Kontakt" },
  { href: "#o-vlasniku", label: "O vlasniku" },
];

export default function Header() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 right-0 z-50 py-4 px-6 bg-[var(--bg-dark)]/90 backdrop-blur-sm border-b border-white/5"
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between">
        <a href="#" className="text-xl font-bold text-white">
          Barbershop <span className="text-barber-red">Ildo</span>
        </a>
        <ul className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="tel:+38761011852"
          className="text-barber-red font-semibold text-sm hover:underline"
        >
          Pozovi
        </a>
      </nav>
    </motion.header>
  );
}
