
import React from 'react';
import { BrainCircuit, Activity, Database, Zap } from 'lucide-react';

const DeepLearning: React.FC = () => {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold">AI & Deep Learning core</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Deep Dive into the mathematical and architectural foundations of ActionEcho.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="p-8 rounded-3xl glass border border-slate-800 space-y-4 hover:border-blue-500/50 transition-colors">
          <div className="p-3 w-fit rounded-xl bg-blue-500/20 text-blue-400">
            <Database className="w-6 h-6" />
          </div>
          <h4 className="text-xl font-bold">Preprocessing</h4>
          <p className="text-slate-400 text-sm leading-relaxed">
            Normalization of hand landmarks based on wrist position (origin) and distance normalization to handle varying distances from the camera. Data augmentation includes random rotation and jittering.
          </p>
        </div>

        <div className="p-8 rounded-3xl glass border border-slate-800 space-y-4 hover:border-purple-500/50 transition-colors">
          <div className="p-3 w-fit rounded-xl bg-purple-500/20 text-purple-400">
            <BrainCircuit className="w-6 h-6" />
          </div>
          <h4 className="text-xl font-bold">Model Architecture</h4>
          <p className="text-slate-400 text-sm leading-relaxed">
            A hybrid LSTM-CNN architecture. 1D-CNN layers extract spatial features from hand coordinates, while stacked LSTM layers capture temporal dependencies of sign movements over 30-60 frames.
          </p>
        </div>

        <div className="p-8 rounded-3xl glass border border-slate-800 space-y-4 hover:border-emerald-500/50 transition-colors">
          <div className="p-3 w-fit rounded-xl bg-emerald-500/20 text-emerald-400">
            <Activity className="w-6 h-6" />
          </div>
          <h4 className="text-xl font-bold">Metrics</h4>
          <p className="text-slate-400 text-sm leading-relaxed">
            Trained using Categorical Cross-Entropy loss. Evaluated on F1-score and Confusion Matrices to ensure robust performance across diverse hand shapes and lighting conditions.
          </p>
        </div>
      </div>

      <div className="relative p-8 rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden">
        <div className="absolute top-0 right-0 p-8 text-blue-500/10">
          <Zap className="w-48 h-48 rotate-12" />
        </div>
        <div className="relative z-10 grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h4 className="text-2xl font-bold">Training Process</h4>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shrink-0 font-bold">1</div>
                <p className="text-slate-300">Dataset of 50,000+ labeled gesture frames across 20 basic signs.</p>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shrink-0 font-bold">2</div>
                <p className="text-slate-300">Stochastic Gradient Descent (SGD) with momentum 0.9 and adaptive learning rates.</p>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shrink-0 font-bold">3</div>
                <p className="text-slate-300">Validation split (80/10/10) to prevent overfitting during 100 epochs of training.</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-950 rounded-2xl p-6 border border-slate-800">
             <div className="mb-4 flex items-center justify-between">
                <span className="font-bold text-slate-400 text-sm uppercase">Accuracy Curve (Simulated)</span>
                <span className="text-xs text-blue-400">Peak: 97.4%</span>
             </div>
             <div className="h-40 flex items-end gap-1">
                {Array.from({length: 20}).map((_, i) => (
                  <div 
                    key={i} 
                    className="flex-1 bg-blue-600/50 rounded-t-sm transition-all hover:bg-blue-400"
                    style={{ height: `${Math.min(100, (i * 5) + (Math.random() * 20))}%` }}
                  />
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeepLearning;
