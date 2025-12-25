
import React, { useEffect, useRef } from 'react';
import { TradeDecision } from '../types';

interface TerminalProps {
  logs: TradeDecision[];
}

export const Terminal: React.FC<TerminalProps> = ({ logs }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="flex flex-col h-full neon-glow bg-black/90 p-3 font-mono text-sm overflow-hidden border-t-4 border-cyan-500">
      <div className="flex justify-between border-b border-cyan-800 pb-1 mb-2">
        <span className="text-cyan-400">>> HIVE_OPERATIONAL_LOGS</span>
        <span className="animate-pulse text-cyan-200">LIVE</span>
      </div>
      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-2 scrollbar-thin scrollbar-thumb-cyan-500">
        {logs.map((log) => (
          <div key={log.id} className="border-l-2 border-cyan-800 pl-2 py-1 hover:bg-cyan-900/10">
            <div className="flex justify-between text-[10px] text-cyan-600 mb-1">
              <span>[{log.timestamp}] SEQ_{log.id.toUpperCase()}</span>
              <span className={log.action === 'BUY' ? 'text-green-500' : log.action === 'SELL' ? 'text-red-500' : 'text-gray-500'}>
                {log.action} {log.pair}
              </span>
            </div>
            <p className="text-cyan-100 leading-tight">
              <span className="text-cyan-400 opacity-50">$</span> {log.rationale}
            </p>
            <div className="text-[10px] mt-1 text-cyan-700 italic">
              SIG: {log.ai_log.substring(0, 50)}...
            </div>
          </div>
        ))}
        {logs.length === 0 && <p className="text-cyan-800 italic">Waiting for swarm pulse...</p>}
      </div>
    </div>
  );
};
