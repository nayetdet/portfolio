import experienceImage from '@/assets/experience/cover.jpg';
import { techStacks } from '@/constants/tech-stacks';
import type { Trajectory } from '@/types/portfolio/trajectory/trajectory';

const items: Trajectory['items'] = [
  {
    name: 'Laboratory of Telematics, Accessibility and Educational Projects (LTAP)',
    position: 'Full Stack Developer',
    startDate: '2026-05',
    summary:
      'Working on platform engineering and DevOps for an institutional PaaS that automates application and database provisioning and deployment on MicroVMs, integrated with GitHub and Coolify.',
    techStack: [
      techStacks.typescript,
      techStacks.elysia,
      techStacks.react,
      techStacks.keycloak,
      techStacks.postgresql,
      techStacks.redis,
      techStacks.docker,
    ],
  },
  {
    name: 'Computer Vision and Engineering Center (NUVEN)',
    position: 'Backend Developer',
    startDate: '2025-07',
    endDate: '2026-09',
    summary:
      'Worked on the backend of a social-media intelligence platform, building data flows that turn posts from multiple sources into structured data for classification and analysis.',
    techStack: [
      techStacks.python,
      techStacks.fastApi,
      techStacks.mongodb,
      techStacks.kafka,
      techStacks.docker,
      techStacks.githubActions,
    ],
  },
  {
    name: 'IEPRO – Institute for Studies, Research and Projects at the State University of Ceará (UECE)',
    position: 'Backend Developer',
    startDate: '2025-10',
    endDate: '2026-03',
    summary:
      'Contributed to the development of a data-driven backend solution with microservices for ingestion, processing, and prediction.',
    techStack: [
      techStacks.python,
      techStacks.fastApi,
      techStacks.postgresql,
      techStacks.docker,
    ],
  },
  {
    name: 'Computer Vision and Artificial Intelligence Laboratory (LabVICIA)',
    position: 'Full Stack Developer',
    startDate: '2025-04',
    endDate: '2025-09',
    summary:
      'Contributed to the evolution of Integra-MEC, SETEC/MEC’s administrative system, focusing on security, business rules, and internal workflows.',
    techStack: [
      techStacks.java,
      techStacks.springBoot,
      techStacks.typescript,
      techStacks.angular,
      techStacks.keycloak,
      techStacks.postgresql,
      techStacks.docker,
    ],
  },
  {
    name: 'Software Development Center (NDS)',
    position: 'Backend Developer',
    startDate: '2024-10',
    endDate: '2025-05',
    summary:
      'Contributed to the evolution of internal systems in C#/.NET, REST APIs, and a modular monolith architecture.',
    techStack: [
      techStacks.csharp,
      techStacks.dotnetCore,
      techStacks.mysql,
      techStacks.redis,
      techStacks.docker,
    ],
  },
];

export const trajectory: Trajectory = { image: experienceImage, items };

export default trajectory;
