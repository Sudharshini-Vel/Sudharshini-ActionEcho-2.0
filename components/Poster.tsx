
import React from 'react';
import { Palette, Share2, Download } from 'lucide-react';

const Poster: React.FC = () => {
  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold">Presentation Concept</h2>
          <p className="text-slate-400">Futuristic vision for academic posters and conferences.</p>
        </div>
        <div className="flex gap-3">
           <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors border border-slate-700">
             <Share2 className="w-4 h-4" />
             <span>Share Concept</span>
           </button>
           <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/20">
             <Download className="w-4 h-4" />
             <span>Export PDF</span>
           </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 relative group">
          <div className="aspect-[3/4] md:aspect-[16/9] bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-950 rounded-[40px] overflow-hidden border border-slate-700 p-8 flex flex-col items-center justify-center relative">
             {/* Abstract Mesh Grid Overlay */}
             <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
             
             <div className="relative z-10 text-center max-w-2xl">
               <div className="mb-6 inline-block p-4 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10">
                 <img src="https://picsum.photos/seed/poster-art/800/600" alt="Poster Concept" className="rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" />
               </div>
               <h3 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter">ACTION ECHO</h3>
               <p className="text-xl md:text-2xl text-blue-300 font-light italic">"Where every gesture finds its voice."</p>
             </div>

             <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
               <div className="space-y-1">
                 <p className="text-xs uppercase tracking-widest text-slate-500">Department of Computer Science</p>
                 <p className="text-sm font-bold">Applied Machine Learning Symposium 2024</p>
               </div>
               <div className="p-3 bg-white text-black rounded-lg text-xs font-bold">QR_CASE_049</div>
             </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-3xl glass border border-slate-800 space-y-4">
             <div className="flex items-center gap-3 text-pink-400">
               <Palette className="w-5 h-5" />
               <span className="font-bold">Visual Language</span>
             </div>
             <p className="text-slate-400 text-sm leading-relaxed">
               The poster concept uses a high-contrast palette of <strong>Deep Indigo (#020617)</strong> and <strong>Vibrant Cyber Blue (#38bdf8)</strong>. 
               The aesthetic is "Clinical-Futurism" — minimal but energetic, reflecting the precision of computer vision and the humanity of speech.
             </p>
          </div>
          
          <div className="p-6 rounded-3xl glass border border-slate-800 space-y-4">
             <div className="font-bold">Key Visual Elements</div>
             <ul className="space-y-3">
                {[
                  "Neon wireframe hand landmarks.",
                  "Dynamic waveform overlays representing speech output.",
                  "Translucent architectural diagrams.",
                  "Minimalist typography using sans-serif grotesques."
                ].map((item, i) => (
                  <li key={i} className="flex gap-2 text-sm text-slate-300">
                    <span className="text-blue-500">•</span>
                    {item}
                  </li>
                ))}
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Poster;
