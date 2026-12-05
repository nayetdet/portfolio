import type { TechStackItem } from '../tech-stack/tech-stack-item';

export interface ProjectImage {
  src: string;
  srcset: string;
}

export interface Project {
  name: string;
  description: string;
  images: ProjectImage[];
  techStack: TechStackItem[];
  website: string;
}
