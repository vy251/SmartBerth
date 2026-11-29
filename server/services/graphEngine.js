// graphEngine.js - Algorithmic Train Berth Exchange Engine
// Implements the exact 6-stage Intelligence Pipeline:
// 1. Preference Collection
// 2. Graph Construction (Node = Passenger, Edge A -> B means A desires B's berth)
// 3. Journey-Segment Feasibility (Validates station overlap: Boarding & Deboarding)
// 4. Cycle Detection (Direct 2-way swaps A ⇄ B & Circular 3-way cycles A ➔ B ➔ C ➔ A)
// 5. Priority Selection (High: Senior Citizen, Medical, Accessibility, Family; Normal: General)
// 6. Candidate Exchange Trigger

import { v4 as uuidv4 } from 'uuid';

export class BerthGraphEngine {
  constructor(passengers = []) {
    this.passengers = passengers;
    this.nodes = new Map(); // pnr -> passenger object
    this.adjacencyList = new Map(); // pnr -> array of { targetPnr, weight, reason }
    this.stationIndices = new Map();
  }

  /**
   * Stage 1: Preference Collection
   * Loads candidate passengers who have an active exchange request
   */
  init(passengers, routeStations = []) {
    this.passengers = passengers.filter(p => p.requestActive);
    this.nodes.clear();
    this.adjacencyList.clear();
    this.stationIndices.clear();

    if (routeStations && routeStations.length > 0) {
      routeStations.forEach(s => {
        this.stationIndices.set(s.code, s.index);
      });
    }

    this.passengers.forEach(p => {
      this.nodes.set(p.pnr, p);
      this.adjacencyList.set(p.pnr, []);
    });
  }

  /**
   * Stage 3: Journey-Segment Feasibility Filter
   * Checks whether Passenger A and Passenger B have compatible journey overlap.
   * If A boards at A_start and deboards at A_end, and B boards at B_start and deboards at B_end:
   * Direct Swap requires that either:
   * 1. Their journey segments are identical (A_start == B_start && A_end == B_end), OR
   * 2. The exchange does not cause a berth conflict where one departs before the other arrives or leaves an unmanaged gap.
   */
  isJourneyCompatible(pA, pB) {
    const aStart = pA.boardingStation?.index || 1;
    const aEnd = pA.deboardingStation?.index || 7;
    const bStart = pB.boardingStation?.index || 1;
    const bEnd = pB.deboardingStation?.index || 7;

    // Identical segment: 100% compatible
    if (aStart === bStart && aEnd === bEnd) {
      return {
        compatible: true,
        type: "IDENTICAL_SEGMENT",
        overlapStations: Math.abs(aEnd - aStart),
        confidence: 1.0,
        explanation: `Identical journey: Stations ${pA.boardingStation.code} (${aStart}) to ${pA.deboardingStation.code} (${aEnd})`
      };
    }

    // Concurrent overlap condition:
    // Both passengers are concurrently on the train between max(aStart, bStart) and min(aEnd, bEnd)
    const overlapStart = Math.max(aStart, bStart);
    const overlapEnd = Math.min(aEnd, bEnd);
    const overlapLength = overlapEnd - overlapStart;

    if (overlapLength > 0 && aStart === bStart && aEnd <= bEnd) {
      return {
        compatible: true,
        type: "CONCURRENT_SUBSEGMENT",
        overlapStations: overlapLength,
        confidence: 0.9,
        explanation: `Concurrent overlap from station index ${overlapStart} to ${overlapEnd}`
      };
    }

    if (overlapLength > 0) {
      return {
        compatible: true,
        type: "PARTIAL_OVERLAP",
        overlapStations: overlapLength,
        confidence: 0.75,
        explanation: `Overlapping segment between stations index ${overlapStart} and ${overlapEnd}`
      };
    }

    return {
      compatible: false,
      type: "DISJOINT_SEGMENTS",
      overlapStations: 0,
      confidence: 0.0,
      explanation: `No viable journey overlap: A (${aStart}-${aEnd}) vs B (${bStart}-${bEnd})`
    };
  }

