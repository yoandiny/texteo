import React from 'react'
import { Check } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { plans } from '../data/content'

export default function Pricing() {
  return (
    <section id="tarifs" className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10">
      <SectionTitle
        eyebrow="Tarifs"
        title="Des formules adaptées à chaque taille d'organisation"
      >
        Sans engagement contractuel. Évoluez vers une formule supérieure selon
        votre croissance.
      </SectionTitle>

      <div className="perspective-container grid gap-7 lg:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`card-3d group relative overflow-hidden rounded-[2rem] border p-7 transition duration-300 ${
              p.popular
                ? 'border-[#128570] bg-white shadow-2xl shadow-[#128570]/10'
                : 'border-black/10 bg-white/80 hover:border-[#128570]/30'
            }`}
          >
            {/* Popular badge glow */}
            {p.popular && (
              <>
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#128570]/10 blur-3xl" />
                <p className="relative mb-6 inline-block rounded-full border border-[#128570]/20 bg-[#128570]/5 px-4 py-1.5 text-xs font-medium text-[#128570]">
                  Le plus populaire
                </p>
              </>
            )}

            <h3 className="text-xl font-semibold">{p.name}</h3>
            <p className="mt-2 text-sm text-black/50">{p.audience}</p>

            <div className="mt-8 flex items-baseline gap-2">
              <p className="text-emboss font-serif text-4xl tracking-[-.06em]">{p.price}</p>
              {p.currency && (
                <span className="text-xl text-black/40">{p.currency}</span>
              )}
            </div>
            <p className="mt-2 text-sm text-black/50">{p.sub}</p>

            <ul className="mt-8 space-y-4">
              {p.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-black/65">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#128570]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className={`btn-3d mt-8 block rounded-2xl py-3 text-center text-sm font-medium transition ${
                p.popular
                  ? 'bg-[#128570] text-white shadow-lg shadow-[#128570]/20 hover:shadow-xl hover:shadow-[#128570]/30'
                  : 'border border-black/10 bg-white text-black/70 hover:border-[#128570]/30 hover:text-[#128570]'
              }`}
            >
              Choisir {p.name}
            </a>
          </div>
        ))}
      </div>

      <p className="mt-14 text-center text-[#128570]">
        SMS supplémentaires disponibles à <strong>65 Ar / SMS</strong> ·
        Plateforme disponible 24h/24, 7j/7
      </p>
    </section>
  )
}
