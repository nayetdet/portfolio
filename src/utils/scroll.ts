import type { ScrollSmoother } from 'gsap/ScrollSmoother';

export const SMOOTH_SCROLL_UPDATE = 'portfolio:smooth-scroll-update';

let scrollSmoother: ScrollSmoother | undefined;

export const getScrollSmoother = (): ScrollSmoother | undefined =>
  scrollSmoother;

export const setScrollSmoother = (
  smoother: ScrollSmoother | undefined,
): void => {
  scrollSmoother = smoother;
};

export const scrollTo = (targetId: string): void => {
  const target = document.getElementById(targetId);
  if (!target) {
    const observer = new MutationObserver(() => {
      if (!document.getElementById(targetId)) {
        return;
      }

      observer.disconnect();
      scrollTo(targetId);
    });

    observer.observe(document.body, { childList: true, subtree: true });
    window.setTimeout(() => observer.disconnect(), 5000);
    return;
  }

  const smoother = getScrollSmoother();
  if (smoother) {
    smoother.scrollTo(
      target,
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      'top top',
    );
  } else {
    target.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  }
};
