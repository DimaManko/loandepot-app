import { HeroSection } from '../components/home/heroSection/HeroSection';
import { DifferenceSection } from '../components/home/TheDifferenceSection/DifferenceSection';
import AppShell from '../components/layout/AppShell';

export function HomePage() {
  return (
    <AppShell variant="fixed">
      <HeroSection />
      <DifferenceSection />
    </AppShell>
  );
}
