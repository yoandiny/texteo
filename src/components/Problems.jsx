import React from 'react'
import { X } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { problems } from '../data/content'

export default function Problems() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
      <SectionTitle
        eyebrow="Le problème"
        title="Pourquoi les canaux actuels ne suffisent plus"
      >
        Les emails sont ignorés. Les réseaux sociaux sont saturés. Les appels
        mobilisent trop de ressources. Il faut une alternative directe.
      </SectionTitle>

      <div className="perspective-container grid gap-px overflow-hidden rounded-[2rem] border border-black/10 bg-black/5 md:grid-cols-2">
        {problems.map((p) => (
          <div
            key={p.title}
            className="group bg-white/90 p-8 backdrop-blur-sm transition hover:bg-[#fefefe] hover:-translate-y-1 md:p-10"
          >
            <X className="mb-7 size-6 text-[#b16c52] transition group-hover:rotate-90" />
            <h3 className="text-lg text-black/40">{p.title}</h3>
            <p className="mt-3 leading-7 text-black/70">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
