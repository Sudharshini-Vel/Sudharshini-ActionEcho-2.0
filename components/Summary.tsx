
import React from 'react';
import { Info, Target, Cpu, Code2 } from 'lucide-react';

const Summary: React.FC = () => {
  return (
    <div className="space-y-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Info className="w-6 h-6 text-blue-500" />
            <h2 className="text-3xl font-bold">Project Introduction</h2>
          </div>
          <p className="text-lg text-slate-400 leading-relaxed mb-6">
            Non-verbal communication, specifically Sign Language, remains a significant barrier in social and professional environments for the speech-impaired. <strong>ActionEcho</strong> is designed to bridge this gap by converting live hand gestures into high-fidelity, expressive speech.
          </p>
          <p className="text-lg text-slate-400 leading-relaxed">
            By leveraging state-of-the-art computer vision and deep learning, our system doesn't just recognize static words; it interprets the "echo" of human movement into meaningful verbal expressions.
          </p>
        </div>
        <div className="glass p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Target className="w-5 h-5 text-purple-500" />
            Key Objectives
          </h3>
          <ul className="space-y-4">
            {[
              "High-accuracy real-time gesture classification (95%+).",
              "Low-latency landmark detection using MediaPipe.",
              "Expressive TTS synthesis with emotional tonality.",
              "Edge-deployment capability for mobile assist devices."
            ].map((obj, i) => (
              <li key={i} className="flex gap-3 text-slate-300">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2.5 shrink-0" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="space-y-8">
        <h3 className="text-2xl font-bold flex items-center gap-3">
          <Cpu className="w-6 h-6 text-cyan-500" />
          Technical Stack
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            { name: "Python", category: "Core Language", color: "from-yellow-500/20 to-blue-500/20" },
            { name: "PyTorch", category: "Neural Networks", color: "from-orange-500/20 to-red-500/20" },
            { name: "MediaPipe", category: "Computer Vision", color: "from-blue-500/20 to-cyan-500/20" },
            { name: "OpenCV", category: "Image Processing", color: "from-green-500/20 to-emerald-500/20" },
            { name: "NumPy / Pandas", category: "Data Science", color: "from-purple-500/20 to-indigo-500/20" },
          ].map((tech, i) => (
            <div key={i} className={`p-6 rounded-2xl glass border border-slate-800 bg-gradient-to-br ${tech.color}`}>
              <div className="font-bold text-lg mb-1">{tech.name}</div>
              <div className="text-xs text-slate-400 uppercase tracking-widest">{tech.category}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-blue-600/5 border border-blue-500/20">
        <h3 className="text-2xl font-bold mb-4">Expected Outcomes</h3>
        <p className="text-slate-400 leading-relaxed max-w-4xl">
          ActionEcho aims to provide an intuitive interface for deaf-mute individuals to communicate fluently with the general public. Applications range from assistive education tools to real-time translation layers in teleconferencing software and standalone wearable devices.
        </p>
      </div>
    </div>
  );
};

export default Summary;
