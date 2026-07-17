import { TrendingUp, Server, Layers, Users, Bug } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface Achievement {
  id: string;
  label: string;
  icon: LucideIcon;
}

/** Career highlights — quantified wins pulled directly from the resume. */
export const achievements: Achievement[] = [
  {
    id: 'latency',
    label: 'Repeated 18–25% latency reductions through indexing and query optimization.',
    icon: TrendingUp,
  },
  {
    id: 'endpoints',
    label: 'Shipped 55+ production REST endpoints on MySQL and PostgreSQL.',
    icon: Server,
  },
  {
    id: 'integrations',
    label: 'Integrated Firebase, Gemini AI, and payment gateways across 8+ backend flows.',
    icon: Layers,
  },
  {
    id: 'leadership',
    label: 'Now leading a backend team, enforcing review standards via pull requests.',
    icon: Users,
  },
  {
    id: 'reliability',
    label: 'Resolved 25+ production issues through QA, debugging, and root-cause analysis.',
    icon: Bug,
  },
];
