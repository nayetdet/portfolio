import { use, useDeferredValue } from 'react';
import { useLanguage } from '@/hooks/use-language';
import type { About } from '@/types/portfolio/about/about';
import type { Projects } from '@/types/portfolio/projects/projects';
import type { TechStack } from '@/types/portfolio/tech-stack/tech-stack';
import type { Trajectory } from '@/types/portfolio/trajectory/trajectory';
import type { Language } from '@/stores/language-store';

const loadTechStack = (): Promise<TechStack> =>
  import('@/data/portfolio/common/tech-stack').then(
    ({ techStack }) => techStack,
  );

const portfolioLoaders = {
  about: {
    'en-US': () =>
      import('@/data/portfolio/en-us/about').then(({ about }) => about),
    'pt-BR': () =>
      import('@/data/portfolio/pt-br/about').then(({ about }) => about),
  },
  'tech-stack': { 'en-US': loadTechStack, 'pt-BR': loadTechStack },
  trajectory: {
    'en-US': () =>
      import('@/data/portfolio/en-us/trajectory').then(
        ({ trajectory }) => trajectory,
      ),
    'pt-BR': () =>
      import('@/data/portfolio/pt-br/trajectory').then(
        ({ trajectory }) => trajectory,
      ),
  },
  projects: {
    'en-US': () =>
      import('@/data/portfolio/en-us/projects').then(
        ({ projects }) => projects,
      ),
    'pt-BR': () =>
      import('@/data/portfolio/pt-br/projects').then(
        ({ projects }) => projects,
      ),
  },
};

const portfolioPromises = new Map<
  string,
  ReturnType<(typeof portfolioLoaders)[keyof typeof portfolioLoaders][Language]>
>();

export function usePortfolio(section: 'about'): About;
export function usePortfolio(section: 'tech-stack'): TechStack;
export function usePortfolio(section: 'trajectory'): Trajectory;
export function usePortfolio(section: 'projects'): Projects;
export function usePortfolio(
  section: keyof typeof portfolioLoaders,
): About | TechStack | Trajectory | Projects {
  const language: Language = useDeferredValue(useLanguage().language);
  const cacheKey =
    section === 'tech-stack' ? section : `${section}:${language}`;
  const sectionDataPromise: ReturnType<
    (typeof portfolioLoaders)[keyof typeof portfolioLoaders][Language]
  > = portfolioPromises.get(cacheKey) ?? portfolioLoaders[section][language]();

  portfolioPromises.set(cacheKey, sectionDataPromise);
  return use(
    sectionDataPromise as Promise<About | TechStack | Trajectory | Projects>,
  );
}

export default usePortfolio;
