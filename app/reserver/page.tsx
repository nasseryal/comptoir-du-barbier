"use client";

import { useState } from "react";
import { services } from "@/data/services";
import { barbers } from "@/data/barbers";
import AnimatedSection from "@/components/ui/AnimatedSection";

// Réservation en 3 étapes : Service → Barbier → Créneau
export default function Reserver() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedBarber, setSelectedBarber] = useState<string | null>(null);
  const [form, setForm] = useState({ date: "", time: "", name: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);

  const timeSlots = ["9h00", "9h30", "10h00", "10h30", "11h00", "11h30", "14h00", "14h30", "15h00", "15h30", "16h00", "16h30", "17h00", "17h30", "18h00", "18h30", "19h00"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-lg mx-auto text-center">
          <span className="text-5xl mb-6 block">✅</span>
          <h2 className="font-display text-3xl font-bold text-or mb-4">Réservation confirmée !</h2>
          <p className="font-body text-gris-light mb-8">Ceci est une démonstration. Aucune réservation n&apos;a été enregistrée.</p>
          <button
            onClick={() => { setSubmitted(false); setStep(1); setSelectedService(null); setSelectedBarber(null); setForm({ date: "", time: "", name: "", phone: "" }); }}
            className="px-6 py-3 border border-or text-or font-body text-sm uppercase tracking-wider hover:bg-or hover:text-noir transition-all"
          >
            Nouvelle réservation
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <p className="font-body text-or text-xs uppercase tracking-[0.3em] mb-3">Réservation</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-blanc mb-4">
            Réservez votre créneau
          </h1>
          <div className="gold-line mx-auto" />
        </AnimatedSection>

        {/* Indicateur d'étapes */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-body text-sm font-bold transition-colors ${
                step >= s ? "bg-or text-noir" : "bg-noir-card text-gris border border-or/20"
              }`}>
                {s}
              </div>
              <span className={`font-body text-xs uppercase tracking-wider hidden sm:inline ${
                step >= s ? "text-or" : "text-gris"
              }`}>
                {s === 1 ? "Service" : s === 2 ? "Barbier" : "Créneau"}
              </span>
              {s < 3 && <div className={`w-8 h-px ${step > s ? "bg-or" : "bg-or/20"}`} />}
            </div>
          ))}
        </div>

        {/* Étape 1 — Choix du service */}
        {step === 1 && (
          <AnimatedSection>
            <div className="space-y-px">
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => { setSelectedService(service.id); setStep(2); }}
                  className={`w-full text-left flex items-center justify-between p-5 transition-colors duration-200 group ${
                    selectedService === service.id ? "bg-or/10 border-l-2 border-or" : "bg-noir-card hover:bg-noir-light"
                  }`}
                >
                  <div>
                    <h3 className="font-display text-base font-semibold text-blanc group-hover:text-or transition-colors">
                      {service.name}
                    </h3>
                    <p className="font-body text-xs text-gris mt-1">{service.description} · {service.duration}</p>
                  </div>
                  <span className="font-display text-lg font-bold text-or ml-4">
                    {service.price > 0 ? `${service.price}€` : "À déterminer"}
                  </span>
                </button>
              ))}
            </div>
          </AnimatedSection>
        )}

        {/* Étape 2 — Choix du barbier */}
        {step === 2 && (
          <AnimatedSection>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {barbers.map((barber) => (
                <button
                  key={barber.id}
                  onClick={() => { setSelectedBarber(barber.id); setStep(3); }}
                  className={`text-center p-4 sm:p-6 transition-all duration-200 group ${
                    selectedBarber === barber.id ? "bg-or/10 border border-or" : "bg-noir-card hover:bg-noir-light border border-transparent"
                  }`}
                >
                  <div
                    className="w-20 h-20 mx-auto mb-4 rounded-full bg-cover bg-center bg-noir"
                    style={{ backgroundImage: `url('${barber.image}')` }}
                  />
                  <h3 className="font-display text-lg font-bold text-blanc group-hover:text-or transition-colors">{barber.name}</h3>
                  <p className="font-body text-xs text-gris mt-1">{barber.specialty}</p>
                </button>
              ))}
            </div>
            <button onClick={() => setStep(1)} className="mt-6 font-body text-sm text-gris hover:text-or transition-colors">
              ← Changer de prestation
            </button>
          </AnimatedSection>
        )}

        {/* Étape 3 — Date et créneau */}
        {step === 3 && (
          <AnimatedSection>
            <form onSubmit={handleSubmit} className="bg-noir-card p-6 sm:p-8 border border-or/10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="font-body text-sm text-gris block mb-1">Date</label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full px-4 py-3 bg-noir border border-or/20 text-blanc font-body text-sm focus:outline-none focus:border-or"
                  />
                </div>
                <div>
                  <label className="font-body text-sm text-gris block mb-1">Heure</label>
                  <select
                    required
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full px-4 py-3 bg-noir border border-or/20 text-blanc font-body text-sm focus:outline-none focus:border-or"
                  >
                    <option value="">Choisir un créneau</option>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-body text-sm text-gris block mb-1">Nom</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 bg-noir border border-or/20 text-blanc font-body text-sm focus:outline-none focus:border-or"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label className="font-body text-sm text-gris block mb-1">Téléphone</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-noir border border-or/20 text-blanc font-body text-sm focus:outline-none focus:border-or"
                    placeholder="06 12 34 56 78"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full px-8 py-4 bg-or text-noir font-body font-semibold text-sm uppercase tracking-wider hover:bg-or-light transition-all duration-300"
              >
                Confirmer la réservation
              </button>
            </form>
            <button onClick={() => setStep(2)} className="mt-6 font-body text-sm text-gris hover:text-or transition-colors">
              ← Changer de barbier
            </button>
          </AnimatedSection>
        )}
      </div>
    </section>
  );
}
