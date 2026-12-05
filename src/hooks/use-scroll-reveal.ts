import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';

interface ScrollRevealOptions {
  opacityOnly?: boolean;
  scale?: number;
  stagger?: number;
  y?: number;
}

export const useScrollReveal = (
  scope: RefObject<HTMLElement | null>,
  selector: string,
  {
    opacityOnly = false,
    scale = 1,
    stagger = 0.075,
    y = 14,
  }: ScrollRevealOptions = {},
): void => {
  useLayoutEffect((): (() => void) | undefined => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const root = scope.current;
    const elements = Array.from(
      root?.querySelectorAll<HTMLElement>(selector) ?? [],
    );

    if (!root || !elements.length) {
      return undefined;
    }

    const alphaProperty = opacityOnly ? 'opacity' : 'autoAlpha';
    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]): void => {
        if (!entries[0]?.isIntersecting) {
          return;
        }

        gsap.to(elements, {
          [alphaProperty]: 1,
          duration: 0.85,
          ease: 'power3.out',
          stagger,
          y: 0,
          scale: 1,
          clearProps: 'opacity,transform,visibility,transition',
        });
        observer.disconnect();
      },
      { rootMargin: '0px 0px -12%' },
    );

    gsap.set(elements, { [alphaProperty]: 0, scale, y, transition: 'none' });
    observer.observe(root);

    return (): void => {
      observer.disconnect();
      gsap.killTweensOf(elements);
      gsap.set(elements, {
        clearProps: 'transform,opacity,visibility,transition',
      });
    };
  }, [opacityOnly, scale, scope, selector, stagger, y]);
};

export default useScrollReveal;
