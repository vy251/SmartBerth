// algorithmController.js - Core Intelligence & Graph Matching Engine Controller
import { memoryStore } from '../config/db.js';
import { BerthGraphEngine } from '../services/graphEngine.js';

export const runMatchingEngine = async (req, res) => {
  try {
    const { coach = "B1", trainNumber = "12952" } = req.query;

    const train = memoryStore.trainRoutes.find(t => t.trainNumber === trainNumber) || memoryStore.trainRoutes[0];
    const coachPassengers = memoryStore.passengers.filter(p => p.coach === coach && p.trainNumber === trainNumber);

    const engine = new BerthGraphEngine();
    engine.init(coachPassengers, train.stations);

    // Build Graph (Stages 1, 2, 3)
    const graphStats = engine.buildGraph();

    // Detect Cycles (Stage 4 & 5)
    const detectedCycles = engine.findCycles();

    // Store active cycles in memoryStore
    memoryStore.matchCycles = detectedCycles.map(c => ({
      ...c,
      status: 'MATCHED_PENDING_CONSENT',
      agreedParticipants: [],
      createdAt: new Date().toISOString()
    }));

    // Visualization data
    const visualGraph = engine.getVisualizationGraph();

    // Journey segment matrix
    const journeyFeasibilityMatrix = [];
    const activePassengers = coachPassengers.filter(p => p.requestActive);
    for (let i = 0; i < activePassengers.length; i++) {
      for (let j = i + 1; j < activePassengers.length; j++) {
        const pA = activePassengers[i];
        const pB = activePassengers[j];
        const check = engine.isJourneyCompatible(pA, pB);
        journeyFeasibilityMatrix.push({
          pair: `${pA.name.split(' ')[0]} ⇄ ${pB.name.split(' ')[0]}`,
          pnrA: pA.pnr,
          pnrB: pB.pnr,
          berthA: `${pA.berthType} (${pA.berthNumber})`,
          berthB: `${pB.berthType} (${pB.berthNumber})`,
          segmentA: `${pA.boardingStation.code}➔${pA.deboardingStation.code}`,
          segmentB: `${pB.boardingStation.code}➔${pB.deboardingStation.code}`,
          compatible: check.compatible,
          type: check.type,
          explanation: check.explanation
        });
      }
    }

    res.json({
      success: true,
      timestamp: new Date().toISOString(),
      stats: {
        totalPassengersInCoach: coachPassengers.length,
        activeRequestNodes: graphStats.nodeCount,
        preferenceEdges: graphStats.edgeCount,
        cyclesFound: detectedCycles.length,
        direct2WaySwaps: detectedCycles.filter(c => c.type === 'DIRECT_2_WAY').length,
        circular3WaySwaps: detectedCycles.filter(c => c.type === 'CIRCULAR_3_WAY').length
      },
      cycles: memoryStore.matchCycles,
      visualization: visualGraph,
      journeyFeasibilityMatrix
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getGraphState = async (req, res) => {
  try {
    const { coach = "B1", trainNumber = "12952" } = req.query;
    const train = memoryStore.trainRoutes.find(t => t.trainNumber === trainNumber) || memoryStore.trainRoutes[0];
    const coachPassengers = memoryStore.passengers.filter(p => p.coach === coach && p.trainNumber === trainNumber);

    const engine = new BerthGraphEngine();
    engine.init(coachPassengers, train.stations);
    engine.buildGraph();
    const visualGraph = engine.getVisualizationGraph();

    res.json({
      success: true,
      data: {
        visualization: visualGraph,
        activeCycles: memoryStore.matchCycles
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
