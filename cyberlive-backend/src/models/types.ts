export enum Plan {
  FREE = 'free',
  PRO = 'pro',
  PREMIUM = 'premium',
}

export interface User {
  id: string;
  email: string;
  name: string;
  plan: Plan;
  scans_used_today: number;
  last_reset_date: string; // ISO date string
}

export const PLAN_LIMITS: Record<Plan, number> = {
  [Plan.FREE]: 3,
  [Plan.PRO]: 25,
  [Plan.PREMIUM]: Infinity,
};

export const PLAN_PRICES: Record<Plan, number> = {
  [Plan.FREE]: 0,
  [Plan.PRO]: 3500,
  [Plan.PREMIUM]: 5000,
};
