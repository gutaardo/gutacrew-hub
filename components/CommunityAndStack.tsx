import {
  ArrowUpRight,
  Bot,
  Cpu,
  Flame,
  Layers,
  ShieldCheck,
  Terminal,
  Tv,
  Users,
} from 'lucide-react';

const COMMUNITY_PILLARS = [
  {
    icon: Flame,
    accent: 'text-[#e11d48]',
    border: 'border-[#e11d48]/30 bg-[#e11d48]/10',
    title: 'Valorant Competitivo',
    description:
      'Directos centrados en gameplay táctico, lectura de rondas, partidas con la crew y momentos destacados con alertas personalizadas en tiempo real.',
  },
  {
    icon: Terminal,
    accent: 'text-[#10b981]',
    border: 'border-[#10b981]/30 bg-[#10b981]/10',
    title: 'Construyendo en Directo',
    description:
      'Del concepto al despliegue en Vercel: desarrollo transparente de herramientas para streamers, scripts OBS y aplicaciones web asistidas por IA.',
  },
  {
    icon: Users,
    accent: 'text-[#f59e0b]',
    border: 'border-[#f59e0b]/30 bg-[#f59e0b]/10',
    title: 'Comunidad GutaCrew',
    description:
      'Un punto de encuentro para jugadores y perfiles tech que disfrutan tanto de un clutch en Valorant como de automatizar su propio setup.',
  },
];

const STACK_GROUPS = [
  {
    label: 'Frontend & Despliegue',
    accent: 'text-[#e11d48]',
    items: ['Next.js App Router', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Vercel Edge'],
  },
  {
    label: 'Streaming & Automatización',
    accent: 'text-[#10b981]',
    items: ['OBS Studio', 'OBS WebSocket', 'Lua Scripting', 'Twitch Helix API', 'Custom Overlays'],
  },
  {
    label: 'Ingeniería Asistida por IA',
    accent: 'text-[#f59e0b]',
    items: ['Flujos Agénticos', 'Prototipado Rápido', 'Sistemas de Diseño', 'QA & Telemetría'],
  },
];

export function CommunityAndStack() {
  return (
    <>
      {/* Sección Comunidad GutaCrew */}
      <section
        id="comunidad"
        className="relative border-b border-white/8 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#10b981]">
                02 // COMUNIDAD GUTACREW
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Donde el gaming se cruza con el código
              </h2>
            </div>

            <a
              href="https://www.twitch.tv/gutaardo16_"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-lg border border-[#e11d48]/40 bg-[#e11d48]/12 px-4 py-2.5 font-mono text-xs font-semibold text-rose-200 transition hover:bg-[#e11d48]/22 md:self-auto"
            >
              <Tv className="h-4 w-4 text-[#e11d48]" />
              <span>twitch.tv/gutaardo16_</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {COMMUNITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="tactical-card rounded-2xl p-6 transition hover:-translate-y-0.5"
                >
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${pillar.border}`}
                  >
                    <Icon className={`h-5 w-5 ${pillar.accent}`} />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sección Stack & Laboratorio IA */}
      <section id="stack" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#f59e0b]">
                03 // LABORATORIO IA &amp; STACK
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ingeniería práctica acelerada con IA
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                Cada proyecto del ecosistema GutaCrew nace de una necesidad real en
                directo o en la comunidad: desde tarjetas competitivas hasta
                sistemas de alertas en OBS sin latencia.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-3.5">
                  <Bot className="h-5 w-5 shrink-0 text-[#f59e0b]" />
                  <p className="text-xs leading-relaxed text-slate-300">
                    Iteración rápida con agentes de IA manteniendo arquitectura
                    limpia, tipado estricto y rendimiento en producción.
                  </p>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-3.5">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-[#10b981]" />
                  <p className="text-xs leading-relaxed text-slate-300">
                    Código publicado bajo licencia{' '}
                    <span className="font-semibold text-white">
                      View-Only — All Rights Reserved
                    </span>{' '}
                    para inspección técnica y referencia.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
              {STACK_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="tactical-card rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-2 font-display text-base font-bold text-white">
                      {group.label.includes('Frontend') ? (
                        <Layers className={`h-4 w-4 ${group.accent}`} />
                      ) : group.label.includes('Streaming') ? (
                        <Cpu className={`h-4 w-4 ${group.accent}`} />
                      ) : (
                        <Bot className={`h-4 w-4 ${group.accent}`} />
                      )}
                      {group.label}
                    </h3>
                  </div>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-white/10 bg-[#07090d]/80 px-2.5 py-1 font-mono text-xs text-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
