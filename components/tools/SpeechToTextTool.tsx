import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Mic, MicOff, Copy, Trash2 } from 'lucide-react';

// FIX: Add type definitions for the Web Speech API to resolve TypeScript errors.
// The SpeechRecognition API is not yet a web standard and is not included in default TypeScript lib files.
interface SpeechRecognitionEvent extends Event {
  readonly resultIndex: number;
  readonly results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
  readonly length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  readonly isFinal: boolean;
  readonly length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionAlternative {
  readonly transcript: string;
  readonly confidence: number;
}

interface SpeechRecognitionErrorEvent extends Event {
  readonly error: string;
  readonly message: string;
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: (this: SpeechRecognition, ev: Event) => any;
  onend: (this: SpeechRecognition, ev: Event) => any;
  onerror: (this: SpeechRecognition, ev: SpeechRecognitionErrorEvent) => any;
  onresult: (this: SpeechRecognition, ev: SpeechRecognitionEvent) => any;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

interface SpeechRecognitionStatic {
  new (): SpeechRecognition;
}

declare global {
  interface Window {
    SpeechRecognition: SpeechRecognitionStatic;
    webkitSpeechRecognition: SpeechRecognitionStatic;
  }
}


const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
const isSpeechRecognitionSupported = !!SpeechRecognitionAPI;

export const SpeechToTextTool: React.FC = () => {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [error, setError] = useState<string | null>(null);

    const recognitionRef = useRef<SpeechRecognition | null>(null);

    // Initialize the recognition engine once
    useEffect(() => {
        if (!isSpeechRecognitionSupported) {
            setError("Speech recognition is not supported in this browser.");
            return;
        }

        const recognition = new SpeechRecognitionAPI();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            setIsListening(true);
            setError(null);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.onerror = (event) => {
            setIsListening(false);
             if (event.error === 'no-speech') {
                 setError('No speech was detected. Please try again.');
            } else if (event.error === 'audio-capture') {
                 setError('Microphone not found. Ensure a microphone is connected.');
            } else if (event.error === 'not-allowed') {
                setError('Permission to use microphone was denied. Please allow microphone access in your browser settings.');
            } else {
                 setError(`An error occurred: ${event.error}`);
            }
        };

        recognition.onresult = (event) => {
            let fullTranscript = '';
            for (let i = 0; i < event.results.length; i++) {
                fullTranscript += event.results[i][0].transcript;
            }
            setTranscript(fullTranscript);
        };

        recognitionRef.current = recognition;

        return () => {
            recognitionRef.current?.abort();
        };
    }, []);

    const handleToggleListening = useCallback(() => {
        if (!recognitionRef.current) return;

        if (isListening) {
            recognitionRef.current.stop();
        } else {
            setTranscript(''); // Clear on start
            try {
                recognitionRef.current.start();
            } catch (err) {
                console.error("Error starting speech recognition:", err);
                setError("Could not start listening. Please try again.");
            }
        }
    }, [isListening]);
    
    const handleCopy = useCallback(() => {
        if (transcript) {
            navigator.clipboard.writeText(transcript.trim());
        }
    }, [transcript]);

    const handleClear = useCallback(() => {
        setTranscript('');
    }, []);


    if (!isSpeechRecognitionSupported) {
        return (
            <div className="text-center p-8 bg-[#1c222d]/50 rounded-lg">
                <h3 className="text-2xl font-bold text-red-500 mb-4">Unsupported Browser</h3>
                <p className="text-gray-300">
                    Sorry, the Speech-to-Text feature is not supported by your current browser. Please try Chrome or Edge.
                </p>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full space-y-4" style={{minHeight: '400px'}}>
            <div className="relative flex-grow">
                <textarea
                    value={transcript}
                    readOnly
                    placeholder={isListening ? "Listening..." : "Click 'Start Listening' and speak. Your words will appear here."}
                    className="w-full h-full bg-[#12151a] border border-[#42f8f5]/30 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#42f8f5] transition-all duration-300 resize-none absolute inset-0"
                    aria-label="Transcription output"
                />
                 <div className="absolute bottom-3 right-3 flex gap-2">
                     <button
                        onClick={handleCopy}
                        disabled={!transcript}
                        className="p-2 bg-[#1c222d] rounded-full text-gray-300 hover:text-[#42f8f5] hover:bg-[#2a3240] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Copy text"
                    >
                        <Copy size={18} />
                    </button>
                    <button
                        onClick={handleClear}
                        disabled={!transcript}
                        className="p-2 bg-[#1c222d] rounded-full text-gray-300 hover:text-red-500 hover:bg-[#2a3240] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Clear text"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>

            {error && <p className="text-center text-red-400 py-2">{error}</p>}

            <div className="flex items-center justify-center pt-4 border-t border-[#42f8f5]/20 flex-shrink-0">
                <button
                    onClick={handleToggleListening}
                    className={`flex items-center gap-3 px-8 py-4 rounded-full text-lg font-bold transition-all duration-300 relative overflow-hidden ${
                        isListening
                        ? 'bg-red-600 text-white hover:bg-red-700'
                        : 'bg-[#42f8f5] text-[#0d0f14] hover:glow-shadow'
                    }`}
                >
                    {isListening && <span className="absolute top-0 left-0 w-full h-full bg-white/10 animate-pulse"></span>}
                    {isListening ? <MicOff size={24} /> : <Mic size={24} />}
                    <span className="relative">{isListening ? 'Stop Listening' : 'Start Listening'}</span>
                </button>
            </div>
        </div>
    );
};
