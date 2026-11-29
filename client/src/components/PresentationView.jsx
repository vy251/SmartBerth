import React, { useState } from 'react';
import { 
  Users, 
  Accessibility, 
  MessageSquareWarning, 
  Repeat, 
  ShieldAlert, 
  CheckCircle2, 
  ArrowRight, 
  GitFork, 
  Cpu, 
  Layers, 
  Calendar, 
  ExternalLink,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  FileCheck,
  Compass,
  Train,
  Check
} from 'lucide-react';

export default function PresentationView({ onNavigateTab }) {
  const [activeTab, setActiveTab] = useState('overview');

  const challenges = [
    {
      id: "CHAL-1",
      title: "Family Separation",
      icon: Users,
      color: "from-rose-500/20 to-orange-500/10 border-rose-500/30 text-rose-400",
      description: "Automated allocation algorithms frequently distribute family members across separate coaches or distant compartments, creating anxiety and logistical stress during overnight transit."
    },
    {
      id: "CHAL-2",
      title: "Physical Accessibility & Inconvenient Berths",
      icon: Accessibility,
      color: "from-amber-500/20 to-yellow-500/10 border-amber-500/30 text-amber-400",
      description: "Senior citizens, patients with knee/ligament conditions, and passengers with mobility constraints often get allocated upper or middle berths without in-transit adaptability."
    },
    {
      id: "CHAL-3",
      title: "Friction in Manual Coordination",
      icon: MessageSquareWarning,
      color: "from-blue-500/20 to-cyan-500/10 border-blue-500/30 text-blue-400",
      description: "Passengers rely on awkward, direct verbal negotiations in crowded coaches, leading to privacy concerns, communication barriers, and high refusal rates."
    },
    {
      id: "CHAL-4",
      title: "Multi-Party Exchange Failure",
      icon: Repeat,
      color: "from-purple-500/20 to-pink-500/10 border-purple-500/30 text-purple-400",
      description: "Direct 1-to-1 exchanges cannot resolve scenarios requiring 3-way or multi-passenger circular swaps (e.g. Passenger A wants B's, B wants C's, and C wants A's berth)."
    },
    {
      id: "CHAL-5",
      title: "Lack of In-Transit Verification",
      icon: ShieldAlert,
      color: "from-emerald-500/20 to-teal-500/10 border-emerald-500/30 text-emerald-400",
      description: "Informal verbal swaps cause disputes with Travelling Ticket Examiners (TTEs) due to unrecorded seat occupancy changes and absence of verifiable legal proof."
    }
  ];

  const objectives = [
    {
      step: "01",
      title: "Objective 1 – Interactive Coach Visualizer",
      desc: "Render an intuitive 2D train coach layout (Lower, Middle, Upper, Side Lower, Side Upper) for visual preference selection and instant spatial awareness.",
      tag: "Spatial Interface",
      targetTab: "coach"
    },
    {
      step: "02",
      title: "Objective 2 – Graph Matching Engine",
      desc: "Implement directed graph cycle detection to discover both direct 2-way swaps (A ⇄ B) and complex 3-way circular exchanges (A ➔ B ➔ C ➔ A).",
      tag: "Graph Algorithms",
      targetTab: "graph"
    },
    {
      step: "03",
      title: "Objective 3 – Journey-Segment Feasibility",
      desc: "Validate station overlaps (boarding and deboarding) so proposed seat exchanges remain strictly valid across shared journey legs without berth collision.",
      tag: "Segment Validation",
      targetTab: "graph"
    },
    {
      step: "04",
      title: "Objective 4 – Digital Consent & TTE Pass",
      desc: "Provide masked in-app chat for mutual consent and generate a verifiable digital pass with QR code for seamless railway verification.",
      tag: "Digital Compliance",
      targetTab: "consent"
    }
  ];

  const roadmap = [
    {
      phase: "Phase 1",
      weeks: "Weeks 1–3",
      title: "Requirement Analysis & Prototype",
      status: "Completed",
      badgeClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
      items: [
        "Requirement Analysis & Detailed SRS Formulation",
        "UI/UX Wireframing with Tailwind CSS & Responsive Layouts",
        "Interactive 2D Coach Visualizer Prototype (AC 3-Tier)",
        "Mock Journey & PNR Dataset Modeling"
      ]
    },
    {
      phase: "Phase 2",
      weeks: "Weeks 4–6",
      title: "Graph Matching & Algorithm Core",
      status: "Completed",
      badgeClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
      items: [
        "Directed Graph Representation (Nodes = Passengers, Edges = Preferences)",
        "Cycle Detection Implementation (Direct 2-way & Circular 3-way)",
        "Journey Compatibility Logic & Station-Segment Overlap Filter",
        "Priority Matching Rules Engine (Senior Citizens, Medical, Family)"
      ]
    },
    {
      phase: "Phase 3",
      weeks: "Weeks 7–9",
      title: "Real-Time & Digital Verification",
      status: "Completed",
      badgeClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
      items: [
        "Anonymous Masked In-App Chat Room via Secure Socket.IO",
        "Digital Consent Verification Protocol with Dual Confirmation",
        "Cryptographic QR Code Generation for TTE Inspection Pass",
        "Optional In-Transit Assistance & Shared Cab Pooling Module"
      ]
    },
    {
      phase: "Phase 4",
      weeks: "Weeks 10–12",
      title: "Integration, Testing & Viva Prep",
      status: "In Progress / Active",
      badgeClass: "bg-sky-500/10 text-sky-400 border-sky-500/30 animate-pulse",
      items: [
        "End-to-End System Integration Testing",
        "Graph Algorithm Complexity & Performance Evaluation",
        "Full-Stack Cross-Browser & Mobile UI Responsiveness Testing",
        "Comprehensive Project Documentation & Final Presentation Defense"
      ]
    }
  ];

  return (
    <div className="space-y-12 py-4">
      {/* Hero Section: Project Header & Academic Metadata */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800 p-8 md:p-12 shadow-2xl">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              Department of Computer Science & Engineering
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
              Shivalik College of Engineering
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-gradient-to-r from-emerald-500 to-sky-500 text-slate-950">
              GROUP 28
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              SmartBerth — Algorithmic Train Berth Exchange & In-Transit Assistance Platform
            </h1>
            <p className="text-lg md:text-xl text-slate-300 font-medium max-w-4xl">
              Minor Project – 1st Presentation | A directed graph modeling & journey-aware platform automating consensual train berth swaps and in-transit coordination.
            </p>
          </div>

          {/* Core Concept Banner */}
          <div className="bg-slate-950/70 border border-emerald-500/30 rounded-2xl p-4 md:p-6 backdrop-blur">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-emerald-400 block mb-1">
                  Core Concept Pipeline
                </span>
                <div className="flex flex-wrap items-center gap-2 text-sm md:text-base font-bold text-slate-100">
                  <span className="px-3 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-200">Passenger</span>
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                  <span className="px-3 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-200">Train Coach</span>
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                  <span className="px-3 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-200">Berth Exchange</span>
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                  <span className="px-3 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300">Smart Matching</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => onNavigateTab('coach')}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 transition flex items-center gap-2"
                >
                  <Train className="w-4 h-4" /> Launch Coach Visualizer
                </button>
                <button
                  onClick={() => onNavigateTab('graph')}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition flex items-center gap-2"
                >
                  <GitFork className="w-4 h-4 text-emerald-400" /> Run Algorithm
                </button>
              </div>
            </div>
          </div>

          {/* Mentor & Team Roster Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 pt-4 border-t border-slate-800/80">
            {/* Guide */}
            <div className="bg-slate-950/60 border border-sky-500/30 rounded-xl p-3.5 flex flex-col justify-between">
              <span className="text-[10px] uppercase font-bold tracking-wider text-sky-400">Project Guide / Mentor</span>
              <p className="font-bold text-white text-sm mt-1">Mr. Abhishek Kushwaha</p>
              <p className="text-xs text-slate-400">Assistant Professor, Dept. of CSE</p>
            </div>
            {/* Team Members */}
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Team Member 1</span>
              <p className="font-bold text-white text-sm mt-1">Vikky Kumar Gupta</p>
              <p className="text-xs text-emerald-400">4th Year B.Tech CSE</p>
            </div>
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Team Member 2</span>
              <p className="font-bold text-white text-sm mt-1">Vishal Yadav</p>
              <p className="text-xs text-emerald-400">4th Year B.Tech CSE</p>
            </div>
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Team Member 3</span>
              <p className="font-bold text-white text-sm mt-1">Triyan Gupta</p>
              <p className="text-xs text-emerald-400">4th Year B.Tech CSE</p>
            </div>
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Team Member 4</span>
              <p className="font-bold text-white text-sm mt-1">Vivek Yadav</p>
              <p className="text-xs text-emerald-400">4th Year B.Tech CSE</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Current Challenges in Train Berth Allocation */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
              <ShieldAlert className="w-4 h-4" /> Section 2 • Problem Formulation
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-1">
              Current Challenges in Train Berth Allocation
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Real-world limitations of automated railway reservation systems during transit
            </p>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700 w-fit">
            5 Critical In-Transit Bottlenecks
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {challenges.map((c, idx) => {
            const Icon = c.icon;
            return (
              <div 
                key={c.id} 
                className={`rounded-2xl p-6 bg-gradient-to-br ${c.color} border transition duration-300 hover:scale-[1.01] hover:shadow-xl`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-950/70 border border-white/10 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-950/50 border border-white/10 text-slate-300">
                    {c.id}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{c.title}</h3>
                <p className="text-sm text-slate-300/90 leading-relaxed">{c.description}</p>
              </div>
            );
          })}

          {/* Impact Summary Card */}
          <div className="rounded-2xl p-6 bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">The Systematic Gap</span>
              <h3 className="text-lg font-bold text-white mt-2">Why Algorithmic Solving is Essential</h3>
              <p className="text-sm text-slate-400 mt-2">
                While IRCTC / railway reservations allocate berths statically at charting time, dynamic passenger needs during transit remain completely unaddressed without algorithmic coordination.
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-emerald-400">
              <span>Solution: Directed Graph Modeling</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Project Objectives & Proposed Solution Scope */}
      <section className="space-y-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <FileCheck className="w-4 h-4" /> Section 3 • Scope & Deliverables
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-1">
            Project Objectives & Proposed Solution Scope
          </h2>
        </div>

        {/* Objectives 1 to 4 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {objectives.map((obj) => (
            <div 
              key={obj.step}
              className="group relative rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 p-6 transition duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-2xl font-black text-emerald-400">{obj.step}</span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    {obj.tag}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition">
                  {obj.title}
                </h3>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  {obj.desc}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-mono">Status: Production Live</span>
                <button
                  onClick={() => onNavigateTab(obj.targetTab)}
                  className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 group-hover:translate-x-1 transition"
                >
                  Explore Component <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Statement Callout */}
        <div className="rounded-2xl bg-gradient-to-r from-emerald-950/60 via-slate-900 to-sky-950/60 border border-emerald-500/30 p-6 shadow-lg">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-emerald-400">
                Official Project Summary Statement
              </span>
              <blockquote className="text-lg md:text-xl font-bold text-white italic mt-1 leading-snug">
                “SmartBerth provides an algorithmic in-transit platform to automate feasible, preference-driven berth exchanges through graph modeling and journey validation.”
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Core Intelligence & Algorithm Design */}
      <section className="space-y-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-400">
            <Cpu className="w-4 h-4" /> Section 4 • Algorithmic Foundation
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-1">
            Core Intelligence & Algorithm Design
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Six-Stage Algorithmic Pipeline & Directed Cycle Resolution
          </p>
        </div>

        {/* Pipeline Flow Bar */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-4">
            Execution Pipeline Sequence
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
            {[
              { num: "01", name: "Preference Collection", note: "Upper/Middle/Lower choices" },
              { num: "02", name: "Graph Construction", note: "Directed edge A ➔ B" },
              { num: "03", name: "Journey Filtering", note: "Station overlap feasibility" },
              { num: "04", name: "Cycle Detection", note: "2-way & 3-way cycles" },
              { num: "05", name: "Priority Selection", note: "Senior/Medical/Family" },
              { num: "06", name: "Candidate Exchange", note: "Real-time consent trigger" },
            ].map((p, i) => (
              <div key={p.num} className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 text-center">
                <span className="font-mono text-xs font-bold text-emerald-400">{p.num}</span>
                <p className="font-bold text-white text-xs mt-1">{p.name}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{p.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Algorithm Mechanics Cards: Passenger Representation, Journey Compatibility, Priority Rules */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Passenger Node Representation */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400" /> Passenger Representation
            </div>
            <p className="text-sm text-slate-300">
              Each passenger is represented as a graph node <code className="text-emerald-300 font-mono">u ∈ V</code>.
            </p>
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 space-y-1.5">
              <p className="text-emerald-400 font-bold">Node Attributes:</p>
              <p>• PNR & Masked ID</p>
              <p>• Current Berth: LB, MB, UB, SL, SU</p>
              <p>• Requested Preferences: [Lower, Middle]</p>
              <p>• Journey: [S_board ➔ S_deboard]</p>
              <p>• Priority Weight: 85 (Senior)</p>
            </div>
            <p className="text-xs text-slate-400">
              A directed edge <span className="font-mono text-emerald-400">A ➔ B</span> signifies that passenger A prefers passenger B's allocated berth.
            </p>
          </div>

          {/* Journey Compatibility */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-sky-400 font-bold text-sm">
              <span className="w-2 h-2 rounded-full bg-sky-400" /> Journey Compatibility Filter
            </div>
            <p className="text-sm text-slate-300">
              Overlapping station segments are checked prior to cycle formation:
            </p>
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 space-y-2">
              <div className="flex justify-between border-b border-slate-800 pb-1">
                <span className="text-sky-300">Passenger A:</span>
                <span>Stations 1 ➔ 5</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-1">
                <span className="text-amber-300">Passenger B:</span>
                <span>Stations 1 ➔ 7 (or 3 ➔ 8)</span>
              </div>
              <p className="text-emerald-400 font-bold pt-1">Condition: Concurrent Feasibility</p>
            </div>
            <p className="text-xs text-slate-400">
              Exchanges are approved only when passengers share the transit window without generating unallocated berth vacancies.
            </p>
          </div>

          {/* Priority Rules */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-purple-400 font-bold text-sm">
              <span className="w-2 h-2 rounded-full bg-purple-400" /> Priority Rules Engine
            </div>
            <p className="text-sm text-slate-300">
              Candidate cycles are ranked using weighted priority heuristics:
            </p>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300">
                <span className="font-bold">Senior Citizen / Mobility</span>
                <span className="font-mono font-bold">+50 pts (HIGH)</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300">
                <span className="font-bold">Medical / Post-Op Recovery</span>
                <span className="font-mono font-bold">+60 pts (HIGH)</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-300">
                <span className="font-bold">Family / Infant Separation</span>
                <span className="font-mono font-bold">+40 pts (HIGH)</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-300">
                <span>General Travel Preference</span>
                <span className="font-mono">+10 pts (NORMAL)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Direct vs Circular Exchange Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Direct 2-Way */}
          <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Direct Exchange Pattern
              </span>
              <span className="font-mono text-sm font-bold text-slate-400">A ⇄ B</span>
            </div>
            <h4 className="text-lg font-bold text-white">2-Way Mutual Swap</h4>
            <p className="text-sm text-slate-300">
              Two passengers swap berths when their preferences and journey segments are directly reciprocal.
            </p>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-center gap-4 text-xs font-mono">
              <div className="text-center">
                <span className="px-2.5 py-1 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">Passenger A (UB)</span>
                <p className="text-slate-400 text-[10px] mt-1">Wants Lower</p>
              </div>
              <Repeat className="w-5 h-5 text-emerald-400" />
              <div className="text-center">
                <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Passenger B (LB)</span>
                <p className="text-slate-400 text-[10px] mt-1">Accepts Upper</p>
              </div>
            </div>
          </div>

          {/* Circular 3-Way */}
          <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
                Circular Exchange Pattern
              </span>
              <span className="font-mono text-sm font-bold text-slate-400">A ➔ B ➔ C ➔ A</span>
            </div>
            <h4 className="text-lg font-bold text-white">3-Way Multi-Party Circular Swap</h4>
            <p className="text-sm text-slate-300">
              Discovers closed directed cycles when no direct 1-to-1 pair exists, resolving deadlock situations seamlessly.
            </p>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-wrap items-center justify-center gap-2 text-xs font-mono">
              <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-300">A (UB➔wants LB)</span>
              <ArrowRight className="w-3.5 h-3.5 text-sky-400" />
              <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300">B (LB➔wants MB)</span>
              <ArrowRight className="w-3.5 h-3.5 text-sky-400" />
              <span className="px-2 py-1 rounded bg-blue-500/20 text-blue-300">C (MB➔wants UB)</span>
              <ArrowRight className="w-3.5 h-3.5 text-sky-400" />
              <span className="text-emerald-400 font-bold">↻ Cycle!</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Proposed 4-Tier System Architecture */}
      <section className="space-y-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400">
            <Layers className="w-4 h-4" /> Section 5 • Architecture Design
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-1">
            Proposed 4-Tier System Architecture
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Production full-stack topology connecting client interfaces to the algorithmic matching core
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Tier 1 */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-emerald-400">TIER 1</span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300">Frontend</span>
            </div>
            <h3 className="font-bold text-white text-base">Client Tier</h3>
            <ul className="text-xs text-slate-300 space-y-2">
              <li className="flex items-start gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" /> Passenger Web & PWA Portal</li>
              <li className="flex items-start gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" /> Interactive 2D Coach Visualizer</li>
              <li className="flex items-start gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" /> TTE Mobile Inspection Scanner</li>
              <li className="flex items-start gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" /> HTTPS & Secure WebSocket (WSS)</li>
            </ul>
          </div>

          {/* Tier 2 */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-sky-400">TIER 2</span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300">Gateway</span>
            </div>
            <h3 className="font-bold text-white text-base">API & Security Layer</h3>
            <ul className="text-xs text-slate-300 space-y-2">
              <li className="flex items-start gap-1.5"><Check className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" /> Express RESTful API Gateway</li>
              <li className="flex items-start gap-1.5"><Check className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" /> Rate Limiting & DoS Shield</li>
              <li className="flex items-start gap-1.5"><Check className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" /> Session & Token Authentication</li>
              <li className="flex items-start gap-1.5"><Check className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" /> Masked Passenger & PNR Protection</li>
            </ul>
          </div>

          {/* Tier 3 */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-purple-400">TIER 3</span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300">Logic Core</span>
            </div>
            <h3 className="font-bold text-white text-base">Core Application Services</h3>
            <ul className="text-xs text-slate-300 space-y-2">
              <li className="flex items-start gap-1.5"><Check className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" /> Seat Exchange Graph Engine</li>
              <li className="flex items-start gap-1.5"><Check className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" /> Journey Compatibility Filter</li>
              <li className="flex items-start gap-1.5"><Check className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" /> Assistance & Cab Pooling Service</li>
              <li className="flex items-start gap-1.5"><Check className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" /> Digital Consent & QR Engine</li>
            </ul>
          </div>

          {/* Tier 4 */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-amber-400">TIER 4</span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300">Persistence</span>
            </div>
            <h3 className="font-bold text-white text-base">Data & Integration Tier</h3>
            <ul className="text-xs text-slate-300 space-y-2">
              <li className="flex items-start gap-1.5"><Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" /> MongoDB Document Database</li>
              <li className="flex items-start gap-1.5"><Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" /> Trip, PNR & Consent Pass Records</li>
              <li className="flex items-start gap-1.5"><Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" /> Live Coach State & Cache Store</li>
              <li className="flex items-start gap-1.5"><Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" /> Railway PNR Data Interface</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 6: End-to-End System Workflow */}
      <section className="space-y-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <Compass className="w-4 h-4" /> Section 6 • Workflow Lifecycle
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-1">
            End-to-End System Workflow
          </h2>
          <p className="text-sm text-slate-400 mt-1 font-mono">
            INPUT ➔ VALIDATE ➔ MATCH ➔ COORDINATE ➔ CONFIRM
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            {
              stage: "Stage 1",
              title: "Input",
              color: "border-sky-500/40 text-sky-400",
              text: "Passenger enters 10-digit PNR ➔ System loads journey information ➔ 2D coach layout rendered ➔ Passenger selects desired berth."
            },
            {
              stage: "Stage 2",
              title: "Validation",
              color: "border-teal-500/40 text-teal-400",
              text: "Verifies Boarding Station, Destination Station, Journey Segment, and Berth Availability across overlapping train legs."
            },
            {
              stage: "Stage 3",
              title: "Graph Matching",
              color: "border-emerald-500/40 text-emerald-400",
              text: "Constructs preference graph, detects direct (A ⇄ B) or circular (A ➔ B ➔ C ➔ A) cycles, and applies priority heuristics."
            },
            {
              stage: "Stage 4",
              title: "Real-Time Coordination",
              color: "border-purple-500/40 text-purple-400",
              text: "Triggers match notification ➔ Anonymous in-app chat opens ➔ Passengers discuss swap terms ➔ Mutual agreement reached."
            },
            {
              stage: "Stage 5",
              title: "Digital Consent",
              color: "border-amber-500/40 text-amber-400",
              text: "Both passengers confirm agreement ➔ System generates digital pass with verifiable QR code ➔ TTE verification interface."
            }
          ].map((s) => (
            <div key={s.stage} className={`bg-slate-900 border ${s.color} rounded-2xl p-5 flex flex-col justify-between`}>
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">{s.stage}</span>
                <h3 className="font-bold text-white text-base mt-1 mb-2">{s.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 7: Technology Stack & 12-Week Development Roadmap */}
      <section className="space-y-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-400">
            <Calendar className="w-4 h-4" /> Section 7 • Project Roadmap & Tech Stack
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-1">
            Technology Stack & 12-Week Development Roadmap
          </h2>
        </div>

        {/* Tech Stack Pills */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Core Technology Stack</h3>
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1.5 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-bold flex items-center gap-1.5">
              ⚛ React.js (Frontend SPA)
            </span>
            <span className="px-3.5 py-1.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-bold flex items-center gap-1.5">
              🎨 Tailwind CSS (Styling)
            </span>
            <span className="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold flex items-center gap-1.5">
              🟢 Node.js & Express.js (API Gateway)
            </span>
            <span className="px-3.5 py-1.5 rounded-xl bg-green-500/10 text-green-400 border border-green-500/20 text-xs font-bold flex items-center gap-1.5">
              🍃 MongoDB (Document Store)
            </span>
            <span className="px-3.5 py-1.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-bold flex items-center gap-1.5">
              ⚡ Socket.IO (Real-Time Chat & Events)
            </span>
            <span className="px-3.5 py-1.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-bold flex items-center gap-1.5">
              📱 QR Code Cryptographic Verification
            </span>
          </div>
        </div>

        {/* 12-Week Roadmap Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {roadmap.map((phase) => (
            <div key={phase.phase} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-emerald-400">{phase.phase}</span>
                  <span className="text-[11px] font-semibold text-slate-400">{phase.weeks}</span>
                </div>
                <h3 className="font-bold text-white text-sm mb-3">{phase.title}</h3>
                <ul className="text-xs text-slate-300 space-y-2 mb-4">
                  {phase.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${phase.badgeClass}`}>
                  {phase.status}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">CSE Minor Project</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 8: Expected Outcomes, Conclusion & Future Scope */}
      <section className="space-y-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
            <ShieldCheck className="w-4 h-4" /> Section 8 • Research Synthesis
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-1">
            Expected Outcomes, Conclusion & Future Scope
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Expected Outcomes */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
            <h3 className="font-bold text-white text-base text-emerald-400">Expected Outcomes</h3>
            <ul className="text-xs text-slate-300 space-y-2.5">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Interactive Coach Visualization:</strong> Visual berth selection and coach layout mapping.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Algorithmic Exchange Matching:</strong> Automated direct 2-way and circular 3-way cycle discovery.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Journey-Aware Validation:</strong> Elimination of berth collision across station legs.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Anonymous Coordination:</strong> Masked in-app chat preserving passenger privacy.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Digital Verification:</strong> Cryptographically verifiable TTE inspection pass.</span>
              </li>
            </ul>
          </div>

          {/* Conclusion */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-white text-base text-sky-400">Conclusion</h3>
            <p className="text-sm text-slate-300 leading-relaxed italic border-l-2 border-sky-400 pl-3">
              “A journey-aware, consent-based berth exchange system helps passengers swap berths safely, anonymously and efficiently.”
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              By replacing awkward manual confrontations and informal occupancy disputes with a mathematical graph-matching engine and digital consent pass, SmartBerth transforms the in-transit passenger experience across the Indian Railway network.
            </p>
          </div>

          {/* Future Scope */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
            <h3 className="font-bold text-white text-base text-purple-400">Future Scope</h3>
            <ul className="text-xs text-slate-300 space-y-2.5">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 shrink-0" />
                <span><strong>Railway Data Interface:</strong> Live API integration with CRIS / IRCTC production streams.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 shrink-0" />
                <span><strong>Advanced Optimization:</strong> Inter-coach swaps and cross-train travel preference optimization.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 shrink-0" />
                <span><strong>Accessibility AI:</strong> Automated porter & battery buggy scheduling for elderly travelers.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 shrink-0" />
                <span><strong>Scale Evaluation:</strong> High-density stress testing on routes with 1,000+ passengers per train.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
