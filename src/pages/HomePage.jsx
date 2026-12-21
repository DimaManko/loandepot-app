import { HeroSection } from '@/components/home/heroSection/HeroSection';
import { DifferenceSection } from '@/components/home/TheDifferenceSection/DifferenceSection';
import AppShell from '@/components/layout/AppShell';
import { useGetHomePageQuery } from '@/store/services/api';
import { useRef } from 'react';
import { useSectionScroll } from '@/hooks/useSectionScroll';

export function HomePage() {
  const containerRef = useRef(null);
  const { activeIndex, goTo } = useSectionScroll(containerRef);
  const { data, isLoading, isError } = useGetHomePageQuery();
  const sectionNavs = [data?.heroSection?.nav, data?.differenceSection?.nav];

  return (
    <AppShell
      variant="fixed"
      sidebar={sectionNavs[activeIndex]}
      activeIndex={activeIndex}
      onNextClick={() => goTo(activeIndex + 1)}
      onLogoClick={() => goTo(0)}
    >
      <div ref={containerRef} className="relative lg:h-full lg:overflow-hidden">
        <div data-scroll-section className="lg:absolute lg:inset-0">
          <HeroSection
            content={data?.heroSection?.content}
            video={data?.heroSection?.video}
            isLoading={isLoading}
            isError={isError}
          />
        </div>
        <div data-scroll-section className="lg:absolute lg:inset-0">
          <DifferenceSection />
        </div>
      </div>
    </AppShell>
  );
}
