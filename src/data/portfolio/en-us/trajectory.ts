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
    position: 'Backend Developer focused on Data',
    startDate: '2025-07',
    endDate: '2026-09',
    summary:
      'Worked on the backend of a social-media intelligence platform, building ingestion and synchronization for posts from multiple sources, classification, and Kafka event processing. I also contributed to builds and deployments with Docker Compose and GitHub Actions across multiple environments.',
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
      'Developed APIs for a platform that predicted when vehicles needed refueling based on usage and fuel consumption data. I worked on the ingestion, processing, and prediction services.',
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
      'Developed Integra-MEC, SETEC/MEC’s academic management platform. I implemented its identity and access layer with Keycloak and report generation for administrative workflows.',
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
      'Developed institutional systems used by campus staff and departments, including Intranet and SysChaves. I worked on the backend in C#, building and maintaining APIs and features for these systems.',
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
