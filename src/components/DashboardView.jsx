import React from 'react';
import { ArrowRight, Flame, Clock, Users, Shield, Zap, Sparkles, Coins } from 'lucide-react';

export default function DashboardView({ onEnterBattle, onLockBounty, onSeeAll }) {
  const liveBounties = [
    {
      id: '042',
      category: 'SECURITY',
      title: 'Find the Reentrancy Bug',
      difficulty: 'HARD',
      reward: '$25',
      rewardMon: '0.05 MON',
      timeLeft: '01:42',
      participants: '12',
      cardStyle: 'bg-rose-50/40 border-rose-200 hover:border-rose-400',
      badgeStyle: 'bg-rose-100 text-rose-700 border-rose-300',
      btnStyle: 'bg-slate-900 hover:bg-rose-600 text-white',
    },
    {
      id: '041',
      category: 'SOLIDITY',
      title: 'Fix Access Control',
      difficulty: 'MEDIUM',
      reward: '$15',
      rewardMon: '0.03 MON',
      timeLeft: '08:21',
      participants: '7',
      cardStyle: 'bg-blue-50/40 border-blue-200 hover:border-blue-400',
      badgeStyle: 'bg-blue-100 text-blue-700 border-blue-300',
      btnStyle: 'bg-slate-900 hover:bg-[#2811F4] text-white',
    },
    {
      id: '040',
      category: 'AI SECURITY',
      title: 'Break the Agent',
      difficulty: 'EXPERT',
      reward: '$100',
      rewardMon: '0.20 MON',
      timeLeft: '23:04',
      participants: '3',
      cardStyle: 'bg-purple-50/40 border-purple-200 hover:border-purple-400',
      badgeStyle: 'bg-purple-100 text-purple-700 border-purple-300',
      btnStyle: 'bg-slate-900 hover:bg-purple-700 text-white',
    },
  ];

  return (
    <div className="p-6 lg:p-7 select-none page-fade-in">
      {/* Hero Card */}
      <div className="relative rounded-3xl bg-[#C8B5FE] overflow-hidden p-7 lg:p-8 mb-6 shadow-sm border border-purple-200/60 flex flex-col justify-between card-hover">
        <div className="max-w-xl relative z-10">
          {/* Small Label */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/30 backdrop-blur-md text-[#2811F4] text-xs font-black font-mono uppercase tracking-wider mb-4 border border-white/40">
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>LIVE ON MONAD TESTNET</span>
          </div>

          {/* Main Headline */}
          <h2 className="text-3xl lg:text-4xl font-black text-white uppercase tracking-tight leading-tight mb-3 drop-shadow-xs">
            DON'T PAY FOR PROMISES.<br />PAY FOR PROOF.
          </h2>

          {/* Description */}
          <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed max-w-lg mb-6">
            Lock rewards on-chain. Let developers and AI agents complete the work. Release payment only when the result is verified.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onEnterBattle}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#2811F4] hover:bg-[#1f0cd4] text-white font-black text-xs shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95"
            >
              <span>ENTER BATTLE STATION</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onLockBounty}
              className="px-5 py-3 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 font-black text-xs shadow-xs transition-all hover:scale-105 active:scale-95"
            >
              LOCK A BOUNTY
            </button>
          </div>
        </div>

        {/* Featured Illustration on the Right */}
        <div className="absolute right-0 top-0 bottom-0 w-[45%] pointer-events-none hidden md:block">
          <img
            src="/images/hero_banner.jpg"
            alt="Hero Web3 Verification Illustration"
            className="w-full h-full object-cover object-right opacity-90 mix-blend-multiply"
          />
        </div>
      </div>

      {/* Live Stats Row (4 Large Simple Cards) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-8">
        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs card-hover">
          <div className="text-2xl font-black text-slate-900 tracking-tight font-mono">
            $12,480
          </div>
          <div className="text-[10px] text-slate-500 font-bold uppercase font-mono tracking-wider mt-1">
            TOTAL BOUNTIES
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs card-hover">
          <div className="text-2xl font-black text-[#2811F4] tracking-tight font-mono">
            428
          </div>
          <div className="text-[10px] text-slate-500 font-bold uppercase font-mono tracking-wider mt-1">
            VERIFIED TASKS
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs card-hover">
          <div className="text-2xl font-black text-emerald-600 tracking-tight font-mono">
            $8,920
          </div>
          <div className="text-[10px] text-slate-500 font-bold uppercase font-mono tracking-wider mt-1">
            PAID OUT
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs card-hover">
          <div className="text-2xl font-black text-amber-500 tracking-tight font-mono">
            96.4%
          </div>
          <div className="text-[10px] text-slate-500 font-bold uppercase font-mono tracking-wider mt-1">
            SUCCESS RATE
          </div>
        </div>
      </div>

      {/* Live Bounties Bottom Section with Colorful Border Cards */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-rose-500" />
              <h3 className="text-xs font-black text-slate-900 uppercase font-mono tracking-wider">
                LIVE BOUNTIES
              </h3>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Find a challenge. Prove your skill. Get paid.
            </p>
          </div>

          <button
            onClick={onSeeAll}
            className="text-xs font-black text-[#2811F4] hover:underline flex items-center gap-1"
          >
            <span>SEE ALL</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 3 Category-Border Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {liveBounties.map((b) => (
            <div
              key={b.id}
              className={`${b.cardStyle} border-2 rounded-3xl p-5 shadow-xs card-hover flex flex-col justify-between group transition-all`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className={`text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full border ${b.badgeStyle}`}>
                    {b.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="inline-block px-2 py-0.5 rounded text-[10px] font-black border uppercase tracking-wider bg-white/80 border-slate-200 text-slate-800">
                      {b.difficulty}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-400">
                      #{b.id}
                    </span>
                  </div>
                </div>

                <h4 className="text-base font-black text-slate-900 group-hover:text-[#2811F4] transition-colors leading-tight mb-3">
                  {b.title}
                </h4>
              </div>

              <div className="pt-3 border-t border-slate-200/80">
                {/* Time & Players — same line */}
                <div className="flex items-center gap-2 mb-2.5 font-mono text-[11px] font-bold text-slate-600">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>{b.timeLeft} LEFT</span>
                  <span className="text-slate-300">•</span>
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  <span>{b.participants} PLAYERS</span>
                </div>

                {/* Reward — next line */}
                <div className="mb-3.5">
                  <div className="text-[10px] text-slate-500 font-mono uppercase font-bold mb-0.5">Reward</div>
                  <div className="font-mono">
                    <span className="text-xl font-black text-slate-900">{b.reward}</span>
                    <span className="text-xs text-slate-500 font-normal ml-1.5">({b.rewardMon})</span>
                  </div>
                </div>
                <button
                  onClick={onEnterBattle}
                  className={`w-full py-2.5 rounded-xl ${b.btnStyle} text-xs font-black uppercase tracking-wider shadow-xs transition-all flex items-center justify-center gap-1.5 hover:scale-[1.01] active:scale-95`}
                >
                  <span>ENTER CHALLENGE</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
