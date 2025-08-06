import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { User, PLAN_LIMITS } from "../../shared/types";

interface PlanContextType {
  user: User | null;
  loading: boolean;
  canUseFeature: (
    feature: "agent" | "voice" | "plugins" | "files" | "search",
  ) => boolean;
  getRemainingUsage: (feature: "agent" | "voice") => number;
  getTrialDaysRemaining: () => number;
  isTrialExpired: () => boolean;
  refreshUser: () => Promise<void>;
  upgradeUser: () => Promise<void>;
}

const PlanContext = createContext<PlanContextType | undefined>(undefined);

interface PlanProviderProps {
  children: ReactNode;
}

export function PlanProvider({ children }: PlanProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    try {
      // Replace with your actual user fetching logic
      const userEmail = localStorage.getItem("userEmail"); // Temporary - use your auth system
      if (!userEmail) {
        setUser(null);
        return;
      }

      const response = await fetch(`/api/user/${userEmail}`);
      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error("Error fetching user:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const canUseFeature = (
    feature: "agent" | "voice" | "plugins" | "files" | "search",
  ): boolean => {
    if (!user) return false;

    const planLimits = PLAN_LIMITS[user.plan];
    const now = new Date();
    const trialEndsAt = new Date(user.trial_ends_at || 0);

    // Check trial expiration for free users
    if (user.plan === "free" && trialEndsAt < now) {
      return false;
    }

    switch (feature) {
      case "agent":
        if (user.plan === "free") {
          return user.agent_tokens_used < planLimits.agentTokenLimit;
        }
        return true;

      case "voice":
        if (user.plan === "free") {
          return user.voice_usage_count < planLimits.voiceUsageLimit;
        }
        return true;

      case "plugins":
        return planLimits.hasPlugins;

      case "files":
        return planLimits.hasUnlimitedFiles;

      case "search":
        return planLimits.hasEnhancedSearch;

      default:
        return false;
    }
  };

  const getRemainingUsage = (feature: "agent" | "voice"): number => {
    if (!user || user.plan === "unlimited") return -1; // Unlimited

    const planLimits = PLAN_LIMITS[user.plan];

    switch (feature) {
      case "agent":
        return Math.max(0, planLimits.agentTokenLimit - user.agent_tokens_used);
      case "voice":
        return Math.max(0, planLimits.voiceUsageLimit - user.voice_usage_count);
      default:
        return 0;
    }
  };

  const getTrialDaysRemaining = (): number => {
    if (!user || user.plan === "unlimited") return 0;

    const trialEndsAt = new Date(user.trial_ends_at || 0);
    const now = new Date();
    const daysRemaining = Math.ceil(
      (trialEndsAt.getTime() - now.getTime()) / (1000 * 60 * 60 * 24),
    );

    return Math.max(0, daysRemaining);
  };

  const isTrialExpired = (): boolean => {
    if (!user || user.plan === "unlimited") return false;

    const trialEndsAt = new Date(user.trial_ends_at || 0);
    const now = new Date();

    return trialEndsAt < now;
  };

  const refreshUser = async () => {
    setLoading(true);
    await fetchUser();
  };

  const upgradeUser = async () => {
    try {
      const userEmail = localStorage.getItem("userEmail"); // Replace with your auth system
      const response = await fetch("/api/billing/create-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userEmail,
          successUrl: `${window.location.origin}/success`,
          cancelUrl: `${window.location.origin}/pricing`,
        }),
      });

      const { url } = await response.json();
      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error("Error creating checkout session:", error);
      alert("Failed to start upgrade process. Please try again.");
    }
  };

  const value: PlanContextType = {
    user,
    loading,
    canUseFeature,
    getRemainingUsage,
    getTrialDaysRemaining,
    isTrialExpired,
    refreshUser,
    upgradeUser,
  };

  return <PlanContext.Provider value={value}>{children}</PlanContext.Provider>;
}

export function usePlan() {
  const context = useContext(PlanContext);
  if (context === undefined) {
    throw new Error("usePlan must be used within a PlanProvider");
  }
  return context;
}

// Hook for feature-specific gating
export function useFeatureGate(
  feature: "agent" | "voice" | "plugins" | "files" | "search",
) {
  const { canUseFeature, getRemainingUsage, upgradeUser, user } = usePlan();

  return {
    canUse: canUseFeature(feature),
    remainingUsage: ["agent", "voice"].includes(feature)
      ? getRemainingUsage(feature as "agent" | "voice")
      : undefined,
    plan: user?.plan || "free",
    upgrade: upgradeUser,
    isLimited: user?.plan === "free",
  };
}
