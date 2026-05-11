import React from 'react'
import { Mail, MapPin, Clock } from 'lucide-react'

const contactInfo = [
  { Icon: Mail, label: 'EMAIL', value: 'contact@texteo.mg' },
  { Icon: MapPin, label: 'LOCALISATION', value: 'Antananarivo, Madagascar' },
  { Icon: Clock, label: 'DÉLAI DE RÉPONSE', value: 'Sous 24h ouvrées' },
]

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
        {/* Left: info */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.42em] text-[#128570]">
            Contact
          </p>
          <h2 className="text-3d mt-5 font-serif text-3xl leading-tight tracking-[-.04em] text-[#151a18] md:text-4xl">
            Parlons de votre projet ensemble
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-black/60">
            Notre équipe vous répond sous 24h et vous accompagne dans la mise en
            place de votre communication SMS.
          </p>

          <div className="mt-10 space-y-6">
            {contactInfo.map(({ Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#128570]/10">
                  <Icon className="h-5 w-5 text-[#128570]" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[.28em] text-black/40">
                    {label}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#111816]">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <div className="card-3d rounded-[2rem] border border-black/10 bg-white/80 p-8 backdrop-blur-sm sm:p-10">
          <h3 className="text-xl font-semibold text-[#111816]">
            Demande d'information
          </h3>
          <p className="mt-2 text-sm text-black/50">
            Remplissez ce formulaire et un chargé de clientèle vous contactera rapidement.
          </p>

          <form className="mt-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium text-[#111816]">
                Nom & prénom
              </label>
              <input
                type="text"
                placeholder="Ex : Rakoto Jean"
                className="mt-1.5 w-full rounded-xl border border-black/10 bg-[#fbfbf8] px-4 py-3 text-sm outline-none transition focus:border-[#128570]/40 focus:ring-2 focus:ring-[#128570]/10"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#111816]">
                Entreprise
              </label>
              <input
                type="text"
                placeholder="Nom de votre entreprise"
                className="mt-1.5 w-full rounded-xl border border-black/10 bg-[#fbfbf8] px-4 py-3 text-sm outline-none transition focus:border-[#128570]/40 focus:ring-2 focus:ring-[#128570]/10"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#111816]">
                Email professionnel
              </label>
              <input
                type="email"
                placeholder="vous@entreprise.mg"
                className="mt-1.5 w-full rounded-xl border border-black/10 bg-[#fbfbf8] px-4 py-3 text-sm outline-none transition focus:border-[#128570]/40 focus:ring-2 focus:ring-[#128570]/10"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#111816]">
                Numéro de téléphone
              </label>
              <input
                type="tel"
                placeholder="+261 XX XX XXX XX"
                className="mt-1.5 w-full rounded-xl border border-black/10 bg-[#fbfbf8] px-4 py-3 text-sm outline-none transition focus:border-[#128570]/40 focus:ring-2 focus:ring-[#128570]/10"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#111816]">
                Formule souhaitée
              </label>
              <select className="mt-1.5 w-full appearance-none rounded-xl border border-black/10 bg-[#fbfbf8] px-4 py-3 text-sm text-black/50 outline-none transition focus:border-[#128570]/40 focus:ring-2 focus:ring-[#128570]/10">
                <option value="">Sélectionnez une formule</option>
                <option value="starter">Starter</option>
                <option value="pro">Pro</option>
                <option value="entreprise">Entreprise</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#111816]">
                Message (optionnel)
              </label>
              <textarea
                rows={4}
                placeholder="Décrivez brièvement votre besoin en communication SMS..."
                className="mt-1.5 w-full resize-none rounded-xl border border-black/10 bg-[#fbfbf8] px-4 py-3 text-sm outline-none transition focus:border-[#128570]/40 focus:ring-2 focus:ring-[#128570]/10"
              />
            </div>

            <button
              type="submit"
              className="btn-3d w-full rounded-xl bg-[#1e2d4d] py-3.5 text-sm font-medium text-white transition"
            >
              Envoyer ma demande
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
