"use client";

import { services } from "@/data/services";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Link from "next/link";

const categories = [
  { id: "coupe", label: "Coupes", icon: "✂️" },
  { id: "barbe", label: "Barbe", icon: "🪒" },
  { id: "combo", label: "Combos", icon: "⭐" },
  { id: "soin", label: "Soins", icon: "💆" },
  { id: "autre", label: "Autres", icon: "✨" },
];

export default function Prestations() {
  return (
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="font-body text-or text-xs uppercase tracking-[0.3em] mb-3">Nos prestations</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-blanc mb-4">
            Tarifs & Services
          </h1>
          <div className="gold-line mx-auto" />
        </AnimatedSection>

        {/* Liste par catégorie */}
        {categories.map((cat) => {
          const categoryServices = services.filter((s) => s.category === cat.id);
          return (
            <AnimatedSection key={cat.id} className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{cat.icon}</span>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-or">{cat.label}</h2>
              </div>

              <div className="space-y-px">
                {categoryServices.map((service) => (
                  <div
                    key={service.id}
                    className="flex items-center justify-between bg-noir-card p-5 hover:bg-noir-light transition-colors duration-200 group"
                  >
                    <div className="flex-grow">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-display text-base sm:text-lg font-semibold text-blanc group-hover:text-or transition-colors">
                          {service.name}
                        </h3>
                        <span className="font-body text-xs text-gris">{service.duration}</span>
                      </div>
                      <p className="font-body text-sm text-gris">{service.description}</p>
                    </div>
                    <p className="font-display text-lg sm:text-xl font-bold text-or ml-3 sm:ml-6 flex-shrink-0">
                      {service.price > 0 ? `${service.price}€` : "À déterminer"}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          );
        })}

        {/* CTA */}
        <AnimatedSection className="text-center mt-12">
          <Link
            href="/reserver"
            className="inline-block px-8 py-4 bg-or text-noir font-body font-semibold text-sm uppercase tracking-wider hover:bg-or-light transition-all duration-300"
          >
            Réserver une prestation
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
