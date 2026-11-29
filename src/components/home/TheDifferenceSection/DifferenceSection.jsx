import { HeroHeader } from '../heroSection/HeroHeader';
import { DifferenceContent } from './DifferenceContent';
import { DifferenceMedia } from './DifferenceMedia';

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
