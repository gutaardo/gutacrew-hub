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
        {/* Fondo semitransparente con logo Ghostface GutaCrew */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
        >
          <div className="relative h-[85vh] w-[85vh] max-h-[820px] max-w-[820px]">
            <Image
              src="/brand/ghostface-bg.jpg"
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 90vw, 820px"
              className="object-contain opacity-[0.14] mix-blend-screen"
            />
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,#07090d_88%)]" />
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
