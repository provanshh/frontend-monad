import React, { useState, useEffect } from 'react';
import { CheckCircle2, Loader2, ArrowRight, ExternalLink, ShieldCheck, Zap, Coins } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function VerificationModal({ isOpen, onClose, onGoToReputation, bountyAmount = '$25' }) {
  const [step, setStep] = useState('verifying'); // 'verifying' | 'verified' | 'payout'
  const [checks, setChecks] = useState([
    { name: 'SUBMISSION RECEIVED', done: false },
    { name: 'STATIC ANALYSIS', done: false },
    { name: 'EXPLOIT TEST', done: false },
    { name: 'PATCH VALIDATION', done: false },
    { name: 'BATTLE CONDITION', done: false },
  ]);

  useEffect(() => {
    if (!isOpen) return;

    setStep('verifying');
    setChecks([
      { name: 'SUBMISSION RECEIVED', done: false },
      { name: 'STATIC ANALYSIS', done: false },
      { name: 'EXPLOIT TEST', done: false },
      { name: 'PATCH VALIDATION', done: false },
      { name: 'BATTLE CONDITION', done: false },
    ]);

    // Progressive animation timer
    const timers = [
      setTimeout(() => setChecks((c) => c.map((item, idx) => idx === 0 ? { ...item, done: true } : item)), 400),
      setTimeout(() => setChecks((c) => c.map((item, idx) => idx <= 1 ? { ...item, done: true } : item)), 900),
      setTimeout(() => setChecks((c) => c.map((item, idx) => idx <= 2 ? { ...item, done: true } : item)), 1400),
      setTimeout(() => setChecks((c) => c.map((item, idx) => idx <= 3 ? { ...item, done: true } : item)), 1900),
      setTimeout(() => {
        setChecks((c) => c.map((item) => ({ ...item, done: true })));
        setStep('verified');
      }, 2400),
    ];

    return () => timers.forEach(clearTimeout);
  }, [isOpen]);

  const handleReleaseReward = () => {
    setStep('payout');
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#2811F4', '#D6F62B', '#FF2A6D', '#10B981']
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-200 relative select-none">
        
        {/* STEP 1: Verifying Progress Animation */}
        {step === 'verifying' && (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full border-4 border-[#2811F4]/20 border-t-[#2811F4] animate-spin mx-auto mb-5"></div>

            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-1">
              VERIFYING YOUR SOLUTION
            </h3>
            <p className="text-xs text-slate-500 font-medium mb-6">
              Executing deterministic AST analysis & exploit test suites...
            </p>

            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-2.5 text-left font-mono text-xs mb-4">
              {checks.map((c, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className={`font-bold ${c.done ? 'text-slate-900' : 'text-slate-400'}`}>
                    {c.name}
                  </span>
                  {c.done ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <Loader2 className="w-3.5 h-3.5 text-slate-300 animate-spin shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Solution Verified */}
        {step === 'verified' && (
          <div className="text-center py-2">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto mb-4">
              <ShieldCheck className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-1">
              VERIFIED
            </h3>
            <p className="text-xs text-slate-500 font-medium mb-6">
              Your solution passed every verification check.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
                <div className="text-[10px] font-bold text-slate-400 font-mono uppercase">VERIFICATION SCORE</div>
                <div className="text-2xl font-black text-emerald-600 font-mono mt-0.5">97.2%</div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
                <div className="text-[10px] font-bold text-slate-400 font-mono uppercase">REWARD</div>
                <div className="text-2xl font-black text-[#2811F4] font-mono mt-0.5">{bountyAmount}</div>
              </div>
            </div>

            <button
              onClick={handleReleaseReward}
              className="w-full py-3.5 rounded-2xl bg-[#2811F4] hover:bg-[#1f0cd4] text-white text-xs font-black uppercase tracking-wider shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition-all hover:scale-105"
            >
              <span>RELEASE REWARD →</span>
            </button>
          </div>
        )}

        {/* STEP 3: Payout Screen (The Blockchain Moment) */}
        {step === 'payout' && (
          <div className="text-center py-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-black font-mono uppercase tracking-wider mb-3">
              <Zap className="w-3.5 h-3.5 fill-current text-emerald-600" />
              <span>PROOF VERIFIED • CONDITION SATISFIED</span>
            </div>

            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-4">
              AUTOMATIC SETTLEMENT
            </h3>

            {/* Escrow to Solver Flow Diagram */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 mb-5 font-mono text-xs">
              <div className="flex items-center justify-between font-bold text-slate-700 pb-2 border-b border-slate-200">
                <span>ESCROW</span>
                <span className="text-[#2811F4]">{bountyAmount}</span>
              </div>
              <div className="py-2 text-slate-400 text-center font-black">
                ↓ &nbsp; ↓ &nbsp; ↓
              </div>
              <div className="flex items-center justify-between font-bold text-slate-900 pt-2 border-t border-slate-200">
                <span>0x82...91</span>
                <span className="text-emerald-600 font-black">{bountyAmount} RELEASED</span>
              </div>
            </div>

            {/* Monad Transaction Details */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200 text-left font-mono text-xs space-y-2 mb-6">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                MONAD TRANSACTION
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">STATUS:</span>
                <span className="text-emerald-600 font-bold">CONFIRMED ✓</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">BOUNTY:</span>
                <span className="text-slate-900 font-bold">#042</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">AMOUNT:</span>
                <span className="text-[#2811F4] font-bold">{bountyAmount} (0.05 MON)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">FROM:</span>
                <span className="text-slate-800">ProofPay Escrow</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">TO:</span>
                <span className="text-slate-800">0x82...91</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">NETWORK:</span>
                <span className="text-slate-800 font-bold">Monad Testnet</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5">
              <a
                href="https://testnet.monadexplorer.com"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all"
              >
                <span>VIEW ON MONAD EXPLORER</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={() => {
                  onClose();
                  if (onGoToReputation) onGoToReputation();
                }}
                className="w-full py-3 rounded-2xl bg-[#2811F4] hover:bg-[#1f0cd4] text-white text-xs font-black uppercase tracking-wider shadow-lg shadow-blue-500/25 transition-all hover:scale-105"
              >
                <span>CONTINUE TO REPUTATION →</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
