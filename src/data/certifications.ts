import { BadgeCheck, BrainCircuit, Layers, FileCode2 } from 'lucide-react';
import type { Certification } from '@/types';

/** Professional certifications, extracted from the resume. */
export const certifications: Certification[] = [
  {
    id: 'azure-fundamentals',
    name: 'Azure Fundamentals',
    issuer: 'Microsoft Certified',
    icon: BadgeCheck,
  },
  {
    id: 'azure-ai-fundamentals',
    name: 'Azure AI Fundamentals',
    issuer: 'Microsoft Certified',
    icon: BrainCircuit,
  },
  {
    id: 'mern-stack',
    name: 'MERN Stack',
    issuer: 'Techleap',
    icon: Layers,
  },
  {
    id: 'python',
    name: 'Python',
    issuer: 'Coursera',
    icon: FileCode2,
  },
];
