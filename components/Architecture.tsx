
import React from 'react';
import { Layers, ArrowRight, Video, Search, BrainCircuit, Volume2, Maximize } from 'lucide-react';

const Architecture: React.FC = () => {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold">System Architecture (Vision v2.0)</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Evolved from simple hand tracking to global scene interpretation using Vision-Language Models.
        </p>
      </div>

      <div className="relative py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Step 1 */}
          <div className="relative flex flex-col items-center group">
            <div className="w-20 h-20 rounded-2xl bg-blue-600/20 border-2 border-blue-500 flex items-center justify-center mb-6 shadow-lg shadow-blue-500/20 transition-all group-hover:scale-110">
              <Video className="w-10 h-10 text-blue-400" />
            </div>
            <h4 className="font-bold mb-2 text-center">Global Capture</h4>
            <p className="text-xs text-slate-400 text-center">Full-frame RGB Video stream at 1080p</p>
            <div className="hidden md:block absolute top-10 -right-12 z-10 text-slate-700">
               <ArrowRight className="w-8 h-8" />
            </div>
          </div>

          {/* Step 2 */}
          <div className="relative flex flex-col items-center group">
            <div className="w-20 h-20 rounded-2xl bg-cyan-600/20 border-2 border-cyan-500 flex items-center justify-center mb-6 shadow-lg shadow-cyan-500/20 transition-all group-hover:scale-110">
              <Maximize className="w-10 h-10 text-cyan-400" />
            </div>
            <h4 className="font-bold mb-2 text-center">Multi-Entity Detect</h4>
            <p className="text-xs text-slate-400 text-center">Tracking all hands, faces, and pose structures</p>
            <div className="hidden md:block absolute top-10 -right-12 z-10 text-slate-700">
               <ArrowRight className="w-8 h-8" />
            </div>
          </div>

          {/* Step 3 */}
          <div className="relative flex flex-col items-center group">
            <div className="w-20 h-20 rounded-2xl bg-purple-600/20 border-2 border-purple-500 flex items-center justify-center mb-6 shadow-lg shadow-purple-500/20 transition-all group-hover:scale-110">
              <BrainCircuit className="w-10 h-10 text-purple-400" />
            </div>
            <h4 className="font-bold mb-2 text-center">Gemini Vision Core</h4>
            <p className="text-xs text-slate-400 text-center">Full scene contextual interpretation</p>
            <div className="hidden md:block absolute top-10 -right-12 z-10 text-slate-700">
               <ArrowRight className="w-8 h-8" />
            </div>
          </div>

          {/* Step 4 */}
          <div className="relative flex flex-col items-center group">
            <div className="w-20 h-20 rounded-2xl bg-emerald-600/20 border-2 border-emerald-500 flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/20 transition-all group-hover:scale-110">
              <Volume2 className="w-10 h-10 text-emerald-400" />
            </div>
            <h4 className="font-bold mb-2 text-center">Unified Audio</h4>
            <p className="text-xs text-slate-400 text-center">Synthesized scene narrative and speech</p>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-16 p-6 rounded-2xl glass border border-slate-800 flex flex-wrap gap-8 items-center justify-center">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]"></div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Environment Sampling</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-cyan-500 shadow-[0_0_8px_#06b6d4]"></div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Heuristic Mapping</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-purple-500 shadow-[0_0_8px_#a855f7]"></div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Contextual Reasoning</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Architecture;
