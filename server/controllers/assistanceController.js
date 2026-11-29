// assistanceController.js - Assistance & Ride Coordination (Destination Matching, Optional Cab Pooling, Fare Split)
import { memoryStore } from '../config/db.js';

export const getAssistanceRequests = async (req, res) => {
  try {
    const { destination, trainNumber } = req.query;
    let list = memoryStore.assistanceRequests;

    if (destination) {
      list = list.filter(r => r.destinationStation.toLowerCase().includes(destination.toLowerCase()));
    }

    res.json({
      success: true,
      count: list.length,
      data: list
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createAssistanceRequest = async (req, res) => {
  try {
    const {
      pnr,
      passengerName,
      destinationStation,
      type, // CAB_POOL | WHEELCHAIR_PORTER | ACCESSIBILITY
      destinationAddress,
      cabPoolOptIn = true,
      cabType = "Sedan",
      specialAssistance = ""
    } = req.body;

    const passenger = memoryStore.passengers.find(p => p.pnr === pnr);
    const maskedName = passenger ? `Passenger-${passenger.name.charAt(0)}.${passenger.name.split(' ').pop()?.charAt(0)}.` : `Passenger-${pnr.slice(-3)}`;

    // Calculate estimated fare based on typical metro distance (12-25km)
    const baseFare = cabType === 'SUV / XL' ? 650 : cabType === 'Electric Auto' ? 180 : 380;
    const maxCoPassengers = cabType === 'SUV / XL' ? 4 : cabType === 'Electric Auto' ? 2 : 3;

    const newRequest = {
      id: `AST-${Date.now().toString().slice(-4)}`,
      pnr,
      passengerName: passengerName || (passenger ? passenger.name : "Valued Passenger"),
      maskedName,
      trainNumber: passenger ? passenger.trainNumber : "12952",
      coach: passenger ? passenger.coach : "B1",
      destinationStation: destinationStation || (passenger?.deboardingStation?.name || "MMCT (Mumbai Central)"),
      type: type || "CAB_POOL",
      destinationAddress: destinationAddress || "Destination Downtown",
      requestedTime: "Station Arrival",
      specialAssistance,
      status: "SEARCHING",
      cabPoolOptIn: Boolean(cabPoolOptIn),
      cabDetails: {
        route: `${destinationStation || "Railway Terminus"} ➔ ${destinationAddress || "City Center"}`,
        cabType,
        estimatedFare: baseFare,
        currentCoPassengers: 1,
        maxCoPassengers,
        perPassengerFare: Math.round(baseFare / 1),
        joinedPassengers: [
          { nameMasked: maskedName, pnrLast4: pnr.slice(-4) }
        ]
      }
    };

    memoryStore.assistanceRequests.unshift(newRequest);

    res.status(201).json({
      success: true,
      message: "In-transit assistance & cab pool request published",
      data: newRequest
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const joinCabPool = async (req, res) => {
  try {
    const { poolId } = req.params;
    const { pnr, passengerName } = req.body;

    const request = memoryStore.assistanceRequests.find(r => r.id === poolId);
    if (!request) {
      return res.status(404).json({ success: false, message: "Cab pool listing not found" });
    }

    if (request.cabDetails.currentCoPassengers >= request.cabDetails.maxCoPassengers) {
      return res.status(400).json({ success: false, message: "Cab pool capacity reached max seats" });
    }

    const passenger = memoryStore.passengers.find(p => p.pnr === pnr);
    const maskedName = passenger ? `Passenger-${passenger.name.charAt(0)}.${passenger.name.split(' ').pop()?.charAt(0)}.` : `Passenger-${pnr.slice(-4)}`;

    const alreadyJoined = request.cabDetails.joinedPassengers.some(p => p.pnrLast4 === pnr.slice(-4));
    if (alreadyJoined) {
      return res.status(400).json({ success: false, message: "Passenger already joined this cab pool" });
    }

    request.cabDetails.joinedPassengers.push({
      nameMasked: maskedName,
      pnrLast4: pnr.slice(-4)
    });
    request.cabDetails.currentCoPassengers = request.cabDetails.joinedPassengers.length;
    request.cabDetails.perPassengerFare = Math.round(request.cabDetails.estimatedFare / request.cabDetails.currentCoPassengers);

    if (request.cabDetails.currentCoPassengers >= 2) {
      request.status = "CONFIRMED";
    }

    res.json({
      success: true,
      message: `Successfully joined cab pool! Shared fare: ₹${request.cabDetails.perPassengerFare} per passenger.`,
      data: request
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
