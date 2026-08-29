import React, { useState } from 'react';
import {
  ArrowLeft,
  Shield,
  Clock,
  Coins,
  Bot,
  Play,
  FileCode,
  Sparkles,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Send,
  Loader2,
  HelpCircle,
  Wand2,
} from 'lucide-react';
import VerificationModal from './VerificationModal';

export default function BattleStationView({ onBack, onGoToReputation }) {
  const [activeSubTab, setActiveSubTab] = useState('solve'); // 'solve' | 'ai'
  const [isAiScanning, setIsAiScanning] = useState(false);
  const [aiScanDone, setAiScanDone] = useState(false);
  const [aiAnalysisSteps, setAiAnalysisSteps] = useState([
    { name: 'Scanning functions...', done: false },
    { name: 'Checking external calls...', done: false },
    { name: 'Checking state changes...', done: false },
  ]);

  const [vulnerabilityType, setVulnerabilityType] = useState('Reentrancy');
  const [explanation, setExplanation] = useState('');
  const [patchCode, setPatchCode] = useState('');
  const [isVerifyingModalOpen, setIsVerifyingModalOpen] = useState(false);

  const vaultCode = `01  contract Vault {
02
03    mapping(address => uint) public balances;
04
05    function deposit() external payable {
06       balances[msg.sender] += msg.value;
07    }
08
09    function withdraw() external {
10       uint amount = balances[msg.sender];
11
12       require(amount > 0);
13
14       (bool success,) =
15          msg.sender.call{value: amount}("");
16
17       require(success);
18
19       balances[msg.sender] = 0;
20    }
21 }`;

  const handleRunAiAnalysis = (type = 'ANALYZE CONTRACT') => {
    setIsAiScanning(true);
    setAiScanDone(false);
    setAiAnalysisSteps([
      { name: 'Scanning functions...', done: false },
      { name: 'Checking external calls...', done: false },
      { name: 'Checking state changes...', done: false },
    ]);

    setTimeout(() => {
      setAiAnalysisSteps((s) => [{ ...s[0], done: true }, s[1], s[2]]);
    }, 400);

    setTimeout(() => {
      setAiAnalysisSteps((s) => [{ ...s[0], done: true }, { ...s[1], done: true }, s[2]]);
    }, 800);

    setTimeout(() => {
      setAiAnalysisSteps([
        { name: 'Scanning functions...', done: true },
        { name: 'Checking external calls...', done: true },
        { name: 'Checking state changes...', done: true },
      ]);
      setIsAiScanning(false);
      setAiScanDone(true);
    }, 1200);
  };

  const handleAutoFill = () => {
    setVulnerabilityType('Reentrancy');
    setExplanation('The withdraw() function performs an external low-level call msg.sender.call{value: amount}("") on line 15 before zeroing out the user balance on line 19. An attacker can repeatedly reenter withdraw() in their fallback receive() handler to drain the vault.');
    setPatchCode(`contract Vault {
  mapping(address => uint) public balances;

  function deposit() external payable {
    balances[msg.sender] += msg.value;
  }

  // PATCHED: Checks-Effects-Interactions (CEI) applied
  function withdraw() external {
    uint amount = balances[msg.sender];
    require(amount > 0);

    // Update state BEFORE external call
    balances[msg.sender] = 0;

    (bool success,) = msg.sender.call{value: amount}("");
    require(success);
  }
}`);
  };

  return (
    <div className="p-6 lg:p-7 select-none">
      {/* Top Navigation & Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-800 hover:bg-slate-50 transition-all shadow-2xs hover:border-[#2811F4]"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#2811F4]" />
            <span>Back to Arena</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-black text-[#2811F4] bg-blue-50 px-2.5 py-1 rounded-xl border border-blue-200">
              BOUNTY #042
            </span>
            <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-xl border border-rose-200 font-mono">
              SECURITY CHALLENGE
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-auto font-mono">
          <div className="bg-white border border-slate-200 rounded-2xl px-4 py-1.5 shadow-xs text-right">
            <span className="text-[10px] text-slate-400 font-bold uppercase">REWARD</span>
            <div className="text-sm font-black text-slate-900">$25 (0.05 MON)</div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl px-4 py-1.5 shadow-xs text-right">
            <span className="text-[10px] text-slate-400 font-bold uppercase">REMAINING</span>
            <div className="text-sm font-black text-rose-600">01:42</div>
          </div>
        </div>
      </div>

      {/* Main 2-Column Game Arena Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT — Code Panel (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm">
            {/* Header */}
            <div className="bg-slate-50 border-b border-slate-200 px-5 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileCode className="w-4 h-4 text-[#2811F4]" />
                <span className="text-xs font-mono text-slate-900 font-bold">
                  TARGET CONTRACT: Vault.sol
                </span>
              </div>

              <span className="text-[10px] font-mono font-bold bg-slate-200/70 text-slate-700 px-2 py-0.5 rounded">
                Solidity 0.8.20
              </span>
            </div>

            {/* Code Body */}
            <div className="p-5 bg-slate-900 text-slate-100 font-mono text-xs leading-relaxed overflow-x-auto rounded-b-2xl m-3.5">
              <pre>
                <code>{vaultCode}</code>
              </pre>
            </div>

            {/* Action Buttons Underneath */}
            <div className="px-5 pb-5 flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => handleRunAiAnalysis('RUN TESTS')}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold font-mono transition-all"
              >
                RUN TESTS
              </button>
              <button
                onClick={() => handleRunAiAnalysis('ASK AI')}
                className="px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#2811F4] border border-blue-200 text-xs font-bold font-mono transition-all flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>ASK AI</span>
              </button>
              <button
                onClick={handleAutoFill}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-[#2811F4] text-white text-xs font-bold font-mono transition-all ml-auto flex items-center gap-1.5"
              >
                <Wand2 className="w-3.5 h-3.5 text-[#D6F62B]" />
                <span>AUTO-FILL SOLUTION</span>
              </button>
            </div>
          </div>

          {/* Submission Panel (Point 8) */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black text-slate-900 uppercase font-mono tracking-wider flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-[#2811F4]" />
                SUBMIT SOLUTION
              </h3>
            </div>

            {/* Vulnerability Dropdown */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Vulnerability
              </label>
              <select
                value={vulnerabilityType}
                onChange={(e) => setVulnerabilityType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-bold focus:border-[#2811F4] focus:outline-none"
              >
                <option value="Reentrancy">Reentrancy (SWC-107) ▼</option>
                <option value="Access Control">Missing Access Control</option>
                <option value="Oracle Manipulation">Spot AMM Oracle Manipulation</option>
                <option value="Integer Overflow">Arithmetic Overflow</option>
              </select>
            </div>

            {/* Explanation Input */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Explanation
              </label>
              <textarea
                rows={3}
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                placeholder="Describe the vulnerability and attack vector..."
                className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-medium focus:border-[#2811F4] focus:outline-none resize-none leading-relaxed"
              />
            </div>

            {/* Patch Input */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1 flex items-center justify-between">
                <span>Patch (Optional remediation code)</span>
                <span className="text-[10px] font-mono text-slate-400">Checks-Effects-Interactions</span>
              </label>
              <textarea
                rows={5}
                value={patchCode}
                onChange={(e) => setPatchCode(e.target.value)}
                placeholder="// Paste corrected Solidity code here..."
                className="w-full p-3.5 rounded-2xl bg-slate-900 text-blue-200 text-xs font-mono focus:border-[#2811F4] focus:outline-none resize-none leading-relaxed"
              />
            </div>

            {/* Submit Button & Small Note */}
            <div>
              <button
                onClick={() => setIsVerifyingModalOpen(true)}
                className="w-full py-3.5 rounded-2xl bg-[#2811F4] hover:bg-[#1f0cd4] text-white text-xs font-black uppercase tracking-wider shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
              >
                <span>SUBMIT FOR VERIFICATION →</span>
              </button>
              <p className="text-[11px] text-slate-400 font-medium text-center mt-2">
                Your submission will be tested before the bounty can be released.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT — AI Security Copilot (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#2811F4]">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900">
                    AI SECURITY COPILOT
                  </h4>
                  <div className="text-[10px] font-mono font-bold text-emerald-600 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <span>ONLINE</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Conversation Flow */}
            <div className="space-y-3 font-sans text-xs">
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                <div className="text-[10px] font-bold text-slate-400 uppercase font-mono mb-0.5">You:</div>
                <div className="font-semibold text-slate-800">Analyze this contract.</div>
              </div>

              {isAiScanning && (
                <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-200 space-y-2">
                  <div className="text-[10px] font-bold text-[#2811F4] font-mono uppercase flex items-center gap-1.5">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>ANALYZING...</span>
                  </div>

                  <div className="space-y-1.5 text-[11px] font-mono text-slate-600">
                    {aiAnalysisSteps.map((step, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <span>{step.name}</span>
                        {step.done ? <span className="text-emerald-600 font-bold">✓</span> : <span className="text-slate-400">●</span>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {aiScanDone && !isAiScanning && (
                <div className="bg-rose-50 p-4 rounded-2xl border border-rose-200 space-y-2.5 animate-fadeIn">
                  <div className="text-[10px] font-bold text-rose-600 font-mono uppercase">AI:</div>
                  <p className="font-bold text-slate-900 leading-snug">
                    I've detected a potential reentrancy vulnerability inside <code className="bg-rose-100 px-1 py-0.5 rounded text-rose-800 font-mono">withdraw()</code>.
                  </p>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div className="bg-white rounded-xl p-2.5 border border-rose-200">
                      <div className="text-[9px] font-mono font-bold text-slate-400 uppercase">Confidence</div>
                      <div className="text-sm font-black text-emerald-600 font-mono">96.4%</div>
                    </div>
                    <div className="bg-white rounded-xl p-2.5 border border-rose-200">
                      <div className="text-[9px] font-mono font-bold text-slate-400 uppercase">Risk</div>
                      <div className="text-sm font-black text-rose-600 font-mono">CRITICAL</div>
                    </div>
                  </div>

                  <div className="text-[11px] font-bold text-rose-700 pt-1">
                    REENTRANCY DETECTED
                  </div>
                </div>
              )}
            </div>

            {/* AI Action Buttons */}
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => handleRunAiAnalysis('ANALYZE CONTRACT')}
                className="py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-900 text-[11px] font-bold font-mono border border-slate-200 transition-all text-center"
              >
                ANALYZE CONTRACT
              </button>

              <button
                onClick={() => handleRunAiAnalysis('GENERATE EXPLOIT')}
                className="py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-900 text-[11px] font-bold font-mono border border-slate-200 transition-all text-center"
              >
                GENERATE EXPLOIT
              </button>

              <button
                onClick={() => handleRunAiAnalysis('EXPLAIN VULNERABILITY')}
                className="py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-900 text-[11px] font-bold font-mono border border-slate-200 transition-all text-center"
              >
                EXPLAIN VULNERABILITY
              </button>

              <button
                onClick={handleAutoFill}
                className="py-2.5 px-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#2811F4] text-[11px] font-bold font-mono border border-blue-200 transition-all text-center"
              >
                GENERATE PATCH
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Verification & Payout Modal (Points 9 & 10) */}
      <VerificationModal
        isOpen={isVerifyingModalOpen}
        onClose={() => setIsVerifyingModalOpen(false)}
        onGoToReputation={onGoToReputation}
        bountyAmount="$25"
      />
    </div>
  );
}
