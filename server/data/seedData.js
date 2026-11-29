// seedData.js - Initial Train, Coach, Station & Passenger dataset for SmartBerth Group 28

export const trainRoutes = [
  {
    trainNumber: "12952",
    trainName: "New Delhi - Mumbai Central Tejas Rajdhani Express",
    type: "Superfast Rajdhani",
    coaches: ["B1", "B2", "B3", "A1", "A2", "H1"],
    stations: [
      { code: "NDLS", name: "New Delhi", index: 1, km: 0, arrival: "16:55", departure: "16:55" },
      { code: "KOTA", name: "Kota Junction", index: 2, km: 465, arrival: "21:30", departure: "21:40" },
      { code: "RTM", name: "Ratlam Junction", index: 3, km: 732, arrival: "00:50", departure: "00:53" },
      { code: "BRC", name: "Vadodara Junction", index: 4, km: 993, arrival: "04:10", departure: "04:18" },
      { code: "ST", name: "Surat", index: 5, km: 1122, arrival: "05:40", departure: "05:45" },
      { code: "BVI", name: "Borivali", index: 6, km: 1356, arrival: "07:58", departure: "08:00" },
      { code: "MMCT", name: "Mumbai Central", index: 7, km: 1386, arrival: "08:35", departure: "08:35" }
    ]
  },
  {
    trainNumber: "12004",
    trainName: "Lucknow Shatabdi Express",
    type: "Shatabdi",
    coaches: ["C1", "C2", "C3", "E1"],
    stations: [
      { code: "NDLS", name: "New Delhi", index: 1, km: 0, arrival: "06:10", departure: "06:10" },
      { code: "GZB", name: "Ghaziabad", index: 2, km: 25, arrival: "06:48", departure: "06:50" },
      { code: "ALJN", name: "Aligarh Junction", index: 3, km: 131, arrival: "07:50", departure: "07:52" },
      { code: "TDL", name: "Tundla Junction", index: 4, km: 209, arrival: "08:45", departure: "08:47" },
      { code: "CNB", name: "Kanpur Central", index: 5, km: 440, arrival: "11:20", departure: "11:25" },
      { code: "LKO", name: "Lucknow Charbagh", index: 6, km: 512, arrival: "12:55", departure: "12:55" }
    ]
  }
];

// 72 Berths for AC 3-Tier standard coach (Coach B1)
export const generateCoachBerths = (coachId = "B1") => {
  const berths = [];
  const berthTypes = ["Lower", "Middle", "Upper", "Lower", "Middle", "Upper", "Side Lower", "Side Upper"];
  for (let i = 1; i <= 72; i++) {
    const typeIndex = (i - 1) % 8;
    const berthType = berthTypes[typeIndex];
    const bayNumber = Math.ceil(i / 8);
    berths.push({
      berthNumber: i,
      coach: coachId,
      berthType: berthType,
      bayNumber: bayNumber,
      isOccupied: true,
      passengerPnr: null
    });
  }
  return berths;
};

