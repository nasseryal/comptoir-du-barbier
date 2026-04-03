"use client";

import { reviews } from "@/data/reviews";
import AnimatedSection from "@/components/ui/AnimatedSection";

// Section avis clients — carrousel de témoignages
export default function ReviewsSection() {
  return (
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <p className="font-body text-or text-xs uppercase tracking-[0.3em] mb-3">Témoignages</p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-blanc mb-4">
            Ce qu&apos;ils disent de nous
          </h2>
          <div className="gold-line mx-auto" />
        </AnimatedSection>

        {/* Grille de témoignages — 1 mobile, 2 tablette, 3 desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.slice(0, 3).map((review, index) => (
            <AnimatedSection key={review.id} delay={index * 0.1}>
              <div className="bg-noir-card border border-or/10 p-6 h-full flex flex-col">
                {/* Étoiles */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <span key={i} className="text-or text-sm">★</span>
                  ))}
                </div>
                {/* Texte */}
                <p className="font-body text-sm text-gris-light leading-relaxed mb-6 flex-grow italic">
                  &ldquo;{review.text}&rdquo;
                </p>
                {/* Auteur */}
                <div className="flex items-center justify-between">
                  <span className="font-body text-sm font-semibold text-blanc">{review.name}</span>
                  <span className="font-body text-xs text-gris">{review.date}</span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
