// pnrController.js - PNR Lookup & Passenger Journey Management
import { memoryStore } from '../config/db.js';

export const lookupPnr = async (req, res) => {
  try {
    const { pnr } = req.params;
    const cleanPnr = pnr.trim();
    const passenger = memoryStore.passengers.find(p => p.pnr === cleanPnr);

    if (!passenger) {
      return res.status(404).json({
        success: false,
        message: `PNR ${cleanPnr} not found in railway reservation index. Try demo PNRs: 2849182371, 4729183920, 9028172635, 3829104829, 8192837465, or 7739201842.`
      });
    }

    const train = memoryStore.trainRoutes.find(t => t.trainNumber === passenger.trainNumber) || memoryStore.trainRoutes[0];
    const coachBerths = memoryStore.coachBerths[passenger.coach] || [];

    // Find any active match cycle for this passenger
    const activeCycle = memoryStore.matchCycles.find(c => 
      c.participants.some(pt => pt.pnr === cleanPnr)
    );

    // Find any digital consent pass for this passenger
    const consentPass = memoryStore.consentPasses.find(cp => 
      cp.passengers.some(pt => pt.pnr === cleanPnr)
    );

    res.json({
      success: true,
      data: {
        passenger,
        train,
        coachBerthsCount: coachBerths.length,
        activeCycle: activeCycle || null,
        consentPass: consentPass || null
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllPassengers = async (req, res) => {
  try {
    const { coach, trainNumber } = req.query;
    let list = memoryStore.passengers;
    if (coach) list = list.filter(p => p.coach === coach);
    if (trainNumber) list = list.filter(p => p.trainNumber === trainNumber);

    res.json({ success: true, count: list.length, data: list });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const registerDemoPassenger = async (req, res) => {
  try {
    const {
      name, age, gender, category, trainNumber = "12952", coach = "B1",
      berthNumber, berthType, boardingStationCode, deboardingStationCode,
      requestedBerthTypes, exchangeReason, healthCondition
    } = req.body;

    const newPnr = Math.floor(1000000000 + Math.random() * 9000000000).toString();
    const train = memoryStore.trainRoutes.find(t => t.trainNumber === trainNumber) || memoryStore.trainRoutes[0];
    
    const bStation = train.stations.find(s => s.code === boardingStationCode) || train.stations[0];
    const dStation = train.stations.find(s => s.code === deboardingStationCode) || train.stations[train.stations.length - 1];

    let priorityScore = 20;
    let priorityCategory = "NORMAL";
    if (category === "SENIOR_CITIZEN" || parseInt(age) >= 60) {
      priorityScore = 80;
      priorityCategory = "HIGH";
    } else if (category === "MEDICAL_ASSISTANCE") {
      priorityScore = 85;
      priorityCategory = "HIGH";
    } else if (category === "FAMILY_SEPARATION" || category === "FAMILY_WITH_INFANT") {
      priorityScore = 75;
      priorityCategory = "HIGH";
    }

    const newPassenger = {
      pnr: newPnr,
      name,
      age: parseInt(age),
      gender,
      phoneMasked: `+91 ••••• ••${newPnr.slice(-3)}`,
      category: category || "GENERAL",
      healthCondition: healthCondition || "None reported",
      priorityCategory,
      priorityScore,
      trainNumber,
      coach,
      berthNumber: parseInt(berthNumber),
      berthType,
      boardingStation: bStation,
      deboardingStation: dStation,
      status: "CONFIRMED",
      requestedBerthTypes: requestedBerthTypes || ["Lower"],
      exchangeReason: exchangeReason || "Travel convenience",
      requestActive: true
    };

    memoryStore.passengers.push(newPassenger);

    // Update coach berth
    const berth = memoryStore.coachBerths[coach]?.find(b => b.berthNumber === parseInt(berthNumber));
    if (berth) {
      berth.passengerPnr = newPnr;
      berth.passenger = newPassenger;
    }

    res.status(201).json({
      success: true,
      message: "Passenger registered successfully",
      data: newPassenger
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
