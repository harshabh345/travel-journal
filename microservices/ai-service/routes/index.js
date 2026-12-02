const express = require('express');
const router = express.Router();

const { getItinerary, getRecommendations, getUserItineraries } = require('../controllers/aiController');
const { authMiddleware } = require('../middleware/auth');

router.post('/itinerary', authMiddleware, getItinerary);
router.post('/recommendations', authMiddleware, getRecommendations);
router.get("/user-itineraries", authMiddleware, getUserItineraries);

module.exports = router;
