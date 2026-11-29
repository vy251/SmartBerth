import React from 'react';
import { 
  Train, 
  GitMerge, 
  LayoutGrid, 
  Search, 
  MessageSquare, 
  QrCode, 
  Car, 
  GraduationCap, 
  Activity, 
  ShieldCheck,
  RotateCcw
} from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, onResetSeed, isRunningEngine }) {
  return (
    <header className="sticky top-0 z-50 bg-slate-950/85 backdrop-blur-md border-b border-slate-800 shadow-xl">
      {/* Top Academic Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-sky-950 text-xs py-1.5 px-4 border-b border-emerald-900/40">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20">
              <GraduationCap className="w-3.5 h-3.5" /> Group 28
            </span>
            <span className="text-slate-300 font-medium">
              Minor Project – 1st Presentation | Department of CSE, Shivalik College of Engineering
            </span>
          </div>
          <div className="flex items-center gap-3 text-slate-400 text-[11px]">
            <span>Mentor: <strong className="text-slate-200">Mr. Abhishek Kushwaha</strong></span>
            <span className="hidden md:inline">•</span>
            <span className="hidden md:inline">Team: Vikky Kumar Gupta, Vishal Yadav, Triyan Gupta, Vivek Yadav</span>
            <button 
              onClick={onResetSeed}
              title="Reset state to presentation default seed"
              className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 bg-sky-950/40 hover:bg-sky-900/50 px-2 py-0.5 rounded border border-sky-800/40 transition"
            >
              <RotateCcw className="w-3 h-3" /> Reset Demo
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('presentation')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 via-teal-600 to-sky-600 flex items-center justify-center shadow-lg shadow-emerald-500/20 text-slate-950">
            <Train className="w-6 h-6 stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 bg-clip-text text-transparent">
                SmartBerth
              </span>
              <span className="text-[10px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                v1.0 Live
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium line-clamp-1">
              Algorithmic Train Berth Exchange & In-Transit Assistance Platform
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/80 p-1.5 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('presentation')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'presentation'
                ? 'bg-emerald-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <GraduationCap className="w-4 h-4" /> Presentation
          </button>
          <button
            onClick={() => setActiveTab('coach')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'coach'
                ? 'bg-emerald-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <LayoutGrid className="w-4 h-4" /> 2D Coach
          </button>
          <button
            onClick={() => setActiveTab('graph')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'graph'
                ? 'bg-emerald-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <GitMerge className="w-4 h-4" /> Graph Engine
            {isRunningEngine && <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />}
          </button>
          <button
            onClick={() => setActiveTab('pnr')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'pnr'
                ? 'bg-emerald-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Search className="w-4 h-4" /> PNR Portal
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'chat'
                ? 'bg-emerald-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <MessageSquare className="w-4 h-4" /> Masked Chat
          </button>
          <button
            onClick={() => setActiveTab('consent')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'consent'
                ? 'bg-emerald-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <QrCode className="w-4 h-4" /> TTE Pass & QR
          </button>
          <button
            onClick={() => setActiveTab('assistance')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'assistance'
                ? 'bg-emerald-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Car className="w-4 h-4" /> Cab Pooling
          </button>
        </nav>

        {/* Live Indicator */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-xs">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="font-mono text-slate-300 hidden sm:inline">Engine Active</span>
          </div>
        </div>
      </div>

      {/* Mobile Nav strip */}
      <div className="lg:hidden flex overflow-x-auto px-4 py-2 gap-2 border-t border-slate-800/80 bg-slate-900/60 text-xs">
        <button onClick={() => setActiveTab('presentation')} className={`px-2.5 py-1 rounded-md whitespace-nowrap font-medium ${activeTab === 'presentation' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300'}`}>Presentation</button>
        <button onClick={() => setActiveTab('coach')} className={`px-2.5 py-1 rounded-md whitespace-nowrap font-medium ${activeTab === 'coach' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300'}`}>2D Coach</button>
        <button onClick={() => setActiveTab('graph')} className={`px-2.5 py-1 rounded-md whitespace-nowrap font-medium ${activeTab === 'graph' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300'}`}>Graph Engine</button>
        <button onClick={() => setActiveTab('pnr')} className={`px-2.5 py-1 rounded-md whitespace-nowrap font-medium ${activeTab === 'pnr' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300'}`}>PNR Portal</button>
        <button onClick={() => setActiveTab('chat')} className={`px-2.5 py-1 rounded-md whitespace-nowrap font-medium ${activeTab === 'chat' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300'}`}>Masked Chat</button>
        <button onClick={() => setActiveTab('consent')} className={`px-2.5 py-1 rounded-md whitespace-nowrap font-medium ${activeTab === 'consent' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300'}`}>TTE Pass</button>
        <button onClick={() => setActiveTab('assistance')} className={`px-2.5 py-1 rounded-md whitespace-nowrap font-medium ${activeTab === 'assistance' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300'}`}>Cab Pool</button>
      </div>
    </header>
  );
}
