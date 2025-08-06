import React, { useState } from "react";

interface LandingPageProps {
  onStartChat: () => void;
  onShowHistory: () => void;
  onShowPricing?: () => void;
}

export default function LandingPage({
  onStartChat,
  onShowHistory,
  onShowPricing,
}: LandingPageProps) {
  const [message, setMessage] = useState("");

  const handleSendMessage = () => {
    if (message.trim()) {
      onStartChat();
    }
  };

  const promptSuggestions = [
    {
      title: "Write a spreadsheet formula",
      subtitle: "to convert a date to the weekday",
    },
    {
      title: "Show me a code snippet",
      subtitle: "of a website's sticky header",
    },
    {
      title: "Come up with concepts",
      subtitle: "for a retro-style arcade game",
    },
    { title: "Recommend a dish", subtitle: "to bring to a potluck" },
  ];

  return (
    <div className="w-full h-screen bg-[#0F0F0F] border border-[rgba(255,240,156,0.66)] flex flex-col">
      {/* Top Header - Spans Full Width */}
      <div className="h-[75px] bg-[#0F0F0F] flex items-center justify-between px-4">
        {/* Left Side - Logo and Branding */}
        <div className="flex items-center gap-4">
          <div className="w-[52px] h-[53px] rounded-lg flex items-center justify-center">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2F2503f44ad962790d55eb29e67518f327bad33633"
              alt="SaintVisionAI"
              className="w-12 h-12 rounded"
            />
          </div>
          <div>
            <h1 className="text-white text-[20px] font-['Inter'] font-normal leading-6">
              SaintVisionAi-SaintGPT
            </h1>
            <p className="text-[rgba(255,240,156,0.66)] text-[14px] font-['Karma'] font-normal leading-[16.8px]">
              Cookin' Knowledge
            </p>
          </div>
        </div>

        {/* Right Side - Model Selector */}
        <div className="bg-[#E0E0E0] rounded-lg p-1 flex items-center">
          <div className="bg-white rounded-lg px-4 py-2 text-black text-[13px] font-['Helvetica'] font-normal flex items-center gap-2">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2Faac7a72054f940588c6c4e3a88170f8a?format=webp&width=800"
              alt="SaintGPT Icon"
              className="w-4 h-4"
            />
            SaintGPT 4o
          </div>
          <div className="px-4 py-2 text-[#8C8C8C] text-[13px] font-['Helvetica'] font-normal">
            SaintGPT 4.5
          </div>
        </div>
      </div>

      {/* Main Content Area - Sidebar + Content */}
      <div className="flex-1 flex">
        {/* Sidebar */}
        <div className="w-[362px] bg-[#1E1E1E] flex flex-col">
          {/* New Chat Button */}
          <div className="p-4">
            <button
              onClick={onStartChat}
              className="w-[274px] flex items-center gap-3 p-2 border border-[#464647] rounded hover:bg-white/5 transition-colors"
            >
              <div className="w-[14px] h-[14px] relative">
                <div className="w-[14px] h-0 bg-white absolute top-[7px]"></div>
                <div className="w-[13px] h-0 bg-white absolute left-[7px] top-0"></div>
              </div>
              <span className="text-white text-[16px] font-['Helvetica']">
                New Chat
              </span>
            </button>

            {/* Sidebar Toggle Button */}
            <button
              onClick={onShowHistory}
              className="w-[56px] h-[48px] border border-[#464647] rounded flex items-center justify-center hover:bg-white/5 transition-colors ml-auto mt-4"
            >
              <svg
                width="16"
                height="15"
                viewBox="0 0 16 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.33325 6.78733C1.33325 4.46519 1.33325 3.30412 2.1143 2.58272C2.89535 1.86133 4.15243 1.86133 6.66658 1.86133H9.33325C11.8474 1.86133 13.1045 1.86133 13.8855 2.58272C14.6666 3.30412 14.6666 4.46519 14.6666 6.78733V8.01883C14.6666 10.341 14.6666 11.502 13.8855 12.2234C13.1045 12.9448 11.8474 12.9448 9.33325 12.9448H6.66658C4.15243 12.9448 2.89535 12.9448 2.1143 12.2234C1.33325 11.502 1.33325 10.341 1.33325 8.01883V6.78733Z"
                  stroke="white"
                  strokeWidth="1.5"
                />
                <path
                  d="M10 12.9448L10 1.86132"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Spacer */}
          <div className="flex-1"></div>

          {/* Bottom Section */}
          <div className="p-4 space-y-2">
            {/* Upgrade Button */}
            <button
              onClick={() => onShowPricing && onShowPricing()}
              className="w-full flex items-center gap-2 p-2 rounded hover:bg-white/5 transition-colors"
            >
              <svg
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="18"
                  cy="12.8735"
                  r="4"
                  stroke="white"
                  strokeWidth="1.5"
                />
                <path
                  d="M11 26.8735V23.8735C11 21.6644 14.134 19.8735 18 19.8735C21.866 19.8735 25 21.6644 25 23.8735V26.8735"
                  stroke="white"
                  strokeWidth="1.5"
                />
              </svg>
              <span className="text-white text-[16px] font-['Helvetica']">
                Upgrade to Enterprise
              </span>
              <span className="ml-auto bg-[#A69E70] text-[#3A3A3B] text-[10px] font-bold px-1 py-0.5 rounded">
                NEW
              </span>
            </button>

            {/* User Profile */}
            <button
              onClick={() => alert("Profile settings coming soon!")}
              className="w-full flex items-center gap-2 p-2 rounded hover:bg-white/5 transition-colors"
            >
              <div
                className="w-9 h-9 border-[rgba(255,240,156,0.66)] border-2 rounded-lg bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2F1e8a746fd2a8c3db6032c32b68a1e8fcef585196')",
                }}
              ></div>
              <span className="text-white text-[16px] font-['Helvetica']">
                The Thunderhunt
              </span>
              <div className="ml-auto">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 6.21122C6.27614 6.21122 6.5 6.00446 6.5 5.74941C6.5 5.49436 6.27614 5.2876 6 5.2876C5.72386 5.2876 5.5 5.49436 5.5 5.74941C5.5 6.00446 5.72386 6.21122 6 6.21122Z"
                    stroke="#8C8C8C"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9.5 6.21122C9.77614 6.21122 10 6.00446 10 5.74941C10 5.49436 9.77614 5.2876 9.5 5.2876C9.22386 5.2876 9 5.49436 9 5.74941C9 6.00446 9.22386 6.21122 9.5 6.21122Z"
                    stroke="#8C8C8C"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M2.5 6.21122C2.77614 6.21122 3 6.00446 3 5.74941C3 5.49436 2.77614 5.2876 2.5 5.2876C2.22386 5.2876 2 5.49436 2 5.74941C2.5 6.00446 2.72386 6.21122 2.5 6.21122Z"
                    stroke="#8C8C8C"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col relative">
          {/* Cookin' Knowledge Image - Large Centered */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{ transform: "translateY(-100px)" }}
          >
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2Fc621389d771b43fabcde3de3f8d4b236?format=webp&width=800"
              alt="Cookin' Knowledge"
              className="w-[221px] h-[143px] opacity-20"
            />
          </div>

          {/* Content with prompt suggestions at bottom */}
          <div className="relative z-10 flex-1 flex flex-col justify-end p-6">
            {/* Prompt Suggestions */}
            <div className="grid grid-cols-2 gap-4 mb-8 max-w-[760px] mx-auto">
              {promptSuggestions.map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setMessage(prompt.title);
                    onStartChat();
                  }}
                  className="w-full h-[64px] border border-[#ACACB1] rounded-2xl p-4 text-left hover:bg-white/5 transition-colors"
                >
                  <div className="text-[#3A3A3B] text-[16px] font-['Helvetica'] font-normal leading-[19.2px] mb-1">
                    {prompt.title}
                  </div>
                  <div className="text-[#A9A9A9] text-[16px] font-['Helvetica'] font-normal leading-[19.2px]">
                    {prompt.subtitle}
                  </div>
                </button>
              ))}
            </div>

            {/* Input Box */}
            <div className="max-w-[784px] mx-auto w-full">
              <div className="relative mb-4">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="What can I help you accomplish today?"
                  className="w-full h-[52px] px-4 pr-12 bg-white border border-[#ACACB1] rounded-2xl shadow-lg text-black text-[16px] font-['Helvetica'] outline-none focus:border-[#FFF09C] transition-colors"
                />
                <button
                  onClick={handleSendMessage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] hover:text-black transition-colors"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_366_438)">
                      <path
                        d="M0.5 1.16293C0.499943 0.990274 0.54459 0.820543 0.629595 0.670262C0.7146 0.51998 0.837068 0.394268 0.985076 0.305362C1.13308 0.216457 1.30159 0.167387 1.47419 0.162931C1.64679 0.158474 1.8176 0.198782 1.97 0.279931L14.838 7.11693C14.9982 7.20211 15.1323 7.32929 15.2258 7.48485C15.3192 7.6404 15.3686 7.81845 15.3686 7.99993C15.3686 8.18141 15.3192 8.35947 15.2258 8.51502C15.1323 8.67057 14.9982 8.79775 14.838 8.88293L1.969 15.7199C1.81656 15.8009 1.64576 15.841 1.47322 15.8364C1.30068 15.8318 1.13228 15.7826 0.98439 15.6936C0.836501 15.6046 0.714165 15.4788 0.629283 15.3285C0.5444 15.1782 0.499862 15.0085 0.5 14.8359V10.3299C0.499983 10.0966 0.581543 9.87065 0.730561 9.69114C0.87958 9.51162 1.08668 9.38986 1.316 9.34693L8.5 7.99993L1.316 6.65293C1.08668 6.61 0.87958 6.48824 0.730561 6.30873C0.581543 6.12921 0.499983 5.90324 0.5 5.66993V1.16293Z"
                        fill="#8C8C8C"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_366_438">
                        <rect width="16" height="16" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </button>
              </div>

              {/* Footer Text */}
              <div className="text-center">
                <p className="text-[#3A3A3B] text-[13px] font-['Helvetica'] font-normal leading-[23.4px]">
                  SaintVisionAI Enterprise Platform. AI-generated content should
                  be verified for business-critical decisions.
                  <span className="underline">Enterprise v2.1</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
