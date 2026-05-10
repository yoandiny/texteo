import React from 'react'
import SectionTitle from './SectionTitle'
import { features } from '../data/content'

export default function Features() {
  return (
    <section id="services" className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10">
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[#128570]/5 blur-[120px]" />

      <SectionTitle
        eyebrow="La solution"
        title="Une plateforme complète pour toute votre communication"
      />

      <div className="perspective-container grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {features.map(({ title, desc, Icon }) => (
          <div
            key={title}
            className="card-3d group relative overflow-hidden rounded-[2rem] border border-black/10 bg-white/80 p-7 backdrop-blur-sm transition duration-300 hover:border-[#128570]/30"
          >
            {/* Hover glow overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#128570]/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

            <div className="relative">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#128570]/10 transition group-hover:bg-[#128570]/15">
                <Icon className="size-7 text-[#128570]" />
              </div>
              <h3 className="mt-7 text-lg font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-black/55">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
