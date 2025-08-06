import React from "react";

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgrade: () => void;
}

export default function PricingModal({ isOpen, onClose, onUpgrade }: PricingModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="w-full max-w-[594px] bg-[#0F0F0F] border border-[#FFF09C] rounded-lg relative">
        {/* Header */}
        <div className="border-b border-white h-[52px] flex items-center px-6 relative">
          <h2 className="text-white font-bold text-[16px] font-['Helvetica'] leading-[1.2]">
            SaintGPT-Cookin' Knowledge
          </h2>
          <button 
            onClick={onClose}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] hover:text-white transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Free Plan */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-[#FFF09C] font-bold text-[20px] font-['Helvetica'] leading-[1.2]">
                  Free plan
                </h3>
              </div>
              
              <button className="w-full h-8 bg-[#E0E0E0] text-[#8C8C8C] font-bold text-[10px] font-['Helvetica'] rounded">
                Your current plan
              </button>

              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <svg className="w-3 h-3 mt-0.5 flex-shrink-0" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_366_613)">
                      <path d="M11 5.53999V5.99999C10.9994 7.0782 10.6503 8.12733 10.0047 8.99091C9.35908 9.85448 8.45164 10.4862 7.41768 10.7919C6.38372 11.0977 5.27863 11.0609 4.26724 10.6873C3.25584 10.3136 2.39233 9.62304 1.80548 8.71853C1.21863 7.81401 0.939896 6.74403 1.01084 5.66815C1.08178 4.59228 1.4986 3.56816 2.19914 2.74853C2.89968 1.9289 3.84639 1.35768 4.89809 1.12007C5.9498 0.882448 7.05013 0.991162 8.035 1.42999" stroke="#FFF09C" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M11 2L6 7.005L4.5 5.505" stroke="#FFF09C" strokeLinecap="round" strokeLinejoin="round"/>
                    </g>
                    <defs>
                      <clipPath id="clip0_366_613">
                        <rect width="12" height="12" fill="white"/>
                      </clipPath>
                    </defs>
                  </svg>
                  <span className="text-white text-[10px] font-['Helvetica'] leading-[1.2]">
                    Access to our GPT-3.5 model
                  </span>
                </div>
                
                <div className="flex items-start gap-2">
                  <svg className="w-3 h-3 mt-0.5 flex-shrink-0" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_366_410)">
                      <path d="M11 5.53999V5.99999C10.9994 7.0782 10.6503 8.12733 10.0047 8.99091C9.35908 9.85448 8.45164 10.4862 7.41768 10.7919C6.38372 11.0977 5.27863 11.0609 4.26724 10.6873C3.25584 10.3136 2.39233 9.62304 1.80548 8.71853C1.21863 7.81401 0.939896 6.74403 1.01084 5.66815C1.08178 4.59228 1.4986 3.56816 2.19914 2.74853C2.89968 1.9289 3.84639 1.35768 4.89809 1.12007C5.9498 0.882448 7.05013 0.991162 8.035 1.42999" stroke="#FFF09C" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M11 2L6 7.005L4.5 5.505" stroke="#FFF09C" strokeLinecap="round" strokeLinejoin="round"/>
                    </g>
                    <defs>
                      <clipPath id="clip0_366_410">
                        <rect width="12" height="12" fill="white"/>
                      </clipPath>
                    </defs>
                  </svg>
                  <span className="text-white text-[10px] font-['Helvetica'] leading-[1.2]">
                    Standard response speed
                  </span>
                </div>
                
                <div className="flex items-start gap-2">
                  <svg className="w-3 h-3 mt-0.5 flex-shrink-0" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_366_443)">
                      <path d="M11 5.53999V5.99999C10.9994 7.0782 10.6503 8.12733 10.0047 8.99091C9.35908 9.85448 8.45164 10.4862 7.41768 10.7919C6.38372 11.0977 5.27863 11.0609 4.26724 10.6873C3.25584 10.3136 2.39233 9.62304 1.80548 8.71853C1.21863 7.81401 0.939896 6.74403 1.01084 5.66815C1.08178 4.59228 1.4986 3.56816 2.19914 2.74853C2.89968 1.9289 3.84639 1.35768 4.89809 1.12007C5.9498 0.882448 7.05013 0.991162 8.035 1.42999" stroke="#FFF09C" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M11 2L6 7.005L4.5 5.505" stroke="#FFF09C" strokeLinecap="round" strokeLinejoin="round"/>
                    </g>
                    <defs>
                      <clipPath id="clip0_366_443">
                        <rect width="12" height="12" fill="white"/>
                      </clipPath>
                    </defs>
                  </svg>
                  <span className="text-white text-[10px] font-['Helvetica'] leading-[1.2]">
                    Regular model updates
                  </span>
                </div>
              </div>
            </div>

            {/* Unlimited Plan */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-[#FFF09C] font-bold text-[20px] font-['Helvetica'] leading-[1.2]">
                  SaintGPT- Unlimited
                </h3>
                <span className="text-[#8C8C8C] font-bold text-[13px] font-['Helvetica'] leading-[1.2]">
                  USD $17/mo
                </span>
              </div>
              
              <button 
                onClick={onUpgrade}
                className="w-full h-8 bg-[#1ABC7A] text-black font-bold text-[10px] font-['Helvetica'] rounded hover:bg-[#16a568] transition-colors"
              >
                Upgrade to Plus
              </button>

              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <svg className="w-3 h-3 mt-0.5 flex-shrink-0" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_366_447)">
                      <path d="M11 5.53999V5.99999C10.9994 7.0782 10.6503 8.12733 10.0047 8.99091C9.35908 9.85448 8.45164 10.4862 7.41768 10.7919C6.38372 11.0977 5.27863 11.0609 4.26724 10.6873C3.25584 10.3136 2.39233 9.62304 1.80548 8.71853C1.21863 7.81401 0.939896 6.74403 1.01084 5.66815C1.08178 4.59228 1.4986 3.56816 2.19914 2.74853C2.89968 1.9289 3.84639 1.35768 4.89809 1.12007C5.9498 0.882448 7.05013 0.991162 8.035 1.42999" stroke="#128455" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M11 2L6 7.005L4.5 5.505" stroke="#128455" strokeLinecap="round" strokeLinejoin="round"/>
                    </g>
                    <defs>
                      <clipPath id="clip0_366_447">
                        <rect width="12" height="12" fill="white"/>
                      </clipPath>
                    </defs>
                  </svg>
                  <span className="text-white text-[10px] font-['Helvetica'] leading-[1.2]">
                    Access to GPT-4, our most capable model
                  </span>
                </div>
                
                <div className="flex items-start gap-2">
                  <svg className="w-3 h-3 mt-0.5 flex-shrink-0" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_366_705)">
                      <path d="M11 5.53999V5.99999C10.9994 7.0782 10.6503 8.12733 10.0047 8.99091C9.35908 9.85448 8.45164 10.4862 7.41768 10.7919C6.38372 11.0977 5.27863 11.0609 4.26724 10.6873C3.25584 10.3136 2.39233 9.62304 1.80548 8.71853C1.21863 7.81401 0.939896 6.74403 1.01084 5.66815C1.08178 4.59228 1.4986 3.56816 2.19914 2.74853C2.89968 1.9289 3.84639 1.35768 4.89809 1.12007C5.9498 0.882448 7.05013 0.991162 8.035 1.42999" stroke="#128455" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M11 2L6 7.005L4.5 5.505" stroke="#128455" strokeLinecap="round" strokeLinejoin="round"/>
                    </g>
                    <defs>
                      <clipPath id="clip0_366_705">
                        <rect width="12" height="12" fill="white"/>
                      </clipPath>
                    </defs>
                  </svg>
                  <span className="text-white text-[10px] font-['Helvetica'] leading-[1.2]">
                    Faster response speed
                  </span>
                </div>
                
                <div className="flex items-start gap-2">
                  <svg className="w-3 h-3 mt-0.5 flex-shrink-0" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_366_668)">
                      <path d="M11 5.53999V5.99999C10.9994 7.0782 10.6503 8.12733 10.0047 8.99091C9.35908 9.85448 8.45164 10.4862 7.41768 10.7919C6.38372 11.0977 5.27863 11.0609 4.26724 10.6873C3.25584 10.3136 2.39233 9.62304 1.80548 8.71853C1.21863 7.81401 0.939896 6.74403 1.01084 5.66815C1.08178 4.59228 1.4986 3.56816 2.19914 2.74853C2.89968 1.9289 3.84639 1.35768 4.89809 1.12007C5.9498 0.882448 7.05013 0.991162 8.035 1.42999" stroke="#128455" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M11 2L6 7.005L4.5 5.505" stroke="#128455" strokeLinecap="round" strokeLinejoin="round"/>
                    </g>
                    <defs>
                      <clipPath id="clip0_366_668">
                        <rect width="12" height="12" fill="white"/>
                      </clipPath>
                    </defs>
                  </svg>
                  <span className="text-white text-[10px] font-['Helvetica'] leading-[1.2]">
                    Exclusive access to beta features like Browsing, Plugins, and Advanced Data Analysis
                  </span>
                </div>
              </div>

              {/* Help Link */}
              <div className="pt-4">
                <button className="text-white text-[10px] font-['Helvetica'] underline hover:text-[#FFF09C] transition-colors">
                  I need help with a billing issue
                </button>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="absolute left-1/2 top-[52px] bottom-0 w-px bg-[#ACACB1] hidden md:block"></div>
        </div>
      </div>
    </div>
  );
}
