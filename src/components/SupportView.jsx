import React, { useState } from 'react';
import { Search, HelpCircle, ArrowRight, MessageSquare, ExternalLink } from 'lucide-react';

export default function SupportView() {
  const [query, setQuery] = useState('');

  const faqs = [
    { q: 'How does escrow work?', a: 'Funds are locked directly into the ProofPayEscrow smart contract on Monad Testnet and can only be released upon valid deterministic proof or refunded if expired.' },
    { q: 'How are solutions verified?', a: 'Submissions are verified by an objective deterministic test engine that runs AST syntax analysis, exploit simulations, and regex pattern validations.' },
    { q: 'How do I create a bounty?', a: 'Head over to "Lock Escrow", enter the challenge specification, set your MON/USDC prize, and sign the transaction to fund the escrow.' },
    { q: 'How do payouts work?', a: 'Once the verifier confirms a passing score, the contract immediately transfers the locked funds directly to the solver address in < 400ms.' },
    { q: 'What happens if a bounty expires?', a: 'If the deadline passes without a verified solution, the original creator can invoke refundBounty() to reclaim 100% of their locked funds.' },
    { q: 'How does reputation work?', a: 'Every verified task updates your on-chain solver profile, logging your solved count, total earnings, and verification score directly on Monad.' },
    { q: 'How does ProofPay use Monad?', a: 'ProofPay utilizes Monad parallel execution and sub-second block times to make micro-bounties and automated machine-to-machine settlements frictionless.' },
  ];

  const filteredFaqs = faqs.filter(f => !query || f.q.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="p-6 lg:p-7 select-none max-w-4xl mx-auto page-fade-in">
      {/* Search Input (Starts directly without duplicate heading) */}
      <div className="relative mb-6">
        <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search help articles..."
          className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-[#2811F4] shadow-xs transition-all"
        />
      </div>

      {/* FAQ Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-8">
        {filteredFaqs.map((faq, idx) => (
          <div
            key={idx}
            className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs card-hover transition-all cursor-pointer group"
          >
            <div className="flex items-start gap-2.5">
              <HelpCircle className="w-4 h-4 text-[#2811F4] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-black text-slate-900 group-hover:text-[#2811F4] transition-colors mb-1.5">
                  {faq.q}
                </h4>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Contact Support Footer */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm card-hover flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-black text-slate-900">Still have questions?</h4>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Connect with our engineering team on Monad Discord or Telegram.
          </p>
        </div>

        <a
          href="https://discord.gg/monad"
          target="_blank"
          rel="noreferrer"
          className="px-6 py-3 rounded-2xl bg-[#2811F4] hover:bg-[#1f0cd4] text-white text-xs font-black uppercase tracking-wider shadow-md shadow-blue-500/25 flex items-center gap-1.5 transition-all self-stretch sm:self-auto text-center justify-center hover:scale-105"
        >
          <span>CONTACT SUPPORT →</span>
        </a>
      </div>
    </div>
  );
}
