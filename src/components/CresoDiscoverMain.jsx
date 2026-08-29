import React from 'react';
import { Star, Clock, SlidersHorizontal, ArrowRight, Zap, Shield, Sparkles, Coins, Gamepad2, Store, DollarSign } from 'lucide-react';

export default function CresoDiscoverMain({ bounties, onSelectBounty, onOpenCreate, onSelectCategory }) {
  const topSolvers = [
    { id: 1, name: 'Degods', badge: 'De', badgeBg: 'bg-black text-white', earn: '3,141 MON' },
    { id: 2, name: 'Azuki', badge: 'AZUKI', badgeBg: 'bg-[#E11D48] text-white', earn: '3,141 MON' },
    { id: 3, name: 'The Potatoz', badge: '🥔', badgeBg: 'bg-[#38BDF8] text-white', earn: '3,141 MON' },
    { id: 4, name: 'HV-MTL', badge: 'HV-MTL', badgeBg: 'bg-black text-white', earn: '3,141 MON' },
    { id: 5, name: 'Azuki', badge: 'AZUKI', badgeBg: 'bg-slate-700 text-white', earn: '3,141 MON' },
    { id: 6, name: 'Degods', badge: 'De', badgeBg: 'bg-black text-white', earn: '3,141 MON' },
  ];

  return (
    <div className="flex-1 bg-[#F8F9FD] p-6 lg:p-7 overflow-y-auto select-none min-w-0">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl lg:text-3xl font-black text-[#0f1015] tracking-tight">
          Discover
        </h1>

        {/* Action Icons */}
        <div className="flex items-center gap-3 text-slate-700">
          <button className="p-2 rounded-full hover:bg-slate-200/70 transition-all">
            <Star className="w-5 h-5 text-slate-700" />
          </button>
          <button className="p-2 rounded-full hover:bg-slate-200/70 transition-all">
            <Clock className="w-5 h-5 text-slate-700" />
          </button>
          <button className="p-2 rounded-full hover:bg-slate-200/70 transition-all">
            <SlidersHorizontal className="w-5 h-5 text-slate-700" />
          </button>
        </div>
      </div>

      {/* Hero Featured Card */}
      <div className="relative rounded-3xl bg-[#C8B5FE] overflow-hidden p-6 lg:p-8 mb-7 shadow-sm border border-purple-200/60 min-h-[220px] flex flex-col justify-between">
        <div className="max-w-md relative z-10">
          {/* Logo Pill */}
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-sm">
              <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[8px] border-b-[#2811F4]" />
            </div>
            <span className="text-sm font-black text-white tracking-tight">
              proofpay
            </span>
          </div>

          <h2 className="text-2xl lg:text-3xl font-black text-white uppercase tracking-tight leading-tight mb-4 drop-shadow-sm">
            YOUR NEXT-GEN PROGRAMMABLE ESCROW ARENA
          </h2>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onSelectBounty(bounties[0] || null)}
              className="px-5 py-2.5 rounded-full bg-[#2811F4] hover:bg-[#1f0cd4] text-white font-extrabold text-xs shadow-md transition-all hover:scale-105"
            >
              Enter Battle Station
            </button>
            <button
              onClick={onOpenCreate}
              className="px-4 py-2.5 rounded-full bg-white hover:bg-slate-100 text-[#0f1015] font-extrabold text-xs shadow-sm transition-all"
            >
              Lock Bounty
            </button>
          </div>
        </div>

        {/* Featured Illustration on the Right */}
        <div className="absolute right-0 top-0 bottom-0 w-[55%] pointer-events-none hidden sm:block">
          <img
            src="/images/hero_banner.jpg"
            alt="Hero Web3 Blockchain Verification"
            className="w-full h-full object-cover object-right opacity-95 mix-blend-multiply"
          />
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex items-center justify-center gap-1.5 pt-4 z-10">
          <span className="w-5 h-1.5 rounded-full bg-[#0f1015]"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-black/20"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-black/20"></span>
        </div>
      </div>

      {/* Top NFTs / Verified Solvers (24h) Row */}
      <div className="mb-7">
        <div className="flex items-center justify-between mb-3.5">
          <h3 className="text-sm font-extrabold text-[#0f1015]">
            Top NFTs <span className="text-slate-400 font-medium text-xs">(24h)</span>
          </h3>
          <span className="text-xs font-bold text-[#FF2A6D] hover:underline cursor-pointer">
            See more
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {topSolvers.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center p-2 rounded-2xl hover:bg-white transition-all cursor-pointer group"
            >
              <div className={`w-12 h-12 rounded-full ${item.badgeBg} flex items-center justify-center text-xs font-extrabold shadow-sm mb-2 group-hover:scale-105 transition-transform overflow-hidden`}>
                {item.badge}
              </div>
              <span className="text-xs font-extrabold text-slate-900 line-clamp-1">{item.name}</span>
              <span className="text-[10px] text-slate-500 font-mono mt-0.5">{item.earn}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Two Pop Illustration Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-7">
        {/* Left Promo Card: Crypto News / Vulnerability Scanner */}
        <div
          onClick={() => onSelectBounty(bounties[0] || null)}
          className="bg-[#FCEADB] border-2 border-black/80 rounded-2xl p-4 flex items-center justify-between cursor-pointer hover:shadow-md transition-all group overflow-hidden"
        >
          <div className="max-w-[150px]">
            <h4 className="text-base font-black text-black leading-tight mb-1">
              Crypto News
            </h4>
            <p className="text-[11px] text-slate-700 font-medium leading-snug">
              Instant AI AST security scans on Monad.
            </p>
          </div>
          <div className="w-28 h-24 shrink-0 overflow-hidden rounded-xl">
            <img
              src="/images/crypto_receipt.jpg"
              alt="Crypto Receipt Scanner"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />
          </div>
        </div>

        {/* Right Promo Card: Discover Dapps & Gaming */}
        <div
          onClick={() => onSelectBounty(bounties[1] || null)}
          className="bg-[#FAF3D2] border-2 border-black/80 rounded-2xl p-4 flex items-center justify-between cursor-pointer hover:shadow-md transition-all group overflow-hidden"
        >
          <div className="max-w-[150px]">
            <h4 className="text-base font-black text-black leading-tight mb-1">
              Discover Dapps
            </h4>
            <p className="text-[11px] text-slate-700 font-medium leading-snug">
              Deterministic verifier & game-like bounty battles.
            </p>
          </div>
          <div className="w-28 h-24 shrink-0 overflow-hidden rounded-xl">
            <img
              src="/images/retro_gameboy.jpg"
              alt="Retro Dapp Gameboy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />
          </div>
        </div>
      </div>

      {/* Category Pills Grid */}
      <div className="grid grid-cols-3 gap-3 mb-7">
        <button
          onClick={() => onSelectCategory && onSelectCategory('Games')}
          className="bg-white border border-slate-200/80 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 hover:border-slate-400 hover:shadow-sm transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-lime-100 flex items-center justify-center text-lime-600">
            <Gamepad2 className="w-6 h-6" />
          </div>
          <span className="text-xs font-black text-slate-900">Games</span>
        </button>

        <button
          onClick={() => onSelectCategory && onSelectCategory('MarketPlace')}
          className="bg-white border border-slate-200/80 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 hover:border-slate-400 hover:shadow-sm transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center text-rose-500">
            <Store className="w-6 h-6" />
          </div>
          <span className="text-xs font-black text-slate-900">MarketPlace</span>
        </button>

        <button
          onClick={() => onSelectCategory && onSelectCategory('DEFI')}
          className="bg-white border border-slate-200/80 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 hover:border-slate-400 hover:shadow-sm transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600">
            <DollarSign className="w-6 h-6" />
          </div>
          <span className="text-xs font-black text-slate-900">DEFI</span>
        </button>
      </div>

      {/* Live Monad Bounties List */}
      <div>
        <div className="flex items-center justify-between mb-3.5">
          <h3 className="text-sm font-extrabold text-[#0f1015]">
            Live Escrow Bounties on Monad
          </h3>
          <span className="text-xs font-mono text-slate-500 font-bold">
            {bounties.length} Active
          </span>
        </div>

        <div className="space-y-2.5">
          {bounties.map((b) => (
            <div
              key={b.id}
              onClick={() => onSelectBounty(b)}
              className="bg-white border border-slate-200/80 rounded-2xl p-3.5 flex items-center justify-between hover:border-brand-blue hover:shadow-sm transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center text-brand-blue font-mono text-xs font-black">
                  #{b.id}
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900 group-hover:text-brand-blue transition-colors">
                    {b.title}
                  </h4>
                  <div className="text-[10px] text-slate-500 font-medium mt-0.5">
                    {b.category || 'Security / Deterministic AST'} • <span className="text-[#FF2A6D] font-bold">{b.difficulty}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-xs font-black text-slate-900 font-mono">
                    {b.amount} MON
                  </div>
                  <div className="text-[10px] text-emerald-600 font-bold">
                    {b.isCompleted ? '✓ Settled' : '⚡ Live Escrow'}
                  </div>
                </div>

                <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-[#2811F4] group-hover:text-white flex items-center justify-center text-slate-600 transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
