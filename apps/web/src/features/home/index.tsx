import { HomeFooter } from "./components/HomeFooter";
import { HomeHeader } from "./components/HomeHeader";
import { HeroSection } from "./components/HeroSection";
import { WorkspaceSection } from "./components/WorkspaceSection";
import type { RukhHomeProps } from "./types/home.types";

export default function HomePage({ coworkerEnabled }: RukhHomeProps) {
  return (
    <div className="rukh-home h-dvh min-h-dvh [scrollbar-width:thin] [scrollbar-color:var(--rukh-border-strong)_transparent] overflow-x-hidden overflow-y-auto bg-background font-sans text-foreground selection:bg-primary-soft selection:text-foreground">
      <HomeHeader />
      <main className="rukh-home-main mx-auto w-[min(100%,1440px)] px-[clamp(20px,4.5vw,68px)] pt-[clamp(36px,5vw,68px)] pb-7 max-[620px]:px-4 max-[620px]:pt-[34px] max-[620px]:pb-5">
        <HeroSection />
        <WorkspaceSection coworkerEnabled={coworkerEnabled} />
        <HomeFooter />
      </main>
    </div>
  );
}

export type { RukhHomeProps };
