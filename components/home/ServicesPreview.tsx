"use client";

import Link from "next/link";
import { services } from "@/data/services";
import AnimatedSection from "@/components/ui/AnimatedSection";

// Aperçu des services — 4 prestations phares en layout horizontal
export default function ServicesPreview() {
  const featured = services.filter((s) =>
    ["combo-classique", "degrade-americain", "rasage-traditionnel", "combo-premium"].includes(s.id)
  );

  return (
    <section className="py-20 md:py-28 px-6 bg-noir-light">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <p className="font-body text-or text-xs uppercase tracking-[0.3em] mb-3">Nos prestations</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-blanc">
              Savoir-faire & tradition
            </h2>
          </div>
          <Link
            href="/prestations"
            className="font-body text-sm text-gris-light hover:text-or transition-colors mt-4 md:mt-0 uppercase tracking-wider"
          >
            Voir tout →
          </Link>
        </AnimatedSection>

        {/* Grille — 1 col mobile, 2 tablette, 4 desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-or/10">
          {featured.map((service, index) => (
            <AnimatedSection key={service.id} delay={index * 0.1}>
              <div className="bg-noir-card p-5 sm:p-6 md:p-8 h-full flex flex-col hover:bg-noir-light transition-colors duration-300 group">
                <p className="font-body text-or text-xs uppercase tracking-wider mb-4">
                  {service.duration}
                </p>
                <h3 className="font-display text-lg font-semibold text-blanc mb-3 group-hover:text-or transition-colors">
                  {service.name}
                </h3>
                <p className="font-body text-sm text-gris leading-relaxed mb-6 flex-grow">
                  {service.description}
                </p>
                <p className="font-display text-2xl font-bold text-or">
                  {service.price}€
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
