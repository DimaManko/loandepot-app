import { HeroHeader } from '@/components/home/heroSection/HeroHeader';
import { DifferenceContent } from '@/components/home/TheDifferenceSection/DifferenceContent';
import { DifferenceMedia } from '@/components/home/TheDifferenceSection/DifferenceMedia';

export function DifferenceSection() {
  return (
    <section className="relative flex h-screen min-h-screen w-full shrink-0 overflow-hidden lg:snap-start">
      <div className="flex min-w-0 flex-1 flex-col">
        <HeroHeader />
        <DifferenceMedia />
      </div>
      <DifferenceContent />
    </section>
  );
}
