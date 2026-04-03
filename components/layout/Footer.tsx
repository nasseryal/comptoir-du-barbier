import Link from "next/link";
import { navLinks } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="bg-noir-light border-t border-or/10">
      <div className="max-w-6xl mx-auto px-6 py-10 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Marque */}
          <div>
            <h3 className="font-display text-2xl font-bold text-or mb-4">Le Comptoir du Barbier</h3>
            <p className="font-body text-sm text-gris leading-relaxed">
              Barbershop traditionnel au cœur de Paris. L&apos;art du rasage et de la coupe depuis 2019.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display text-lg font-semibold text-blanc mb-4">Navigation</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="font-body text-sm text-gris hover:text-or transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Infos */}
          <div>
            <h4 className="font-display text-lg font-semibold text-blanc mb-4">Nous trouver</h4>
            <div className="font-body text-sm text-gris space-y-2">
              <p>47 Rue du Faubourg Saint-Antoine</p>
              <p>75011 Paris, France</p>
              <p className="mt-4">Mar – Ven : 9h – 20h</p>
              <p>Sam : 9h – 19h</p>
              <p>Dim – Lun : Fermé</p>
              <p className="mt-4 text-or">01 98 76 54 32</p>
            </div>
          </div>
        </div>

        <div className="border-t border-or/10 mt-12 pt-6 text-center">
          <p className="font-body text-xs text-gris">
            Site fictif — Démonstration portfolio. Aucune réservation n&apos;est réelle.
          </p>
        </div>
      </div>
    </footer>
  );
}
