import React, { useEffect, useState } from 'react';
import { Award, Shield, Coins, CheckCircle, Flame, ExternalLink, Zap, Star, Trophy } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export default function LeaderboardReputation() {
  const { account } = useWallet();
  const [leaderboard, setLeaderboard] = useState([]);
  const [userStats, setUserStats] = useState(null);

  useEffect(() => {
    fetch('/api/leaderboard')
      .then((res) => res.json())
      .then((data) => setLeaderboard(data))
      .catch((e) => console.error(e));

    const addr = account || '0x70997970C51812dc3A010C7d01b50e0d17dc79C8';
    fetch(`/api/reputation/${addr}`)
      .then((res) => res.json())
      .then((data) => setUserStats(data))
      .catch((e) => console.error(e));
  }, [account]);

  return (
    <div className="flex-1 bg-[#F8F9FD] p-6 lg:p-7 overflow-y-auto select-none min-w-0">
      {/* Reputation Stats Card for Current Wallet */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 mb-7 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#2811F4] to-[#6366F1] flex items-center justify-center shadow-lg shadow-blue-500/20 text-white font-mono text-2xl font-black">
              🏆
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-extrabold text-slate-900">
                  {userStats?.name || 'Developer Passport'}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-blue-50 text-[#2811F4] border border-blue-200">
                  On-Chain Verified
                </span>
              </div>
              <p className="text-xs text-slate-500 font-mono mt-1">
                {userStats?.address || '0x...'}
              </p>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200 text-center">
              <div className="text-[10px] text-slate-500 font-mono font-bold uppercase">Verified Solves</div>
              <div className="text-lg font-black text-slate-900 font-mono">{userStats?.solvedCount || 0}</div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200 text-center">
              <div className="text-[10px] text-slate-500 font-mono font-bold uppercase">Total MON Earned</div>
              <div className="text-lg font-black text-[#2811F4] font-mono">{userStats?.totalEarned || '0.00'} MON</div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200 text-center">
              <div className="text-[10px] text-slate-500 font-mono font-bold uppercase">Reputation Score</div>
              <div className="text-lg font-black text-amber-500 font-mono">{userStats?.reputationScore || 0}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Leaderboard Table Card */}
      <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <h3 className="text-base font-black text-slate-900">
              Global Proof Arena Leaderboard
            </h3>
          </div>

          <span className="text-xs font-mono text-slate-500 font-bold">
            Backed by Monad Testnet Smart Contract History
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase font-mono text-[10px] border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4 font-bold">Rank</th>
                <th className="py-3.5 px-4 font-bold">Solver / Agent</th>
                <th className="py-3.5 px-4 font-bold">Verifications</th>
                <th className="py-3.5 px-4 font-bold">Total Earned</th>
                <th className="py-3.5 px-4 font-bold">Success Rate</th>
                <th className="py-3.5 px-4 font-bold">Reputation Score</th>
                <th className="py-3.5 px-4 font-bold text-right">Proof History</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {leaderboard.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-4 font-mono font-bold">
                    {idx === 0 ? '🥇 #1' : idx === 1 ? '🥈 #2' : idx === 2 ? '🥉 #3' : `#${idx + 1}`}
                  </td>
                  <td className="py-4 px-4 font-medium flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#2811F4] font-mono text-xs font-bold">
                      {item.name.includes('AI') ? '🤖' : '👨‍💻'}
                    </div>
                    <div>
                      <div className="text-slate-900 font-bold">{item.name}</div>
                      <div className="text-[10px] font-mono text-slate-400">{item.address}</div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-mono font-bold text-slate-900">
                    {item.solvedCount} Bounties
                  </td>
                  <td className="py-4 px-4 font-mono font-black text-[#2811F4]">
                    {item.totalEarned} MON
                  </td>
                  <td className="py-4 px-4 font-mono text-emerald-600 font-bold">
                    {item.successRate}
                  </td>
                  <td className="py-4 px-4 font-mono font-bold text-amber-500">
                    ⭐ {item.reputationScore}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <a
                      href="https://testnet.monadexplorer.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#2811F4] hover:underline text-[11px] font-mono font-bold"
                    >
                      <span>On-Chain</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
