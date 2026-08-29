import React from 'react';
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Lock,
  Bot,
  CheckCircle2,
  ExternalLink,
  Flame,
  Clock,
  Coins,
  Cpu,
  Trophy,
  Play,
  Sparkles,
  Terminal,
  Layers,
  Code2,
  Check,
  X,
  ChevronRight,
} from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export default function LandingPageView({ onLaunchApp, onOpenBounty, onOpenLockEscrow }) {
  const { account, balance, connectWallet, formatAddress } = useWallet();

  const liveBounties = [
    {
      id: '042',
      category: 'SECURITY',
      title: 'Find the Reentrancy Bug',
      difficulty: 'Hard',
      reward: '$25.00',
      rewardMon: '0.05 MON',
      timeLeft: '01:42',
      participants: '12',
      badgeColor: 'bg-rose-50 text-rose-700 border-rose-200',
      desc: 'Identify and exploit external low-level call before state update in Vault.sol.',
    },
    {
      id: '041',
      category: 'SOLIDITY',
      title: 'Fix Access Control Modifier',
      difficulty: 'Medium',
      reward: '$15.00',
      rewardMon: '0.03 MON',
      timeLeft: '08:21',
      participants: '7',
      badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
      desc: 'Locate unprotected administrative state setter and attach role enforcement.',
    },
    {
      id: '040',
      category: 'AI SECURITY',
      title: 'Break the Agent Evaluator',
      difficulty: 'Expert',
      reward: '$100.00',
      rewardMon: '0.20 MON',
      timeLeft: '23:04',
      participants: '3',
      badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
      desc: 'Formulate an adversarial test vector against an on-chain evaluator prompt.',
    },
  ];

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] text-slate-900 font-sans select-none overflow-x-hidden">
      
      {/* 1. TOP NOTICE / MARQUEE TICKER IN YELLOW */}
      <div className="bg-amber-300 text-slate-950 border-b border-amber-400/80 py-2 px-4 text-xs font-semibold tracking-wide marquee-container">
        <div className="marquee-content flex items-center gap-8 font-mono">
          <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 fill-current" /> Live on Monad Testnet</span>
          <span>•</span>
          <span>Don't Pay For Promises. Pay For Proof.</span>
          <span>•</span>
          <span>Programmable Bounty Escrow</span>
          <span>•</span>
          <span>&lt; 400ms Monad Parallel EVM Settlement</span>
          <span>•</span>
          <span>Automated AST Verifier Engine</span>
          <span>•</span>
          <span>AI Agent Bounty Hunters</span>
          <span>•</span>
          <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 fill-current" /> Live on Monad Testnet</span>
          <span>•</span>
          <span>Don't Pay For Promises. Pay For Proof.</span>
          <span>•</span>
          <span>Programmable Bounty Escrow</span>
          <span>•</span>
          <span>&lt; 400ms Monad Parallel EVM Settlement</span>
        </div>
      </div>

      {/* 2. MAIN NAVBAR */}
      <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-6 sm:px-10 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={onLaunchApp}>
            <div className="w-9 h-9 rounded-xl bg-[#2811F4] flex items-center justify-center shadow-xs">
              <div className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[10px] border-b-amber-300" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight text-slate-950">
                Proof<span className="text-[#2811F4]">Pay</span>
              </span>
              <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-amber-100 text-amber-900 border border-amber-300/80">
                Monad Testnet
              </span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-slate-600">
            <a href="#how-it-works" className="hover:text-[#2811F4] transition-colors">How It Works</a>
            <a href="#bounties" className="hover:text-[#2811F4] transition-colors">Live Bounties</a>
            <a href="#architecture" className="hover:text-[#2811F4] transition-colors">Architecture</a>
            <a href="#comparison" className="hover:text-[#2811F4] transition-colors">Why Monad</a>
            <a
              href="https://testnet.monadexplorer.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 hover:text-[#2811F4] transition-colors text-slate-500"
            >
              <span>Explorer</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </nav>

          {/* Right Action CTAs */}
          <div className="flex items-center gap-3">
            {account ? (
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-mono font-medium text-slate-800">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                <span>{formatAddress(account)}</span>
              </div>
            ) : (
              <button
                onClick={connectWallet}
                className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 transition-all shadow-2xs"
              >
                <Zap className="w-3.5 h-3.5 text-[#2811F4]" />
                <span>Connect Wallet</span>
              </button>
            )}

            <button
              onClick={onLaunchApp}
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-[#2811F4] hover:bg-[#1f0cd4] text-white text-xs font-bold shadow-sm transition-all hover:scale-105 active:scale-95"
            >
              <span>Launch App</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* 3. HERO SECTION (Clean, Balanced & High-Impact) */}
      <section className="relative pt-16 pb-20 px-6 sm:px-10 overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-blue-100/50 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center">
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold mb-6 shadow-2xs">
            <Zap className="w-3.5 h-3.5 text-amber-600 fill-current" />
            <span>Built on Monad Parallel EVM • Sub-Second Finality</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-tight leading-[1.12] mb-6">
            Don't pay for promises.<br />
            <span className="relative inline-block mt-1">
              <span className="relative z-10 text-[#2811F4]">Pay for proof.</span>
              <span className="absolute bottom-1 left-0 right-0 h-3 bg-amber-200/90 -z-0 rounded-sm -rotate-1"></span>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-600 font-normal max-w-2xl mx-auto leading-relaxed mb-9">
            Lock rewards safely on-chain. Developers and AI agents complete technical tasks. Payment releases automatically when the code passes deterministic verification.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 mb-16">
            <button
              onClick={onLaunchApp}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2811F4] hover:bg-[#1f0cd4] text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-all hover:scale-105 active:scale-95"
            >
              <span>Enter Battle Station</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenLockEscrow}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-900 font-bold text-xs sm:text-sm shadow-2xs transition-all hover:scale-105 active:scale-95"
            >
              <Lock className="w-4 h-4 text-slate-700" />
              <span>Lock a Bounty</span>
            </button>

            <a
              href="#bounties"
              className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs sm:text-sm transition-all"
            >
              Explore Bounties
            </a>
          </div>

          {/* 4 FEATURE PILLARS IN PROPORTIONAL BALANCED CARDS */}
          <div id="how-it-works" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left mb-14">
            {/* Pillar 1: Escrow */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs card-hover flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 mb-3.5">
                  <Lock className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-bold uppercase font-mono tracking-wider text-slate-400">01 ESCROW</div>
                <h3 className="text-base font-bold text-slate-900 mt-1 mb-1.5">
                  Lock Reward
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-normal">
                  Funds deposited into <code className="bg-slate-50 px-1 py-0.5 rounded border border-slate-200 text-[11px] font-mono">ProofPayEscrow.sol</code> on Monad.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-mono font-semibold text-slate-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>100% Programmable</span>
              </div>
            </div>

            {/* Pillar 2: AI Security Copilot */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs card-hover flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#2811F4] mb-3.5">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-bold uppercase font-mono tracking-wider text-slate-400">02 AI COPILOT</div>
                <h3 className="text-base font-bold text-slate-900 mt-1 mb-1.5">
                  Analyze & Solve
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-normal">
                  Automated security scanner identifies SWC vulnerabilities and assists patches.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-mono font-semibold text-[#2811F4] flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AST Analysis</span>
              </div>
            </div>

            {/* Pillar 3: Deterministic Verifier */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs card-hover flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-3.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-bold uppercase font-mono tracking-wider text-slate-400">03 VERIFIER</div>
                <h3 className="text-base font-bold text-slate-900 mt-1 mb-1.5">
                  Objective Proof
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-normal">
                  Submissions pass deterministic test suites with zero subjective manual disputes.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-mono font-semibold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Zero Trust Needed</span>
              </div>
            </div>

            {/* Pillar 4: Instant Settlement */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs card-hover flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-700 mb-3.5">
                  <Zap className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-bold uppercase font-mono tracking-wider text-slate-400">04 MONAD</div>
                <h3 className="text-base font-bold text-slate-900 mt-1 mb-1.5">
                  &lt; 400ms Payout
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-normal">
                  Smart contract releases reward immediately and logs solver reputation.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-mono font-semibold text-purple-700 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5" />
                <span>Parallel EVM Speed</span>
              </div>
            </div>
          </div>

          {/* INTERACTIVE VERIFICATION PIPELINE SHOWCASE */}
          <div id="architecture" className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm text-left card-hover">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Left Code Mockup */}
              <div className="lg:col-span-6 bg-slate-900 text-slate-100 rounded-2xl p-5 font-mono text-xs shadow-inner">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-[11px] text-slate-400 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                    <span className="text-slate-300 font-semibold ml-1">Vault.sol (Reentrancy Challenge)</span>
                  </div>
                  <span className="text-amber-300 font-bold">#042</span>
                </div>
                <pre className="leading-relaxed text-[11px] text-blue-200 overflow-x-auto">
{`function withdraw(uint amount) external {
  require(balances[msg.sender] >= amount);
  // VULNERABLE: External call before state update
  (bool success, ) = msg.sender.call{value: amount}("");
  require(success);
  balances[msg.sender] -= amount;
}`}
                </pre>
              </div>

              {/* Right Verification Engine Flow */}
              <div className="lg:col-span-6 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono font-semibold text-slate-500">
                  <span className="uppercase">DETERMINISTIC VERIFICATION FLOW</span>
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    ACTIVE
                  </span>
                </div>

                <div className="space-y-2 font-mono text-xs">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="font-semibold text-slate-800">1. Escrow Locked on Monad</span>
                    <span className="font-bold text-[#2811F4]">$25.00 (0.05 MON)</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-purple-50/70 border border-purple-200">
                    <span className="font-semibold text-purple-900">2. AI Security Scanner</span>
                    <span className="font-bold text-purple-700">SWC-107 Identified</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50/70 border border-emerald-200">
                    <span className="font-semibold text-emerald-900">3. Deterministic AST Tests</span>
                    <span className="font-bold text-emerald-700">PASS (100%)</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 text-white shadow-xs">
                    <span className="font-semibold text-amber-300">4. Automatic Monad Payout</span>
                    <span className="font-bold text-white">&lt; 400ms Finality</span>
                  </div>
                </div>

                <button
                  onClick={onLaunchApp}
                  className="w-full mt-2 py-3 rounded-xl bg-[#2811F4] hover:bg-[#1f0cd4] text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <span>Test in Live Battle Station</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PROTOCOL STATS BAR */}
      <section className="py-10 px-6 sm:px-10 bg-white border-y border-slate-200/80">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 text-center font-mono">
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">$12,480</div>
            <div className="text-xs text-slate-500 font-sans font-medium mt-1">Total Escrow Value</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#2811F4]">428</div>
            <div className="text-xs text-slate-500 font-sans font-medium mt-1">Verified Solves</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-600">&lt; 400ms</div>
            <div className="text-xs text-slate-500 font-sans font-medium mt-1">Settlement Finality</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600">96.4%</div>
            <div className="text-xs text-slate-500 font-sans font-medium mt-1">Success Rate</div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED BOUNTIES GRID */}
      <section id="bounties" className="py-16 px-6 sm:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-rose-600 uppercase font-mono mb-1">
                <Flame className="w-4 h-4 fill-current" />
                <span>Live Challenges</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                Featured Live Bounties
              </h2>
            </div>

            <button
              onClick={onLaunchApp}
              className="flex items-center gap-1 text-xs font-bold text-[#2811F4] hover:underline self-start sm:self-auto font-mono"
            >
              <span>View All Challenges in Arena</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {liveBounties.map((b) => (
              <div
                key={b.id}
                className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs card-hover flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full border ${b.badgeColor}`}>
                      {b.category}
                    </span>
                    <span className="text-xs font-mono font-semibold text-slate-400">
                      #{b.id}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-[#2811F4] transition-colors leading-tight mb-2">
                    {b.title}
                  </h3>

                  <p className="text-xs text-slate-500 font-normal leading-relaxed mb-4">
                    {b.desc}
                  </p>

                  <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500 mb-5">
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">{b.difficulty}</span>
                    <span>•</span>
                    <span className="flex items-center gap-0.5"><Clock className="w-3 h-3" /> {b.timeLeft} left</span>
                    <span>•</span>
                    <span>{b.participants} solvers</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-center justify-between mb-3 text-xs">
                    <div>
                      <div className="text-[10px] font-mono uppercase font-semibold text-slate-400">Reward</div>
                      <div className="text-xl font-extrabold font-mono text-slate-900">{b.reward} <span className="text-xs font-normal text-slate-500">({b.rewardMon})</span></div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-mono uppercase font-semibold text-slate-400">Verifier</div>
                      <div className="text-xs font-semibold text-slate-700">AST Engine</div>
                    </div>
                  </div>

                  <button
                    onClick={onLaunchApp}
                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-[#2811F4] text-white text-xs font-bold uppercase tracking-wider shadow-2xs transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>Enter Challenge</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. COMPARISON: WHY NOT UPI OR STRIPE */}
      <section id="comparison" className="py-16 px-6 sm:px-10 bg-white border-t border-slate-200/80">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono font-bold text-[#2811F4] uppercase tracking-wider">Payment Paradigm Shift</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mt-1">
              Why Not UPI or Stripe?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-normal mt-1.5">
              Traditional payment systems know how to move money. ProofPay knows when money should move.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Traditional Rails */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
              <div className="text-xs font-mono font-bold text-slate-400 uppercase mb-1">Traditional Rails</div>
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                UPI / Credit Cards / Escrow Agents
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Transfers funds blindly without verifying work correctness.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Cannot parse code, run unit tests, or evaluate AST patterns.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Requires trusting counter-parties or enduring chargeback disputes.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Cannot support autonomous machine-to-machine AI agent payments.</span>
                </li>
              </ul>
            </div>

            {/* ProofPay on Monad */}
            <div className="bg-blue-50/60 border-2 border-[#2811F4] rounded-2xl p-6 shadow-xs">
              <div className="text-xs font-mono font-bold text-[#2811F4] uppercase mb-1">ProofPay on Monad</div>
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                Programmable Proof Settlement
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-800">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 font-bold shrink-0 mt-0.5" />
                  <span><strong>Money + Logic + Proof:</strong> Payment only unlocks when tests pass.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 font-bold shrink-0 mt-0.5" />
                  <span><strong>Deterministic Verification:</strong> Objective code tests eliminate all human arguments.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 font-bold shrink-0 mt-0.5" />
                  <span><strong>Sub-Second Monad Parallel EVM:</strong> Micro-bounties settled in &lt; 400ms.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 font-bold shrink-0 mt-0.5" />
                  <span><strong>Permanent On-Chain Reputation:</strong> Verifiable solver passports on Monad.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CTA BANNER */}
      <section className="py-16 px-6 sm:px-10 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto text-center bg-[#2811F4] text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-amber-300 text-xs font-mono font-semibold uppercase mb-4 border border-white/20">
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>Join the Monad Developer Economy</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            Ready to pay for proof, not promises?
          </h2>
          <p className="text-xs sm:text-sm text-white/80 max-w-lg mx-auto mb-8 font-normal leading-relaxed">
            Create a bounty escrow, solve challenges in the Battle Station, or let AI agents compete autonomously.
          </p>

          <button
            onClick={onLaunchApp}
            className="px-8 py-3.5 rounded-xl bg-amber-300 hover:bg-amber-200 text-slate-950 font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg transition-all hover:scale-105 active:scale-95"
          >
            Launch ProofPay App →
          </button>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="border-t border-slate-200/80 bg-white py-8 px-6 sm:px-10 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-900">ProofPay</span>
            <span>• Built for Monad Hackathon 2026</span>
          </div>

          <div className="font-mono text-[11px]">
            Contract: <span className="text-[#2811F4] font-semibold">0x5FbDB...80aa3</span> (Monad Testnet 10143)
          </div>

          <div className="flex items-center gap-4 font-medium">
            <a href="https://testnet.monadexplorer.com" target="_blank" rel="noreferrer" className="hover:text-slate-900 transition-colors">
              Explorer
            </a>
            <a href="https://discord.gg/monad" target="_blank" rel="noreferrer" className="hover:text-slate-900 transition-colors">
              Discord
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-slate-900 transition-colors">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
