import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Info, 
  ArrowRightLeft, 
  HeartHandshake, 
  ShieldCheck,
  ChevronRight,
  Filter
} from 'lucide-react';

export default function CoachVisualizer({ onSelectPassengerPnr, onRequestSwapWithBerth }) {
  const [coachData, setCoachData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedBerth, setSelectedBerth] = useState(null);
  const [filterType, setFilterType] = useState('ALL'); // ALL, SEEKING_SWAP, SENIOR_MEDICAL, LOWER
  const [activeCoach, setActiveCoach] = useState('B1');

  const fetchCoach = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/coach/${activeCoach}`);
      const data = await res.json();
      if (data.success) {
        setCoachData(data);
      }
    } catch (err) {
      console.error('Failed to fetch coach layout', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoach();
  }, [activeCoach]);

  const getBerthColor = (berthType) => {
    switch (berthType) {
      case 'Lower':
        return 'border-emerald-500/50 bg-emerald-950/30 text-emerald-300 hover:border-emerald-400 hover:bg-emerald-900/40';
      case 'Middle':
        return 'border-sky-500/50 bg-sky-950/30 text-sky-300 hover:border-sky-400 hover:bg-sky-900/40';
      case 'Upper':
        return 'border-purple-500/50 bg-purple-950/30 text-purple-300 hover:border-purple-400 hover:bg-purple-900/40';
      case 'Side Lower':
        return 'border-amber-500/50 bg-amber-950/30 text-amber-300 hover:border-amber-400 hover:bg-amber-900/40';
      case 'Side Upper':
        return 'border-pink-500/50 bg-pink-950/30 text-pink-300 hover:border-pink-400 hover:bg-pink-900/40';
      default:
        return 'border-slate-700 bg-slate-900 text-slate-300';
    }
  };

  const getBerthBadgeColor = (berthType) => {
    switch (berthType) {
      case 'Lower': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'Middle': return 'bg-sky-500/20 text-sky-400 border-sky-500/30';
      case 'Upper': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'Side Lower': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'Side Upper': return 'bg-pink-500/20 text-pink-400 border-pink-500/30';
      default: return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  // Group berths into 9 bays (each has 8 berths: 6 main compartment + 2 side berths)
  const bays = [];
  if (coachData && coachData.berths) {
    for (let b = 1; b <= 9; b++) {
      const bayBerths = coachData.berths.filter(berth => berth.bayNumber === b);
      bays.push({
        bayNumber: b,
        mainBerths: bayBerths.filter(berth => !berth.berthType.startsWith('Side')),
        sideBerths: bayBerths.filter(berth => berth.berthType.startsWith('Side'))
      });
    }
  }

  const filteredBays = bays.map(bay => {
    let m = bay.mainBerths;
    let s = bay.sideBerths;

    if (filterType === 'SEEKING_SWAP') {
      m = m.map(b => ({ ...b, dimmed: !b.passenger?.requestActive }));
      s = s.map(b => ({ ...b, dimmed: !b.passenger?.requestActive }));
    } else if (filterType === 'SENIOR_MEDICAL') {
      m = m.map(b => ({ ...b, dimmed: !(b.passenger?.priorityCategory === 'HIGH') }));
      s = s.map(b => ({ ...b, dimmed: !(b.passenger?.priorityCategory === 'HIGH') }));
    } else if (filterType === 'LOWER') {
      m = m.map(b => ({ ...b, dimmed: b.berthType !== 'Lower' }));
      s = s.map(b => ({ ...b, dimmed: b.berthType !== 'Side Lower' }));
    }

    return { ...bay, mainBerths: m, sideBerths: s };
  });

  return (
    <div className="space-y-8 py-2">
      {/* Header and Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Objective 1 • 2D Spatial Layout
          </div>
          <h2 className="text-2xl font-extrabold text-white mt-1">
            Interactive Train Coach Visualizer
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Train 12952 (Rajdhani Exp) • Coach {activeCoach} (AC 3-Tier • 72 Berths)
          </p>
        </div>

        {/* Coach Selector & Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            {['B1', 'B2', 'B3'].map(coachId => (
              <button
                key={coachId}
                onClick={() => setActiveCoach(coachId)}
                className={`px-3 py-1.5 rounded-lg font-bold transition ${
                  activeCoach === coachId 
                    ? 'bg-emerald-500 text-slate-950 shadow' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Coach {coachId}
              </button>
            ))}
          </div>

          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setFilterType('ALL')}
              className={`px-2.5 py-1.5 rounded-lg font-medium transition ${
                filterType === 'ALL' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              All (72)
            </button>
            <button
              onClick={() => setFilterType('SEEKING_SWAP')}
              className={`px-2.5 py-1.5 rounded-lg font-medium transition ${
                filterType === 'SEEKING_SWAP' ? 'bg-amber-500/20 text-amber-300 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Seeking Swap 🔥
            </button>
            <button
              onClick={() => setFilterType('SENIOR_MEDICAL')}
              className={`px-2.5 py-1.5 rounded-lg font-medium transition ${
                filterType === 'SENIOR_MEDICAL' ? 'bg-rose-500/20 text-rose-300 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Senior/Medical 🩺
            </button>
            <button
              onClick={() => setFilterType('LOWER')}
              className={`px-2.5 py-1.5 rounded-lg font-medium transition ${
                filterType === 'LOWER' ? 'bg-emerald-500/20 text-emerald-300 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Lower Berths
            </button>
          </div>
        </div>
      </div>

      {/* Berth Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950/70 border border-slate-800/80 rounded-xl px-5 py-3 text-xs">
        <span className="font-bold text-slate-400 uppercase tracking-wider text-[11px]">Berth Types:</span>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-emerald-500/30 border border-emerald-500/70" />
            <span className="text-slate-300">Lower (LB)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-sky-500/30 border border-sky-500/70" />
            <span className="text-slate-300">Middle (MB)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-purple-500/30 border border-purple-500/70" />
            <span className="text-slate-300">Upper (UB)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-amber-500/30 border border-amber-500/70" />
            <span className="text-slate-300">Side Lower (SL)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-pink-500/30 border border-pink-500/70" />
            <span className="text-slate-300">Side Upper (SU)</span>
          </div>
          <div className="flex items-center gap-1.5 pl-2 border-l border-slate-800">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
            <span className="text-amber-300 font-semibold">Active Swap Request</span>
          </div>
        </div>
      </div>

      {/* Main 2D Coach Visualizer Container */}
      <div className="relative overflow-x-auto bg-slate-900/90 border-2 border-slate-700/80 rounded-3xl p-6 shadow-2xl">
        {/* Train Exterior Frame Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800 text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-slate-800 text-emerald-400 font-bold">DOOR / GANGWAY A</span>
            <span>➔ TOWARD ENGINE</span>
          </div>
          <span className="font-bold text-slate-200">INDIAN RAILWAYS • COACH {activeCoach} • 3-TIER AIR CONDITIONED</span>
          <div className="flex items-center gap-2">
            <span>TOWARD COACH B2 ➔</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 text-emerald-400 font-bold">DOOR / GANGWAY B</span>
          </div>
        </div>

        {/* 2D Bays Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-9 gap-4 min-w-[950px]">
          {filteredBays.map((bay) => (
            <div 
              key={bay.bayNumber}
              className="bg-slate-950/80 border border-slate-800/90 rounded-2xl p-3 flex flex-col justify-between space-y-4 hover:border-slate-700 transition"
            >
              <div className="flex items-center justify-between text-[11px] font-mono border-b border-slate-800/80 pb-1.5">
                <span className="font-bold text-slate-400">BAY #{bay.bayNumber}</span>
                <span className="text-[10px] text-slate-500">6 + 2 Berths</span>
              </div>

              {/* Main Compartment: 6 Berths arranged in 2 columns (Left / Right face-to-face) */}
              <div className="space-y-1.5">
                <span className="text-[9px] uppercase tracking-wider font-bold text-slate-500 block text-center">
                  Main Cabin
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {bay.mainBerths.map((b) => {
                    const hasPassenger = Boolean(b.passenger);
                    const seekingSwap = b.passenger?.requestActive;
                    const isHighPriority = b.passenger?.priorityCategory === 'HIGH';
                    const isSelected = selectedBerth?.berthNumber === b.berthNumber;
                    const isDimmed = b.dimmed;

                    return (
                      <button
                        key={b.berthNumber}
                        onClick={() => setSelectedBerth(b)}
                        className={`relative p-2 rounded-xl border text-left transition duration-200 flex flex-col justify-between h-20 ${
                          getBerthColor(b.berthType)
                        } ${
                          isSelected ? 'ring-2 ring-emerald-400 shadow-lg scale-105 z-10' : ''
                        } ${
                          isDimmed ? 'opacity-30' : 'opacity-100'
                        } ${
                          seekingSwap ? 'ring-1 ring-amber-400 shadow-md shadow-amber-500/10' : ''
                        }`}
                      >
                        {/* Berth Top Bar */}
                        <div className="flex items-center justify-between w-full">
                          <span className="font-mono font-black text-sm">{b.berthNumber}</span>
                          <span className="text-[9px] font-bold px-1 rounded bg-black/40">
                            {b.berthType === 'Lower' ? 'LB' : b.berthType === 'Middle' ? 'MB' : 'UB'}
                          </span>
                        </div>

                        {/* Status indicators */}
                        <div className="space-y-0.5">
                          {seekingSwap && (
                            <span className="inline-flex items-center gap-0.5 text-[8px] font-bold px-1 rounded bg-amber-500/30 text-amber-300 border border-amber-500/40">
                              <ArrowRightLeft className="w-2.5 h-2.5" /> Swap Req
                            </span>
                          )}
                          {isHighPriority && (
                            <span className="inline-flex items-center gap-0.5 text-[8px] font-bold px-1 rounded bg-rose-500/30 text-rose-300 border border-rose-500/40">
                              Priority
                            </span>
                          )}
                          <p className="text-[10px] font-medium truncate text-slate-200">
                            {hasPassenger ? b.passenger.nameMasked : 'Empty'}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Corridor Aisle Line */}
              <div className="relative py-1 flex items-center justify-center">
                <div className="w-full border-t border-dashed border-slate-700/60" />
                <span className="absolute px-2 py-0.5 rounded bg-slate-900 text-[8px] text-slate-400 uppercase font-mono tracking-wider">
                  Corridor / Aisle
                </span>
              </div>

              {/* Side Berths: 2 Berths (Side Lower + Side Upper) */}
              <div className="space-y-1.5">
                <span className="text-[9px] uppercase tracking-wider font-bold text-slate-500 block text-center">
                  Side Track
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {bay.sideBerths.map((b) => {
                    const hasPassenger = Boolean(b.passenger);
                    const seekingSwap = b.passenger?.requestActive;
                    const isHighPriority = b.passenger?.priorityCategory === 'HIGH';
                    const isSelected = selectedBerth?.berthNumber === b.berthNumber;
                    const isDimmed = b.dimmed;

                    return (
                      <button
                        key={b.berthNumber}
                        onClick={() => setSelectedBerth(b)}
                        className={`relative p-2 rounded-xl border text-left transition duration-200 flex flex-col justify-between h-20 ${
                          getBerthColor(b.berthType)
                        } ${
                          isSelected ? 'ring-2 ring-emerald-400 shadow-lg scale-105 z-10' : ''
                        } ${
                          isDimmed ? 'opacity-30' : 'opacity-100'
                        } ${
                          seekingSwap ? 'ring-1 ring-amber-400 shadow-md shadow-amber-500/10' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="font-mono font-black text-sm">{b.berthNumber}</span>
                          <span className="text-[9px] font-bold px-1 rounded bg-black/40">
                            {b.berthType === 'Side Lower' ? 'SL' : 'SU'}
                          </span>
                        </div>

                        <div className="space-y-0.5">
                          {seekingSwap && (
                            <span className="inline-flex items-center gap-0.5 text-[8px] font-bold px-1 rounded bg-amber-500/30 text-amber-300 border border-amber-500/40">
                              <ArrowRightLeft className="w-2.5 h-2.5" /> Swap Req
                            </span>
                          )}
                          {isHighPriority && (
                            <span className="inline-flex items-center gap-0.5 text-[8px] font-bold px-1 rounded bg-rose-500/30 text-rose-300 border border-rose-500/40">
                              Priority
                            </span>
                          )}
                          <p className="text-[10px] font-medium truncate text-slate-200">
                            {hasPassenger ? b.passenger.nameMasked : 'Empty'}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Berth Detail Drawer / Modal */}
      {selectedBerth && (
        <div className="bg-slate-900 border border-emerald-500/40 rounded-3xl p-6 shadow-2xl space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-mono font-black text-lg border border-emerald-500/30">
                {selectedBerth.berthNumber}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-white">
                    Berth #{selectedBerth.berthNumber} — {selectedBerth.berthType}
                  </h3>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full border font-bold ${getBerthBadgeColor(selectedBerth.berthType)}`}>
                    {selectedBerth.berthType}
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  Coach {activeCoach} • Bay #{selectedBerth.bayNumber} • 3A Tier
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {selectedBerth.passenger?.pnr && (
                <button
                  onClick={() => onSelectPassengerPnr(selectedBerth.passenger.pnr)}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md transition flex items-center gap-1.5"
                >
                  <Search className="w-3.5 h-3.5" /> Inspect in PNR Portal
                </button>
              )}
              <button
                onClick={() => setSelectedBerth(null)}
                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                Close
              </button>
            </div>
          </div>

          {selectedBerth.passenger ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Passenger Masked Identity */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                <span className="text-[10px] uppercase font-bold text-slate-400">Passenger Masked Identity</span>
                <p className="font-bold text-white text-base">{selectedBerth.passenger.nameMasked}</p>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <span>Age: {selectedBerth.passenger.age}y</span>
                  <span>•</span>
                  <span>{selectedBerth.passenger.gender}</span>
                </div>
                <div className="pt-2 border-t border-slate-800/80 text-xs text-slate-400">
                  <p>Masked PNR: <span className="font-mono text-emerald-400">{selectedBerth.passenger.pnrMasked}</span></p>
                  <p>Route: <span className="font-mono text-slate-200">{selectedBerth.passenger.boarding || 'NDLS'} ➔ {selectedBerth.passenger.deboarding || 'MMCT'}</span></p>
                </div>
              </div>

              {/* Priority & Health Condition */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                <span className="text-[10px] uppercase font-bold text-slate-400">Priority Assessment</span>
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                    selectedBerth.passenger.priorityCategory === 'HIGH' 
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' 
                      : 'bg-slate-800 text-slate-300 border-slate-700'
                  }`}>
                    {selectedBerth.passenger.priorityCategory} PRIORITY ({selectedBerth.passenger.priorityScore} pts)
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-medium pt-1">
                  Category: <strong className="text-white">{selectedBerth.passenger.category}</strong>
                </p>
                <p className="text-xs text-slate-400 italic">
                  Condition: {selectedBerth.passenger.healthCondition || "Standard health status"}
                </p>
              </div>

              {/* Exchange Request Status */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                <span className="text-[10px] uppercase font-bold text-slate-400">Exchange Preferences</span>
                {selectedBerth.passenger.requestActive ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs text-amber-300 font-bold">
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                      Active Exchange Request Filed
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs text-slate-400">Desired Berths:</span>
                      {selectedBerth.passenger.requestedBerthTypes?.map(bt => (
                        <span key={bt} className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                          {bt}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-slate-300/90 leading-tight italic pt-1">
                      "{selectedBerth.passenger.exchangeReason}"
                    </p>
                  </div>
                ) : (
                  <div className="text-xs text-slate-400 space-y-2">
                    <p>No active exchange request logged by passenger.</p>
                    <p className="text-[11px] text-slate-500">
                      You can suggest a swap via the Graph Matching Engine or PNR portal.
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-slate-400 text-xs">
              This berth is currently unoccupied in the reservation chart.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
