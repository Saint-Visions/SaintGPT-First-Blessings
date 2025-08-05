import { useState, useEffect } from "react";
import { Sidebar } from "@/components/ui/sidebar";
import { ChatArea } from "@/components/chat/chat-area";
import { AuthModal } from "@/components/auth/auth-modal";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

export default function Index() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0F0F0F]">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4">
            <img 
              src="https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2F1aac74aea2584ef19723875dc9b3a2e0?format=webp&width=64" 
              alt="SaintVisionAI" 
              className="w-full h-full animate-pulse"
            />
          </div>
          <h1 className="text-xl font-semibold text-[#FFF09C]">
            SaintVisionAI
          </h1>
          <p className="text-sm text-white/60 mt-2">
            Cookin' Knowledge
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthModal />;
  }

  return (
    <div className="h-screen bg-[#0F0F0F] text-white flex overflow-hidden">
      {/* Sidebar */}
      <div className={cn(
        "transition-all duration-300 ease-in-out",
        isSidebarOpen ? "w-[362px]" : "w-0"
      )}>
        <Sidebar 
          isOpen={isSidebarOpen} 
          onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        />
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        <ChatArea 
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          isSidebarOpen={isSidebarOpen}
        />
      </div>
    </div>
  );
}
