/**
 * Переиспользуемый левый навигационный сайдбар (SideNav).
 *
 * Тупой UI-компонент: только разметка и пропсы, без роутинга и данных страниц.
 *
 * Пропсы:
 * - variant: "fixed" | "flex" — позиционирование:
 *     "fixed" — фиксированный сайдбар (скрыт на мобильных, контент с lg:pl-14);
 *     "flex" — сайдбар в потоке (flex-элемент рядом с контентом).
 * - label: вертикальный текст.
 * - number: номер текущей секции/модуля.
 * - onLogoClick: клик по логотипу.
 * - onNextClick: клик по стрелке.
 */

import { Link } from 'react-router-dom';
import logo from '@/assets/logo/logo.svg';

export function SideNav({ variant, label, number, onLogoClick, onNextClick }) {
  const isFlex = variant === 'flex';

  const asideClasses = isFlex
    ? 'z-20 flex w-14 shrink-0 flex-col items-center border-r border-brand-gray-light bg-white pt-6'
    : 'fixed top-0 left-0 z-50 hidden h-full w-14 flex-col items-center border-r border-brand-gray-light bg-white pt-6 lg:flex';

  return (
    <aside className={asideClasses}>
      {/* Логотип — клик ведёт на первую секцию */}
      <Link
        to="/"
        onClick={onLogoClick}
        className="flex size-8 items-center justify-center cursor-pointer"
        aria-label="На первую секцию"
      >
        <img src={logo} alt="" width={140} height={40} />
      </Link>

      {/* Индикатор текущей секции — вертикальный текст */}
      <div className="mt-auto flex flex-col items-center gap-[31px] pb-[33px]">
        <span className="[writing-mode:vertical-rl] rotate-180 font-['Roboto',sans-serif] text-[13px] font-black tracking-[-0.02em] whitespace-nowrap text-brand-purple">
          {label}
        </span>
        <span className="[writing-mode:vertical-rl] rotate-180 font-['Roboto',sans-serif] text-[13px] font-bold tracking-[-0.02em] whitespace-nowrap text-black opacity-40">
          {number}
        </span>
        <button
          type="button"
          onClick={onNextClick}
          aria-label="Следующая страница"
          className="flex cursor-pointer items-center justify-center p-0 leading-none text-brand-gray-light hover:text-brand-purple"
        >
          <svg
            width="20"
            height="24"
            viewBox="0 0 20 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="block"
          >
            <path
              d="M19.4008 12.9143C19.3286 12.7329 19.1599 12.6145 18.9728 12.6145H13.8968V0.485189C13.8968 0.217373 13.6893 0 13.4336 0H6.02194C5.76624 0 5.5587 0.217373 5.5587 0.485189V12.6145H0.463235C0.276107 12.6145 0.107479 12.7329 0.0352154 12.9134C-0.0361357 13.0949 0.00277519 13.3035 0.135272 13.4423L9.37661 23.1535C9.46369 23.2447 9.58137 23.2962 9.70458 23.2962C9.82778 23.2962 9.94547 23.2447 10.0325 23.1545L19.3008 13.4432C19.4333 13.3044 19.4731 13.0958 19.4008 12.9143Z"
              fill="currentColor"
            />
          </svg>
        </button>
      </div>
    </aside>
  );
}

export default SideNav;
