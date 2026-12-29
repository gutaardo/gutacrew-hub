'use client';

import Image from 'next/image';
import { ExternalLink, Radio } from 'lucide-react';
import { useTwitchStatus } from './TwitchStatusProvider';

export function Navbar() {
  const { status } = useTwitchStatus();

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[#07090d]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="group flex items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-[#e11d48]/50 bg-black shadow-[0_0_20px_-6px_rgba(225,29,72,0.7)] transition group-hover:border-[#e11d48]">
            <Image
              src="/brand/avatar-profile.jpg"
              alt="Foto de perfil @gutaardo16_"
              fill
              sizes="40px"
              className="object-cover object-top"
              priority
            />
            <span className="absolute right-0.5 bottom-0.5 h-2 w-2 rounded-full bg-[#10b981] ring-2 ring-[#07090d]" />
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-wide text-white">
              GUTACREW
              <span className="ml-1.5 font-mono text-[11px] font-medium text-[#e11d48]">
                HUB
              </span>
            </span>
            <span className="block font-mono text-[11px] text-slate-400">
              @gutaardo16_
            </span>
          </div>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex"
        >
          <a href="#proyectos" className="transition hover:text-white">
            Proyectos
          </a>
          <a href="/recap" className="transition hover:text-white">
            Valorant Recap
          </a>
          <a href="#comunidad" className="transition hover:text-white">
            Comunidad
          </a>
          <a href="#stack" className="transition hover:text-white">
            Stack &amp; IA
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={status.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-xs font-medium transition ${
              status.isLive
                ? 'border-[#e11d48]/50 bg-[#e11d48]/15 text-rose-200 hover:bg-[#e11d48]/25'
                : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white'
            }`}
          >
            <span className="relative flex h-2 w-2">
              {status.isLive ? (
                <>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e11d48] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e11d48]" />
                </>
              ) : (
                <span className="relative inline-flex h-2 w-2 rounded-full bg-slate-500" />
              )}
            </span>
            <span>
              {status.isLive
                ? `EN DIRECTO${status.viewerCount !== null ? ` · ${status.viewerCount}` : ''}`
                : 'TWITCH OFFLINE'}
            </span>
            <Radio className="h-3.5 w-3.5 opacity-80" />
          </a>

          <a
            href="https://github.com/gutaardo"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-[#f59e0b]/40 hover:text-white sm:inline-flex"
          >
            <span>GitHub</span>
            <ExternalLink className="h-3 w-3 text-[#f59e0b]" />
          </a>
        </div>
      </div>
    </header>
  );
}
