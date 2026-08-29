import React, { useState } from 'react';
import { ChevronDown, ArrowDownRight, ArrowUpRight, Globe, DollarSign } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export default function CresoRightStats({ onSelectBounty, bounties }) {
  const { account, balance } = useWallet();
  const [activeListTab, setActiveListTab] = useState('gainers');

  const tokens = [
    {
      id: 'sure',
      symbol: 'SURE',
      name: '240 inSure DeFi',
      price: '$0.004166',
      change: '-0.23%',
      isPositive: false,
      color: 'bg-purple-600',
      icon: '⚡'
    },
    {
      id: 'cfx',
      symbol: 'CFX',
      name: '76 Conflux',
      price: '$0.159046',
      change: '+44.91%',
      isPositive: true,
      color: 'bg-slate-900',
      icon: '◈'
    },
    {
      id: 'mina',
      symbol: 'MINA',
      name: '51 Mina Protocol',
      price: '$0.836621',
      change: '+101.91%',
      isPositive: true,
      color: 'bg-orange-500',
      icon: 'M'
    },
    {
      id: 'pepe',
      symbol: 'PEPE',
      name: '51 PEPE',
      price: '$1,794.28',
      change: '-0.23%',
      isPositive: false,
      color: 'bg-emerald-600',
      icon: '🐸'
    },
    {
      id: 'monad',
      symbol: 'MONAD',
      name: 'Monad Parallel EVM',
      price: '$14.85',
      change: '+100.0%',
      isPositive: true,
      color: 'bg-brand-blue',
      icon: '⚡'
    }
  ];

  return (
    <aside className="w-[300px] xl:w-[320px] bg-[#F8F9FD] border-l border-slate-200/80 p-5 flex flex-col justify-between shrink-0 select-none overflow-y-auto">
      <div>
        {/* Top Controls Header */}
        <div className="flex items-center justify-between gap-2 mb-6">
          {/* Language Selector */}
          <div className="flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-black cursor-pointer bg-white px-2.5 py-1.5 rounded-full border border-slate-200 shadow-sm">
            <span className="text-[11px]">文A</span>
            <span>ENG</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </div>

          {/* Currency Selector */}
          <div className="flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-black cursor-pointer bg-white px-2.5 py-1.5 rounded-full border border-slate-200 shadow-sm">
            <span className="text-slate-400 font-mono">$</span>
            <span>USD</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </div>

          {/* User Profile Avatar with PRO Badge */}
          <div className="relative cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-[#d6f62b] p-0.5 border-2 border-slate-900 shadow-sm flex items-center justify-center overflow-hidden">
              <div className="w-full h-full rounded-full bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center text-white text-base font-bold">
                🗿
              </div>
            </div>
            <span className="absolute -bottom-1 -right-1 px-1.5 py-0.2 bg-[#FF2A6D] text-white text-[8px] font-black rounded-full uppercase tracking-wider shadow-sm">
              PRO
            </span>
          </div>
        </div>

        {/* 2x2 Metric Cards Grid */}
        <div className="grid grid-cols-2 gap-2.5 mb-6">
          {/* Market Cap */}
          <div className="bg-[#111219] text-white rounded-2xl p-3.5 relative overflow-hidden shadow-md">
            <div className="text-[10px] text-slate-400 font-semibold mb-1">Market Cap</div>
            <div className="text-sm xl:text-base font-extrabold tracking-tight">$1,312.6B</div>
            <div className="flex items-center gap-0.5 text-[10px] text-rose-400 font-bold mt-1">
              <ArrowDownRight className="w-3 h-3" />
              <span>9.39%</span>
            </div>
          </div>

          {/* NFT Cap */}
          <div className="bg-[#111219] text-white rounded-2xl p-3.5 relative overflow-hidden shadow-md">
            <div className="text-[10px] text-slate-400 font-semibold mb-1">NFT Cap</div>
            <div className="text-sm xl:text-base font-extrabold tracking-tight">$2.16B</div>
            <div className="flex items-center gap-0.5 text-[10px] text-emerald-400 font-bold mt-1">
              <ArrowUpRight className="w-3 h-3" />
              <span>2.91%</span>
            </div>
          </div>

          {/* 24H Volume */}
          <div className="bg-[#111219] text-white rounded-2xl p-3.5 relative overflow-hidden shadow-md">
            <div className="text-[10px] text-slate-400 font-semibold mb-1">24H Volume</div>
            <div className="text-sm xl:text-base font-extrabold tracking-tight">$125.6B</div>
            <div className="flex items-center gap-0.5 text-[10px] text-rose-400 font-bold mt-1">
              <ArrowDownRight className="w-3 h-3" />
              <span>9.39%</span>
            </div>
          </div>

          {/* Gas Burn Leaderboard */}
          <div className="bg-[#111219] text-white rounded-2xl p-3.5 relative overflow-hidden shadow-md">
            <div className="text-[10px] text-slate-400 font-semibold mb-1 line-clamp-1">Gas Leaderboard</div>
            <div className="text-sm xl:text-base font-extrabold tracking-tight">$2.16B</div>
            <div className="text-[10px] text-slate-400 font-mono mt-1">386.58 ETH</div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 mb-4">
          <button
            onClick={() => setActiveListTab('gainers')}
            className={`flex-1 py-2 px-3 rounded-full text-xs font-extrabold transition-all ${
              activeListTab === 'gainers'
                ? 'bg-[#d6f62b] text-[#0f1015] shadow-sm'
                : 'bg-white text-slate-600 hover:text-black border border-slate-200'
            }`}
          >
            Top Gainers
          </button>
          <button
            onClick={() => setActiveListTab('losers')}
            className={`flex-1 py-2 px-3 rounded-full text-xs font-extrabold transition-all ${
              activeListTab === 'losers'
                ? 'bg-[#d6f62b] text-[#0f1015] shadow-sm'
                : 'bg-white text-slate-600 hover:text-black border border-slate-200'
            }`}
          >
            Top Losers
          </button>
        </div>

        {/* Token / Escrow Settlement List */}
        <div className="space-y-3">
          {tokens.map((token) => (
            <div
              key={token.id}
              className="flex items-center justify-between p-2 rounded-xl hover:bg-white/80 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-2.5">
                <div className={`w-8 h-8 rounded-full ${token.color} text-white flex items-center justify-center text-xs font-black shadow-sm`}>
                  {token.icon}
                </div>
                <div>
                  <div className="text-xs font-extrabold text-slate-900 group-hover:text-brand-blue transition-colors">
                    {token.symbol}
                  </div>
                  <div className="text-[10px] text-slate-500 font-medium">
                    {token.name}
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs font-extrabold text-slate-900 font-mono">
                  {token.price}
                </div>
                <div className={`text-[10px] font-bold flex items-center justify-end gap-0.5 ${
                  token.isPositive ? 'text-emerald-500' : 'text-rose-500'
                }`}>
                  {token.isPositive ? <ArrowUpRight className="w-2.5 h-2.5" /> : <ArrowDownRight className="w-2.5 h-2.5" />}
                  <span>{token.change}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
