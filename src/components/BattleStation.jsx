import React, { useState, useEffect } from 'react';
import { useWallet } from '../context/WalletContext';
import AICopilotPanel from './AICopilotPanel';
import VerificationTerminal from './VerificationTerminal';
import {
  Code,
  ShieldAlert,
  Coins,
  Clock,
  ArrowLeft,
  Sparkles,
  Zap,
  Play,
  FileCode,
  CheckCircle2,
  HelpCircle,
  Cpu,
  Layers,
  Wand2
} from 'lucide-react';

export default function BattleStation({ bounty, onBack, onBountySolved, onGoToReputation }) {
  const { account, recordTx } = useWallet();

  const [challengeData, setChallengeData] = useState(null);
  const [activeTab, setActiveTab] = useState('solve'); // 'solve' | 'ai'
  const [vulnerabilityType, setVulnerabilityType] = useState('Reentrancy');
  const [explanation, setExplanation] = useState('');
  const [patchedCode, setPatchedCode] = useState('');
  const [showHints, setShowHints] = useState(false);

  // Verification state
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifyResult, setVerifyResult] = useState(null);

  useEffect(() => {
    fetch(`/api/challenges/${bounty.challengeId}`)
      .then((res) => res.json())
      .then((data) => {
        setChallengeData(data);
        setPatchedCode(data.contractCode || '');
        setVulnerabilityType(data.vulnerabilityType || 'Reentrancy');
      })
      .catch((e) => console.error(e));
  }, [bounty.challengeId]);

  const handleAutoFillSolution = () => {
    if (bounty.challengeId === 'sol-reentrancy-01') {
      setVulnerabilityType('Reentrancy (SWC-107)');
      setExplanation('The withdraw function sends external ether call before decrementing user balance. Attacker contract can reenter withdraw in fallback. Fix: Applied Checks-Effects-Interactions (CEI) to update balances mapping before external msg.sender.call.');
      setPatchedCode(`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract MonadVault {
    mapping(address => uint256) public balances;
    uint256 public totalVaultBalance;

    event Deposit(address indexed user, uint256 amount);
    event Withdraw(address indexed user, uint256 amount);

    function deposit() external payable {
        require(msg.value > 0, "Zero deposit");
        balances[msg.sender] += msg.value;
        totalVaultBalance += msg.value;
        emit Deposit(msg.sender, msg.value);
    }

    // PATCHED FUNCTION: Checks-Effects-Interactions (CEI) applied
    function withdraw(uint256 amount) external {
        // 1. CHECKS
        require(balances[msg.sender] >= amount, "Insufficient balance");

        // 2. EFFECTS (State updated before external call)
        balances[msg.sender] -= amount;
        totalVaultBalance -= amount;

        // 3. INTERACTIONS
        (bool success, ) = msg.sender.call{value: amount}("");
        require(success, "Transfer failed");

        emit Withdraw(msg.sender, amount);
    }

    function getVaultBalance() external view returns (uint256) {
        return address(this).balance;
    }
}`);
    } else if (bounty.challengeId === 'sol-access-03') {
      setVulnerabilityType('Missing Access Control Modifier');
      setExplanation('updateFeeRecipient function lacked the onlyOwner modifier, permitting unauthorized takeover.');
      setPatchedCode(`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract MonadBridgeGateway {
    address public owner;
    address public feeRecipient;
    uint256 public accumulatedFees;

    event FeeRecipientUpdated(address indexed newRecipient);

    modifier onlyOwner() {
        require(msg.sender == owner, "Unauthorized");
        _;
    }

    constructor(address _feeRecipient) {
        owner = msg.sender;
        feeRecipient = _feeRecipient;
    }

    // PATCHED FUNCTION: Added onlyOwner modifier
    function updateFeeRecipient(address _newRecipient) external onlyOwner {
        require(_newRecipient != address(0), "Invalid address");
        feeRecipient = _newRecipient;
        emit FeeRecipientUpdated(_newRecipient);
    }

    function withdrawFees() external {
        require(msg.sender == feeRecipient, "Only recipient");
        uint256 amount = accumulatedFees;
        accumulatedFees = 0;
        payable(feeRecipient).transfer(amount);
    }
}`);
    } else {
      setVulnerabilityType('Price Oracle Manipulation');
      setExplanation('Used TWAP and Pyth / Chainlink data feed instead of spot reserves.');
    }
  };

  const handleVerifySubmission = async () => {
    setIsVerifying(true);
    setVerifyResult(null);

    try {
      const solverAddr = account || '0x70997970C51812dc3A010C7d01b50e0d17dc79C8';
      const res = await fetch('/api/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bountyId: bounty.id,
          challengeId: bounty.challengeId,
          solverAddress: solverAddr,
          vulnerabilityType,
          explanation,
          patchedCode,
        }),
      });

      const result = await res.json();
      setVerifyResult(result);

      if (result.success) {
        recordTx({
          id: `tx-claim-${Date.now()}`,
          type: 'Bounty Verified & Settled',
          bountyId: bounty.id,
          amount: `${bounty.amount} MON`,
          hash: result.proofHash,
          status: 'Confirmed (Monad)',
          timestamp: Date.now(),
        });

        if (onBountySolved) {
          onBountySolved(bounty.id, solverAddr, result.proofHash);
        }
      }
    } catch (e) {
      console.error(e);
      setVerifyResult({
        success: false,
        error: 'Connection error during deterministic verification.',
      });
    } finally {
      setIsVerifying(false);
    }
  };

  if (!challengeData) {
    return (
      <div className="py-20 text-center">
        <Cpu className="w-8 h-8 text-[#2811F4] animate-spin mx-auto mb-2" />
        <p className="text-xs text-slate-500 font-mono">Loading Battle Station environment...</p>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-[#F8F9FD] p-6 lg:p-7 overflow-y-auto select-none min-w-0">
      {/* Top Header Bar */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-5 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2.5 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#2811F4] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                BATTLE #{String(bounty.id).padStart(3, '0')}
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                {challengeData.category}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 mt-1">
              {challengeData.title}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-auto">
          {/* Reward Badge */}
          <div className="bg-blue-50 border border-blue-200 rounded-2xl px-4 py-2 text-right">
            <div className="text-[10px] text-[#2811F4] font-mono font-bold uppercase">Escrow Locked</div>
            <div className="text-base font-black text-slate-900 font-mono flex items-center gap-1">
              <Coins className="w-4 h-4 text-[#2811F4]" />
              {bounty.amount} MON
            </div>
          </div>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Code & Challenge Spec (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Code Viewer Card */}
          <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm">
            <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileCode className="w-4 h-4 text-[#2811F4]" />
                <span className="text-xs font-mono text-slate-700 font-bold">
                  TargetVulnerableContract.sol
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowHints(!showHints)}
                  className="flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 transition-all"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>{showHints ? 'Hide Hints' : 'View Hints'}</span>
                </button>
              </div>
            </div>

            {/* Contract Code Display */}
            <div className="p-5 bg-slate-900 text-slate-100 overflow-x-auto max-h-[420px] font-mono text-xs leading-relaxed rounded-b-2xl m-3">
              <pre>
                <code>{challengeData.contractCode}</code>
              </pre>
            </div>
          </div>

          {/* Hints Drawer */}
          {showHints && challengeData.hints && (
            <div className="bg-amber-50/80 border border-amber-200 rounded-3xl p-5 animate-fadeIn">
              <div className="flex items-center gap-2 text-amber-800 text-xs font-black mb-2">
                <HelpCircle className="w-4 h-4" />
                Security Audit Hints:
              </div>
              <ul className="space-y-1.5 text-xs text-amber-900 list-disc list-inside">
                {challengeData.hints.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Mission Brief */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm">
            <h4 className="text-xs font-black text-slate-900 uppercase font-mono tracking-wider mb-2 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-[#2811F4]" />
              Mission Brief & Verification Criteria
            </h4>
            <p className="text-xs text-slate-600 whitespace-pre-line leading-relaxed font-normal">
              {challengeData.description}
            </p>
          </div>
        </div>

        {/* Right Column: AI Assistant & Solution Submitter (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Sub Navigation Tabs */}
          <div className="flex items-center gap-2 bg-slate-200/60 p-1 rounded-2xl">
            <button
              onClick={() => setActiveTab('solve')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all ${
                activeTab === 'solve' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-black'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              Solution Editor
            </button>
            <button
              onClick={() => setActiveTab('ai')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all ${
                activeTab === 'ai' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-black'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#2811F4]" />
              AI Copilot
            </button>
          </div>

          {activeTab === 'ai' ? (
            <div className="h-[520px]">
              <AICopilotPanel challenge={challengeData} currentCode={patchedCode} />
            </div>
          ) : (
            /* Solution & Patch Editor */
            <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black text-slate-900 uppercase font-mono flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#2811F4]" />
                  Vulnerability Patch Console
                </h4>

                <button
                  type="button"
                  onClick={handleAutoFillSolution}
                  className="flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-blue-50 text-[#2811F4] border border-blue-200 hover:bg-blue-100 transition-all"
                  title="Auto-fill solution for quick demo testing"
                >
                  <Wand2 className="w-3 h-3 text-[#2811F4]" />
                  Auto-Fill Demo Fix
                </button>
              </div>

              {/* Vulnerability Classification */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Vulnerability Classification
                </label>
                <input
                  type="text"
                  value={vulnerabilityType}
                  onChange={(e) => setVulnerabilityType(e.target.value)}
                  placeholder="e.g. Reentrancy / Checks-Effects-Interactions"
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:border-[#2811F4] focus:outline-none"
                />
              </div>

              {/* Exploit & Patch Explanation */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Exploit Analysis & Remediation Mechanism
                </label>
                <textarea
                  rows={3}
                  value={explanation}
                  onChange={(e) => setExplanation(e.target.value)}
                  placeholder="Explain why the contract was vulnerable and how your patch remediates it..."
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:border-[#2811F4] focus:outline-none resize-none"
                />
              </div>

              {/* Patched Solidity Code */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1 flex items-center justify-between">
                  <span>Remediated Solidity Code</span>
                  <span className="text-[10px] font-mono text-slate-400">Solidity 0.8.20</span>
                </label>
                <textarea
                  rows={7}
                  value={patchedCode}
                  onChange={(e) => setPatchedCode(e.target.value)}
                  placeholder="// Paste or edit corrected Solidity code here..."
                  className="w-full p-3.5 rounded-2xl bg-slate-900 text-blue-300 text-xs font-mono focus:border-[#2811F4] focus:outline-none resize-none leading-relaxed"
                />
              </div>

              {/* Submit & Settle Button */}
              <button
                onClick={handleVerifySubmission}
                disabled={isVerifying || !patchedCode}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#2811F4] to-[#4F46E5] hover:opacity-95 text-white font-extrabold text-xs shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
              >
                <Zap className="w-4 h-4 text-lime-300 animate-bounce" />
                <span>VERIFY PROOF & CLAIM {bounty.amount} MON</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Live Verification Modal */}
      {(isVerifying || verifyResult) && (
        <VerificationTerminal
          isVerifying={isVerifying}
          result={verifyResult}
          onClose={() => setVerifyResult(null)}
          onGoToReputation={onGoToReputation}
        />
      )}
    </div>
  );
}
