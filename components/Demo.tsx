
import React, { useEffect, useRef, useState } from 'react';
import { Camera, Volume2, AlertCircle, RefreshCcw, Sparkles, Activity, Users, Box, Power } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const Demo: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [detectedEntities, setDetectedEntities] = useState<{people: number, hands: number}>({people: 0, hands: 0});
  const [synthesizedSpeech, setSynthesizedSpeech] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const holisticRef = useRef<any>(null);
  const cameraRef = useRef<any>(null);
  const lastInferenceTimeRef = useRef<number>(0);

  // Initialize MediaPipe Holistic for Multi-Landmark Tracking
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).Holistic) {
      const holistic = new (window as any).Holistic({
        locateFile: (file: string) => `https://cdn.jsdelivr.net/npm/@mediapipe/holistic/${file}`
      });

      holistic.setOptions({
        modelComplexity: 1, // Balanced for real-time performance
        smoothLandmarks: true,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5,
        refineFaceLandmarks: true
      });

      holistic.onResults((results: any) => {
        if (!canvasRef.current || !videoRef.current) return;
        
        const canvasCtx = canvasRef.current.getContext('2d')!;
        canvasCtx.save();
        canvasCtx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
        
        // Count detected parts for the UI
        let handCount = (results.leftHandLandmarks ? 1 : 0) + (results.rightHandLandmarks ? 1 : 0);
        let faceDetected = results.faceLandmarks ? 1 : 0;
        setDetectedEntities({ people: faceDetected, hands: handCount });

        const drawUtils = (window as any);
        if (drawUtils.drawConnectors && drawUtils.drawLandmarks) {
          // 1. Draw Face Mesh (Subtle glowing cyan)
          if (results.faceLandmarks) {
            drawUtils.drawConnectors(canvasCtx, results.faceLandmarks, (window as any).FACEMESH_TESSELATION, {color: '#38bdf844', lineWidth: 0.5});
            drawUtils.drawConnectors(canvasCtx, results.faceLandmarks, (window as any).FACEMESH_LIPS, {color: '#60a5fa', lineWidth: 1});
          }
          // 2. Draw Left Hand (Vibrant Purple)
          if (results.leftHandLandmarks) {
            drawUtils.drawConnectors(canvasCtx, results.leftHandLandmarks, (window as any).HAND_CONNECTIONS, {color: '#c084fc', lineWidth: 3});
            drawUtils.drawLandmarks(canvasCtx, results.leftHandLandmarks, {color: '#ffffff', lineWidth: 1, radius: 2});
          }
          // 3. Draw Right Hand (Electric Blue)
          if (results.rightHandLandmarks) {
            drawUtils.drawConnectors(canvasCtx, results.rightHandLandmarks, (window as any).HAND_CONNECTIONS, {color: '#38bdf8', lineWidth: 3});
            drawUtils.drawLandmarks(canvasCtx, results.rightHandLandmarks, {color: '#ffffff', lineWidth: 1, radius: 2});
          }
          // 4. Draw Pose/Shoulders (Minimalist white trace)
          if (results.poseLandmarks) {
            drawUtils.drawConnectors(canvasCtx, results.poseLandmarks, (window as any).POSE_CONNECTIONS, {color: '#ffffff33', lineWidth: 2});
          }
        }
        canvasCtx.restore();

        // Continuous Loop: Process frame with Gemini Vision every 4 seconds
        const now = Date.now();
        if (isActive && !isProcessing && (now - lastInferenceTimeRef.current > 4000)) {
            captureAndProcessScene();
            lastInferenceTimeRef.current = now;
        }
      });

      holisticRef.current = holistic;
    }
  }, [isActive, isProcessing]);

  const captureAndProcessScene = async () => {
    if (!canvasRef.current || !videoRef.current) return;
    
    setIsProcessing(true);
    try {
      const frameCanvas = document.createElement('canvas');
      frameCanvas.width = videoRef.current.videoWidth;
      frameCanvas.height = videoRef.current.videoHeight;
      const ctx = frameCanvas.getContext('2d')!;
      // Capture the REAL camera image
      ctx.drawImage(videoRef.current, 0, 0);
      
      const base64Image = frameCanvas.toDataURL('image/jpeg', 0.8).split(',')[1];

      const prompt = `Act as an environmental translation engine for ActionEcho. Analyze this live camera frame:
      1. Detect ALL people, their expressions, and their positions.
      2. Identify hands and specifically any sign language gestures or object interactions.
      3. Translate the collective non-verbal data into one natural, expressive English sentence.
      
      Output ONLY the synthesized speech text. Use first-person perspective if gestures suggest it.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          {
            parts: [
              { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
              { text: prompt }
            ]
          }
        ],
      });

      const text = response.text || "Scanning environment...";
      setSynthesizedSpeech(text);
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);

    } catch (err) {
      console.error("Inference Error:", err);
    } finally {
      setIsProcessing(false);
    }
  };

  const startDemo = async () => {
    try {
      setError(null);
      setIsActive(true);
      if (videoRef.current && holisticRef.current) {
        cameraRef.current = new (window as any).Camera(videoRef.current, {
          onFrame: async () => {
            if (videoRef.current) {
              await holisticRef.current.send({image: videoRef.current});
            }
          },
          width: 1280,
          height: 720
        });
        cameraRef.current.start();
      }
    } catch (err) {
      setError("Camera access was denied. Please check your browser permissions.");
      setIsActive(false);
    }
  };

  const stopDemo = () => {
    setIsActive(false);
    if (cameraRef.current) cameraRef.current.stop();
    setSynthesizedSpeech(null);
    setDetectedEntities({people: 0, hands: 0});
  };

  const togglePower = () => {
    if (isActive) {
      stopDemo();
    } else {
      startDemo();
    }
  };

  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/10 text-blue-400 border border-blue-500/20 text-xs font-bold tracking-widest uppercase mb-4">
          <Box className="w-4 h-4" />
          Real-Time Hardware Access
        </div>
        <h2 className="text-4xl font-extrabold tracking-tight">Environmental Echo Core</h2>
        <p className="text-slate-400 max-w-3xl mx-auto">
          Experience the "real" camera feed augmented with high-fidelity landmark tracking. Our Vision AI interprets all entities and gestures into spoken language.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 items-start">
        {/* Real Camera Feed Container */}
        <div className="lg:col-span-8 space-y-6">
          <div className="relative aspect-video rounded-[40px] overflow-hidden bg-slate-950 border border-slate-800 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            {/* Standby UI */}
            {!isActive && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center space-y-8 z-40 bg-slate-950/95 backdrop-blur-2xl">
                <div className="relative">
                  <div className="absolute inset-0 bg-blue-500 blur-[60px] opacity-20 rounded-full animate-pulse" />
                  <div className="relative p-10 rounded-full bg-slate-900 text-blue-400 border border-slate-800 shadow-2xl">
                    <Camera className="w-20 h-20" />
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-3xl font-bold text-white">Vision Standby</h3>
                  <p className="text-slate-400 max-w-md mx-auto leading-relaxed">
                    The hardware is ready. Power on the engine below to start the live environmental tracking and translation.
                  </p>
                </div>
              </div>
            )}

            {/* THE "REAL" VIDEO FEED */}
            <video 
              ref={videoRef} 
              className={`absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-1000 ${isActive ? 'opacity-100' : 'opacity-0'}`} 
              playsInline 
              muted
            />
            
            {/* THE AI SKELETON OVERLAY */}
            <canvas 
              ref={canvasRef} 
              className="absolute inset-0 w-full h-full object-cover z-10 pointer-events-none" 
              width={1280} 
              height={720} 
            />
            
            {/* HUD OVERLAY */}
            {isActive && (
               <div className="absolute top-8 left-8 z-20 flex flex-col gap-3">
                 <div className="px-4 py-2 rounded-2xl bg-slate-950/60 backdrop-blur-md border border-white/10 flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_15px_#10b981]" />
                    <span className="text-[11px] font-black text-white tracking-widest uppercase">REAL-TIME FEED ACTIVE</span>
                 </div>
                 <div className="flex gap-2">
                    <div className="px-3 py-1.5 rounded-xl bg-blue-500/20 backdrop-blur-md text-blue-300 border border-blue-500/30 text-[10px] font-black uppercase">
                      PEOPLE: {detectedEntities.people}
                    </div>
                    <div className={`px-3 py-1.5 rounded-xl backdrop-blur-md border text-[10px] font-black uppercase transition-all ${detectedEntities.hands > 0 ? 'bg-purple-500/30 text-purple-200 border-purple-500/50' : 'bg-slate-500/10 text-slate-400 border-slate-700'}`}>
                      HANDS: {detectedEntities.hands}
                    </div>
                 </div>
               </div>
            )}
            
            {isProcessing && (
              <div className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center bg-blue-600/5 backdrop-blur-[2px]">
                 <div className="bg-blue-600 text-white px-10 py-5 rounded-full font-black text-sm tracking-widest flex items-center gap-4 shadow-[0_20px_50px_rgba(37,99,235,0.4)] animate-bounce">
                    <Activity className="w-6 h-6" />
                    SYNCING SCENE TO SPEECH...
                 </div>
              </div>
            )}
          </div>
          
          <div className="flex items-center justify-between px-8 py-5 rounded-[32px] bg-slate-900/40 border border-slate-800 backdrop-blur-xl">
            <div className="flex items-center gap-8">
               <div className="flex items-center gap-2">
                 <div className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${isActive ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-slate-700'}`}></div>
                 <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Hardware</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${isProcessing ? 'bg-blue-500 animate-pulse shadow-[0_0_8px_#3b82f6]' : 'bg-slate-700'}`}></div>
                 <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Neural Stream</span>
               </div>
            </div>

            <button 
              onClick={togglePower}
              className={`group flex items-center gap-3 px-8 py-4 rounded-2xl font-black text-xs tracking-widest transition-all shadow-2xl ${
                isActive 
                  ? 'bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-600 hover:text-white' 
                  : 'bg-emerald-500 text-white shadow-emerald-500/30 hover:scale-105'
              }`}
            >
              <Power className={`w-4 h-4 transition-transform group-hover:rotate-12 ${isActive ? 'text-red-500 group-hover:text-white' : ''}`} />
              {isActive ? 'SYSTEM POWER OFF' : 'INITIALIZE SYSTEM'}
            </button>
          </div>
          
          {error && (
            <div className="p-5 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-medium flex items-center gap-4 animate-shake">
              <AlertCircle className="w-5 h-5" />
              {error}
            </div>
          )}
        </div>

        {/* Intelligence Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-8 rounded-[40px] glass border border-slate-800 flex flex-col gap-10 shadow-3xl h-full">
            <div className="space-y-6 flex-1">
              <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                Live Translation
              </h4>
              
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className={`p-8 rounded-[32px] border transition-all duration-1000 min-h-[280px] flex flex-col justify-between relative overflow-hidden ${synthesizedSpeech ? 'bg-blue-500/5 border-blue-400/30 shadow-2xl' : 'bg-slate-900/30 border-slate-800'}`}>
                    {synthesizedSpeech && (
                      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full -mr-10 -mt-10" />
                    )}
                    
                    <p className={`text-2xl leading-relaxed font-semibold italic transition-colors duration-500 ${synthesizedSpeech ? 'text-white' : 'text-slate-700'}`}>
                      {synthesizedSpeech ? `"${synthesizedSpeech}"` : "The system is listening to the environment for gestures and facial cues..."}
                    </p>
                    
                    {synthesizedSpeech && (
                      <div className="flex items-center gap-4 mt-8 pt-6 border-t border-blue-500/20">
                        <div className="p-4 rounded-2xl bg-blue-500/20 text-blue-400">
                          <Volume2 className="w-8 h-8 animate-pulse" />
                        </div>
                        <div>
                          <div className="text-[10px] font-black text-blue-500 tracking-[0.2em] uppercase">Vocalizing</div>
                          <div className="text-[9px] text-slate-500 font-mono tracking-tighter">TRANS: OK // STREAM: OK</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Environmental Logic</h4>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { label: "Vision Processing", value: "Full Spectrum", color: "text-emerald-400" },
                  { label: "Subject Count", value: "Multi-Subject", color: "text-blue-400" },
                  { label: "Echo Latency", value: "4.2s (Async)", color: "text-purple-400" }
                ].map((stat, i) => (
                  <div key={i} className="flex justify-between items-center p-4 rounded-2xl bg-slate-900/40 border border-slate-800 group hover:border-slate-700 transition-colors">
                    <span className="text-[10px] text-slate-500 font-black uppercase tracking-wider">{stat.label}</span>
                    <span className={`text-[11px] font-black ${stat.color}`}>{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Demo;
