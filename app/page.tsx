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
        {/* Rejilla táctica sutil de fondo con desvanecimiento */}
        <div
          aria-hidden="true"
          className="tactical-grid pointer-events-none fixed inset-0 opacity-75 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_85%)]"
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
