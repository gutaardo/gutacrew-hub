'use client';

import * as React from 'react';
import Script from 'next/script';
import Link from 'next/link';
import {
  ArrowLeft,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Download,
  RefreshCw,
} from 'lucide-react';
import type { RecapApiResponse } from '@/app/api/valorant-recap/route';

type RatioKey = '4-5' | '1-1' | '9-16' | '16-9' | '3col';

const RATIO_META: Record<RatioKey, { label: string; w: number; h: number }> = {
  '4-5': { label: '4:5 · Post IG', w: 560, h: 700 },
  '1-1': { label: '1:1 · Cuadrado', w: 620, h: 620 },
  '9-16': { label: '9:16 · Stories / TikTok', w: 460, h: 818 },
  '16-9': { label: '16:9 · X / YouTube', w: 920, h: 518 },
  '3col': { label: '3 Columnas · Póster (32+)', w: 1260, h: 840 },
};

function todayMadridIso(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function shiftDaysIso(daysBack: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysBack);
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d);
}

function fmtDateShort(iso: string): string {
  if (!iso || iso.length < 10) return '';
  const [y, m, d] = iso.slice(0, 10).split('-');
  return `${d}/${m}/${y}`;
}

export function ValorantRecapClient() {
  const [fromDate, setFromDate] = React.useState('2026-12-13');
  const [toDate, setToDate] = React.useState(() => todayMadridIso());
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(6);
  const [ratio, setRatio] = React.useState<RatioKey>('4-5');
  const [title, setTitle] = React.useState('SESIÓN COMPETITIVA');
  const [kpiScope, setKpiScope] = React.useState<'range' | 'page'>('range');

  const [data, setData] = React.useState<RecapApiResponse | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [exporting, setExporting] = React.useState(false);
  const [previewScale, setPreviewScale] = React.useState(1);

  const cardRef = React.useRef<HTMLDivElement | null>(null);
  const stageRef = React.useRef<HTMLElement | null>(null);

  // Auto-scale preview so wide cards (16:9, 3col) NEVER clip horizontally on any screen
  React.useEffect(() => {
    function updateScale() {
      const stage = stageRef.current;
      if (!stage) return;
      const availW = Math.max(300, stage.clientWidth - 40);
      const targetW = RATIO_META[ratio].w;
      setPreviewScale(Math.min(1, availW / targetW));
    }
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [ratio]);

  const fetchRecap = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams({
        page: String(page),
        pageSize: String(pageSize),
      });
      if (fromDate) qs.set('from', fromDate);
      if (toDate) qs.set('to', toDate);

      const res = await fetch(`/api/valorant-recap?${qs.toString()}`, { cache: 'no-store' });
      const json = (await res.json()) as RecapApiResponse;
      if (!res.ok || !json.ok) {
        setError(json.error || `Error HTTP ${res.status}`);
        setData(null);
      } else {
        setData(json);
      }
    } catch {
      setError('No se pudo conectar con /api/valorant-recap.');
    } finally {
      setLoading(false);
    }
  }, [fromDate, toDate, page, pageSize]);

  React.useEffect(() => {
    void fetchRecap();
  }, [fetchRecap]);

  function applyPreset(from: string, to: string, nextTitle: string) {
    setFromDate(from);
    setToDate(to);
    setTitle(nextTitle);
    setPage(1);
  }

  async function handleDownloadPng() {
    const el = cardRef.current;
    const h2c = (window as unknown as { html2canvas?: (node: HTMLElement, opts?: Record<string, unknown>) => Promise<HTMLCanvasElement> }).html2canvas;
    if (!el || !h2c) return;
    setExporting(true);
    try {
      const canvas = await h2c(el, {
        scale: 2,
        backgroundColor: '#0B0B0E',
        useCORS: true,
        logging: false,
        onclone: (clonedDoc: Document) => {
          const scaler = clonedDoc.getElementById('recapPreviewScaler');
          if (scaler) {
            scaler.style.transform = 'none';
            scaler.style.width = 'auto';
            scaler.style.height = 'auto';
          }
        },
      });
      await new Promise<void>((resolve, reject) => {
        canvas.toBlob((blob) => {
          if (!blob) {
            reject(new Error('No se pudo generar el PNG'));
            return;
          }
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.download = `gutacrew-valorant-${ratio}-p${data?.page ?? 1}.png`;
          link.href = url;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setTimeout(() => URL.revokeObjectURL(url), 3000);
          resolve();
        }, 'image/png');
      });
    } finally {
      setExporting(false);
    }
  }

  const pageMatches = data?.matches ?? [];
  const displayStats = React.useMemo(() => {
    if (kpiScope === 'range' && data?.summary) {
      return {
        ...data.summary,
        count: data.totalMatches,
      };
    }
    const wins = pageMatches.filter((m) => m.result === 'W').length;
    const losses = pageMatches.filter((m) => m.result === 'L').length;
    const draws = pageMatches.filter((m) => m.result === 'D').length;
    const decided = wins + losses;
    const tk = pageMatches.reduce((a, m) => a + m.kills, 0);
    const td = pageMatches.reduce((a, m) => a + m.deaths, 0);
    const ta = pageMatches.reduce((a, m) => a + m.assists, 0);
    return {
      netRr: pageMatches.reduce((a, m) => a + m.rrChange, 0),
      wins,
      losses,
      draws,
      winrate: decided > 0 ? Math.round((wins / decided) * 100) : 0,
      kd: Number((tk / Math.max(1, td)).toFixed(2)),
      totalKills: tk,
      totalDeaths: td,
      totalAssists: ta,
      avgAcs: pageMatches.length
        ? Math.round(pageMatches.reduce((a, m) => a + m.acs, 0) / pageMatches.length)
        : 0,
      avgHs: pageMatches.length
        ? Math.round(pageMatches.reduce((a, m) => a + m.hsPercent, 0) / pageMatches.length)
        : 0,
      count: pageMatches.length,
    };
  }, [kpiScope, data, pageMatches]);

  const dateSubtitle = React.useMemo(() => {
    if (fromDate && toDate && fromDate !== toDate) {
      return `${fmtDateShort(fromDate)} – ${fmtDateShort(toDate)}`;
    }
    if (fromDate) return fmtDateShort(fromDate);
    return 'Últimas partidas competitivas';
  }, [fromDate, toDate]);

  const dims = RATIO_META[ratio];
  const isThreeCol = ratio === '3col';
  const isFullList = pageSize > 10 || pageMatches.length > 10 || isThreeCol;
  const isTwoCol = !isThreeCol && ratio === '16-9' && pageMatches.length > 3;
  const isDense = isThreeCol || (!isTwoCol && pageMatches.length > 6) || isFullList;

  return (
    <div className="min-h-screen bg-[#07090d] text-slate-100">
      <Script
        src="https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js"
        strategy="afterInteractive"
      />

      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/8 bg-[#07090d]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-xs text-slate-300 transition hover:border-white/20 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              gutacrew.com
            </Link>
            <span className="font-display text-sm font-bold tracking-wide text-white">
              VALORANT <span className="text-[#ff2e4c]">DAILY RECAP</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void fetchRecap()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-white/20"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Actualizar
            </button>
            <button
              type="button"
              onClick={() => void handleDownloadPng()}
              disabled={exporting || !data}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#ff2e4c] px-3.5 py-1.5 font-mono text-xs font-bold text-white shadow-[0_0_20px_-6px_rgba(255,46,76,0.8)] transition hover:brightness-110 disabled:opacity-50"
            >
              <Download className="h-3.5 w-3.5" />
              {exporting ? 'Exportando...' : 'Descargar PNG (HD)'}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 p-4 sm:p-6 lg:grid-cols-[380px_1fr]">
        {/* Left Controls */}
        <aside className="flex flex-col gap-4">
          <div className="rounded-2xl border border-white/8 bg-[#121217] p-4">
            <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-slate-400">
              <Calendar className="h-3.5 w-3.5 text-[#ff2e4c]" />
              Rango de fechas
            </div>

            <div className="mb-3 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  const t = todayMadridIso();
                  applyPreset(t, t, 'RANKED DE HOY');
                }}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-200 hover:border-[#ff2e4c]/50"
              >
                Hoy
              </button>
              <button
                type="button"
                onClick={() => applyPreset(shiftDaysIso(2), todayMadridIso(), 'ÚLTIMOS 3 DÍAS')}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-200 hover:border-[#ff2e4c]/50"
              >
                3 días
              </button>
              <button
                type="button"
                onClick={() => applyPreset(shiftDaysIso(6), todayMadridIso(), 'SEMANA COMPETITIVA')}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-200 hover:border-[#ff2e4c]/50"
              >
                7 días
              </button>
              <button
                type="button"
                onClick={() => applyPreset('2026-12-13', todayMadridIso(), 'ROAD TO ASCENDANT')}
                className="rounded-md border border-[#ff2e4c]/40 bg-[#ff2e4c]/15 px-2.5 py-1 font-mono text-[11px] font-bold text-rose-200 hover:bg-[#ff2e4c]/25"
              >
                Desde 13/12
              </button>
              <button
                type="button"
                onClick={() => applyPreset('', '', 'HISTORIAL COMPETITIVO')}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-200 hover:border-[#ff2e4c]/50"
              >
                Todas (50)
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase text-slate-400">
                  Desde
                </label>
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => {
                    setFromDate(e.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0e] px-2.5 py-1.5 font-mono text-xs text-white outline-none focus:border-[#ff2e4c]"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase text-slate-400">
                  Hasta
                </label>
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => {
                    setToDate(e.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0e] px-2.5 py-1.5 font-mono text-xs text-white outline-none focus:border-[#ff2e4c]"
                />
              </div>
            </div>
          </div>

          {/* Pagination & Format */}
          <div className="rounded-2xl border border-white/8 bg-[#121217] p-4 space-y-3">
            <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-slate-400">
              Paginación (Carrusel)
            </div>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={!data || data.page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#0b0b0e] px-3 py-1.5 font-mono text-xs text-white disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
                Ant.
              </button>
              <span className="font-mono text-xs text-slate-300">
                Pág. <strong className="text-white">{data?.page ?? 1}</strong> /{' '}
                {data?.totalPages ?? 1} ({data?.totalMatches ?? 0} partidas)
              </span>
              <button
                type="button"
                disabled={!data || data.page >= data.totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#0b0b0e] px-3 py-1.5 font-mono text-xs text-white disabled:opacity-35"
              >
                Sig.
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase text-slate-400">
                  Partidas / página
                </label>
                <select
                  value={pageSize}
                  onChange={(e) => {
                    const nextSize = Number(e.target.value);
                    setPageSize(nextSize);
                    if (nextSize > 10) setRatio('3col');
                    setPage(1);
                  }}
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0e] px-2.5 py-1.5 font-mono text-xs text-white"
                >
                  <option value={5}>5 partidas</option>
                  <option value={6}>6 partidas</option>
                  <option value={8}>8 partidas</option>
                  <option value={10}>10 partidas</option>
                  <option value={50}>Todas (lista completa)</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase text-slate-400">
                  KPIs mostrados
                </label>
                <select
                  value={kpiScope}
                  onChange={(e) => setKpiScope(e.target.value as 'range' | 'page')}
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0e] px-2.5 py-1.5 font-mono text-xs text-white"
                >
                  <option value="range">Total del rango</option>
                  <option value="page">Solo esta página</option>
                </select>
              </div>
            </div>
          </div>

          {/* Card Customization */}
          <div className="rounded-2xl border border-white/8 bg-[#121217] p-4 space-y-3">
            <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-slate-400">
              Formato y Título
            </div>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(RATIO_META) as RatioKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setRatio(key)}
                  className={`rounded-lg border px-2.5 py-2 font-mono text-[11px] font-semibold transition ${
                    key === '3col' ? 'col-span-2' : ''
                  } ${
                    ratio === key
                      ? 'border-[#ff2e4c]/70 bg-[#ff2e4c]/15 text-white'
                      : 'border-white/10 bg-[#0b0b0e] text-slate-300 hover:border-white/25'
                  }`}
                >
                  {RATIO_META[key].label}
                </button>
              ))}
            </div>
            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase text-slate-400">
                Título de la tarjeta
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#0b0b0e] px-3 py-1.5 font-sans text-xs text-white outline-none focus:border-[#ff2e4c]"
              />
            </div>
          </div>
        </aside>

        {/* Right Preview Stage */}
        <section
          ref={stageRef}
          className="flex flex-col items-start justify-start overflow-x-auto rounded-2xl border border-white/8 bg-[#050609] p-5"
        >
          {error ? (
            <div className="my-16 mx-auto max-w-md rounded-xl border border-[#ff2e4c]/40 bg-[#ff2e4c]/10 p-5 text-center font-mono text-xs text-rose-200">
              {error}
            </div>
          ) : (
            <div
              id="recapPreviewScaler"
              className="mx-auto origin-top-left"
              style={{
                width: dims.w * previewScale,
                transform: previewScale < 1 ? `scale(${previewScale})` : undefined,
                transformOrigin: 'top left',
              }}
            >
            <div
              ref={cardRef}
              style={{
                width: dims.w,
                height: isFullList ? 'auto' : dims.h,
                minHeight: dims.h,
              }}
              className="relative flex shrink-0 flex-col justify-between overflow-hidden rounded-[22px] border border-white/10 bg-[#0b0b0e] p-6 shadow-2xl"
            >
              {/* Background Main GT Logo */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/ghostface-bg.jpg"
                alt=""
                className="pointer-events-none absolute inset-0 h-full w-full object-contain opacity-15"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 88% 8%, rgba(255,46,76,0.18), transparent 45%), radial-gradient(circle at 12% 92%, rgba(16,185,129,0.12), transparent 48%), linear-gradient(180deg, rgba(11,11,14,0.72), rgba(11,11,14,0.92))',
                }}
              />

              {/* Header + KPIs */}
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#ff2e4c]/55 bg-black">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/brand/avatar-profile.jpg"
                        alt="gutaardo16_"
                        className="h-full w-full object-cover object-[center_22%]"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#ff2e4c]">
                        ● GUTACREW // VALORANT RANKED
                      </div>
                      <h1 className="truncate font-display text-xl font-black uppercase leading-tight text-white">
                        {title || 'SESIÓN COMPETITIVA'}
                      </h1>
                      <div className="font-mono text-[10.5px] text-slate-400">
                        {dateSubtitle}
                        {data && data.totalPages > 1 ? ` · Pág. ${data.page}/${data.totalPages}` : ''}
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5 rounded-xl border border-white/15 bg-[#121217]/90 px-3 py-1.5">
                    {data?.rankIcon ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={data.rankIcon}
                        alt="Rango"
                        crossOrigin="anonymous"
                        className="h-9 w-9 object-contain"
                      />
                    ) : null}
                    <div className="text-right">
                      <div className="font-mono text-[8.5px] font-bold uppercase tracking-widest text-slate-400">
                        Rango Actual
                      </div>
                      <div className="font-mono text-xs font-extrabold text-white">
                        {data?.rank ?? 'Cargando...'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4 KPIs */}
                <div className="mt-4 grid grid-cols-4 gap-2">
                  <div className="rounded-xl border border-white/8 bg-[#121217]/90 p-2.5">
                    <div className="font-mono text-[8.5px] font-bold uppercase tracking-wider text-slate-400">
                      Balance RR
                    </div>
                    <div
                      className={`mt-1 font-mono text-lg font-extrabold leading-none ${
                        displayStats.netRr > 0
                          ? 'text-[#10b981]'
                          : displayStats.netRr < 0
                            ? 'text-[#ff2e4c]'
                            : 'text-slate-200'
                      }`}
                    >
                      {displayStats.netRr > 0 ? '+' : ''}
                      {displayStats.netRr} RR
                    </div>
                    <div className="mt-1 font-mono text-[9.5px] text-slate-400">
                      {displayStats.count} partidas
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/8 bg-[#121217]/90 p-2.5">
                    <div className="font-mono text-[8.5px] font-bold uppercase tracking-wider text-slate-400">
                      Winrate
                    </div>
                    <div
                      className={`mt-1 font-mono text-lg font-extrabold leading-none ${
                        displayStats.winrate >= 50 ? 'text-[#10b981]' : 'text-[#ff2e4c]'
                      }`}
                    >
                      {displayStats.winrate}%
                    </div>
                    <div className="mt-1 font-mono text-[9.5px] text-slate-400">
                      {displayStats.wins}W · {displayStats.losses}L
                      {displayStats.draws > 0 ? ` · ${displayStats.draws}D` : ''}
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/8 bg-[#121217]/90 p-2.5">
                    <div className="font-mono text-[8.5px] font-bold uppercase tracking-wider text-slate-400">
                      K/D
                    </div>
                    <div
                      className={`mt-1 font-mono text-lg font-extrabold leading-none ${
                        displayStats.kd >= 1 ? 'text-[#10b981]' : 'text-[#ff2e4c]'
                      }`}
                    >
                      {displayStats.kd.toFixed(2)}
                    </div>
                    <div className="mt-1 font-mono text-[9.5px] text-slate-400">
                      {displayStats.totalKills}/{displayStats.totalDeaths}/{displayStats.totalAssists}
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/8 bg-[#121217]/90 p-2.5">
                    <div className="font-mono text-[8.5px] font-bold uppercase tracking-wider text-slate-400">
                      ACS · HS%
                    </div>
                    <div className="mt-1 font-mono text-lg font-extrabold leading-none text-amber-400">
                      {displayStats.avgAcs}
                    </div>
                    <div className="mt-1 font-mono text-[9.5px] text-slate-400">
                      HS {displayStats.avgHs}%
                    </div>
                  </div>
                </div>
              </div>

              {/* Match List (column-first vertical order in 2/3-col layouts: newest top-left -> oldest bottom-right) */}
              <div
                className={`relative z-10 my-3 flex-1 ${
                  isThreeCol
                    ? 'grid grid-cols-3 items-start gap-2.5'
                    : isTwoCol
                      ? 'grid grid-cols-2 items-start gap-2.5'
                      : `flex flex-col justify-center ${isDense ? 'gap-1.5' : 'gap-2'}`
                }`}
              >
                {loading && !data ? (
                  <div className="col-span-full text-center font-mono text-xs text-slate-400">
                    Cargando partidas competitivas...
                  </div>
                ) : pageMatches.length === 0 ? (
                  <div className="col-span-full text-center font-mono text-xs text-slate-400">
                    No hay partidas competitivas en este rango de fechas.
                  </div>
                ) : (() => {
                  const renderMatchCard = (m: (typeof pageMatches)[number]) => {
                    const borderCls =
                      m.result === 'W'
                        ? 'border-l-[#10b981] bg-gradient-to-r from-[#10b981]/10 to-[#121217]/90'
                        : m.result === 'L'
                          ? 'border-l-[#ff2e4c] bg-gradient-to-r from-[#ff2e4c]/10 to-[#121217]/90'
                          : 'border-l-[#facc15] bg-gradient-to-r from-[#facc15]/12 to-[#121217]/90';
                    const rrCls =
                      m.result === 'D'
                        ? 'text-[#facc15]'
                        : m.rrChange > 0
                          ? 'text-[#10b981]'
                          : m.rrChange < 0
                            ? 'text-[#ff2e4c]'
                            : 'text-slate-300';
                    return (
                      <div
                        key={m.matchId}
                        className={`grid items-center gap-1.5 rounded-xl border border-white/8 border-l-[3.5px] ${
                          isThreeCol
                            ? 'grid-cols-[30px_1fr_44px_92px_54px] px-2 py-1.5'
                            : isDense
                              ? 'grid-cols-[36px_1.15fr_54px_1.15fr_66px] px-2.5 py-1.5'
                              : 'grid-cols-[36px_1.15fr_54px_1.15fr_66px] px-3 py-2'
                        } ${borderCls}`}
                      >
                        <div
                          className={`overflow-hidden rounded-lg border bg-[#0b0b0e] ${
                            isDense ? 'h-7 w-7' : 'h-9 w-9'
                          } ${
                            m.result === 'W'
                              ? 'border-[#10b981]/55'
                              : m.result === 'L'
                                ? 'border-[#ff2e4c]/55'
                                : 'border-[#facc15]/60'
                          }`}
                        >
                          {m.agentIcon ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={m.agentIcon}
                              alt={m.agent}
                              crossOrigin="anonymous"
                              className="h-full w-full object-cover"
                            />
                          ) : null}
                        </div>

                        <div className="min-w-0">
                          <div className="truncate text-xs font-extrabold text-white">{m.map}</div>
                          <div className="font-mono text-[9.5px] text-slate-400">
                            {m.agent} · {m.dateLabel}
                          </div>
                        </div>

                        <div className="text-center font-mono text-xs font-extrabold text-slate-100">
                          {m.score}
                        </div>

                        <div className="text-center font-mono">
                          <div className="text-xs font-bold text-white">
                            {m.kills}/{m.deaths}/{m.assists}
                          </div>
                          <div className="text-[9px] text-slate-400">
                            ACS <span className="font-bold text-amber-400">{m.acs}</span> · HS{' '}
                            <span className="font-bold text-slate-200">{m.hsPercent}%</span>
                          </div>
                        </div>

                        <div className={`text-right font-mono text-xs font-extrabold ${rrCls}`}>
                          {m.rrChange > 0 ? '+' : ''}
                          {m.rrChange} RR
                        </div>
                      </div>
                    );
                  };

                  if (isThreeCol || isTwoCol) {
                    const colCount = isThreeCol ? 3 : 2;
                    const perCol = Math.ceil(pageMatches.length / colCount);
                    return Array.from({ length: colCount }, (_, colIdx) => {
                      const slice = pageMatches.slice(colIdx * perCol, (colIdx + 1) * perCol);
                      return (
                        <div key={colIdx} className="flex min-w-0 flex-col gap-2">
                          {slice.map(renderMatchCard)}
                        </div>
                      );
                    });
                  }

                  return pageMatches.map(renderMatchCard);
                })()}
              </div>

              {/* Footer */}
              <div className="relative z-10 flex items-center justify-between border-t border-white/8 pt-2.5 font-mono text-[10.5px]">
                <span className="inline-flex items-center gap-1.5 font-bold text-white">
                  <svg
                    className="h-3.5 w-3.5 text-[#a970ff]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z" />
                  </svg>
                  twitch.tv/gutaardo16_
                </span>
                <span className="font-bold text-slate-300">linktr.ee/gutaardo16_</span>
                <span className="font-bold text-[#ff2e4c]">gutacrew.com</span>
              </div>
            </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
