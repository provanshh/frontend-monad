import React, { useState } from 'react';
import { Shield, Clock, Coins, CheckCircle, ArrowUpRight, Flame, Code, Sparkles, Filter } from 'lucide-react';

export default function ArenaBounties({ bounties, onSelectBounty, onOpenCreate }) {
  const [filter, setFilter] = useState('all');

  const filteredBounties = bounties.filter((b) => {
    if (filter === 'all') return true;
    if (filter === 'open') return !b.isCompleted;
    if (filter === 'completed') return b.isCompleted;
    return true;
  });

  const getDifficultyBadge = (diff) => {
    switch (diff) {
      case 'Easy':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Easy</span>;
      case 'Medium':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">Medium</span>;
      case 'Hard':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">Hard</span>;
      default:
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-monad-500/10 text-monad-300 border border-monad-500/20">Security</span>;
    }
  };

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-rose-500 animate-bounce" />
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              LIVE BOUNTY ARENA
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Lock funds into Monad escrow. Solve security challenges & receive automated verified payouts.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 bg-slate-900/80 p-1 rounded-xl border border-slate-800 self-start sm:self-auto">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filter === 'all' ? 'bg-monad-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All Bounties ({bounties.length})
          </button>
          <button
            onClick={() => setFilter('open')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filter === 'open' ? 'bg-monad-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Open Escrows ({bounties.filter((b) => !b.isCompleted).length})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filter === 'completed' ? 'bg-monad-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Verified & Settled ({bounties.filter((b) => b.isCompleted).length})
          </button>
        </div>
      </div>

      {/* Bounties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredBounties.map((bounty) => (
          <div
            key={bounty.id}
            className={`cyber-card rounded-2xl p-5 flex flex-col justify-between transition-all duration-200 group relative overflow-hidden ${
              bounty.isCompleted ? 'border-emerald-500/30' : 'hover:border-monad-500/60'
            }`}
          >
            {/* Top Bar */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-monad-400 bg-monad-500/10 px-2 py-0.5 rounded border border-monad-500/20">
                    #{String(bounty.id).padStart(3, '0')}
                  </span>
                  {getDifficultyBadge(bounty.difficulty)}
                </div>

                {bounty.isCompleted ? (
                  <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Settled
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-[11px] font-bold text-cyber-accent bg-cyber-accent/10 px-2.5 py-0.5 rounded-full border border-cyber-accent/30 animate-pulse">
                    <Clock className="w-3.5 h-3.5" />
                    Live Escrow
                  </span>
                )}
              </div>

              {/* Title & Description */}
              <h3 className="text-base font-bold text-white group-hover:text-monad-300 transition-colors line-clamp-1 mb-1.5">
                {bounty.title}
              </h3>
              <p className="text-xs text-slate-400 line-clamp-2 mb-4 font-light">
                {bounty.category || 'Smart contract verification & exploit remediation task.'}
              </p>
            </div>

            {/* Reward & Action */}
            <div className="pt-4 border-t border-slate-800/80">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Locked Reward</span>
                  <div className="text-lg font-black text-monad-300 font-mono flex items-center gap-1">
                    <Coins className="w-4 h-4 text-monad-400" />
                    {bounty.amount} MON
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Verification</span>
                  <div className="text-xs font-semibold text-slate-300">
                    Deterministic AST
                  </div>
                </div>
              </div>

              <button
                onClick={() => onSelectBounty(bounty)}
                className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                  bounty.isCompleted
                    ? 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700'
                    : 'bg-gradient-to-r from-monad-600 to-indigo-600 hover:from-monad-500 hover:to-indigo-500 text-white shadow-lg shadow-monad-600/20 group-hover:scale-[1.01]'
                }`}
              >
                {bounty.isCompleted ? (
                  <>
                    <span>View Proof & Solution</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <Code className="w-4 h-4" />
                    <span>Enter Battle Station</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredBounties.length === 0 && (
        <div className="cyber-card rounded-2xl p-12 text-center my-6">
          <Sparkles className="w-10 h-10 text-monad-400 mx-auto mb-3 opacity-60" />
          <h3 className="text-base font-bold text-white mb-1">No Bounties Found</h3>
          <p className="text-xs text-slate-400 mb-4">Be the first to lock an escrow bounty on Monad!</p>
          <button
            onClick={onOpenCreate}
            className="px-4 py-2 rounded-xl bg-monad-600 text-white text-xs font-semibold hover:bg-monad-500 transition-all"
          >
            Create New Bounty
          </button>
        </div>
      )}
    </div>
  );
}
