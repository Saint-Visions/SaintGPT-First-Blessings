import React, { useState } from "react";
import { useAuth } from "@/hooks/use-auth";

interface ExportedDesignProps {
  onSignup?: () => void;
  onSuccess?: () => void;
}

export default function ExportedDesign({ onSignup, onSuccess }: ExportedDesignProps) {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { signIn, signInWithEmail } = useAuth();

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsLoading(true);
    try {
      await signInWithEmail(email);
      onSuccess?.();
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
        backgroundImage: "url('https://api.builder.io/api/v1/image/assets/TEMP/bd60cd585d4b5eefbf7562c8bdba38d990c9a1bb?width=3024')",
        backgroundColor: '#0F0F0F',
        zIndex: 1000
      }}
    >

      {/* ChatGPT Icon - Top Right */}
      <div className="absolute top-9 right-4 md:right-8 lg:right-12 z-[1030]">
        <div
          className="w-[41px] h-[41px] rounded-lg shadow-lg bg-cover bg-center"
          style={{
            backgroundImage: "url('https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2F81cc0199edc646c4859de5b5149be61b?format=webp&width=800')"
          }}
        />
      </div>

      {/* Main Login Container - Brought to Front */}
      <div className="absolute inset-0 flex items-center justify-center z-[1040]">
        <div className="w-full max-w-[352px] mx-auto px-4 sm:px-0">
        </div>
      </div>

    </div>
  );
}
