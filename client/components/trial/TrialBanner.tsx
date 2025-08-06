import React from "react";
import { usePlan } from "../../contexts/PlanContext";

interface TrialBannerProps {
  className?: string;
}

export default function TrialBanner({ className = "" }: TrialBannerProps) {
  const { user, getTrialDaysRemaining, isTrialExpired, upgradeUser } =
    usePlan();

  if (!user || user.plan === "unlimited") {
    return null;
  }

  const daysRemaining = getTrialDaysRemaining();
  const expired = isTrialExpired();

  if (expired) {
    return (
      <div className={`bg-red-600 border-l-4 border-red-700 p-4 ${className}`}>
        <div className="flex items-center justify-between">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg
                className="h-5 w-5 text-red-300"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-100">
                <strong>Trial Expired!</strong> Upgrade to SaintGPT Unlimited to
                continue using advanced features.
              </p>
            </div>
          </div>
          <button
            onClick={upgradeUser}
            className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
          >
            Upgrade Now - $17/mo
          </button>
        </div>
      </div>
    );
  }

  if (daysRemaining <= 3) {
    return (
      <div
        className={`bg-yellow-600 border-l-4 border-yellow-700 p-4 ${className}`}
      >
        <div className="flex items-center justify-between">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg
                className="h-5 w-5 text-yellow-300"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-yellow-100">
                <strong>Trial ending soon!</strong> You have {daysRemaining} day
                {daysRemaining !== 1 ? "s" : ""} left. Upgrade to keep using
                SaintVisionAI without interruption.
              </p>
            </div>
          </div>
          <button
            onClick={upgradeUser}
            className="bg-yellow-700 hover:bg-yellow-800 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
          >
            Upgrade - $17/mo
          </button>
        </div>
      </div>
    );
  }

  return null;
}
