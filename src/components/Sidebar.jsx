import React, { useState } from 'react';
import {
  LayoutDashboard,
  Compass,
  Lock,
  Briefcase,
  Bot,
  Award,
  Info,
  HelpCircle,
  Zap,
  Home,
} from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export default function Sidebar({ activeTab, setActiveTab, onOpenCreate, onGoLanding }) {
  const { account, balance, connectWallet } = useWallet();
  const [isHovered, setIsHovered] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'discover', label: 'Discover', icon: Compass },
    { id: 'lock-escrow', label: 'Lock Escrow', icon: Lock },
    { id: 'my-work', label: 'My Work', icon: Briefcase },
    { id: 'ai-arena', label: 'AI Agent Arena', icon: Bot },
    { id: 'reputation', label: 'Reputation', icon: Award },
  ];

  const bottomItems = [
    { id: 'landing', label: 'Landing Page', icon: Home },
    { id: 'about', label: 'About', icon: Info },
    { id: 'support', label: 'Support', icon: HelpCircle },
  ];

  return (
    <aside
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`${
        isHovered ? 'w-[230px] pl-4 pr-0 shadow-2xl' : 'w-[68px] px-2.5'
      } bg-[#2811F4] text-white flex flex-col justify-between pt-5 pb-5 shrink-0 select-none relative z-30 transition-all duration-300 ease-in-out`}
    >
      {/* Brand Header */}
      <div>
        <div
          onClick={() => setActiveTab('dashboard')}
          className={`flex items-center ${isHovered ? 'gap-3 pl-1 mb-6' : 'justify-center mb-6'} cursor-pointer transition-all`}
          title="ProofPay Dashboard"
        >
          <div className="w-9 h-9 rounded-2xl bg-white flex items-center justify-center shadow-md shrink-0">
            <div className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[10px] border-b-[#2811F4]" />
          </div>
          {isHovered && (
            <span className="text-xl font-black tracking-tight text-white font-display whitespace-nowrap animate-fadeIn">
              PROOF<span className="text-[#D6F62B]">PAY</span>
            </span>
          )}
        </div>

        {/* Menu Label */}
        {isHovered && (
          <div className="text-[11px] font-bold text-white/50 uppercase tracking-wider mb-2 px-2.5 font-mono animate-fadeIn">
            Menu
          </div>
        )}

        {/* Primary Navigation */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                title={item.label}
                className={`w-full flex items-center ${
                  isHovered
                    ? 'px-3.5 py-2.5 rounded-l-2xl gap-3 text-xs'
                    : 'justify-center p-2.5 rounded-2xl'
                } font-bold transition-all text-left ${
                  isActive
                    ? isHovered
                      ? 'curved-tab-active shadow-sm'
                      : 'bg-white text-[#2811F4] shadow-md'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className={`w-5 h-5 shrink-0 ${isActive ? (isHovered ? 'text-[#0f1015]' : 'text-[#2811F4]') : 'text-white'}`} />
                {isHovered && <span className="font-bold whitespace-nowrap tracking-tight text-sm animate-fadeIn">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Divider */}
        <div className={`h-[1px] bg-white/15 my-4 ${isHovered ? 'w-[85%] ml-1.5' : 'w-full'}`} />

        {/* Secondary Navigation */}
        <nav className="space-y-1">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                title={item.label}
                className={`w-full flex items-center ${
                  isHovered
                    ? 'px-3.5 py-2.5 rounded-l-2xl gap-3 text-xs'
                    : 'justify-center p-2.5 rounded-2xl'
                } font-bold transition-all text-left ${
                  isActive
                    ? isHovered
                      ? 'curved-tab-active shadow-sm'
                      : 'bg-white text-[#2811F4] shadow-md'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className={`w-5 h-5 shrink-0 ${isActive ? (isHovered ? 'text-[#0f1015]' : 'text-[#2811F4]') : 'text-white'}`} />
                {isHovered && <span className="font-bold whitespace-nowrap tracking-tight text-sm animate-fadeIn">{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Info */}
      <div className={isHovered ? 'pr-4 pt-2' : 'text-center'}>
        {isHovered ? (
          <>
            {account ? (
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/15 text-xs text-white mb-2 animate-fadeIn">
                <div className="flex items-center justify-between text-[10px] text-white/70 font-semibold mb-0.5">
                  <span>Monad Testnet</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D6F62B] animate-ping"></span>
                </div>
                <div className="font-mono font-bold text-white text-xs">{balance} MON</div>
              </div>
            ) : (
              <button
                onClick={connectWallet}
                className="w-full mb-2 py-2.5 px-3 rounded-xl bg-[#D6F62B] text-[#0f1015] font-black text-xs shadow-md hover:bg-lime-300 transition-all flex items-center justify-center gap-1.5 animate-fadeIn"
              >
                <Zap className="w-3.5 h-3.5 fill-current" />
                <span>Connect Wallet</span>
              </button>
            )}

            <p className="text-[10px] text-white/40 font-medium font-mono">
              © 2026 ProofPay Monad
            </p>
          </>
        ) : (
          <div className="w-2 h-2 rounded-full bg-[#D6F62B] mx-auto animate-pulse" title="Monad Testnet Online" />
        )}
      </div>
    </aside>
  );
}
