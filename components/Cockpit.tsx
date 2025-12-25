
import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { MarketAsset } from '../types';

interface CockpitProps {
  asset: MarketAsset;
}

export const Cockpit: React.FC<CockpitProps> = ({ asset }) => {
  return (
    <div className="neon-glow bg-black/80 h-full p-6 flex flex-col relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 p-8 opacity-5 select-none pointer-events-none text-9xl font-bold">
        {asset.symbol}
      </div>

      <div className="flex justify-between items-end mb-6 z-10">
        <div>
          <h2 className="text-4xl font-bold tracking-tighter neon-text-glow flex items-center gap-4">
            {asset.symbol} / USDT
            <span className="text-xs font-normal border border-cyan-400 px-2 py-1 text-cyan-400 uppercase tracking-widest">
              High Priority Focus
            </span>
          </h2>
          <p className="text-cyan-500 text-sm mt-1">NESTED HIVE ANALYSIS ENGINE V.4.1</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-mono">${asset.price.toLocaleString(undefined, { minimumFractionDigits: 4 })}</div>
          <div className={`text-sm ${asset.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            NET_DELTA: {asset.change24h.toFixed(4)}%
          </div>
        </div>
      </div>

      <div className="flex-1 w-full z-10">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={asset.history}>
            <defs>
              <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00ffff" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#00ffff" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#111" />
            <XAxis 
              dataKey="time" 
              stroke="#00ffff" 
              fontSize={10} 
              tickFormatter={(t) => t.split(' ')[1] || t}
            />
            <YAxis 
              stroke="#00ffff" 
              fontSize={10} 
              domain={['auto', 'auto']}
              tickFormatter={(v) => `$${v.toFixed(0)}`}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#000', border: '1px solid #00ffff', color: '#00ffff', fontFamily: 'Share Tech Mono' }}
              itemStyle={{ color: '#00ffff' }}
            />
            <Area 
              type="stepAfter" 
              dataKey="value" 
              stroke="#00ffff" 
              fillOpacity={1} 
              fill="url(#colorVal)" 
              animationDuration={500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-4 text-[10px] uppercase tracking-widest text-cyan-600 z-10">
        <div className="border border-cyan-900 p-2">Latency: 14ms</div>
        <div className="border border-cyan-900 p-2">Swarm_Sync: Nominal</div>
        <div className="border border-cyan-900 p-2">Leverage_Limit: 20x</div>
        <div className="border border-cyan-900 p-2">Risk_Protocol: Active</div>
      </div>
    </div>
  );
};