// Initial Seed Passengers showcasing all presentation challenges & scenarios
export const initialPassengers = [
  {
    pnr: "2849182371",
    name: "Ramesh Chandra",
    age: 72,
    gender: "Male",
    phoneMasked: "+91 ••••• ••371",
    category: "SENIOR_CITIZEN",
    healthCondition: "Severe knee osteoarthritis & reduced mobility",
    priorityCategory: "HIGH",
    priorityScore: 85,
    trainNumber: "12952",
    coach: "B1",
    berthNumber: 23,
    berthType: "Upper",
    boardingStation: { code: "NDLS", name: "New Delhi", index: 1 },
    deboardingStation: { code: "MMCT", name: "Mumbai Central", index: 7 },
    status: "CONFIRMED",
    requestedBerthTypes: ["Lower"],
    exchangeReason: "Senior citizen unable to climb ladder to upper berth due to knee arthritis",
    requestActive: true
  },
  {
    pnr: "4729183920",
    name: "Priya Sharma",
    age: 26,
    gender: "Female",
    phoneMasked: "+91 ••••• ••920",
    category: "GENERAL",
    healthCondition: "Healthy young adult",
    priorityCategory: "NORMAL",
    priorityScore: 20,
    trainNumber: "12952",
    coach: "B1",
    berthNumber: 21,
    berthType: "Lower",
    boardingStation: { code: "NDLS", name: "New Delhi", index: 1 },
    deboardingStation: { code: "MMCT", name: "Mumbai Central", index: 7 },
    status: "CONFIRMED",
    requestedBerthTypes: ["Upper", "Middle"],
    exchangeReason: "Willing to exchange lower berth to accommodate senior citizen or medical need",
    requestActive: true
  },
  // Circular 3-way swap trio:
  {
    pnr: "9028172635",
    name: "Kabir Mehta",
    age: 24,
    gender: "Male",
    phoneMasked: "+91 ••••• ••635",
    category: "GENERAL",
    healthCondition: "Normal",
    priorityCategory: "NORMAL",
    priorityScore: 25,
    trainNumber: "12952",
    coach: "B1",
    berthNumber: 41,
    berthType: "Lower",
    boardingStation: { code: "NDLS", name: "New Delhi", index: 1 },
    deboardingStation: { code: "BRC", name: "Vadodara Junction", index: 4 },
    status: "CONFIRMED",
    requestedBerthTypes: ["Upper"],
    exchangeReason: "Prefers Upper Berth for uninterrupted remote work on laptop & privacy",
    requestActive: true
  },
  {
    pnr: "3829104829",
    name: "Sunita Patel",
    age: 33,
    gender: "Female",
    phoneMasked: "+91 ••••• ••829",
    category: "FAMILY_WITH_INFANT",
    healthCondition: "Traveling with 8-month infant",
    priorityCategory: "HIGH",
    priorityScore: 70,
    trainNumber: "12952",
    coach: "B1",
    berthNumber: 46,
    berthType: "Upper",
    boardingStation: { code: "NDLS", name: "New Delhi", index: 1 },
    deboardingStation: { code: "BRC", name: "Vadodara Junction", index: 4 },
    status: "CONFIRMED",
    requestedBerthTypes: ["Middle"],
    exchangeReason: "Difficulty nursing infant in Upper berth, requires Middle berth for accessibility",
    requestActive: true
  },
  {
    pnr: "8192837465",
    name: "Dr. Arvind Rao",
    age: 58,
    gender: "Male",
    phoneMasked: "+91 ••••• ••465",
    category: "MEDICAL_ASSISTANCE",
    healthCondition: "Post-operative ligament recovery (leg brace)",
    priorityCategory: "HIGH",
    priorityScore: 80,
    trainNumber: "12952",
    coach: "B1",
    berthNumber: 45,
    berthType: "Middle",
    boardingStation: { code: "NDLS", name: "New Delhi", index: 1 },
    deboardingStation: { code: "BRC", name: "Vadodara Junction", index: 4 },
    status: "CONFIRMED",
    requestedBerthTypes: ["Lower"],
    exchangeReason: "Leg brace prevents climbing to middle berth, needs lower berth immediately",
    requestActive: true
  },
  // Additional passengers:
  {
    pnr: "5519283740",
    name: "Vikram Malhotra",
    age: 44,
    gender: "Male",
    phoneMasked: "+91 ••••• ••740",
    category: "GENERAL",
    healthCondition: "None",
    priorityCategory: "NORMAL",
    priorityScore: 15,
    trainNumber: "12952",
    coach: "B1",
    berthNumber: 55,
    berthType: "Side Upper",
    boardingStation: { code: "NDLS", name: "New Delhi", index: 1 },
    deboardingStation: { code: "ST", name: "Surat", index: 5 },
    status: "CONFIRMED",
    requestedBerthTypes: ["Side Lower"],
    exchangeReason: "Prefers window view and easier luggage access at Side Lower",
    requestActive: true
  },
  {
    pnr: "6628394019",
    name: "Gopal Krishnan",
    age: 63,
    gender: "Male",
    phoneMasked: "+91 ••••• ••019",
    category: "SENIOR_CITIZEN",
    healthCondition: "Mild hypertension, difficulty with ladder",
    priorityCategory: "HIGH",
    priorityScore: 65,
    trainNumber: "12952",
    coach: "B1",
    berthNumber: 56,
    berthType: "Side Lower",
    boardingStation: { code: "NDLS", name: "New Delhi", index: 1 },
    deboardingStation: { code: "ST", name: "Surat", index: 5 },
    status: "CONFIRMED",
    requestedBerthTypes: ["Side Upper"],
    exchangeReason: "Willing to trade for young passenger",
    requestActive: true
  },
  // Family Separation Demo (Gupta Family)
  {
    pnr: "7739201842",
    name: "Rajesh Gupta",
    age: 48,
    gender: "Male",
    phoneMasked: "+91 ••••• ••842",
    category: "FAMILY_SEPARATION",
    healthCondition: "Separated from wife & daughter in Coach B2",
    priorityCategory: "HIGH",
    priorityScore: 75,
    trainNumber: "12952",
    coach: "B1",
    berthNumber: 12,
    berthType: "Upper",
    boardingStation: { code: "NDLS", name: "New Delhi", index: 1 },
    deboardingStation: { code: "MMCT", name: "Mumbai Central", index: 7 },
    status: "CONFIRMED",
    requestedBerthTypes: ["Lower", "Middle", "Upper"],
    exchangeReason: "Seeking berth in Coach B2 (or swap someone from B1 to B2) to unite family",
    requestActive: true
  }
];

