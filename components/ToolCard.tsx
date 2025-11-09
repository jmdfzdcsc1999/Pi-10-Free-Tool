
import React from 'react';
import type { Tool } from '../types';
import { ArrowRight } from 'lucide-react';

interface ToolCardProps {
  tool: Tool;
  onOpen: () => void;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool, onOpen }) => {
  return (
    <div className="bg-[#12151a] border border-[#42f8f5]/20 rounded-lg p-6 flex flex-col group hover:border-[#42f8f5] hover:glow-shadow transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex-grow">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#42f8f5] transition-colors duration-300">{tool.title}</h3>
        <p className="text-gray-400 text-sm">{tool.description}</p>
      </div>
      <button
        onClick={onOpen}
        className="mt-6 self-start flex items-center gap-2 bg-transparent border border-[#42f8f5] text-[#42f8f5] px-4 py-2 rounded-full text-sm font-semibold hover:bg-[#42f8f5] hover:text-[#0d0f14] transition-all duration-300"
      >
        Open Tool
        <ArrowRight size={16} />
      </button>
    </div>
  );
};
