import experienceImage from '@/assets/experience/cover.jpg';
import { techStacks } from '@/constants/tech-stacks';
import type { Trajectory } from '@/types/portfolio/trajectory/trajectory';

const items: Trajectory['items'] = [
  {
    name: 'Laboratório de Telemática, Acessibilidade e Projetos Educacionais (LTAP)',
    position: 'Desenvolvedor Full Stack',
    startDate: '2026-05',
    summary:
      'Atuo em engenharia de plataforma e DevOps no desenvolvimento de um PaaS institucional que automatiza provisionamento e deploy de aplicações e bancos de dados em MicroVMs, integrado ao GitHub e ao Coolify.',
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
    name: 'Núcleo de Visão Computacional e Engenharia (NUVEN)',
    position: 'Desenvolvedor Backend',
    startDate: '2025-07',
    endDate: '2026-09',
    summary:
      'Atuei no backend de uma plataforma de inteligência para redes sociais, construindo fluxos que transformam publicações de diferentes fontes em dados estruturados para classificação e análise.',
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
    name: 'IEPRO – Instituto de Estudos, Pesquisas e Projetos da UECE',
    position: 'Desenvolvedor Backend',
    startDate: '2025-10',
    endDate: '2026-03',
    summary:
      'Atuei no desenvolvimento de uma solução backend orientada a dados, composta por microsserviços de ingestão, processamento e predição.',
    techStack: [
      techStacks.python,
      techStacks.fastApi,
      techStacks.postgresql,
      techStacks.docker,
    ],
  },
  {
    name: 'Laboratório de Visão Computacional e Inteligência Artificial (LabVICIA)',
    position: 'Desenvolvedor Full Stack',
    startDate: '2025-04',
    endDate: '2025-09',
    summary:
      'Atuei na evolução do Integra-MEC, sistema administrativo da SETEC/MEC, com foco em segurança, regras de negócio e fluxos internos.',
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
    name: 'Núcleo de Desenvolvimento de Software (NDS)',
    position: 'Desenvolvedor Backend',
    startDate: '2024-10',
    endDate: '2025-05',
    summary:
      'Atuei na evolução de sistemas internos em C#/.NET, APIs REST e arquitetura de monólito modular.',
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
