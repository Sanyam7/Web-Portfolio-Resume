import type { Project } from '@/types';

/** Featured projects, expanded into light case-study cards from the resume bullets. */
export const projects: Project[] = [
  {
    id: 'ai-resume-analyzer',
    name: 'AI Resume Analyzer & Interview Coach',
    tagline: 'JWT-secured Spring Boot service for resume parsing, skill-gap analysis, and interview prep.',
    problem:
      'Job seekers struggle to objectively measure how well a resume matches a target role and to prepare for the questions an interviewer is likely to ask.',
    solution:
      'A secured Spring Boot service that parses uploaded resume PDFs, runs automated skill-gap analysis against a target job description, and generates tailored interview questions — behind a pluggable AI-provider abstraction so the underlying model can change without touching business logic.',
    architecture: [
      'Stateless REST API secured end-to-end with Spring Security and JWT authentication.',
      'Strategy-pattern AI-provider abstraction with 3 interchangeable backends (mock, OpenAI, Gemini) selected purely via configuration.',
      'PDF parsing and skill-gap scoring in the service layer, persisted to PostgreSQL.',
    ],
    features: [
      'Uploads and parses resume PDFs into structured skill data.',
      'Automated skill-gap analysis against a target job description.',
      'Generates 10+ tailored interview questions per run.',
      'Swap AI providers via configuration with zero code changes.',
    ],
    outcome:
      'A cleanly extensible service where new AI backends plug in through a single interface, demonstrating disciplined use of the Strategy pattern and secure API design.',
    techStack: ['Spring Boot 3', 'Spring Security', 'JWT', 'PostgreSQL', 'Strategy Pattern', 'OpenAI', 'Gemini'],
    liveUrl: 'https://resume-coach-frontend.onrender.com/',
    accent: 'cyan',
  },
  {
    id: 'mediconsult',
    name: 'MediConsult — Healthcare Consultation Platform',
    tagline: 'Role-based Spring Boot platform for the full doctor–patient appointment lifecycle.',
    problem:
      'Clinics need a single system that coordinates patients, doctors, and administrators across booking, availability, and oversight — without leaking access between roles.',
    solution:
      'A Spring Boot platform with 3 role-based portals (Patient, Doctor, Admin), each secured with Spring Security role-based access control and covering the full appointment lifecycle from slot-based booking to admin analytics.',
    architecture: [
      'Three role-scoped portals gated by Spring Security role-based access control.',
      'Slot-based booking, doctor search, and availability calendars in the domain layer.',
      'Admin dashboard with doctor-approval workflows, audit logging, and analytics.',
      'Paginated, searchable, CSV-exportable data tables over PostgreSQL.',
    ],
    features: [
      'Patient, Doctor, and Admin portals with distinct permissions.',
      'Slot-based booking, doctor search, and availability calendars.',
      'Doctor-approval workflows, audit logging, and analytics.',
      'Paginated, searchable, CSV-exportable appointment tables.',
    ],
    outcome:
      'Manages 500+ appointments across 50+ doctors and 200+ patients, with a clear separation of concerns between the three roles and full appointment lifecycle management.',
    techStack: ['Spring Boot 3', 'Spring Security', 'JWT', 'PostgreSQL', 'RBAC', 'Pagination'],
    liveUrl: 'https://mediconsult-web.onrender.com/',
    accent: 'blue',
  },
];
