
import React from 'react';
import { Hand, Github, Mail, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-6 border-t border-slate-900 bg-slate-950">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2 space-y-6">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Hand className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">ActionEcho</span>
          </div>
          <p className="text-slate-400 max-w-sm leading-relaxed">
            Amplifying expressions into expressive speech for non-verbal communication. 
            An academic project dedicated to improving accessibility through AI.
          </p>
          <div className="flex gap-4">
             <a href="#" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 transition-colors border border-slate-800">
               <Github className="w-5 h-5 text-slate-400" />
             </a>
             <a href="#" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 transition-colors border border-slate-800">
               <Mail className="w-5 h-5 text-slate-400" />
             </a>
             <a href="#" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 transition-colors border border-slate-800">
               <Globe className="w-5 h-5 text-slate-400" />
             </a>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-6">Resources</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li><a href="#summary" className="hover:text-blue-400 transition-colors">Documentation</a></li>
            <li><a href="#ai" className="hover:text-blue-400 transition-colors">Research Paper</a></li>
            <li><a href="#demo" className="hover:text-blue-400 transition-colors">Interactive Demo</a></li>
            <li><a href="#code" className="hover:text-blue-400 transition-colors">API Reference</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Legal</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Data Processing</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs font-medium uppercase tracking-widest">
        <p>© 2024 ActionEcho Project Group. All Rights Reserved.</p>
        <p>Built with PyTorch & Gemini AI</p>
      </div>
    </footer>
  );
};

export default Footer;
