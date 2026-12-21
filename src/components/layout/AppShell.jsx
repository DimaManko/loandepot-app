import { SideNav } from '@/components/layout/SideNav';

/**
 * Общий каркас страницы (AppShell) с левым сайдбаром.
 *
 * Используется на всех страницах (Hero, модули). Содержит переиспользуемый
 * SideNav и оборачивает контент страницы (children).
 *
 * Пропсы:
 * - variant: "fixed" | "flex" — модель вёрстки:
 *     "fixed" — сайдбар фиксированный, контент сдвинут (lg:pl-14), страница
 *               занимает 100% высоты экрана (Hero);
 *     "flex" — сайдбар в потоке (flex-элемент), контент рядом (модули).
 * - sidebar: объект данных для SideNav (label, number, onLogoClick, onNextClick).
 * - children: контент страницы.
 */
export function AppShell({ variant = 'fixed', sidebar, children, onLogoClick, onNextClick }) {
  const isFlex = variant === 'flex';

  const shellClasses = isFlex
    ? 'flex w-full min-h-screen lg:h-screen bg-brand-light font-sans overflow-hidden'
    : 'relative flex min-h-screen w-full flex-col bg-white font-sans text-black lg:h-screen lg:overflow-hidden';

  return (
    <div className={shellClasses}>
      <SideNav variant={variant} onLogoClick={onLogoClick} onNextClick={onNextClick} {...sidebar} />

      {isFlex ? (
        <main className="flex min-h-0 flex-1 flex-col lg:flex-row">{children}</main>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col lg:overflow-hidden lg:pl-14">{children}</div>
      )}
    </div>
  );
}

export default AppShell;
