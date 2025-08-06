import React from "react";
import { useFeatureGate } from "../../contexts/PlanContext";

interface UsageLimitWarningProps {
  feature: "agent" | "voice";
  className?: string;
}

export default function UsageLimitWarning({
  feature,
  className = "",
}: UsageLimitWarningProps) {
  const { canUse, remainingUsage, plan, upgrade, isLimited } =
    useFeatureGate(feature);

  if (plan === "unlimited" || !isLimited) {
    return null;
  }

  const featureName = feature === "agent" ? "Azure Agent" : "Voice & Drag/Drop";
  const remaining = remainingUsage || 0;

  if (!canUse) {
    return (
      <div
        className={`bg-red-50 border border-red-200 rounded-lg p-4 ${className}`}
      >
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <svg
              className="h-5 w-5 text-red-400"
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
          <div className="ml-3 flex-1">
            <h3 className="text-sm font-medium text-red-800">
              {featureName} Limit Reached
            </h3>
            <div className="mt-2 text-sm text-red-700">
              <p>
                You've reached your free trial limit for{" "}
                {featureName.toLowerCase()}. Upgrade to SaintGPT Unlimited for
                unlimited access.
              </p>
            </div>
            <div className="mt-3">
              <button
                onClick={upgrade}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
              >
                Upgrade to Unlimited - $17/mo
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (remaining <= 5) {
    const isUrgent = remaining <= 2;
    const bgColor = isUrgent
      ? "bg-yellow-50 border-yellow-200"
      : "bg-blue-50 border-blue-200";
    const textColor = isUrgent ? "text-yellow-800" : "text-blue-800";
    const iconColor = isUrgent ? "text-yellow-400" : "text-blue-400";

    return (
      <div className={`${bgColor} border rounded-lg p-4 ${className}`}>
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <svg
              className={`h-5 w-5 ${iconColor}`}
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="ml-3 flex-1">
            <h3 className={`text-sm font-medium ${textColor}`}>
              {isUrgent ? "Almost out of" : "Limited"} {featureName} uses
            </h3>
            <div className={`mt-1 text-sm ${textColor.replace("800", "700")}`}>
              <p>
                You have {remaining} {featureName.toLowerCase()} use
                {remaining !== 1 ? "s" : ""} remaining in your free trial.
              </p>
            </div>
            <div className="mt-2">
              <button
                onClick={upgrade}
                className="text-sm font-medium text-blue-600 hover:text-blue-500 underline"
              >
                Upgrade for unlimited access →
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
