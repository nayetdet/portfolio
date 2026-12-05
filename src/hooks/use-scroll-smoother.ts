import { useEffect } from 'react';
import gsap from 'gsap';
import {
  getScrollSmoother,
  setScrollSmoother,
  SMOOTH_SCROLL_UPDATE,
} from '@/utils/scroll';

export const useScrollSmoother = (): void => {
  useEffect((): (() => void) | undefined => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let cancelled = false;
    const updateEvent = new Event(SMOOTH_SCROLL_UPDATE);

    const createSmoother = async (): Promise<void> => {
      const [{ ScrollTrigger }, { ScrollSmoother }] = await Promise.all([
        import('gsap/ScrollTrigger'),
        import('gsap/ScrollSmoother'),
      ]);

      if (cancelled) {
        return;
      }

      gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
      setScrollSmoother(
        ScrollSmoother.create({
          wrapper: '#smooth-wrapper',
          content: '#smooth-content',
          smooth: 1.5,
          onUpdate: (): void => {
            window.dispatchEvent(updateEvent);
          },
        }),
      );
    };

    const scheduled: number =
      'requestIdleCallback' in window
        ? window.requestIdleCallback(() => void createSmoother(), {
            timeout: 1000,
          })
        : globalThis.setTimeout(() => void createSmoother(), 250);

    return (): void => {
      cancelled = true;
      if ('requestIdleCallback' in window) {
        window.cancelIdleCallback(scheduled);
      } else {
        globalThis.clearTimeout(scheduled);
      }

      getScrollSmoother()?.kill();
      setScrollSmoother(undefined);
    };
  }, []);
};

export default useScrollSmoother;