  /**
   * Stage 2: Graph Construction
   * Edge A -> B exists if Passenger A's desired berth type matches Passenger B's current berth type
   * AND their journey segments are feasible.
   */
  buildGraph() {
    const pnrList = Array.from(this.nodes.keys());
    let edgeCount = 0;

    for (let i = 0; i < pnrList.length; i++) {
      const pnrA = pnrList[i];
      const pA = this.nodes.get(pnrA);

      for (let j = 0; j < pnrList.length; j++) {
        if (i === j) continue;
        const pnrB = pnrList[j];
        const pB = this.nodes.get(pnrB);

        // Does A want B's current berth type?
        const wantsBerth = pA.requestedBerthTypes?.some(
          bt => bt.toLowerCase() === pB.berthType.toLowerCase()
        );

        if (!wantsBerth) continue;

        // Verify Journey Feasibility
        const journeyFeasibility = this.isJourneyCompatible(pA, pB);
        if (!journeyFeasibility.compatible) continue;

        // Calculate Edge Weight / Priority Score
        const priorityWeight = (pA.priorityScore || 20) + (pB.priorityScore || 20);

        this.adjacencyList.get(pnrA).push({
          targetPnr: pnrB,
          fromBerth: pA.berthType,
          toBerth: pB.berthType,
          weight: priorityWeight,
          journeyFeasibility
        });
        edgeCount++;
      }
    }

    return {
      nodeCount: this.nodes.size,
      edgeCount
    };
  }

  /**
   * Stage 4: Cycle Detection
   * Finds:
   * - 2-Way Direct Exchanges (A -> B and B -> A)
   * - 3-Way Circular Exchanges (A -> B -> C -> A)
   */
  findCycles() {
    const cycles = [];
    const visitedDirectPairs = new Set();
    const visitedCircularSets = new Set();
    const pnrList = Array.from(this.nodes.keys());

    // 1. Detect 2-Way Direct Exchanges (A ⇄ B)
    for (const pnrA of pnrList) {
      const edgesFromA = this.adjacencyList.get(pnrA) || [];
      for (const edgeA of edgesFromA) {
        const pnrB = edgeA.targetPnr;
        const pairKey = [pnrA, pnrB].sort().join("<->");
        if (visitedDirectPairs.has(pairKey)) continue;

        // Check if B has an edge pointing back to A
        const edgesFromB = this.adjacencyList.get(pnrB) || [];
        const edgeBtoA = edgesFromB.find(e => e.targetPnr === pnrA);

        if (edgeBtoA) {
          visitedDirectPairs.add(pairKey);
          const pA = this.nodes.get(pnrA);
          const pB = this.nodes.get(pnrB);

          const cycleScore = this.calculateCyclePriority([pA, pB]);

          cycles.push({
            cycleId: `DIR-${uuidv4().substring(0, 8)}`,
            type: "DIRECT_2_WAY",
            length: 2,
            score: cycleScore.totalScore,
            urgency: cycleScore.urgencyLevel,
            participants: [
              {
                pnr: pA.pnr,
                nameMasked: this.maskName(pA.name),
                category: pA.category,
                priorityScore: pA.priorityScore,
                currentBerth: pA.berthNumber,
                currentBerthType: pA.berthType,
                targetBerth: pB.berthNumber,
                targetBerthType: pB.berthType,
                boarding: pA.boardingStation,
                deboarding: pA.deboardingStation
              },
              {
                pnr: pB.pnr,
                nameMasked: this.maskName(pB.name),
                category: pB.category,
                priorityScore: pB.priorityScore,
                currentBerth: pB.berthNumber,
                currentBerthType: pB.berthType,
                targetBerth: pA.berthNumber,
                targetBerthType: pA.berthType,
                boarding: pB.boardingStation,
                deboarding: pB.deboardingStation
              }
            ],
            journeyValidation: edgeA.journeyFeasibility,
            description: `Direct 2-Way Swap: ${pA.berthType} (${pA.berthNumber}) ⇄ ${pB.berthType} (${pB.berthNumber})`
          });
        }
      }
    }

    // 2. Detect 3-Way Circular Exchanges (A -> B -> C -> A)
    for (const pnrA of pnrList) {
      const edgesA = this.adjacencyList.get(pnrA) || [];
      for (const edgeA of edgesA) {
        const pnrB = edgeA.targetPnr;
        if (pnrB === pnrA) continue;

        const edgesB = this.adjacencyList.get(pnrB) || [];
        for (const edgeB of edgesB) {
          const pnrC = edgeB.targetPnr;
          if (pnrC === pnrA || pnrC === pnrB) continue;

          const edgesC = this.adjacencyList.get(pnrC) || [];
          const edgeCtoA = edgesC.find(e => e.targetPnr === pnrA);

          if (edgeCtoA) {
            const tripletKey = [pnrA, pnrB, pnrC].sort().join("->");
            if (visitedCircularSets.has(tripletKey)) continue;
            visitedCircularSets.add(tripletKey);

            const pA = this.nodes.get(pnrA);
            const pB = this.nodes.get(pnrB);
            const pC = this.nodes.get(pnrC);

            const cycleScore = this.calculateCyclePriority([pA, pB, pC]);

            cycles.push({
              cycleId: `CIRC-${uuidv4().substring(0, 8)}`,
              type: "CIRCULAR_3_WAY",
              length: 3,
              score: cycleScore.totalScore,
              urgency: cycleScore.urgencyLevel,
              participants: [
                {
                  pnr: pA.pnr,
                  nameMasked: this.maskName(pA.name),
                  category: pA.category,
                  priorityScore: pA.priorityScore,
                  currentBerth: pA.berthNumber,
                  currentBerthType: pA.berthType,
                  targetBerth: pB.berthNumber,
                  targetBerthType: pB.berthType,
                  boarding: pA.boardingStation,
                  deboarding: pA.deboardingStation
                },
                {
                  pnr: pB.pnr,
                  nameMasked: this.maskName(pB.name),
                  category: pB.category,
                  priorityScore: pB.priorityScore,
                  currentBerth: pB.berthNumber,
                  currentBerthType: pB.berthType,
                  targetBerth: pC.berthNumber,
                  targetBerthType: pC.berthType,
                  boarding: pB.boardingStation,
                  deboarding: pB.deboardingStation
                },
                {
                  pnr: pC.pnr,
                  nameMasked: this.maskName(pC.name),
                  category: pC.category,
                  priorityScore: pC.priorityScore,
                  currentBerth: pC.berthNumber,
                  currentBerthType: pC.berthType,
                  targetBerth: pA.berthNumber,
                  targetBerthType: pA.berthType,
                  boarding: pC.boardingStation,
                  deboarding: pC.deboardingStation
                }
              ],
              journeyValidation: {
                compatible: true,
                type: "MULTI_WAY_OVERLAP",
                explanation: `3-Way Journey overlap validated across stations ${pA.boardingStation.code} to ${pA.deboardingStation.code}`
              },
              description: `Circular 3-Way Cycle: ${pA.berthType} (${pA.berthNumber}) ➔ ${pB.berthType} (${pB.berthNumber}) ➔ ${pC.berthType} (${pC.berthNumber}) ➔ ${pA.berthType} (${pA.berthNumber})`
            });
          }
        }
      }
    }

    // Stage 5: Priority Selection - Sort candidate cycles by priority score descending
    cycles.sort((a, b) => b.score - a.score);

    return cycles;
  }

