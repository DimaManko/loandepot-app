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
    ? 'z-20 flex w-14 shrink-0 flex-col items-center border-r border-brand-gray-light bg-white py-6'
    : 'fixed top-0 left-0 z-50 hidden h-full w-14 flex-col items-center border-r border-brand-gray-light bg-white py-6 lg:flex';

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
      <div className="mt-auto flex flex-col items-center gap-6">
        <span className="rotate-180 text-[10px] font-bold tracking-[0.2em] text-brand-purple uppercase [writing-mode:vertical-rl]">
          {label}
        </span>
        <span className="text-[11px] font-medium text-brand-gray">{number}</span>
        <button
          type="button"
          onClick={onNextClick}
          aria-label="Следующая страница"
          className="text-brand-gray-light hover:text-brand-purple"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M19 14l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </aside>
  );
}

export default SideNav;
