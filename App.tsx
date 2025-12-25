
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { MarketAsset, Ticker, TradeDecision } from './types';
import { getSwarmDecision, processNeuralInjection } from './geminiService';
import { MarketCard } from './components/MarketCard';
import { Terminal } from './components/Terminal';
import { Cockpit } from './components/Cockpit';
import { InjectionModal } from './components/InjectionModal';

const INITIAL_ASSETS: MarketAsset[] = [
  { symbol: 'BTC', price: 95420.50, change24h: 1.25, history: [] },
  { symbol: 'ETH', price: 2740.15, change24h: -0.45, history: [] },
  { symbol: 'SOL', price: 184.92, change24h: 4.82, history: [] },
  { symbol: 'ADA', price: 0.824, change24h: -2.10, history: [] },
  { symbol: 'LTC', price: 112.55, change24h: 0.15, history: [] },
  { symbol: 'DOGE', price: 0.384, change24h: 12.40, history: [] },
  { symbol: 'XRP', price: 2.45, change24h: 1.88, history: [] },
  { symbol: 'BNB', price: 654.12, change24h: -0.22, history: [] },
];

// Initialize history
INITIAL_ASSETS.forEach(a => {
  for (let i = 0; i < 20; i++) {
    a.history.push({
      time: `T-${20 - i}`,
      value: a.price * (1 + (Math.random() - 0.5) * 0.02)
    });
  }
});

export default function App() {
  const [assets, setAssets] = useState<MarketAsset[]>(INITIAL_ASSETS);
  const [selectedTicker, setSelectedTicker] = useState<Ticker>('BTC');
  const [logs, setLogs] = useState<TradeDecision[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProcessingInjection, setIsProcessingInjection] = useState(false);
  // Fix: Replaced NodeJS.Timeout with any to avoid namespace error in browser environment
  const pulseRef = useRef<any>(null);

  // Simulation loop for market prices
  useEffect(() => {
    const interval = setInterval(() => {
      setAssets(prev => prev.map(asset => {
        const drift = (Math.random() - 0.5) * (asset.price * 0.002);
        const newPrice = asset.price + drift;
        const newHistory = [...asset.history.slice(1), { 
          time: new Date().toLocaleTimeString(), 
          value: newPrice 
        }];
        return {
          ...asset,
          price: newPrice,
          history: newHistory,
          change24h: asset.change24h + (Math.random() - 0.5) * 0.1
        };
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // AI Swarm Pulse interval (every 20s)
  const executeSwarmPulse = useCallback(async () => {
    try {
      const decision = await getSwarmDecision(assets);
      setLogs(prev => [decision, ...prev].slice(0, 50));
    } catch (error) {
      console.error("Swarm Pulse Error:", error);
    }
  }, [assets]);

  useEffect(() => {
    pulseRef.current = setInterval(executeSwarmPulse, 20000);
    // Execute first pulse
    executeSwarmPulse();
    return () => {
      if (pulseRef.current) clearInterval(pulseRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleManualInjection = async (data: string) => {
    setIsProcessingInjection(true);
    try {
      const decision = await processNeuralInjection(data, assets);
      setLogs(prev => [decision, ...prev].slice(0, 50));
      setIsModalOpen(false);
    } catch (error) {
      console.error("Manual Injection Error:", error);
    } finally {
      setIsProcessingInjection(false);
    }
  };

  const currentAsset = assets.find(a => a.symbol === selectedTicker)!;

  return (
    <div className="min-h-screen p-4 md:p-8 cyber-grid flex flex-col gap-6 relative">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-cyan-800 pb-4 gap-4">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter neon-text-glow flex items-center gap-2">
            NEURAL_WEEX <span className="text-cyan-500">HIVE_CONTROLLER</span>
          </h1>
          <div className="flex gap-4 mt-2 text-xs uppercase tracking-widest text-cyan-700">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span>
              SWARM_STATUS: OPTIMAL
            </span>
            <span>ALPHA_GEN: ACTIVE</span>
            <span>USER: ROOT_SYS</span>
          </div>
        </div>

        <div className="flex gap-4 w-full md:w-auto">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex-1 md:flex-none px-6 py-3 bg-transparent border-2 border-cyan-500 text-cyan-500 font-bold uppercase tracking-widest hover:bg-cyan-500 hover:text-black transition-all"
          >
            NEURAL_INJECTION
          </button>
          <div className="flex flex-col items-end justify-center px-4 border-l border-cyan-800">
            <span className="text-[10px] text-cyan-700 uppercase">System Time</span>
            <span className="font-mono text-cyan-400">{new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      </header>

      {/* Main Grid Layout */}
      <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
        
        {/* Market Grid (Left Column) */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 overflow-y-auto max-h-[calc(100vh-16rem)] lg:max-h-none scrollbar-hide">
          {assets.map(asset => (
            <MarketCard 
              key={asset.symbol} 
              asset={asset} 
              isSelected={selectedTicker === asset.symbol}
              onClick={() => setSelectedTicker(asset.symbol)}
            />
          ))}
        </div>

        {/* Center/Main Performance (Center Column) */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex-1 min-h-[400px]">
            <Cockpit asset={currentAsset} />
          </div>
          
          <div className="grid grid-cols-2 gap-4 h-32">
             <div className="neon-glow bg-black/80 p-4 flex flex-col justify-center">
                <span className="text-[10px] text-cyan-700 uppercase tracking-widest mb-1">Total Position Alpha</span>
                <span className="text-2xl font-bold text-green-400">+$12,450.12</span>
                <div className="w-full h-1 bg-cyan-950 mt-2">
                   <div className="h-full bg-green-500 w-[65%] shadow-[0_0_10px_#4ade80]"></div>
                </div>
             </div>
             <div className="neon-glow bg-black/80 p-4 flex flex-col justify-center">
                <span className="text-[10px] text-cyan-700 uppercase tracking-widest mb-1">Leverage Exposure</span>
                <span className="text-2xl font-bold text-yellow-500">18.5X <span className="text-xs text-cyan-700">/ 20X</span></span>
                <div className="w-full h-1 bg-cyan-950 mt-2">
                   <div className="h-full bg-yellow-500 w-[92%] shadow-[0_0_10px_#eab308]"></div>
                </div>
             </div>
          </div>
        </div>

        {/* Terminal (Right Column) */}
        <div className="lg:col-span-3 h-full">
          <Terminal logs={logs} />
        </div>

      </main>

      {/* Footer Meta */}
      <footer className="mt-4 flex justify-between items-center text-[10px] text-cyan-800 uppercase tracking-widest border-t border-cyan-900 pt-4">
        <div>Neural WEEX Hive Controller v4.1.0-beta // Grid Core: #050505</div>
        <div className="flex gap-6">
          <span>Packet_Loss: 0.00%</span>
          <span>Entropy: Stable</span>
          <span className="text-cyan-400">Gemini-3-Flash Heartbeat: OK</span>
        </div>
      </footer>

      {/* Override Modal */}
      <InjectionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleManualInjection}
        isProcessing={isProcessingInjection}
      />
    </div>
  );
}
