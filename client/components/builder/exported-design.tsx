import React, { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';

export default function ExportedDesign() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signIn, signInWithEmail } = useAuth();

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    
    setIsLoading(true);
    try {
      await signInWithEmail(email);
    } catch (error) {
      console.error('Error signing in:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOAuthSignIn = async (provider: 'google' | 'microsoft' | 'apple') => {
    setIsLoading(true);
    try {
      await signIn(provider);
    } catch (error) {
      console.error('Error signing in:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#0F0F0F] p-4">
      <div 
        className="relative w-full max-w-[1512px] aspect-[1512/982] bg-cover bg-center border border-[#FFF09C66] rounded-lg overflow-hidden"
        style={{
          backgroundImage: "url('https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2F531d109ac8d04acaafa185dbc8d3f1a0?format=webp&width=1600')"
        }}
      >
        {/* Content overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-full max-w-md mx-auto">
            
            {/* SaintVisionAI Logo */}
            <div className="absolute -top-32 left-1/2 transform -translate-x-1/2">
              <img 
                src="https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2F1aac74aea2584ef19723875dc9b3a2e0?format=webp&width=82" 
                alt="SaintVisionAI" 
                className="w-12 h-12 rounded-lg shadow-lg"
              />
            </div>

            {/* Title */}
            <div className="text-center mb-12">
              <h1 className="text-[#FFF09C] text-4xl lg:text-5xl font-bold font-['Helvetica'] mb-4">
                Saint-GPT
              </h1>
            </div>

            {/* Authentication Form */}
            <div className="space-y-6">
              <form onSubmit={handleEmailSubmit} className="space-y-4">
                {/* Email Input */}
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full h-14 px-4 bg-transparent border border-white rounded text-white text-lg font-['Helvetica'] placeholder:text-white/80 outline-none focus:border-[#FFF09C] transition-colors"
                    required
                    disabled={isLoading}
                  />
                </div>

                {/* Continue Button */}
                <button 
                  type="submit"
                  disabled={isLoading || !email.trim()}
                  className="w-full h-14 bg-[#128455] text-white text-lg font-['Helvetica'] rounded hover:bg-[#0f6d46] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Sending...' : 'Continue'}
                </button>
              </form>

              {/* Sign up link */}
              <div className="text-center">
                <span className="text-white text-sm font-['Allerta']">
                  Don't have an account?{' '}
                </span>
                <button className="text-[#128455] text-sm font-['Allerta'] hover:underline">
                  Sign up
                </button>
              </div>

              {/* OR Separator */}
              <div className="relative flex items-center justify-center my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#03A9F4]"></div>
                </div>
                <div className="relative bg-transparent px-4 text-[#03A9F4] text-base font-['Helvetica']">
                  OR
                </div>
              </div>

              {/* OAuth Buttons */}
              <div className="space-y-3">
                {/* Google Sign In */}
                <button 
                  onClick={() => handleOAuthSignIn('google')}
                  disabled={isLoading}
                  className="w-full h-14 flex items-center justify-center gap-3 border border-[#ACACB1] rounded hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span className="text-white text-base font-['Helvetica']">
                    Continue with Google
                  </span>
                </button>

                {/* Microsoft Sign In */}
                <button 
                  onClick={() => handleOAuthSignIn('microsoft')}
                  disabled={isLoading}
                  className="w-full h-14 flex items-center justify-center gap-3 border border-[#ACACB1] rounded hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24">
                    <path fill="#f25022" d="M0 0h11v11H0z"/>
                    <path fill="#00a4ef" d="M13 0h11v11H13z"/>
                    <path fill="#7fba00" d="M0 13h11v11H0z"/>
                    <path fill="#ffb900" d="M13 13h11v11H13z"/>
                  </svg>
                  <span className="text-white text-base font-['Helvetica']">
                    Continue with Microsoft Account
                  </span>
                </button>

                {/* Apple Sign In */}
                <button 
                  onClick={() => handleOAuthSignIn('apple')}
                  disabled={isLoading}
                  className="w-full h-14 flex items-center justify-center gap-3 border border-[#ACACB1] rounded hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path fill="white" d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                  <span className="text-white text-base font-['Helvetica']">
                    Continue with Apple
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
