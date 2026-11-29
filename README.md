# SmartBerth — Algorithmic Train Berth Exchange & In-Transit Assistance Platform
> **Minor Project – 1st Presentation | Department of Computer Science & Engineering, Shivalik College of Engineering**  
> **Project Domain:** Web Technologies, Graph Algorithms & Intelligent Travel Systems  
> **Group Number:** 28  
> **Project Guide / Mentor:** Mr. Abhishek Kushwaha, Assistant Professor, Department of CSE  
> **Team Members (4th Year B.Tech CSE):**  
> 1. Vikky Kumar Gupta  
> 2. Vishal Yadav  
> 3. Triyan Gupta  
> 4. Vivek Yadav  

---

## 📌 Executive Summary
**"SmartBerth provides an algorithmic in-transit platform to automate feasible, preference-driven berth exchanges through graph modeling and journey validation."**

Automated railway reservation algorithms (e.g. IRCTC) frequently cause:
- **Family Separation:** Distributing family members across separate coaches.
- **Physical Accessibility & Inconvenient Berths:** Allocating upper/middle berths to senior citizens and mobility-impaired patients without dynamic in-transit reallocation.
- **Friction in Manual Coordination:** Awkward, direct verbal negotiations leading to privacy concerns and high refusal rates.
- **Multi-Party Exchange Failure:** Inability of direct 1-to-1 trades to resolve 3-way or multi-passenger circular swaps.
- **Lack of In-Transit Verification:** Disputes with Travelling Ticket Examiners (TTEs) due to unrecorded seat occupancy changes.

SmartBerth resolves these challenges by introducing a **6-stage algorithmic graph-matching engine**, an **interactive 2D coach visualizer**, **anonymous masked in-transit chat**, and a **tamper-evident digital consent pass with QR verification**.

---

## 🚀 Core Intelligence & 6-Stage Algorithm Pipeline
$$\text{Input} \longrightarrow \text{Validate} \longrightarrow \text{Match} \longrightarrow \text{Coordinate} \longrightarrow \text{Confirm}$$

1. **Preference Collection:** Collects desired berth types (Lower, Middle, Upper, Side Lower, Side Upper), priority conditions, and journey constraints.
2. **Graph Construction:** Each passenger is a node $u \in V$. Directed edge $A \to B$ indicates passenger $A$ desires passenger $B$'s allocated berth.
3. **Journey Filtering:** Validates station overlaps (Boarding and Deboarding) across shared train legs so proposed seat exchanges remain valid without berth collisions.
4. **Cycle Detection:** Identifies:
   - **Direct 2-Way Exchanges ($A \rightleftarrows B$):** Direct reciprocal preference swap.
   - **Circular 3-Way Exchanges ($A \to B \to C \to A$):** Multi-party closed cycles resolving deadlocks where no direct pairwise trade exists.
5. **Priority Selection:** Orders match candidates using weighted priority heuristics:
   - **High Priority (+50 to +70 pts):** Senior Citizens (60+), Medical/Mobility, Infant, Family Split.
   - **Normal Priority (+10 pts):** General convenience.
6. **Candidate Exchange Trigger:** Initiates anonymous masked chat and solicitations for digital consent.

---

## 🏛️ Proposed 4-Tier System Architecture
- **Tier 1 (Client Tier):** Passenger Web/PWA, Interactive 2D Coach Map, TTE Verification Interface connected via HTTPS / Secure WebSocket.
- **Tier 2 (API & Security Layer):** API Gateway, Rate Limiting, Session Authentication, and Masked Passenger/PNR Information.
- **Tier 3 (Core Application Services):**
  - **Seat Exchange Engine:** Journey Compatibility Filter, Graph Construction, Cycle Detection, Priority Matching.
  - **Assistance & Ride Coordination:** Destination Matching, Optional Cab Pooling, Fare Split Calculator.
  - **Real-Time & Compliance:** Anonymous Chat, WebSocket Communication, Digital Consent Document, QR Verification.
- **Tier 4 (Data & Integration):** MongoDB (Trip, PNR, Match Records & Passes), In-Memory Live Coach State Cache, and Railway Data Interface.

---

## 🛠️ Technology Stack
- **Frontend:** React.js, Tailwind CSS, Lucide React, Canvas / SVG Graph Visualizer, HTML5 QR Code.
- **Backend:** Node.js, Express.js, Socket.IO (Real-Time masked chat).
- **Database:** MongoDB & Mongoose (with dual-mode high-fidelity in-memory reactive fallback).
- **Verification:** Cryptographic QR payload, TTE Inspection Portal.

---

## 💻 How to Run SmartBerth

### Prerequisites
- Node.js (v18+)
- npm (v9+)
- (Optional) MongoDB running on `localhost:27017` (SmartBerth automatically activates its built-in reactive In-Memory State Store if MongoDB is not locally running, guaranteeing 100% out-of-the-box reliability).

### Quick Start
```bash
# Clone and enter workspace
cd SmartBerth

# Install all dependencies (Server & Client)
npm run install:all

# Start Full Stack Server (serves both API & Frontend on unified port 5000)
npm run start:server
```
Open your browser at:
`http://localhost:5000`

### Development Mode (with Vite Hot Reloading)
```bash
# Terminal 1 - Backend API & WebSocket:
npm run start:server

# Terminal 2 - Frontend Vite Dev Server:
npm run start:client
```
Access the Vite dev server at `http://localhost:5173`.
