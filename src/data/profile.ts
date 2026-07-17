import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import type { Profile } from '@/types';

/**
 * Identity & contact details, extracted verbatim from the resume.
 * The resume PDF should live at `public/resume/` (see `resumeUrl`).
 */
export const profile: Profile = {
  name: 'Sanyam Chandak',
  title: 'Java Backend Developer',
  roles: ['Java Backend Developer', 'Spring Boot Engineer', 'Backend Team Lead'],
  location: 'Nagpur, India',
  email: 'chandaksanyam7@gmail.com',
  phone: '+91 7744962085',
  yearsOfExperience: '3+',
  summary:
    'Java Backend Developer with 3+ years across enterprise consulting and product engineering, focused on Spring Boot REST services over layered and microservice-oriented architectures. I have shipped 55+ production endpoints on MySQL and PostgreSQL, delivered repeated 18–25% latency reductions through database and query optimization, integrated third-party payment, notification, and AI providers, and now lead a small backend team.',
  resumeUrl: '/resume/Sanyam_Chandak_Java_Backend_Developer_Resume.pdf',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/Sanyam7',
      handle: 'github.com/Sanyam7',
      icon: Github,
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/sanyam-chandak',
      handle: 'linkedin.com/in/sanyam-chandak',
      icon: Linkedin,
    },
    {
      label: 'Email',
      href: 'mailto:chandaksanyam7@gmail.com',
      handle: 'chandaksanyam7@gmail.com',
      icon: Mail,
    },
    {
      label: 'Phone',
      href: 'tel:+917744962085',
      handle: '+91 7744962085',
      icon: Phone,
    },
  ],
};
