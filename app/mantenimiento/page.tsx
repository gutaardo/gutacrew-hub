import type { Metadata } from 'next';
import { Wrench, ExternalLink, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'En mantenimiento — GutaCrew',
  description: 'gutacrew.com está temporalmente en mantenimiento. Volvemos muy pronto.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function MaintenancePage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#07090d] px-4 py-12 text-slate-100">
      {/* Subtle GutaCrew watermark & ambient glow */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/ghostface-bg.jpg"
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-contain opacity-[0.07]"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 15%, rgba(255,46,76,0.16), transparent 45%), radial-gradient(circle at 82% 85%, rgba(168,85,247,0.12), transparent 48%)',
        }}
      />

      <section className="relative z-10 flex w-full max-w-lg flex-col items-center rounded-3xl border border-white/10 bg-[#101219]/90 p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:p-10">
        {/* Avatar / Brand Emblem */}
        <div className="relative mb-5 h-20 w-20 overflow-hidden rounded-2xl border-2 border-[#ff2e4c]/60 bg-black shadow-[0_0_32px_rgba(255,46,76,0.35)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/avatar-profile.jpg"
            alt="GutaCrew"
            className="h-full w-full object-cover object-[center_22%]"
          />
        </div>

        {/* Status Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#ff2e4c]/45 bg-[#ff2e4c]/15 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-rose-200">
          <Wrench className="h-3.5 w-3.5 text-[#ff2e4c]" />
          En mantenimiento
        </div>

        <h1 className="mt-4 font-display text-3xl font-black uppercase tracking-wide text-white sm:text-4xl">
          GUTACREW<span className="text-[#ff2e4c]">.COM</span>
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Estamos terminando de preparar la nueva web. De momento permanece cerrada al público y
          volverá a estar disponible muy pronto.
        </p>

        {/* Active Links */}
        <div className="mt-7 flex w-full flex-col gap-2.5 sm:flex-row sm:justify-center">
          <a
            href="https://cards.gutacrew.com"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#ff2e4c] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_24px_-6px_rgba(255,46,76,0.85)] transition hover:brightness-110"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Cartas Valorant
          </a>
          <a
            href="https://twitch.tv/gutaardo16_"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-slate-200 transition hover:border-purple-400/60 hover:bg-purple-500/15 hover:text-white"
          >
            Twitch
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href="https://linktr.ee/gutaardo16_"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-slate-200 transition hover:border-white/30 hover:text-white"
          >
            Redes
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <p className="mt-7 font-mono text-[11px] text-slate-500">
          @gutaardo16_ · GutaCrew Community
        </p>
      </section>
    </main>
  );
}
