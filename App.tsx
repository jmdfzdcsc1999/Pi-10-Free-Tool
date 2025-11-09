
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import { ToolCard } from './components/ToolCard';
import { ToolModal } from './components/ToolModal';
import { toolCategories } from './constants';
import type { Tool } from './types';
import { Search, Star, FileJson, Image, FileText, Wrench } from 'lucide-react';

const App: React.FC = () => {
  const [activeTool, setActiveTool] = useState<Tool | null>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const allTools = toolCategories.flatMap(category => category.tools);

  const handleToolSelect = useCallback((tool: Tool) => {
    setActiveTool(tool);
  }, []);

  const closeModal = useCallback(() => {
    setActiveTool(null);
  }, []);
  
  const filteredTools = allTools.filter(tool => 
    tool.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    tool.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getCategoryIcon = (categoryTitle: string) => {
    switch (categoryTitle) {
      case "Most Used Tools": return <Star size={24} className="text-[#42f8f5]"/>;
      case "PDF Tools": return <FileJson size={24} className="text-[#42f8f5]"/>;
      case "Image Tools": return <Image size={24} className="text-[#42f8f5]"/>;
      case "Bonus Utility Tools": return <Wrench size={24} className="text-[#42f8f5]"/>;
      default: return <FileText size={24} className="text-[#42f8f5]"/>;
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0f14] text-white flex flex-col">
      <Header onMenuClick={() => setSidebarOpen(!isSidebarOpen)} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar isOpen={isSidebarOpen} setOpen={setSidebarOpen} onToolSelect={handleToolSelect} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-glow mb-4 tracking-wider uppercase">Pi 10 Free Tool</h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
              Your one-stop hub for powerful, fast, and free online utilities. No limits, no sign-ups. Just pure productivity.
            </p>
             <div className="relative max-w-xl mx-auto mt-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search for a tool..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#12151a] border border-[#42f8f5]/50 rounded-full py-3 pl-12 pr-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#42f8f5] transition-all duration-300"
              />
            </div>
          </div>

          {/* Tools Grid */}
          <div className="space-y-10">
            {(searchQuery ? [{ title: "Search Results", tools: filteredTools }] : toolCategories).map((category, index) => (
              category.tools.length > 0 && (
                <div key={index}>
                    <div className="flex items-center gap-4 mb-6">
                        {getCategoryIcon(category.title)}
                        <h2 className="text-2xl sm:text-3xl font-bold text-glow tracking-wide uppercase">{category.title}</h2>
                    </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {category.tools.map((tool) => (
                      <ToolCard key={tool.id} tool={tool} onOpen={() => handleToolSelect(tool)} />
                    ))}
                  </div>
                </div>
              )
            ))}
          </div>
        </main>
      </div>
      <Footer />
      {activeTool && <ToolModal tool={activeTool} onClose={closeModal} />}
    </div>
  );
};

export default App;
