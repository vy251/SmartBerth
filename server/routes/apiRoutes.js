// apiRoutes.js - Central Express Route Gateway for SmartBerth
import express from 'express';
import { lookupPnr, getAllPassengers, registerDemoPassenger } from '../controllers/pnrController.js';
import { submitExchangeRequest, cancelExchangeRequest, getActiveRequests } from '../controllers/exchangeController.js';
import { runMatchingEngine, getGraphState } from '../controllers/algorithmController.js';
import { getCycleConsentState, submitParticipantConsent, verifyTTEPass, getAllConsentPasses } from '../controllers/consentController.js';
import { getAssistanceRequests, createAssistanceRequest, joinCabPool } from '../controllers/assistanceController.js';
import { getCoachLayout } from '../controllers/coachController.js';
import { getProjectPresentationData, resetToSeedData } from '../controllers/systemController.js';

const router = express.Router();

// Stage 1: PNR & Passenger Portal
router.get('/pnr/:pnr', lookupPnr);
router.get('/passengers', getAllPassengers);
router.post('/passengers/demo', registerDemoPassenger);

// Stage 1 & 2: Berth Exchange Requests
router.post('/exchange/submit', submitExchangeRequest);
router.delete('/exchange/cancel/:pnr', cancelExchangeRequest);
router.get('/exchange/active', getActiveRequests);

// Stage 3: Core Intelligence & Graph Matching Engine
router.post('/algorithm/run', runMatchingEngine);
router.get('/algorithm/graph', getGraphState);

// Stage 4 & 5: Digital Consent, QR & TTE Verification
router.get('/consent/:cycleId', getCycleConsentState);
router.post('/consent/:cycleId/sign', submitParticipantConsent);
router.post('/consent/verify-tte', verifyTTEPass);
router.get('/consent/passes/all', getAllConsentPasses);

// In-Transit Assistance & Cab Pooling
router.get('/assistance', getAssistanceRequests);
router.post('/assistance', createAssistanceRequest);
router.post('/assistance/:poolId/join', joinCabPool);

// Interactive 2D Coach Visualizer
router.get('/coach/:coach', getCoachLayout);

// System Presentation & Academic Metadata
router.get('/presentation', getProjectPresentationData);
router.post('/system/reset-seed', resetToSeedData);

export default router;
