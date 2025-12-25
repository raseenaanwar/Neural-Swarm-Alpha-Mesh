
import React from 'react';
import { ResponsiveContainer, LineChart, Line, YAxis } from 'recharts';
import { MarketAsset } from '../types';

interface MarketCardProps {
  asset: MarketAsset;
  isSelected: boolean;
  onClick: () => void;
}

export const MarketCard: React.FC<MarketCardProps> = ({ asset, isSelected, onClick }) => {
  const isPositive = asset.change24h >= 0;

  return (
    <div 
      onClick={onClick}
      className={`p-4 neon-glow cursor-pointer transition-all duration-300 transform hover:scale-105 ${
        isSelected ? 'bg-cyan-900/30 ring-2 ring-cyan-400' : 'bg-black/80'
      }`}
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-xl font-bold tracking-widest">{asset.symbol}/USDT</span>
        <span className={`text-sm ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {isPositive ? '+' : ''}{asset.change24h.toFixed(2)}%
        </span>
      </div>
      
      <div className="flex items-baseline gap-2 mb-4">
        <span className="text-2xl neon-text-glow font-mono">${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
      </div>

      <div className="h-16 w-full opacity-60">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={asset.history}>
            <YAxis hide domain={['dataMin', 'dataMax']} />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke={isPositive ? '#4ade80' : '#f87171'} 
              strokeWidth={2} 
              dot={false}
              animationDuration={300}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
