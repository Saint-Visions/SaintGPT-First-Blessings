import React, { useState, useRef, useEffect } from "react";
import { useFeatureGate } from "../../contexts/PlanContext";

interface VoiceInteractionProps {
  onVoiceInput: (text: string) => void;
  onSpeakText: (text: string) => void;
  isListening?: boolean;
  isSpeaking?: boolean;
  className?: string;
}

export default function VoiceInteraction({
  onVoiceInput,
  onSpeakText,
  isListening = false,
  isSpeaking = false,
  className = "",
}: VoiceInteractionProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [isSupported, setIsSupported] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const { canUse, remainingUsage, upgrade } = useFeatureGate("voice");

  useEffect(() => {
    // Check if Web Speech API is supported
    const speechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    setIsSupported(
      !!speechRecognition && !!navigator.mediaDevices?.getUserMedia,
    );
  }, []);

  const startRecording = async () => {
    if (!canUse) {
      alert(
        `Voice feature limit reached. You have ${remainingUsage} uses remaining. Upgrade to unlimited?`,
      );
      if (confirm("Would you like to upgrade to unlimited voice features?")) {
        upgrade();
      }
      return;
    }

    if (!isSupported) {
      alert(
        "Voice recording is not supported in your browser. Please use Chrome, Edge, or Safari.",
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      // Web Speech API for real-time transcription
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();

      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onresult = (event) => {
        let finalTranscript = "";
        let interimTranscript = "";

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        setTranscript(finalTranscript || interimTranscript);
      };

      recognition.onend = () => {
        setIsRecording(false);
        if (transcript.trim()) {
          onVoiceInput(transcript);
          setTranscript("");
        }
      };

      recognition.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        setIsRecording(false);
      };

      recognition.start();
      setIsRecording(true);

      // Also record audio for backup processing via AssemblyAI
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: "audio/webm;codecs=opus",
      });

      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.start(100);
    } catch (error) {
      console.error("Error starting recording:", error);
      alert("Could not access microphone. Please check permissions.");
    }
  };

  const stopRecording = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
    }

    // Stop speech recognition
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
    }

    setIsRecording(false);
  };

  const speakText = (text: string) => {
    if (!canUse) {
      alert("Voice feature limit reached. Upgrade for unlimited access.");
      return;
    }

    if ("speechSynthesis" in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 0.8;

      // Use a more natural voice if available
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(
        (voice) =>
          voice.name.includes("Microsoft") ||
          voice.name.includes("Google") ||
          voice.name.includes("Alex") ||
          voice.lang.startsWith("en"),
      );

      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      utterance.onstart = () => onSpeakText(text);
      utterance.onend = () => onSpeakText("");

      window.speechSynthesis.speak(utterance);
    } else {
      alert("Text-to-speech is not supported in your browser.");
    }
  };

  if (!isSupported) {
    return (
      <div className={`text-center p-4 ${className}`}>
        <p className="text-[#8C8C8C] text-sm">
          Voice features are not supported in your browser.
          <br />
          Please use Chrome, Edge, or Safari for voice interaction.
        </p>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Microphone Button */}
      <button
        onClick={isRecording ? stopRecording : startRecording}
        disabled={!canUse && remainingUsage === 0}
        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
          isRecording
            ? "bg-red-500 hover:bg-red-600 shadow-lg"
            : canUse
              ? "bg-[#128455] hover:bg-[#0f6d46] shadow-md"
              : "bg-gray-500 cursor-not-allowed"
        }`}
        title={isRecording ? "Stop recording" : "Start voice input"}
      >
        {isRecording ? (
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="6" y="6" width="12" height="12" fill="white" rx="2" />
          </svg>
        ) : (
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 1C10.3431 1 9 2.34315 9 4V12C9 13.6569 10.3431 15 12 15C13.6569 15 15 13.6569 15 12V4C15 2.34315 13.6569 1 12 1Z"
              fill="white"
            />
            <path
              d="M19 10V12C19 16.4183 15.4183 20 11 20H11C6.58172 20 3 16.4183 3 12V10"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M12 20V23"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M8 23H16"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </button>

      {/* Voice Status */}
      {isRecording && (
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-white text-sm">Listening...</span>
          {transcript && (
            <span className="text-[#8C8C8C] text-xs max-w-xs truncate">
              "{transcript}"
            </span>
          )}
        </div>
      )}

      {/* Usage Indicator for Free Users */}
      {!canUse && remainingUsage !== undefined && (
        <div className="text-xs text-[#8C8C8C]">
          {remainingUsage > 0 ? `${remainingUsage} left` : "Limit reached"}
        </div>
      )}
    </div>
  );
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}
