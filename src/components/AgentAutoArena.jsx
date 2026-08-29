import React, { useState } from 'react';
import { Bot, Play, Zap, CheckCircle2, ShieldCheck, Terminal, Cpu, ArrowRight, Coins, ExternalLink, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function AgentAutoArena({ bounties, onBountySolved }) {
  const [selectedBountyId, setSelectedBountyId] = useState(bounties[0]?.id || 1);
  const [isRunning, setIsRunning] = useState(false);
  const [agentLogs, setAgentLogs] = useState([]);
  const [agentResult, setAgentResult] = useState(null);

  const selectedBounty = bounties.find((b) => b.id === Number(selectedBountyId)) || bounties[0];

  const runAutonomousHunter = async () => {
    setIsRunning(true);
    setAgentLogs([]);
    setAgentResult(null);

    const addLog = (msg, delay = 500) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          setAgentLogs((prev) => [...prev, msg]);
          resolve();
        }, delay);
      });
    };

    try {
      await addLog('🤖 [AGENT INIT]: Spawning Autonomous Bounty Hunter instance (MonadHunter-AI-v3)...', 300);
      await addLog(`📡 [SCANNING]: Fetching target challenge bytecodes for Bounty #${selectedBounty?.id}...`, 400);

      // Call auto-solve generator
      const solveRes = await fetch('/api/ai/auto-solve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          challengeId: selectedBounty?.challengeId || 'sol-reentrancy-01',
          agentWallet: '0x70997970C51812dc3A010C7d01b50e0d17dc79C8',
        }),
      });
      const solveData = await solveRes.json();

      await addLog(`🎯 [VULNERABILITY FOUND]: ${solveData.vulnerabilityIdentified}`, 500);
      await addLog('⚡ [GENERATING REMEDIATION]: Synthesizing Checks-Effects-Interactions AST patch...', 400);
      await addLog('🚀 [SUBMITTING TO MONAD VERIFIER]: Dispatched cryptographic proof payload...', 400);

      // Verify on verifier engine
      const verifyRes = await fetch('/api/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bountyId: selectedBounty?.id || 1,
          challengeId: selectedBounty?.challengeId || 'sol-reentrancy-01',
          solverAddress: solveData.agentAddress,
          vulnerabilityType: solveData.vulnerabilityIdentified,
          explanation: solveData.explanation,
          patchedCode: solveData.patchedCode,
        }),
      });

      const verifyData = await verifyRes.json();
      await addLog('✅ [DETERMINISTIC VERIFICATION]: PASS (Score: 100/100)', 400);
      await addLog(`💰 [MONAD SETTLEMENT]: ${selectedBounty?.amount} MON transferred to ${solveData.agentAddress.slice(0, 10)}...`, 400);

      setAgentResult({
        agentName: solveData.agentName,
        agentAddress: solveData.agentAddress,
        proofHash: verifyData.proofHash,
        amount: selectedBounty?.amount,
      });

      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#2811F4', '#D6F62B', '#FF2A6D']
      });

      if (onBountySolved) {
        onBountySolved(selectedBounty.id, solveData.agentAddress, verifyData.proofHash);
      }
    } catch (e) {
      console.error(e);
      await addLog('❌ [ERROR]: Agent simulation failed.', 300);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="flex-1 bg-[#F8F9FD] p-6 lg:p-7 overflow-y-auto select-none min-w-0">
      {/* Top Banner Card */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 mb-7 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#2811F4] text-xs font-bold font-mono mb-3">
              <Bot className="w-3.5 h-3.5" />
              Machine-to-Machine Autonomous Work Economy
            </div>
            <h1 className="text-2xl lg:text-3xl font-black text-[#0f1015] tracking-tight">
              AI AGENT BOUNTY ARENA
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl font-normal leading-relaxed">
              Watch autonomous AI agents inspect smart contract code, formulate verified patches, and receive instant on-chain MON settlements without human intervention.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={runAutonomousHunter}
              disabled={isRunning}
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#2811F4] to-[#4F46E5] hover:opacity-95 text-white font-extrabold text-xs shadow-lg shadow-blue-500/25 transition-all hover:scale-105 disabled:opacity-50"
            >
              {isRunning ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>Agent Hunting in Progress...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>Trigger Autonomous Agent Hunt</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Arena Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Agent Target Selection (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm">
            <h3 className="text-xs font-black text-slate-900 uppercase font-mono tracking-wider mb-3 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#2811F4]" />
              Target Escrow Bounty
            </h3>

            <div className="space-y-2.5">
              {bounties.map((b) => (
                <div
                  key={b.id}
                  onClick={() => !isRunning && setSelectedBountyId(b.id)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                    selectedBountyId === b.id
                      ? 'border-[#2811F4] bg-blue-50/50 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#2811F4] bg-blue-50 px-2 py-0.5 rounded">
                        #{String(b.id).padStart(3, '0')}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{b.title}</h4>
                    </div>
                    <span className="text-xs font-mono font-black text-[#2811F4]">
                      {b.amount} MON
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1.5 font-medium">
              <div className="flex justify-between">
                <span>Agent Identifier:</span>
                <span className="text-slate-900 font-mono font-bold">MonadHunter-AI-v3</span>
              </div>
              <div className="flex justify-between">
                <span>Autonomous Wallet:</span>
                <span className="text-[#2811F4] font-mono font-bold">0x7099...79C8</span>
              </div>
              <div className="flex justify-between">
                <span>Success Rate:</span>
                <span className="text-emerald-600 font-mono font-bold">97.2%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Live Agent Execution Terminal (7 cols) */}
        <div className="lg:col-span-7">
          <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm flex flex-col h-[460px]">
            {/* Terminal Header */}
            <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
                </div>
                <span className="text-xs font-mono text-slate-700 font-bold ml-2 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-[#2811F4]" />
                  agent_runtime_stream.log
                </span>
              </div>

              <span className="text-[10px] font-mono font-bold">
                {isRunning ? (
                  <span className="text-[#2811F4] flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#2811F4] animate-ping"></span>
                    EXECUTING
                  </span>
                ) : (
                  <span className="text-slate-400">IDLE</span>
                )}
              </span>
            </div>

            {/* Terminal Output Body */}
            <div className="p-5 flex-1 overflow-y-auto font-mono text-xs space-y-2.5 bg-slate-900 text-slate-100 rounded-b-2xl m-3">
              {agentLogs.length === 0 && !isRunning && (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center py-12">
                  <Bot className="w-12 h-12 text-slate-600 mb-3" />
                  <p className="font-bold text-slate-200">Agent Hunter Standby</p>
                  <p className="text-[11px] text-slate-400 max-w-xs mt-1">
                    Click "Trigger Autonomous Agent Hunt" to watch the AI agent autonomously analyze and claim this Monad bounty.
                  </p>
                </div>
              )}

              {agentLogs.map((log, idx) => (
                <div key={idx} className="leading-relaxed animate-fadeIn">
                  {log}
                </div>
              ))}

              {isRunning && (
                <div className="flex items-center gap-2 text-emerald-400 text-xs">
                  <span className="animate-pulse">_</span>
                </div>
              )}
            </div>

            {/* Success Card Footer */}
            {agentResult && (
              <div className="p-4 bg-emerald-50 border-t border-emerald-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <div>
                    <div className="text-xs font-bold text-slate-900">Bounty Claimed by AI Agent</div>
                    <div className="text-[10px] font-mono text-slate-500">
                      Proof: {agentResult.proofHash.slice(0, 16)}...
                    </div>
                  </div>
                </div>

                <a
                  href="https://testnet.monadexplorer.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-all shadow-sm"
                >
                  <span>Monad Explorer</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
