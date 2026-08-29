import React, { useState } from 'react';
import { Lock, Sparkles, CheckCircle2, Loader2, ArrowRight, ExternalLink, ShieldCheck, Coins, Clock, SlidersHorizontal } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function LockEscrowView({ onGoToBounty }) {
  const [title, setTitle] = useState('Find the Reentrancy Bug');
  const [description, setDescription] = useState('Identify the vulnerability and submit a valid exploit.');
  const [category, setCategory] = useState('Security');
  const [difficulty, setDifficulty] = useState('Hard');
  const [reward, setReward] = useState('25');
  const [token, setToken] = useState('USDC');
  const [verificationMethod, setVerificationMethod] = useState('automated');
  const [deadline, setDeadline] = useState('30 minutes');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalStep, setModalStep] = useState('preparing'); // 'preparing' | 'locked'

  const handleStartLock = () => {
    setIsModalOpen(true);
    setModalStep('preparing');

    setTimeout(() => {
      setModalStep('locked');
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#2811F4', '#D6F62B', '#FF2A6D']
      });
    }, 2200);
  };

  return (
    <div className="p-6 lg:p-7 select-none page-fade-in">
      {/* Two-Column Form Layout (Starts directly without duplicate header) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT — Form (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm space-y-6">
          {/* 01 — Bounty */}
          <div>
            <div className="text-[11px] font-black text-[#2811F4] uppercase font-mono tracking-wider mb-3">
              01 — BOUNTY SPECIFICATION
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase font-mono mb-1">TITLE</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none focus:border-[#2811F4] transition-all"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase font-mono mb-1">DESCRIPTION</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-[#2811F4] resize-none transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase font-mono mb-1">CATEGORY</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none transition-all"
                  >
                    <option value="Security">Security</option>
                    <option value="Solidity">Solidity</option>
                    <option value="AI Security">AI Security</option>
                    <option value="Optimization">Optimization</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase font-mono mb-1">DIFFICULTY</label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none transition-all"
                  >
                    <option value="Hard">Hard</option>
                    <option value="Medium">Medium</option>
                    <option value="Easy">Easy</option>
                    <option value="Expert">Expert</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* 02 — Reward */}
          <div>
            <div className="text-[11px] font-black text-[#2811F4] uppercase font-mono tracking-wider mb-3">
              02 — REWARD LOCK
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase font-mono mb-1">REWARD AMOUNT</label>
                <input
                  type="number"
                  value={reward}
                  onChange={(e) => setReward(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-mono font-black text-slate-900 focus:outline-none focus:border-[#2811F4] transition-all"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase font-mono mb-1">TOKEN</label>
                <select
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none transition-all"
                >
                  <option value="USDC">USDC (Stable)</option>
                  <option value="MON">MON (Monad Native)</option>
                  <option value="USDT">USDT</option>
                </select>
              </div>
            </div>
          </div>

          {/* 03 — Verification */}
          <div>
            <div className="text-[11px] font-black text-[#2811F4] uppercase font-mono tracking-wider mb-3">
              03 — VERIFICATION METHOD
            </div>

            <div className="space-y-2 text-xs font-bold text-slate-800">
              <label className="flex items-center gap-2.5 cursor-pointer p-3 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#2811F4] transition-all">
                <input
                  type="radio"
                  name="verif"
                  checked={verificationMethod === 'automated'}
                  onChange={() => setVerificationMethod('automated')}
                  className="accent-[#2811F4]"
                />
                <span>Automated Deterministic AST Tests</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer p-3 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#2811F4] transition-all">
                <input
                  type="radio"
                  name="verif"
                  checked={verificationMethod === 'ai'}
                  onChange={() => setVerificationMethod('ai')}
                  className="accent-[#2811F4]"
                />
                <span>AI Agent + Deterministic Test Harness</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer p-3 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#2811F4] transition-all">
                <input
                  type="radio"
                  name="verif"
                  checked={verificationMethod === 'manual'}
                  onChange={() => setVerificationMethod('manual')}
                  className="accent-[#2811F4]"
                />
                <span>Manual Milestone Approval</span>
              </label>
            </div>
          </div>

          {/* 04 — Deadline */}
          <div>
            <div className="text-[11px] font-black text-[#2811F4] uppercase font-mono tracking-wider mb-3">
              04 — DEADLINE
            </div>

            <select
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none transition-all"
            >
              <option value="30 minutes">30 minutes</option>
              <option value="1 hour">1 hour</option>
              <option value="3 hours">3 hours</option>
              <option value="24 hours">24 hours</option>
            </select>
          </div>
        </div>

        {/* RIGHT — Live Preview (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm card-hover">
            <div className="text-[10px] font-black text-slate-400 uppercase font-mono tracking-wider mb-3 flex items-center justify-between">
              <span>BOUNTY PREVIEW</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>

            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[10px] font-mono font-black uppercase text-[#2811F4] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                {category.toUpperCase()}
              </span>
              <span className="text-[10px] font-mono font-bold text-slate-400">
                #043
              </span>
            </div>

            <h3 className="text-lg font-black text-slate-900 leading-tight mb-2">
              {title}
            </h3>

            <p className="text-xs text-slate-500 font-medium leading-relaxed mb-4">
              {description}
            </p>

            <div className="w-full h-[1px] bg-slate-100 my-4" />

            <div className="grid grid-cols-2 gap-3 font-mono text-xs mb-6">
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-150">
                <div className="text-[9px] text-slate-400 font-bold uppercase">REWARD</div>
                <div className="text-lg font-black text-[#2811F4]">${reward}</div>
              </div>

              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-150">
                <div className="text-[9px] text-slate-400 font-bold uppercase">DIFFICULTY</div>
                <div className="text-xs font-bold text-slate-900">{difficulty.toUpperCase()}</div>
              </div>

              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-150">
                <div className="text-[9px] text-slate-400 font-bold uppercase">TIME</div>
                <div className="text-xs font-bold text-slate-900">{deadline.toUpperCase()}</div>
              </div>

              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-150">
                <div className="text-[9px] text-slate-400 font-bold uppercase">VERIFICATION</div>
                <div className="text-xs font-bold text-slate-900">{verificationMethod.toUpperCase()}</div>
              </div>
            </div>

            <button
              onClick={handleStartLock}
              className="w-full py-3.5 rounded-2xl bg-[#2811F4] hover:bg-[#1f0cd4] text-white text-xs font-black uppercase tracking-wider shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>LOCK ${reward} ON MONAD →</span>
            </button>

            <p className="text-[11px] text-slate-400 font-medium text-center mt-3">
              Funds will remain in escrow until the verification condition is satisfied.
            </p>
          </div>
        </div>
      </div>

      {/* Lock Transaction Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 text-center select-none">
            {modalStep === 'preparing' ? (
              <div>
                <div className="w-14 h-14 rounded-full border-4 border-[#2811F4]/20 border-t-[#2811F4] animate-spin mx-auto mb-4"></div>

                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">
                  LOCKING BOUNTY
                </h3>

                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-2 text-left font-mono text-xs mb-4">
                  <div className="flex justify-between">
                    <span className="font-bold text-slate-800">Connect wallet</span>
                    <span className="text-emerald-600 font-bold">✓</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-bold text-slate-800">Preparing transaction</span>
                    <span className="text-emerald-600 font-bold">✓</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-bold text-slate-800">Confirm in wallet</span>
                    <span className="text-emerald-600 font-bold">✓</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-bold text-[#2811F4]">Waiting for Monad</span>
                    <span className="text-[#2811F4] animate-pulse">●</span>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-1">
                  ESCROW LOCKED ✓
                </h3>
                <div className="text-2xl font-black text-[#2811F4] font-mono mb-2">
                  ${reward}
                </div>
                <p className="text-xs text-slate-500 font-medium mb-5">
                  LOCKED IN PROOFPAY • Bounty #043
                </p>

                <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200 text-xs font-mono text-slate-700 mb-6 text-left">
                  <div className="text-[10px] text-slate-400 uppercase font-bold">Transaction Hash</div>
                  <div className="font-bold text-slate-900">0x7a91...32</div>
                </div>

                <div className="space-y-2">
                  <a
                    href="https://testnet.monadexplorer.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all"
                  >
                    <span>VIEW TRANSACTION</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    onClick={() => {
                      setIsModalOpen(false);
                      if (onGoToBounty) onGoToBounty();
                    }}
                    className="w-full py-3 rounded-2xl bg-[#2811F4] hover:bg-[#1f0cd4] text-white text-xs font-black uppercase tracking-wider shadow-lg shadow-blue-500/25 transition-all"
                  >
                    <span>GO TO BOUNTY →</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
