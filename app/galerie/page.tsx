import AnimatedSection from "@/components/ui/AnimatedSection";

const images = [
  "/images/gallery/cut-1.jpg",
  "/images/gallery/cut-2.jpg",
  "/images/gallery/cut-3.jpg",
  "/images/gallery/cut-4.jpg",
  "/images/gallery/cut-5.jpg",
  "/images/gallery/cut-6.jpg",
];

export default function Galerie() {
  return (
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="font-body text-or text-xs uppercase tracking-[0.3em] mb-3">Galerie</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-blanc mb-4">
            Nos réalisations
          </h1>
          <div className="gold-line mx-auto" />
        </AnimatedSection>

        {/* Grille propre — 2 colonnes sur mobile, 3 sur desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {images.map((src, index) => (
            <AnimatedSection key={index} delay={index * 0.05}>
              <div className="relative overflow-hidden group">
                <div
                  className="w-full aspect-[4/5] bg-cover bg-center bg-noir-card group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url('${src}')` }}
                />
                {/* Overlay au hover */}
                <div className="absolute inset-0 bg-noir/0 group-hover:bg-noir/20 transition-colors duration-300" />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
