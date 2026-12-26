import { Link } from 'react-router-dom';

export function ExploreAllControl() {
  return (
    <div className="flex h-14 w-full shrink-0 flex-row items-center justify-center gap-3 bg-white px-4 lg:h-[307px] lg:w-[86px] lg:flex-col lg:justify-start lg:gap-0 lg:px-0 lg:pt-[32px]">
      <Link
        to="/modules/1"
        aria-label="Explore all modules"
        className="inline-flex cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-purple"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            opacity="0.2"
            d="M14 28C21.732 28 28 21.732 28 14C28 6.26801 21.732 0 14 0C6.26801 0 0 6.26801 0 14C0 21.732 6.26801 28 14 28Z"
            className="fill-brand-green-alt"
          />
          <path
            d="M14 24C19.5228 24 24 19.5228 24 14C24 8.47715 19.5228 4 14 4C8.47715 4 4 8.47715 4 14C4 19.5228 8.47715 24 14 24Z"
            className="fill-brand-green"
          />
          <path
            d="M13.167 8.99935C13.167 8.53911 13.5401 8.16602 14.0003 8.16602C14.4606 8.16602 14.8337 8.53911 14.8337 8.99935V18.9993C14.8337 19.4596 14.4606 19.8327 14.0003 19.8327C13.5401 19.8327 13.167 19.4596 13.167 18.9993V8.99935Z"
            fill="white"
          />
          <path
            d="M9.00033 14.8327C8.54009 14.8327 8.16699 14.4596 8.16699 13.9993C8.16699 13.5391 8.54009 13.166 9.00033 13.166H19.0003C19.4606 13.166 19.8337 13.5391 19.8337 13.9993C19.8337 14.4596 19.4606 14.8327 19.0003 14.8327H9.00033Z"
            fill="white"
          />
        </svg>
      </Link>
      <div className="flex items-center justify-center lg:flex-1">
        <span className="inline-block rotate-0 font-roboto text-[13px] font-bold tracking-[0.15em] whitespace-nowrap text-black uppercase lg:-rotate-90">
          Explore all modules
        </span>
      </div>
    </div>
  );
}
