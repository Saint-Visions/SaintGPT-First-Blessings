import React from 'react';

interface LandingPageProps {
  onStartChat: () => void;
}

export function LandingPage({ onStartChat }: LandingPageProps) {
  return (
    <div className="w-full h-screen bg-[#0F0F0F] border border-[#FFF09C66] flex">
      {/* Sidebar */}
      <div className="w-[362px] h-[907px] bg-[#1E1E1E] relative mt-[75px]">
        <div className="w-[354px] h-[886px] absolute left-[4px] top-[7px]">
          {/* New Chat Button */}
          <div className="flex w-[274px] h-[48px] p-[8px_10px] items-center gap-[12px] border border-[#464647] rounded-[4px] absolute left-[4px] top-0">
            <div className="flex justify-center items-center">
              <svg width="14" height="13" viewBox="0 0 14 13" fill="none">
                <line x1="0" y1="6.5" x2="14" y2="6.5" stroke="#FFF"/>
                <line x1="7" y1="0" x2="7" y2="13" stroke="#FFF"/>
              </svg>
            </div>
            <span className="text-[#FFF] font-['Helvetica'] text-[16px] font-normal leading-[120%]">New Chat</span>
          </div>

          {/* Sidebar Toggle */}
          <div className="w-[56px] h-[48px] border border-[#464647] rounded-[4px] absolute left-[290px] top-0">
            <svg className="w-[16px] h-[15px] absolute left-[20px] top-[17px]" width="16" height="15" viewBox="0 0 16 15" fill="none">
              <path d="M1.33325 6.78751C1.33325 4.46537 1.33325 3.3043 2.1143 2.58291C2.89535 1.86151 4.15243 1.86151 6.66658 1.86151H9.33325C11.8474 1.86151 13.1045 1.86151 13.8855 2.58291C14.6666 3.3043 14.6666 4.46537 14.6666 6.78751V8.01901C14.6666 10.3412 14.6666 11.5022 13.8855 12.2236C13.1045 12.945 11.8474 12.945 9.33325 12.945H6.66658C4.15243 12.945 2.89535 12.945 2.1143 12.2236C1.33325 11.5022 1.33325 10.3412 1.33325 8.01901V6.78751Z" stroke="white" strokeWidth="1.5"/>
              <path d="M10 12.945L10 1.8615" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>

          {/* Divider */}
          <div className="w-[354px] h-0 bg-[#3A3A3B] absolute left-0 top-[791px]"></div>

          {/* User Profile */}
          <div className="w-[346px] h-[37px] absolute left-[8px] top-[849px]">
            <div className="flex w-[346px] h-[37px] p-[8px_10px] items-center gap-[6px] rounded-[4px]">
              <img 
                className="w-[36px] h-[36px] rounded-[10px] border-2 border-[#FFF09C66]"
                src="https://api.builder.io/api/v1/image/assets/TEMP/eb2b56e3fad9235403840f9993210369956fd9bf?width=72" 
                alt="User Avatar" 
              />
              <span className="text-[#FFF] font-['Helvetica'] text-[16px] font-normal leading-[120%]">The Thunderhunt</span>
            </div>
            <svg className="w-[12px] h-[11px] absolute left-[327px] top-[12px]" width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 6.21122C6.27614 6.21122 6.5 6.00446 6.5 5.74941C6.5 5.49436 6.27614 5.2876 6 5.2876C5.72386 5.2876 5.5 5.49436 5.5 5.74941C5.5 6.00446 5.72386 6.21122 6 6.21122Z" stroke="#8C8C8C" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9.5 6.21122C9.77614 6.21122 10 6.00446 10 5.74941C10 5.49436 9.77614 5.2876 9.5 5.2876C9.22386 5.2876 9 5.49436 9 5.74941C9 6.00446 9.22386 6.21122 9.5 6.21122Z" stroke="#8C8C8C" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2.5 6.21122C2.77614 6.21122 3 6.00446 3 5.74941C3 5.49436 2.77614 5.2876 2.5 5.2876C2.22386 5.2876 2 5.49436 2 5.74941C2 6.00446 2.22386 6.21122 2.5 6.21122Z" stroke="#8C8C8C" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Upgrade to Plus */}
          <div className="w-[346px] h-[37px] absolute left-[8px] top-[798px]">
            <div className="flex w-[346px] h-[37px] p-[8px_10px] items-center gap-[6px] rounded-[4px]">
              <svg className="w-[36px] h-[36px]" width="36" height="36" viewBox="0 0 36 36" fill="none">
                <circle cx="18" cy="12.8737" r="4" stroke="white" strokeWidth="1.5"/>
                <path d="M11 26.8737V23.8737C11 21.6646 14.134 19.8737 18 19.8737C21.866 19.8737 25 21.6646 25 23.8737V26.8737" stroke="white" strokeWidth="1.5"/>
              </svg>
              <span className="text-[#FFF] font-['Helvetica'] text-[16px] font-normal leading-[120%]">Upgrade to Plus</span>
            </div>
            <div className="inline-flex p-[2px_5px] justify-center items-center gap-[10px] rounded-[4px] bg-[#A69E70] absolute left-[299px] top-[11px]">
              <span className="text-[#3A3A3B] font-['Helvetica'] text-[10px] font-normal leading-[120%]">NEW</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="w-full h-[74px] flex items-center px-[11px] bg-[#0F0F0F]">
          <img 
            className="w-[52px] h-[53px] rounded-[10px]"
            src="https://api.builder.io/api/v1/image/assets/TEMP/2a282fb2fd1fbd80c4d142655ec43cf480662bdc?width=104" 
            alt="SaintVisionAI" 
          />
          <div className="ml-[25px] flex flex-col justify-center">
            <span className="text-[#FFF] font-['Inter'] text-[20px] font-normal leading-[120%]">SaintVisionAi-SaintGPT</span>
            <span className="text-[#FFF09C] font-['Karma'] text-[14px] font-normal leading-[120%] opacity-66">Cookin' Knowledge</span>
          </div>
        </div>

        {/* Center Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-[64px]">
          {/* Logo */}
          <img 
            className="w-[221px] h-[143px] mb-[70px]"
            src="https://api.builder.io/api/v1/image/assets/TEMP/a3d23e950695a9f85a7e1e823dc8a64e2e33dc55?width=442" 
            alt="SaintVisionAI Logo" 
          />

          {/* GPT Model Switch */}
          <div className="w-[250px] h-[52px] bg-[#E0E0E0] rounded-[8px] relative mb-[124px]">
            <div className="w-[114px] h-[40px] bg-[#FFF] rounded-[8px] absolute left-[4px] top-[6px]"></div>
            <span className="text-[#000] font-['Helvetica'] text-[13px] font-normal leading-[180%] tracking-[0.52px] absolute left-[30px] top-[15px]">GPT-3.5</span>
            <span className="text-[#8C8C8C] font-['Helvetica'] text-[13px] font-normal leading-[180%] tracking-[0.52px] absolute left-[149px] top-[14px]">GPT-4</span>
            <svg className="w-[16px] h-[16px] absolute left-[146px] top-[17px]" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M12.784 1.44199C12.7478 1.2606 12.6498 1.09738 12.5068 0.98009C12.3638 0.862804 12.1845 0.798706 11.9995 0.798706C11.8146 0.798706 11.6353 0.862804 11.4923 0.98009C11.3492 1.09738 11.2513 1.2606 11.215 1.44199L11.024 2.39499C10.9931 2.55 10.9169 2.69237 10.8052 2.80414C10.6934 2.91591 10.551 2.99206 10.396 3.02299L9.44302 3.21299C9.26109 3.24873 9.09721 3.34655 8.97942 3.48974C8.86162 3.63292 8.79722 3.81258 8.79722 3.99799C8.79722 4.1834 8.86162 4.36306 8.97942 4.50625C9.09721 4.64943 9.26109 4.74725 9.44302 4.78299L10.396 4.97299C10.5512 5.00399 10.6936 5.08029 10.8054 5.19225C10.9172 5.30421 10.9933 5.4468 11.024 5.60199L11.214 6.55499C11.2498 6.73693 11.3476 6.9008 11.4908 7.0186C11.634 7.1364 11.8136 7.2008 11.999 7.2008C12.1844 7.2008 12.3641 7.1364 12.5073 7.0186C12.6505 6.9008 12.7483 6.73693 12.784 6.55499L12.974 5.60199C13.005 5.44685 13.0813 5.30438 13.1933 5.1926C13.3052 5.08082 13.4478 5.00474 13.603 4.97399L14.556 4.78399C14.738 4.74825 14.9018 4.65043 15.0196 4.50725C15.1374 4.36406 15.2018 4.1844 15.2018 3.99899C15.2018 3.81358 15.1374 3.63392 15.0196 3.49074C14.9018 3.34755 14.738 3.24973 14.556 3.21399L13.603 3.02399C13.4479 2.99299 13.3054 2.91669 13.1936 2.80473C13.0819 2.69277 13.0058 2.55018 12.975 2.39499L12.784 1.44199Z" fill="#8C8C8C"/>
            </svg>
            <svg className="w-[16px] h-[16px] absolute left-[209px] top-[17px]" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path fillRule="evenodd" clipRule="evenodd" d="M8 1C7.07174 1 6.1815 1.36875 5.52513 2.02513C4.86875 2.6815 4.5 3.57174 4.5 4.5V6.5C3.96957 6.5 3.46086 6.71071 3.08579 7.08579C2.71071 7.46086 2.5 7.96957 2.5 8.5V13C2.5 13.5304 2.71071 14.0391 3.08579 14.4142C3.46086 14.7893 3.96957 15 4.5 15H11.5C12.0304 15 12.5391 14.7893 12.9142 14.4142C13.2893 14.0391 13.5 13.5304 13.5 13V8.5C13.5 7.96957 13.2893 7.46086 12.9142 7.08579C12.5391 6.71071 12.0304 6.5 11.5 6.5V4.5C11.5 2.56667 9.93333 1 8 1ZM10.5 6.5V4.5C10.5 3.83696 10.2366 3.20107 9.76777 2.73223C9.29893 2.26339 8.66304 2 8 2C7.33696 2 6.70107 2.26339 6.23223 2.73223C5.76339 3.20107 5.5 3.83696 5.5 4.5V6.5H10.5Z" fill="#8C8C8C"/>
            </svg>
          </div>

          {/* Prompt Cards */}
          <div className="flex w-[731px] flex-wrap gap-[16px_11px] mb-[100px]">
            <div 
              className="w-[360px] h-[64px] border border-[#ACACB1] rounded-[16px] p-[16px] cursor-pointer hover:bg-[#1E1E1E] transition-colors"
              onClick={onStartChat}
            >
              <div className="text-[#3A3A3B] font-['Helvetica'] text-[16px] font-normal leading-[120%] mb-[5px]">Write a spreadsheet formula</div>
              <div className="text-[#A9A9A9] font-['Helvetica'] text-[16px] font-normal leading-[120%]">to convert a date to the weekday</div>
            </div>
            
            <div 
              className="w-[360px] h-[64px] border border-[#ACACB1] rounded-[16px] p-[16px] cursor-pointer hover:bg-[#1E1E1E] transition-colors"
              onClick={onStartChat}
            >
              <div className="text-[#3A3A3B] font-['Helvetica'] text-[16px] font-normal leading-[120%] mb-[5px]">Show me a code snippet</div>
              <div className="text-[#A9A9A9] font-['Helvetica'] text-[16px] font-normal leading-[120%]">of a website's sticky header</div>
            </div>
            
            <div 
              className="w-[360px] h-[64px] border border-[#ACACB1] rounded-[16px] p-[16px] cursor-pointer hover:bg-[#1E1E1E] transition-colors"
              onClick={onStartChat}
            >
              <div className="text-[#3A3A3B] font-['Helvetica'] text-[16px] font-normal leading-[120%] mb-[5px]">Come up with concepts</div>
              <div className="text-[#A9A9A9] font-['Helvetica'] text-[16px] font-normal leading-[120%]">for a retro-style arcade game</div>
            </div>
            
            <div 
              className="w-[360px] h-[64px] border border-[#ACACB1] rounded-[16px] p-[16px] cursor-pointer hover:bg-[#1E1E1E] transition-colors"
              onClick={onStartChat}
            >
              <div className="text-[#3A3A3B] font-['Helvetica'] text-[16px] font-normal leading-[120%] mb-[5px]">Recommend a dish</div>
              <div className="text-[#A9A9A9] font-['Helvetica'] text-[16px] font-normal leading-[120%]">to bring to a potluck</div>
            </div>
          </div>

          {/* Message Input */}
          <div className="w-[784px] h-[52px] relative">
            <div className="w-full h-full border border-[#ACACB1] rounded-[16px] bg-[#FFF] shadow-[0_6px_4px_3px_rgba(0,0,0,0.05),0_4px_4px_3px_rgba(0,0,0,0.05),6px_0_4px_3px_rgba(0,0,0,0.05),-6px_0_6px_3px_rgba(0,0,0,0.05)]"></div>
            <input 
              className="w-full h-full bg-transparent border-none outline-none px-[14px] text-[#8C8C8C] font-['Helvetica'] text-[16px] font-normal leading-[120%]"
              placeholder="Send a message"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  onStartChat();
                }
              }}
            />
            <svg className="w-[16px] h-[16px] absolute right-[18px] top-[18px] cursor-pointer" onClick={onStartChat} width="16" height="16" viewBox="0 0 16 16" fill="none">
              <g clipPath="url(#clip0_342_174)">
                <path d="M0.5 1.16299C0.499943 0.990335 0.54459 0.820604 0.629595 0.670323C0.7146 0.520041 0.837068 0.394329 0.985076 0.305423C1.13308 0.216518 1.30159 0.167448 1.47419 0.162992C1.64679 0.158535 1.8176 0.198843 1.97 0.279992L14.838 7.11699C14.9982 7.20217 15.1323 7.32936 15.2258 7.48491C15.3192 7.64046 15.3686 7.81851 15.3686 7.99999C15.3686 8.18147 15.3192 8.35953 15.2258 8.51508C15.1323 8.67063 14.9982 8.79781 14.838 8.88299L1.969 15.72C1.81656 15.8009 1.64576 15.8411 1.47322 15.8364C1.30068 15.8318 1.13228 15.7826 0.98439 15.6936C0.836501 15.6046 0.714165 15.4789 0.629283 15.3286C0.5444 15.1783 0.499862 15.0086 0.5 14.836V10.33C0.499983 10.0967 0.581543 9.87071 0.730561 9.6912C0.87958 9.51168 1.08668 9.38992 1.316 9.34699L8.5 7.99999L1.316 6.65299C1.08668 6.61006 0.87958 6.4883 0.730561 6.30879C0.581543 6.12927 0.499983 5.9033 0.5 5.66999V1.16299Z" fill="#8C8C8C"/>
              </g>
              <defs>
                <clipPath id="clip0_342_174">
                  <rect width="16" height="16" fill="white"/>
                </clipPath>
              </defs>
            </svg>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-center gap-[4px] h-[22px] mb-[22px]">
          <span className="text-[#3A3A3B] font-['Helvetica'] text-[13px] font-normal leading-[180%] tracking-[0.52px] text-center">Free Research Preview. ChatGPT may produce inaccurate information about people, places, or facts.</span>
          <span className="text-[#3A3A3B] font-['Helvetica'] text-[13px] font-normal leading-[120%] underline text-center">ChatGPT August 3 Version</span>
        </div>
      </div>
    </div>
  );
}
