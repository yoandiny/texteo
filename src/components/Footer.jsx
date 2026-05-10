import React from 'react'
import { Phone } from 'lucide-react'

const footerLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Fonctionnement', href: '#fonctionnement' },
  { label: 'Tarifs', href: '#tarifs' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer id="contact" className="relative mx-auto max-w-7xl px-6 pb-16 pt-10 lg:px-10">
      {/* CTA section */}
      <div className="card-3d relative overflow-hidden rounded-[2rem] bg-[#111816] px-8 py-20 text-center text-white sm:px-12">
        {/* Glow effects */}
        <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-[#128570]/20 blur-[80px]" />
        <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-[#128570]/15 blur-[80px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,133,112,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(18,133,112,.06)_1px,transparent_1px)] [background-size:50px_50px]" />

        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-[.42em] text-[#77c5b5]">
            Prêt à démarrer ?
          </p>
          <h2 className="text-3d-dark mx-auto mt-7 max-w-3xl font-serif text-3xl leading-tight tracking-[-.04em] sm:text-4xl md:text-5xl">
            Rejoignez les entreprises malgaches qui communiquent mieux.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/50">
            Votre chargé de clientèle prend en charge le reste.
          </p>
          <a
            className="btn-3d mt-10 inline-flex items-center gap-2 rounded-2xl bg-[#128570] px-7 py-3.5 text-sm text-white transition"
            href="mailto:contact@texteo.mg"
          >
            Contacter notre équipe <Phone className="size-4" />
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-16 flex flex-col items-center justify-between gap-8 border-t border-black/10 pt-10 md:flex-row">
        <a href="#" className="font-serif text-2xl tracking-tighter text-black/40 transition hover:text-[#128570]">
          Text'eo
        </a>
        <div className="flex flex-wrap justify-center gap-8 text-sm text-black/50">
          {footerLinks.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-[#128570]">
              {l.label}
            </a>
          ))}
        </div>
      </div>

      <p className="mt-10 text-center text-sm text-black/40">
        © 2025 Text'eo · Solution SMS professionnelle · Madagascar · Opère via
        la plateforme COM'ON
      </p>
    </footer>
  )
}
