import { DifferenceHeading } from '@/components/home/TheDifferenceSection/DifferenceHeading';
import { DifferenceColumnHeader } from '@/components/home/TheDifferenceSection/DifferenceColumnHeader';
import { DifferenceStepCard } from '@/components/home/TheDifferenceSection/DifferenceStepCard';
import { DifferenceClickToShow } from '@/components/home/TheDifferenceSection/DifferenceClickToShow';

export function DifferenceContent() {
  return (
    <div className="absolute inset-y-0 left-0 z-10 flex w-[55%] flex-col justify-center bg-brand-purple px-[5%] py-12 gap-8">
      <DifferenceHeading />

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-3">
          <DifferenceColumnHeader prefix="worked" highlightedWord="10 years ago" />
          <DifferenceStepCard
            number="01"
            title="First step with some text"
            description="and explanation"
          />
          <DifferenceStepCard
            number="02"
            title="Second step with some text"
            description="and explanation"
          />
          <DifferenceStepCard
            number="03"
            title="Third step with some text"
            description="and explanation"
          />
        </div>

        <div className="flex flex-col gap-3">
          <DifferenceColumnHeader prefix="works" highlightedWord="today" />
          <DifferenceClickToShow />
        </div>
      </div>
    </div>
  );
}
