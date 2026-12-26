import { HeroSection } from '@/components/home/heroSection/HeroSection';
import { DifferenceSection } from '@/components/home/TheDifferenceSection/DifferenceSection';
import { AppShell } from '@/components/layout/AppShell';
import { SideNav } from '@/components/layout/SideNav';
import { useGetHomePageQuery } from '@/store/services/api';
import { useRef } from 'react';
import { useSectionScroll } from '@/hooks/useSectionScroll';

export function HomePage() {
  const containerRef = useRef(null);
  const { activeIndex, goTo } = useSectionScroll(containerRef);
  const { data, isLoading, isError } = useGetHomePageQuery();
  const sectionNavs = [data?.heroSection?.nav, data?.differenceSection?.nav];
  const activeNav = sectionNavs[activeIndex];

  return (
    <AppShell
      variant="fixed"
      sidebar={
        <SideNav
          variant="fixed"
          label={activeNav?.label}
          number={activeNav?.number}
          onLogoClick={() => goTo(0)}
          onNextClick={() => goTo(activeIndex + 1)}
        />
      }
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
