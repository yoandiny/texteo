import React from 'react'

export default function SectionTitle({ eyebrow, title, children }) {
  return (
    <div className="mb-14">
      <p className="text-xs font-semibold uppercase tracking-[.42em] text-[#128570]">
        {eyebrow}
      </p>
      <h2 className="text-3d mt-5 max-w-3xl font-serif text-3xl leading-tight tracking-[-.04em] text-[#151a18] md:text-4xl">
        {title}
      </h2>
      {children && (
        <p className="mt-5 max-w-3xl text-base leading-7 text-black/60">
          {children}
        </p>
      )}
    </div>
  )
}
