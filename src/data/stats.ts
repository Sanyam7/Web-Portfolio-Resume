import { Server, Gauge, Boxes, CalendarClock } from 'lucide-react';
import type { Stat } from '@/types';

/** Headline metrics, all sourced from quantified resume achievements. */
export const stats: Stat[] = [
  {
    value: 55,
    suffix: '+',
    label: 'Production REST endpoints shipped',
    icon: Server,
  },
  {
    value: 25,
    suffix: '%',
    label: 'Peak API response-time reduction',
    icon: Gauge,
  },
  {
    value: 3,
    suffix: '+',
    label: 'Years of backend engineering',
    icon: CalendarClock,
  },
  {
    value: 25,
    suffix: '+',
    label: 'Agile sprints delivered',
    icon: Boxes,
  },
];
