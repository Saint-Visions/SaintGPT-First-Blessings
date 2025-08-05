import React, { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';

export default function ExportedDesign() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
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
    <div className="min-h-screen w-full bg-[#0F0F0F] flex items-center justify-center overflow-hidden">
      {/* Login Screen Frame */}
      <div className="w-full max-w-[1512px] h-screen max-h-[982px] relative border border-[#FFF09C66] bg-cover bg-center"
           style={{
             backgroundImage: "url('https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2F531d109ac8d04acaafa185dbc8d3f1a0?format=webp&width=800')"
           }}>
        
        {/* SaintVisionAI Logo */}
        <div className="absolute left-[735px] top-[36px] w-[41px] h-[41px] rounded-[10px] shadow-[0_4px_4px_0_rgba(0,0,0,0.25)]">
          <img 
            src="https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2F1aac74aea2584ef19723875dc9b3a2e0?format=webp&width=82" 
            alt="SaintVisionAI" 
            className="w-full h-full object-cover rounded-[10px]"
          />
        </div>

        {/* Title */}
        <div className="absolute left-[580px] top-[209px] w-[352px] h-[62px] flex items-center justify-center px-[82px] py-2">
          <div className="text-[#FFF09C] text-center text-[39px] font-bold leading-[120%] font-['Helvetica']">
            Saint-GPT
          </div>
        </div>

        {/* Email Input */}
        <form onSubmit={handleEmailSubmit}>
          <div className="absolute left-[580px] top-[300px] w-[352px] h-[52px] flex items-center px-4 gap-[10px] rounded border border-white">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="flex-1 bg-transparent text-white text-[20px] font-normal leading-[120%] font-['Helvetica'] placeholder:text-white outline-none"
              required
              disabled={isLoading}
            />
          </div>

          {/* Continue Button */}
          <button
            type="submit"
            disabled={isLoading || !email.trim()}
            className="absolute left-[580px] top-[381px] w-[352px] h-[52px] flex items-center justify-center px-[130px] py-[13px] gap-[10px] rounded bg-[#128455] hover:bg-[#0f6d46] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="text-white text-center text-[20px] font-normal leading-[120%] font-['Helvetica']">
              {isLoading ? 'Sending...' : 'Continue'}
            </span>
          </button>
        </form>

        {/* Sign up link */}
        <div className="absolute left-[650px] top-[449px] w-[212px] h-4 flex items-start gap-[14px]">
          <span className="text-white text-center text-[13px] font-normal leading-[120%] font-['Allerta']">
            Don't have an account?
          </span>
          <button className="w-[45px] h-4 flex items-center justify-center">
            <span className="text-[#128455] text-center text-[13px] font-normal leading-[120%] font-['Allerta'] hover:underline">
              Sign up
            </span>
          </button>
        </div>

        {/* OR Separator */}
        <div className="absolute left-[579px] top-[494px] w-[352px] h-[38px]">
          <div className="absolute left-[159px] top-0 w-[34px] h-[38px] flex flex-col justify-center text-[#03A9F4] text-center text-[16px] font-normal leading-[120%] font-['Helvetica']">
            OR
          </div>
          <div className="absolute left-0 top-[18px] w-[352px] h-0 flex items-start gap-[10px] px-[10px]">
            <div className="w-[150px] h-[1px] bg-[#03A9F4]"></div>
            <div className="w-[150px] h-[1px] bg-[#03A9F4] ml-[52px]"></div>
          </div>
        </div>

        {/* Google Sign In */}
        <button
          onClick={() => handleOAuthSignIn('google')}
          disabled={isLoading}
          className="absolute left-[580px] top-[548px] w-[352px] h-[52px] flex items-center px-[10px] py-2 gap-3 rounded border border-[#ACACB1] hover:bg-[rgba(255,255,255,0.1)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg className="w-9 h-9 flex-shrink-0" viewBox="0 0 36 36" fill="none">
            <path d="M32.7083 15.0623H31.5V15H18V21H26.4773C25.2405 24.4928 21.9172 27 18 27C13.0297 27 9 22.9702 9 18C9 13.0297 13.0297 9 18 9C20.2943 9 22.3815 9.8655 23.9708 11.2792L28.2135 7.0365C25.5345 4.53975 21.951 3 18 3C9.71625 3 3 9.71625 3 18C3 26.2838 9.71625 33 18 33C26.2838 33 33 26.2838 33 18C33 16.9943 32.8965 16.0125 32.7083 15.0623Z" fill="#FFC107"/>
            <path d="M4.72951 11.0182L9.65776 14.6325C10.9913 11.331 14.2208 9 18 9C20.2943 9 22.3815 9.8655 23.9708 11.2792L28.2135 7.0365C25.5345 4.53975 21.951 3 18 3C12.2385 3 7.24201 6.25275 4.72951 11.0182Z" fill="#FF3D00"/>
            <path d="M18 33C21.8745 33 25.395 31.5172 28.0568 29.106L23.4143 25.1775C21.9083 26.3182 20.0363 27 18 27C14.0985 27 10.7858 24.5122 9.53776 21.0405L4.64626 24.8092C7.12876 29.667 12.1703 33 18 33Z" fill="#4CAF50"/>
            <path d="M32.7083 15.0623H31.5V15H18V21H26.4773C25.8833 22.6778 24.804 24.1245 23.412 25.1782L23.4142 25.1768L28.0568 29.1052C27.7283 29.4037 33 25.5 33 18C33 16.9943 32.8965 16.0125 32.7083 15.0623Z" fill="#1976D2"/>
          </svg>
          <span className="text-white text-[16px] font-normal leading-[120%] font-['Helvetica']">
            Continue with Google
          </span>
        </button>

        {/* Microsoft Sign In */}
        <button
          onClick={() => handleOAuthSignIn('microsoft')}
          disabled={isLoading}
          className="absolute left-[580px] top-[608px] w-[352px] h-[52px] flex items-center px-[10px] py-2 gap-3 rounded border border-[#ACACB1] hover:bg-[rgba(255,255,255,0.1)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg className="w-9 h-9 flex-shrink-0" viewBox="0 0 36 36" fill="none">
            <path d="M16.5 16.5H4.5L4.5 4.5L16.5 4.5V16.5Z" fill="#FF5722"/>
            <path d="M31.5 16.5H19.5V4.5L31.5 4.5V16.5Z" fill="#4CAF50"/>
            <path d="M31.5 31.5H19.5V19.5H31.5V31.5Z" fill="#FFC107"/>
            <path d="M16.5 31.5H4.5L4.5 19.5H16.5V31.5Z" fill="#03A9F4"/>
          </svg>
          <span className="text-white text-[16px] font-normal leading-[120%] font-['Helvetica']">
            Continue with Microsoft Account
          </span>
        </button>

        {/* Apple Sign In */}
        <button
          onClick={() => handleOAuthSignIn('apple')}
          disabled={isLoading}
          className="absolute left-[580px] top-[668px] w-[352px] h-[52px] flex items-center px-[10px] py-2 gap-3 rounded border border-[#ACACB1] hover:bg-[rgba(255,255,255,0.1)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg className="w-9 h-9 flex-shrink-0" viewBox="0 0 36 36" fill="none">
            <path d="M32.0597 25.02C31.2834 26.7441 30.9094 27.5147 29.9109 29.0362C28.5131 31.1625 26.5416 33.8175 24.1059 33.8344C21.9375 33.8541 21.3778 32.4197 18.4331 32.445C15.4913 32.4591 14.8781 33.8625 12.7069 33.84C10.2684 33.8175 8.40375 31.4269 7.00594 29.3034C3.09656 23.3494 2.68312 16.3688 5.09906 12.6563C6.80906 10.0238 9.51188 8.47688 12.0516 8.47688C14.6391 8.47688 16.2647 9.89719 18.4022 9.89719C20.4778 9.89719 21.7406 8.47406 24.7331 8.47406C26.9944 8.47406 29.385 9.70594 31.095 11.8322C25.5037 14.8978 26.4122 22.8825 32.0597 25.02ZM22.4606 6.0975C23.5491 4.69969 24.3759 2.72813 24.075 0.720001C22.3003 0.840939 20.2247 1.97438 19.0125 3.4425C17.9128 4.78125 17.0016 6.76688 17.3559 8.68781C19.2937 8.74969 21.2991 7.59375 22.4606 6.0975Z" fill="black"/>
          </svg>
          <span className="text-white text-[16px] font-normal leading-[120%] font-['Helvetica']">
            Continue with Apple
          </span>
        </button>

      </div>
    </div>
  );
}
