import { useEffect, useState } from 'react';
import {
  sections,
  type Section,
  type SectionId,
  type SubsectionId,
} from '@/constants/sections';
import { SMOOTH_SCROLL_UPDATE } from '@/utils/scroll';

export interface UseActiveSectionReturn {
  activeSectionId: SectionId;
  activeTargetId: SectionId | SubsectionId;
}

const orderedSections: Section[] = Object.values(sections);

export const useActiveSection = (): UseActiveSectionReturn => {
  const [activeSection, setActiveSection] = useState<UseActiveSectionReturn>({
    activeSectionId: sections.home.id,
    activeTargetId: sections.home.id,
  });

  useEffect((): (() => void) => {
    let timer: number | undefined;
    let lastSectionId: SectionId = sections.home.id;
    let lastTargetId: SectionId | SubsectionId = sections.home.id;
    const updateActiveSection = (): void => {
      const activationLine = window.innerHeight * 0.35;
      const section: Section =
        orderedSections.findLast(
          ({ id }) =>
            (document.getElementById(id)?.getBoundingClientRect().top ??
              Infinity) <= activationLine,
        ) ?? (sections.home as Section);

      const activeTargetId =
        Object.values(section.subsections ?? {}).findLast(
          ({ id }) =>
            (document.getElementById(id)?.getBoundingClientRect().top ??
              Infinity) <= activationLine,
        )?.id ?? section.id;

      if (lastSectionId !== section.id || lastTargetId !== activeTargetId) {
        lastSectionId = section.id;
        lastTargetId = activeTargetId;
        setActiveSection({ activeSectionId: section.id, activeTargetId });
      }
    };

    const handleViewportChange = (): void => {
      if (timer === undefined) {
        timer = window.setTimeout(() => {
          timer = undefined;
          updateActiveSection();
        }, 80);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', handleViewportChange, { passive: true });
    window.addEventListener(SMOOTH_SCROLL_UPDATE, handleViewportChange);
    window.addEventListener('resize', handleViewportChange);

    return (): void => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', handleViewportChange);
      window.removeEventListener(SMOOTH_SCROLL_UPDATE, handleViewportChange);
      window.removeEventListener('resize', handleViewportChange);
    };
  }, []);

  return activeSection;
};

export default useActiveSection;
