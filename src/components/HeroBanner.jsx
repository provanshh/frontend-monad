import React from 'react';
import { ShieldCheck, Cpu, Coins, Lock, Sparkles, ArrowRight } from 'lucide-react';

export default function HeroBanner({ onOpenCreate, onExploreBounties }) {
  return (
    <div className="relative overflow-hidden border-b border-monad-500/20 bg-gradient-to-b from-[#0e101a] via-[#090a10] to-[#08090f] py-12 px-4 sm:px-6 lg:px-8">
      {/* Background Decorative Gradients */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-monad-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-24 w-80 h-80 bg-cyber-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-monad-500/10 border border-monad-500/30 text-monad-300 text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5 text-cyber-accent animate-spin" style={{ animationDuration: '8s' }} />
            <span>Monad Parallel EVM • Sub-Second Deterministic Settlement</span>
          </div>

          {/* Core Tagline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-4 leading-tight">
            Don't pay for promises.{' '}
            <span className="bg-gradient-to-r from-monad-400 via-purple-300 to-cyber-accent bg-clip-text text-transparent underline decoration-monad-500/40">
              Pay for proof.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 mb-8 max-w-2xl mx-auto font-light leading-relaxed">
            ProofPay replaces blind trust with on-chain programmable escrow. Money is locked in smart contracts and released automatically the instant an AI-assisted deterministic verifier proves the task is solved.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 mb-10">
            <button
              onClick={onExploreBounties}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-monad-600 to-indigo-600 hover:from-monad-500 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-monad-600/30 hover:scale-[1.02] transition-all"
            >
              Enter Proof Arena
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onOpenCreate}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-monad-500 text-slate-200 font-semibold text-sm transition-all"
            >
              <Lock className="w-4 h-4 text-monad-400" />
              Lock Bounty Escrow
            </button>
          </div>
        </div>

        {/* Live Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
          <div className="cyber-card p-4 rounded-xl text-center">
            <div className="text-2xl font-black text-white font-mono flex items-center justify-center gap-1.5">
              <Coins className="w-5 h-5 text-monad-400" />
              0.17 MON
            </div>
            <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold mt-1">
              Active Escrow Value
            </div>
          </div>

          <div className="cyber-card p-4 rounded-xl text-center">
            <div className="text-2xl font-black text-cyber-accent font-mono flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-5 h-5 text-cyber-accent" />
              100%
            </div>
            <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold mt-1">
              Deterministic Settlement
            </div>
          </div>

          <div className="cyber-card p-4 rounded-xl text-center">
            <div className="text-2xl font-black text-purple-300 font-mono flex items-center justify-center gap-1.5">
              <Cpu className="w-5 h-5 text-purple-400" />
              &lt; 400ms
            </div>
            <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold mt-1">
              Monad Tx Finality
            </div>
          </div>

          <div className="cyber-card p-4 rounded-xl text-center">
            <div className="text-2xl font-black text-amber-300 font-mono flex items-center justify-center gap-1.5">
              <Lock className="w-5 h-5 text-amber-400" />
              3 Bounties
            </div>
            <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold mt-1">
              Live in Arena
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
