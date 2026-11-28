import * as dotenv from 'dotenv';

dotenv.config();

/** Базові утиліти з явними типами */
export function add(a: number, b: number): number {
  return a + b;
}

export function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export type NumberFormatOptions = {
  precision?: number;
  locale?: string;
};

export function formatNumber(value: number, options?: NumberFormatOptions): string {
  const precision = options?.precision ?? Number(process.env.APP_PRECISION ?? 2);
  return value.toFixed(precision);
}

export interface User {
  id: number;
  name: string;
}

export function groupBy<T>(items: T[], key: keyof T): Record<string, T[]> {
  return items.reduce(
    (groups, item) => {
      const group = String(item[key]);
      groups[group] = groups[group] ?? [];
      groups[group].push(item);
      return groups;
    },
    {} as Record<string, T[]>,
  );
}
