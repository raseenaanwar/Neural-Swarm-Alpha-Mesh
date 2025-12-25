
import React, { useState } from 'react';

interface InjectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: string) => void;
  isProcessing: boolean;
}

export const InjectionModal: React.FC<InjectionModalProps> = ({ isOpen, onClose, onSubmit, isProcessing }) => {
  const [data, setData] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="w-full max-w-2xl neon-glow bg-black p-6 border-t-8 border-cyan-500">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold tracking-widest text-cyan-400">NEURAL INJECTION OVERRIDE</h2>
          <button onClick={onClose} className="text-cyan-700 hover:text-cyan-400 transition-colors">CLOSE[X]</button>
        </div>
        
        <p className="text-cyan-600 text-sm mb-4">
          Paste raw WEEX API data (Orderbook depth / Sentiment strings) below for high-priority Gemini-3-Pro-Preview processing.
        </p>

        <textarea
          value={data}
          onChange={(e) => setData(e.target.value)}
          placeholder="PASTE_RAW_DATA_STREAM_HERE..."
          className="w-full h-64 bg-zinc-950 border border-cyan-900 text-cyan-100 p-4 font-mono focus:outline-none focus:ring-1 focus:ring-cyan-400 mb-6 resize-none"
        />

        <div className="flex justify-end gap-4">
          <button
            disabled={isProcessing || !data.trim()}
            onClick={() => onSubmit(data)}
            className={`px-8 py-3 bg-cyan-600 text-black font-bold uppercase tracking-widest hover:bg-cyan-400 transition-colors ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isProcessing ? 'CALIBRATING_SYNOPSIS...' : 'EXECUTE_OVERRIDE'}
          </button>
        </div>
      </div>
    </div>
  );
};
