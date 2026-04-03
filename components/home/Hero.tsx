"use client";

import { motion } from "framer-motion";
import Link from "next/link";

// Hero plein écran — split screen sur desktop, empilé sur mobile
export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Image de fond */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      />
      <div className="absolute inset-0 z-0 bg-noir/70" />

      {/* Contenu split — texte à gauche */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center">
        <div className="w-full md:w-1/2 py-12">
          {/* Ligne dorée décorative */}
          <motion.div
            className="gold-line mb-8"
            initial={{ width: 0 }}
            animate={{ width: 60 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />

          <motion.h1
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-blanc leading-tight mb-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            L&apos;art du
            <span className="text-or block">barbier</span>
            traditionnel
          </motion.h1>

          <motion.p
            className="font-body text-gris-light text-base sm:text-lg mb-8 max-w-md leading-relaxed"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Coupes précises, rasages au coupe-chou et soins d&apos;exception dans un cadre vintage au cœur du 11e arrondissement.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <Link
              href="/reserver"
              className="px-6 py-3 sm:px-8 sm:py-4 bg-or text-noir font-body font-semibold text-sm uppercase tracking-wider hover:bg-or-light transition-all duration-300 text-center"
            >
              Réserver maintenant
            </Link>
            <Link
              href="/prestations"
              className="px-6 py-3 sm:px-8 sm:py-4 border border-blanc/20 text-blanc font-body text-sm uppercase tracking-wider hover:border-or hover:text-or transition-all duration-300 text-center"
            >
              Nos prestations
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Horaires en overlay — adapté mobile et desktop */}
      <div className="absolute bottom-0 left-0 right-0 z-10 bg-noir/80 backdrop-blur-sm border-t border-or/20">
        {/* Desktop — ligne horizontale */}
        <div className="hidden md:flex max-w-6xl mx-auto px-12 py-4 items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-or text-sm">📍</span>
            <span className="font-body text-sm text-gris-light">47 Rue du Faubourg Saint-Antoine, Paris 11e</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-or text-sm">🕐</span>
            <span className="font-body text-sm text-gris-light">Mar–Ven 9h–20h · Sam 9h–19h</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-or text-sm">📞</span>
            <span className="font-body text-sm text-or">01 98 76 54 32</span>
          </div>
        </div>
        {/* Mobile — compact */}
        <div className="flex md:hidden items-center justify-between px-4 py-3">
          <span className="font-body text-xs text-gris-light">📍 Paris 11e</span>
          <span className="font-body text-xs text-gris-light">🕐 Mar–Sam</span>
          <a href="tel:0198765432" className="font-body text-xs text-or font-semibold">📞 Appeler</a>
        </div>
      </div>
    </section>
  );
}
