import React, { useState } from 'react';
import Navbar from './components/Navbar';
import PresentationView from './components/PresentationView';
import CoachVisualizer from './components/CoachVisualizer';
import GraphMatchingEngine from './components/GraphMatchingEngine';
import PnrPortal from './components/PnrPortal';
import AnonymousChat from './components/AnonymousChat';
import DigitalPassAndTTE from './components/DigitalPassAndTTE';
import AssistanceAndCabPool from './components/AssistanceAndCabPool';

export default function App() {
  const [activeTab, setActiveTab] = useState('presentation');
  const [selectedPnr, setSelectedPnr] = useState('2849182371');
  const [activeCycle, setActiveCycle] = useState(null);
  const [isRunningEngine, setIsRunningEngine] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleResetSeed = async () => {
    try {
      const res = await fetch('/api/system/reset-seed', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        showToast("System State Reset: Presentation seed dataset restored.");
        window.location.reload();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSelectPassengerPnr = (pnr) => {
    setSelectedPnr(pnr);
    setActiveTab('pnr');
    showToast(`Loaded passenger PNR ${pnr} into PNR Portal`);
  };

  const handleSelectCycleForChat = (cycle) => {
    setActiveCycle(cycle);
    setActiveTab('chat');
    showToast(`Joined masked chat room for Cycle ${cycle.cycleId}`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-500 text-slate-950 px-4 py-2.5 rounded-xl font-bold text-xs shadow-2xl shadow-emerald-500/30 animate-bounce flex items-center gap-2">
          <span>✓</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onResetSeed={handleResetSeed}
        isRunningEngine={isRunningEngine}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {activeTab === 'presentation' && (
          <PresentationView onNavigateTab={setActiveTab} />
        )}

        {activeTab === 'coach' && (
          <CoachVisualizer 
            onSelectPassengerPnr={handleSelectPassengerPnr} 
            onRequestSwapWithBerth={(b) => {
              setActiveTab('pnr');
              showToast(`Selected Berth #${b.berthNumber} preference`);
            }}
          />
        )}

        {activeTab === 'graph' && (
          <GraphMatchingEngine 
            onSelectCycleForChat={handleSelectCycleForChat}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'pnr' && (
          <PnrPortal 
            onNavigateTab={setActiveTab}
            onSelectCycleForChat={handleSelectCycleForChat}
            selectedPnr={selectedPnr}
            setSelectedPnr={setSelectedPnr}
          />
        )}

        {activeTab === 'chat' && (
          <AnonymousChat 
            activeCycle={activeCycle}
            onNavigateTab={setActiveTab}
            userPnr={selectedPnr}
          />
        )}

        {activeTab === 'consent' && (
          <DigitalPassAndTTE />
        )}

        {activeTab === 'assistance' && (
          <AssistanceAndCabPool userPnr={selectedPnr} />
        )}
      </main>

      {/* Global Academic & Technical Footer */}
      <footer className="mt-auto border-t border-slate-800 bg-slate-950/90 py-8 px-4 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center md:text-left">
            <p className="font-extrabold text-slate-200">
              SmartBerth — Algorithmic Train Berth Exchange & In-Transit Assistance Platform
            </p>
            <p className="text-slate-500">
              Department of Computer Science & Engineering • Shivalik College of Engineering • Minor Project 1st Presentation (Group 28)
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-slate-400 font-mono text-[11px]">
            <span>Guide: Mr. Abhishek Kushwaha</span>
            <span>•</span>
            <span>Team: Vikky Kumar Gupta, Vishal Yadav, Triyan Gupta, Vivek Yadav</span>
            <span>•</span>
            <span className="text-emerald-400 font-bold">Stack: React • Tailwind • Node • Express • Mongo</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
