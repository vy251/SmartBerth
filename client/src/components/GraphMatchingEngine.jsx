import React, { useState, useEffect } from 'react';
import { 
  GitMerge, 
  Cpu, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Repeat, 
  ShieldAlert, 
  MessageSquare, 
  Play, 
  Check, 
  AlertTriangle,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function GraphMatchingEngine({ onSelectCycleForChat, onNavigateTab }) {
  const [loading, setLoading] = useState(false);
  const [graphData, setGraphData] = useState(null);
  const [selectedCycle, setSelectedCycle] = useState(null);
  const [activeFilter, setActiveFilter] = useState('ALL'); // ALL, DIRECT, CIRCULAR

  const runAlgorithm = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/algorithm/run', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setGraphData(data);
        if (data.cycles && data.cycles.length > 0) {
          setSelectedCycle(data.cycles[0]);
          confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.8 }
          });
        }
      }
    } catch (err) {
      console.error('Failed to run algorithm', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runAlgorithm();
  }, []);

  const filteredCycles = (graphData?.cycles || []).filter(c => {
    if (activeFilter === 'DIRECT') return c.type === 'DIRECT_2_WAY';
    if (activeFilter === 'CIRCULAR') return c.type === 'CIRCULAR_3_WAY';
    return true;
  });

  return (
    <div className="space-y-8 py-2">
      {/* Engine Control Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Objective 2 & 3 • Algorithmic Core
          </div>
          <h2 className="text-2xl font-extrabold text-white mt-1">
            Graph Matching Engine & Algorithmic Cycle Explorer
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Directed graph cycle detection, journey-segment feasibility filtering & priority selection
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={runAlgorithm}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-500/25 transition flex items-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                Traversing Graph...
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-slate-950" /> Run Graph Matching Engine
              </>
            )}
          </button>
        </div>
      </div>

      {/* Engine Execution Metrics */}
      {graphData?.stats && (
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 text-center">
            <span className="text-[10px] uppercase font-bold text-slate-400">Coach Passengers</span>
            <p className="text-xl font-black text-white mt-1">{graphData.stats.totalPassengersInCoach}</p>
            <span className="text-[10px] text-slate-500">Coach B1</span>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 text-center">
            <span className="text-[10px] uppercase font-bold text-slate-400">Graph Nodes |V|</span>
            <p className="text-xl font-black text-emerald-400 mt-1">{graphData.stats.activeRequestNodes}</p>
            <span className="text-[10px] text-slate-500">Active Requests</span>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 text-center">
            <span className="text-[10px] uppercase font-bold text-slate-400">Directed Edges |E|</span>
            <p className="text-xl font-black text-sky-400 mt-1">{graphData.stats.preferenceEdges}</p>
            <span className="text-[10px] text-slate-500">Preference Links</span>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 text-center">
            <span className="text-[10px] uppercase font-bold text-slate-400">Valid Cycles</span>
            <p className="text-xl font-black text-amber-400 mt-1">{graphData.stats.cyclesFound}</p>
            <span className="text-[10px] text-slate-500">Feasible Swaps</span>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 text-center">
            <span className="text-[10px] uppercase font-bold text-slate-400">Direct 2-Way</span>
            <p className="text-xl font-black text-purple-400 mt-1">{graphData.stats.direct2WaySwaps}</p>
            <span className="text-[10px] text-slate-500">A ⇄ B Swaps</span>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 text-center">
            <span className="text-[10px] uppercase font-bold text-slate-400">Circular 3-Way</span>
            <p className="text-xl font-black text-teal-400 mt-1">{graphData.stats.circular3WaySwaps}</p>
            <span className="text-[10px] text-slate-500">A➔B➔C➔A Cycles</span>
          </div>
        </div>
      )}

      {/* Main Algorithm View: Visual Graph Canvas & Detected Cycles */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Visual Directed Graph representation (7 Cols) */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <GitMerge className="w-4 h-4 text-emerald-400" /> Directed Preference Graph (Visual Layout)
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Node = Passenger. Directed Edge A ➔ B indicates A desires B's berth & journey overlap is valid.
              </p>
            </div>
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
              O(V + E) Traversal
            </span>
          </div>

          {/* SVG Canvas Graph */}
          <div className="relative bg-slate-950 rounded-2xl border border-slate-800/80 p-4 min-h-[360px] flex items-center justify-center overflow-hidden">
            <svg className="w-full h-80" viewBox="0 0 600 320">
              <defs>
                {/* Arrow markers */}
                <marker id="arrow" viewBox="0 0 10 10" refX="22" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
                </marker>
                <marker id="arrow-sky" viewBox="0 0 10 10" refX="22" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#0ea5e9" />
                </marker>
              </defs>

              {/* Render Connecting Edges */}
              {/* Direct Pair: Ramesh (UB 23) <-> Priya (LB 21) */}
              <line x1="120" y1="100" x2="260" y2="100" stroke="#10b981" strokeWidth="2.5" markerEnd="url(#arrow)" strokeDasharray="4 2" />
              <line x1="260" y1="120" x2="120" y2="120" stroke="#10b981" strokeWidth="2.5" markerEnd="url(#arrow)" />

              {/* 3-Way Circular Cycle: Kabir (LB 41) -> Sunita (UB 46) -> Arvind (MB 45) -> Kabir */}
              <line x1="420" y1="70" x2="520" y2="180" stroke="#0ea5e9" strokeWidth="2.5" markerEnd="url(#arrow-sky)" />
              <line x1="520" y1="180" x2="350" y2="230" stroke="#0ea5e9" strokeWidth="2.5" markerEnd="url(#arrow-sky)" />
              <line x1="350" y1="230" x2="420" y2="70" stroke="#0ea5e9" strokeWidth="2.5" markerEnd="url(#arrow-sky)" />

              {/* Side Pair: Vikram (SU 55) <-> Gopal (SL 56) */}
              <line x1="120" y1="240" x2="240" y2="240" stroke="#a855f7" strokeWidth="2" strokeDasharray="3 3" />

              {/* Node: Ramesh (Senior) */}
              <g transform="translate(120, 110)">
                <circle r="26" fill="#1e1b4b" stroke="#8b5cf6" strokeWidth="2.5" />
                <text textAnchor="middle" y="-4" fill="#ffffff" fontSize="9" fontWeight="bold">Ramesh</text>
                <text textAnchor="middle" y="9" fill="#c084fc" fontSize="8" fontFamily="monospace">UB 23</text>
                <circle cx="16" cy="-16" r="6" fill="#ef4444" />
              </g>

              {/* Node: Priya (General Donor) */}
              <g transform="translate(260, 110)">
                <circle r="26" fill="#064e3b" stroke="#10b981" strokeWidth="2.5" />
                <text textAnchor="middle" y="-4" fill="#ffffff" fontSize="9" fontWeight="bold">Priya</text>
                <text textAnchor="middle" y="9" fill="#6ee7b7" fontSize="8" fontFamily="monospace">LB 21</text>
              </g>

              {/* Node: Kabir (Circular Trio 1) */}
              <g transform="translate(420, 70)">
                <circle r="24" fill="#0f172a" stroke="#0ea5e9" strokeWidth="2" />
                <text textAnchor="middle" y="-3" fill="#ffffff" fontSize="9" fontWeight="bold">Kabir</text>
                <text textAnchor="middle" y="9" fill="#7dd3fc" fontSize="8" fontFamily="monospace">LB 41</text>
              </g>

              {/* Node: Sunita (Circular Trio 2) */}
              <g transform="translate(520, 180)">
                <circle r="24" fill="#0f172a" stroke="#0ea5e9" strokeWidth="2" />
                <text textAnchor="middle" y="-3" fill="#ffffff" fontSize="9" fontWeight="bold">Sunita</text>
                <text textAnchor="middle" y="9" fill="#7dd3fc" fontSize="8" fontFamily="monospace">UB 46</text>
                <circle cx="14" cy="-14" r="5" fill="#f59e0b" />
              </g>

              {/* Node: Dr. Arvind (Circular Trio 3) */}
              <g transform="translate(350, 230)">
                <circle r="24" fill="#0f172a" stroke="#0ea5e9" strokeWidth="2" />
                <text textAnchor="middle" y="-3" fill="#ffffff" fontSize="9" fontWeight="bold">Dr. Arvind</text>
                <text textAnchor="middle" y="9" fill="#7dd3fc" fontSize="8" fontFamily="monospace">MB 45</text>
                <circle cx="14" cy="-14" r="5" fill="#ef4444" />
              </g>

              {/* Node: Vikram (Side Pair 1) */}
              <g transform="translate(120, 240)">
                <circle r="22" fill="#1e293b" stroke="#ec4899" strokeWidth="2" />
                <text textAnchor="middle" y="-2" fill="#ffffff" fontSize="8" fontWeight="bold">Vikram</text>
                <text textAnchor="middle" y="9" fill="#f472b6" fontSize="7" fontFamily="monospace">SU 55</text>
              </g>

              {/* Node: Gopal (Side Pair 2) */}
              <g transform="translate(240, 240)">
                <circle r="22" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
                <text textAnchor="middle" y="-2" fill="#ffffff" fontSize="8" fontWeight="bold">Gopal</text>
                <text textAnchor="middle" y="9" fill="#fcd34d" fontSize="7" fontFamily="monospace">SL 56</text>
                <circle cx="12" cy="-12" r="5" fill="#ef4444" />
              </g>
            </svg>

            {/* In-canvas Legend */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-xl">
              <span className="text-slate-400 font-semibold">Graph Substructures Detected:</span>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-emerald-400 font-bold">
                  <span className="w-2.5 h-0.5 bg-emerald-400" /> 2-Way Direct Swap (A ⇄ B)
                </span>
                <span className="flex items-center gap-1 text-sky-400 font-bold">
                  <span className="w-2.5 h-0.5 bg-sky-400" /> 3-Way Circular Cycle (A➔B➔C➔A)
                </span>
              </div>
            </div>
          </div>

          {/* Theoretical Summary Box */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-2">
            <div className="flex items-center justify-between font-bold text-white">
              <span>Algorithmic Breakthrough Over Static 1-to-1 Negotiation:</span>
              <span className="text-emerald-400">Zero Unallocated Gaps</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              In manual train travel, circular multi-passenger trades fail because no passenger is willing to surrender their berth without immediate receipt of their preferred berth. SmartBerth atomizes the 3-way swap into a synchronized atomic transaction.
            </p>
          </div>
        </div>

        {/* Right: Detected Exchange Cycles (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-white text-base">Candidate Exchange Cycles</h3>
              <p className="text-xs text-slate-400">Ranked by heuristic priority score</p>
            </div>
            <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
              <button 
                onClick={() => setActiveFilter('ALL')} 
                className={`px-2 py-1 rounded font-medium ${activeFilter === 'ALL' ? 'bg-slate-800 text-white' : 'text-slate-400'}`}
              >
                All
              </button>
              <button 
                onClick={() => setActiveFilter('DIRECT')} 
                className={`px-2 py-1 rounded font-medium ${activeFilter === 'DIRECT' ? 'bg-emerald-500/20 text-emerald-300 font-bold' : 'text-slate-400'}`}
              >
                Direct
              </button>
              <button 
                onClick={() => setActiveFilter('CIRCULAR')} 
                className={`px-2 py-1 rounded font-medium ${activeFilter === 'CIRCULAR' ? 'bg-sky-500/20 text-sky-300 font-bold' : 'text-slate-400'}`}
              >
                Circular
              </button>
            </div>
          </div>

          {/* Cycle Cards List */}
          <div className="space-y-3">
            {filteredCycles.map((cycle) => {
              const isDirect = cycle.type === 'DIRECT_2_WAY';
              const isSelected = selectedCycle?.cycleId === cycle.cycleId;

              return (
                <div
                  key={cycle.cycleId}
                  onClick={() => setSelectedCycle(cycle)}
                  className={`cursor-pointer rounded-2xl border p-4 transition duration-200 space-y-3 ${
                    isSelected 
                      ? 'bg-slate-900 border-emerald-500/60 ring-1 ring-emerald-500 shadow-xl' 
                      : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                        isDirect 
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' 
                          : 'bg-sky-500/20 text-sky-300 border-sky-500/30'
                      }`}>
                        {isDirect ? 'Direct 2-Way Swap' : 'Circular 3-Way Cycle'}
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-400">
                        {cycle.cycleId}
                      </span>
                    </div>

                    <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-slate-950 text-amber-300 border border-slate-800">
                      Score: {cycle.score} pts
                    </span>
                  </div>

                  <h4 className="font-bold text-white text-sm">{cycle.description}</h4>

                  {/* Participants visual mapping */}
                  <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80 space-y-2 text-xs">
                    {cycle.participants.map((pt, i) => (
                      <div key={pt.pnr} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-slate-500 font-bold">{i + 1}.</span>
                          <span className="font-semibold text-slate-200">{pt.nameMasked}</span>
                          <span className="text-[10px] px-1 rounded bg-slate-800 text-slate-400">
                            {pt.category}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 font-mono text-[11px]">
                          <span className="text-rose-300">{pt.currentBerthType} {pt.currentBerth}</span>
                          <ArrowRight className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-300 font-bold">{pt.targetBerthType} {pt.targetBerth}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Journey Overlap Validated
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectCycleForChat(cycle);
                        onNavigateTab('chat');
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow transition flex items-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> Start In-Transit Chat
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Journey Segment Feasibility Table */}
      {graphData?.journeyFeasibilityMatrix && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400">
                <CheckCircle2 className="w-4 h-4" /> Objective 3 Verification
              </div>
              <h3 className="text-lg font-bold text-white mt-0.5">
                Journey-Segment Feasibility Verification Matrix
              </h3>
            </div>
            <span className="text-xs text-slate-400 font-mono">
              Validates Boarding & Deboarding Stations
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 uppercase font-mono text-[10px]">
                  <th className="py-2.5 px-3">Candidate Pair</th>
                  <th className="py-2.5 px-3">Passenger A Berth</th>
                  <th className="py-2.5 px-3">Passenger B Berth</th>
                  <th className="py-2.5 px-3">Segment A</th>
                  <th className="py-2.5 px-3">Segment B</th>
                  <th className="py-2.5 px-3">Feasibility Status</th>
                  <th className="py-2.5 px-3">Validation Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-medium">
                {graphData.journeyFeasibilityMatrix.slice(0, 6).map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/30 transition">
                    <td className="py-3 px-3 font-bold text-white">{item.pair}</td>
                    <td className="py-3 px-3 text-slate-300 font-mono">{item.berthA}</td>
                    <td className="py-3 px-3 text-slate-300 font-mono">{item.berthB}</td>
                    <td className="py-3 px-3 font-mono text-sky-300">{item.segmentA}</td>
                    <td className="py-3 px-3 font-mono text-sky-300">{item.segmentB}</td>
                    <td className="py-3 px-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                        item.compatible 
                          ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' 
                          : 'bg-rose-500/20 text-rose-400 border-rose-500/30'
                      }`}>
                        {item.compatible ? <Check className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                        {item.type}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-400 text-[11px]">{item.explanation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
