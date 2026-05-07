
import React from 'react';
// Added Hand to the imports to fix the "Cannot find name 'Hand'" error
import { Sparkles, ChevronRight, Play, Hand } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[600px] bg-blue-600/20 blur-[120px] rounded-full -z-10" />
      <div className="absolute top-40 right-0 w-64 h-64 bg-purple-600/10 blur-[80px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4" />
          <span>Innovating Assistive Technology</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 animate-slide-up">
          ActionEcho: <br />
          <span className="gradient-text">Amplifying Expressions</span>
        </h1>
        
        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up animation-delay-100">
          A deep-learning powered bridge between non-verbal gestures and expressive speech. 
          Empowering the hearing and speech-impaired through real-time sign language synthesis.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up animation-delay-200">
          <button 
            onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
            className="group bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition-all shadow-2xl shadow-blue-500/25"
          >
            Launch Interactive Demo
            <Play className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button 
            onClick={() => document.getElementById('summary')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition-all border border-slate-700"
          >
            Project Documentation
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-20 relative max-w-4xl mx-auto glass rounded-2xl p-4 animate-slide-up animation-delay-300">
          <div className="aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-800 relative group">
            <img 
              src="https://picsum.photos/seed/asl/1200/675" 
              alt="ActionEcho Interface" 
              className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="bg-white/10 backdrop-blur-md rounded-full p-6 inline-block mb-4 border border-white/20">
                   {/* Hand icon used here */}
                   <Hand className="w-12 h-12 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Real-time Gesture Recognition</h3>
                <p className="text-slate-300">Mapping 21 hand landmarks to complex sign syntax</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
