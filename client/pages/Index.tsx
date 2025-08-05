import { useState, useEffect } from "react";
import ExportedDesign from "@/components/builder/exported-design";
import TestComponent from "@/components/test-component";
import { useAuth } from "@/hooks/use-auth";

export default function Index() {
  const { user, isLoading, signIn, signInWithEmail } = useAuth();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Show loading with your exact design
  if (isLoading) {
    return (
      <div className="w-full h-screen bg-[#0F0F0F] flex items-center justify-center">
        <div className="text-center">
          <img
            className="w-[52px] h-[53px] mx-auto mb-4 rounded-[10px]"
            src="https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2F1aac74aea2584ef19723875dc9b3a2e0?format=webp&width=104"
            alt="SaintVisionAI"
          />
          <div className="text-[20px] font-normal text-white font-['Inter']">SaintVisionAI-SaintGPT</div>
          <div className="text-[14px] font-normal text-[#FFF09C] font-['Karma'] opacity-66">Cookin' Knowledge</div>
        </div>
      </div>
    );
  }

  // If user is logged in, show success or redirect to app
  if (user) {
    return (
      <div className="min-h-screen bg-[#0F0F0F] flex items-center justify-center">
        <div className="text-center">
          <img
            className="w-[100px] h-[100px] mx-auto mb-6 rounded-[10px]"
            src="https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2F1aac74aea2584ef19723875dc9b3a2e0?format=webp&width=200"
            alt="SaintVisionAI"
          />
          <div className="text-[32px] font-bold text-[#FFF09C] font-['Helvetica'] mb-4">Welcome to SaintGPT!</div>
          <div className="text-[18px] font-normal text-white font-['Inter'] mb-2">Hello, {user.name || user.email}!</div>
          <div className="text-[14px] font-normal text-[#FFF09C] font-['Karma'] opacity-66 mb-8">Ready to start cooking knowledge?</div>
          <button
            onClick={() => window.location.href = '/chat'}
            className="px-8 py-3 bg-[#128455] text-white rounded-lg font-['Helvetica'] text-[16px] hover:bg-[#0f6d46] transition-colors"
          >
            Start Chatting
          </button>
        </div>
      </div>
    );
  }

  // Show test component first to verify React is working
  return <TestComponent />;
}
