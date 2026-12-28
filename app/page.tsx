import Image from 'next/image';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { ProjectCatalog } from '@/components/ProjectCatalog';
import { CommunityAndStack } from '@/components/CommunityAndStack';
import { Footer } from '@/components/Footer';
import { TwitchStatusProvider } from '@/components/TwitchStatusProvider';
import { getTwitchStatus } from '@/lib/twitch';

export const revalidate = 45;

export default async function HomePage() {
  const initialTwitchStatus = await getTwitchStatus();

  return (
    <TwitchStatusProvider initialStatus={initialTwitchStatus}>
      <div className="relative min-h-screen bg-[#07090d]">
        {/* Fondo semitransparente con imagen secundaria GutaCrew */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <Image
            src="/brand/bg-secondary.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-top opacity-[0.16] mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#07090d]/70 via-[#07090d]/55 to-[#07090d]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_15%,#07090d_82%)]" />
        </div>

        {/* Rejilla táctica sutil de fondo con desvanecimiento */}
        <div
          aria-hidden="true"
          className="tactical-grid pointer-events-none fixed inset-0 z-[1] opacity-75 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_85%)]"
        />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <HeroSection />
            <ProjectCatalog />
            <CommunityAndStack />
          </main>
          <Footer />
        </div>
      </div>
    </TwitchStatusProvider>
  );
}
