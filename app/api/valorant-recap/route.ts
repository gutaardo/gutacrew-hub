import { NextRequest, NextResponse } from 'next/server';

const HENRIK_BASE = 'https://api.henrikdev.xyz';
const TIER_UUID = '03621f52-342b-cf4e-4f86-9350a49c6d04';

export interface RecapMatchDto {
  matchId: string;
  map: string;
  agent: string;
  agentIcon: string;
  kills: number;
  deaths: number;
  assists: number;
  acs: number;
  hsPercent: number;
  score: string;
  result: 'W' | 'L' | 'D';
  rrChange: number;
  dateIso: string;
  dayKey: string;
  dateLabel: string;
  rankAfter: string;
}

export interface RecapApiResponse {
  ok: boolean;
  error?: string;
  account: string;
  rank: string;
  rankIcon: string;
  page: number;
  pageSize: number;
  totalMatches: number;
  totalPages: number;
  availableMinDate: string | null;
  availableMaxDate: string | null;
  summary: {
    netRr: number;
    wins: number;
    losses: number;
    draws: number;
    winrate: number;
    kd: number;
    totalKills: number;
    totalDeaths: number;
    totalAssists: number;
    avgAcs: number;
    avgHs: number;
  };
  matches: RecapMatchDto[];
}

function toMadridDayKey(iso: string): { dayKey: string; dateLabel: string } {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return { dayKey: '', dateLabel: '' };
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const yyyy = get('year');
  const mm = get('month');
  const dd = get('day');
  const hh = get('hour');
  const min = get('minute');
  return {
    dayKey: `${yyyy}-${mm}-${dd}`,
    dateLabel: `${dd}/${mm} ${hh}:${min}`,
  };
}

