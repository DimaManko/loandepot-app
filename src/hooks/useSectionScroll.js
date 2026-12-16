import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { Observer } from 'gsap/Observer';

gsap.registerPlugin(useGSAP, Observer);

export const useSectionScroll = (containerRef) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const isAnimating = useRef(false);
  const sectionsRef = useRef([]);

  const { contextSafe } = useGSAP({ scope: containerRef });

  // oxlint-disable-next-line react/refs
  const goTo = contextSafe((index) => {
    if (isAnimating.current) return;
    if (index < 0 || index >= sectionsRef.current.length) return;
    if (index === activeIndexRef.current) return;

    const sections = sectionsRef.current;
    const currentSection = sections[activeIndexRef.current];
    const next = sections[index];
    const direction = index > activeIndexRef.current ? 1 : -1;

    isAnimating.current = true;

    gsap
      .timeline({
        defaults: { duration: 0.9, ease: 'power2.inOut' },
        onComplete: () => {
          gsap.set(currentSection, { autoAlpha: 0 });
          isAnimating.current = false;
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
      gsap.set(sections, { autoAlpha: 0 });
      gsap.set(sections[0], { autoAlpha: 1 });

      Observer.create({
        type: 'wheel,touch,pointer',
        wheelSpeed: -1,
        onDown: () => goTo(activeIndexRef.current - 1),
        onUp: () => goTo(activeIndexRef.current + 1),
        tolerance: 10,
        preventDefault: true,
      });
    },
    { scope: containerRef },
  );

  return { activeIndex, goTo };
};
