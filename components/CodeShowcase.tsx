
import React, { useState } from 'react';
// Added Info to the imports to fix the "Cannot find name 'Info'" error
import { Code2, Terminal, Copy, Check, Info } from 'lucide-react';

const CodeShowcase: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const snippets = [
    {
      id: 'capture',
      title: 'Video Capture & MediaPipe Init',
      code: `import cv2
import mediapipe as mp

# Initialize MediaPipe Hands
mp_hands = mp.solutions.hands
hands = mp_hands.Hands(
    static_image_mode=False,
    max_num_hands=2,
    min_detection_confidence=0.7,
    min_tracking_confidence=0.5
)
mp_draw = mp.solutions.drawing_utils

cap = cv2.VideoCapture(0)

while cap.isOpened():
    success, image = cap.read()
    if not success: continue

    # Convert BGR to RGB
    image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    results = hands.process(image_rgb)`
    },
    {
      id: 'landmarks',
      title: 'Landmark Extraction & Visualization',
      code: `if results.multi_hand_landmarks:
    for hand_landmarks in results.multi_hand_landmarks:
        # Draw landmarks on original frame
        mp_draw.draw_landmarks(
            image, 
            hand_landmarks, 
            mp_hands.HAND_CONNECTIONS
        )
        
        # Store landmark coordinates for classification
        landmark_list = []
        for lm in hand_landmarks.landmark:
            landmark_list.extend([lm.x, lm.y, lm.z])
            
        # landmark_list is now [x1, y1, z1, ..., x21, y21, z21]`
    }
  ];

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-12">
      <div className="flex items-center gap-3">
        <Terminal className="w-8 h-8 text-blue-500" />
        <h2 className="text-3xl font-bold">Python Code Snippets</h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {snippets.map((snippet) => (
          <div key={snippet.id} className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
            <div className="px-5 py-3 border-b border-slate-800 bg-slate-800/50 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-300">{snippet.title}</span>
              <button 
                onClick={() => handleCopy(snippet.code, snippet.id)}
                className="p-1.5 hover:bg-slate-700 rounded-md transition-colors text-slate-400"
              >
                {copied === snippet.id ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <div className="p-6 overflow-x-auto">
              <pre className="mono text-sm text-blue-300 leading-relaxed">
                <code>{snippet.code}</code>
              </pre>
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-6 rounded-2xl glass border border-slate-800 flex items-start gap-4">
        <div className="p-3 rounded-xl bg-yellow-500/10 text-yellow-500">
          {/* Info icon used here */}
          <Info className="w-6 h-6" />
        </div>
        <div>
          <h4 className="font-bold mb-1">Developer Note</h4>
          <p className="text-slate-400 text-sm leading-relaxed">
            These snippets represent the front-end data collection pipeline. The stored <code className="text-blue-400">landmark_list</code> is flattened and normalized before being passed to the PyTorch model for temporal gesture classification.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CodeShowcase;
