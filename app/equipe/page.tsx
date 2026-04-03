import { barbers } from "@/data/barbers";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Link from "next/link";

export default function Equipe() {
  return (
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="font-body text-or text-xs uppercase tracking-[0.3em] mb-3">L&apos;équipe</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-blanc mb-4">
            Nos barbiers
          </h1>
          <div className="gold-line mx-auto" />
        </AnimatedSection>

        {/* Alternance gauche/droite — split screen */}
        {barbers.map((barber, index) => (
          <AnimatedSection key={barber.id} className="mb-16 last:mb-0">
            <div className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 items-center`}>
              {/* Photo */}
              <div
                className="w-full md:w-1/2 h-[250px] sm:h-[350px] md:h-[500px] bg-cover bg-center bg-noir-card"
                style={{ backgroundImage: `url('${barber.image}')` }}
              />
              {/* Infos */}
              <div className="w-full md:w-1/2 md:px-8">
                <p className="font-body text-or text-xs uppercase tracking-[0.3em] mb-3">{barber.role}</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-blanc mb-4">{barber.name}</h2>
                <div className="gold-line mb-6" />
                <p className="font-body text-gris-light leading-relaxed mb-3">
                  <span className="text-blanc font-semibold">Spécialité :</span> {barber.specialty}
                </p>
                <p className="font-body text-gris-light leading-relaxed mb-6">
                  {barber.experience}
                </p>
                <Link
                  href="/reserver"
                  className="inline-block px-6 py-3 border border-or text-or font-body text-sm uppercase tracking-wider hover:bg-or hover:text-noir transition-all duration-300"
                >
                  Réserver avec {barber.name}
                </Link>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
