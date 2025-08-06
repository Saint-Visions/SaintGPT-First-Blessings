import React, { useState } from "react";
import { useAuth } from "@/hooks/use-auth";

export default function ExportedDesign() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { signIn, signInWithEmail } = useAuth();

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsLoading(true);
    try {
      await signInWithEmail(email);
    } catch (error) {
      console.error("Error signing in:", error);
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
    } catch (error) {
      console.error("Error signing in:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full h-screen bg-[#0F0F0F] relative overflow-hidden">
      {/* Main login container positioned exactly like your Figma design */}
      <div
        className="absolute"
        style={{ left: "580px", top: "209px", width: "352px" }}
      >
        {/* Saint-GPT Title */}
        <h1 className="text-[#FFF09C] text-[39px] font-bold leading-[46.8px] font-['Helvetica'] mb-[91px]">
          Saint-GPT
        </h1>

        {/* Email Input */}
        <form onSubmit={handleEmailSubmit}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            required
            disabled={isLoading}
            className="w-[352px] h-[52px] px-4 py-[13px] mb-[81px] bg-transparent border border-white rounded text-white text-[20px] font-['Helvetica'] placeholder:text-white/70 outline-none focus:border-[#FFF09C] transition-colors"
          />

          {/* Continue Button */}
          <button
            type="submit"
            disabled={isLoading || !email.trim()}
            className="w-[352px] h-[52px] bg-[#128455] text-white text-[20px] font-['Helvetica'] rounded hover:bg-[#0f6d46] transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-[68px]"
          >
            {isLoading ? "Sending..." : "Continue"}
          </button>
        </form>

        {/* Sign up link */}
        <div className="flex items-center gap-[14px] mb-[45px]">
          <span className="text-white text-[13px] font-['Allerta'] leading-[15.6px]">
            Don't have an account?
          </span>
          <button className="text-[#128455] text-[13px] font-['Allerta'] leading-[15.6px] hover:underline">
            Sign up
          </button>
        </div>

        {/* OR Separator */}
        <div className="relative flex items-center justify-center mb-[54px] h-[38px]">
          <div className="absolute inset-0 flex items-center">
            <div className="w-[150px] h-0 border-t border-[#03A9F4]"></div>
            <div className="flex-1"></div>
            <div className="w-[150px] h-0 border-t border-[#03A9F4]"></div>
          </div>
          <div className="relative bg-[#0F0F0F] px-4 text-[#03A9F4] text-[16px] font-['Helvetica'] leading-[19.2px]">
            OR
          </div>
        </div>

        {/* OAuth Buttons */}
        <div className="space-y-[8px]">
          {/* Google Sign In */}
          <button
            onClick={() => handleOAuthSignIn("google")}
            disabled={isLoading}
            className="w-[352px] h-[52px] flex items-center gap-3 px-[10px] py-2 border border-[#ACACB1] rounded hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="w-9 h-9 relative overflow-hidden">
              <div className="w-[30px] h-[30px] absolute left-[3px] top-[3px] bg-[#FFC107]"></div>
              <div className="w-[23.48px] h-[11.63px] absolute left-[4.73px] top-[3px] bg-[#FF3D00]"></div>
              <div className="w-[23.41px] h-[11.96px] absolute left-[4.65px] top-[21.04px] bg-[#4CAF50]"></div>
              <div className="w-[15px] h-[14.12px] absolute left-[18px] top-[15px] bg-[#1976D2]"></div>
            </div>
            <span className="text-white text-[16px] font-['Helvetica'] leading-[19.2px]">
              Continue with Google
            </span>
          </button>

          {/* Microsoft Sign In */}
          <button
            onClick={() => handleOAuthSignIn("microsoft")}
            disabled={isLoading}
            className="w-[352px] h-[52px] flex items-center gap-3 px-[10px] py-2 border border-[#ACACB1] rounded hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="w-9 h-9 relative overflow-hidden">
              <div className="w-3 h-3 absolute left-[16.5px] top-[16.5px] bg-[#FF5722] transform rotate-180 origin-top-left"></div>
              <div className="w-3 h-3 absolute left-[31.5px] top-[16.5px] bg-[#4CAF50] transform rotate-180 origin-top-left"></div>
              <div className="w-3 h-3 absolute left-[31.5px] top-[31.5px] bg-[#FFC107] transform rotate-180 origin-top-left"></div>
              <div className="w-3 h-3 absolute left-[16.5px] top-[31.5px] bg-[#03A9F4] transform rotate-180 origin-top-left"></div>
            </div>
            <span className="text-white text-[16px] font-['Helvetica'] leading-[19.2px]">
              Continue with Microsoft Account
            </span>
          </button>

          {/* Apple Sign In */}
          <button
            onClick={() => handleOAuthSignIn("apple")}
            disabled={isLoading}
            className="w-[352px] h-[52px] flex items-center gap-3 px-[10px] py-2 border border-[#ACACB1] rounded hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="w-9 h-9 relative overflow-hidden">
              <div className="w-[28.46px] h-[33.12px] absolute left-[3.6px] top-[0.72px] bg-black"></div>
            </div>
            <span className="text-white text-[16px] font-['Helvetica'] leading-[19.2px]">
              Continue with Apple
            </span>
          </button>
        </div>
      </div>

      {/* SaintVisionAI Logo - positioned like in your design */}
      <div className="absolute left-[735px] top-[36px]">
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2F81cc0199edc646c4859de5b5149be61b?format=webp&width=800"
          alt="SaintVisionAI"
          className="w-[41px] h-[41px] rounded-[10px] shadow-lg"
        />
      </div>
    </div>
  );
}
