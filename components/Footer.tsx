import Image from 'next/image';
import { Lock, ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#05070a]/90 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg border border-[#e11d48]/45 bg-black">
                <Image
                  src="/brand/avatar-profile.jpg"
                  alt="Foto de perfil @gutaardo16_"
                  fill
                  sizes="36px"
                  className="object-cover object-top"
                />
              </span>
              <span className="font-display text-base font-bold tracking-wide text-white">
                GutaCrew Hub
              </span>
              <span className="font-mono text-xs text-slate-500">
                @gutaardo16_
              </span>
            </div>
            <p className="mt-2.5 max-w-md text-xs leading-relaxed text-slate-400">
              Comunidad gaming y portafolio técnico de proyectos construidos con
              IA. Diseñado y preparado para despliegue instantáneo en Vercel.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-slate-300">
            <a
              href="https://www.twitch.tv/gutaardo16_"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-[#e11d48]"
            >
              <span>Twitch</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://github.com/gutaardo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-[#10b981]"
            >
              <span>GitHub @gutaardo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://github.com/gutaardo/obs-valorant-twitch-alerts"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-[#f59e0b]"
            >
              <span>obs-valorant-twitch-alerts</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-white/8 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} GutaCrew (@gutaardo16_ / gutaardo). Todos
            los derechos reservados.
          </p>
          <p className="inline-flex items-center gap-1.5 rounded-md border border-white/8 bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-slate-300">
            <Lock className="h-3 w-3 text-[#f59e0b]" />
            <span>Licencia: View-Only — All Rights Reserved</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
