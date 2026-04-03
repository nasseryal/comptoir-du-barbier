"use client";

import { useState } from "react";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="font-body text-or text-xs uppercase tracking-[0.3em] mb-3">Contact</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-blanc mb-4">
            Nous contacter
          </h1>
          <div className="gold-line mx-auto" />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Formulaire */}
          <AnimatedSection>
            {submitted ? (
              <div className="bg-noir-card border border-or/20 p-8 text-center">
                <span className="text-4xl mb-4 block">✉️</span>
                <h3 className="font-display text-2xl font-bold text-or mb-3">Message envoyé !</h3>
                <p className="font-body text-gris mb-6">Ceci est une démonstration.</p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: "", email: "", message: "" }); }}
                  className="px-6 py-3 border border-or text-or font-body text-sm uppercase tracking-wider hover:bg-or hover:text-noir transition-all"
                >
                  Nouveau message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="font-body text-sm text-gris block mb-1">Nom</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 bg-noir-card border border-or/20 text-blanc font-body text-sm focus:outline-none focus:border-or"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label className="font-body text-sm text-gris block mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 bg-noir-card border border-or/20 text-blanc font-body text-sm focus:outline-none focus:border-or"
                    placeholder="votre@email.fr"
                  />
                </div>
                <div>
                  <label className="font-body text-sm text-gris block mb-1">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 bg-noir-card border border-or/20 text-blanc font-body text-sm focus:outline-none focus:border-or resize-none"
                    placeholder="Votre message..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-or text-noir font-body font-semibold text-sm uppercase tracking-wider hover:bg-or-light transition-all duration-300"
                >
                  Envoyer
                </button>
              </form>
            )}
          </AnimatedSection>

          {/* Infos */}
          <AnimatedSection delay={0.2} className="space-y-6">
            <div className="bg-noir-card border border-or/10 p-6">
              <h3 className="font-display text-lg font-semibold text-or mb-3">Adresse</h3>
              <p className="font-body text-sm text-gris-light">47 Rue du Faubourg Saint-Antoine</p>
              <p className="font-body text-sm text-gris-light">75011 Paris, France</p>
            </div>

            <div className="bg-noir-card border border-or/10 p-6">
              <h3 className="font-display text-lg font-semibold text-or mb-3">Horaires</h3>
              <div className="font-body text-sm text-gris-light space-y-1">
                <div className="flex justify-between">
                  <span>Mardi – Vendredi</span>
                  <span className="text-blanc font-semibold">9h – 20h</span>
                </div>
                <div className="flex justify-between">
                  <span>Samedi</span>
                  <span className="text-blanc font-semibold">9h – 19h</span>
                </div>
                <div className="flex justify-between">
                  <span>Dimanche – Lundi</span>
                  <span className="text-rouge">Fermé</span>
                </div>
              </div>
            </div>

            <div className="bg-noir-card border border-or/10 p-6">
              <h3 className="font-display text-lg font-semibold text-or mb-3">Téléphone</h3>
              <p className="font-body text-xl text-or font-semibold">01 98 76 54 32</p>
              <p className="font-body text-sm text-gris mt-2">contact@comptoirdubarbier-demo.fr</p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
