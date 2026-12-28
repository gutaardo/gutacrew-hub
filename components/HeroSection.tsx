'use client';

import Image from 'next/image';
import {
  ArrowDownRight,
  Cpu,
  Eye,
  Gamepad2,
  Radio,
  RefreshCw,
  Sparkles,
  Tv,
} from 'lucide-react';
import { useTwitchStatus } from './TwitchStatusProvider';
import { PROJECTS } from '@/data/projects';

export function HeroSection() {
  const { status, isRefreshing, refresh } = useTwitchStatus();

  const activeCount = PROJECTS.filter(
    (p) => p.status === 'Activo' || p.status === 'En producción',
  ).length;

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-white/8 pt-14 pb-20 sm:pt-20 sm:pb-24"
    >
      {/* Halos tácticos sutiles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#e11d48]/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#10b981]/10 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Columna izquierda: Identidad híbrida */}
        <div className="lg:col-span-7">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <div className="relative h-14 w-14 overflow-hidden rounded-xl border border-[#e11d48]/50 bg-black shadow-[0_0_32px_-6px_rgba(225,29,72,0.75)]">
              <Image
                src="/brand/avatar-profile.jpg"
                alt="Foto de perfil @gutaardo16_"
                fill
                sizes="56px"
                className="object-cover object-top"
                priority
              />
            </div>

            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-slate-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
              <span>SISTEMA OPERATIVO</span>
              <span className="text-slate-600">{'//'}</span>
              <span className="text-[#f59e0b]">COMUNIDAD + IA LAB</span>
            </div>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            GutaCrew{' '}
            <span className="bg-gradient-to-r from-[#e11d48] via-rose-400 to-[#f59e0b] bg-clip-text text-transparent">
              @gutaardo16_
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Cuartel general híbrido de la comunidad{' '}
            <span className="font-medium text-white">GutaCrew</span> y portafolio
            técnico de herramientas, overlays de streaming y aplicaciones web{' '}
            <span className="font-medium text-[#10b981]">
              construidas con inteligencia artificial
            </span>
            .
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#proyectos"
              className="inline-flex items-center gap-2 rounded-lg bg-[#e11d48] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_28px_-6px_rgba(225,29,72,0.7)] transition hover:bg-rose-500"
            >
              <span>Explorar Proyectos</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={status.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-[#10b981]/50 hover:bg-[#10b981]/10"
            >
              <Tv className="h-4 w-4 text-[#10b981]" />
              <span>
                {status.isLive ? 'Ver Directo Ahora' : 'Canal de Twitch'}
              </span>
            </a>
          </div>

          {/* Telemetría rápida */}
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/8 pt-7">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Proyectos
              </dt>
              <dd className="mt-1 font-display text-2xl font-bold text-white">
                {PROJECTS.length}
                <span className="ml-1.5 font-mono text-xs font-normal text-[#10b981]">
                  ({activeCount} activos)
                </span>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Enfoque
              </dt>
              <dd className="mt-1 flex items-center gap-1.5 font-display text-lg font-semibold text-white sm:text-xl">
                <Sparkles className="h-4 w-4 text-[#f59e0b]" />
                <span>AI-Native</span>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Stack Core
              </dt>
              <dd className="mt-1 flex items-center gap-1.5 font-display text-lg font-semibold text-white sm:text-xl">
                <Cpu className="h-4 w-4 text-[#e11d48]" />
                <span>Next · OBS</span>
              </dd>
            </div>
          </dl>
        </div>

        {/* Columna derecha: Módulo táctico de estado en vivo de Twitch */}
        <div className="lg:col-span-5">
          <div className="tactical-card relative overflow-hidden rounded-2xl p-5 sm:p-6">
            {/* Esquinas tácticas */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-[#e11d48]/70"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-[#10b981]/70"
            />

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${
                    status.isLive
                      ? 'border-[#e11d48]/50 bg-[#e11d48]/15 text-rose-300'
                      : 'border-white/10 bg-white/[0.04] text-slate-400'
                  }`}
                >
                  <Radio
                    className={`h-3.5 w-3.5 ${
                      status.isLive ? 'animate-pulse text-[#e11d48]' : 'text-slate-500'
                    }`}
                  />
                  {status.isLive ? 'EN DIRECTO' : 'OFFLINE'}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  twitch.tv/{status.channel}
                </span>
              </div>

              <button
                type="button"
                onClick={() => void refresh()}
                disabled={isRefreshing}
                aria-label="Actualizar estado de Twitch"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition hover:border-white/20 hover:text-white disabled:opacity-50"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin text-[#10b981]' : ''}`}
                />
              </button>
            </div>

            {status.isLive ? (
              <div className="mt-5 space-y-4">
                {status.thumbnailUrl ? (
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black">
                    <Image
                      src={status.thumbnailUrl}
                      alt={`Directo en vivo de ${status.channel}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07090d]/85 via-transparent to-transparent" />
                    {status.viewerCount !== null && (
                      <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-md bg-[#07090d]/85 px-2.5 py-1 font-mono text-xs text-rose-200 backdrop-blur-sm">
                        <Eye className="h-3.5 w-3.5 text-[#e11d48]" />
                        {status.viewerCount.toLocaleString('es-ES')} espectadores
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="tactical-grid-fine flex items-center justify-between rounded-xl border border-[#e11d48]/30 bg-[#e11d48]/8 p-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e11d48]/20 text-[#e11d48]">
                        <Gamepad2 className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-rose-300">
                          Señal activa
                        </p>
                        <p className="font-display text-sm font-semibold text-white">
                          {status.gameName || 'Directo GutaCrew'}
                        </p>
                      </div>
                    </div>
                    {status.viewerCount !== null && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-rose-200">
                        <Eye className="h-3.5 w-3.5 text-[#e11d48]" />
                        {status.viewerCount.toLocaleString('es-ES')}
                      </span>
                    )}
                  </div>
                )}

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#f59e0b]">
                    {status.gameName || 'Streaming'}
                  </p>
                  <h2 className="mt-1 font-display text-lg font-semibold leading-snug text-white">
                    {status.title || 'Directo activo en la comunidad GutaCrew'}
                  </h2>
                </div>

                <a
                  href={status.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#e11d48] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-500"
                >
                  <span>Entrar al directo</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <div className="tactical-grid-fine rounded-xl border border-white/8 bg-[#07090d]/70 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#10b981]">
                        Standby · Canal Oficial
                      </p>
                      <h2 className="mt-1 font-display text-lg font-semibold text-white">
                        Próxima sesión en @gutaardo16_
                      </h2>
                    </div>
                    <span className="rounded-md border border-[#f59e0b]/30 bg-[#f59e0b]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[#f59e0b]">
                      VAL / DEV
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    Rankeds de Valorant, desarrollo en directo de overlays para OBS y
                    construcción de herramientas web con IA junto a la crew.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
                  <div className="rounded-lg border border-white/8 bg-white/[0.02] p-3">
                    <span className="block text-[10px] uppercase text-slate-500">
                      Main Game
                    </span>
                    <span className="mt-0.5 block font-semibold text-slate-200">
                      VALORANT
                    </span>
                  </div>
                  <div className="rounded-lg border border-white/8 bg-white/[0.02] p-3">
                    <span className="block text-[10px] uppercase text-slate-500">
                      Modo Lab
                    </span>
                    <span className="mt-0.5 block font-semibold text-[#10b981]">
                      OBS + IA + Web
                    </span>
                  </div>
                </div>

                <a
                  href={status.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white transition hover:border-[#e11d48]/50 hover:bg-[#e11d48]/15"
                >
                  <span>Seguir a @{status.channel} en Twitch</span>
                  <ArrowDownRight className="h-4 w-4 text-[#e11d48]" />
                </a>
              </div>
            )}

            <div className="mt-4 flex items-center justify-between border-t border-white/6 pt-3 font-mono text-[10px] text-slate-500">
              <span>TELEMETRY // TWITCH API</span>
              <span>AUTO-SYNC 60S</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
