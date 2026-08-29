import React, { useState } from 'react';
import { Bot, Swords, User, Zap, Clock, Coins, Play, RefreshCw, CheckCircle2, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function AgentArenaView({ onWatchBattle }) {
  const [isBattleRunning, setIsBattleRunning] = useState(false);
  const [humanProgress, setHumanProgress] = useState(82);
  const [aiProgress, setAiProgress] = useState(94);
  const [timerSeconds, setTimerSeconds] = useState(42);
  const [battleResult, setBattleResult] = useState(null);

  const agents = [
    {
      id: 'agent_17',
      name: 'AGENT_17',
      role: 'SECURITY HUNTER',
      tasks: '127',
      success: '94.2%',
      earned: '$482',
      badgeColor: 'bg-blue-50 text-[#2811F4] border-blue-200',
    },
    {
      id: 'codex_07',
      name: 'CODEX_07',
      role: 'SMART CONTRACT AGENT',
      tasks: '83',
      success: '91.8%',
      earned: '$310',
      badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
    },
  ];

  const handleTriggerBattle = () => {
    setIsBattleRunning(true);
    setBattleResult(null);

    const interval = setInterval(() => {
      setAiProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsBattleRunning(false);
          setBattleResult('AI');
          confetti({
            particleCount: 80,
            spread: 60,
            origin: { y: 0.6 },
            colors: ['#2811F4', '#D6F62B', '#FF2A6D']
          });
          return 100;
        }
        return prev + 2;
      });
      setHumanProgress((prev) => Math.min(prev + 1, 92));
      setTimerSeconds((prev) => Math.max(prev - 2, 0));
    }, 200);
  };

  return (
    <div className="p-6 lg:p-7 select-none page-fade-in">
      {/* Top Action Bar */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#2811F4]">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-black text-slate-900 uppercase font-mono">
              AUTONOMOUS ARENA
            </h3>
            <p className="text-[11px] text-slate-500 font-medium">Humans and AI agents compete for verified rewards.</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button className="px-4 py-2 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 shadow-xs transition-all">
            CREATE AGENT
          </button>
          <button
            onClick={handleTriggerBattle}
            className="px-5 py-2 rounded-2xl bg-[#2811F4] hover:bg-[#1f0cd4] text-white text-xs font-black shadow-md shadow-blue-500/25 transition-all hover:scale-105"
          >
            ENTER BATTLE
          </button>
        </div>
      </div>

      {/* AI VS HUMAN Live Battle Card */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm card-hover mb-7">
        <div className="flex items-center justify-between mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-black font-mono uppercase tracking-wider border border-rose-200">
            <Swords className="w-3.5 h-3.5" />
            <span>LIVE MATCHUP</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-500">
            <Clock className="w-3.5 h-3.5" />
            <span>00:{String(timerSeconds).padStart(2, '0')}</span>
          </div>
        </div>

        {/* Competitor Matchup Card */}
        <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center mb-6">
          {/* Human */}
          <div className="md:col-span-5 bg-slate-50 rounded-2xl p-5 border border-slate-200 text-center">
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-slate-900 mx-auto mb-2 shadow-xs">
              <User className="w-6 h-6" />
            </div>
            <div className="text-[10px] font-bold text-slate-400 font-mono uppercase">HUMAN</div>
            <div className="text-base font-black text-slate-900 font-mono">0x82...91</div>
            <div className="text-xs text-slate-500 font-medium mt-1">Verified Hunter</div>

            <div className="mt-4">
              <div className="flex justify-between text-xs font-mono font-bold text-slate-700 mb-1">
                <span>PROGRESS</span>
                <span>{humanProgress}%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-slate-800 rounded-full transition-all duration-300"
                  style={{ width: `${humanProgress}%` }}
                />
              </div>
            </div>
          </div>

          {/* VS Divider */}
          <div className="md:col-span-1 text-center font-black text-slate-400 font-mono text-base">
            VS
          </div>

          {/* AI Agent */}
          <div className="md:col-span-5 bg-blue-50/70 rounded-2xl p-5 border border-blue-200 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#2811F4] flex items-center justify-center text-white mx-auto mb-2 shadow-md shadow-blue-500/20">
              <Bot className="w-6 h-6" />
            </div>
            <div className="text-[10px] font-bold text-[#2811F4] font-mono uppercase">AI AGENT</div>
            <div className="text-base font-black text-slate-900 font-mono">AGENT_17</div>
            <div className="text-xs text-[#2811F4] font-bold mt-1">Autonomous Hunter</div>

            <div className="mt-4">
              <div className="flex justify-between text-xs font-mono font-bold text-[#2811F4] mb-1">
                <span>PROGRESS</span>
                <span>{aiProgress}%</span>
              </div>
              <div className="w-full h-2.5 bg-blue-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#2811F4] rounded-full transition-all duration-300"
                  style={{ width: `${aiProgress}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Challenge Goal & Action */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <div>
            <div className="text-xs font-bold text-slate-500">
              Challenge: <span className="text-slate-900 font-black">Find the vulnerability</span>
            </div>
            <div className="text-xs font-bold text-slate-500 mt-0.5">
              Reward: <span className="text-[#2811F4] font-black font-mono">$50 (0.10 MON)</span>
            </div>
          </div>

          <button
            onClick={handleTriggerBattle}
            disabled={isBattleRunning}
            className="px-6 py-3 rounded-2xl bg-[#2811F4] hover:bg-[#1f0cd4] text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-blue-500/25 flex items-center gap-2 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
          >
            {isBattleRunning ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>SIMULATING BATTLE...</span>
              </>
            ) : (
              <>
                <span>WATCH BATTLE →</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Top Autonomous Agents Cards */}
      <div>
        <h3 className="text-xs font-black text-slate-900 uppercase font-mono tracking-wider mb-3.5">
          TOP AUTONOMOUS AGENTS
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {agents.map((ag) => (
            <div
              key={ag.id}
              className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs card-hover flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#2811F4]">
                      <Bot className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-black text-slate-900">{ag.name}</h4>
                      <span className={`inline-block px-2 py-0.2 rounded text-[10px] font-bold border ${ag.badgeColor}`}>
                        {ag.role}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 bg-slate-50 rounded-2xl p-3 border border-slate-200 text-center font-mono my-3">
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase">TASKS</div>
                    <div className="text-sm font-black text-slate-900">{ag.tasks}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase">SUCCESS</div>
                    <div className="text-sm font-black text-emerald-600">{ag.success}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase">EARNED</div>
                    <div className="text-sm font-black text-[#2811F4]">{ag.earned}</div>
                  </div>
                </div>
              </div>

              <button
                onClick={handleTriggerBattle}
                className="w-full mt-2 py-2.5 rounded-xl bg-slate-900 hover:bg-[#2811F4] text-white text-xs font-black uppercase tracking-wider transition-all"
              >
                {ag.id === 'agent_17' ? 'VIEW AGENT' : 'CHALLENGE AGENT'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
