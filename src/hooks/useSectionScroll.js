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
  const { contextSafe } = useGSAP(
    () => {
      const sections = gsap.utils.toArray('[data-scroll-section]', containerRef.current);
      sectionsRef.current = sections;
      gsap.set(sections, { autoAlpha: 0 });
      gsap.set(sections[0], { autoAlpha: 1 });
      const goTo = (index) => {};
    },
    { scope: containerRef },
  );
};
