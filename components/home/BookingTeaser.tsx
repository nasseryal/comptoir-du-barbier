"use client";

import Link from "next/link";
import AnimatedSection from "@/components/ui/AnimatedSection";

// Section CTA réservation — fond avec image
export default function BookingTeaser() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/booking-bg.jpg')" }}
      />
      <div className="absolute inset-0 z-0 bg-noir/75" />

      <AnimatedSection className="relative z-10 text-center px-6 max-w-2xl mx-auto">
        <div className="gold-line mx-auto mb-8" />
        <h2 className="font-display text-2xl sm:text-3xl md:text-5xl font-bold text-blanc mb-6">
          Prêt pour une transformation ?
        </h2>
        <p className="font-body text-gris-light text-base sm:text-lg mb-10">
          Réservez votre créneau en quelques clics. Choisissez votre barbier, votre prestation et votre horaire.
        </p>
        <Link
          href="/reserver"
          className="inline-block px-8 py-4 bg-or text-noir font-body font-semibold text-sm uppercase tracking-wider hover:bg-or-light transition-all duration-300"
        >
          Réserver maintenant
        </Link>
      </AnimatedSection>
    </section>
  );
}
