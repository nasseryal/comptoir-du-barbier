"use client";

import Link from "next/link";
import { barbers } from "@/data/barbers";
import AnimatedSection from "@/components/ui/AnimatedSection";

// Aperçu de l'équipe — 3 barbiers en split layout
export default function TeamPreview() {
  return (
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <p className="font-body text-or text-xs uppercase tracking-[0.3em] mb-3">L&apos;équipe</p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-blanc mb-4">
            Trois artisans, une passion
          </h2>
          <div className="gold-line mx-auto" />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {barbers.map((barber, index) => (
            <AnimatedSection key={barber.id} delay={index * 0.15}>
              <div className="group relative overflow-hidden">
                {/* Photo */}
                <div
                  className="w-full h-[250px] sm:h-[300px] md:h-[400px] bg-cover bg-center bg-noir-card"
                  style={{ backgroundImage: `url('${barber.image}')` }}
                />
                {/* Overlay info — apparaît au hover sur desktop, toujours visible sur mobile */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-noir via-noir/80 to-transparent p-6 translate-y-0 md:translate-y-8 md:group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-display text-xl font-bold text-or mb-1">{barber.name}</h3>
                  <p className="font-body text-sm text-gris-light mb-1">{barber.role}</p>
                  <p className="font-body text-xs text-gris">{barber.specialty}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center mt-8">
          <Link
            href="/equipe"
            className="font-body text-sm text-gris-light hover:text-or transition-colors uppercase tracking-wider"
          >
            Découvrir l&apos;équipe →
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
