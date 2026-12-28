import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://gutacrew.com'),
  title: 'GutaCrew Hub — Comunidad @gutaardo16_ & Portafolio Técnico IA',
  description:
    'Web principal híbrida de GutaCrew (@gutaardo16_): estado en vivo de Twitch, comunidad competitiva de Valorant y catálogo técnico de proyectos construidos con IA.',
  alternates: {
    canonical: '/',
  },
  keywords: [
    'GutaCrew',
    'gutaardo16_',
    'Valorant',
    'Twitch',
    'OBS',
    'Portafolio IA',
    'Next.js',
    'valorant-cards',
    'obs-valorant-twitch-alerts',
  ],
  authors: [{ name: 'GutaCrew (@gutaardo16_ / gutaardo)' }],
  openGraph: {
    url: 'https://gutacrew.com',
    siteName: 'GutaCrew Hub',
    title: 'GutaCrew Hub — @gutaardo16_ & Portafolio Técnico IA',
    description:
      'Comunidad GutaCrew en Twitch y laboratorio técnico de herramientas gaming, OBS y software construido con IA.',
    type: 'website',
    locale: 'es_ES',
    images: [
      {
        url: '/brand/avatar-profile.jpg',
        width: 1080,
        height: 1440,
        alt: 'Foto de perfil de GutaCrew (@gutaardo16_)',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'GutaCrew Hub — @gutaardo16_ & Portafolio Técnico IA',
    description:
      'Comunidad GutaCrew en Twitch y portafolio técnico de proyectos construidos con IA.',
    images: ['/brand/avatar-profile.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#07090d',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans antialiased bg-[#07090d] text-slate-100">
        {children}
      </body>
    </html>
  );
}
