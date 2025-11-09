
import React from 'react';
import { Menu, Zap, BrainCircuit } from 'lucide-react';

interface HeaderProps {
    onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
    return (
        <header className="bg-[#1c222d] sticky top-0 z-30 shadow-lg glow-shadow">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <a href="#" className="flex items-center space-x-2">
                             <div className="w-10 h-10 bg-[#0d0f14] rounded-full flex items-center justify-center border-2 border-[#42f8f5]">
                                <BrainCircuit className="text-[#42f8f5]" size={24}/>
                            </div>
                            <span className="text-xl font-bold text-white text-glow tracking-wider">Prompt Minds</span>
                        </a>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex md:space-x-8">
                        {['Home', 'Tools', 'About', 'Contact'].map((item) => (
                            <a
                                key={item}
                                href="#"
                                className="relative text-white font-medium hover:text-[#42f8f5] transition-colors duration-300 group"
                            >
                                {item}
                                <span className="absolute bottom-[-4px] left-0 w-0 h-0.5 bg-[#42f8f5] transition-all duration-300 group-hover:w-full"></span>
                            </a>
                        ))}
                    </nav>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={onMenuClick}
                            className="text-white hover:text-[#42f8f5] focus:outline-none focus:text-[#42f8f5] transition-colors duration-300"
                            aria-label="Open sidebar"
                        >
                            <Menu size={28} />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};
