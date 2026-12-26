import { ExploreAllControl } from '@/components/home/heroSection/ExploreAllControl';
import { useState } from 'react';
import { useGetModulesQuery } from '@/store/services/api';

import SlideCard from '@/components/home/heroSection/SlideCard';
import Loader from '@/components/ui/Loader';
import ErrorMessage from '@/components/ui/ErrorMessage';

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const { data: modules = [], isLoading, isError, refetch } = useGetModulesQuery();

  const CARD_STEP = 307 + 24;

  function nextSlide() {
    setCurrentSlide((prev) => {
      if (prev >= modules.length - 1) {
        return 0;
      }
      return prev + 1;
    });
  }

  function prevSlide() {
    setCurrentSlide((prev) => {
      if (prev === 0) {
        return prev;
      }
      return prev - 1;
    });
  }

  function renderSliderArea() {
    if (isLoading) {
      return (
        <div className="flex h-[220px] w-full items-center justify-center shadow-2xl lg:h-[307px] lg:max-w-[1251px]">
          <Loader variant="dots" />
        </div>
      );
    }

    if (isError) {
      return (
        <div className="flex h-[220px] w-full items-center justify-center shadow-2xl lg:h-[307px] lg:max-w-[1251px]">
          <ErrorMessage onRetry={refetch} />
        </div>
      );
    }

    return (
      <div
        className="flex items-center gap-6 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out lg:[transform:translateX(var(--slide-offset))]"
        style={{ '--slide-offset': `-${currentSlide * CARD_STEP}px` }}
      >
        {modules.map((module, i) => {
          const isActive = i === currentSlide;
          return <SlideCard key={module.id} module={module} index={i} isActive={isActive} />;
        })}
      </div>
    );
  }
  const element = renderSliderArea();

  return (
    <div className="mt-8 w-full lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:pr-[104px]">
      {/* Задали фиксированную высоту h-[307px] вместо min-h */}
      <div className="flex h-auto w-full max-w-none flex-col overflow-visible bg-brand-purple shadow-2xl lg:h-[307px] lg:w-full lg:max-w-[1251px] lg:flex-row lg:overflow-hidden">
        {/* Текстовая навигация */}
        <div className="flex w-full shrink-0 flex-col justify-between px-4 pt-5 pb-4 lg:w-auto lg:justify-start lg:p-0 lg:pt-[50px] lg:pr-0 lg:pb-[47px] lg:pl-[62px]">
          <h2 className="max-w-full font-mark text-[18px] leading-[136%] font-black tracking-[-0.02em] text-white lg:max-w-[286px] lg:text-[28px]">
            Explore {modules.length} Educational Modules To Evolve Your Career
          </h2>
          <div className="mt-4 hidden gap-4 lg:mt-[52px] lg:flex lg:gap-[12px]">
            <button
              type="button"
              aria-label="Предыдущий слайд"
              className="group relative flex size-[43px] cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              onClick={prevSlide}
              disabled={isLoading || isError || modules.length === 0}
            >
              <svg
                width="43"
                height="43"
                viewBox="0 0 43 43"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  className="opacity-50 motion-safe:transition-opacity group-hover:opacity-100"
                  d="M21.5 0C33.3741 0 43 9.62588 43 21.5C43 33.3741 33.3741 43 21.5 43C9.62588 43 0 33.3741 0 21.5C0 9.62588 9.62588 0 21.5 0ZM21.5 3C11.2827 3 3 11.2827 3 21.5C3 31.7173 11.2827 40 21.5 40C31.7173 40 40 31.7173 40 21.5C40 11.2827 31.7173 3 21.5 3Z"
                  fill="white"
                />
              </svg>
              <svg
                width="9"
                height="11"
                viewBox="0 0 9 11"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="absolute -scale-x-100"
              >
                <path
                  className="opacity-50 motion-safe:transition-opacity group-hover:opacity-100"
                  d="M9 5.5L0 11V0L9 5.5Z"
                  fill="white"
                />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Следующий слайд"
              className="group relative flex size-[43px] cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              onClick={nextSlide}
              disabled={isLoading || isError || modules.length === 0}
            >
              <svg
                width="43"
                height="43"
                viewBox="0 0 43 43"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  className="opacity-50 motion-safe:transition-opacity group-hover:opacity-100"
                  d="M21.5 0C33.3741 0 43 9.62588 43 21.5C43 33.3741 33.3741 43 21.5 43C9.62588 43 0 33.3741 0 21.5C0 9.62588 9.62588 0 21.5 0ZM21.5 3C11.2827 3 3 11.2827 3 21.5C3 31.7173 11.2827 40 21.5 40C31.7173 40 40 31.7173 40 21.5C40 11.2827 31.7173 3 21.5 3Z"
                  fill="white"
                />
              </svg>
              <svg
                width="9"
                height="11"
                viewBox="0 0 9 11"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="absolute"
              >
                <path
                  className="opacity-50 motion-safe:transition-opacity group-hover:opacity-100"
                  d="M9 5.5L0 11V0L9 5.5Z"
                  fill="white"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Контейнер для карточек */}
        <div className="flex w-full scroll-px-4 items-center overflow-x-auto overflow-y-hidden px-4 pb-4 snap-x snap-mandatory lg:ml-[75px] lg:flex-1 lg:scroll-px-0 lg:overflow-hidden lg:px-0 lg:pr-6 lg:pb-0 lg:snap-none">
          {element}
        </div>

        {/* Боковая плашка */}
        <ExploreAllControl />
      </div>
    </div>
  );
}
