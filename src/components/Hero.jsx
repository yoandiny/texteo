import React from 'react'
import { ArrowRight, MessageSquareText, Wifi, Battery, Signal, ChevronLeft, Phone as PhoneIcon, Video } from 'lucide-react'

function SmsBubble({ text, time, sender = false }) {
  return (
    <div className={`flex ${sender ? 'justify-end' : 'justify-start'}`}>
      <div className={`relative max-w-[80%] ${sender ? 'order-1' : ''}`}>
        <div
          className={`rounded-2xl px-4 py-2.5 text-[13px] leading-[1.35] ${
            sender
              ? 'rounded-br-md bg-[#128570] text-white'
              : 'rounded-bl-md bg-[#e9e9eb] text-[#111816]'
          }`}
        >
          {text}
        </div>
        <p className={`mt-1 text-[10px] text-black/30 ${sender ? 'text-right' : 'text-left'}`}>
          {time}
        </p>
      </div>
    </div>
  )
}

function Metric({ n, t }) {
  return (
    <div className="text-center">
      <p className="font-serif text-lg font-semibold text-[#128570]">{n}</p>
      <p className="text-[10px] text-black/40">{t}</p>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative pt-28">
      {/* Futuristic background grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,133,112,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(18,133,112,.04)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-[#128570]/10 blur-[120px]" />
        <div className="absolute -left-20 top-60 h-[400px] w-[400px] rounded-full bg-[#128570]/5 blur-[100px]" />
        <div className="animate-pulse-slow absolute right-1/4 top-1/3 h-2 w-2 rounded-full bg-[#128570]/40" />
        <div className="animate-pulse-slow absolute left-1/3 top-1/4 h-1.5 w-1.5 rounded-full bg-[#128570]/30 [animation-delay:1s]" />
        <div className="animate-pulse-slow absolute left-2/3 top-2/3 h-1 w-1 rounded-full bg-[#128570]/50 [animation-delay:2s]" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-14 px-6 pb-24 pt-14 lg:grid-cols-[1.05fr_.95fr] lg:px-10 lg:pb-32 lg:pt-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#128570]/20 bg-white/60 px-5 py-2 text-xs font-semibold uppercase tracking-[.28em] text-[#128570] shadow-sm backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#128570] opacity-60"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#128570]"></span>
            </span>
            Plateforme SMS professionnelle · Madagascar
          </span>

          <h1 className="text-3d-hero mt-8 max-w-3xl font-serif text-4xl leading-[.94] tracking-[-.04em] sm:text-5xl md:text-6xl">
            Le bon message,
            <br />
            à la bonne personne,
            <br />
            <em className="bg-gradient-to-r from-[#128570] to-[#0fa88e] bg-clip-text text-transparent">
              au bon moment.
            </em>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-black/60 sm:text-lg sm:leading-8">
            Text'eo permet aux entreprises et institutions malgaches d'envoyer
            des SMS personnalisés, automatisés et mesurables — sans que vos
            clients aient besoin d'internet.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              className="btn-3d group relative overflow-hidden rounded-2xl bg-[#111816] px-7 py-3.5 text-center text-sm text-white transition"
              href="#contact"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#128570] to-[#0fa88e] opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="relative">Demander l'activation</span>
            </a>
            <a
              className="btn-3d-outline group rounded-2xl border border-black/10 bg-white/70 px-7 py-3.5 text-center text-sm text-black/70 backdrop-blur-sm transition hover:border-[#128570]/40"
              href="#services"
            >
              Découvrir la plateforme{' '}
              <ArrowRight className="ml-2 inline size-4 transition group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Phone mockup with SMS conversation */}
        <div className="relative hidden min-h-[560px] lg:block">
          <div className="absolute right-0 top-0 h-72 w-72 animate-pulse rounded-full bg-[#128570]/15 blur-3xl [animation-duration:4s]" />

          {/* Phone frame */}
          <div className="card-3d-float relative ml-auto w-[300px] animate-float">
            {/* Phone outer shell */}
            <div className="overflow-hidden rounded-[2.5rem] border-[3px] border-[#1a1a1a] bg-[#111816] shadow-[0_8px_40px_rgba(0,0,0,.25),0_2px_8px_rgba(0,0,0,.15),inset_0_1px_0_rgba(255,255,255,.05)]">
              {/* Notch */}
              <div className="relative flex items-center justify-center bg-[#111816] px-6 pb-1 pt-2">
                <div className="absolute left-1/2 top-0 h-[22px] w-[100px] -translate-x-1/2 rounded-b-2xl bg-[#111816]">
                  <div className="absolute left-1/2 top-[7px] h-[8px] w-[8px] -translate-x-1/2 rounded-full bg-[#1e2420] ring-1 ring-[#2a2a2a]" />
                </div>
              </div>

              {/* Status bar */}
              <div className="flex items-center justify-between bg-[#f2f2f7] px-5 pb-1 pt-3">
                <span className="text-[11px] font-semibold text-[#111816]">09:41</span>
                <div className="flex items-center gap-1">
                  <Signal className="h-3 w-3 text-[#111816]" />
                  <Wifi className="h-3 w-3 text-[#111816]" />
                  <Battery className="h-3 w-3 text-[#111816]" />
                </div>
              </div>

              {/* SMS header */}
              <div className="flex items-center gap-3 border-b border-black/5 bg-[#f2f2f7] px-4 pb-3 pt-1">
                <ChevronLeft className="h-5 w-5 text-[#128570]" />
                <div className="flex-1 text-center">
                  <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#128570] to-[#0fa88e]">
                    <span className="text-[11px] font-bold text-white">T</span>
                  </div>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#111816]">Text'eo</p>
                </div>
                <div className="flex items-center gap-2">
                  <Video className="h-4 w-4 text-[#128570]" />
                  <PhoneIcon className="h-4 w-4 text-[#128570]" />
                </div>
              </div>

              {/* SMS conversation */}
              <div className="flex flex-col gap-3 bg-white px-3.5 py-4" style={{ minHeight: '320px' }}>
                {/* Date separator */}
                <p className="text-center text-[10px] text-black/30">Aujourd'hui</p>

                <SmsBubble
                  text="Bonjour Miora ! 👋 Votre commande n°4821 est prête. Présentez ce SMS en boutique avant 17h."
                  time="09:41"
                />

                <SmsBubble
                  text="📍 Boutique Analakely — Ouvert jusqu'à 18h"
                  time="09:41"
                />

                <SmsBubble
                  text="Merci ! J'arrive dans 30 minutes 🙂"
                  time="09:43"
                  sender
                />

                <SmsBubble
                  text="Parfait ! Votre colis vous attend au comptoir. Bonne journée ! ☀️"
                  time="09:43"
                />

                {/* Typing indicator */}
                <div className="flex justify-start">
                  <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-[#e9e9eb] px-4 py-3">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-black/30 [animation-delay:0ms]"></span>
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-black/30 [animation-delay:150ms]"></span>
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-black/30 [animation-delay:300ms]"></span>
                  </div>
                </div>
              </div>

              {/* Input bar */}
              <div className="flex items-center gap-2 border-t border-black/5 bg-[#f2f2f7] px-3 py-2.5">
                <div className="flex h-[34px] flex-1 items-center rounded-full border border-black/10 bg-white px-3.5">
                  <span className="text-[13px] text-black/30">iMessage</span>
                </div>
                <div className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#128570]">
                  <ArrowRight className="h-3.5 w-3.5 -rotate-90 text-white" />
                </div>
              </div>

              {/* Home indicator */}
              <div className="flex justify-center bg-[#f2f2f7] pb-2 pt-1">
                <div className="h-[4px] w-[100px] rounded-full bg-black/15" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
