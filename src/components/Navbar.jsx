import React from 'react';
import { useWallet } from '../context/WalletContext';
import { Shield, Zap, Terminal, PlusCircle, Award, Bot, ExternalLink, Cpu } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, onOpenCreateModal }) {
  const { account, balance, isConnecting, isDemoMode, connectWallet, enableDemoWallet, formatAddress } = useWallet();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-monad-500/20 bg-[#0a0b12]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('arena')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-monad-600 via-monad-500 to-cyber-accent flex items-center justify-center shadow-lg shadow-monad-500/30">
              <Zap className="w-6 h-6 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-monad-300 bg-clip-text text-transparent">
                  PROOF<span className="text-monad-400">PAY</span>
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase rounded bg-monad-500/20 text-monad-300 border border-monad-500/30">
                  Monad
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-mono tracking-wider">
                PAY FOR PROOF, NOT PROMISES
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('arena')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'arena'
                  ? 'bg-monad-600 text-white shadow-md shadow-monad-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              Proof Arena
            </button>

            <button
              onClick={() => setActiveTab('agent')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'agent'
                  ? 'bg-monad-600 text-white shadow-md shadow-monad-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Bot className="w-3.5 h-3.5 text-cyber-accent" />
              AI Agent Hunter
            </button>

            <button
              onClick={() => setActiveTab('leaderboard')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'leaderboard'
                  ? 'bg-monad-600 text-white shadow-md shadow-monad-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Award className="w-3.5 h-3.5 text-yellow-400" />
              On-Chain Reputation
            </button>
          </nav>

          {/* Action Buttons & Wallet */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={onOpenCreateModal}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-monad-600 to-indigo-600 hover:from-monad-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-lg shadow-monad-600/25 transition-all active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              Lock Bounty
            </button>

            {account ? (
              <div className="flex items-center gap-2 bg-slate-900/90 border border-monad-500/30 rounded-xl p-1.5 px-3 shadow-inner">
                <div className="text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    <span className="text-xs font-mono font-bold text-slate-200">{balance} MON</span>
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">
                    {formatAddress(account)} {isDemoMode && <span className="text-yellow-400">(Demo)</span>}
                  </div>
                </div>

                <div className="w-8 h-8 rounded-lg bg-monad-500/20 border border-monad-400/30 flex items-center justify-center text-monad-300 font-mono text-xs font-bold">
                  ⚡
                </div>
              </div>
            ) : (
              <button
                onClick={connectWallet}
                disabled={isConnecting}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-monad-500/30 text-slate-100 text-xs font-semibold transition-all hover:border-monad-400"
              >
                <Cpu className="w-4 h-4 text-monad-400" />
                {isConnecting ? 'Connecting...' : 'Connect Wallet'}
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
