import React from 'react';
import { Trophy, ShieldCheck, Bot, Zap, Award, Star, ExternalLink, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function ReputationView() {
  const achievements = [
    { icon: Trophy, color: 'text-amber-500 bg-amber-50 border-amber-200', title: 'FIRST BLOOD', desc: 'First bounty completed' },
    { icon: ShieldCheck, color: 'text-[#2811F4] bg-blue-50 border-blue-200', title: 'SECURITY HUNTER', desc: '10 security challenges' },
    { icon: Bot, color: 'text-purple-600 bg-purple-50 border-purple-200', title: 'AI SLAYER', desc: 'Defeated an AI agent' },
    { icon: Zap, color: 'text-emerald-600 bg-emerald-50 border-emerald-200', title: 'ON-CHAIN VETERAN', desc: '10 verified payouts' },
  ];

  const timeline = [
    {
      points: '+50',
      bounty: 'Bounty #042',
      detail: 'Security challenge verified',
      date: 'Today',
    },
    {
      points: '+80',
      bounty: 'Bounty #039',
      detail: 'Access control fixed',
      date: 'Yesterday',
    },
    {
      points: '+100',
      bounty: 'AI Battle',
      detail: 'Defeated Agent_17',
      date: '2 days ago',
    },
  ];

  return (
    <div className="p-6 lg:p-7 select-none page-fade-in">
      {/* Main Passport Card (Starts directly without duplicate heading) */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm card-hover mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl font-black text-slate-900 font-mono">0x82...91</span>
              <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-50 text-emerald-600 border border-emerald-200 uppercase">
                VERIFIED DEVELOPER
              </span>
            </div>
            <p className="text-xs text-slate-500 font-mono">Monad Parallel EVM Solver Passport</p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 text-right">
            <div className="text-[10px] font-bold text-[#2811F4] font-mono uppercase">REPUTATION SCORE</div>
            <div className="text-3xl font-black text-[#2811F4] font-mono">921</div>
          </div>
        </div>

        {/* 4 Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 pt-6">
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
            <div className="text-2xl font-black text-slate-900 font-mono">17</div>
            <div className="text-[10px] text-slate-500 font-bold uppercase font-mono mt-1">TASKS SOLVED</div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
            <div className="text-2xl font-black text-emerald-600 font-mono">94%</div>
            <div className="text-[10px] text-slate-500 font-bold uppercase font-mono mt-1">SUCCESS RATE</div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
            <div className="text-2xl font-black text-[#2811F4] font-mono">$183</div>
            <div className="text-[10px] text-slate-500 font-bold uppercase font-mono mt-1">TOTAL EARNED</div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
            <div className="text-2xl font-black text-amber-500 font-mono">12</div>
            <div className="text-[10px] text-slate-500 font-bold uppercase font-mono mt-1">ON-CHAIN PROOFS</div>
          </div>
        </div>
      </div>

      {/* Achievements with Professional Lucide Icons */}
      <div className="mb-6">
        <h3 className="text-xs font-black text-slate-900 uppercase font-mono tracking-wider mb-3.5">
          ACHIEVEMENTS
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {achievements.map((ach, idx) => {
            const Icon = ach.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs card-hover flex items-center gap-3.5"
              >
                <div className={`w-10 h-10 rounded-xl ${ach.color} border flex items-center justify-center shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900">{ach.title}</h4>
                  <p className="text-[11px] text-slate-500 font-medium">{ach.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reputation Timeline */}
      <div>
        <h3 className="text-xs font-black text-slate-900 uppercase font-mono tracking-wider mb-3.5">
          REPUTATION TIMELINE
        </h3>

        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm space-y-3">
          {timeline.map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4 font-mono text-xs card-hover"
            >
              <div className="flex items-center gap-3">
                <span className="text-emerald-600 font-black text-base">{item.points}</span>
                <div>
                  <div className="font-bold text-slate-900 font-sans text-xs">{item.bounty}</div>
                  <div className="text-[11px] text-slate-500">{item.detail}</div>
                </div>
              </div>

              <span className="text-[11px] text-slate-400 font-bold">{item.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
