import React, { useState } from 'react';
import ExportedDesign from '@/components/builder/exported-design';
import SignupScreen from '@/components/auth/signup-screen';
import LandingPage from '@/components/chat/landing-page';
import ChatInterface from '@/components/chat/chat-interface';
import PricingModal from '@/components/ui/pricing-modal';

type Screen = 'login' | 'signup' | 'landing' | 'chat' | 'history';

export default function Index() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [showPricing, setShowPricing] = useState(false);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return <ExportedDesign onSignup={() => setCurrentScreen('signup')} onSuccess={() => setCurrentScreen('landing')} />;
      case 'signup':
        return <SignupScreen onLogin={() => setCurrentScreen('login')} onSuccess={() => setCurrentScreen('landing')} />;
      case 'landing':
        return <LandingPage onStartChat={() => setCurrentScreen('chat')} onShowHistory={() => setCurrentScreen('history')} />;
      case 'chat':
        return <ChatInterface showHistory={false} onShowHistory={() => setCurrentScreen('history')} onShowPricing={() => setShowPricing(true)} />;
      case 'history':
        return <ChatInterface showHistory={true} onHideHistory={() => setCurrentScreen('chat')} onShowPricing={() => setShowPricing(true)} />;
      default:
        return <ExportedDesign onSignup={() => setCurrentScreen('signup')} onSuccess={() => setCurrentScreen('landing')} />;
    }
  };

  return (
    <>
      {renderScreen()}
      <PricingModal 
        isOpen={showPricing}
        onClose={() => setShowPricing(false)}
        onUpgrade={() => {
          setShowPricing(false);
          // Handle upgrade logic here
        }}
      />
    </>
  );
}
