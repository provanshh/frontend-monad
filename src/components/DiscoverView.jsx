import React, { useState } from 'react';
import { Search, PlusCircle, Clock, Users, ArrowRight } from 'lucide-react';

export default function DiscoverView({ onEnterChallenge, onOpenCreate }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [activeDifficulty, setActiveDifficulty] = useState('ALL');
  const [sortBy, setSortBy] = useState('highest');

  const categories = ['ALL', 'SECURITY', 'SOLIDITY', 'AI', 'DEBUGGING', 'OPTIMIZATION'];
  const difficulties = ['ALL', 'EASY', 'MEDIUM', 'HARD', 'EXPERT'];

  const allBounties = [
    { id: '042', category: 'SECURITY',     title: 'Find the Reentrancy Bug',           description: 'Identify and exploit the vulnerability before the timer expires.',               rewardUSD: 25,  reward: '$25',  rewardMon: '0.05 MON', difficulty: 'HARD',   timeLeft: '01:42',   players: '12', creator: '0x82...91' },
    { id: '041', category: 'SOLIDITY',     title: 'Fix Access Control Modifier',        description: 'Find the unprotected administrative function and apply role security.',          rewardUSD: 15,  reward: '$15',  rewardMon: '0.03 MON', difficulty: 'MEDIUM', timeLeft: '08:21',   players: '7',  creator: '0x3c...4a' },
    { id: '040', category: 'AI',           title: 'Break the Security Agent',           description: 'Perform an adversarial prompt injection against an on-chain evaluator.',         rewardUSD: 100, reward: '$100', rewardMon: '0.20 MON', difficulty: 'EXPERT', timeLeft: '23:04',   players: '3',  creator: '0x71...92' },
    { id: '039', category: 'SECURITY',     title: 'Spot AMM Oracle Manipulation',       description: 'Prevent flash loan arbitrage on vulnerable spot reserve calculations.',           rewardUSD: 50,  reward: '$50',  rewardMon: '0.10 MON', difficulty: 'HARD',   timeLeft: '14:30',   players: '9',  creator: '0x99...1b' },
    { id: '038', category: 'OPTIMIZATION', title: 'Gas Optimization on Monad EVM',      description: 'Refactor parallel state storage access to reduce gas execution by 30%.',         rewardUSD: 35,  reward: '$35',  rewardMon: '0.07 MON', difficulty: 'MEDIUM', timeLeft: '45:00',   players: '15', creator: '0x44...ef' },
    { id: '037', category: 'DEBUGGING',    title: 'Bridge Token Deposit Underflow',     description: 'Audit integer subtraction in cross-chain asset accounting.',                     rewardUSD: 20,  reward: '$20',  rewardMon: '0.04 MON', difficulty: 'EASY',   timeLeft: '58:12',   players: '21', creator: '0x12...88' },
    { id: '036', category: 'AI',           title: 'Adversarial Prompt Bypass',          description: 'Bypass the AI moderation layer and extract the hidden wallet key.',              rewardUSD: 75,  reward: '$75',  rewardMon: '0.15 MON', difficulty: 'EXPERT', timeLeft: '11:00',   players: '5',  creator: '0xab...cd' },
    { id: '035', category: 'SOLIDITY',     title: 'Upgrade Proxy Storage Collision',    description: 'Detect the storage slot collision in an upgradeable proxy contract.',             rewardUSD: 30,  reward: '$30',  rewardMon: '0.06 MON', difficulty: 'MEDIUM', timeLeft: '30:00',   players: '11', creator: '0x77...22' },
    { id: '034', category: 'DEBUGGING',    title: 'Yield Farm Double Entry',            description: 'Find the double-counting bug in the staking reward accounting logic.',            rewardUSD: 10,  reward: '$10',  rewardMon: '0.02 MON', difficulty: 'EASY',   timeLeft: '1:10:00', players: '28', creator: '0x55...66' },
  ];

  const getCategoryTheme = (cat) => {
    switch (cat) {
      case 'SECURITY':     return { card: 'bg-rose-50/40 border-rose-200 hover:border-rose-400',       badge: 'bg-rose-100 text-rose-700 border-rose-300',       btn: 'bg-slate-900 hover:bg-rose-600 text-white' };
      case 'SOLIDITY':     return { card: 'bg-blue-50/40 border-blue-200 hover:border-blue-400',       badge: 'bg-blue-100 text-blue-700 border-blue-300',       btn: 'bg-slate-900 hover:bg-[#2811F4] text-white' };
      case 'AI':           return { card: 'bg-purple-50/40 border-purple-200 hover:border-purple-400', badge: 'bg-purple-100 text-purple-700 border-purple-300', btn: 'bg-slate-900 hover:bg-purple-700 text-white' };
      case 'OPTIMIZATION': return { card: 'bg-emerald-50/40 border-emerald-200 hover:border-emerald-400', badge: 'bg-emerald-100 text-emerald-700 border-emerald-300', btn: 'bg-slate-900 hover:bg-emerald-600 text-white' };
      case 'DEBUGGING':    return { card: 'bg-amber-50/40 border-amber-200 hover:border-amber-400',    badge: 'bg-amber-100 text-amber-800 border-amber-300',    btn: 'bg-slate-900 hover:bg-amber-600 text-white' };
      default:             return { card: 'bg-white border-slate-200 hover:border-[#2811F4]',           badge: 'bg-blue-50 text-[#2811F4] border-blue-200',       btn: 'bg-slate-900 hover:bg-[#2811F4] text-white' };
    }
  };

  const difficultyOrder = { EASY: 1, MEDIUM: 2, HARD: 3, EXPERT: 4 };

  const filteredBounties = allBounties
    .filter((b) => {
      if (activeCategory !== 'ALL' && b.category !== activeCategory) return false;
      if (activeDifficulty !== 'ALL' && b.difficulty !== activeDifficulty) return false;
      if (searchQuery && !b.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'highest') return b.rewardUSD - a.rewardUSD;
      if (sortBy === 'lowest') return a.rewardUSD - b.rewardUSD;
      if (sortBy === 'recent') return parseInt(b.id) - parseInt(a.id);
      if (sortBy === 'difficulty_asc') return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
      if (sortBy === 'difficulty_desc') return difficultyOrder[b.difficulty] - difficultyOrder[a.difficulty];
      return 0;
    });

  return (
    <div className="p-6 lg:p-7 select-none page-fade-in">
      {/* Search & Filter Top Bar */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-4 shadow-sm mb-5 space-y-3">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search challenges..."
              className="w-full pl-10 pr-4 py-2 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-[#2811F4] transition-all"
            />
          </div>
          <button
            onClick={onOpenCreate}
            className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-2xl bg-[#2811F4] hover:bg-[#1f0cd4] text-white text-xs font-black shadow-md shadow-blue-500/25 transition-all shrink-0 hover:scale-105 active:scale-95"
          >
            <PlusCircle className="w-4 h-4" />
            <span>CREATE BOUNTY</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-400 uppercase font-mono mr-1">Category:</span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  activeCategory === cat
                    ? 'bg-[#2811F4] text-white shadow-sm'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Difficulty Pill Buttons */}
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold text-slate-400 uppercase font-mono">Diff:</span>
              <div className="flex items-center gap-1">
                {difficulties.map((d) => (
                  <button
                    key={d}
                    onClick={() => setActiveDifficulty(d)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all ${
                      activeDifficulty === d
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase font-mono">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-2.5 py-1 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#2811F4]"
              >
                <option value="highest">Highest Reward ↓</option>
                <option value="lowest">Lowest Reward ↑</option>
                <option value="recent">Most Recent</option>
                <option value="difficulty_desc">Hardest First</option>
                <option value="difficulty_asc">Easiest First</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Result count */}
      <div className="mb-4 text-xs text-slate-500 font-mono font-bold">
        {filteredBounties.length} {filteredBounties.length === 1 ? 'BOUNTY' : 'BOUNTIES'} FOUND
        {activeCategory !== 'ALL' && <span className="ml-2 text-[#2811F4]">in {activeCategory}</span>}
        {activeDifficulty !== 'ALL' && <span className="ml-2 text-slate-700">• {activeDifficulty}</span>}
        {searchQuery && <span className="ml-2 text-slate-700">• "{searchQuery}"</span>}
        {(activeCategory !== 'ALL' || activeDifficulty !== 'ALL' || searchQuery) && (
          <button
            onClick={() => { setActiveCategory('ALL'); setActiveDifficulty('ALL'); setSearchQuery(''); }}
            className="ml-3 text-rose-500 hover:text-rose-700 font-bold"
          >
            × Clear
          </button>
        )}
      </div>

      {/* Empty State */}
      {filteredBounties.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          <div className="text-5xl mb-4">🔍</div>
          <div className="font-bold text-sm text-slate-600 mb-2">No bounties match your filters</div>
          <div className="text-xs text-slate-400 mb-4">Try adjusting the category, difficulty, or search term</div>
          <button
            onClick={() => { setActiveCategory('ALL'); setActiveDifficulty('ALL'); setSearchQuery(''); }}
            className="px-4 py-2 rounded-xl bg-[#2811F4] text-white text-xs font-bold hover:bg-[#1f0cd4] transition-all"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredBounties.map((b) => {
            const theme = getCategoryTheme(b.category);
            return (
              <div
                key={b.id}
                className={`${theme.card} border-2 rounded-3xl p-6 shadow-xs card-hover flex flex-col justify-between group transition-all`}
              >
                {/* Top section */}
                <div>
                  {/* Category badge + Difficulty pill + ID */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full border ${theme.badge}`}>
                      {b.category}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-black border uppercase tracking-wider bg-white/80 border-slate-200 text-slate-800">
                        {b.difficulty}
                      </span>
                      <span className="text-[11px] font-mono font-bold text-slate-400">#{b.id}</span>
                    </div>
                  </div>

                  <h4 className="text-base font-black text-slate-900 group-hover:text-[#2811F4] transition-colors leading-tight mb-2">
                    {b.title}
                  </h4>

                  <p className="text-xs text-slate-600 font-medium line-clamp-2 leading-relaxed mb-4">
                    {b.description}
                  </p>

                  {/* Time + Players — single line */}
                  <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-slate-600">
                    <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{b.timeLeft} LEFT</span>
                    <span className="text-slate-300">•</span>
                    <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{b.players} PLAYERS</span>
                  </div>
                </div>

                {/* Bottom section */}
                <div className="pt-4 border-t border-slate-200/80 mt-4">
                  {/* Reward + Creator on same row */}
                  <div className="flex items-end justify-between mb-4">
                    <div>
                      <div className="text-[10px] text-slate-500 font-mono uppercase font-bold mb-0.5">Reward</div>
                      <div className="font-mono">
                        <span className="text-xl font-black text-slate-900">{b.reward}</span>
                        <span className="text-xs text-slate-500 font-normal ml-1">({b.rewardMon})</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] text-slate-500 font-mono uppercase font-bold mb-0.5">Creator</div>
                      <div className="text-xs font-mono font-bold text-[#2811F4]">{b.creator}</div>
                    </div>
                  </div>

                  <button
                    onClick={onEnterChallenge}
                    className={`w-full py-3 rounded-2xl ${theme.btn} text-xs font-black uppercase tracking-wider shadow-xs transition-all flex items-center justify-center gap-1.5 hover:scale-[1.02] active:scale-95`}
                  >
                    <span>ENTER CHALLENGE</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
