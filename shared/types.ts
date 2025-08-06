export interface User {
  id: string;
  email: string;
  plan: "free" | "unlimited";
  stripe_customer_id?: string;
  trial_ends_at?: string; // ISO timestamp
  agent_tokens_used: number;
  voice_usage_count: number;
  created_at: string; // ISO timestamp
}

export interface PlanLimits {
  agentTokenLimit: number;
  voiceUsageLimit: number;
  hasPlugins: boolean;
  hasUnlimitedFiles: boolean;
  hasEnhancedSearch: boolean;
  modelAccess: "basic" | "full";
}

export const PLAN_LIMITS: Record<"free" | "unlimited", PlanLimits> = {
  free: {
    agentTokenLimit: 20,
    voiceUsageLimit: 10,
    hasPlugins: false,
    hasUnlimitedFiles: false,
    hasEnhancedSearch: false,
    modelAccess: "basic",
  },
  unlimited: {
    agentTokenLimit: -1, // unlimited
    voiceUsageLimit: -1, // unlimited
    hasPlugins: true,
    hasUnlimitedFiles: true,
    hasEnhancedSearch: true,
    modelAccess: "full",
  },
};

export const TRIAL_DURATION_DAYS = 7;
export const STRIPE_PRICE_IDS = {
  free: "price_1RsblIFZsXxBWnjQMMw18RI5",
  unlimited: "price_1RsabJFZsXxBWnjQ88YSpfqg",
};
