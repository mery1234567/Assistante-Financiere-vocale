'use client';

import { useState, useRef, useEffect } from 'react';

interface UseVoiceReturn {
  isListening: boolean;
  isSpeaking: boolean;
  transcript: string;
  startListening: () => void;
  stopListening: () => void;
  speak: (text: string) => void;
  stopSpeaking: () => void;
}

/**
 * Custom hook for voice input/output using Web Speech API
 */
export function useVoice(): UseVoiceReturn {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef<any>(null);
  const synthesisRef = useRef<SpeechSynthesisUtterance | null>(null);
  const shouldContinueRef = useRef(false);
  const finalTranscriptRef = useRef('');

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      
      if (SpeechRecognitionClass) {
        const recognition = new SpeechRecognitionClass();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
          console.log('Speech recognition started'); // Debug log
          setIsListening(true);
          finalTranscriptRef.current = '';
          setTranscript('');
        };

        recognition.onresult = (event: SpeechRecognitionEvent) => {
          let interimTranscript = '';
          let finalTranscript = '';

          // Process all results
          for (let i = 0; i < event.results.length; i++) {
            const result = event.results[i];
            const transcript = result[0].transcript;
            
            if (result.isFinal) {
              finalTranscript += transcript + ' ';
              // Add to final transcript ref
              finalTranscriptRef.current += transcript + ' ';
            } else {
              interimTranscript += transcript;
            }
          }

          // Combine accumulated final transcript with current interim
          const combinedTranscript = (finalTranscriptRef.current.trim() + ' ' + interimTranscript).trim();
          
          if (combinedTranscript) {
            setTranscript(combinedTranscript);
            console.log('Transcript updated - Final:', finalTranscriptRef.current, 'Interim:', interimTranscript); // Debug log
          }
        };

        recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
          console.error('Speech recognition error:', event.error, event.message);
          if (event.error === 'no-speech') {
            // Don't stop on no-speech, just continue listening
            return;
          }
          if (event.error === 'aborted' || event.error === 'network') {
            // These errors might be recoverable
            return;
          }
          setIsListening(false);
          shouldContinueRef.current = false;
        };

        recognition.onend = () => {
          console.log('Speech recognition ended'); // Debug log
          setIsListening(false);
          shouldContinueRef.current = false;
        };

        recognitionRef.current = recognition;
      } else {
        console.warn('Speech Recognition API not supported in this browser');
      }
    }
  }, []);

  const startListening = () => {
    if (recognitionRef.current) {
      try {
        shouldContinueRef.current = true;
        finalTranscriptRef.current = '';
        setTranscript(''); // Clear previous transcript
        if (!isListening) {
          recognitionRef.current.start();
          console.log('Attempting to start speech recognition...');
        }
      } catch (error: any) {
        console.error('Error starting speech recognition:', error);
        // If already started, try to stop and restart
        if (error.message && error.message.includes('already started')) {
          try {
            recognitionRef.current.stop();
            setTimeout(() => {
              recognitionRef.current.start();
            }, 100);
          } catch (e) {
            console.error('Error restarting:', e);
          }
        }
      }
    } else {
      console.warn('Speech recognition not available');
      alert('Voice input is not supported in this browser. Please use Chrome, Edge, or Safari.');
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      try {
        shouldContinueRef.current = false; // Stop auto-restart
        recognitionRef.current.stop();
        setIsListening(false);
      } catch (error) {
        console.error('Error stopping speech recognition:', error);
      }
    }
  };

  const speak = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      // Stop any ongoing speech
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      utterance.onstart = () => {
        setIsSpeaking(true);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
      };

      utterance.onerror = (event) => {
        console.error('Speech synthesis error:', event);
        setIsSpeaking(false);
      };

      synthesisRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    } else {
      console.warn('Speech Synthesis API not supported in this browser');
    }
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current && isListening) {
        recognitionRef.current.stop();
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isListening]);

  return {
    isListening,
    isSpeaking,
    transcript,
    startListening,
    stopListening,
    speak,
    stopSpeaking,
  };
}


