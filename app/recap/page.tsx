import type { Metadata } from 'next';
import { ValorantRecapClient } from '@/components/ValorantRecapClient';

export const metadata: Metadata = {
  title: 'Valorant Daily Recap — GutaCrew (@gutaardo16_)',
  description:
    'Rendimiento de partidas competitivas de Valorant por rango de fechas con paginación y exportación en PNG HD.',
};

export default function RecapPage() {
  return <ValorantRecapClient />;
}
