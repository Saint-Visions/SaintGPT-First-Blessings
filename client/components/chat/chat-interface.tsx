import React, { useState } from 'react';

interface ChatInterfaceProps {
  onBackToLanding: () => void;
}

export function ChatInterface({ onBackToLanding }: ChatInterfaceProps) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'user',
      content: 'Write an email for leave.',
      avatar: 'https://api.builder.io/api/v1/image/assets/TEMP/8a526cb741cf0ef5f3cfa582ae2dcc9add461468?width=72'
    },
    {
      id: 2,
      type: 'assistant',
      content: `Subject: Leave Request for [Your Name]

Dear [Recipient's Name],

I hope this email finds you well. I am writing to request a leave of absence from work for [start date] to [end date]. The purpose of my leave is [briefly explain the reason for your leave, such as personal reasons, medical treatment, family event, etc.].

I understand the importance of my responsibilities at work and will ensure a smooth transition during my absence. I will [mention how you plan to handle your workload during your absence, such as delegating tasks, providing instructions to colleagues, or any other relevant information].

I have attached the necessary documentation to support my leave request, including [if applicable, attach any medical certificates, travel itineraries, or other relevant documents]. I will make myself available for any urgent matters that may require my attention during my leave, and you can reach me via email at [your email address] or by phone at [your phone number].

I kindly request your approval for this leave, and I am open to discussing any further details or arrangements that may be required during my absence. Please let me know the procedure for submitting the formal leave request, if any.

I apologize for any inconvenience this may cause and will do my best to minimize any disruption to the team's workflow. Thank you for your understanding and consideration of my request.

I look forward to your positive response, and I will ensure that all pending tasks are completed or handed over before my leave begins.

Sincerely,
[Your Name] [Your Employee ID, if applicable] [Your Contact Information]`,
      avatar: 'https://api.builder.io/api/v1/image/assets/TEMP/5a58279621215dbe35176e241cc83efdc946c58d?width=72'
    }
  ]);

  const [inputValue, setInputValue] = useState('');

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      const newMessage = {
        id: messages.length + 1,
        type: 'user' as const,
        content: inputValue,
        avatar: 'https://api.builder.io/api/v1/image/assets/TEMP/8a526cb741cf0ef5f3cfa582ae2dcc9add461468?width=72'
      };
      setMessages([...messages, newMessage]);
      setInputValue('');
    }
  };

  return (
    <div className="w-full h-screen bg-[#0F0F0F] border border-[#FFF09C] flex">
      {/* Sidebar */}
      <div className="w-[362px] h-[922px] bg-[#1E1E1E] relative mt-[60px]">
        <div className="w-[362px] h-[899px] absolute left-0 top-[8px]">
          {/* New Chat Button */}
          <div className="flex w-[274px] h-[49px] p-[8px_10px] items-center gap-[12px] border border-[#464647] rounded-[4px] absolute left-[12px] top-0">
            <div className="flex justify-center items-center">
              <svg width="14" height="13" viewBox="0 0 14 13" fill="none">
                <line x1="0" y1="6.5" x2="14" y2="6.5" stroke="#FFF"/>
                <line x1="7" y1="0" x2="7" y2="13" stroke="#FFF"/>
              </svg>
            </div>
            <span className="text-[#FFF] font-['Helvetica'] text-[16px] font-normal leading-[120%]">New Chat</span>
          </div>

          {/* Chat History */}
          <div className="flex w-[360px] h-[732px] p-[0_6px] flex-col items-start gap-[11px] absolute left-0 top-[60px]">
            {/* Today Section */}
            <div className="w-full">
              <div className="text-[#6F6F70] font-['Helvetica'] text-[13px] font-bold leading-[120%] mb-[19px]">Today</div>
              <div className="flex flex-col gap-[4px]">
                <div className="flex w-[346px] h-[40px] p-[4px_10px] items-center gap-[6px] rounded-[4px] cursor-pointer hover:bg-[#2A2A2A]">
                  <svg width="36" height="37" viewBox="0 0 36 37" fill="none">
                    <path d="M12 11.2675H24C24.8284 11.2675 25.5 11.939 25.5 12.7675V20.7675C25.5 21.5959 24.8284 22.2675 24 22.2675H14.7783C14.1529 22.2675 13.5499 22.5021 13.0889 22.9247L12.3652 23.5878C11.6514 24.2421 10.5 23.7359 10.5 22.7675V12.7675C10.5 11.939 11.1716 11.2675 12 11.2675Z" stroke="white"/>
                  </svg>
                  <span className="text-[#FFF] font-['Helvetica'] text-[16px] font-normal leading-[120%]">Leave Request Email</span>
                </div>
                <div className="flex w-[346px] h-[40px] p-[8px_10px] items-center gap-[6px] rounded-[4px] cursor-pointer hover:bg-[#2A2A2A]">
                  <svg width="36" height="37" viewBox="0 0 36 37" fill="none">
                    <path d="M12 11.2675H24C24.8284 11.2675 25.5 11.939 25.5 12.7675V20.7675C25.5 21.5959 24.8284 22.2675 24 22.2675H14.7783C14.1529 22.2675 13.5499 22.5021 13.0889 22.9247L12.3652 23.5878C11.6514 24.2422 10.5 23.7359 10.5 22.7675V12.7675C10.5 11.939 11.1716 11.2675 12 11.2675Z" stroke="white"/>
                  </svg>
                  <span className="text-[#FFF] font-['Helvetica'] text-[16px] font-normal leading-[120%]">Summarize Book</span>
                </div>
                <div className="flex w-[346px] h-[40px] p-[8px_10px] items-center gap-[6px] rounded-[4px] cursor-pointer hover:bg-[#2A2A2A]">
                  <svg width="36" height="37" viewBox="0 0 36 37" fill="none">
                    <path d="M12 11.2675H24C24.8284 11.2675 25.5 11.939 25.5 12.7675V20.7675C25.5 21.5959 24.8284 22.2675 24 22.2675H14.7783C14.1529 22.2675 13.5499 22.5021 13.0889 22.9247L12.3652 23.5878C11.6514 24.2422 10.5 23.7359 10.5 22.7675V12.7675C10.5 11.939 11.1716 11.2675 12 11.2675Z" stroke="white"/>
                  </svg>
                  <span className="text-[#FFF] font-['Helvetica'] text-[16px] font-normal leading-[120%]">Email Review</span>
                </div>
              </div>
            </div>

            {/* Previous 7 Days Section */}
            <div className="w-full mt-[20px]">
              <div className="text-[#6F6F70] font-['Helvetica'] text-[13px] font-bold leading-[120%] mb-[16px]">Previous 7 Days</div>
              <div className="flex flex-col gap-[4px]">
                <div className="flex w-[346px] h-[40px] p-[4px_10px] items-center gap-[6px] rounded-[4px] cursor-pointer hover:bg-[#2A2A2A]">
                  <svg width="36" height="37" viewBox="0 0 36 37" fill="none">
                    <path d="M12 11.2675H24C24.8284 11.2675 25.5 11.939 25.5 12.7675V20.7675C25.5 21.5959 24.8284 22.2675 24 22.2675H14.7783C14.1529 22.2675 13.5499 22.5021 13.0889 22.9247L12.3652 23.5878C11.6514 24.2422 10.5 23.7359 10.5 22.7675V12.7675C10.5 11.939 11.1716 11.2675 12 11.2675Z" stroke="white"/>
                  </svg>
                  <span className="text-[#FFF] font-['Helvetica'] text-[16px] font-normal leading-[120%]">Share the Itinerary to Paris</span>
                </div>
                <div className="flex w-[346px] h-[40px] p-[8px_10px] items-center gap-[6px] rounded-[4px] cursor-pointer hover:bg-[#2A2A2A]">
                  <svg width="36" height="37" viewBox="0 0 36 37" fill="none">
                    <path d="M12 11.2675H24C24.8284 11.2675 25.5 11.939 25.5 12.7675V20.7675C25.5 21.5959 24.8284 22.2675 24 22.2675H14.7783C14.1529 22.2675 13.5499 22.5021 13.0889 22.9247L12.3652 23.5878C11.6514 24.2421 10.5 23.7359 10.5 22.7675V12.7675C10.5 11.939 11.1716 11.2675 12 11.2675Z" stroke="white"/>
                  </svg>
                  <span className="text-[#FFF] font-['Helvetica'] text-[16px] font-normal leading-[120%]">Common HR Interview Questions</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Toggle */}
          <div className="w-[56px] h-[49px] absolute left-[298px] top-0">
            <div className="w-[56px] h-[52px] border border-[#464647] rounded-[4px]"></div>
            <svg className="w-[16px] h-[15px] absolute left-[20px] top-[17px]" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M1.3335 7.29668C1.3335 4.93614 1.3335 3.75587 2.11454 3.02254C2.89559 2.28922 4.15267 2.28922 6.66683 2.28922H9.3335C11.8477 2.28922 13.1047 2.28922 13.8858 3.02254C14.6668 3.75587 14.6668 4.93614 14.6668 7.29668V8.54855C14.6668 10.9091 14.6668 12.0894 13.8858 12.8227C13.1047 13.556 11.8477 13.556 9.3335 13.556H6.66683C4.15267 13.556 2.89559 13.556 2.11454 12.8227C1.3335 12.0894 1.3335 10.9091 1.3335 8.54855V7.29668Z" stroke="white" strokeWidth="1.5"/>
              <path d="M10 13.556L10 2.2892" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>

          {/* Divider */}
          <div className="w-[354px] h-0 bg-[#3A3A3B] absolute left-[8px] top-[804px]"></div>

          {/* User Profile */}
          <div className="w-[346px] h-[38px] absolute left-[16px] top-[862px]">
            <div className="flex w-[346px] h-[38px] p-[8px_10px] items-center gap-[6px] rounded-[4px]">
              <img 
                className="w-[36px] h-[36px] rounded-[10px] border-2 border-[#FFF09C]"
                src="https://api.builder.io/api/v1/image/assets/TEMP/3ac3b49e19455b2ab8e46d34604b1cc3ce20f394?width=72" 
                alt="User Avatar" 
              />
              <span className="text-[#FFF] font-['Helvetica'] text-[16px] font-normal leading-[120%]">The Thunderhunt</span>
            </div>
            <svg className="w-[12px] h-[11px] absolute left-[327px] top-[13px]" width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 6.66903C6.27614 6.66903 6.5 6.45885 6.5 6.19958C6.5 5.94031 6.27614 5.73013 6 5.73013C5.72386 5.73013 5.5 5.94031 5.5 6.19958C5.5 6.45885 5.72386 6.66903 6 6.66903Z" stroke="#8C8C8C" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9.5 6.66903C9.77614 6.66903 10 6.45885 10 6.19958C10 5.94031 9.77614 5.73013 9.5 5.73013C9.22386 5.73013 9 5.94031 9 6.19958C9 6.45885 9.22386 6.66903 9.5 6.66903Z" stroke="#8C8C8C" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2.5 6.66903C2.77614 6.66903 3 6.45885 3 6.19958C3 5.94031 2.77614 5.73013 2.5 5.73013C2.22386 5.73013 2 5.94031 2 6.19958C2 6.45885 2.22386 6.66903 2.5 6.66903Z" stroke="#8C8C8C" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Upgrade to Plus */}
          <div className="w-[346px] h-[38px] absolute left-[16px] top-[811px]">
            <div className="flex w-[346px] h-[38px] p-[8px_10px] items-center gap-[6px] rounded-[4px]">
              <svg className="w-[36px] h-[35px]" width="36" height="35" viewBox="0 0 36 35" fill="none">
                <circle cx="18" cy="12.4989" r="4" stroke="white" strokeWidth="1.5"/>
                <path d="M11 26.4989V23.4989C11 21.2898 14.134 19.4989 18 19.4989C21.866 19.4989 25 21.2898 25 23.4989V26.4989" stroke="white" strokeWidth="1.5"/>
              </svg>
              <span className="text-[#FFF] font-['Helvetica'] text-[16px] font-normal leading-[120%]">Upgrade to Plus</span>
            </div>
            <div className="inline-flex p-[2px_5px] justify-center items-center gap-[10px] rounded-[4px] bg-[#A69E70] absolute left-[299px] top-[11px]">
              <span className="text-[#3A3A3B] font-['Helvetica'] text-[10px] font-normal leading-[120%]">NEW</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="w-full h-[52px] border-b border-[#ACACB1] bg-[#0F0F0F] flex items-center px-[11px]">
          <img 
            className="w-[52px] h-[53px] rounded-[10px]"
            src="https://api.builder.io/api/v1/image/assets/TEMP/2a282fb2fd1fbd80c4d142655ec43cf480662bdc?width=104" 
            alt="SaintVisionAI" 
          />
          <div className="ml-[25px] flex flex-col justify-center">
            <span className="text-[#FFF] font-['Inter'] text-[20px] font-normal leading-[120%]">SaintVisionAi-SaintGPT</span>
            <span className="text-[#FFF09C] font-['Karma'] text-[14px] font-normal leading-[120%] opacity-66">Cookin' Knowledge</span>
          </div>
          <div className="ml-auto">
            <svg className="w-[12px] h-[12px] cursor-pointer" width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 6V10C2 10.2652 2.10536 10.5196 2.29289 10.7071C2.48043 10.8946 2.73478 11 3 11H9C9.26522 11 9.51957 10.8946 9.70711 10.7071C9.89464 10.5196 10 10.2652 10 10V6" stroke="#8C8C8C" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M8 3L6 1L4 3" stroke="#8C8C8C" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M6 1V7.5" stroke="#8C8C8C" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto">
          {messages.map((message) => (
            <div 
              key={message.id}
              className={`flex w-full p-[28px_64px] items-start gap-[24px] border-b border-[#ACACB1] ${
                message.type === 'user' ? 'bg-[rgba(255,255,255,0.07)]' : 'bg-[#0F0F0F]'
              }`}
            >
              <img 
                className={`w-[36px] h-[36px] rounded-[10px] ${
                  message.type === 'user' ? 'border-2 border-[#FFF09C66] shadow-[0_4px_4px_0_rgba(0,0,0,0.25)]' : ''
                }`}
                src={message.avatar}
                alt={message.type === 'user' ? 'User Avatar' : 'Assistant Avatar'}
              />
              <div className="flex-1 text-[#FFF] font-['Helvetica'] text-[13px] font-normal leading-[180%] tracking-[0.52px] whitespace-pre-wrap">
                {message.content}
              </div>
              {message.type === 'assistant' && (
                <div className="flex items-center gap-[8px]">
                  <svg className="w-[12px] h-[12px] cursor-pointer" width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M8 2H9C9.26522 2 9.51957 2.10536 9.70711 2.29289C9.89464 2.48043 10 2.73478 10 3V10C10 10.2652 9.89464 10.5196 9.70711 10.7071C9.51957 10.8946 9.26522 11 9 11H3C2.73478 11 2.48043 10.8946 2.29289 10.7071C2.10536 10.5196 2 10.2652 2 10V3C2 2.73478 2.10536 2.48043 2.29289 2.29289C2.48043 2.10536 2.73478 2 3 2H4" stroke="#8C8C8C" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M7.5 1H4.5C4.22386 1 4 1.22386 4 1.5V2.5C4 2.77614 4.22386 3 4.5 3H7.5C7.77614 3 8 2.77614 8 2.5V1.5C8 1.22386 7.77614 1 7.5 1Z" stroke="#8C8C8C" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <svg className="w-[12px] h-[12px] cursor-pointer" width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <g clipPath="url(#clip0_342_418)">
                      <path d="M3.5 5.5L5.5 1C5.89782 1 6.27936 1.15804 6.56066 1.43934C6.84196 1.72064 7 2.10218 7 2.5V4.5H9.83C9.97495 4.49836 10.1185 4.52825 10.2508 4.58761C10.383 4.64697 10.5008 4.73437 10.5959 4.84376C10.6911 4.95315 10.7613 5.08191 10.8017 5.22113C10.8421 5.36034 10.8518 5.50668 10.83 5.65L10.14 10.15C10.1038 10.3885 9.98272 10.6058 9.79895 10.762C9.61519 10.9182 9.38116 11.0027 9.14 11H3.5M3.5 5.5V11M3.5 5.5H2C1.73478 5.5 1.48043 5.60536 1.29289 5.79289C1.10536 5.98043 1 6.23478 1 6.5V10C1 10.2652 1.10536 10.5196 1.29289 10.7071C1.48043 10.8946 1.73478 11 2 11H3.5" stroke="#8C8C8C" strokeLinecap="round" strokeLinejoin="round"/>
                    </g>
                    <defs>
                      <clipPath id="clip0_342_418">
                        <rect width="12" height="12" fill="white"/>
                      </clipPath>
                    </defs>
                  </svg>
                  <svg className="w-[12px] h-[12px] cursor-pointer" width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <g clipPath="url(#clip0_342_420)">
                      <path d="M8.50002 6.5L6.50002 11C6.10219 11 5.72066 10.842 5.43935 10.5607C5.15805 10.2794 5.00002 9.89782 5.00002 9.5V7.5H2.17002C2.02506 7.50164 1.88148 7.47175 1.74923 7.41239C1.61698 7.35303 1.49921 7.26563 1.40409 7.15624C1.30896 7.04685 1.23876 6.91809 1.19835 6.77887C1.15793 6.63966 1.14826 6.49332 1.17002 6.35L1.86002 1.85C1.89618 1.61154 2.0173 1.39419 2.20106 1.23799C2.38483 1.08179 2.61885 0.997271 2.86002 0.999998H8.50002M8.50002 6.5V0.999998M8.50002 6.5H9.83502C10.118 6.505 10.393 6.40593 10.6077 6.22159C10.8225 6.03725 10.9621 5.78047 11 5.5V2C10.9621 1.71953 10.8225 1.46275 10.6077 1.27841C10.393 1.09407 10.118 0.994993 9.83502 0.999998H8.50002" stroke="#8C8C8C" strokeLinecap="round" strokeLinejoin="round"/>
                    </g>
                    <defs>
                      <clipPath id="clip0_342_420">
                        <rect width="12" height="12" fill="white"/>
                      </clipPath>
                    </defs>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-[16px_64px_22px_64px]">
          <div className="w-[784px] h-[52px] relative mx-auto">
            <div className="w-full h-full border border-[#ACACB1] rounded-[16px] bg-[#FFF] shadow-[0_4px_4px_0_rgba(0,0,0,0.25),0_6px_4px_3px_rgba(0,0,0,0.05),0_4px_4px_3px_rgba(0,0,0,0.05),6px_0_4px_3px_rgba(0,0,0,0.05)] backdrop-blur-[3px]"></div>
            <input 
              className="w-full h-full bg-transparent border-none outline-none px-[14px] text-[#000] font-['Helvetica'] text-[16px] font-normal leading-[120%]"
              placeholder="Send a message"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleSendMessage();
                }
              }}
            />
            <svg 
              className="w-[16px] h-[16px] absolute right-[18px] top-[18px] cursor-pointer" 
              onClick={handleSendMessage}
              width="16" height="16" viewBox="0 0 16 16" fill="none"
            >
              <g clipPath="url(#clip0_342_442)">
                <path d="M0.5 1.16299C0.499943 0.990335 0.54459 0.820604 0.629595 0.670323C0.7146 0.520041 0.837068 0.394329 0.985076 0.305423C1.13308 0.216518 1.30159 0.167448 1.47419 0.162992C1.64679 0.158535 1.8176 0.198843 1.97 0.279992L14.838 7.11699C14.9982 7.20217 15.1323 7.32936 15.2258 7.48491C15.3192 7.64046 15.3686 7.81851 15.3686 7.99999C15.3686 8.18147 15.3192 8.35953 15.2258 8.51508C15.1323 8.67063 14.9982 8.79781 14.838 8.88299L1.969 15.72C1.81656 15.8009 1.64576 15.8411 1.47322 15.8364C1.30068 15.8318 1.13228 15.7826 0.98439 15.6936C0.836501 15.6046 0.714165 15.4789 0.629283 15.3286C0.5444 15.1783 0.499862 15.0086 0.5 14.836V10.33C0.499983 10.0967 0.581543 9.87071 0.730561 9.6912C0.87958 9.51168 1.08668 9.38992 1.316 9.34699L8.5 7.99999L1.316 6.65299C1.08668 6.61006 0.87958 6.4883 0.730561 6.30879C0.581543 6.12927 0.499983 5.9033 0.5 5.66999V1.16299Z" fill="#8C8C8C"/>
              </g>
              <defs>
                <clipPath id="clip0_342_442">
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
