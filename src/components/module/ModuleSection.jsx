import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

import { ModuleBadgeList } from '@/components/module/ModuleBadgeList';
import { ModuleVideoPair } from '@/components/module/ModuleVideoPair';
import { PdfDownloadButton } from '@/components/module/PdfDownloadButton';
import { ModuleBottomNav } from '@/components/module/ModuleBottomNav';
import { Loader } from '@/components/ui/Loader';

gsap.registerPlugin(useGSAP);

const MODULE_ENTER_EASE = 'power2.out';
const MODULE_MEDIA_DURATION = 0.35;
const MODULE_ITEM_DURATION = 0.3;
const MODULE_ITEM_Y = 8;
const MODULE_ITEM_STAGGER = 0.025;
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const MOTION_OK_QUERY = '(prefers-reduced-motion: no-preference)';

export function ModuleSection({
  module,
  modules,
  isModulesLoading,
  isModulesError,
  onModulesRetry,
}) {
  const sectionRef = useRef(null);
  const {
    id,
    index,
    number,
    title,
    description,
    tags,
    heroMediaUrl,
    videoPrimaryUrl,
    videoSecondaryUrl,
    pdfUrl,
    pdfName,
    pdfDescription,
  } = module;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: REDUCED_MOTION_QUERY,
          allowMotion: MOTION_OK_QUERY,
        },
        (context) => {
          const { reduceMotion } = context.conditions;
          const media = gsap.utils.toArray('[data-module-media]', sectionRef.current);
          const items = gsap.utils.toArray('[data-module-item]', sectionRef.current);

          if (reduceMotion) {
            return;
          }

          const tl = gsap.timeline({
            defaults: { ease: MODULE_ENTER_EASE },
          });

          if (media.length) {
            tl.from(media, {
              opacity: 0,
              duration: MODULE_MEDIA_DURATION,
              clearProps: 'opacity',
            });
          }

          if (items.length) {
            tl.from(
              items,
              {
                opacity: 0,
                y: MODULE_ITEM_Y,
                duration: MODULE_ITEM_DURATION,
                stagger: MODULE_ITEM_STAGGER,
                clearProps: 'transform,opacity',
              },
              0,
            );
          }
        },
        sectionRef,
      );
    },
    { scope: sectionRef, dependencies: [id], revertOnUpdate: true },
  );

  let modulesNav = null;

  if (isModulesLoading) {
    modulesNav = (
      <footer className="flex h-20 w-full shrink-0 items-center justify-center border-t border-brand-gray-light bg-white">
        <Loader size="sm" label="Загрузка списка модулей" />
      </footer>
    );
  } else if (isModulesError) {
    modulesNav = (
      <footer
        role="alert"
        className="flex min-h-20 w-full shrink-0 flex-wrap items-center justify-center gap-3 border-t border-brand-gray-light bg-white px-4 py-3"
      >
        <p className="text-sm font-medium text-brand-error">Не удалось загрузить список модулей.</p>
        <button
          type="button"
          onClick={onModulesRetry}
          className="w-fit rounded-[2px] bg-brand-purple px-8 py-3 text-[10px] font-bold tracking-[0.2em] text-white uppercase transition-all hover:bg-brand-purple-dark"
        >
          Повторить
        </button>
      </footer>
    );
  } else if (modules) {
    modulesNav = (
      <ModuleBottomNav
        currentNumber={number}
        index={index}
        lastModuleIndex={modules.length}
        title={title}
      />
    );
  }

  return (
    <div ref={sectionRef} className="flex min-h-0 w-full flex-1 flex-col lg:flex-row">
      {/* Левая колонка — Тёмная, с фоном и видео-карточками */}
      <section className="relative z-10 flex w-full flex-col justify-start bg-black pt-16 pb-12 pl-[65px] pr-[44px] lg:w-1/2">
        {/* Фоновое изображение модуля */}
        <img
          data-module-media
          src={heroMediaUrl}
          alt="Module background"
          className="absolute inset-0 size-full object-cover opacity-50 pointer-events-none -z-10"
        />

        {/* Пара видео-карточек (Show up / Evolve) + кнопка Share */}
        <div data-module-media>
          <ModuleVideoPair
            key={id}
            videoPrimaryUrl={videoPrimaryUrl}
            videoSecondaryUrl={videoSecondaryUrl}
            id={id}
          />
        </div>
      </section>

      {/* Правая колонка — Светлая, контент и навигация */}
      <section className="w-full lg:w-1/2 flex flex-col bg-white overflow-hidden">
        {/* Шапка (Schedule) */}
        <header className="flex h-[93px] shrink-0 items-center justify-end gap-8 px-12">
          <button
            type="button"
            id="schedule-text"
            className="text-[11px] font-bold tracking-[0.15em] uppercase hover:text-brand-purple"
          >
            Schedule an appointment
          </button>
          <div className="grid cursor-pointer grid-cols-3 gap-1 group">
            <span className="size-1 rounded-full bg-brand-purple" />
            <span className="size-1 rounded-full bg-brand-purple" />
            <span className="size-1 rounded-full bg-brand-purple" />
            <span className="size-1 rounded-full bg-brand-purple" />
            <span className="size-1 rounded-full bg-brand-purple" />
            <span className="size-1 rounded-full bg-brand-purple" />
            <span className="size-1 rounded-full bg-brand-purple" />
            <span className="size-1 rounded-full bg-brand-purple" />
            <span className="size-1 rounded-full bg-brand-purple" />
          </div>
        </header>
        {/* Основная контентная часть */}
        <div className="flex flex-1 flex-col justify-start px-12 pb-8 lg:px-20">
          <h1
            data-module-item
            className="mb-6 text-4xl font-black tracking-tight text-black lg:text-5xl"
          >
            {number}. {title}
          </h1>

          {/* Теги модуля */}
          <div data-module-item>
            <ModuleBadgeList moduleTags={tags} />
          </div>

          {/* Описание */}
          <p
            data-module-item
            className="mb-6 max-w-xl text-sm font-bold leading-relaxed text-black"
          >
            {description}
          </p>

          {/* Форма/Кнопка "How are you showing up?" */}
          <div
            data-module-item
            className="mb-6 flex max-w-md items-center justify-between rounded-lg border border-brand-gray-light p-5"
          >
            <span className="font-extrabold text-black text-sm">How are you showing up?</span>
            <button
              type="button"
              className="size-7 rounded-full bg-brand-green-alt flex items-center justify-center text-white shrink-0"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-4 stroke-current stroke-[3] fill-none"
                strokeLinecap="round"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
          </div>

          {/* Скачивание PDF */}
          <div data-module-item>
            <PdfDownloadButton pdfUrl={pdfUrl} pdfName={pdfName} pdfDescription={pdfDescription} />
          </div>
        </div>
        {/* Нижний бар навигации (прибит к низу правой колонки) */}
        {modulesNav ? <div className="shrink-0">{modulesNav}</div> : null}
      </section>
    </div>
  );
}

export default ModuleSection;
