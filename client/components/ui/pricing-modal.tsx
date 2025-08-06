import React from "react";

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgrade: () => void;
}

export default function PricingModal({
  isOpen,
  onClose,
  onUpgrade,
}: PricingModalProps) {
  const handleUpgrade = async () => {
    try {
      const userEmail = localStorage.getItem("userEmail"); // Get from your auth system
      const response = await fetch("/api/billing/create-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userEmail,
          successUrl: `${window.location.origin}/success`,
          cancelUrl: `${window.location.origin}/pricing`,
        }),
      });

      const { url } = await response.json();
      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error("Error creating checkout session:", error);
      alert("Failed to start upgrade process. Please try again.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="w-[594px] h-[492px] bg-[#0F0F0F] border border-[#FFF09C] relative">
        {/* Title Bar */}
        <div className="w-full h-[52px] border-b border-white flex items-center px-6 relative">
          <h2 className="text-white font-bold text-[16px] font-['Helvetica'] leading-[1.2]">
            SaintGPT-Cookin' Knowledge
          </h2>
          <button
            onClick={onClose}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] hover:text-white transition-colors"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6 6L18 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="relative">
          {/* Plan Titles */}
          <h3 className="absolute left-4 top-4 text-[#FFF09C] font-bold text-[20px] font-['Helvetica'] leading-[1.2]">
            🆓 Cookin' Starter
          </h3>
          <h3 className="absolute left-[299px] top-4 text-[#FFF09C] font-bold text-[20px] font-['Helvetica'] leading-[1.2]">
            💸 SaintGPT Unlimited
          </h3>
          <span className="absolute left-[492px] top-[27px] text-[#8C8C8C] font-bold text-[13px] font-['Helvetica'] leading-[1.2]">
            USD $17/mo
          </span>

          {/* Vertical Divider */}
          <div className="absolute left-[288px] top-0 w-px h-[440px] bg-[#ACACB1]"></div>

          {/* Free Plan Button */}
          <button className="absolute left-6 top-12 w-[240px] h-8 bg-[#E0E0E0] text-[#8C8C8C] font-bold text-[10px] font-['Helvetica'] rounded flex items-center justify-center">
            Your current plan
          </button>

          {/* Premium Plan Button */}
          <button
            onClick={handleUpgrade}
            className="absolute left-[312px] top-12 w-[240px] h-8 bg-[#1ABC7A] text-black font-bold text-[10px] font-['Helvetica'] rounded flex items-center justify-center hover:bg-[#16a568] transition-colors"
          >
            Upgrade to Unlimited
          </button>

          {/* Free Plan Features */}
          <div className="absolute left-6 top-[84px] space-y-2">
            {/* Model Access */}
            <div className="flex items-start gap-2">
              <svg
                className="w-3 h-3 mt-0.5 flex-shrink-0"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_366_613)">
                  <path
                    d="M11 5.53999V5.99999C10.9994 7.0782 10.6503 8.12733 10.0047 8.99091C9.35908 9.85448 8.45164 10.4862 7.41768 10.7919C6.38372 11.0977 5.27863 11.0609 4.26724 10.6873C3.25584 10.3136 2.39233 9.62304 1.80548 8.71853C1.21863 7.81401 0.939896 6.74403 1.01084 5.66815C1.08178 4.59228 1.4986 3.56816 2.19914 2.74853C2.89968 1.9289 3.84639 1.35768 4.89809 1.12007C5.9498 0.882448 7.05013 0.991162 8.035 1.42999"
                    stroke="#FFF09C"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11 2L6 7.005L4.5 5.505"
                    stroke="#FFF09C"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_366_613">
                    <rect width="12" height="12" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              <span className="text-white text-[10px] font-['Helvetica'] leading-[1.2] w-[179px]">
                OpenAI GPT-4o down to 3.5 (basic model)
              </span>
            </div>

            {/* Agent Access */}
            <div className="flex items-start gap-2">
              <svg
                className="w-3 h-3 mt-0.5 flex-shrink-0"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_366_410)">
                  <path
                    d="M11 5.53999V5.99999C10.9994 7.0782 10.6503 8.12733 10.0047 8.99091C9.35908 9.85448 8.45164 10.4862 7.41768 10.7919C6.38372 11.0977 5.27863 11.0609 4.26724 10.6873C3.25584 10.3136 2.39233 9.62304 1.80548 8.71853C1.21863 7.81401 0.939896 6.74403 1.01084 5.66815C1.08178 4.59228 1.4986 3.56816 2.19914 2.74853C2.89968 1.9289 3.84639 1.35768 4.89809 1.12007C5.9498 0.882448 7.05013 0.991162 8.035 1.42999"
                    stroke="#FFF09C"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11 2L6 7.005L4.5 5.505"
                    stroke="#FFF09C"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_366_410">
                    <rect width="12" height="12" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              <span className="text-white text-[10px] font-['Helvetica'] leading-[1.2] w-[179px]">
                Limited trial access to Azure Agent
              </span>
            </div>

            {/* Voice & Drag/Drop */}
            <div className="flex items-start gap-2">
              <svg
                className="w-3 h-3 mt-0.5 flex-shrink-0"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_366_443)">
                  <path
                    d="M11 5.53999V5.99999C10.9994 7.0782 10.6503 8.12733 10.0047 8.99091C9.35908 9.85448 8.45164 10.4862 7.41768 10.7919C6.38372 11.0977 5.27863 11.0609 4.26724 10.6873C3.25584 10.3136 2.39233 9.62304 1.80548 8.71853C1.21863 7.81401 0.939896 6.74403 1.01084 5.66815C1.08178 4.59228 1.4986 3.56816 2.19914 2.74853C2.89968 1.9289 3.84639 1.35768 4.89809 1.12007C5.9498 0.882448 7.05013 0.991162 8.035 1.42999"
                    stroke="#FFF09C"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11 2L6 7.005L4.5 5.505"
                    stroke="#FFF09C"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_366_443">
                    <rect width="12" height="12" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              <span className="text-white text-[10px] font-['Helvetica'] leading-[1.2] w-[179px]">
                Voice & Drag/Drop (X uses or 7 days)
              </span>
            </div>

            {/* Upload + Files */}
            <div className="flex items-start gap-2">
              <svg
                className="w-3 h-3 mt-0.5 flex-shrink-0"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_366_443)">
                  <path
                    d="M11 5.53999V5.99999C10.9994 7.0782 10.6503 8.12733 10.0047 8.99091C9.35908 9.85448 8.45164 10.4862 7.41768 10.7919C6.38372 11.0977 5.27863 11.0609 4.26724 10.6873C3.25584 10.3136 2.39233 9.62304 1.80548 8.71853C1.21863 7.81401 0.939896 6.74403 1.01084 5.66815C1.08178 4.59228 1.4986 3.56816 2.19914 2.74853C2.89968 1.9289 3.84639 1.35768 4.89809 1.12007C5.9498 0.882448 7.05013 0.991162 8.035 1.42999"
                    stroke="#FFF09C"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11 2L6 7.005L4.5 5.505"
                    stroke="#FFF09C"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_366_443">
                    <rect width="12" height="12" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              <span className="text-white text-[10px] font-['Helvetica'] leading-[1.2] w-[179px]">
                Limited preview upload + files
              </span>
            </div>

            {/* Plugins */}
            <div className="flex items-start gap-2">
              <svg
                className="w-3 h-3 mt-0.5 flex-shrink-0"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 6L6 6"
                  stroke="#8C8C8C"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6 3L6 3"
                  stroke="#8C8C8C"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6 9L6 9"
                  stroke="#8C8C8C"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-[#8C8C8C] text-[10px] font-['Helvetica'] leading-[1.2] w-[179px]">
                ❌ No plugins/tools
              </span>
            </div>

            {/* Search */}
            <div className="flex items-start gap-2">
              <svg
                className="w-3 h-3 mt-0.5 flex-shrink-0"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_366_443)">
                  <path
                    d="M11 5.53999V5.99999C10.9994 7.0782 10.6503 8.12733 10.0047 8.99091C9.35908 9.85448 8.45164 10.4862 7.41768 10.7919C6.38372 11.0977 5.27863 11.0609 4.26724 10.6873C3.25584 10.3136 2.39233 9.62304 1.80548 8.71853C1.21863 7.81401 0.939896 6.74403 1.01084 5.66815C1.08178 4.59228 1.4986 3.56816 2.19914 2.74853C2.89968 1.9289 3.84639 1.35768 4.89809 1.12007C5.9498 0.882448 7.05013 0.991162 8.035 1.42999"
                    stroke="#FFF09C"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11 2L6 7.005L4.5 5.505"
                    stroke="#FFF09C"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_366_443">
                    <rect width="12" height="12" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              <span className="text-white text-[10px] font-['Helvetica'] leading-[1.2] w-[179px]">
                General web search (rate limited)
              </span>
            </div>
          </div>

          {/* Premium Plan Features */}
          <div className="absolute left-[312px] top-[84px] space-y-2">
            {/* Model Access */}
            <div className="flex items-start gap-2">
              <svg
                className="w-3 h-3 mt-0.5 flex-shrink-0"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_366_447)">
                  <path
                    d="M11 5.53999V5.99999C10.9994 7.0782 10.6503 8.12733 10.0047 8.99091C9.35908 9.85448 8.45164 10.4862 7.41768 10.7919C6.38372 11.0977 5.27863 11.0609 4.26724 10.6873C3.25584 10.3136 2.39233 9.62304 1.80548 8.71853C1.21863 7.81401 0.939896 6.74403 1.01084 5.66815C1.08178 4.59228 1.4986 3.56816 2.19914 2.74853C2.89968 1.9289 3.84639 1.35768 4.89809 1.12007C5.9498 0.882448 7.05013 0.991162 8.035 1.42999"
                    stroke="#128455"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11 2L6 7.005L4.5 5.505"
                    stroke="#128455"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_366_447">
                    <rect width="12" height="12" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              <span className="text-white text-[10px] font-['Helvetica'] leading-[1.2] w-[179px]">
                GPT-4 (Azure/GPT fallback tiered logic)
              </span>
            </div>

            {/* Agent Access */}
            <div className="flex items-start gap-2">
              <svg
                className="w-3 h-3 mt-0.5 flex-shrink-0"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_366_705)">
                  <path
                    d="M11 5.53999V5.99999C10.9994 7.0782 10.6503 8.12733 10.0047 8.99091C9.35908 9.85448 8.45164 10.4862 7.41768 10.7919C6.38372 11.0977 5.27863 11.0609 4.26724 10.6873C3.25584 10.3136 2.39233 9.62304 1.80548 8.71853C1.21863 7.81401 0.939896 6.74403 1.01084 5.66815C1.08178 4.59228 1.4986 3.56816 2.19914 2.74853C2.89968 1.9289 3.84639 1.35768 4.89809 1.12007C5.9498 0.882448 7.05013 0.991162 8.035 1.42999"
                    stroke="#128455"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11 2L6 7.005L4.5 5.505"
                    stroke="#128455"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_366_705">
                    <rect width="12" height="12" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              <span className="text-white text-[10px] font-['Helvetica'] leading-[1.2] w-[179px]">
                Full Agent (memory + persistent chat)
              </span>
            </div>

            {/* Voice & Drag/Drop */}
            <div className="flex items-start gap-2">
              <svg
                className="w-3 h-3 mt-0.5 flex-shrink-0"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_366_668)">
                  <path
                    d="M11 5.53999V5.99999C10.9994 7.0782 10.6503 8.12733 10.0047 8.99091C9.35908 9.85448 8.45164 10.4862 7.41768 10.7919C6.38372 11.0977 5.27863 11.0609 4.26724 10.6873C3.25584 10.3136 2.39233 9.62304 1.80548 8.71853C1.21863 7.81401 0.939896 6.74403 1.01084 5.66815C1.08178 4.59228 1.4986 3.56816 2.19914 2.74853C2.89968 1.9289 3.84639 1.35768 4.89809 1.12007C5.9498 0.882448 7.05013 0.991162 8.035 1.42999"
                    stroke="#128455"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11 2L6 7.005L4.5 5.505"
                    stroke="#128455"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_366_668">
                    <rect width="12" height="12" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              <span className="text-white text-[10px] font-['Helvetica'] leading-[1.2] w-[179px]">
                Unlimited Voice & Drag/Drop
              </span>
            </div>

            {/* Upload + Files */}
            <div className="flex items-start gap-2">
              <svg
                className="w-3 h-3 mt-0.5 flex-shrink-0"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_366_668)">
                  <path
                    d="M11 5.53999V5.99999C10.9994 7.0782 10.6503 8.12733 10.0047 8.99091C9.35908 9.85448 8.45164 10.4862 7.41768 10.7919C6.38372 11.0977 5.27863 11.0609 4.26724 10.6873C3.25584 10.3136 2.39233 9.62304 1.80548 8.71853C1.21863 7.81401 0.939896 6.74403 1.01084 5.66815C1.08178 4.59228 1.4986 3.56816 2.19914 2.74853C2.89968 1.9289 3.84639 1.35768 4.89809 1.12007C5.9498 0.882448 7.05013 0.991162 8.035 1.42999"
                    stroke="#128455"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11 2L6 7.005L4.5 5.505"
                    stroke="#128455"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_366_668">
                    <rect width="12" height="12" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              <span className="text-white text-[10px] font-['Helvetica'] leading-[1.2] w-[179px]">
                Fully enabled Upload + Files
              </span>
            </div>

            {/* Plugins */}
            <div className="flex items-start gap-2">
              <svg
                className="w-3 h-3 mt-0.5 flex-shrink-0"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_366_668)">
                  <path
                    d="M11 5.53999V5.99999C10.9994 7.0782 10.6503 8.12733 10.0047 8.99091C9.35908 9.85448 8.45164 10.4862 7.41768 10.7919C6.38372 11.0977 5.27863 11.0609 4.26724 10.6873C3.25584 10.3136 2.39233 9.62304 1.80548 8.71853C1.21863 7.81401 0.939896 6.74403 1.01084 5.66815C1.08178 4.59228 1.4986 3.56816 2.19914 2.74853C2.89968 1.9289 3.84639 1.35768 4.89809 1.12007C5.9498 0.882448 7.05013 0.991162 8.035 1.42999"
                    stroke="#128455"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11 2L6 7.005L4.5 5.505"
                    stroke="#128455"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_366_668">
                    <rect width="12" height="12" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              <span className="text-white text-[10px] font-['Helvetica'] leading-[1.2] w-[179px]">
                Full suite (PDFs, web, code exec, etc.)
              </span>
            </div>

            {/* Search */}
            <div className="flex items-start gap-2">
              <svg
                className="w-3 h-3 mt-0.5 flex-shrink-0"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_366_668)">
                  <path
                    d="M11 5.53999V5.99999C10.9994 7.0782 10.6503 8.12733 10.0047 8.99091C9.35908 9.85448 8.45164 10.4862 7.41768 10.7919C6.38372 11.0977 5.27863 11.0609 4.26724 10.6873C3.25584 10.3136 2.39233 9.62304 1.80548 8.71853C1.21863 7.81401 0.939896 6.74403 1.01084 5.66815C1.08178 4.59228 1.4986 3.56816 2.19914 2.74853C2.89968 1.9289 3.84639 1.35768 4.89809 1.12007C5.9498 0.882448 7.05013 0.991162 8.035 1.42999"
                    stroke="#128455"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11 2L6 7.005L4.5 5.505"
                    stroke="#128455"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_366_668">
                    <rect width="12" height="12" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              <span className="text-white text-[10px] font-['Helvetica'] leading-[1.2] w-[179px]">
                Enhanced with real-time fallback
              </span>
            </div>
          </div>

          {/* Help Link */}
          <button className="absolute left-[317px] top-[284px] text-white text-[10px] font-['Helvetica'] underline hover:text-[#FFF09C] transition-colors w-[152px] text-center">
            I need help with a billing issue
          </button>
        </div>
      </div>
    </div>
  );
}
