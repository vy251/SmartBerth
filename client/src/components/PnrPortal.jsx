import React, { useState } from 'react';
import { 
  Search, 
  Train, 
  User, 
  Calendar, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  Send, 
  RotateCcw,
  Sparkles,
  HeartPulse,
  Users,
  Compass
} from 'lucide-react';

export default function PnrPortal({ 
  onNavigateTab, 
  onSelectCycleForChat,
  selectedPnr,
  setSelectedPnr
}) {
  const [inputPnr, setInputPnr] = useState(selectedPnr || "2849182371");
  const [passengerData, setPassengerData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Preference Form States
  const [selectedBerthTypes, setSelectedBerthTypes] = useState(["Lower"]);
  const [exchangeReason, setExchangeReason] = useState("");
  const [passengerCategory, setPassengerCategory] = useState("SENIOR_CITIZEN");
  const [healthCondition, setHealthCondition] = useState("");
  const [submissionSuccess, setSubmissionSuccess] = useState(null);

  const demoPresets = [
    {
      pnr: "2849182371",
      name: "Ramesh Chandra",
      desc: "72y Senior Citizen in Upper Berth #23 seeking Lower Berth",
      category: "SENIOR_CITIZEN",
      badge: "High Priority"
    },
    {
      pnr: "4729183920",
      name: "Priya Sharma",
      desc: "26y Passenger in Lower Berth #21 willing to swap for Senior",
      category: "GENERAL",
      badge: "2-Way Match"
    },
    {
      pnr: "9028172635",
      name: "Kabir Mehta",
      desc: "Lower Berth #41 preferring Upper Berth for remote work",
      category: "GENERAL",
      badge: "3-Way Trio"
    },
    {
      pnr: "7739201842",
      name: "Rajesh Gupta",
      desc: "Family Separation: Separated from wife & daughter across coaches",
      category: "FAMILY_SEPARATION",
      badge: "Family Reunion"
    }
  ];

  const handleLookup = async (pnrToSearch) => {
    const pnr = pnrToSearch || inputPnr;
    if (!pnr) return;
    try {
      setLoading(true);
      setError(null);
      setSubmissionSuccess(null);
      const res = await fetch(`/api/pnr/${pnr.trim()}`);
      const data = await res.json();
      if (data.success) {
        setPassengerData(data.data);
        setInputPnr(pnr);
        setSelectedPnr(pnr);
        if (data.data.passenger) {
          setSelectedBerthTypes(data.data.passenger.requestedBerthTypes || ["Lower"]);
          setExchangeReason(data.data.passenger.exchangeReason || "");
          setPassengerCategory(data.data.passenger.category || "GENERAL");
          setHealthCondition(data.data.passenger.healthCondition || "");
        }
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError("Failed to fetch PNR reservation data");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitPreferences = async (e) => {
    e.preventDefault();
    if (!passengerData?.passenger?.pnr) return;

    try {
      setLoading(true);
      const res = await fetch('/api/exchange/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pnr: passengerData.passenger.pnr,
          requestedBerthTypes: selectedBerthTypes,
          reason: exchangeReason,
          category: passengerCategory,
          healthCondition
        })
      });
      const data = await res.json();
      if (data.success) {
        setSubmissionSuccess("Berth preferences queued in Graph Matching Engine! Checking candidate cycles...");
        handleLookup(passengerData.passenger.pnr);
      }
    } catch (err) {
      setError("Failed to submit preferences");
    } finally {
      setLoading(false);
    }
  };

  const toggleBerthType = (type) => {
    if (selectedBerthTypes.includes(type)) {
      if (selectedBerthTypes.length > 1) {
        setSelectedBerthTypes(selectedBerthTypes.filter(t => t !== type));
      }
    } else {
      setSelectedBerthTypes([...selectedBerthTypes, type]);
    }
  };

  return (
    <div className="space-y-8 py-2">
      {/* Stage Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
          <Compass className="w-4 h-4" /> Stage 1 & 2 • Input & Validation Portal
        </div>
        <h2 className="text-2xl font-extrabold text-white mt-1">
          PNR Journey & Passenger Portal
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Stage 1 – Input PNR ➔ Stage 2 – Validate Station Overlaps ➔ Configure In-Transit Berth Preferences
        </p>

        {/* 5-Stage Visual Workflow Tracker */}
        <div className="mt-6 pt-6 border-t border-slate-800 grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { num: "STAGE 1", name: "INPUT PNR", active: true, done: Boolean(passengerData) },
            { num: "STAGE 2", name: "VALIDATE", active: Boolean(passengerData), done: Boolean(passengerData) },
            { num: "STAGE 3", name: "GRAPH MATCH", active: Boolean(passengerData?.activeCycle), done: Boolean(passengerData?.activeCycle) },
            { num: "STAGE 4", name: "COORDINATE", active: Boolean(passengerData?.activeCycle), done: false },
            { num: "STAGE 5", name: "CONFIRM PASS", active: Boolean(passengerData?.consentPass), done: Boolean(passengerData?.consentPass) },
          ].map((s) => (
            <div 
              key={s.num} 
              className={`p-3 rounded-xl border text-center transition ${
                s.done 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' 
                  : s.active 
                    ? 'bg-sky-500/10 border-sky-500/30 text-sky-300' 
                    : 'bg-slate-950 border-slate-800 text-slate-500'
              }`}
            >
              <span className="font-mono text-[10px] font-bold block">{s.num}</span>
              <span className="text-xs font-bold block mt-0.5">{s.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* PNR Search & Demo Presets */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Search Box (7 Cols) */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="font-bold text-white text-base">Enter 10-Digit Passenger Name Record (PNR)</h3>
          
          <div className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={inputPnr}
                onChange={(e) => setInputPnr(e.target.value)}
                placeholder="Enter 10-digit Indian Railways PNR (e.g. 2849182371)"
                maxLength={10}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white font-mono text-base placeholder:text-slate-600 focus:outline-none focus:border-emerald-500 transition"
              />
            </div>
            <button
              onClick={() => handleLookup()}
              disabled={loading || !inputPnr}
              className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 transition flex items-center gap-2 disabled:opacity-50"
            >
              {loading ? <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" /> : <Search className="w-4 h-4" />}
              Fetch Journey
            </button>
          </div>

          {error && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {submissionSuccess && (
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{submissionSuccess}</span>
            </div>
          )}

          {/* Quick Demo Presets */}
          <div className="pt-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
              Or Test Instant Scenarios (1-Click Presets):
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {demoPresets.map((preset) => (
                <button
                  key={preset.pnr}
                  onClick={() => handleLookup(preset.pnr)}
                  className="text-left p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 hover:bg-slate-950 transition flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-bold text-white text-xs">{preset.name}</span>
                    <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {preset.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">{preset.desc}</p>
                  <span className="font-mono text-[10px] text-slate-500 mt-1">PNR: {preset.pnr}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Stage 2 Validation Overview (5 Cols) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="font-bold text-white text-base">Stage 2: Validation Rule Engine</h3>
          <p className="text-xs text-slate-400">
            SmartBerth applies multi-level safety checks before any candidate match is displayed to travelers:
          </p>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="flex items-center gap-2 font-bold text-emerald-400">
                <CheckCircle2 className="w-4 h-4" /> Journey Segment Feasibility
              </div>
              <p className="text-slate-400">
                Checks overlapping station indices to ensure neither passenger is ejected prematurely or leaves an empty berth conflict.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="flex items-center gap-2 font-bold text-sky-400">
                <ShieldCheck className="w-4 h-4" /> In-Transit Masked Privacy
              </div>
              <p className="text-slate-400">
                Phone numbers, PNRs, and exact full names remain strictly masked until formal digital consent is ratified.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="flex items-center gap-2 font-bold text-amber-400">
                <Sparkles className="w-4 h-4" /> Weighted Priority Score
              </div>
              <p className="text-slate-400">
                Prioritizes senior citizens (age 60+), medical recovery, and families separated across coach compartments.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Loaded Passenger Journey & Berth Preference Editor */}
      {passengerData?.passenger && (
        <div className="space-y-6">
          {/* Journey Information Card */}
          <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-6 shadow-xl space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                    PNR: {passengerData.passenger.pnr}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                    Status: CONFIRMED
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mt-1">
                  {passengerData.passenger.name} ({passengerData.passenger.age}y, {passengerData.passenger.gender})
                </h3>
              </div>

              {/* Current Berth Badge */}
              <div className="flex items-center gap-3 bg-slate-950 px-4 py-3 rounded-2xl border border-slate-800">
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Current Berth</span>
                  <span className="text-base font-extrabold text-white">
                    Coach {passengerData.passenger.coach} • Berth {passengerData.passenger.berthNumber}
                  </span>
                </div>
                <span className="px-3 py-1 rounded-xl text-xs font-extrabold bg-purple-500/20 text-purple-300 border border-purple-500/40">
                  {passengerData.passenger.berthType}
                </span>
              </div>
            </div>

            {/* Train Route Visual Station Line */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>Train {passengerData.train?.trainNumber} • {passengerData.train?.trainName}</span>
                <span>AC 3-Tier Class</span>
              </div>

              {/* Stations Track */}
              <div className="flex items-center justify-between gap-2 overflow-x-auto py-2">
                {passengerData.train?.stations?.map((stn, idx) => {
                  const isBoarding = stn.code === passengerData.passenger.boardingStation?.code;
                  const isDeboarding = stn.code === passengerData.passenger.deboardingStation?.code;
                  const isBetween = 
                    stn.index >= passengerData.passenger.boardingStation?.index &&
                    stn.index <= passengerData.passenger.deboardingStation?.index;

                  return (
                    <div key={stn.code} className="flex flex-col items-center min-w-[80px] text-center">
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition ${
                        isBoarding || isDeboarding
                          ? 'border-emerald-400 bg-emerald-500 ring-4 ring-emerald-500/20'
                          : isBetween
                            ? 'border-sky-400 bg-sky-950'
                            : 'border-slate-700 bg-slate-900'
                      }`}>
                        {(isBoarding || isDeboarding) && <span className="w-1.5 h-1.5 bg-slate-950 rounded-full" />}
                      </div>
                      <span className={`text-xs font-bold font-mono mt-1 ${isBoarding || isDeboarding ? 'text-emerald-400' : 'text-slate-400'}`}>
                        {stn.code}
                      </span>
                      <span className="text-[10px] text-slate-500 truncate max-w-[80px]">{stn.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Form: Select Desired Berth & Submit In-Transit Request */}
          <form onSubmit={handleSubmitPreferences} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
            <div>
              <h3 className="font-bold text-white text-lg">Configure Berth Exchange Preferences</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Select your desired berth types and health/accessibility considerations to optimize graph matching priority.
              </p>
            </div>

            {/* Berth Type Checkbox Buttons */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                Desired Berth Types (Select all acceptable alternatives):
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {[
                  { id: "Lower", label: "Lower Berth (LB)", desc: "Floor accessibility", color: "emerald" },
                  { id: "Middle", label: "Middle Berth (MB)", desc: "Quiet night sleep", color: "sky" },
                  { id: "Upper", label: "Upper Berth (UB)", desc: "Daytime work / privacy", color: "purple" },
                  { id: "Side Lower", label: "Side Lower (SL)", desc: "Window view & table", color: "amber" },
                  { id: "Side Upper", label: "Side Upper (SU)", desc: "Overhead privacy", color: "pink" }
                ].map((item) => {
                  const isChecked = selectedBerthTypes.includes(item.id);
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => toggleBerthType(item.id)}
                      className={`p-3 rounded-xl border text-left transition duration-200 flex flex-col justify-between ${
                        isChecked 
                          ? 'bg-emerald-500/20 border-emerald-500 text-white shadow-md' 
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="font-bold text-xs">{item.id}</span>
                        {isChecked && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                      </div>
                      <span className="text-[10px] text-slate-400 mt-1">{item.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category & Health Condition */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                  Passenger Category / Priority Tier:
                </label>
                <select
                  value={passengerCategory}
                  onChange={(e) => setPassengerCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-xs focus:outline-none focus:border-emerald-500"
                >
                  <option value="SENIOR_CITIZEN">Senior Citizen (Age 60+) — High Priority (+50 pts)</option>
                  <option value="MEDICAL_ASSISTANCE">Medical Condition / Mobility Impairment (+60 pts)</option>
                  <option value="FAMILY_WITH_INFANT">Traveling with Infant / Toddler (+40 pts)</option>
                  <option value="FAMILY_SEPARATION">Family Split Across Different Coaches (+40 pts)</option>
                  <option value="GENERAL">General Convenience / Travel Preference (+10 pts)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                  Medical or Special Condition Note:
                </label>
                <input
                  type="text"
                  value={healthCondition}
                  onChange={(e) => setHealthCondition(e.target.value)}
                  placeholder="e.g. Knee osteoarthritis, difficulty climbing coach ladder"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Reason */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                Exchange Motivation / Reason for TTE Verification:
              </label>
              <textarea
                value={exchangeReason}
                onChange={(e) => setExchangeReason(e.target.value)}
                rows={2}
                placeholder="State your reason for exchange request..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-500/20 transition flex items-center gap-2"
              >
                <Send className="w-4 h-4" /> Save & Queue in Graph Matching Engine
              </button>

              <button
                type="button"
                onClick={() => onNavigateTab('graph')}
                className="text-xs font-bold text-sky-400 hover:text-sky-300 flex items-center gap-1"
              >
                View Live Directed Graph Matches <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
