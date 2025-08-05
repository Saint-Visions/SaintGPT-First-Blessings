import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";

interface SignupScreenProps {
  onSwitchToLogin: () => void;
}

export function SignupScreen({ onSwitchToLogin }: SignupScreenProps) {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { signIn, signInWithEmail } = useAuth();

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signInWithEmail(email);
    } catch (error) {
      console.error("Error signing up:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOAuthSignIn = async (provider: 'google' | 'microsoft' | 'apple') => {
    setIsLoading(true);
    try {
      await signIn(provider);
    } catch (error) {
      console.error("Error signing up:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="w-[1512px] h-[982px] relative bg-cover bg-center border border-[#FFF09C66]"
      style={{
        backgroundImage: "url('https://api.builder.io/api/v1/image/assets/TEMP/a9609eb3d070f53cd9536eeae258fd1a5fe10050?width=3024')"
      }}
    >
      {/* Title */}
      <div className="absolute left-[580px] top-[214px] w-[352px] h-[62px] flex items-center justify-center px-[31px] py-2">
        <div className="text-[#FFF09C] text-center text-[39px] font-bold leading-[120%] font-['Helvetica']">
          SaintVisionAi™
        </div>
      </div>

      {/* Powered by note */}
      <div className="absolute left-[580px] top-[292px] w-[352px] h-[63px] flex flex-col justify-center text-[#FFF09C] text-center text-4 font-normal leading-[120%] font-['Allerta']">
        Powered by: SaintSal™
      </div>

      {/* Email Input */}
      <form onSubmit={handleEmailSubmit}>
        <div className="absolute left-[580px] top-[387px] w-[352px] h-[52px] flex items-center px-4 gap-[10px] rounded border border-white">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="flex-1 bg-transparent text-white text-[20px] font-normal leading-[120%] font-['Helvetica'] placeholder:text-white outline-none"
            required
          />
        </div>

        {/* Continue Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="absolute left-[580px] top-[468px] w-[352px] h-[52px] flex items-center justify-center px-[130px] py-[13px] gap-[10px] rounded bg-[#128455]"
        >
          <span className="text-white text-center text-[20px] font-normal leading-[120%] font-['Helvetica']">
            Continue
          </span>
        </button>
      </form>

      {/* Login link */}
      <div className="absolute left-[641px] top-[536px] w-[229px] h-[27px] flex items-start gap-[14px]">
        <span className="text-white text-center text-[13px] font-normal leading-[120%] font-['Allerta']">
          Already have an account?
        </span>
        <button
          onClick={onSwitchToLogin}
          className="w-[45px] h-4 flex items-center justify-center px-[3px] py-0"
        >
          <span className="text-[#128455] text-center text-[13px] font-normal leading-[120%] font-['Allerta']">
            Log in
          </span>
        </button>
      </div>

      {/* OR Separator */}
      <div className="absolute left-[579px] top-[581px] w-[352px] h-[38px]">
        <div className="absolute left-[159px] top-0 w-[34px] h-[38px] flex flex-col justify-center text-[#03A9F4] text-center text-4 font-normal leading-[120%] font-['Helvetica']">
          OR
        </div>
        <div className="absolute left-0 top-[18px] w-[352px] h-0 flex items-start gap-[10px] px-[10px]">
          <div className="w-[150px] h-0 bg-[#03A9F4]"></div>
          <div className="w-[150px] h-0 bg-[#03A9F4]"></div>
        </div>
      </div>

      {/* Google Sign In */}
      <button
        onClick={() => handleOAuthSignIn('google')}
        disabled={isLoading}
        className="absolute left-[580px] top-[635px] w-[352px] h-[52px] flex items-center px-[10px] py-2 gap-3 rounded border border-white bg-transparent"
      >
        <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none">
          <path d="M32.7083 15.0623H31.5V15H18V21H26.4773C25.2405 24.4928 21.9172 27 18 27C13.0297 27 9 22.9702 9 18C9 13.0297 13.0297 9 18 9C20.2943 9 22.3815 9.8655 23.9708 11.2792L28.2135 7.0365C25.5345 4.53975 21.951 3 18 3C9.71625 3 3 9.71625 3 18C3 26.2838 9.71625 33 18 33C26.2838 33 33 26.2838 33 18C33 16.9943 32.8965 16.0125 32.7083 15.0623Z" fill="#FFC107"/>
          <path d="M4.72949 11.0182L9.65774 14.6325C10.9912 11.331 14.2207 9 18 9C20.2942 9 22.3815 9.8655 23.9707 11.2792L28.2135 7.0365C25.5345 4.53975 21.951 3 18 3C12.2385 3 7.24199 6.25275 4.72949 11.0182Z" fill="#FF3D00"/>
          <path d="M18 33C21.8745 33 25.395 31.5172 28.0567 29.106L23.4142 25.1775C21.9082 26.3182 20.0362 27 18 27C14.0985 27 10.7857 24.5122 9.53774 21.0405L4.64624 24.8092C7.12874 29.667 12.1702 33 18 33Z" fill="#4CAF50"/>
          <path d="M32.7083 15.0623H31.5V15H18V21H26.4773C25.8833 22.6778 24.804 24.1245 23.412 25.1782L23.4142 25.1768L28.0568 29.1052C27.7283 29.4037 33 25.5 33 18C33 16.9943 32.8965 16.0125 32.7083 15.0623Z" fill="#1976D2"/>
        </svg>
        <span className="text-white text-4 font-normal leading-[120%] font-['Helvetica']">
          Continue with Google
        </span>
      </button>

      {/* Microsoft Sign In */}
      <button
        onClick={() => handleOAuthSignIn('microsoft')}
        disabled={isLoading}
        className="absolute left-[580px] top-[695px] w-[352px] h-[52px] flex items-center px-[10px] py-2 gap-3 rounded border border-white"
      >
        <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none">
          <path d="M16.5 16.5H4.5L4.5 4.5L16.5 4.5V16.5Z" fill="#FF5722"/>
          <path d="M31.5 16.5H19.5V4.5L31.5 4.5V16.5Z" fill="#4CAF50"/>
          <path d="M31.5 31.5H19.5V19.5H31.5V31.5Z" fill="#FFC107"/>
          <path d="M16.5 31.5H4.5L4.5 19.5H16.5V31.5Z" fill="#03A9F4"/>
        </svg>
        <span className="text-white text-4 font-normal leading-[120%] font-['Helvetica']">
          Continue with Microsoft Account
        </span>
      </button>

      {/* Apple Sign In */}
      <button
        onClick={() => handleOAuthSignIn('apple')}
        disabled={isLoading}
        className="absolute left-[580px] top-[755px] w-[352px] h-[52px] flex items-center px-[10px] py-2 gap-3 rounded border border-white bg-transparent"
      >
        <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none">
          <path d="M32.0597 25.02C31.2835 26.7441 30.9094 27.5147 29.911 29.0362C28.5132 31.1625 26.5416 33.8175 24.106 33.8344C21.9375 33.8541 21.3778 32.4197 18.4332 32.445C15.4913 32.4591 14.8782 33.8625 12.7069 33.84C10.2685 33.8175 8.40378 31.4269 7.00597 29.3034C3.09659 23.3494 2.68316 16.3688 5.09909 12.6563C6.80909 10.0238 9.51191 8.47688 12.0516 8.47688C14.6391 8.47688 16.2647 9.89719 18.4022 9.89719C20.4778 9.89719 21.7407 8.47406 24.7332 8.47406C26.9944 8.47406 29.385 9.70594 31.095 11.8322C25.5038 14.8978 26.4122 22.8825 32.0597 25.02ZM22.4607 6.0975C23.5491 4.69969 24.376 2.72813 24.075 0.720001C22.3003 0.840939 20.2247 1.97438 19.0125 3.4425C17.9128 4.78125 17.0016 6.76688 17.356 8.68781C19.2938 8.74969 21.2991 7.59375 22.4607 6.0975Z" fill="black"/>
        </svg>
        <span className="text-white text-4 font-normal leading-[120%] font-['Helvetica']">
          Continue with Apple
        </span>
      </button>

      {/* ChatGPT Icon */}
      <div className="absolute left-[729px] top-[60px] w-[41px] h-[41px] flex items-center rounded-[10px] shadow">
        <img 
          src="https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2F1aac74aea2584ef19723875dc9b3a2e0?format=webp&width=82" 
          alt="ChatGPT" 
          className="w-full h-full object-cover rounded-[10px]"
        />
      </div>
    </div>
  );
}
