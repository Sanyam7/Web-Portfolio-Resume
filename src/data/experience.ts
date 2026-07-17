import type { ExperienceItem } from '@/types';

/** Professional experience, most recent first. */
export const experiences: ExperienceItem[] = [
  {
    id: 'elma',
    company: 'ELMA Wellness Solution LLP',
    role: 'Senior Technical Engineer',
    location: 'Nagpur, India',
    start: 'Oct 2025',
    end: 'Present',
    period: 'Oct 2025 – Present',
    current: true,
    summary:
      'Leading backend delivery for a wellness product — designing REST services, modeling the data layer, and integrating third-party AI, notification, and payment providers.',
    highlights: [
      'Design and develop 15+ RESTful API endpoints across 5 backend modules using Java, Spring Boot, and Spring MVC, following a layered Controller–Service–Repository architecture.',
      'Model 12+ JPA entities against MySQL and implement the data-access and business-logic layers with Spring Data JPA and Hibernate.',
      'Integrate 3 third-party services (Firebase, Gemini AI API, and a payment gateway) into backend workflows, handling request/response mapping and error scenarios across 8+ payment and notification flows.',
      'Reduce average query time by ~20% and API response time by ~25% on high-traffic endpoints through indexing and query tuning.',
      'Lead a 2-developer backend team, assigning tasks and enforcing code-review standards through pull requests on GitHub.',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Spring MVC',
      'Spring Data JPA',
      'Hibernate',
      'MySQL',
      'Firebase',
      'Gemini AI API',
      'GitHub',
    ],
  },
  {
    id: 'accenture',
    company: 'Accenture',
    role: 'Application Developer Analyst',
    location: 'Nagpur, India',
    start: 'Nov 2022',
    end: 'May 2025',
    period: 'Nov 2022 – May 2025',
    current: false,
    summary:
      'Built and maintained a large surface of Spring Boot REST services across microservice-oriented modules, with a strong focus on validation, error handling, and performance tuning.',
    highlights: [
      'Engineered and maintained 40+ RESTful endpoints on Spring Boot and Spring MVC with request/response DTOs, Bean Validation (@Valid), and centralized error handling via @ControllerAdvice across 6 service modules.',
      'Implemented service-layer business logic and CRUD operations with Spring Data JPA and Hibernate on MySQL, using DTO mapping, @Transactional boundaries, and 15+ JpaRepository interfaces with derived and @Query methods.',
      'Structured server-side components on microservice-oriented principles, exposing REST APIs consumed by 3+ React.js / Redux frontends across the full stack.',
      'Tuned JPA/SQL performance by adding indexes, resolving N+1 queries with fetch joins, and introducing Pageable pagination, improving API response times by ~18%.',
      'Delivered features across 25+ two-week Agile sprints, resolving 25+ production issues through QA, debugging, and root-cause analysis.',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Spring MVC',
      'Spring Data JPA',
      'Hibernate',
      'MySQL',
      'REST APIs',
      'React.js',
      'Redux',
    ],
  },
  {
    id: 'harrier',
    company: 'Harrier Information Systems',
    role: 'Software Intern',
    location: 'Nagpur, India',
    start: 'Nov 2021',
    end: 'Jun 2022',
    period: 'Nov 2021 – Jun 2022',
    current: false,
    summary:
      'Contributed to full-stack feature delivery, building reusable UI components and processing large structured and unstructured datasets.',
    highlights: [
      'Built 10+ reusable, responsive React.js components during full-stack feature delivery.',
      'Processed 500,000+ structured and unstructured records using Python (Pandas, NumPy).',
    ],
    technologies: ['React.js', 'Python', 'Pandas', 'NumPy', 'HTML5', 'CSS3'],
  },
];
