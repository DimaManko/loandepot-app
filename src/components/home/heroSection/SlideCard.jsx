import { Link } from 'react-router-dom';

const SlideCard = ({ module, index, isActive }) => {
  const { heroMediaUrl, title, description, index: indexModule } = module;
  return (
    <article className="relative h-[200px] w-[307px] shrink-0 snap-start overflow-hidden rounded-lg shadow-xl lg:h-[227px] lg:snap-align-none">
      <Link
        to={`/modules/${indexModule}`}
        className="block h-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
      >
        <img src={heroMediaUrl} alt={title} className="absolute inset-0 size-full object-cover" />

        <div className="absolute inset-0 bg-brand-overlay/50" />
        <div className="relative z-10 flex h-full flex-col px-5 pt-5 text-white lg:px-[32px] lg:pt-[32px]">
          <div className="relative flex items-start justify-between">
            <span
              className={`font-roboto text-[13px] leading-none font-black tracking-[0.11em] text-white uppercase opacity-50 ${
                isActive ? '' : 'lg:hidden'
              }`}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <svg
              width="24"
              height="20"
              viewBox="0 0 24 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className={`absolute top-0 right-0 ${isActive ? '' : 'lg:hidden'}`}
            >
              <path
                opacity="0.5"
                d="M12.9143 0.0347271C12.7329 0.106991 12.6145 0.27562 12.6145 0.462748L12.6145 5.53875H0.485189C0.217373 5.53875 0 5.74629 0 6.00199L0 13.4136C0 13.6693 0.217373 13.8768 0.485189 13.8768H12.6145V18.9723C12.6145 19.1594 12.7329 19.3281 12.9134 19.4003C13.0949 19.4717 13.3035 19.4328 13.4423 19.3003L23.1535 10.0589C23.2447 9.97186 23.2962 9.85417 23.2962 9.73097C23.2962 9.60777 23.2447 9.49008 23.1545 9.40301L13.4432 0.134783C13.3044 0.002285 13.0958 -0.0375366 12.9134 0.0347271Z"
                fill="white"
              />
            </svg>
          </div>
          <h3
            className={`mt-[12px] font-mark text-[20px] leading-tight font-black tracking-[-0.02em] text-white lg:text-[24px] ${
              isActive ? '' : 'lg:hidden'
            }`}
          >
            {title}
          </h3>
          <p
            className={`mt-3 text-left font-roboto text-[13px] leading-[143%] font-black tracking-[-0.02em] text-white opacity-50 lg:mt-[16px] lg:text-[14px] ${
              isActive ? '' : 'lg:hidden'
            }`}
          >
            {description}
          </p>
          {!isActive ? (
            <div className="mt-auto hidden flex-col pb-6 lg:flex lg:pb-[39px]">
              <span className="font-roboto text-[13px] leading-none font-black tracking-[0.11em] text-white uppercase opacity-50">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-[12px] font-mark text-[20px] leading-tight font-black tracking-[-0.02em] text-white opacity-40 lg:text-[24px]">
                {title}
              </h3>
            </div>
          ) : null}
        </div>
      </Link>
    </article>
  );
};

export default SlideCard;
