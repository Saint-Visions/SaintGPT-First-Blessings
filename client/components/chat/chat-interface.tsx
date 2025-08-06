import React, { useState } from "react";
import ProfilePictureUpload from "../profile/ProfilePictureUpload";
import VoiceInteraction from "../voice/VoiceInteraction";
import FileUpload from "../upload/FileUpload";

interface ChatInterfaceProps {
  showHistory: boolean;
  onShowHistory?: () => void;
  onHideHistory?: () => void;
  onShowPricing: () => void;
}

export default function ChatInterface({
  showHistory,
  onShowHistory,
  onHideHistory,
  onShowPricing,
}: ChatInterfaceProps) {
  const [message, setMessage] = useState("");
  const [userProfileImage, setUserProfileImage] = useState(
    "https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2F1e8a746fd2a8c3db6032c32b68a1e8fcef585196",
  );
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [showFileUpload, setShowFileUpload] = useState(false);
  const [conversation, setConversation] = useState<
    Array<{ role: "user" | "assistant"; content: string; files?: File[] }>
  >([
    {
      role: "user",
      content: "Write an email for leave.",
    },
    {
      role: "assistant",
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
    },
    {
      role: "user",
      content:
        "Can you add, I will be reachable on phone, however there can be some challenges with signal connectivity.",
    },
  ]);

  const historyItems = [
    { title: "Leave Request Email", active: true },
    { title: "Summarize Book" },
    { title: "Email Review" },
    { title: "Categories Employees based on Data" },
    { title: "Birthday wish for colleague" },
    { title: "Essay on Moon" },
  ];

  const previousDays = [
    { title: "Share the Itinerary to Paris" },
    { title: "Common HR Interview Questions" },
    { title: "Best AI Tools List" },
    { title: "Rephrase the Sentences" },
    { title: "Tell me some Jokes" },
    { title: "Tell me some facts" },
  ];

  const earlierMonth = [
    { title: "Help me create Fitness Routine" },
    { title: "Help me create Diet Chart" },
    { title: "Help me being more Flexible" },
  ];

  const handleSendMessage = () => {
    if (message.trim() || uploadedFiles.length > 0) {
      const newMessage = {
        role: "user" as const,
        content: message,
        files: uploadedFiles.length > 0 ? uploadedFiles : undefined,
      };

      setConversation([...conversation, newMessage]);
      setMessage("");
      setUploadedFiles([]);
      setShowFileUpload(false);

      // Simulate assistant response
      setTimeout(() => {
        const responseContent =
          uploadedFiles.length > 0
            ? `I've received ${uploadedFiles.length} file(s): ${uploadedFiles.map((f) => f.name).join(", ")}. ${message || "How can I help you with these files?"}`
            : "This is a simulated response from SaintVisionAI with your Azure Agent integration.";

        setConversation((prev) => [
          ...prev,
          {
            role: "assistant",
            content: responseContent,
          },
        ]);
      }, 1000);
    }
  };

  const handleVoiceInput = (text: string) => {
    setMessage(text);
    setIsListening(false);
  };

  const handleSpeakText = (text: string) => {
    setIsSpeaking(!!text);
  };

  const handleFileUpload = (files: File[]) => {
    setUploadedFiles((prev) => [...prev, ...files]);
    setShowFileUpload(false);
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] flex">
      {/* Sidebar - only show if showHistory is true */}
      {showHistory && (
        <div className="w-[362px] bg-[#1E1E1E] border-r border-[#3A3A3B] flex flex-col">
          {/* SaintVision Header */}
          <div className="p-4 border-b border-[#3A3A3B]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-[52px] h-[53px] rounded-lg flex items-center justify-center">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2F2503f44ad962790d55eb29e67518f327bad33633"
                  alt="SaintVisionAI"
                  className="w-8 h-8 rounded"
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
            <button className="w-full flex items-center gap-3 p-2 border border-[#464647] rounded hover:bg-white/5 transition-colors">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 5V19M5 12H19"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-white text-[16px] font-['Helvetica']">
                New Chat
              </span>
            </button>
          </div>

          {/* Chat History */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Today */}
            <div>
              <h3 className="text-[#6F6F70] text-[13px] font-bold font-['Helvetica'] mb-2">
                Today
              </h3>
              <div className="space-y-1">
                {historyItems.map((item, index) => (
                  <button
                    key={index}
                    className={`w-full flex items-center gap-2 p-2 rounded text-left hover:bg-white/5 transition-colors ${
                      item.active ? "bg-white/10" : ""
                    }`}
                  >
                    <div className="w-4 h-4 border border-white rounded-sm"></div>
                    <span className="text-white text-[16px] font-['Helvetica'] truncate">
                      {item.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Previous 7 Days */}
            <div>
              <h3 className="text-[#6F6F70] text-[13px] font-bold font-['Helvetica'] mb-2">
                Previous 7 Days
              </h3>
              <div className="space-y-1">
                {previousDays.map((item, index) => (
                  <button
                    key={index}
                    className="w-full flex items-center gap-2 p-2 rounded text-left hover:bg-white/5 transition-colors"
                  >
                    <div className="w-4 h-4 border border-white rounded-sm"></div>
                    <span className="text-white text-[16px] font-['Helvetica'] truncate">
                      {item.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Earlier this month */}
            <div>
              <h3 className="text-[#6F6F70] text-[13px] font-bold font-['Helvetica'] mb-2">
                Earlier this month
              </h3>
              <div className="space-y-1">
                {earlierMonth.map((item, index) => (
                  <button
                    key={index}
                    className="w-full flex items-center gap-2 p-2 rounded text-left hover:bg-white/5 transition-colors"
                  >
                    <div className="w-4 h-4 border border-white rounded-sm"></div>
                    <span className="text-white text-[16px] font-['Helvetica'] truncate">
                      {item.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-[#3A3A3B] space-y-2">
            <button
              onClick={onShowPricing}
              className="w-full flex items-center gap-2 p-2 rounded hover:bg-white/5 transition-colors"
            >
              <span className="text-white text-[16px] font-['Helvetica']">
                Upgrade to Enterprise
              </span>
              <span className="ml-auto bg-[#A69E70] text-black text-[10px] font-bold px-1 py-0.5 rounded">
                NEW
              </span>
            </button>

            <div className="w-full flex items-center gap-2 p-2 rounded">
              <ProfilePictureUpload
                currentImageUrl={userProfileImage}
                onImageChange={setUserProfileImage}
              />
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
            </div>
          </div>
        </div>
      )}

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-[#0F0F0F] border-b border-[#ACACB1] p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {!showHistory && onShowHistory && (
              <button
                onClick={onShowHistory}
                className="text-white hover:text-[#FFF09C] transition-colors"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 12L3 6M3 6L9 6M3 6L9 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 6H21V18H9V6Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}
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

            {showHistory && onHideHistory && (
              <button
                onClick={onHideHistory}
                className="text-white hover:text-[#FFF09C] transition-colors"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18 6L6 18M6 6L18 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto">
          {conversation.map((msg, index) => (
            <div
              key={index}
              className={`border-b border-[#ACACB1] p-6 ${msg.role === "user" ? "bg-white/5" : "bg-[#0F0F0F]"}`}
            >
              <div className="max-w-4xl mx-auto flex gap-6">
                <div className="w-9 h-9 flex-shrink-0 rounded-lg overflow-hidden">
                  {msg.role === "user" ? (
                    <div
                      className="w-full h-full rounded-lg bg-cover bg-center bg-no-repeat"
                      style={{ backgroundImage: `url('${userProfileImage}')` }}
                    ></div>
                  ) : (
                    <img
                      src="https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2Fa944de873a0ad25aa1c870eb16dbf2789f6c8971"
                      alt="Assistant"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="flex-1">
                  <div className="text-white text-[13px] font-['Helvetica'] whitespace-pre-wrap leading-[23.4px]">
                    {msg.content}
                  </div>
                  {msg.role === "assistant" && (
                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={() => {
                          if ("speechSynthesis" in window) {
                            if (window.speechSynthesis.speaking) {
                              window.speechSynthesis.cancel();
                            } else {
                              const utterance = new SpeechSynthesisUtterance(
                                msg.content,
                              );
                              utterance.rate = 0.9;
                              window.speechSynthesis.speak(utterance);
                            }
                          }
                        }}
                        className="text-[#8C8C8C] hover:text-white transition-colors"
                        title="Read aloud"
                      >
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M11 5L6 9H2V15H6L11 19V5Z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M19.07 4.93C20.9445 6.80448 20.9445 9.89552 19.07 11.77M15.54 8.46C16.4774 9.39764 16.4774 10.9024 15.54 11.84"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                      <button
                        className="text-[#8C8C8C] hover:text-white transition-colors"
                        title="Copy"
                      >
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M16 4H18C19.1046 4 20 4.89543 20 6V18C20 19.1046 19.1046 20 18 20H6C4.89543 20 4 19.1046 4 18V6C4 4.89543 4.89543 4 6 4H8M16 4V2M16 4V6M8 4V2M8 4V6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                      <button
                        className="text-[#8C8C8C] hover:text-white transition-colors"
                        title="Thumbs down"
                      >
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M7 10L12 15L17 10"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                      <button
                        className="text-[#8C8C8C] hover:text-white transition-colors"
                        title="Thumbs up"
                      >
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M7 14L12 9L17 14"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-6 border-t border-[#ACACB1]">
          <div className="max-w-4xl mx-auto space-y-4">
            {/* File Upload Area */}
            {showFileUpload && (
              <FileUpload
                onFileUpload={handleFileUpload}
                maxFiles={3}
                maxFileSize={10}
                className="mb-4"
              />
            )}

            {/* Uploaded Files Display */}
            {uploadedFiles.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {uploadedFiles.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-[#1E1E1E] border border-[#3A3A3B] rounded-lg px-3 py-2"
                  >
                    <svg
                      className="w-4 h-4 text-[#FFF09C]"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M14 2V8H20"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-white text-sm truncate max-w-xs">
                      {file.name}
                    </span>
                    <button
                      onClick={() =>
                        setUploadedFiles((files) =>
                          files.filter((_, i) => i !== index),
                        )
                      }
                      className="text-[#8C8C8C] hover:text-red-400 transition-colors"
                    >
                      <svg
                        className="w-3 h-3"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M18 6L6 18M6 6L18 18"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Voice Interaction */}
            <VoiceInteraction
              onVoiceInput={handleVoiceInput}
              onSpeakText={handleSpeakText}
              isListening={isListening}
              isSpeaking={isSpeaking}
              className="mb-4"
            />

            {/* Input Box with Controls */}
            <div className="relative">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Ask SaintVisionAI anything..."
                className="w-full h-[52px] px-4 pr-24 bg-white border border-[#ACACB1] rounded-2xl shadow-lg text-black text-[16px] font-['Helvetica'] outline-none focus:border-[#FFF09C] transition-colors"
              />

              {/* File Upload Button */}
              <button
                onClick={() => setShowFileUpload(!showFileUpload)}
                className="absolute right-16 top-1/2 -translate-y-1/2 text-[#8C8C8C] hover:text-black transition-colors"
                title="Attach files"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M21.44 11.05L12.25 20.24C11.1242 21.3658 9.59722 21.9983 8.005 21.9983C6.41278 21.9983 4.88583 21.3658 3.76 20.24C2.63417 19.1142 2.00166 17.5872 2.00166 15.995C2.00166 14.4028 2.63417 12.8758 3.76 11.75L12.33 3.18C13.0806 2.42944 14.0978 2.00727 15.16 2.00727C16.2222 2.00727 17.2394 2.42944 17.99 3.18C18.7406 3.93056 19.1627 4.94778 19.1627 6.01C19.1627 7.07222 18.7406 8.08944 17.99 8.84L9.41 17.41C9.03494 17.7851 8.52556 17.9961 8 17.9961C7.47444 17.9961 6.96506 17.7851 6.59 17.41C6.21494 17.0349 6.00389 16.5256 6.00389 16C6.00389 15.4744 6.21494 14.9651 6.59 14.59L14.71 6.48"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* Send Button */}
              <button
                onClick={handleSendMessage}
                disabled={!message.trim() && uploadedFiles.length === 0}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] hover:text-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M7 11L12 6L17 11M12 18V7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            <div className="text-center mt-4">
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
  );
}
