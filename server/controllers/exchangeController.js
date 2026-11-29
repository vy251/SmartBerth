// exchangeController.js - Request Submission & Lifecycle
import { memoryStore } from '../config/db.js';

export const submitExchangeRequest = async (req, res) => {
  try {
    const { pnr, requestedBerthTypes, reason, category, healthCondition } = req.body;

    const passenger = memoryStore.passengers.find(p => p.pnr === pnr);
    if (!passenger) {
      return res.status(404).json({ success: false, message: "Passenger PNR not found" });
    }

    passenger.requestedBerthTypes = requestedBerthTypes || ["Lower"];
    passenger.exchangeReason = reason || passenger.exchangeReason;
    if (category) passenger.category = category;
    if (healthCondition) passenger.healthCondition = healthCondition;
    passenger.requestActive = true;

    // Recalculate priority
    if (passenger.category === 'SENIOR_CITIZEN' || passenger.age >= 60) {
      passenger.priorityCategory = 'HIGH';
      passenger.priorityScore = 85;
    } else if (passenger.category === 'MEDICAL_ASSISTANCE') {
      passenger.priorityCategory = 'HIGH';
      passenger.priorityScore = 90;
    } else if (passenger.category === 'FAMILY_SEPARATION' || passenger.category === 'FAMILY_WITH_INFANT') {
      passenger.priorityCategory = 'HIGH';
      passenger.priorityScore = 75;
    } else {
      passenger.priorityCategory = 'NORMAL';
      passenger.priorityScore = 25;
    }

    res.json({
      success: true,
      message: "Berth exchange request submitted successfully and queued in Graph Matching Engine",
      data: passenger
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const cancelExchangeRequest = async (req, res) => {
  try {
    const { pnr } = req.params;
    const passenger = memoryStore.passengers.find(p => p.pnr === pnr);
    if (!passenger) {
      return res.status(404).json({ success: false, message: "Passenger not found" });
    }

    passenger.requestActive = false;
    res.json({
      success: true,
      message: "Exchange request retracted",
      data: passenger
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getActiveRequests = async (req, res) => {
  try {
    const active = memoryStore.passengers.filter(p => p.requestActive);
    res.json({
      success: true,
      count: active.length,
      data: active
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
