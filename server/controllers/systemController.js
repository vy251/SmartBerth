// systemController.js - Complete Project Presentation Data, System Specs & Seed Reset
import { memoryStore, getDBStatus } from '../config/db.js';
import { initialPassengers, initialAssistanceRequests, generateCoachBerths, trainRoutes } from '../data/seedData.js';

export const getProjectPresentationData = async (req, res) => {
  try {
    const projectInfo = {
      title: "SmartBerth — Algorithmic Train Berth Exchange & In-Transit Assistance Platform",
      subtitle: "Minor Project – 1st Presentation | Department of Computer Science & Engineering, Shivalik College of Engineering",
      groupNumber: 28,
      projectDomain: "Web Technologies, Graph Algorithms & Intelligent Travel Systems",
      coreConcept: "Passenger ➔ Train Coach ➔ Berth Exchange ➔ Smart Matching",
      projectGuide: {
        name: "Mr. Abhishek Kushwaha",
        designation: "Assistant Professor",
        department: "Department of Computer Science & Engineering"
      },
      teamMembers: [
        { name: "Vikky Kumar Gupta", roll: "4th Year B.Tech CSE", role: "Full-Stack & Graph Algorithm Design" },
        { name: "Vishal Yadav", roll: "4th Year B.Tech CSE", role: "Frontend UI/UX & 2D Coach Visualizer" },
        { name: "Triyan Gupta", roll: "4th Year B.Tech CSE", role: "Backend API Gateway & Socket.IO Services" },
        { name: "Vivek Yadav", roll: "4th Year B.Tech CSE", role: "Database Engineering & Verification Protocols" }
      ],
      challenges: [
        {
          id: "CHAL-01",
          title: "Family Separation",
          icon: "Users",
          description: "Automated reservation algorithms frequently distribute family members across separate coaches or distant compartments, causing anxiety especially when traveling with children or seniors."
        },
        {
          id: "CHAL-02",
          title: "Physical Accessibility & Inconvenient Berths",
          icon: "Accessibility",
          description: "Senior citizens, surgical patients, and passengers with mobility constraints often get allocated upper or middle berths without in-transit adaptability or dynamic reassignment."
        },
        {
          id: "CHAL-03",
          title: "Friction in Manual Coordination",
          icon: "MessageSquareWarning",
          description: "Passengers rely on awkward, direct verbal negotiations in crowded coaches, leading to privacy concerns, language barriers, and high refusal rates."
        },
        {
          id: "CHAL-04",
          title: "Multi-Party Exchange Failure",
          icon: "Repeat",
          description: "Direct 1-to-1 exchanges cannot resolve scenarios requiring 3-way or multi-passenger circular swaps (e.g. A wants B's, B wants C's, and C wants A's berth)."
        },
        {
          id: "CHAL-05",
          title: "Lack of In-Transit Verification",
          icon: "ShieldAlert",
          description: "Informal verbal swaps cause disputes with Travelling Ticket Examiners (TTEs) due to unrecorded seat occupancy changes and lack of official audit trails."
        }
      ],
      objectives: [
        {
          id: "OBJ-01",
          title: "Objective 1 – Interactive Coach Visualizer",
          details: "Render an intuitive 2D train coach layout (Lower, Middle, Upper, Side Lower, Side Upper) for visual preference selection and real-time berth status."
        },
        {
          id: "OBJ-02",
          title: "Objective 2 – Graph Matching Engine",
          details: "Implement directed graph cycle detection to discover both direct 2-way swaps (A ⇄ B) and complex 3-way circular exchanges (A ➔ B ➔ C ➔ A)."
        },
        {
          id: "OBJ-03",
          title: "Objective 3 – Journey-Segment Feasibility",
          details: "Validate station overlaps (boarding and deboarding) so proposed seat exchanges remain valid across shared journey legs without berth collision."
        },
        {
          id: "OBJ-04",
          title: "Objective 4 – Digital Consent & TTE Pass",
          details: "Provide masked in-app chat for mutual consent and generate a verifiable digital pass with QR code for seamless railway verification."
        }
      ],
      summaryStatement: "SmartBerth provides an algorithmic in-transit platform to automate feasible, preference-driven berth exchanges through graph modeling and journey validation.",
      algorithmPipeline: [
        { step: 1, name: "Preference Collection", desc: "Collects desired berth types, accessibility priorities, and passenger constraints." },
        { step: 2, name: "Graph Construction", desc: "Each passenger is a node. Directed edge A ➔ B indicates passenger A desires passenger B's berth." },
        { step: 3, name: "Journey Filtering", desc: "Validates station overlaps (boarding & deboarding) so proposed exchanges remain legally and physically valid across shared legs." },
        { step: 4, name: "Cycle Detection", desc: "Discovers 2-way direct cycles (A ⇄ B) and 3-way circular cycles (A ➔ B ➔ C ➔ A) using graph traversal." },
        { step: 5, name: "Priority Selection", desc: "Applies priority scoring (High: Senior Citizen, Medical, Accessibility, Family; Normal: General) to order match candidates." },
        { step: 6, name: "Candidate Exchange", desc: "Triggers candidate match, spawns anonymous chat room, and solicits digital consent." }
      ],
      fourTierArchitecture: {
        tier1: {
          name: "Tier 1: Client Tier",
          components: ["Passenger Web & PWA Portal", "Interactive 2D Coach Map", "TTE Verification Scanner", "HTTPS / WSS Communication"]
        },
        tier2: {
          name: "Tier 2: API & Security Layer",
          components: ["Express API Gateway", "Rate Limiting & CORS Shield", "Masked Passenger & PNR Protection", "JWT Session Management"]
        },
        tier3: {
          name: "Tier 3: Core Application Services",
          services: [
            { name: "Seat Exchange Engine", sub: ["Journey Compatibility Filter", "Graph Construction", "Cycle Detection (2-Way & 3-Way)", "Priority Matching"] },
            { name: "Assistance & Ride Coordination", sub: ["Destination Station Matching", "Optional Cab Pooling", "Fair Fare Split Calculator", "Platform Porter Support"] },
            { name: "Real-Time & Compliance", sub: ["Anonymous Chat Service", "WebSocket Communication", "Digital Consent Document", "QR Code Verification Engine"] }
          ]
        },
        tier4: {
          name: "Tier 4: Data & Integration Tier",
          components: ["MongoDB Database (Trip, PNR, Match Records & Passes)", "In-Memory Live Coach State Cache", "Railway Data Interface (Mock PNR & Route Specs)"]
        }
      },
      twelveWeekRoadmap: [
        { phase: "Phase 1", weeks: "Weeks 1–3", title: "Requirement Analysis & Prototype", tasks: ["Requirement Analysis & SRS documentation", "UI/UX wireframing with Tailwind CSS", "Interactive 2D Coach Visualizer prototype", "Mock Journey & PNR Dataset formulation"], status: "Completed" },
        { phase: "Phase 2", weeks: "Weeks 4–6", title: "Graph Matching & Algorithm Core", tasks: ["Directed graph modeling & adjacency structures", "Cycle detection (Tarjan / DFS for 2-way and 3-way)", "Journey segment feasibility matrix & overlap validation", "Priority scoring logic for senior citizens & medical needs"], status: "Completed" },
        { phase: "Phase 3", weeks: "Weeks 7–9", title: "Real-Time & Digital Verification", tasks: ["Real-time Socket.IO masked chat implementation", "Digital consent document generation engine", "Verifiable QR code cryptographic payload & TTE portal", "Optional In-Transit Assistance & Cab Pooling module"], status: "Completed" },
        { phase: "Phase 4", weeks: "Weeks 10–12", title: "Integration, Testing & Viva Prep", tasks: ["End-to-end integration testing", "Algorithmic cycle performance evaluation & edge cases", "UI/UX polish and responsiveness testing", "Final Viva & Minor Project Presentation readiness"], status: "Active" }
      ],
      expectedOutcomes: [
        "Interactive Coach Visualization: Visual berth selection and real-time coach representation.",
        "Algorithmic Exchange Matching: Automated identification of 2-way direct and 3-way circular exchanges.",
        "Journey-Aware Validation: Guarantees zero incompatible berth collisions using station segment overlap checks.",
        "Anonymous Coordination: In-app real-time communication without exposing personal telephone numbers or PNRs.",
        "Digital Consent & Verification: Structured digital consent pass with tamper-evident QR verification for TTE inspection."
      ],
      conclusion: "A journey-aware, consent-based berth exchange system helps passengers swap berths safely, anonymously and efficiently.",
      futureScope: [
        "Direct Indian Railways API Integration (CRIS / IRCTC live PNR stream)",
        "Advanced Multi-Coach & Inter-Train Preference Optimization",
        "AI-Powered Accessibility Assistance & Predictive Porter Scheduling",
        "Large-Scale Performance Evaluation on high-density transit corridors"
      ]
    };

    res.json({ success: true, data: projectInfo, systemStatus: getDBStatus() });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const resetToSeedData = async (req, res) => {
  try {
    memoryStore.passengers = JSON.parse(JSON.stringify(initialPassengers));
    memoryStore.trainRoutes = JSON.parse(JSON.stringify(trainRoutes));
    memoryStore.coachBerths = { "B1": generateCoachBerths("B1") };
    memoryStore.exchangeRequests = [];
    memoryStore.matchCycles = [];
    memoryStore.consentPasses = [];
    memoryStore.chatMessages = {};
    memoryStore.assistanceRequests = JSON.parse(JSON.stringify(initialAssistanceRequests));

    memoryStore.passengers.forEach(p => {
      const berth = memoryStore.coachBerths["B1"]?.find(b => b.berthNumber === p.berthNumber);
      if (berth) {
        berth.passengerPnr = p.pnr;
        berth.passenger = {
          name: p.name,
          age: p.age,
          gender: p.gender,
          category: p.category,
          priorityCategory: p.priorityCategory,
          priorityScore: p.priorityScore,
          requestedBerthTypes: p.requestedBerthTypes,
          exchangeReason: p.exchangeReason
        };
      }
    });

    res.json({
      success: true,
      message: "Database and In-Memory State successfully reset to presentation benchmark seed dataset."
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
