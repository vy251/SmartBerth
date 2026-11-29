// coachController.js - Interactive 2D Train Coach Layout & Berth State
import { memoryStore } from '../config/db.js';

export const getCoachLayout = async (req, res) => {
  try {
    const { coach = "B1" } = req.params;
    let berths = memoryStore.coachBerths[coach];

    if (!berths) {
      berths = memoryStore.coachBerths["B1"];
    }

    // Update real-time passenger mapping into berths
    const enrichedBerths = berths.map(b => {
      const passenger = memoryStore.passengers.find(p => p.coach === coach && p.berthNumber === b.berthNumber);
      return {
        ...b,
        isOccupied: Boolean(passenger),
        passenger: passenger ? {
          pnr: passenger.pnr,
          pnrMasked: `••••••${passenger.pnr.slice(-4)}`,
          nameMasked: `Passenger-${passenger.name.charAt(0)}.${passenger.name.split(' ').pop()?.charAt(0)}.`,
          age: passenger.age,
          gender: passenger.gender,
          category: passenger.category,
          priorityCategory: passenger.priorityCategory,
          priorityScore: passenger.priorityScore,
          requestedBerthTypes: passenger.requestedBerthTypes,
          exchangeReason: passenger.exchangeReason,
          requestActive: passenger.requestActive,
          healthCondition: passenger.healthCondition,
          boarding: passenger.boardingStation?.code,
          deboarding: passenger.deboardingStation?.code
        } : null
      };
    });

    // Calculate Coach Statistics
    const totalBerths = enrichedBerths.length;
    const occupiedBerths = enrichedBerths.filter(b => b.isOccupied).length;
    const activeExchangeRequests = enrichedBerths.filter(b => b.passenger?.requestActive).length;

    res.json({
      success: true,
      coach,
      trainNumber: "12952",
      trainName: "New Delhi - Mumbai Central Tejas Rajdhani",
      classType: "3A (AC 3 Tier)",
      totalBerths,
      occupiedBerths,
      activeExchangeRequests,
      berths: enrichedBerths
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
