import React from 'react'

const stats = [
  { n: '98%', t: "taux d'ouverture des SMS" },
  { n: '< 3 min', t: 'délai de lecture moyen' },
  { n: '80%+', t: 'de Malgaches ont un téléphone' },
]

export default function Stats() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-14 lg:px-10">
      <div className="stat-3d rounded-[2rem] border border-[#128570]/10 bg-gradient-to-r from-[#f0faf7] via-white to-[#f0faf7] p-8 backdrop-blur-sm">
        <div className="grid gap-10 md:grid-cols-3">
          {stats.map((s) => (
            <div key={s.t} className="text-center md:text-left">
              <p className="text-emboss bg-gradient-to-br from-[#111816] to-[#128570] bg-clip-text font-serif text-4xl tracking-[-.05em] text-transparent lg:text-5xl">
                {s.n}
              </p>
              <p className="mt-3 text-sm text-black/50">{s.t}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
