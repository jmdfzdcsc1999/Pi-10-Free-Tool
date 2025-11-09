
import React from 'react';
import { Github, Twitter, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
    const socialIcons = [
        { icon: <Twitter size={20} />, href: '#' },
        { icon: <Github size={20} />, href: '#' },
        { icon: <Linkedin size={20} />, href: '#' },
    ];

    return (
        <footer className="bg-[#12151a] text-gray-400 mt-auto border-t-2 border-[#42f8f5]/50 glow-shadow">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm mb-4 md:mb-0">&copy; {new Date().getFullYear()} Pi 10. All Rights Reserved.</p>
                    <div className="flex space-x-6 mb-4 md:mb-0">
                        <a href="#" className="hover:text-[#42f8f5] transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-[#42f8f5] transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-[#42f8f5] transition-colors">Contact</a>
                    </div>
                    <div className="flex space-x-4">
                        {socialIcons.map((social, index) => (
                            <a
                                key={index}
                                href={social.href}
                                className="text-gray-400 hover:text-[#42f8f5] hover:scale-125 transition-all duration-300"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};
