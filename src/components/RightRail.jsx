import React from 'react';
import { ArrowUpRight, Activity, ShieldCheck, Lock, CheckCircle2, Bot, Coins, PanelRightClose, PanelRight, ChevronLeft } from 'lucide-react';

export default function RightRail({ isOpen, setIsOpen }) {
  const activities = [
    {
      id: 1,
      dot: 'bg-emerald-500',
      title: 'Bounty #042 verified',
      desc: '$25 released',
      time: '12 sec ago',
    },
    {
      id: 2,
      dot: 'bg-purple-600',
      title: 'New bounty funded',
      desc: '$50 locked',
      time: '31 sec ago',
    },
    {
      id: 3,
      dot: 'bg-emerald-500',
      title: '0x71...92 completed',
      desc: 'Security challenge',
      time: '1 min ago',
    },
    {
      id: 4,
      dot: 'bg-amber-400',
      title: 'AI Agent #17 solving',
      desc: '$100 bounty',
      time: '2 min ago',
    },
  ];

  if (!isOpen) {
    return (
      <div className="fixed right-4 bottom-6 z-40">
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 shadow-lg text-xs font-bold font-mono transition-all hover:scale-105 active:scale-95"
          title="Open Live Network Rail"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          <Activity className="w-4 h-4 text-[#2811F4]" />
          <span>Live Rail</span>
          <ChevronLeft className="w-3.5 h-3.5 text-slate-400" />
        </button>
      </div>
    );
  }

  return (
    <aside className="w-[280px] xl:w-[300px] bg-[#F8F9FD] border-l border-slate-200/80 p-5 flex flex-col justify-between shrink-0 select-none overflow-y-auto relative transition-all duration-300 ease-in-out">
      <div>
        {/* Section Title & Close Toggle Button */}
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200/60">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#2811F4]" />
            <h3 className="text-xs font-black text-slate-900 uppercase font-mono tracking-wider">
              LIVE NETWORK
            </h3>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          </div>

          {/* Toggle Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-950 transition-all"
            title="Close Live Rail"
          >
            <PanelRightClose className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Metric Cards */}
        <div className="space-y-2.5 mb-6">
          {/* Card 1: Escrow Locked */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm hover:border-[#2811F4]/40 transition-all card-hover">
            <div className="text-[10px] text-slate-500 font-bold uppercase font-mono tracking-wider mb-1">
              ESCROW LOCKED
            </div>
            <div className="text-2xl font-black text-slate-900 tracking-tight font-mono">
              $8,420
            </div>
            <div className="text-[11px] font-bold text-[#2811F4] mt-0.5 font-mono">
              47 ACTIVE BOUNTIES
            </div>
          </div>

          {/* Card 2: Verified Today */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm hover:border-[#2811F4]/40 transition-all card-hover">
            <div className="text-[10px] text-slate-500 font-bold uppercase font-mono tracking-wider mb-1">
              VERIFIED TODAY
            </div>
            <div className="text-2xl font-black text-slate-900 tracking-tight font-mono">
              128
            </div>
            <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 mt-0.5 font-mono">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>14.2%</span>
            </div>
          </div>

          {/* Card 3: Payouts */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm hover:border-[#2811F4]/40 transition-all card-hover">
            <div className="text-[10px] text-slate-500 font-bold uppercase font-mono tracking-wider mb-1">
              PAYOUTS
            </div>
            <div className="text-2xl font-black text-slate-900 tracking-tight font-mono">
              $2,840
            </div>
            <div className="text-[11px] font-bold text-slate-500 mt-0.5 font-mono">
              23 COMPLETED
            </div>
          </div>
        </div>

        {/* Live Activity Stream */}
        <div className="mb-6">
          <div className="text-[10px] font-black text-slate-500 uppercase font-mono tracking-wider mb-3">
            LIVE ACTIVITY
          </div>

          <div className="space-y-2">
            {activities.map((act) => (
              <div
                key={act.id}
                className="bg-white border border-slate-200/80 rounded-xl p-3 shadow-xs flex items-start justify-between gap-2 card-hover"
              >
                <div className="flex items-start gap-2">
                  <span className={`w-2 h-2 rounded-full ${act.dot} shrink-0 mt-1.5`}></span>
                  <div>
                    <div className="text-xs font-bold text-slate-900 leading-tight">
                      {act.title}
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">
                      {act.desc}
                    </div>
                  </div>
                </div>

                <span className="text-[10px] text-slate-400 font-mono shrink-0">
                  {act.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Network Status Footer */}
      <div className="pt-3 border-t border-slate-200">
        <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
          <div className="flex items-center justify-between text-xs font-bold text-slate-900 mb-1">
            <span className="text-[10px] text-slate-500 font-mono uppercase">NETWORK</span>
            <div className="flex items-center gap-1.5 text-emerald-600 font-mono text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              <span>MONAD TESTNET</span>
            </div>
          </div>
          <div className="text-[11px] text-slate-500 flex items-center justify-between">
            <span>Network healthy</span>
            <span className="text-[#2811F4] font-bold font-mono">Fast settlement</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
