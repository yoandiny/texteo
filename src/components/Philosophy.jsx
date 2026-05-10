import React from 'react'
import { ArrowRight } from 'lucide-react'

export default function Philosophy() {
  return (
    <section className="relative overflow-hidden py-36">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,133,112,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(18,133,112,.03)_1px,transparent_1px)] [background-size:80px_80px]" />
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#128570]/5 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[.42em] text-[#128570]">
          Notre philosophie
        </p>

        <blockquote className="text-3d-dark mt-10 font-serif text-3xl leading-tight tracking-[-.04em] text-black/30 sm:text-4xl md:text-5xl">
          "Envoyer moins de SMS,
          <br />
          mais{' '}
          <em className="bg-gradient-to-r from-[#128570] to-[#0fa88e] bg-clip-text text-transparent">
            mieux
          </em>{' '}
          les envoyer."
        </blockquote>

        <p className="mx-auto mt-8 max-w-2xl text-base leading-7 text-black/55">
          Là où les concurrents vendent du volume, Text'eo vend de la
          pertinence. Chaque message est pensé pour maximiser son impact sur la
          personne qui le reçoit.
        </p>

        <a
          href="#services"
          className="mt-10 inline-flex items-center gap-2 text-[#128570] transition hover:gap-3"
        >
          Découvrir Text'eo <ArrowRight className="size-4" />
        </a>
      </div>
    </section>
  )
}
