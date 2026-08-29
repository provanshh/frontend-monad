import React from 'react';
import { useWallet } from '../context/WalletContext';
import { Activity, CheckCircle2, ExternalLink, Zap } from 'lucide-react';

export default function TransactionFeed() {
  const { txHistory } = useWallet();

  if (!txHistory || txHistory.length === 0) return null;

  return (
    <div className="border-t border-monad-500/20 bg-[#07080d]/90 py-2.5 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono">
        <div className="flex items-center gap-2 text-slate-400">
          <Activity className="w-4 h-4 text-cyber-accent animate-pulse" />
          <span className="font-bold text-slate-300">Live Monad Settlement Stream:</span>
        </div>

        <div className="flex items-center gap-4 overflow-x-auto w-full sm:w-auto">
          {txHistory.slice(0, 3).map((tx) => (
            <div key={tx.id} className="flex items-center gap-2 text-[11px] bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-800 shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-white font-semibold">{tx.type}:</span>
              <span className="text-monad-300 font-bold">{tx.amount}</span>
              <a
                href={`https://testnet.monadexplorer.com/tx/${tx.hash}`}
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-cyber-accent flex items-center gap-0.5 ml-1"
              >
                <span>{tx.hash.slice(0, 8)}...</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
