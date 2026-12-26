import logo from '@/assets/logo/logo.svg';

export function HeroHeader() {
  return (
    <header className="flex h-[93px] shrink-0 items-center justify-between px-4 lg:px-10">
      <img
        src={logo}
        alt="showup:evolve"
        width={35}
        height={25}
        className="h-[calc(2.5rem/1.5)] w-auto shrink-0 lg:hidden"
      />
      <div className="hidden shrink-0 text-xl font-bold tracking-tight lg:block">
        showup:<span className="text-brand-purple">evolve</span>
      </div>
      <div className="flex shrink-0 items-center gap-2 lg:gap-8">
        <button
          type="button"
          id="schedule-text"
          className="cursor-pointer text-[11px] font-bold tracking-[0.15em] whitespace-nowrap text-black uppercase hover:text-brand-purple focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple"
        >
          Schedule an appointment
        </button>
        <button
          type="button"
          aria-label="Schedule an appointment"
          className="grid cursor-pointer grid-cols-3 gap-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple"
        >
          {[...Array(9)].map((_, i) => (
            <span key={i} className="size-1 rounded-full bg-brand-purple" aria-hidden="true" />
          ))}
        </button>
      </div>
    </header>
  );
}
