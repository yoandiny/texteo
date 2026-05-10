import React from 'react'
import SectionTitle from './SectionTitle'
import { steps } from '../data/content'

export default function HowItWorks() {
  return (
    <section id="fonctionnement" className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
      <SectionTitle
        eyebrow="Fonctionnement"
        title="Simple à lancer, puissant à mesurer"
      >
        Votre chargé de clientèle configure la plateforme avec vous. Ensuite,
        vous envoyez vos communications en quelques clics.
      </SectionTitle>

      <div className="perspective-container grid gap-6 md:grid-cols-3">
        {steps.map(({ title, desc }, i) => (
          <div
            key={title}
            className="card-3d-tilt group relative overflow-hidden rounded-[2rem] border border-[#128570]/10 bg-gradient-to-br from-[#eef8f5] to-white p-7 transition hover:border-[#128570]/25"
          >
            {/* Step number with glow */}
            <span className="text-emboss font-serif text-5xl text-[#128570]/20 transition group-hover:text-[#128570]/35">
              0{i + 1}
            </span>

            {/* Connector line */}
            {i < steps.length - 1 && (
              <div className="absolute -right-3 top-1/2 hidden h-px w-6 bg-[#128570]/20 md:block" />
            )}

            <h3 className="mt-5 text-lg font-semibold">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-black/60">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
