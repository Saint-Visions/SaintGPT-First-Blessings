import { useState, useEffect } from "react";
import { LoginScreen } from "@/components/auth/login-screen";
import { SignupScreen } from "@/components/auth/signup-screen";
import { LandingPage } from "@/components/chat/landing-page";
import { ChatInterface } from "@/components/chat/chat-interface";
import { useAuth } from "@/hooks/use-auth";

export default function Index() {
  const [currentScreen, setCurrentScreen] = useState<'login' | 'signup' | 'landing' | 'chat'>('login');
  const { user, isLoading } = useAuth();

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

  // If no user, show auth screens
  if (!user) {
    if (currentScreen === 'login') {
      return <LoginScreen onSwitchToSignup={() => setCurrentScreen('signup')} />;
    }
    if (currentScreen === 'signup') {
      return <SignupScreen onSwitchToLogin={() => setCurrentScreen('login')} />;
    }
  }

  // If user is logged in, show main app - start with landing page
  if (user && currentScreen === 'login') {
    setCurrentScreen('landing');
  }

  if (currentScreen === 'chat') {
    return <ChatInterface onBackToLanding={() => setCurrentScreen('landing')} />;
  }

  return <LandingPage onStartChat={() => setCurrentScreen('chat')} />;
}
