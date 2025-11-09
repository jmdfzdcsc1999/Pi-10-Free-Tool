
import React, { useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { toolCategories } from '../constants';
import type { Tool } from '../types';

interface SidebarProps {
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  onToolSelect: (tool: Tool) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, setOpen, onToolSelect }) => {
  const [openCategories, setOpenCategories] = useState<string[]>(toolCategories.map(c => c.title));

  const toggleCategory = (title: string) => {
    setOpenCategories(prev =>
      prev.includes(title) ? prev.filter(t => t !== title) : [...prev, title]
    );
  };

  const handleToolClick = (tool: Tool) => {
    onToolSelect(tool);
    if(window.innerWidth < 768) { // Close sidebar on mobile after selection
        setOpen(false);
    }
  }

  return (
    <>
      <aside className={`fixed md:relative top-0 left-0 h-full bg-[#12151a] w-64 md:w-72 lg:w-80 z-40 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 flex-shrink-0 overflow-y-auto glow-shadow`}>
        <div className="p-4">
            <div className="flex justify-between items-center mb-4 md:hidden">
                <h2 className="text-xl font-bold text-glow">Tools</h2>
                <button onClick={() => setOpen(false)} className="text-white">
                    <X size={24}/>
                </button>
            </div>

          {toolCategories.map(category => (
            <div key={category.title} className="mb-2">
              <button
                onClick={() => toggleCategory(category.title)}
                className="w-full flex justify-between items-center p-2 text-left font-bold text-lg text-white hover:bg-[#1c222d] rounded-md transition-colors"
              >
                <span>{category.title}</span>
                <ChevronDown className={`transform transition-transform duration-200 ${openCategories.includes(category.title) ? 'rotate-180' : ''}`} />
              </button>
              {openCategories.includes(category.title) && (
                <ul className="mt-1 ml-2 pl-2 border-l-2 border-[#42f8f5]/30">
                  {category.tools.map(tool => (
                    <li key={tool.id}>
                      <a
                        href="#"
                        onClick={(e) => { e.preventDefault(); handleToolClick(tool); }}
                        className="block p-2 text-gray-300 hover:text-[#42f8f5] hover:bg-[#1c222d] rounded-md transition-all duration-200 text-glow-hover"
                      >
                        {tool.title}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </aside>
      {isOpen && <div onClick={() => setOpen(false)} className="fixed inset-0 bg-black/60 z-30 md:hidden"></div>}
    </>
  );
};