export async function GET(req: NextRequest) {
  const apiKey = (process.env.HENRIK_API_KEY || '').trim();
  const region = (process.env.VALORANT_REGION || 'eu').trim().toLowerCase();
  const platform = (process.env.VALORANT_PLATFORM || 'pc').trim().toLowerCase();
  const riotName = (process.env.VALORANT_RIOT_NAME || 'ゴーストフェイス').trim();
  const riotTag = (process.env.VALORANT_RIOT_TAG || 'RAWR').trim().replace(/^#/, '');

  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'Falta configurar HENRIK_API_KEY en las variables de entorno de Vercel para cargar las rankeds reales.',
      },
      { status: 503 },
    );
  }

  const { searchParams } = new URL(req.url);
  const fromDate = (searchParams.get('from') || '').trim();
  const toDate = (searchParams.get('to') || '').trim();
  const page = Math.max(1, Number.parseInt(searchParams.get('page') || '1', 10) || 1);
  const pageSize = Math.max(
    1,
    Math.min(12, Number.parseInt(searchParams.get('pageSize') || '6', 10) || 6),
  );

  const encName = encodeURIComponent(riotName);
  const encTag = encodeURIComponent(riotTag);
  const headers = {
    Authorization: apiKey,
    Accept: 'application/json',
    'User-Agent': 'gutacrew-hub-recap/1.0',
  };

  try {
    const [matchesRes, mmrRes] = await Promise.all([
      fetch(
        `${HENRIK_BASE}/valorant/v1/stored-matches/${region}/${encName}/${encTag}?mode=competitive&size=50&page=1`,
        { headers, next: { revalidate: 120 } },
      ),
      fetch(
        `${HENRIK_BASE}/valorant/v2/stored-mmr-history/${region}/${platform}/${encName}/${encTag}?size=50&page=1`,
        { headers, next: { revalidate: 120 } },
      ),
    ]);

    if (!matchesRes.ok) {
      return NextResponse.json(
        { ok: false, error: `HenrikDev matches devolvió HTTP ${matchesRes.status}` },
        { status: 502 },
      );
    }

    const matchesJson = (await matchesRes.json()) as { data?: Array<Record<string, unknown>> };
    const mmrJson = mmrRes.ok
      ? ((await mmrRes.json()) as { data?: Array<Record<string, unknown>> })
      : { data: [] };

    const rawMatches = Array.isArray(matchesJson.data) ? matchesJson.data : [];
    const rawMmr = Array.isArray(mmrJson.data) ? mmrJson.data : [];

    const mmrById = new Map<string, Record<string, unknown>>();
    for (const entry of rawMmr) {
      const mid = typeof entry?.match_id === 'string' ? entry.match_id : '';
      if (mid) mmrById.set(mid, entry);
    }

    let rank = 'Competitivo';
    let rankIcon = '';
    if (rawMmr.length > 0) {
      const latest = rawMmr[0] as {
        tier?: { id?: number; name?: string };
        rr?: number;
      };
      const tierName = latest.tier?.name || 'Competitivo';
      const tierId = latest.tier?.id || 0;
      rank = latest.rr != null ? `${tierName} · ${latest.rr} RR` : tierName;
      if (tierId > 0) {
        rankIcon = `https://media.valorant-api.com/competitivetiers/${TIER_UUID}/${tierId}/largeicon.png`;
      }
    }

    const allParsed: RecapMatchDto[] = [];
    for (const m of rawMatches) {
      const meta = (m.meta as Record<string, unknown>) || {};
      const st = (m.stats as Record<string, unknown>) || {};
      const teams = (m.teams as Record<string, number>) || {};

      const matchId = String(meta.id || '');
      const startedAt = String(meta.started_at || '');
      const { dayKey, dateLabel } = toMadridDayKey(startedAt);
      const teamKey = String(st.team || '').toLowerCase();
      const oppKey = teamKey === 'red' ? 'blue' : 'red';
      const myRounds = Number(teams[teamKey] || 0);
      const oppRounds = Number(teams[oppKey] || 0);
      const totalRounds = Math.max(1, myRounds + oppRounds);
      const result: 'W' | 'L' | 'D' =
        myRounds > oppRounds ? 'W' : myRounds < oppRounds ? 'L' : 'D';

      const kills = Number(st.kills || 0);
      const deaths = Number(st.deaths || 0);
      const assists = Number(st.assists || 0);
      const acs = Math.round(Number(st.score || 0) / totalRounds);

      const shots = (st.shots as Record<string, number>) || {};
      const hs = Number(shots.head || 0);
      const bs = Number(shots.body || 0);
      const ls = Number(shots.leg || 0);
      const totalShots = hs + bs + ls;
      const hsPercent = totalShots > 0 ? Math.round((hs / totalShots) * 100) : 0;

      const charObj = (st.character as Record<string, string>) || {};
      const agent = charObj.name || 'Agente';
      const agentId = charObj.id || '';
      const agentIcon = agentId
        ? `https://media.valorant-api.com/agents/${agentId}/displayicon.png`
        : '';

      const mapObj = (meta.map as Record<string, string>) || {};
      const map = mapObj.name || 'Valorant';

      const mmrEntry = mmrById.get(matchId) as
        | { last_change?: number; tier?: { name?: string }; rr?: number }
        | undefined;
      const rrChange = Number(mmrEntry?.last_change ?? 0);
      const rankAfter = mmrEntry?.tier?.name
        ? `${mmrEntry.tier.name} (${mmrEntry.rr ?? 0} RR)`
        : '';

      allParsed.push({
        matchId,
        map,
        agent,
        agentIcon,
        kills,
        deaths,
        assists,
        acs,
        hsPercent,
        score: `${myRounds}-${oppRounds}`,
        result,
        rrChange,
        dateIso: startedAt,
        dayKey,
        dateLabel,
        rankAfter,
      });
    }

    const availableMaxDate = allParsed[0]?.dayKey || null;
    const availableMinDate = allParsed[allParsed.length - 1]?.dayKey || null;

    const filtered = allParsed.filter((m) => {
      if (fromDate && m.dayKey && m.dayKey < fromDate) return false;
      if (toDate && m.dayKey && m.dayKey > toDate) return false;
      return true;
    });

    const totalMatches = filtered.length;
    const totalPages = Math.max(1, Math.ceil(totalMatches / pageSize));
    const safePage = Math.min(page, totalPages);
    const startIdx = (safePage - 1) * pageSize;
    const pageMatches = filtered.slice(startIdx, startIdx + pageSize);

    const wins = filtered.filter((m) => m.result === 'W').length;
    const losses = filtered.filter((m) => m.result === 'L').length;
    const draws = filtered.filter((m) => m.result === 'D').length;
    const decided = wins + losses;
    const totalKills = filtered.reduce((a, m) => a + m.kills, 0);
    const totalDeaths = filtered.reduce((a, m) => a + m.deaths, 0);
    const totalAssists = filtered.reduce((a, m) => a + m.assists, 0);

    const payload: RecapApiResponse = {
      ok: true,
      account: `${riotName}#${riotTag}`,
      rank,
      rankIcon,
      page: safePage,
      pageSize,
      totalMatches,
      totalPages,
      availableMinDate,
      availableMaxDate,
      summary: {
        netRr: filtered.reduce((a, m) => a + m.rrChange, 0),
        wins,
        losses,
        draws,
        winrate: decided > 0 ? Math.round((wins / decided) * 100) : 0,
        kd: Number((totalKills / Math.max(1, totalDeaths)).toFixed(2)),
        totalKills,
        totalDeaths,
        totalAssists,
        avgAcs:
          totalMatches > 0
            ? Math.round(filtered.reduce((a, m) => a + m.acs, 0) / totalMatches)
            : 0,
        avgHs:
          totalMatches > 0
            ? Math.round(filtered.reduce((a, m) => a + m.hsPercent, 0) / totalMatches)
            : 0,
      },
      matches: pageMatches,
    };

    return NextResponse.json(payload, {
      headers: { 'Cache-Control': 'public, s-maxage=120, stale-while-revalidate=60' },
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Error consultando HenrikDev' },
      { status: 500 },
    );
  }
}
