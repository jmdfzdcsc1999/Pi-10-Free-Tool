import React, { useState, useCallback, useEffect } from 'react';
import { Copy, RefreshCw, Shield } from 'lucide-react';

const characterSets = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
};

export const PasswordGeneratorTool: React.FC = () => {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: false,
  });
  const [copied, setCopied] = useState(false);
  const [strength, setStrength] = useState({ score: 0, label: 'Very Weak', color: 'bg-red-700', textColor: 'text-red-700' });

  const calculateStrength = useCallback(() => {
    let score = 0;
    // Length score
    if (length >= 8) score++;
    if (length >= 12) score++;
    if (length >= 16) score++;
    
    // Character type score
    let charTypes = 0;
    if (options.uppercase) charTypes++;
    if (options.lowercase) charTypes++;
    if (options.numbers) charTypes++;
    if (options.symbols) charTypes++;
    
    score += charTypes;
    
    // Bonus for complexity
    if (charTypes >= 3 && length >= 12) score++;

    let label = 'Very Weak';
    let color = 'bg-red-700';
    let textColor = 'text-red-700';

    if (score <= 2) {
      label = 'Weak';
      color = 'bg-red-500';
      textColor = 'text-red-500';
    } else if (score <= 4) {
      label = 'Medium';
      color = 'bg-yellow-500';
      textColor = 'text-yellow-500';
    } else if (score <= 6) {
      label = 'Strong';
      color = 'bg-green-500';
      textColor = 'text-green-500';
    } else {
      label = 'Very Strong';
      color = 'bg-[#42f8f5]';
      textColor = 'text-[#42f8f5]';
    }
    setStrength({ score, label, color, textColor });
  }, [length, options]);

  const generatePassword = useCallback(() => {
    let charset = '';
    const guaranteedChars: string[] = [];

    if (options.uppercase) {
        charset += characterSets.uppercase;
        guaranteedChars.push(characterSets.uppercase[Math.floor(Math.random() * characterSets.uppercase.length)]);
    }
    if (options.lowercase) {
        charset += characterSets.lowercase;
        guaranteedChars.push(characterSets.lowercase[Math.floor(Math.random() * characterSets.lowercase.length)]);
    }
    if (options.numbers) {
        charset += characterSets.numbers;
        guaranteedChars.push(characterSets.numbers[Math.floor(Math.random() * characterSets.numbers.length)]);
    }
    if (options.symbols) {
        charset += characterSets.symbols;
        guaranteedChars.push(characterSets.symbols[Math.floor(Math.random() * characterSets.symbols.length)]);
    }

    if (charset === '') {
      setPassword('');
      return;
    }

    const remainingLength = length - guaranteedChars.length;
    let randomChars = '';
    for (let i = 0; i < remainingLength; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      randomChars += charset[randomIndex];
    }
    
    const passwordArray = (guaranteedChars.join('') + randomChars).split('');
    
    // Fisher-Yates shuffle for better, less biased randomness
    for (let i = passwordArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [passwordArray[i], passwordArray[j]] = [passwordArray[j], passwordArray[i]];
    }

    const shuffledPassword = passwordArray.join('');

    setPassword(shuffledPassword);
    setCopied(false);
  }, [length, options]);

  useEffect(() => {
    generatePassword();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [length, options]);

  useEffect(() => {
    calculateStrength();
  }, [length, options, calculateStrength]);


  const handleOptionChange = (option: keyof typeof options) => {
    setOptions(prev => ({ ...prev, [option]: !prev[option] }));
  };

  const handleCopy = () => {
    if (password) {
      navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const isAnyOptionChecked = Object.values(options).some(v => v);

  return (
    <div className="space-y-6">
      <div className="relative">
        <input
          type="text"
          value={password}
          readOnly
          placeholder="Generate a password"
          className="w-full bg-[#12151a] border border-[#42f8f5]/30 rounded-lg p-4 pr-24 text-white text-lg tracking-wider font-mono placeholder-gray-500 focus:outline-none"
          aria-label="Generated Password"
        />
        <button
          onClick={handleCopy}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#42f8f5] transition-colors p-2 bg-[#1c222d] rounded-md"
          title="Copy password"
        >
          {copied ? <span className="text-sm text-[#42f8f5]">Copied!</span> : <Copy size={20} />}
        </button>
      </div>
      
      <div className="flex items-center gap-4">
        <Shield size={20} className="text-gray-400 flex-shrink-0" />
        <div className="w-full bg-[#1c222d] rounded-full h-2.5">
            <div className={`h-2.5 rounded-full transition-all duration-300 ${strength.color}`} style={{ width: `${Math.min(100, (strength.score / 8) * 100)}%` }}></div>
        </div>
        <span className={`text-sm font-medium w-28 text-right flex-shrink-0 ${strength.textColor}`}>{strength.label}</span>
      </div>

      <div className="bg-[#1c222d]/50 p-6 rounded-lg space-y-6 border border-transparent hover:border-[#42f8f5]/20 transition-all">
        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm font-medium text-gray-300">
            <label htmlFor="length">Password Length</label>
            <span className="text-lg font-bold text-[#42f8f5] bg-[#12151a] px-3 py-1 rounded-md">{length}</span>
          </div>
          <input
            type="range"
            id="length"
            min="8"
            max="64"
            step="1"
            value={length}
            onChange={(e) => setLength(parseInt(e.target.value, 10))}
            className="w-full h-2 bg-[#12151a] rounded-lg appearance-none cursor-pointer accent-[#42f8f5]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
          {Object.entries({
              uppercase: "Include Uppercase (A-Z)",
              lowercase: "Include Lowercase (a-z)",
              numbers: "Include Numbers (0-9)",
              symbols: "Include Symbols (!@#$)",
            }).map(([key, label]) => (
            <label key={key} htmlFor={key} className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                id={key}
                checked={options[key as keyof typeof options]}
                onChange={() => handleOptionChange(key as keyof typeof options)}
                className="w-4 h-4 text-[#42f8f5] bg-[#12151a] border-[#42f8f5]/50 rounded focus:ring-[#42f8f5] focus:ring-offset-[#0d0f14] focus:ring-2"
              />
              <span className="ml-3 text-sm font-medium text-gray-300">{label}</span>
            </label>
          ))}
        </div>
      </div>
      
      <div className="flex items-center justify-center pt-4 border-t border-[#42f8f5]/20">
        <button
          onClick={generatePassword}
          disabled={!isAnyOptionChecked}
          className="group flex items-center gap-3 bg-[#42f8f5] text-[#0d0f14] px-8 py-3 rounded-full text-lg font-bold hover:glow-shadow transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RefreshCw size={22} className="group-hover:rotate-180 transition-transform duration-500" />
          Generate
        </button>
      </div>
    </div>
  );
};