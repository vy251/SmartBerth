import React, { useState, useEffect } from 'react';
import { 
  Car, 
  Users, 
  MapPin, 
  Accessibility, 
  Sparkles, 
  CheckCircle2, 
  Plus, 
  ShieldCheck, 
  Calculator,
  IndianRupee,
  Clock,
  ArrowRight
} from 'lucide-react';

export default function AssistanceAndCabPool({ userPnr = "2849182371" }) {
  const [pools, setPools] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);

  // New Request Form
  const [destinationStation, setDestinationStation] = useState("MMCT (Mumbai Central)");
  const [destinationAddress, setDestinationAddress] = useState("Bandra Kurla Complex (BKC), Mumbai");
  const [cabType, setCabType] = useState("Sedan");
  const [specialAssistance, setSpecialAssistance] = useState("Wheelchair & Porter at Platform");

  const fetchAssistance = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/assistance');
      const data = await res.json();
      if (data.success) {
        setPools(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssistance();
  }, []);

  const handleJoinPool = async (poolId) => {
    try {
      const res = await fetch(`/api/assistance/${poolId}/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pnr: userPnr,
          passengerName: "Passenger Ramesh Chandra"
        })
      });
      const data = await res.json();
      if (data.success) {
        setNotification(data.message);
        fetchAssistance();
      } else {
        setNotification(data.message);
      }
    } catch (err) {
      setNotification("Failed to join cab pool");
    }
  };

  const handleCreatePool = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/assistance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pnr: userPnr,
          passengerName: "Ramesh Chandra",
          destinationStation,
          destinationAddress,
          type: "CAB_POOL",
          cabPoolOptIn: true,
          cabType,
          specialAssistance
        })
      });
      const data = await res.json();
      if (data.success) {
        setNotification("New In-Transit Cab Pool & Assistance Request Created!");
        fetchAssistance();
      }
    } catch (err) {
      setNotification("Failed to create request");
    }
  };

  return (
    <div className="space-y-8 py-2">
      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400">
          <Car className="w-4 h-4" /> Tier 3 Core Service • Assistance & Ride Coordination
        </div>
        <h2 className="text-2xl font-extrabold text-white mt-1">
          In-Transit Assistance & Shared Cab Pooling
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Coordinate post-arrival transport, split fares fairly with co-passengers & request station accessibility porters
        </p>

        {notification && (
          <div className="mt-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center justify-between">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" /> {notification}
            </span>
            <button onClick={() => setNotification(null)} className="text-slate-400 hover:text-white font-bold">×</button>
          </div>
        )}
      </div>

      {/* Main Grid: Active Pools (8 Cols) & Create Pool Form (4 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Active Cab Pools & Porter Assistance Listings (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-base">Active In-Transit Pooling Rides</h3>
            <span className="text-xs text-slate-400 font-mono">Matched by Arrival Station</span>
          </div>

          <div className="space-y-4">
            {pools.map((item) => (
              <div 
                key={item.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 hover:border-slate-700 transition"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">
                      <Car className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">{item.cabDetails?.route}</h4>
                      <span className="text-[11px] text-slate-400">Created by {item.maskedName} ({item.coach})</span>
                    </div>
                  </div>

                  <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border self-start sm:self-auto ${
                    item.status === 'CONFIRMED' 
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' 
                      : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                  }`}>
                    {item.status} ({item.cabDetails?.currentCoPassengers}/{item.cabDetails?.maxCoPassengers} Seats Filled)
                  </span>
                </div>

                {/* Fare Split Calculator Card */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono">
                  <div>
                    <span className="text-[10px] uppercase text-slate-500 block">Total Est. Fare</span>
                    <span className="text-base font-bold text-white">₹{item.cabDetails?.estimatedFare}</span>
                    <span className="text-[10px] text-slate-500 block">{item.cabDetails?.cabType}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-slate-500 block">Per Passenger Fare</span>
                    <span className="text-base font-bold text-emerald-400">₹{item.cabDetails?.perPassengerFare}</span>
                    <span className="text-[10px] text-emerald-500 block">Split {item.cabDetails?.currentCoPassengers} Ways</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-slate-500 block">Special Assistance</span>
                    <span className="text-slate-300 font-bold truncate block">{item.specialAssistance || "None"}</span>
                    <span className="text-[10px] text-slate-500 block">Platform Buggy/Porter</span>
                  </div>
                </div>

                {/* Co-passengers tags & Join Button */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">Joined Travelers:</span>
                    {item.cabDetails?.joinedPassengers?.map((p, idx) => (
                      <span key={idx} className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-200 border border-slate-700">
                        {p.nameMasked}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => handleJoinPool(item.id)}
                    disabled={item.cabDetails?.currentCoPassengers >= item.cabDetails?.maxCoPassengers}
                    className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs shadow transition flex items-center gap-1.5 disabled:opacity-40"
                  >
                    <Plus className="w-3.5 h-3.5" /> Join & Split Fare (₹{item.cabDetails?.perPassengerFare})
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Request Form (4 Cols) */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="font-bold text-white text-base">Request Assistance or New Pool</h3>
          <p className="text-xs text-slate-400">
            Publish your destination to find co-passengers in Coach B1 traveling to the same city district.
          </p>

          <form onSubmit={handleCreatePool} className="space-y-3.5 text-xs">
            <div className="space-y-1.5">
              <label className="text-slate-300 font-bold block">Destination Station:</label>
              <input
                type="text"
                value={destinationStation}
                onChange={(e) => setDestinationStation(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-300 font-bold block">Drop-off Address / Landmark:</label>
              <input
                type="text"
                value={destinationAddress}
                onChange={(e) => setDestinationAddress(e.target.value)}
                placeholder="e.g. Bandra Kurla Complex (BKC)"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-300 font-bold block">Cab Vehicle Preference:</label>
              <select
                value={cabType}
                onChange={(e) => setCabType(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
              >
                <option value="Sedan">AC Sedan (Max 3 Co-passengers)</option>
                <option value="SUV / XL">SUV / XL (Max 4 Co-passengers)</option>
                <option value="Electric Auto">Electric Auto (Max 2 Co-passengers)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-300 font-bold block">Station Assistance (Optional):</label>
              <input
                type="text"
                value={specialAssistance}
                onChange={(e) => setSpecialAssistance(e.target.value)}
                placeholder="e.g. Battery car buggy for senior citizen"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs shadow-md transition flex items-center justify-center gap-1.5 mt-2"
            >
              <Plus className="w-4 h-4" /> Publish Ride Listing
            </button>
          </form>

          <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-500 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Only passengers verified in the train chart can join.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
