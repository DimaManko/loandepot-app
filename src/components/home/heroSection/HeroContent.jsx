export function HeroContent({ subtitle, ctaText, onOpenVideoModal }) {
  return (
    <div className="flex flex-col lg:flex-1 lg:flex-row lg:items-stretch">
      {/* Левая часть: Текст */}
      <div className="flex flex-col justify-start px-4 pt-6 lg:shrink-0 lg:px-10 lg:pt-[35px] lg:pr-0 lg:pl-[62px]">
        <h1
          id="hero-heading"
          className="font-mark text-[28px] leading-none font-black tracking-[-0.02em] text-black md:text-[48px] lg:text-[58px] lg:leading-[74px] lg:whitespace-nowrap"
        >
          Show Up: <span className="font-black text-brand-purple">Evolve</span>
        </h1>
        <p className="mt-3 max-w-sm font-roboto text-sm leading-[133%] font-black tracking-[-0.02em] text-black opacity-60 lg:mt-[13px] lg:max-w-none lg:text-[15px]">
          {subtitle}
        </p>
        <div>
          <button
            type="button"
            className="mt-6 h-12 w-fit cursor-pointer rounded-[4px] bg-brand-purple px-8 font-mark text-[13px] font-black text-white hover:bg-brand-purple-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple-dark lg:mt-[31px] lg:h-[56px] lg:w-[194px] lg:px-0"
          >
            {ctaText}
          </button>
        </div>
      </div>

      {/* Правая часть: Видео */}
      <div className="relative mt-6 w-full px-4 lg:mt-[11px] lg:ml-[90px] lg:min-h-0 lg:w-auto lg:min-w-0 lg:flex-1 lg:px-0 lg:self-stretch">
        <div className="relative overflow-hidden lg:h-full lg:min-h-0">
          <img
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=80"
            alt="Loan officers working together"
            className="absolute inset-0 hidden size-full object-cover object-left lg:block"
          />
          <div className="flex items-center justify-start gap-4 lg:absolute lg:inset-0 lg:justify-center">
            {/* mb-[307px] — смещаем кнопку вверх на высоту слайдера (HeroSlider),
                чтобы она центрировалась между шапкой и секцией со слайдером.
                Картинка и оверлей при этом не изменяются. */}
            <div className="flex items-center gap-4 lg:mb-[307px]">
              <button
                onClick={onOpenVideoModal}
                type="button"
                aria-label="Смотреть видео"
                className="flex size-14 cursor-pointer items-center justify-center rounded-[34px] bg-brand-purple shadow-2xl motion-safe:transition-transform motion-safe:hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple lg:size-[68px] lg:border-0 lg:bg-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="ml-1 size-7 text-white lg:text-brand-purple"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
              <span className="font-roboto text-[14px] font-bold tracking-[0.19em] text-black uppercase lg:text-[16px] lg:text-white">
                WHY
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
