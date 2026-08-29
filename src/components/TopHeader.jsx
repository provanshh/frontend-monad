import React, { useState } from 'react';
import {
  ChevronDown,
  Zap,
  X,
  LogOut,
  PanelRight,
} from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export default function TopHeader({
  title = "Dashboard",
  isRightOpen,
  setIsRightOpen,
}) {
  const { account, balance, isDemoMode, connectWallet, formatAddress } = useWallet();
  const [isWalletOpen, setIsWalletOpen] = useState(false);

  return (
    <header className="px-7 pt-6 pb-2 flex items-center justify-between gap-4 bg-[#F8F9FD] select-none relative z-20">
      {/* View Title */}
      <div className="flex items-center gap-3">
        <h1 className="text-2xl lg:text-3xl font-black text-[#0f1015] tracking-tight font-display">
          {title}
        </h1>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2.5">
        {/* Right Rail Toggle Button */}
        {setIsRightOpen && !isRightOpen && (
          <button
            onClick={() => setIsRightOpen(true)}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-black bg-white px-3 py-2 rounded-xl border border-slate-200 shadow-2xs transition-all hover:border-[#2811F4]"
            title="Open Live Rail"
          >
            <PanelRight className="w-3.5 h-3.5 text-[#2811F4]" />
            <span className="hidden sm:inline">Live Rail</span>
          </button>
        )}

        {/* Language Dropdown */}
        <div className="hidden sm:flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-black cursor-pointer bg-white px-3 py-2 rounded-xl border border-slate-200 shadow-2xs">
          <span>EN</span>
          <ChevronDown className="w-3 h-3 text-slate-400" />
        </div>

        {/* Currency Dropdown */}
        <div className="hidden sm:flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-black cursor-pointer bg-white px-3 py-2 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-slate-400 font-mono">$</span>
          <span>USD</span>
          <ChevronDown className="w-3 h-3 text-slate-400" />
        </div>

        {/* Wallet Button */}
        {account ? (
          <div className="relative">
            <button
              onClick={() => setIsWalletOpen(!isWalletOpen)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 shadow-2xs transition-all"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="text-xs font-mono font-extrabold text-slate-900">
                {formatAddress(account)}
              </span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {/* Wallet Dropdown Modal */}
            {isWalletOpen && (
              <div className="absolute right-0 top-12 w-72 bg-white rounded-3xl p-5 shadow-2xl border border-slate-200 z-50 animate-fadeIn">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                  <span className="text-xs font-black text-slate-900 uppercase font-mono">
                    WALLET
                  </span>
                  <button
                    onClick={() => setIsWalletOpen(false)}
                    className="p-1 text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-xs font-mono font-bold text-slate-800 mb-3 break-all">
                  {account}
                </div>

                <div className="space-y-2 bg-slate-50 rounded-2xl p-3.5 border border-slate-200 text-xs mb-3 font-medium">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Balance:</span>
                    <span className="font-mono font-bold text-slate-900">${(parseFloat(balance) * 17.12).toFixed(2)} ({balance} MON)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Locked:</span>
                    <span className="font-mono font-bold text-[#2811F4]">$25.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Earned:</span>
                    <span className="font-mono font-bold text-emerald-600">$183.00</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs font-bold text-slate-700 pb-3 border-b border-slate-100 mb-3">
                  <div className="flex justify-between">
                    <span>MY BOUNTIES</span>
                    <span className="text-slate-900 font-mono">17</span>
                  </div>
                  <div className="flex justify-between">
                    <span>REPUTATION</span>
                    <span className="text-amber-500 font-mono font-black">⭐ 921</span>
                  </div>
                </div>

                <button
                  onClick={() => setIsWalletOpen(false)}
                  className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>DISCONNECT</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={connectWallet}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2811F4] hover:bg-[#1f0cd4] text-white text-xs font-extrabold shadow-sm transition-all"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>CONNECT WALLET</span>
          </button>
        )}
      </div>
    </header>
  );
}
