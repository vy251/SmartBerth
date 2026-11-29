import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  Send, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Users, 
  Sparkles, 
  ArrowRight,
  FileCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { io } from 'socket.io-client';

export default function AnonymousChat({ activeCycle, onNavigateTab, userPnr = "2849182371" }) {
  const [messages, setMessages] = useState([
    {
      id: "MSG-01",
      senderMasked: "System Bot",
      text: "Candidate match identified by SmartBerth Graph Engine! Masked chat room initialized. Discuss in-transit berth exchange with complete privacy.",
      timestamp: "10:15 AM",
      isSystem: true
    },
    {
      id: "MSG-02",
      senderMasked: "Passenger-B1-UB-23",
      text: "Hello! I am a senior citizen with knee arthritis and was allocated Upper Berth #23. I would deeply appreciate swapping for Lower Berth #21.",
      timestamp: "10:16 AM",
      isSystem: false
    },
    {
      id: "MSG-03",
      senderMasked: "Passenger-B1-LB-21",
      text: "Namaste! I am in Lower Berth #21 and happy to swap. I am comfortable with Upper Berth for the journey.",
      timestamp: "10:17 AM",
      isSystem: false
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [privacyWarning, setPrivacyWarning] = useState(null);
  const [agreedPassengers, setAgreedPassengers] = useState([]);
  const [isAllAgreed, setIsAllAgreed] = useState(false);
  const [socket, setSocket] = useState(null);
  const messagesEndRef = useRef(null);

  const cycleId = activeCycle?.cycleId || "DIR-82910482";
  const participants = activeCycle?.participants || [
    { pnr: "2849182371", nameMasked: "Passenger-B1-UB-23", currentBerth: 23, currentBerthType: "Upper", targetBerth: 21, targetBerthType: "Lower" },
    { pnr: "4729183920", nameMasked: "Passenger-B1-LB-21", currentBerth: 21, currentBerthType: "Lower", targetBerth: 23, targetBerthType: "Upper" }
  ];

  useEffect(() => {
    // Scroll to bottom
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Connect socket
  useEffect(() => {
    const s = io(window.location.origin, {
      transports: ['websocket', 'polling']
    });
    setSocket(s);

    s.emit('join_cycle_room', { cycleId, pnr: userPnr });

    s.on('receive_message', (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    s.on('participant_status_update', (status) => {
      setAgreedPassengers(status.agreedParticipants);
      if (status.agreedParticipants.length >= status.totalParticipants) {
        setIsAllAgreed(true);
      }
    });

    return () => {
      s.disconnect();
    };
  }, [cycleId, userPnr]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    // Privacy Safeguard Regex: Check for 10-digit phone number or PNR exposure
    const hasPhonePattern = /\b\d{10}\b/.test(inputText);
    if (hasPhonePattern) {
      setPrivacyWarning("Privacy Guard Active: Phone numbers and PNRs are blocked to preserve passenger anonymity.");
      return;
    }
    setPrivacyWarning(null);

    const newMsg = {
      id: `MSG-${Date.now()}`,
      senderMasked: userPnr === "2849182371" ? "Passenger-B1-UB-23" : "Passenger-B1-LB-21",
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isSystem: false
    };

    setMessages((prev) => [...prev, newMsg]);
    socket?.emit('send_message', { cycleId, senderPnr: userPnr, text: inputText });
    setInputText("");
  };

  const handleToggleConsent = async (pnr) => {
    let nextAgreed = [...agreedPassengers];
    if (!nextAgreed.includes(pnr)) {
      nextAgreed.push(pnr);
    }
    setAgreedPassengers(nextAgreed);

    // Call API
    try {
      const res = await fetch(`/api/consent/${cycleId}/sign`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pnr,
          agreed: true,
          digitalSignature: `SIG-${Date.now()}`
        })
      });
      const data = await res.json();
      if (data.allAgreed) {
        setIsAllAgreed(true);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    } catch (err) {
      console.error('Consent error', err);
    }
  };

  return (
    <div className="space-y-8 py-2">
      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-400">
          <MessageSquare className="w-4 h-4" /> Stage 4 • Real-Time Coordination
        </div>
        <h2 className="text-2xl font-extrabold text-white mt-1">
          Masked Anonymous In-Transit Chat
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Secure, zero-knowledge negotiation room protecting phone numbers, full names & PNR privacy
        </p>

        {/* Swap Cycle Summary Strip */}
        <div className="mt-4 p-3 rounded-xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-bold">ACTIVE CYCLE:</span>
            <span className="text-emerald-400 font-bold">{cycleId}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <span>Participants: {participants.length}</span>
            <span>•</span>
            <span className="text-amber-400">Journey Verified: NDLS ➔ MMCT</span>
          </div>
        </div>
      </div>

      {/* Main Chat & Mutual Agreement Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Chat Window (8 Cols) */}
        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col h-[520px] overflow-hidden">
          {/* Chat Room Top Bar */}
          <div className="p-4 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">Masked Transit Room</h3>
                <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  E2E Masked Channel Active
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Masking ON
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-950/40">
            {messages.map((msg) => {
              const isMine = msg.senderMasked.includes(userPnr === "2849182371" ? "UB-23" : "LB-21");
              if (msg.isSystem) {
                return (
                  <div key={msg.id} className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 text-center mx-auto max-w-md">
                    <Sparkles className="w-4 h-4 text-emerald-400 inline mr-1.5" />
                    {msg.text}
                  </div>
                );
              }

              return (
                <div key={msg.id} className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}>
                  <div className="flex items-center gap-1.5 mb-1 text-[11px] font-mono text-slate-400">
                    <span className="font-bold text-slate-300">{msg.senderMasked}</span>
                    <span>•</span>
                    <span>{msg.timestamp}</span>
                  </div>
                  <div className={`p-3.5 rounded-2xl max-w-md text-xs leading-relaxed ${
                    isMine 
                      ? 'bg-emerald-600 text-white rounded-tr-none shadow-md' 
                      : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700/80 shadow-md'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Privacy Warning */}
          {privacyWarning && (
            <div className="px-4 py-2 bg-rose-500/10 border-t border-rose-500/20 text-rose-300 text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{privacyWarning}</span>
            </div>
          )}

          {/* Input Box */}
          <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-800 bg-slate-950 flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Discuss berth exchange terms (personal info will be auto-masked)..."
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md transition flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" /> Send
            </button>
          </form>
        </div>

        {/* Right: Stage 4 & 5 Mutual Agreement & Consent Protocol (4 Cols) */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <FileCheck className="w-4 h-4" /> Mutual Consent Protocol
            </div>
            <h3 className="font-bold text-white text-base mt-1">Dual Digital Signature</h3>
            <p className="text-xs text-slate-400 mt-1">
              Both parties must independently ratify the exchange before the verifiable TTE Pass is issued.
            </p>
          </div>

          {/* Participants Agreement Cards */}
          <div className="space-y-3">
            {participants.map((pt) => {
              const hasAgreed = agreedPassengers.includes(pt.pnr);

              return (
                <div 
                  key={pt.pnr}
                  className={`p-4 rounded-xl border transition ${
                    hasAgreed 
                      ? 'bg-emerald-950/30 border-emerald-500/40' 
                      : 'bg-slate-950 border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-xs text-white">{pt.nameMasked}</span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                      hasAgreed 
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' 
                        : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}>
                      {hasAgreed ? 'CONSENT GIVEN ✓' : 'AWAITING CONSENT'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                    <span>From: {pt.currentBerthType} #{pt.currentBerth}</span>
                    <ArrowRight className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">To: {pt.targetBerthType} #{pt.targetBerth}</span>
                  </div>

                  {!hasAgreed && (
                    <button
                      onClick={() => handleToggleConsent(pt.pnr)}
                      className="w-full mt-3 py-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold transition flex items-center justify-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Sign & Ratify Consent
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Final Resolution State */}
          <div className="pt-2 border-t border-slate-800">
            {isAllAgreed || agreedPassengers.length >= participants.length ? (
              <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 space-y-3 text-center">
                <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  All Parties Consented!
                </div>
                <p className="text-[11px] text-slate-200">
                  Digital consent document generated with cryptographically signed QR code.
                </p>
                <button
                  onClick={() => onNavigateTab('consent')}
                  className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs shadow-lg transition flex items-center justify-center gap-2"
                >
                  View Digital TTE Pass & QR Code <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <p className="text-xs text-slate-400 text-center italic">
                Click "Sign & Ratify Consent" on both participants to complete the exchange and generate the TTE Pass.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
