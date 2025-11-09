import React, { useState, useEffect, useCallback } from 'react';
import { Volume2, Play, Pause, Square } from 'lucide-react';

export const TextToSpeechTool: React.FC = () => {
    const [text, setText] = useState('Hello, world! Welcome to the future of utility tools.');
    const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
    const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('');
    const [rate, setRate] = useState(1);
    const [pitch, setPitch] = useState(1);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    // Effect to load available voices from the browser
    useEffect(() => {
        const updateVoices = () => {
            const availableVoices = window.speechSynthesis.getVoices();
            setVoices(availableVoices);
        };

        // Voices are loaded asynchronously, so we need this event listener
        window.speechSynthesis.onvoiceschanged = updateVoices;
        updateVoices(); // Call it once to get the initial list

        return () => {
            window.speechSynthesis.onvoiceschanged = null;
        };
    }, []);

    // Effect to select a default voice once the voices are loaded
    useEffect(() => {
        if (voices.length > 0 && !selectedVoiceURI) {
            const defaultVoice = voices.find(v => v.default) || voices.find(v => v.lang.startsWith('en')) || voices[0];
            if (defaultVoice) {
                setSelectedVoiceURI(defaultVoice.voiceURI);
            }
        }
    }, [voices, selectedVoiceURI]);

    // Effect to clean up speech synthesis on component unmount
    useEffect(() => {
        return () => {
            if (window.speechSynthesis.speaking) {
                window.speechSynthesis.cancel();
            }
        };
    }, []);

    const handleSpeak = useCallback(() => {
        if (!text.trim() || window.speechSynthesis.speaking) return;

        const utterance = new SpeechSynthesisUtterance(text);
        const selectedVoice = voices.find(v => v.voiceURI === selectedVoiceURI);
        
        if (selectedVoice) {
            utterance.voice = selectedVoice;
        }
        utterance.rate = rate;
        utterance.pitch = pitch;

        utterance.onstart = () => {
            setIsSpeaking(true);
            setIsPaused(false);
        };

        utterance.onend = () => {
            setIsSpeaking(false);
            setIsPaused(false);
        };

        utterance.onerror = (e) => {
            console.error("SpeechSynthesis Error:", e);
            setIsSpeaking(false);
            setIsPaused(false);
        };

        window.speechSynthesis.speak(utterance);
    }, [text, selectedVoiceURI, voices, rate, pitch]);
    
    const handlePauseResume = () => {
        if (window.speechSynthesis.speaking) {
            if (isPaused) {
                window.speechSynthesis.resume();
                setIsPaused(false);
            } else {
                window.speechSynthesis.pause();
                setIsPaused(true);
            }
        }
    };

    const handleStop = () => {
        if (window.speechSynthesis.speaking) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
            setIsPaused(false);
        }
    };

    return (
        <div className="space-y-6">
            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter text to speak..."
                className="w-full h-40 bg-[#12151a] border border-[#42f8f5]/30 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#42f8f5] transition-all duration-300 resize-none"
                aria-label="Text to speak"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="space-y-2">
                    <label htmlFor="voice-select" className="block text-sm font-medium text-gray-300">
                        Voice
                    </label>
                    <select
                        id="voice-select"
                        value={selectedVoiceURI}
                        onChange={(e) => setSelectedVoiceURI(e.target.value)}
                        className="w-full bg-[#12151a] border border-[#42f8f5]/30 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-[#42f8f5] transition-all duration-300"
                        disabled={voices.length === 0}
                    >
                        {voices.length > 0 ? (
                            voices.map(voice => (
                                <option key={voice.voiceURI} value={voice.voiceURI}>
                                    {voice.name} ({voice.lang})
                                </option>
                            ))
                        ) : (
                            <option>Loading voices...</option>
                        )}
                    </select>
                </div>

                <div className="space-y-4">
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm font-medium text-gray-300">
                            <label htmlFor="rate">Rate</label>
                            <span>{rate.toFixed(1)}</span>
                        </div>
                        <input
                            type="range"
                            id="rate"
                            min="0.5"
                            max="2"
                            step="0.1"
                            value={rate}
                            onChange={(e) => setRate(parseFloat(e.target.value))}
                            className="w-full h-2 bg-[#1c222d] rounded-lg appearance-none cursor-pointer accent-[#42f8f5]"
                        />
                    </div>
                    <div className="space-y-2">
                         <div className="flex justify-between text-sm font-medium text-gray-300">
                            <label htmlFor="pitch">Pitch</label>
                            <span>{pitch.toFixed(1)}</span>
                        </div>
                        <input
                            type="range"
                            id="pitch"
                            min="0"
                            max="2"
                            step="0.1"
                            value={pitch}
                            onChange={(e) => setPitch(parseFloat(e.target.value))}
                            className="w-full h-2 bg-[#1c222d] rounded-lg appearance-none cursor-pointer accent-[#42f8f5]"
                        />
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4 border-t border-[#42f8f5]/20">
                {!isSpeaking ? (
                    <button
                        onClick={handleSpeak}
                        disabled={!text.trim() || voices.length === 0}
                        className="flex items-center gap-2 bg-[#42f8f5] text-[#0d0f14] px-6 py-3 rounded-full text-lg font-bold hover:glow-shadow transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Volume2 size={22} />
                        Speak
                    </button>
                ) : (
                    <>
                        <button
                            onClick={handlePauseResume}
                            className="flex items-center gap-2 bg-transparent border-2 border-yellow-400 text-yellow-400 px-6 py-3 rounded-full text-lg font-bold hover:bg-yellow-400 hover:text-[#0d0f14] transition-all duration-300"
                        >
                            {isPaused ? <Play size={22} /> : <Pause size={22} />}
                            {isPaused ? 'Resume' : 'Pause'}
                        </button>
                         <button
                            onClick={handleStop}
                            className="flex items-center gap-2 bg-transparent border-2 border-red-500 text-red-500 px-6 py-3 rounded-full text-lg font-bold hover:bg-red-500 hover:text-white transition-all duration-300"
                        >
                            <Square size={22} />
                            Stop
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};
