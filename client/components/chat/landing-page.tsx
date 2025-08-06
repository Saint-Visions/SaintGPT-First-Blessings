import React, { useState } from 'react';

interface LandingPageProps {
  onStartChat: () => void;
  onShowHistory: () => void;
}

export default function LandingPage({ onStartChat, onShowHistory }: LandingPageProps) {
  const [message, setMessage] = useState('');

  const handleSendMessage = () => {
    if (message.trim()) {
      onStartChat();
    }
  };

  const promptSuggestions = [
    { title: "Write a spreadsheet formula", subtitle: "to convert a date to the weekday" },
    { title: "Show me a code snippet", subtitle: "of a website's sticky header" },
    { title: "Come up with concepts", subtitle: "for a retro-style arcade game" },
    { title: "Recommend a dish", subtitle: "to bring to a potluck" }
  ];

  return (
    <div className="min-h-screen bg-[#0F0F0F] flex flex-col">
      {/* Top Bar */}
      <div className="flex items-center justify-between p-4 border-b border-[#ACACB1]">
        <div className="flex items-center gap-4">
          <div className="w-[52px] h-[53px] bg-[#57728E] border-2 border-[#FFF09C] rounded-lg flex items-center justify-center">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2F2503f44ad962790d55eb29e67518f327bad33633"
              alt="SaintVisionAI"
              className="w-8 h-8 rounded"
            />
          </div>
          <div>
          <h1 className="text-white text-[20px] font-['Inter'] font-normal leading-6">SaintVisionAi-SaintGPT</h1>
          <p className="text-[rgba(255,240,156,0.66)] text-[14px] font-['Karma'] font-normal leading-[16.8px] text-center">Cookin' Knowledge</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* GPT Model Selector */}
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
          
          <button onClick={onShowHistory} className="text-white hover:text-[#FFF09C] transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 12L3 6M3 6L9 6M3 6L9 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 6H21V18H9V6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        {/* Large Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
          <span className="text-[rgba(255,240,156,0.66)] text-[200px] font-bold transform rotate-[-15deg]">
            Cookin'
          </span>
        </div>

        {/* Prompt Suggestions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12 max-w-4xl w-full relative z-10">
          {promptSuggestions.map((prompt, index) => (
            <button
              key={index}
              onClick={() => {
                setMessage(prompt.title);
                onStartChat();
              }}
              className="p-4 border border-[#ACACB1] rounded-lg text-left hover:bg-white/5 transition-colors"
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
      </div>

      {/* Bottom Input */}
      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="What can I help you accomplish today?"
              className="w-full h-[52px] px-4 pr-12 bg-white border border-[#ACACB1] rounded-2xl shadow-lg text-black text-[16px] font-['Helvetica'] outline-none focus:border-[#FFF09C] transition-colors"
            />
            <button
              onClick={handleSendMessage}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] hover:text-black transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 11L12 6L17 11M12 18V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
          
          <div className="text-center mt-4">
            <p className="text-[#3A3A3B] text-[13px] font-['Helvetica'] font-normal leading-[23.4px]">
              SaintVisionAI Enterprise Platform. AI-generated content should be verified for business-critical decisions.
              <span className="underline">Enterprise v2.1</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