// Initial mock Assistance & Cab pooling requests
export const initialAssistanceRequests = [
  {
    id: "AST-1001",
    pnr: "2849182371",
    passengerName: "Ramesh Chandra",
    maskedName: "Passenger-R.C.",
    trainNumber: "12952",
    coach: "B1",
    destinationStation: "MMCT (Mumbai Central)",
    type: "WHEELCHAIR_PORTER",
    destinationAddress: "Bandra West, Mumbai",
    requestedTime: "08:35 Arrival",
    specialAssistance: "Requires battery-operated railway buggy & wheelchair at platform",
    status: "CONFIRMED",
    cabPoolOptIn: true,
    cabDetails: {
      route: "Mumbai Central Station ➔ Bandra West via Western Express Highway",
      cabType: "AC Sedan / Uber XL",
      estimatedFare: 480,
      currentCoPassengers: 2,
      maxCoPassengers: 3,
      perPassengerFare: 160,
      joinedPassengers: [
        { nameMasked: "Passenger-R.C. (Senior)", pnrLast4: "2371" },
        { nameMasked: "Passenger-A.K.", pnrLast4: "5512" }
      ]
    }
  },
  {
    id: "AST-1002",
    pnr: "4729183920",
    passengerName: "Priya Sharma",
    maskedName: "Passenger-P.S.",
    trainNumber: "12952",
    coach: "B1",
    destinationStation: "MMCT (Mumbai Central)",
    type: "CAB_POOL",
    destinationAddress: "Lower Parel / Worli, Mumbai",
    requestedTime: "08:35 Arrival",
    specialAssistance: "Luggage porter service needed",
    status: "SEARCHING",
    cabPoolOptIn: true,
    cabDetails: {
      route: "Mumbai Central Station ➔ Lower Parel Commercial Hub",
      cabType: "Electric Hatchback",
      estimatedFare: 240,
      currentCoPassengers: 1,
      maxCoPassengers: 3,
      perPassengerFare: 80,
      joinedPassengers: [
        { nameMasked: "Passenger-P.S.", pnrLast4: "3920" }
      ]
    }
  }
];
