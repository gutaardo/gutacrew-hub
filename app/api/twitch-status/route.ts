import { NextResponse } from 'next/server';
import { metric } from '@vercel/functions';
import { getTwitchStatus } from '@/lib/twitch';

export const revalidate = 45;

export async function GET() {
  const startedAt = performance.now();
  let outcome: 'success' | 'error' = 'success';
  let source = 'unknown';

  try {
    const status = await getTwitchStatus();
    source = status.source;

    metric('twitch.status.check', 1, {
      outcome: 'success',
      source: status.source,
      live: status.isLive ? 'true' : 'false',
    });

    return NextResponse.json(status, {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=45, stale-while-revalidate=30',
      },
    });
  } catch {
    outcome = 'error';
    metric('twitch.status.check', 1, {
      outcome: 'error',
      source: 'exception',
      live: 'false',
    });

    return NextResponse.json(
      {
        channel: process.env.NEXT_PUBLIC_TWITCH_CHANNEL || 'gutaardo16_',
        channelUrl: `https://www.twitch.tv/${process.env.NEXT_PUBLIC_TWITCH_CHANNEL || 'gutaardo16_'}`,
        isLive: false,
        title: null,
        gameName: null,
        viewerCount: null,
        startedAt: null,
        thumbnailUrl: null,
        source: 'offline-fallback',
        checkedAt: new Date().toISOString(),
      },
      { status: 200 },
    );
  } finally {
    metric('twitch.status.duration_ms', Math.round(performance.now() - startedAt), {
      outcome,
      source,
    });
  }
}
