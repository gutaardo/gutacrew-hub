export interface TwitchStatus {
  channel: string;
  channelUrl: string;
  isLive: boolean;
  title: string | null;
  gameName: string | null;
  viewerCount: number | null;
  startedAt: string | null;
  thumbnailUrl: string | null;
  source: 'helix' | 'public-fallback' | 'offline-fallback';
  checkedAt: string;
}

const DEFAULT_CHANNEL = 'gutaardo16_';

interface CachedToken {
  accessToken: string;
  expiresAt: number;
}

let cachedHelixToken: CachedToken | null = null;

export function getTwitchChannel(): string {
  return (process.env.NEXT_PUBLIC_TWITCH_CHANNEL || DEFAULT_CHANNEL).trim();
}

async function getHelixAppToken(
  clientId: string,
  clientSecret: string,
): Promise<string | null> {
  const now = Date.now();
  if (cachedHelixToken && cachedHelixToken.expiresAt > now + 60_000) {
    return cachedHelixToken.accessToken;
  }

  const params = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: 'client_credentials',
  });

  const res = await fetch(`https://id.twitch.tv/oauth2/token?${params.toString()}`, {
    method: 'POST',
    signal: AbortSignal.timeout(4500),
    cache: 'no-store',
  });

  if (!res.ok) {
    return null;
  }

  const data = (await res.json()) as {
    access_token?: string;
    expires_in?: number;
  };

  if (!data.access_token) {
    return null;
  }

  cachedHelixToken = {
    accessToken: data.access_token,
    expiresAt: now + (data.expires_in ?? 3600) * 1000,
  };

  return cachedHelixToken.accessToken;
}

async function fetchFromHelix(
  channel: string,
  clientId: string,
  clientSecret: string,
): Promise<TwitchStatus | null> {
  const token = await getHelixAppToken(clientId, clientSecret);
  if (!token) return null;

  const res = await fetch(
    `https://api.twitch.tv/helix/streams?user_login=${encodeURIComponent(channel)}`,
    {
      headers: {
        'Client-ID': clientId,
        Authorization: `Bearer ${token}`,
      },
      signal: AbortSignal.timeout(4500),
      next: { revalidate: 45 },
    },
  );

  if (!res.ok) return null;

  const payload = (await res.json()) as {
    data?: Array<{
      title?: string;
      game_name?: string;
      viewer_count?: number;
      started_at?: string;
      thumbnail_url?: string;
    }>;
  };

  const stream = payload.data?.[0];
  const checkedAt = new Date().toISOString();

  if (!stream) {
    return {
      channel,
      channelUrl: `https://www.twitch.tv/${channel}`,
      isLive: false,
      title: null,
      gameName: null,
      viewerCount: null,
      startedAt: null,
      thumbnailUrl: null,
      source: 'helix',
      checkedAt,
    };
  }

  const thumbnailUrl = stream.thumbnail_url
    ? stream.thumbnail_url.replace('{width}', '640').replace('{height}', '360')
    : null;

  return {
    channel,
    channelUrl: `https://www.twitch.tv/${channel}`,
    isLive: true,
    title: stream.title ?? null,
    gameName: stream.game_name ?? null,
    viewerCount: typeof stream.viewer_count === 'number' ? stream.viewer_count : null,
    startedAt: stream.started_at ?? null,
    thumbnailUrl,
    source: 'helix',
    checkedAt,
  };
}

async function fetchTextSafe(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(3500),
      next: { revalidate: 45 },
    });
    if (!res.ok) return null;
    return (await res.text()).trim();
  } catch {
    return null;
  }
}

async function fetchFromPublicFallback(channel: string): Promise<TwitchStatus> {
  const checkedAt = new Date().toISOString();
  const channelUrl = `https://www.twitch.tv/${channel}`;

  const uptime = await fetchTextSafe(
    `https://decapi.me/twitch/uptime/${encodeURIComponent(channel)}`,
  );

  const isOfflineResponse =
    !uptime ||
    uptime.toLowerCase().includes('offline') ||
    uptime.toLowerCase().includes('not found') ||
    uptime.toLowerCase().includes('error');

  if (isOfflineResponse) {
    return {
      channel,
      channelUrl,
      isLive: false,
      title: null,
      gameName: null,
      viewerCount: null,
      startedAt: null,
      thumbnailUrl: null,
      source: uptime ? 'public-fallback' : 'offline-fallback',
      checkedAt,
    };
  }

  const [title, gameName, viewerRaw] = await Promise.all([
    fetchTextSafe(`https://decapi.me/twitch/title/${encodeURIComponent(channel)}`),
    fetchTextSafe(`https://decapi.me/twitch/game/${encodeURIComponent(channel)}`),
    fetchTextSafe(`https://decapi.me/twitch/viewercount/${encodeURIComponent(channel)}`),
  ]);

  const parsedViewers = viewerRaw ? Number.parseInt(viewerRaw.replace(/[^\d]/g, ''), 10) : NaN;

  return {
    channel,
    channelUrl,
    isLive: true,
    title: title && !title.toLowerCase().includes('error') ? title : 'Directo activo en GutaCrew',
    gameName: gameName && !gameName.toLowerCase().includes('error') ? gameName : 'Valorant',
    viewerCount: Number.isFinite(parsedViewers) ? parsedViewers : null,
    startedAt: null,
    thumbnailUrl: null,
    source: 'public-fallback',
    checkedAt,
  };
}

export async function getTwitchStatus(): Promise<TwitchStatus> {
  const channel = getTwitchChannel();
  const clientId = process.env.TWITCH_CLIENT_ID?.trim();
  const clientSecret = process.env.TWITCH_CLIENT_SECRET?.trim();

  if (clientId && clientSecret) {
    try {
      const helixResult = await fetchFromHelix(channel, clientId, clientSecret);
      if (helixResult) return helixResult;
    } catch {
      // Fallback gracefully below
    }
  }

  return fetchFromPublicFallback(channel);
}
