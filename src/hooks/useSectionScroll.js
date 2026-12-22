import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { Observer } from 'gsap/Observer';

gsap.registerPlugin(useGSAP, Observer);

const DESKTOP_QUERY = '(min-width: 64rem)';
const SCROLL_TO_SECTION_DURATION = 0.9;
const FORM_FIELD_SELECTOR = 'input, textarea, select, [contenteditable="true"]';
const MODAL_SELECTOR = '[role="dialog"], [aria-modal="true"], dialog[open]';
const IGNORE_SELECTOR = `${FORM_FIELD_SELECTOR}, ${MODAL_SELECTOR}, [data-scroll-ignore]`;

const shouldIgnoreEvent = (event) => {
  if (event?.ctrlKey || event?.metaKey) {
    return true;
  }

  const target = event?.target;
  const targetElement = target instanceof Element ? target : target?.parentElement;

  if (targetElement?.closest(IGNORE_SELECTOR)) {
    return true;
  }

  return Boolean(document.querySelector(MODAL_SELECTOR));
};

export const useSectionScroll = (containerRef) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const isAnimating = useRef(false);
  const sectionsRef = useRef([]);
  const isDesktopRef = useRef(false);
  const activeTimelineRef = useRef(null);

  const { contextSafe } = useGSAP({ scope: containerRef });

  // oxlint-disable-next-line react/refs
  const goTo = contextSafe((index) => {
    const sections = sectionsRef.current;
    if (index < 0 || index >= sections.length) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isDesktopRef.current) {
      sections[index]?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      activeIndexRef.current = index;
      setActiveIndex(index);
      return;
    }

    if (index === activeIndexRef.current) return;

    if (isAnimating.current) return;

    const currentSection = sections[activeIndexRef.current];
    const next = sections[index];
    const direction = index > activeIndexRef.current ? 1 : -1;

    if (reduceMotion) {
      gsap.set(currentSection, { autoAlpha: 0, yPercent: 0 });
      gsap.set(next, { autoAlpha: 1, yPercent: 0 });
      activeIndexRef.current = index;
      setActiveIndex(index);
      return;
    }

    isAnimating.current = true;

    activeTimelineRef.current = gsap
      .timeline({
        defaults: { duration: SCROLL_TO_SECTION_DURATION, ease: 'power2.inOut' },
        onComplete: () => {
          if (isDesktopRef.current) {
            gsap.set(currentSection, { autoAlpha: 0 });
          }
          isAnimating.current = false;
          activeTimelineRef.current = null;
        },
      })
      .set(next, { autoAlpha: 1, yPercent: 100 * direction })
      .to(currentSection, { yPercent: -100 * direction }, 0)
      .to(next, { yPercent: 0 }, 0);

    activeIndexRef.current = index;
    setActiveIndex(index);
  });

  useGSAP(
    () => {
      const sections = gsap.utils.toArray('[data-scroll-section]', containerRef.current);
      sectionsRef.current = sections;

      const mm = gsap.matchMedia();

      const handleKeyDown = (event) => {
        if (
          event.defaultPrevented ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          shouldIgnoreEvent(event)
        ) {
          return;
        }

        switch (event.key) {
          case 'PageUp':
          case 'ArrowUp':
            event.preventDefault();
            goTo(activeIndexRef.current - 1);
            break;
          case 'ArrowDown':
          case 'PageDown':
            event.preventDefault();
            goTo(activeIndexRef.current + 1);
            break;
        }
      };

      mm.add(DESKTOP_QUERY, () => {
        isDesktopRef.current = true;
        sectionsRef.current = sections;
        gsap.set(sections, { autoAlpha: 0 });
        gsap.set(sections[activeIndexRef.current], { autoAlpha: 1 });

        window.addEventListener('keydown', handleKeyDown);

        Observer.create({
          type: 'wheel,touch,pointer',
          wheelSpeed: -1,
          ignore: IGNORE_SELECTOR,
          ignoreCheck: shouldIgnoreEvent,
          onDown: (self) => {
            if (shouldIgnoreEvent(self.event)) return;
            goTo(activeIndexRef.current - 1);
          },
          onUp: (self) => {
            if (shouldIgnoreEvent(self.event)) return;
            goTo(activeIndexRef.current + 1);
          },
          tolerance: 10,
          preventDefault: true,
        });

        return () => {
          window.removeEventListener('keydown', handleKeyDown);
          isDesktopRef.current = false;
          isAnimating.current = false;
          activeTimelineRef.current?.kill();
          activeTimelineRef.current = null;
          gsap.killTweensOf(sections);
          gsap.set(sections, { clearProps: 'all' });
        };
      });

      return () => mm.revert();
    },
    { scope: containerRef },
  );

  return { activeIndex, goTo };
};
