import React from 'react';
import { Terminal, CheckCircle2, XCircle, Loader2, ExternalLink, ShieldCheck, Award, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function VerificationTerminal({ result, isVerifying, onClose, onGoToReputation }) {
  if (!result && !isVerifying) return null;

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#836ef9', '#00ffc3', '#ff007a', '#ffffff']
    });
  };

  React.useEffect(() => {
    if (result && result.success) {
      triggerConfetti();
    }
  }, [result]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="cyber-card w-full max-w-2xl rounded-2xl overflow-hidden border border-monad-500/40 bg-[#0c0d16] shadow-2xl">
        {/* Terminal Title Bar */}
        <div className="terminal-header px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
            </div>
            <span className="text-xs font-mono text-slate-300 font-bold ml-2 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-monad-400" />
              MONAD_DETERMINISTIC_VERIFIER_V1.0
            </span>
          </div>

          <div className="text-[10px] font-mono text-slate-400">
            Chain ID: <span className="text-monad-300 font-bold">10143 (Monad Testnet)</span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4">
          {isVerifying ? (
            <div className="text-center py-10 space-y-4">
              <div className="relative w-16 h-16 mx-auto">
                <div className="absolute inset-0 rounded-full border-4 border-monad-500/20 animate-ping"></div>
                <div className="w-16 h-16 rounded-full border-4 border-t-monad-500 border-r-cyber-accent border-b-transparent border-l-transparent animate-spin flex items-center justify-center">
                  <Zap className="w-6 h-6 text-cyber-accent" />
                </div>
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Running Deterministic Verification Pipeline</h3>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  Parsing AST • Running Exploit Simulations • Verifying Checks-Effects-Interactions
                </p>
              </div>
            </div>
          ) : result ? (
            <div>
              {/* Overall Status Banner */}
              {result.success ? (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-extrabold text-white">VERIFIED & REWARD RELEASED!</h3>
                      <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded">
                        100/100 SCORE
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      All deterministic security tests passed. Monad Testnet escrow has verified the proof and executed the automatic payout.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-400/40 flex items-center justify-center text-rose-400 shrink-0">
                    <XCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-white">VERIFICATION FAILED</h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      {result.error || 'The submitted solution did not pass the deterministic security tests.'}
                    </p>
                  </div>
                </div>
              )}

              {/* Stage Progress Breakdown */}
              <div className="space-y-2 mb-4 font-mono text-xs">
                <div className="text-[10px] uppercase text-slate-500 font-bold tracking-wider">
                  Verification Pipeline Stages
                </div>
                {result.stages?.map((stage, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 flex items-start justify-between gap-3"
                  >
                    <div className="flex items-center gap-2">
                      {stage.status === 'passed' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : stage.status === 'failed' ? (
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      ) : (
                        <Loader2 className="w-4 h-4 text-slate-500 animate-spin shrink-0" />
                      )}
                      <div>
                        <span className="font-semibold text-slate-200">{stage.name}</span>
                        {stage.log && (
                          <div className="text-[11px] text-slate-400 whitespace-pre-line mt-0.5">
                            {stage.log}
                          </div>
                        )}
                      </div>
                    </div>

                    <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                      stage.status === 'passed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                    }`}>
                      {stage.status}
                    </span>
                  </div>
                ))}
              </div>

              {/* Proof Details & Explorer Link */}
              {result.success && result.proofHash && (
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 font-mono text-xs space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>Cryptographic Proof Hash:</span>
                    <span className="text-monad-400">{result.proofHash.slice(0, 22)}...</span>
                  </div>
                  {result.signature && (
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span>Verifier Oracle ECDSA:</span>
                      <span className="text-cyber-accent">{result.signature.slice(0, 22)}...</span>
                    </div>
                  )}
                  <div className="pt-1 flex items-center justify-between">
                    <span className="text-slate-300">Monad Testnet Settlement:</span>
                    <a
                      href="https://testnet.monadexplorer.com"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 text-monad-400 hover:underline text-xs"
                    >
                      <span>View on Monad Explorer</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          ) : null}

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-2">
            {result?.success && (
              <button
                onClick={() => {
                  onClose();
                  if (onGoToReputation) onGoToReputation();
                }}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Award className="w-3.5 h-3.5 text-yellow-400" />
                View On-Chain Reputation
              </button>
            )}
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-monad-600 hover:bg-monad-500 text-white text-xs font-bold shadow-lg shadow-monad-600/30 transition-all"
            >
              {result?.success ? 'Done' : 'Back to Editor'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
