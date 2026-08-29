import React, { useState } from 'react';
import { WalletProvider } from './context/WalletContext';
import Sidebar from './components/Sidebar';
import RightRail from './components/RightRail';
import TopHeader from './components/TopHeader';
import DashboardView from './components/DashboardView';
import DiscoverView from './components/DiscoverView';
import BattleStationView from './components/BattleStationView';
import LockEscrowView from './components/LockEscrowView';
import MyWorkView from './components/MyWorkView';
import AgentArenaView from './components/AgentArenaView';
import ReputationView from './components/ReputationView';
import AboutView from './components/AboutView';
import SupportView from './components/SupportView';
import LandingPageView from './components/LandingPageView';

export default function App() {
  const [activeTab, setActiveTab] = useState('landing');
  const [isLeftCollapsed, setIsLeftCollapsed] = useState(false);
  const [isRightOpen, setIsRightOpen] = useState(true);

  const getHeaderTitle = () => {
    switch (activeTab) {
      case 'dashboard':
        return 'Dashboard';
      case 'discover':
        return 'Discover Bounties';
      case 'battle':
        return 'Battle Station';
      case 'lock-escrow':
        return 'Lock Escrow';
      case 'my-work':
        return 'My Work';
      case 'ai-arena':
        return 'AI Agent Arena';
      case 'reputation':
        return 'Reputation';
      case 'about':
        return 'About ProofPay';
      case 'support':
        return 'Support & FAQs';
      default:
        return 'Dashboard';
    }
  };

  return (
    <WalletProvider>
      {/* If Landing Page is active, render full-width Landing Page */}
      {activeTab === 'landing' ? (
        <LandingPageView
          onLaunchApp={() => setActiveTab('dashboard')}
          onOpenBounty={() => setActiveTab('battle')}
          onOpenLockEscrow={() => setActiveTab('lock-escrow')}
        />
      ) : (
        /* Full-Screen Modern App Workspace with Collapsible Sidebars */
        <div className="w-full min-h-screen flex flex-row bg-[#F8F9FD] overflow-hidden">
          {/* Left Sidebar */}
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onOpenCreate={() => setActiveTab('lock-escrow')}
            onGoLanding={() => setActiveTab('landing')}
            isCollapsed={isLeftCollapsed}
            setIsCollapsed={setIsLeftCollapsed}
          />

          {/* Center Main Viewport */}
          <main className="flex-1 flex flex-col min-w-0 min-h-screen overflow-y-auto bg-[#F8F9FD]">
            {/* Top Header */}
            <TopHeader
              title={getHeaderTitle()}
              isRightOpen={isRightOpen}
              setIsRightOpen={setIsRightOpen}
            />

            {/* Tab Views */}
            <div className="flex-1 overflow-y-auto">
              {activeTab === 'dashboard' && (
                <DashboardView
                  onEnterBattle={() => setActiveTab('battle')}
                  onLockBounty={() => setActiveTab('lock-escrow')}
                  onSeeAll={() => setActiveTab('discover')}
                />
              )}

              {activeTab === 'discover' && (
                <DiscoverView
                  onEnterChallenge={() => setActiveTab('battle')}
                  onOpenCreate={() => setActiveTab('lock-escrow')}
                />
              )}

              {activeTab === 'battle' && (
                <BattleStationView
                  onBack={() => setActiveTab('discover')}
                  onGoToReputation={() => setActiveTab('reputation')}
                />
              )}

              {activeTab === 'lock-escrow' && (
                <LockEscrowView
                  onGoToBounty={() => setActiveTab('discover')}
                />
              )}

              {activeTab === 'my-work' && (
                <MyWorkView
                  onContinueBounty={() => setActiveTab('battle')}
                />
              )}

              {activeTab === 'ai-arena' && (
                <AgentArenaView
                  onWatchBattle={() => setActiveTab('battle')}
                />
              )}

              {activeTab === 'reputation' && (
                <ReputationView />
              )}

              {activeTab === 'about' && (
                <AboutView />
              )}

              {activeTab === 'support' && (
                <SupportView />
              )}
            </div>
          </main>

          {/* Right Information Rail (Collapsible) */}
          <RightRail isOpen={isRightOpen} setIsOpen={setIsRightOpen} />
        </div>
      )}
    </WalletProvider>
  );
}
