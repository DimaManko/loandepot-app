import { HeroSection } from '@/components/home/heroSection/HeroSection';
import { DifferenceSection } from '@/components/home/TheDifferenceSection/DifferenceSection';
import AppShell from '@/components/layout/AppShell';
import { useGetDataHeroSectionQuery } from '@/store/services/api';
import { useRef } from 'react';
import { useSectionScroll } from '@/hooks/useSectionScroll';

export function HomePage() {
  const containerRef = useRef(null);
  const { activeIndex, goTo } = useSectionScroll(containerRef, 2);
  const { data: { content, video, nav } = {}, isLoading, isError } = useGetDataHeroSectionQuery();

  return (
    <AppShell variant="fixed" sidebar={nav}>
      <div ref={containerRef} className="relative lg:h-full lg:overflow-hidden">
        <div data-scroll-section className="lg:absolute lg:inset-0">
          <HeroSection content={content} video={video} isLoading={isLoading} isError={isError} />
        </div>
        <div data-scroll-section className="lg:absolute lg:inset-0">
          <DifferenceSection />
        </div>
      </div>
    </AppShell>
  );
}
