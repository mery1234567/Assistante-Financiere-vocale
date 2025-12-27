'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { useApp } from '@/contexts/AppContext';
import { useVoice } from '@/hooks/useVoice';
import { Send, Mic, MicOff, Volume2, VolumeX, Trash2 } from 'lucide-react';

/**
 * Conversation Component
 * Handles text and voice interactions with the financial assistant
 */
export default function Conversation() {
  const { financialData, messages, addMessage, clearMessages } = useApp();
  const { isListening, isSpeaking, transcript, startListening, stopListening, speak, stopSpeaking } = useVoice();
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Check if voice recognition is supported
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!SpeechRecognition) {
        setVoiceSupported(false);
        console.warn('Speech Recognition not supported in this browser');
      }
    }
  }, []);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  /**
   * Send message to the API and get response
   */
  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim()) return;

    // Add user message
    addMessage({
      text: text.trim(),
      sender: 'user',
    });

    setInputText('');
    setIsLoading(true);

    try {
      // Call the LLM API
      const response = await fetch('/api/llm', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: text.trim(),
          financialData,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      
      // Parse JSON response with text and voice fields
      const responseText = data.text || data.response || 'Sorry, I could not generate a response.';
      const voiceText = data.voice || responseText;
      
      // Add assistant response
      addMessage({
        text: responseText,
        sender: 'assistant',
      });
      
      // Automatically speak the voice response
      if (voiceText && voiceText.trim()) {
        // Small delay to ensure message is added first
        setTimeout(() => {
          speak(voiceText);
        }, 300);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      addMessage({
        text: 'Sorry, I encountered an error. Please try again.',
        sender: 'assistant',
      });
    } finally {
      setIsLoading(false);
    }
  }, [financialData, addMessage]);

  // Update input when voice transcript is available (real-time)
  useEffect(() => {
    if (transcript) {
      console.log('Updating input with transcript:', transcript); // Debug log
      setInputText(transcript);
      // Auto-focus the textarea when transcript updates
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }
  }, [transcript]);

  /**
   * Handle form submission
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputText);
  };

  /**
   * Handle Enter key in textarea (Enter to send, Shift+Enter for new line)
   */
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (inputText.trim() && !isLoading && !isListening) {
        sendMessage(inputText);
      }
    }
  };

  /**
   * Toggle voice input
   */
  const toggleVoiceInput = () => {
    if (isListening) {
      stopListening();
      // Keep transcript in input when stopping
      if (transcript && transcript.trim()) {
        setInputText(transcript);
      }
    } else {
      setInputText(''); // Clear input when starting new voice input
      console.log('Starting voice input...'); // Debug log
      startListening();
    }
  };

  /**
   * Handle voice input completion - send the message
   */
  const handleVoiceComplete = () => {
    if (isListening) {
      stopListening();
    }
    // Wait a bit for final transcript, then send
    setTimeout(() => {
      const finalText = transcript || inputText;
      if (finalText && finalText.trim()) {
        sendMessage(finalText);
        setInputText('');
      }
    }, 300);
  };

  /**
   * Play the last assistant message as speech
   */
  const playLastResponse = () => {
    const lastAssistantMessage = [...messages].reverse().find(msg => msg.sender === 'assistant');
    if (lastAssistantMessage) {
      speak(lastAssistantMessage.text);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-300px)] min-h-[500px] sm:min-h-[600px]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-600 bg-clip-text text-transparent mb-1.5 tracking-tight">
            Financial Assistant
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">Ask me anything about your finances</p>
        </div>
        <div className="flex gap-2.5">
          {messages.length > 0 && (
            <>
              <button
                onClick={playLastResponse}
                disabled={isSpeaking}
                className="p-3 rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 text-indigo-700 hover:from-indigo-100 hover:to-violet-100 disabled:opacity-50 transition-all transform hover:scale-105 shadow-md hover:shadow-lg border border-indigo-100"
                title="Play last response"
              >
                {isSpeaking ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>
              <button
                onClick={clearMessages}
                className="p-3 rounded-xl bg-gradient-to-br from-rose-50 to-red-50 text-rose-700 hover:from-rose-100 hover:to-red-100 transition-all transform hover:scale-105 shadow-md hover:shadow-lg border border-rose-100"
                title="Clear conversation"
              >
                <Trash2 size={20} />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto mb-5 sm:mb-6 space-y-3 sm:space-y-4 p-4 sm:p-6 bg-gradient-to-br from-slate-50/80 to-slate-100/50 rounded-2xl sm:rounded-3xl shadow-inner border border-slate-200/50">
        {messages.length === 0 ? (
          <div className="text-center text-slate-600 py-12 sm:py-16">
            <div className="inline-block mb-5 text-5xl sm:text-6xl animate-float">👋</div>
            <p className="text-xl sm:text-2xl font-bold text-slate-800 mb-3 tracking-tight">Welcome to FinCoach Voice!</p>
            <p className="text-slate-600 max-w-md mx-auto text-sm sm:text-base leading-relaxed">
              Ask me about your budget, spending, savings, or get financial advice.
              <br />
              <span className="font-semibold">You can type or use the microphone button to speak.</span>
            </p>
            <div className="mt-6 flex justify-center gap-2.5 flex-wrap">
              <span className="px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-xs sm:text-sm text-slate-700 shadow-sm border border-slate-200/50"> "How is my budget?"</span>
              <span className="px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-xs sm:text-sm text-slate-700 shadow-sm border border-slate-200/50"> "What's my savings rate?"</span>
              <span className="px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-xs sm:text-sm text-slate-700 shadow-sm border border-slate-200/50"> "Give me financial advice"</span>
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
            >
              <div
                className={`max-w-[85%] sm:max-w-[80%] rounded-2xl px-4 sm:px-5 py-3.5 sm:py-4 shadow-md ${
                  message.sender === 'user'
                    ? 'bg-white text-black border border-slate-300'
                    : 'bg-white text-slate-800 border border-slate-200/50'
                }`}
              >
                <p className="whitespace-pre-wrap break-words text-sm sm:text-base leading-relaxed text-black">{message.text}</p>
                <p className={`text-xs mt-2 ${
                  message.sender === 'user' ? 'text-slate-500' : 'text-slate-500'
                }`}>
                  {new Date(message.timestamp).toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))
        )}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200/50 rounded-2xl px-5 sm:px-6 py-3.5 sm:py-4 shadow-sm">
              <div className="flex gap-2">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-lg border border-slate-200 w-full">
        <form onSubmit={handleSubmit} className="w-full">
          <div className="relative w-full mb-3">
            <textarea
              ref={inputRef}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={isListening ? "🎤 Listening... Speak now..." : "Type your message here or click the microphone to use voice input"}
              rows={3}
              className="w-full px-5 sm:px-6 py-4 sm:py-5 pr-14 sm:pr-16 rounded-xl sm:rounded-2xl border-2 border-slate-300 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white shadow-sm transition-all text-base sm:text-lg placeholder:text-slate-400 resize-none"
              disabled={isLoading || isListening}
              style={{ minHeight: '80px' }}
            />
            <button
              type="button"
              onClick={toggleVoiceInput}
              disabled={isLoading || !voiceSupported}
              className={`absolute right-3 sm:right-4 bottom-3 sm:bottom-4 p-3.5 sm:p-4 rounded-xl transition-all transform hover:scale-110 z-10 ${
                isListening
                  ? 'bg-gradient-to-br from-rose-500 to-red-600 text-white shadow-lg animate-pulse ring-2 ring-rose-300'
                  : voiceSupported
                  ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700 shadow-md'
                  : 'bg-gray-400 text-white cursor-not-allowed opacity-50'
              }`}
              title={
                !voiceSupported 
                  ? 'Voice input not supported in this browser. Please use Chrome or Edge.' 
                  : isListening 
                  ? 'Stop listening (click to stop and send)' 
                  : 'Start voice input (click to speak)'
              }
            >
              {isListening ? <MicOff size={24} /> : <Mic size={24} />}
            </button>
          </div>
          <div className="flex items-center justify-between gap-3">
            <button
              type="submit"
              disabled={!inputText.trim() || isLoading || isListening}
              className="px-8 sm:px-10 py-4 sm:py-5 bg-white border-2 border-indigo-500 text-black rounded-xl sm:rounded-2xl hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-semibold flex items-center justify-center gap-2.5 shadow-md hover:shadow-lg transform hover:scale-105 disabled:transform-none text-base sm:text-lg"
            >
              <Send size={22} className="text-black" />
              <span className="text-black">Send</span>
            </button>
            <p className="text-xs sm:text-sm text-slate-500">
              💡 Tip: Press Enter to send, or click the microphone icon for voice input
            </p>
          </div>
        </form>
      </div>

      {/* Voice input status */}
      {isListening && (
        <div className="mt-3 sm:mt-4 text-center p-4 sm:p-5 bg-gradient-to-r from-indigo-50/90 to-purple-50/90 backdrop-blur-sm rounded-xl sm:rounded-2xl border-2 border-indigo-200/50 shadow-lg">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <p className="text-base sm:text-lg text-indigo-700 font-bold">
              🎤 Listening... Speak your question
            </p>
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={handleVoiceComplete}
              className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold transition-all shadow-md hover:shadow-lg"
            >
              ✓ Done Speaking - Send Message
            </button>
            <button
              onClick={toggleVoiceInput}
              className="px-6 py-2.5 bg-white border-2 border-indigo-300 text-indigo-700 rounded-lg hover:bg-indigo-50 font-semibold transition-all"
            >
              Cancel
            </button>
          </div>
          <p className="text-xs text-slate-600 mt-3">
            Your speech will appear in the text box above in real-time
          </p>
        </div>
      )}
    </div>
  );
}

