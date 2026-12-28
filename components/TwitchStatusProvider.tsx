'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { TwitchStatus } from '@/lib/twitch';

interface TwitchStatusContextValue {
  status: TwitchStatus;
  isRefreshing: boolean;
  refresh: () => Promise<void>;
}

const TwitchStatusContext = createContext<TwitchStatusContextValue | null>(null);

export function TwitchStatusProvider({
  initialStatus,
  children,
}: {
  initialStatus: TwitchStatus;
  children: ReactNode;
}) {
  const [status, setStatus] = useState<TwitchStatus>(initialStatus);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch('/api/twitch-status', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as TwitchStatus;
        setStatus(data);
      }
    } catch {
      // Keep last known status silently
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      void refresh();
    }, 60_000);

    return () => window.clearInterval(interval);
  }, [refresh]);

  return (
    <TwitchStatusContext.Provider value={{ status, isRefreshing, refresh }}>
      {children}
    </TwitchStatusContext.Provider>
  );
}

export function useTwitchStatus(): TwitchStatusContextValue {
  const ctx = useContext(TwitchStatusContext);
  if (!ctx) {
    throw new Error('useTwitchStatus must be used inside TwitchStatusProvider');
  }
  return ctx;
}
