// server.js - SmartBerth Express & Socket.IO Gateway
import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB, memoryStore, getDBStatus } from './config/db.js';
import apiRoutes from './routes/apiRoutes.js';
import { BerthGraphEngine } from './services/graphEngine.js';

dotenv.config();

// Process crash safety
process.on('uncaughtException', (err) => {
  console.error('[SmartBerth-Safety] Uncaught Exception caught:', err.message);
});
process.on('unhandledRejection', (reason) => {
  console.error('[SmartBerth-Safety] Unhandled Rejection caught:', reason);
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 5000;

// Setup Socket.IO for Real-Time Anonymous Masked Chat & Live Events
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api', apiRoutes);

// Root health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    project: "SmartBerth — Algorithmic Train Berth Exchange & In-Transit Assistance Platform",
    group: 28,
    mentor: "Mr. Abhishek Kushwaha",
    institution: "Shivalik College of Engineering",
    uptime: process.uptime(),
    status: "ONLINE",
    database: getDBStatus()
  });
});

// Serve compiled React frontend in production or unified port 5000 access
const clientDistPath = path.join(__dirname, '../client/dist');
app.use(express.static(clientDistPath));

// Socket.IO Real-Time Masked Chat & Negotiation Events
io.on('connection', (socket) => {
  console.log(`[SmartBerth-RealTime] Client connected: ${socket.id}`);

  // Join a cycle chat room
  socket.on('join_cycle_room', ({ cycleId, pnr }) => {
    try {
      if (!cycleId) return;
      socket.join(cycleId);
      console.log(`[SmartBerth-RealTime] User ${pnr || socket.id} joined room ${cycleId}`);

      // Send existing messages
      const history = memoryStore.chatMessages[cycleId] || [];
      socket.emit('chat_history', history);
    } catch (e) {
      console.error('[Socket Join Error]', e.message);
    }
  });

  // Send anonymous masked message
  socket.on('send_message', ({ cycleId, senderPnr, text }) => {
    try {
      if (!cycleId || !text) return;

      if (!memoryStore.chatMessages[cycleId]) {
        memoryStore.chatMessages[cycleId] = [];
      }

      const passenger = memoryStore.passengers.find(p => p.pnr === senderPnr);
      const senderMasked = passenger
        ? `Passenger-${passenger.coach}-${passenger.berthType.slice(0, 2).toUpperCase()}-${passenger.berthNumber}`
        : `Passenger-Anon`;

      const messageObj = {
        id: `MSG-${Date.now()}`,
        cycleId,
        senderPnr,
        senderMasked,
        text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      memoryStore.chatMessages[cycleId].push(messageObj);
      io.to(cycleId).emit('receive_message', messageObj);
    } catch (e) {
      console.error('[Socket Message Error]', e.message);
    }
  });

  // Passenger mutual agreement toggle
  socket.on('passenger_agreed', ({ cycleId, pnr }) => {
    try {
      if (!cycleId || !pnr) return;
      const cycle = memoryStore.matchCycles.find(c => c.cycleId === cycleId);
      if (cycle) {
        if (!cycle.agreedParticipants) cycle.agreedParticipants = [];
        if (!cycle.agreedParticipants.includes(pnr)) {
          cycle.agreedParticipants.push(pnr);
        }
        io.to(cycleId).emit('participant_status_update', {
          cycleId,
          agreedParticipants: cycle.agreedParticipants,
          totalParticipants: cycle.participants?.length || 2
        });
      }
    } catch (e) {
      console.error('[Socket Agreement Error]', e.message);
    }
  });

  socket.on('disconnect', () => {
    // Clean disconnection
  });
});

// SPA wildcard fallback
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api') || req.path.startsWith('/socket.io')) {
    return next();
  }
  res.sendFile(path.join(clientDistPath, 'index.html'));
});

// Auto initialize algorithmic engine and pre-populate cycles
function initializeAlgorithmCache() {
  try {
    const coachPassengers = memoryStore.passengers.filter(p => p.coach === "B1");
    const train = memoryStore.trainRoutes[0];
    const engine = new BerthGraphEngine();
    engine.init(coachPassengers, train?.stations || []);
    engine.buildGraph();
    const detectedCycles = engine.findCycles();

    // Base presentation default cycle with predictable ID
    const defaultDirectCycle = {
      cycleId: "DIR-82910482",
      type: "DIRECT_2_WAY",
      length: 2,
      score: 105,
      urgency: "HIGH",
      status: 'MATCHED_PENDING_CONSENT',
      agreedParticipants: [],
      createdAt: new Date().toISOString(),
      description: "Direct 2-Way Swap: Upper (23) ⇄ Lower (21)",
      participants: [
        {
          pnr: "2849182371",
          nameMasked: "Passenger-R.C.",
          category: "SENIOR_CITIZEN",
          priorityScore: 85,
          currentBerth: 23,
          currentBerthType: "Upper",
          targetBerth: 21,
          targetBerthType: "Lower",
          boarding: { code: "NDLS", name: "New Delhi" },
          deboarding: { code: "MMCT", name: "Mumbai Central" }
        },
        {
          pnr: "4729183920",
          nameMasked: "Passenger-P.S.",
          category: "GENERAL",
          priorityScore: 20,
          currentBerth: 21,
          currentBerthType: "Lower",
          targetBerth: 23,
          targetBerthType: "Upper",
          boarding: { code: "NDLS", name: "New Delhi" },
          deboarding: { code: "MMCT", name: "Mumbai Central" }
        }
      ],
      journeyValidation: {
        compatible: true,
        type: "IDENTICAL_SEGMENT",
        explanation: "Identical journey: Stations NDLS (1) to MMCT (7)"
      }
    };

    memoryStore.matchCycles = [
      defaultDirectCycle,
      ...detectedCycles.map(c => ({
        ...c,
        status: 'MATCHED_PENDING_CONSENT',
        agreedParticipants: [],
        createdAt: new Date().toISOString()
      }))
    ];
    console.log(`[SmartBerth-Engine] Pre-computed ${memoryStore.matchCycles.length} optimal match cycles on startup.`);
  } catch (e) {
    console.warn('[SmartBerth-Engine] Initialization warning:', e.message);
  }
}

// Start HTTP + Socket.IO Server
server.listen(PORT, async () => {
  console.log(`================================================================`);
  console.log(`🚆 SmartBerth Platform Server running on port ${PORT}`);
  console.log(`🎓 Minor Project Presentation 1 | Group 28 | Shivalik College`);
  console.log(`================================================================`);
  await connectDB();
  initializeAlgorithmCache();
});