  /**
   * Stage 5: Priority Selection
   * Prioritize based on:
   * - Senior Citizen (+50)
   * - Medical (+60)
   * - Accessibility / Infancy (+70)
   * - Family Reunion (+40)
   * - General (+10)
   */
  calculateCyclePriority(participants) {
    let totalScore = 0;
    let hasHighUrgency = false;

    participants.forEach(p => {
      let score = p.priorityScore || 20;
      if (p.category === 'ACCESSIBILITY' || p.category === 'MEDICAL_ASSISTANCE') {
        score += 60;
        hasHighUrgency = true;
      } else if (p.category === 'SENIOR_CITIZEN') {
        score += 50;
        hasHighUrgency = true;
      } else if (p.category === 'FAMILY_SEPARATION' || p.category === 'FAMILY_WITH_INFANT') {
        score += 40;
        hasHighUrgency = true;
      }
      totalScore += score;
    });

    return {
      totalScore,
      urgencyLevel: hasHighUrgency ? 'HIGH' : 'NORMAL'
    };
  }

  maskName(fullName = "") {
    const parts = fullName.trim().split(" ");
    if (parts.length === 1) return `Passenger-${parts[0].charAt(0)}•••`;
    return `Passenger-${parts[0].charAt(0)}.${parts[parts.length - 1].charAt(0)}.`;
  }

  /**
   * Helper to return graph visualization nodes and edges formatted for React Canvas / SVG
   */
  getVisualizationGraph() {
    const nodes = [];
    const edges = [];

    this.nodes.forEach(p => {
      nodes.push({
        id: p.pnr,
        nameMasked: this.maskName(p.name),
        category: p.category,
        berthNumber: p.berthNumber,
        berthType: p.berthType,
        coach: p.coach,
        priorityCategory: p.priorityCategory,
        priorityScore: p.priorityScore,
        requestedBerthTypes: p.requestedBerthTypes,
        boarding: p.boardingStation?.code,
        deboarding: p.deboardingStation?.code
      });
    });

    this.adjacencyList.forEach((edgeList, sourcePnr) => {
      edgeList.forEach(e => {
        edges.push({
          source: sourcePnr,
          target: e.targetPnr,
          fromBerth: e.fromBerth,
          toBerth: e.toBerth,
          weight: e.weight,
          overlapStations: e.journeyFeasibility.overlapStations
        });
      });
    });

    return { nodes, edges };
  }
}
