import { useState } from 'react';

interface Message {
  id: number;
  type: 'user' | 'assistant';
  content: string;
  avatar: string;
}

interface UseChatReturn {
  messages: Message[];
  isLoading: boolean;
  sendMessage: (content: string) => Promise<void>;
  clearMessages: () => void;
}

// Environment variables for Azure OpenAI
const AZURE_OPENAI_ENDPOINT = import.meta.env.VITE_AZURE_OPENAI_ENDPOINT;
const AZURE_OPENAI_API_KEY = import.meta.env.VITE_AZURE_OPENAI_API_KEY;
const AZURE_OPENAI_DEPLOYMENT_NAME = import.meta.env.VITE_AZURE_OPENAI_DEPLOYMENT_NAME;

export function useChat(): UseChatReturn {
  const [messages, setMessages] = useState<Message[]>([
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
  
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (content: string) => {
    if (!content.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      type: 'user',
      content,
      avatar: 'https://api.builder.io/api/v1/image/assets/TEMP/8a526cb741cf0ef5f3cfa582ae2dcc9add461468?width=72'
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Prepare conversation history for Azure OpenAI
      const conversationHistory = messages.map(msg => ({
        role: msg.type === 'user' ? 'user' : 'assistant',
        content: msg.content
      }));

      // Add the new user message to the conversation
      conversationHistory.push({
        role: 'user',
        content
      });

      // Call Azure OpenAI API
      const response = await fetch(`${AZURE_OPENAI_ENDPOINT}/openai/deployments/${AZURE_OPENAI_DEPLOYMENT_NAME}/chat/completions?api-version=2024-02-15-preview`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-key': AZURE_OPENAI_API_KEY!,
        },
        body: JSON.stringify({
          messages: [
            {
              role: 'system',
              content: 'You are SaintGPT, an AI assistant from SaintVisionAI. You are knowledgeable, helpful, and professional. You are designed to assist with various tasks while maintaining the high-quality standards that SaintVisionAI is known for. Always provide thoughtful, accurate, and helpful responses.'
            },
            ...conversationHistory
          ],
          max_tokens: 2000,
          temperature: 0.7,
          top_p: 0.9,
          frequency_penalty: 0,
          presence_penalty: 0,
        }),
      });

      if (!response.ok) {
        throw new Error(`Azure OpenAI API error: ${response.status}`);
      }

      const data = await response.json();
      const assistantResponse = data.choices[0].message.content;

      // Add assistant message
      const assistantMessage: Message = {
        id: messages.length + 2,
        type: 'assistant',
        content: assistantResponse,
        avatar: 'https://api.builder.io/api/v1/image/assets/TEMP/5a58279621215dbe35176e241cc83efdc946c58d?width=72'
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message to Azure OpenAI:', error);
      
      // Add error message
      const errorMessage: Message = {
        id: messages.length + 2,
        type: 'assistant',
        content: 'I apologize, but I encountered an error while processing your request. Please try again later.',
        avatar: 'https://api.builder.io/api/v1/image/assets/TEMP/5a58279621215dbe35176e241cc83efdc946c58d?width=72'
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearMessages = () => {
    setMessages([]);
  };

  return {
    messages,
    isLoading,
    sendMessage,
    clearMessages,
  };
}
