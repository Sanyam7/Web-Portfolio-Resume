import {
  Boxes,
  Network,
  ShieldCheck,
  Gauge,
  Database,
  KeyRound,
  Layers,
  GitPullRequestArrow,
} from 'lucide-react';
import type { Expertise } from '@/types';

/**
 * Engineering-expertise pillars — each is grounded in concrete resume work
 * (endpoints, integrations, tuning, RBAC, team leadership).
 */
export const expertise: Expertise[] = [
  {
    id: 'rest-apis',
    title: 'REST API Design',
    description:
      '55+ production endpoints built with DTOs, Bean Validation, and centralized error handling via @ControllerAdvice.',
    icon: Network,
  },
  {
    id: 'spring-boot',
    title: 'Spring Boot & Spring MVC',
    description:
      'Layered Controller–Service–Repository services across enterprise consulting and product engineering.',
    icon: Boxes,
  },
  {
    id: 'microservices',
    title: 'Microservice-oriented Design',
    description:
      'Server-side components structured on microservice principles, exposing APIs to multiple React/Redux frontends.',
    icon: Layers,
  },
  {
    id: 'db-optimization',
    title: 'Database Optimization',
    description:
      'Indexing, query tuning, and N+1 resolution with fetch joins — delivering repeated 18–25% latency reductions.',
    icon: Database,
  },
  {
    id: 'performance',
    title: 'Performance Tuning',
    description:
      'Pageable pagination and JPA/SQL profiling to cut API response times on high-traffic endpoints.',
    icon: Gauge,
  },
  {
    id: 'security',
    title: 'Security & Authentication',
    description:
      'JWT-secured services with Spring Security and role-based access control across multi-portal platforms.',
    icon: ShieldCheck,
  },
  {
    id: 'integrations',
    title: 'Third-party Integrations',
    description:
      'Firebase, Gemini AI, and payment-gateway integrations across 8+ payment and notification flows.',
    icon: KeyRound,
  },
  {
    id: 'leadership',
    title: 'Code Review & Team Leadership',
    description:
      'Leading a backend team, assigning work, and enforcing review standards through pull requests on GitHub.',
    icon: GitPullRequestArrow,
  },
];
