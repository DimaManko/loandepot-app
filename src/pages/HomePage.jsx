import { HeroSection } from '@/components/home/heroSection/HeroSection';
import { DifferenceSection } from '@/components/home/TheDifferenceSection/DifferenceSection';
import AppShell from '@/components/layout/AppShell';
import { useGetDataHeroSectionQuery } from '@/store/services/api';

export function HomePage() {
  const { data: { content, video, nav } = {}, isLoading, isError } = useGetDataHeroSectionQuery();

  return (
    <AppShell variant="fixed" sidebar={nav}>
      <HeroSection content={content} video={video} isLoading={isLoading} isError={isError} />
      <DifferenceSection />
    </AppShell>
  );
}
