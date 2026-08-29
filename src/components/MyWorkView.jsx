import React, { useState } from 'react';
import { Clock, CheckCircle2, DollarSign, ArrowRight, ExternalLink, ShieldCheck, Briefcase } from 'lucide-react';

export default function MyWorkView({ onContinueBounty }) {
  const [activeTab, setActiveTab] = useState('active'); // 'active' | 'completed' | 'earnings'

  return (
    <div className="p-6 lg:p-7 select-none page-fade-in">
      {/* 3 Tabs (Starts directly without duplicate heading) */}
      <div className="flex items-center gap-2 bg-slate-200/60 p-1 rounded-2xl w-fit mb-6">
        <button
          onClick={() => setActiveTab('active')}
          className={`px-5 py-2 text-xs font-black uppercase tracking-wider rounded-xl transition-all ${
            activeTab === 'active' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-black'
          }`}
        >
          ACTIVE (1)
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          className={`px-5 py-2 text-xs font-black uppercase tracking-wider rounded-xl transition-all ${
            activeTab === 'completed' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-black'
          }`}
        >
          COMPLETED (16)
        </button>
        <button
          onClick={() => setActiveTab('earnings')}
          className={`px-5 py-2 text-xs font-black uppercase tracking-wider rounded-xl transition-all ${
            activeTab === 'earnings' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-black'
          }`}
        >
          EARNINGS
        </button>
      </div>

      {/* Tab 1: ACTIVE */}
      {activeTab === 'active' && (
        <div className="space-y-3">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs card-hover flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[10px] font-mono font-black uppercase text-[#2811F4] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                  #042
                </span>
                <span className="text-xs font-bold text-rose-600 flex items-center gap-1 font-mono">
                  <Clock className="w-3.5 h-3.5" /> 01:42 remaining
                </span>
              </div>
              <h3 className="text-base font-black text-slate-900">
                Find the Reentrancy Bug
              </h3>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Target: Vault.sol • Monad Testnet Escrow
              </p>
            </div>

            <div className="flex items-center gap-4 self-end sm:self-auto">
              <div className="text-right font-mono">
                <div className="text-[10px] text-slate-400 uppercase font-bold">LOCKED REWARD</div>
                <div className="text-xl font-black text-[#2811F4]">$25.00</div>
              </div>

              <button
                onClick={onContinueBounty}
                className="px-5 py-2.5 rounded-2xl bg-[#2811F4] hover:bg-[#1f0cd4] text-white text-xs font-black uppercase tracking-wider shadow-md shadow-blue-500/25 transition-all hover:scale-105"
              >
                CONTINUE →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: COMPLETED */}
      {activeTab === 'completed' && (
        <div className="space-y-3">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs card-hover flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[10px] font-mono font-black uppercase text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-full">
                  #039
                </span>
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5" /> VERIFIED
                </span>
              </div>
              <h3 className="text-base font-black text-slate-900">
                Fix Access Control
              </h3>
              <p className="text-xs text-slate-500 font-medium mt-0.5 font-mono">
                Verification Score: <span className="text-emerald-600 font-bold">98.4%</span> • Tx: 0x9f18...42a
              </p>
            </div>

            <div className="flex items-center gap-4 self-end sm:self-auto">
              <div className="text-right font-mono">
                <div className="text-[10px] text-slate-400 uppercase font-bold">PAID OUT</div>
                <div className="text-xl font-black text-emerald-600">+$15.00</div>
              </div>

              <a
                href="https://testnet.monadexplorer.com"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1"
              >
                <span>VIEW PROOF</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: EARNINGS */}
      {activeTab === 'earnings' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm card-hover">
            <div className="text-[11px] font-black text-slate-400 uppercase font-mono tracking-wider">
              TOTAL EARNED
            </div>
            <div className="text-3xl font-black text-slate-900 font-mono mt-1 mb-6">
              $183.00 <span className="text-sm font-normal text-slate-500">(10.70 MON)</span>
            </div>

            <div className="space-y-2.5 font-mono text-xs">
              <div className="flex justify-between py-2 border-b border-slate-100 font-bold">
                <span>Bounty #042 (Pending Release)</span>
                <span className="text-[#2811F4]">+$25.00</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-700">Bounty #039 (Access Control)</span>
                <span className="text-emerald-600 font-bold">+$15.00</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-700">Bounty #037 (Bridge Token Deposit)</span>
                <span className="text-emerald-600 font-bold">+$50.00</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-700">AI Arena Battle (Defeated Agent_17)</span>
                <span className="text-emerald-600 font-bold">+$50.00</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-700">Bounty #034 (Oracle Flash Arbitrage)</span>
                <span className="text-emerald-600 font-bold">+$43.00</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
