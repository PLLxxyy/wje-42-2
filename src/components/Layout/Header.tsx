import React from 'react';
import { Palette } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-90" />
      <div className="absolute inset-0" style={{
        backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.15) 0%, transparent 40%)',
      }} />
      
      <div className="relative px-6 py-8 md:py-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
              <Palette className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-display text-white">
              情绪日记
            </h1>
          </div>
          <p className="text-white/80 text-sm md:text-base max-w-md">
            用色彩记录每一天的心情，让情绪被看见、被理解、被珍藏 ✨
          </p>
        </div>
      </div>

      <div className="absolute -bottom-1 left-0 right-0 h-2 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20" />
    </header>
  );
};

export default Header;
