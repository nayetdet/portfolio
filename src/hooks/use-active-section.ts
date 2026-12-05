import { useEffect, useState } from 'react';
import {
  sections,
  type Section,
  type SectionId,
  type SubsectionId,
} from '@/constants/sections';

export interface UseActiveSectionReturn {
  activeSectionId: SectionId;
  activeTargetId: SectionId | SubsectionId;
}

export const useActiveSection = (): UseActiveSectionReturn => {
  const [activeSection, setActiveSection] = useState<UseActiveSectionReturn>({
    activeSectionId: sections.home.id,
    activeTargetId: sections.home.id,
  });

  useEffect((): (() => void) => {
    let timer: number | undefined;
    const updateActiveSection = (): void => {
      const section: Section =
        (Object.values(sections) as Section[]).findLast(
          ({ id }) =>
            (document.getElementById(id)?.getBoundingClientRect().top ??
              Infinity) <=
            window.innerHeight * 0.35,
        ) ?? (sections.home as Section);

      const activeTargetId =
        Object.values(section.subsections ?? {}).findLast(
          ({ id }) =>
            (document.getElementById(id)?.getBoundingClientRect().top ??
              Infinity) <=
            window.innerHeight * 0.35,
        )?.id ?? section.id;

      setActiveSection((current: UseActiveSectionReturn) => {
        return current.activeSectionId === section.id &&
          current.activeTargetId === activeTargetId
          ? current
          : { activeSectionId: section.id, activeTargetId };
      });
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
    window.addEventListener('resize', handleViewportChange);

    return (): void => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', handleViewportChange);
      window.removeEventListener('resize', handleViewportChange);
    };
  }, []);

  return activeSection;
};

export default useActiveSection;
