"use client";

import Link from "next/link";
import AnimatedSection from "@/components/ui/AnimatedSection";

const galleryImages = [
  "/images/gallery/cut-1.jpg",
  "/images/gallery/cut-2.jpg",
  "/images/gallery/cut-3.jpg",
  "/images/gallery/cut-4.jpg",
  "/images/gallery/cut-5.jpg",
  "/images/gallery/cut-6.jpg",
];

// Galerie en scroll horizontal — différent de la grille de Grain d'Or
export default function GalleryPreview() {
  return (
    <section className="py-20 md:py-28 bg-noir-light">
      <AnimatedSection className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row md:items-end md:justify-between mb-8">
        <div>
          <p className="font-body text-or text-xs uppercase tracking-[0.3em] mb-3">Galerie</p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-blanc">
            Nos réalisations
          </h2>
        </div>
        <Link
          href="/galerie"
          className="font-body text-sm text-gris-light hover:text-or transition-colors mt-4 md:mt-0 uppercase tracking-wider"
        >
          Voir tout →
        </Link>
      </AnimatedSection>

      {/* Scroll horizontal */}
      <div className="flex gap-4 overflow-x-auto px-6 pb-4 snap-x snap-mandatory scrollbar-hide">
        {galleryImages.map((src, index) => (
          <AnimatedSection key={index} delay={index * 0.05} className="flex-shrink-0 snap-center">
            <div
              className="w-[220px] h-[280px] sm:w-[280px] sm:h-[350px] md:w-[320px] md:h-[400px] bg-cover bg-center bg-noir-card hover:scale-[1.02] transition-transform duration-300"
              style={{ backgroundImage: `url('${src}')` }}
            />
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
