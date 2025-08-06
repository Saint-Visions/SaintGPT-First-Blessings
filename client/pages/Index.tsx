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

  // Debug: Add console log to see current screen
  console.log('Current screen:', currentScreen);

  return (
    <div className="app-container">
      {/* Only render the current screen - no switch statement to avoid issues */}
      {currentScreen === 'login' && (
        <ExportedDesign
          onSignup={() => setCurrentScreen('signup')}
          onSuccess={() => setCurrentScreen('landing')}
        />
      )}

      {currentScreen === 'signup' && (
        <SignupScreen
          onLogin={() => setCurrentScreen('login')}
          onSuccess={() => setCurrentScreen('landing')}
        />
      )}
      
      {currentScreen === 'landing' && (
        <LandingPage
          onStartChat={() => setCurrentScreen('chat')}
          onShowHistory={() => setCurrentScreen('history')}
          onShowPricing={() => setShowPricing(true)}
        />
      )}
      
      {currentScreen === 'chat' && (
        <ChatInterface 
          showHistory={false} 
          onShowHistory={() => setCurrentScreen('history')} 
          onShowPricing={() => setShowPricing(true)} 
        />
      )}
      
      {currentScreen === 'history' && (
        <ChatInterface 
          showHistory={true} 
          onHideHistory={() => setCurrentScreen('chat')} 
          onShowPricing={() => setShowPricing(true)} 
        />
      )}

      {/* Pricing Modal */}
      <PricingModal 
        isOpen={showPricing}
        onClose={() => setShowPricing(false)}
        onUpgrade={() => {
          setShowPricing(false);
          // Handle upgrade logic here
        }}
      />
    </div>
  );
}
