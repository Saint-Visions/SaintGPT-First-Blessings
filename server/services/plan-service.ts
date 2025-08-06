import { User, PLAN_LIMITS, TRIAL_DURATION_DAYS } from "../../shared/types";

export class PlanService {
  private supabase: any; // Replace with actual Supabase client type

  constructor(supabaseClient: any) {
    this.supabase = supabaseClient;
  }

  /**
   * Check if user has access to a specific feature
   */
  async checkFeatureAccess(
    userEmail: string,
    feature: "agent" | "voice" | "plugins" | "files" | "search",
  ): Promise<{
    allowed: boolean;
    reason?: string;
    plan: string;
    remainingUsage?: number;
  }> {
    const { data: user, error } = await this.supabase
      .from("users")
      .select("*")
      .eq("email", userEmail)
      .single();

    if (error || !user) {
      return { allowed: false, reason: "User not found", plan: "free" };
    }

    const planLimits = PLAN_LIMITS[user.plan as "free" | "unlimited"];
    const now = new Date();
    const trialEndsAt = new Date(user.trial_ends_at);

    // Check trial expiration for free users
    if (user.plan === "free" && trialEndsAt < now) {
      return { allowed: false, reason: "Trial expired", plan: user.plan };
    }

    // Feature-specific checks
    switch (feature) {
      case "agent":
        if (user.plan === "free") {
          const remaining = planLimits.agentTokenLimit - user.agent_tokens_used;
          if (remaining <= 0) {
            return {
              allowed: false,
              reason: "Agent token limit exceeded",
              plan: user.plan,
            };
          }
          return { allowed: true, plan: user.plan, remainingUsage: remaining };
        }
        return { allowed: true, plan: user.plan };

      case "voice":
        if (user.plan === "free") {
          const remaining = planLimits.voiceUsageLimit - user.voice_usage_count;
          if (remaining <= 0) {
            return {
              allowed: false,
              reason: "Voice usage limit exceeded",
              plan: user.plan,
            };
          }
          return { allowed: true, plan: user.plan, remainingUsage: remaining };
        }
        return { allowed: true, plan: user.plan };

      case "plugins":
        return {
          allowed: planLimits.hasPlugins,
          reason: planLimits.hasPlugins
            ? undefined
            : "Upgrade required for plugins",
          plan: user.plan,
        };

      case "files":
        return {
          allowed: planLimits.hasUnlimitedFiles,
          reason: planLimits.hasUnlimitedFiles
            ? undefined
            : "Upgrade required for unlimited files",
          plan: user.plan,
        };

      case "search":
        return {
          allowed: planLimits.hasEnhancedSearch,
          reason: planLimits.hasEnhancedSearch
            ? undefined
            : "Basic search only on free plan",
          plan: user.plan,
        };

      default:
        return { allowed: false, reason: "Unknown feature", plan: user.plan };
    }
  }

  /**
   * Increment usage counter for a specific feature
   */
  async incrementUsage(
    userEmail: string,
    feature: "agent" | "voice",
    amount: number = 1,
  ): Promise<void> {
    const { error } = await this.supabase.rpc("increment_usage", {
      user_email: userEmail,
      event_type: feature === "agent" ? "agent_call" : "voice_usage",
      amount,
    });

    if (error) {
      console.error("Error incrementing usage:", error);
      throw new Error("Failed to update usage counter");
    }
  }

  /**
   * Create a new user with free plan
   */
  async createUser(email: string, id?: string): Promise<User> {
    const now = new Date();
    const trialEnd = new Date(
      now.getTime() + TRIAL_DURATION_DAYS * 24 * 60 * 60 * 1000,
    );

    const userData = {
      email,
      plan: "free",
      trial_ends_at: trialEnd.toISOString(),
      agent_tokens_used: 0,
      voice_usage_count: 0,
      ...(id && { id }),
    };

    const { data, error } = await this.supabase
      .from("users")
      .insert([userData])
      .select()
      .single();

    if (error) {
      console.error("Error creating user:", error);
      throw new Error("Failed to create user");
    }

    return data;
  }

  /**
   * Upgrade user to unlimited plan
   */
  async upgradeUser(
    userEmail: string,
    stripeCustomerId: string,
  ): Promise<void> {
    const { error } = await this.supabase
      .from("users")
      .update({
        plan: "unlimited",
        stripe_customer_id: stripeCustomerId,
      })
      .eq("email", userEmail);

    if (error) {
      console.error("Error upgrading user:", error);
      throw new Error("Failed to upgrade user");
    }
  }

  /**
   * Downgrade user back to free plan (for failed payments, etc.)
   */
  async downgradeUser(userEmail: string): Promise<void> {
    const now = new Date();
    const newTrialEnd = new Date(
      now.getTime() + TRIAL_DURATION_DAYS * 24 * 60 * 60 * 1000,
    );

    const { error } = await this.supabase
      .from("users")
      .update({
        plan: "free",
        trial_ends_at: newTrialEnd.toISOString(),
        agent_tokens_used: 0, // Reset counters
        voice_usage_count: 0,
      })
      .eq("email", userEmail);

    if (error) {
      console.error("Error downgrading user:", error);
      throw new Error("Failed to downgrade user");
    }
  }

  /**
   * Get user by email
   */
  async getUser(email: string): Promise<User | null> {
    const { data, error } = await this.supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return null; // User not found
      }
      console.error("Error fetching user:", error);
      throw new Error("Failed to fetch user");
    }

    return data;
  }

  /**
   * Check if user's trial is about to expire (for notifications)
   */
  async getUsersWithExpiringTrials(
    daysBeforeExpiry: number = 1,
  ): Promise<User[]> {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() + daysBeforeExpiry);

    const { data, error } = await this.supabase
      .from("users")
      .select("*")
      .eq("plan", "free")
      .lt("trial_ends_at", cutoffDate.toISOString())
      .gt("trial_ends_at", new Date().toISOString());

    if (error) {
      console.error("Error fetching expiring trials:", error);
      throw new Error("Failed to fetch expiring trials");
    }

    return data || [];
  }
}
