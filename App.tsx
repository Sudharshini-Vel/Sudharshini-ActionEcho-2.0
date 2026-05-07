
import React, { useState, useEffect } from 'react';
import { 
  Hand, 
  Cpu, 
  Code, 
  FileText, 
  Monitor, 
  Mic2, 
  ChevronRight, 
  Github, 
  ExternalLink,
  Info,
  Layers,
  Sparkles,
  Play
} from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Summary from './components/Summary';
import Architecture from './components/Architecture';
import CodeShowcase from './components/CodeShowcase';
import DeepLearning from './components/DeepLearning';
import Poster from './components/Poster';
import Demo from './components/Demo';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'summary', 'architecture', 'code', 'ai', 'poster', 'demo'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Header activeSection={activeSection} />
      
      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="summary" className="py-24 px-6 max-w-7xl mx-auto">
          <Summary />
        </section>

        <div className="bg-slate-900/50 py-24">
          <section id="architecture" className="px-6 max-w-7xl mx-auto">
            <Architecture />
          </section>
        </div>

        <section id="code" className="py-24 px-6 max-w-7xl mx-auto">
          <CodeShowcase />
        </section>

        <div className="bg-slate-900/50 py-24">
          <section id="ai" className="px-6 max-w-7xl mx-auto">
            <DeepLearning />
          </section>
        </div>

        <section id="poster" className="py-24 px-6 max-w-7xl mx-auto">
          <Poster />
        </section>

        <div className="bg-blue-600/10 py-24 border-y border-blue-500/20">
          <section id="demo" className="px-6 max-w-7xl mx-auto">
            <Demo />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
