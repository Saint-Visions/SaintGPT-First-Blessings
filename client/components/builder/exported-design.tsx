import React, { useState } from "react";
import { useAuth } from "@/hooks/use-auth";

interface ExportedDesignProps {
  onSignup?: () => void;
  onSuccess?: () => void;
}

export default function ExportedDesign({
  onSignup,
  onSuccess,
}: ExportedDesignProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { signIn, signInWithEmailAndPassword } = useAuth();

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;

    setIsLoading(true);
    setError("");
    try {
      await signInWithEmailAndPassword(email, password);
      onSuccess?.();
    } catch (error) {
      console.error("Error signing in:", error);
      setError(error instanceof Error ? error.message : "Invalid credentials");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOAuthSignIn = async (
    provider: "google" | "microsoft" | "apple",
  ) => {
    setIsLoading(true);
    try {
      await signIn(provider);
      onSuccess?.();
    } catch (error) {
      console.error("Error signing in:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      key="login-screen" // Force unique render
      className="fixed inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2Fa0900465cd414dccb40368dd6010d112?format=webp&width=800')",
        backgroundColor: "#0F0F0F",
        zIndex: 1000,
      }}
    >
      {/* ChatGPT Icon - Top Right */}
      <div className="absolute top-9 right-4 md:right-8 lg:right-12 z-[1030]">
        <div
          className="w-[41px] h-[41px] rounded-lg shadow-lg bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2F81cc0199edc646c4859de5b5149be61b?format=webp&width=800')",
          }}
        />
      </div>

      {/* Main Login Container - Brought to Front */}
      <div className="absolute inset-0 flex items-center justify-center z-[1040]">
        <div className="w-full max-w-[352px] mx-auto px-4 sm:px-0">
          {/* SaintVisionAI Title */}
          <div className="text-center mb-6 md:mb-8">
            <h1 className="text-[#FFF09C] text-[32px] sm:text-[39px] font-bold leading-[1.2] font-['Helvetica']">
              SaintVisionAI
            </h1>
            <p className="text-[rgba(255,240,156,0.66)] text-[16px] font-['Helvetica'] mt-2">
              Enterprise Intelligence Platform
            </p>
          </div>

          {/* Email Form */}
          <form onSubmit={handleEmailSubmit} className="space-y-6 md:space-y-8">
            {/* Email Input */}
            <div className="w-full">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enterprise email address"
                required
                disabled={isLoading}
                className="w-full h-[52px] px-4 py-[13px] bg-transparent border border-white rounded text-white text-[20px] font-['Helvetica'] placeholder:text-white/80 outline-none focus:border-[#FFF09C] transition-colors"
              />
            </div>

            {/* Password Input */}
            <div className="w-full">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enterprise password"
                required
                disabled={isLoading}
                className="w-full h-[52px] px-4 py-[13px] bg-transparent border border-white rounded text-white text-[20px] font-['Helvetica'] placeholder:text-white/80 outline-none focus:border-[#FFF09C] transition-colors"
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="w-full p-3 bg-red-600/20 border border-red-500 rounded">
                <p className="text-red-300 text-sm">{error}</p>
              </div>
            )}

            {/* Continue Button */}
            <button
              type="submit"
              disabled={isLoading || !email.trim() || !password.trim()}
              className="w-full h-[52px] bg-[#128455] text-white text-[20px] font-['Helvetica'] rounded hover:bg-[#0f6d46] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Authenticating..." : "Access Platform"}
            </button>
          </form>

          {/* Sign up link */}
          <div className="flex items-center justify-center gap-[14px] mt-6 md:mt-8">
            <span className="text-white text-[13px] font-['Allerta'] leading-[1.2]">
              Need enterprise access?
            </span>
            <button
              onClick={onSignup}
              className="text-[#128455] text-[13px] font-['Allerta'] leading-[1.2] hover:underline"
            >
              Request Access
            </button>
          </div>

          {/* OR Separator */}
          <div className="relative flex items-center justify-center my-8 md:my-10">
            <div className="absolute inset-0 flex items-center">
              <div className="flex-1 border-t border-[#03A9F4]"></div>
              <div className="flex-1 border-t border-[#03A9F4]"></div>
            </div>
            <div className="relative bg-black/70 px-4 text-[#03A9F4] text-[16px] font-['Helvetica'] leading-[1.2] rounded">
              OR
            </div>
          </div>

          {/* OAuth Buttons */}
          <div className="space-y-2">
            {/* Google Sign In */}
            <button
              onClick={() => handleOAuthSignIn("google")}
              disabled={isLoading}
              className="w-full h-[52px] flex items-center gap-3 px-[10px] py-2 border border-[#ACACB1] rounded hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg
                className="w-9 h-9 flex-shrink-0"
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M32.7083 15.0623H31.5V15H18V21H26.4773C25.2405 24.4928 21.9172 27 18 27C13.0297 27 9 22.9702 9 18C9 13.0297 13.0297 9 18 9C20.2943 9 22.3815 9.8655 23.9708 11.2792L28.2135 7.0365C25.5345 4.53975 21.951 3 18 3C9.71625 3 3 9.71625 3 18C3 26.2838 9.71625 33 18 33C26.2838 33 33 26.2838 33 18C33 16.9943 32.8965 16.0125 32.7083 15.0623Z"
                  fill="#FFC107"
                />
                <path
                  d="M4.72949 11.0182L9.65774 14.6325C10.9912 11.331 14.2207 9 18 9C20.2942 9 22.3815 9.8655 23.9707 11.2792L28.2135 7.0365C25.5345 4.53975 21.951 3 18 3C12.2385 3 7.24199 6.25275 4.72949 11.0182Z"
                  fill="#FF3D00"
                />
                <path
                  d="M18 33C21.8745 33 25.395 31.5173 28.0567 29.106L23.4142 25.1775C21.9082 26.3183 20.0362 27 18 27C14.0985 27 10.7857 24.5123 9.53774 21.0405L4.64624 24.8093C7.12874 29.667 12.1702 33 18 33Z"
                  fill="#4CAF50"
                />
                <path
                  d="M32.7083 15.0623H31.5V15H18V21H26.4773C25.8833 22.6778 24.804 24.1245 23.412 25.1782L23.4142 25.1768L28.0568 29.1052C27.7283 29.4037 33 25.5 33 18C33 16.9943 32.8965 16.0125 32.7083 15.0623Z"
                  fill="#1976D2"
                />
              </svg>
              <span className="text-white text-[16px] font-['Helvetica'] leading-[1.2]">
                Enterprise SSO with Google
              </span>
            </button>

            {/* Microsoft Sign In */}
            <button
              onClick={() => handleOAuthSignIn("microsoft")}
              disabled={isLoading}
              className="w-full h-[52px] flex items-center gap-3 px-[10px] py-2 border border-[#ACACB1] rounded hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg
                className="w-9 h-9 flex-shrink-0"
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16.5 16.5H4.5L4.5 4.5L16.5 4.5V16.5Z"
                  fill="#FF5722"
                />
                <path d="M31.5 16.5H19.5V4.5L31.5 4.5V16.5Z" fill="#4CAF50" />
                <path d="M31.5 31.5H19.5V19.5H31.5V31.5Z" fill="#FFC107" />
                <path d="M16.5 31.5H4.5L4.5 19.5H16.5V31.5Z" fill="#03A9F4" />
              </svg>
              <span className="text-white text-[16px] font-['Helvetica'] leading-[1.2]">
                Enterprise SSO with Microsoft
              </span>
            </button>

            {/* Apple Sign In */}
            <button
              onClick={() => handleOAuthSignIn("apple")}
              disabled={isLoading}
              className="w-full h-[52px] flex items-center gap-3 px-[10px] py-2 border border-[#ACACB1] rounded hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg
                className="w-9 h-9 flex-shrink-0"
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M32.0597 25.02C31.2835 26.744 30.9094 27.5147 29.911 29.0362C28.5132 31.1625 26.5416 33.8175 24.106 33.8343C21.9375 33.854 21.3778 32.4197 18.4332 32.445C15.4913 32.459 14.8782 33.8625 12.7069 33.84C10.2685 33.8175 8.40378 31.4268 7.00597 29.3034C3.09659 23.3493 2.68316 16.3687 5.09909 12.6562C6.80909 10.0237 9.51191 8.47685 12.0516 8.47685C14.6391 8.47685 16.2647 9.89716 18.4022 9.89716C20.4778 9.89716 21.7407 8.47403 24.7332 8.47403C26.9944 8.47403 29.385 9.70591 31.095 11.8322C25.5038 14.8978 26.4122 22.8825 32.0597 25.02ZM22.4607 6.09747C23.5491 4.69966 24.376 2.7281 24.075 0.719971C22.3003 0.840908 20.2247 1.97435 19.0125 3.44247C17.9128 4.78122 17.0016 6.76685 17.356 8.68778C19.2938 8.74966 21.2991 7.59372 22.4607 6.09747Z"
                  fill="white"
                />
              </svg>
              <span className="text-white text-[16px] font-['Helvetica'] leading-[1.2]">
                Enterprise SSO with Apple
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
