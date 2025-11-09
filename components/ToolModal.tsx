
import React, { useEffect, useState } from 'react';
import type { Tool } from '../types';
import { X } from 'lucide-react';

interface ToolModalProps {
  tool: Tool;
  onClose: () => void;
}

export const ToolModal: React.FC<ToolModalProps> = ({ tool, onClose }) => {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const closeModal = () => {
    setIsClosing(true);
    setTimeout(onClose, 300); // Match duration of closing animation
  };

  const animationClass = isClosing ? 'opacity-0' : 'opacity-100';
  const modalAnimationClass = isClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100';

  return (
    <div className={`fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${animationClass}`}>
      <div 
        className={`bg-[#0d0f14] border border-[#42f8f5]/50 rounded-lg shadow-xl glow-shadow w-full max-w-4xl max-h-[90vh] flex flex-col transform transition-all duration-300 ${modalAnimationClass}`}
      >
        <header className="flex items-center justify-between p-4 border-b border-[#42f8f5]/20 flex-shrink-0">
          <h2 className="text-2xl font-bold text-glow">{tool.title}</h2>
          <button
            onClick={closeModal}
            className="text-gray-400 hover:text-[#42f8f5] transition-colors"
            aria-label="Close modal"
          >
            <X size={28} />
          </button>
        </header>
        <main className="p-6 overflow-y-auto flex-grow">
          {/* Dynamically render the tool's component */}
          <tool.component />
        </main>
      </div>
    </div>
  );
};
