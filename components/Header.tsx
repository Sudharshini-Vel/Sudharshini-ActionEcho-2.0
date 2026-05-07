
import React from 'react';
import { Hand } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
}

const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const navItems = [
    { id: 'summary', label: 'Summary' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'code', label: 'Code' },
    { id: 'ai', label: 'AI Deep Dive' },
    { id: 'poster', label: 'Poster' },
    { id: 'demo', label: 'Live Demo' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="bg-blue-600 p-1.5 rounded-lg shadow-lg shadow-blue-500/20">
            <Hand className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">ActionEcho</span>
        </div>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeSection === item.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button 
          onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-slate-100 text-slate-900 px-5 py-2 rounded-full text-sm font-semibold hover:bg-white transition-all shadow-xl"
        >
          Try Demo
        </button>
      </div>
    </header>
  );
};

export default Header;
