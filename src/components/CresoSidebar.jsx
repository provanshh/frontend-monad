import React from 'react';
import { LayoutDashboard, Compass, ArrowLeftRight, Bot, Award, Info, HelpCircle, Shield, Zap, Lock } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export default function CresoSidebar({ activeTab, setActiveTab, onOpenCreate }) {
  const { account, balance, isDemoMode, connectWallet } = useWallet();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'discover', label: 'Discover', icon: Compass },
    { id: 'escrow', label: 'Lock Escrow', icon: Lock, action: onOpenCreate },
    { id: 'agent', label: 'AI Agent Arena', icon: Bot },
    { id: 'reputation', label: 'Reputation', icon: Award },
  ];

  const bottomItems = [
    { id: 'about', label: 'About us', icon: Info },
    { id: 'support', label: 'Support', icon: HelpCircle },
  ];

  return (
    <aside className="w-[240px] lg:w-[260px] bg-[#2811F4] text-white flex flex-col justify-between pt-7 pb-6 pl-6 pr-0 shrink-0 select-none relative z-20">
      {/* Brand Header */}
      <div>
        <div
          onClick={() => setActiveTab('discover')}
          className="flex items-center gap-3 cursor-pointer mb-8 pr-6"
        >
          <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-md">
            <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[11px] border-b-[#2811F4]" />
          </div>
          <div>
            <span className="text-2xl font-black tracking-tight text-white flex items-center gap-1.5">
              creso
              <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-white/20 text-[#d6f62b] border border-white/20">
                Monad
              </span>
            </span>
          </div>
        </div>

        {/* Menu Section */}
        <div className="text-[11px] font-semibold text-white/60 uppercase tracking-wider mb-3 px-2">
          Menu
        </div>

        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.action) {
                    item.action();
                  } else {
                    setActiveTab(item.id);
                  }
                }}
                className={`w-full flex items-center gap-3.5 px-4 py-3 text-sm font-semibold transition-all text-left ${
                  isActive
                    ? 'curved-tab-active shadow-sm'
                    : 'text-white/80 hover:text-white hover:bg-white/10 rounded-l-2xl'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#0f1015]' : 'text-white'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Divider */}
        <div className="w-[80%] h-[1px] bg-white/15 my-6 ml-2" />

        {/* Secondary Links */}
        <nav className="space-y-1.5">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3.5 px-4 py-2.5 text-sm font-semibold transition-all text-left ${
                  isActive
                    ? 'curved-tab-active'
                    : 'text-white/80 hover:text-white hover:bg-white/10 rounded-l-2xl'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#0f1015]' : 'text-white'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Info */}
      <div className="pr-6 pt-4">
        {account ? (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/15 text-xs text-white mb-3">
            <div className="flex items-center justify-between text-[11px] text-white/70 mb-1">
              <span>Monad Testnet</span>
              <span className="w-2 h-2 rounded-full bg-[#d6f62b] animate-ping"></span>
            </div>
            <div className="font-mono font-bold text-white text-sm">{balance} MON</div>
          </div>
        ) : (
          <button
            onClick={connectWallet}
            className="w-full mb-3 py-2.5 px-3 rounded-xl bg-[#d6f62b] text-[#0f1015] font-black text-xs shadow-lg hover:bg-lime-300 transition-all flex items-center justify-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>Connect Wallet</span>
          </button>
        )}

        <p className="text-[11px] text-white/40 font-medium">
          © Copyright 2026 ProofPay, Inc.
        </p>
      </div>
    </aside>
  );
}
