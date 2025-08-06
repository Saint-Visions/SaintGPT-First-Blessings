import { Request, Response, NextFunction } from "express";
import { PlanService } from "../services/plan-service";

// Extend Request type to include user info
declare global {
  namespace Express {
    interface Request {
      user?: {
        email: string;
        id: string;
      };
      supabase?: any;
    }
  }
}

/**
 * Middleware to check if user has access to a specific feature
 */
export function requireFeatureAccess(
  feature: "agent" | "voice" | "plugins" | "files" | "search",
) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user?.email) {
        return res.status(401).json({
          error: "Unauthorized",
          message: "User authentication required",
        });
      }

      const planService = new PlanService(req.supabase);
      const accessCheck = await planService.checkFeatureAccess(
        req.user.email,
        feature,
      );

      if (!accessCheck.allowed) {
        return res.status(403).json({
          error: "Feature access denied",
          message: accessCheck.reason,
          plan: accessCheck.plan,
          feature,
          upgradeRequired: accessCheck.plan === "free",
        });
      }

      // Add remaining usage info to request for rate limiting
      req.remainingUsage = accessCheck.remainingUsage;
      next();
    } catch (error) {
      console.error("Error checking feature access:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  };
}

/**
 * Middleware to increment usage after successful API call
 */
export function trackUsage(feature: "agent" | "voice", amount: number = 1) {
  return async (req: Request, res: Response, next: NextFunction) => {
    // Store original res.json to intercept successful responses
    const originalJson = res.json;

    res.json = function (body) {
      // Only track usage on successful responses (2xx status codes)
      if (res.statusCode >= 200 && res.statusCode < 300) {
        const planService = new PlanService(req.supabase);
        planService
          .incrementUsage(req.user!.email, feature, amount)
          .catch((err) => {
            console.error("Error tracking usage:", err);
          });
      }

      return originalJson.call(this, body);
    };

    next();
  };
}

/**
 * Middleware to check trial status and add headers
 */
export function addTrialHeaders() {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user?.email) {
        return next();
      }

      const planService = new PlanService(req.supabase);
      const user = await planService.getUser(req.user.email);

      if (user) {
        res.setHeader("X-User-Plan", user.plan);

        if (user.plan === "free") {
          const trialEndsAt = new Date(user.trial_ends_at || 0);
          const now = new Date();
          const daysRemaining = Math.ceil(
            (trialEndsAt.getTime() - now.getTime()) / (1000 * 60 * 60 * 24),
          );

          res.setHeader(
            "X-Trial-Days-Remaining",
            Math.max(0, daysRemaining).toString(),
          );
          res.setHeader("X-Trial-Ends-At", user.trial_ends_at || "");
          res.setHeader(
            "X-Agent-Tokens-Used",
            user.agent_tokens_used.toString(),
          );
          res.setHeader(
            "X-Voice-Usage-Count",
            user.voice_usage_count.toString(),
          );
        }
      }

      next();
    } catch (error) {
      console.error("Error adding trial headers:", error);
      next(); // Continue even if this fails
    }
  };
}

/**
 * Express error handler for plan-related errors
 */
export function planErrorHandler(
  error: any,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (error.code === "PLAN_LIMIT_EXCEEDED") {
    return res.status(402).json({
      error: "Payment Required",
      message: error.message,
      plan: error.plan,
      feature: error.feature,
      upgradeUrl: `/api/billing/create-checkout-session`,
    });
  }

  if (error.code === "TRIAL_EXPIRED") {
    return res.status(402).json({
      error: "Trial Expired",
      message:
        "Your free trial has expired. Please upgrade to continue using this feature.",
      upgradeUrl: `/api/billing/create-checkout-session`,
    });
  }

  next(error);
}

/**
 * Helper function to create plan-aware error
 */
export function createPlanError(
  code: string,
  message: string,
  plan: string,
  feature?: string,
) {
  const error = new Error(message) as any;
  error.code = code;
  error.plan = plan;
  error.feature = feature;
  return error;
}
