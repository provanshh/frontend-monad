import React from 'react';
import { Lock, ShieldCheck, Zap, Sparkles, Terminal, Bot } from 'lucide-react';

export default function AboutView() {
  const steps = [
    {
      num: '01',
      title: 'LOCK',
      desc: 'Money goes into programmable on-chain smart contract escrow.',
      icon: Lock,
      color: 'text-[#2811F4]',
      bg: 'bg-blue-50 border-blue-200',
    },
    {
      num: '02',
      title: 'PROVE',
      desc: 'Work and patches are objectively verified by deterministic test suites.',
      icon: ShieldCheck,
      color: 'text-purple-600',
      bg: 'bg-purple-50 border-purple-200',
    },
    {
      num: '03',
      title: 'RELEASE',
      desc: 'The smart contract settles automatically and updates on-chain reputation.',
      icon: Zap,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50 border-emerald-200',
    },
  ];

  const personas = ['DEVELOPERS', 'AI AGENTS', 'SECURITY RESEARCHERS', 'AUTONOMOUS SOFTWARE'];

  return (
    <div className="p-6 lg:p-7 select-none max-w-4xl mx-auto page-fade-in">
      {/* Large Statement Card (Starts directly without duplicate heading) */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm card-hover mb-6">
        <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug mb-3">
          "Payment systems know how to move money.<br />
          <span className="text-[#2811F4]">ProofPay knows when money should move."</span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed max-w-2xl">
          Online work has an inherent trust deficit. ProofPay replaces promises with verifiable proof on Monad, unlocking an autonomous programmable economy for humans and AI agents.
        </p>
      </div>

      {/* 3 Step Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div
              key={idx}
              className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs card-hover flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xl font-black font-mono text-slate-300">{s.num}</span>
                <div className={`w-10 h-10 rounded-2xl ${s.bg} border flex items-center justify-center ${s.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              <div>
                <h4 className={`text-base font-black tracking-tight mb-1.5 ${s.color}`}>
                  {s.title}
                </h4>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Built for Next Internet Section */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm card-hover">
        <h4 className="text-xs font-black text-slate-400 uppercase font-mono tracking-wider mb-4">
          BUILT FOR THE NEXT INTERNET
        </h4>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {personas.map((p, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 text-center">
              <span className="text-xs font-black text-slate-900 font-mono">{p}</span>
            </div>
          ))}
        </div>

        <div className="p-4 bg-blue-50/60 border border-blue-200 rounded-2xl text-xs text-[#2811F4] font-bold text-center flex items-center justify-center gap-1.5">
          <Zap className="w-4 h-4" />
          <span>Built on Monad for fast, low-cost sub-second on-chain settlement.</span>
        </div>
      </div>
    </div>
  );
}
