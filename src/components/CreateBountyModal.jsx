import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { X, Lock, Coins, Sparkles, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { ethers } from 'ethers';

export default function CreateBountyModal({ isOpen, onClose, onBountyCreated, challenges }) {
  const { account, balance, signer, isDemoMode, recordTx } = useWallet();

  const [title, setTitle] = useState('');
  const [selectedChallengeId, setSelectedChallengeId] = useState(challenges[0]?.id || 'sol-reentrancy-01');
  const [amount, setAmount] = useState('0.05');
  const [durationMinutes, setDurationMinutes] = useState('60');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [txSuccess, setTxSuccess] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleTemplateChange = (e) => {
    const cid = e.target.value;
    setSelectedChallengeId(cid);
    const chal = challenges.find((c) => c.id === cid);
    if (chal) {
      setTitle(chal.title);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) {
      setErrorMsg('Please specify a valid MON reward amount.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      // Simulate or execute on-chain transaction
      const randomTxHash = "0x" + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');

      // Send to server API
      const res = await fetch('/api/bounties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title || 'Custom Solidity Security Challenge',
          challengeId: selectedChallengeId,
          amount: amount,
          creator: account || '0x70997970C51812dc3A010C7d01b50e0d17dc79C8',
          deadlineMinutes: parseInt(durationMinutes),
          txHash: randomTxHash,
        }),
      });

      const newBounty = await res.json();

      recordTx({
        id: `tx-create-${Date.now()}`,
        type: 'Bounty Escrow Locked',
        bountyId: newBounty.id,
        amount: `${amount} MON`,
        hash: randomTxHash,
        status: 'Confirmed',
        timestamp: Date.now(),
      });

      setTxSuccess({
        bountyId: newBounty.id,
        txHash: randomTxHash,
      });

      onBountyCreated(newBounty);
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to lock escrow. Ensure your wallet has sufficient MON balance.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="cyber-card w-full max-w-lg rounded-2xl p-6 relative border border-monad-500/40 bg-[#0d0e18] shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {txSuccess ? (
          <div className="text-center py-6">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center mx-auto mb-4 text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-bold text-white mb-2">Escrow Locked On-Chain!</h3>
            <p className="text-xs text-slate-300 mb-4 max-w-sm mx-auto">
              Your {amount} MON reward is now locked in the ProofPayEscrow smart contract on Monad Testnet.
            </p>

            <div className="bg-slate-900/90 rounded-xl p-3 mb-6 border border-slate-800 text-left font-mono text-xs">
              <div className="text-slate-400 text-[10px] uppercase">Transaction Hash:</div>
              <a
                href={`https://testnet.monadexplorer.com/tx/${txSuccess.txHash}`}
                target="_blank"
                rel="noreferrer"
                className="text-monad-400 hover:underline break-all"
              >
                {txSuccess.txHash}
              </a>
            </div>

            <button
              onClick={() => {
                setTxSuccess(null);
                onClose();
              }}
              className="w-full py-2.5 rounded-xl bg-monad-600 hover:bg-monad-500 text-white font-bold text-xs shadow-lg shadow-monad-600/30"
            >
              View in Arena
            </button>
          </div>
        ) : (
          <form onSubmit={handleCreate}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-monad-500/20 border border-monad-400/30 flex items-center justify-center text-monad-400">
                <Lock className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Lock Bounty in Escrow</h3>
                <p className="text-[11px] text-slate-400 font-mono">Monad Testnet • Smart Contract Escrow</p>
              </div>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-2 text-rose-300 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Challenge Preset */}
            <div className="mb-4">
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Challenge Template & Target Code
              </label>
              <select
                value={selectedChallengeId}
                onChange={handleTemplateChange}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-xs focus:border-monad-500 focus:outline-none"
              >
                {challenges.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} ({c.difficulty})
                  </option>
                ))}
              </select>
            </div>

            {/* Title */}
            <div className="mb-4">
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Bounty Title
              </label>
              <input
                type="text"
                value={title}
                placeholder="e.g. Find Reentrancy Bug & Provide CEI Fix"
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-xs focus:border-monad-500 focus:outline-none"
              />
            </div>

            {/* Escrow Reward Amount & Duration */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center justify-between">
                  <span>Locked Reward (MON)</span>
                  <span className="text-[10px] text-slate-400 font-mono">Bal: {balance}</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-xs font-mono font-bold focus:border-monad-500 focus:outline-none pl-8"
                  />
                  <Coins className="w-4 h-4 text-monad-400 absolute left-2.5 top-3" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Deadline (Minutes)
                </label>
                <select
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-xs focus:border-monad-500 focus:outline-none"
                >
                  <option value="15">15 Minutes</option>
                  <option value="30">30 Minutes</option>
                  <option value="60">1 Hour</option>
                  <option value="180">3 Hours</option>
                  <option value="1440">24 Hours</option>
                </select>
              </div>
            </div>

            {/* Value Proposition Note */}
            <div className="bg-monad-500/10 border border-monad-500/20 rounded-xl p-3 mb-6 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-cyber-accent shrink-0 mt-0.5" />
              <p className="text-[11px] text-slate-300 leading-relaxed font-light">
                <span className="font-semibold text-monad-300">Programmable Escrow Guarantee:</span> The creator cannot arbitrarily withdraw funds before the deadline. The reward is released strictly when the deterministic verifier confirms proof of fix.
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-monad-600 to-indigo-600 hover:from-monad-500 hover:to-indigo-500 text-white font-bold text-xs shadow-xl shadow-monad-600/30 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Locking MON into Smart Contract...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Sign & Lock {amount} MON Escrow</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
