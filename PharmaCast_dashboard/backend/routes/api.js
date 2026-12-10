const express = require('express');
const router = express.Router();
const {
  getHistoricalData,
  getWeeklyForecast,
  getMonthlyForecast,
  getSummaryStats,
  getBusinessInsights
} = require('../controllers/dataController');

// Define API routes
router.get('/historical', getHistoricalData);
router.get('/forecast/weekly', getWeeklyForecast);
router.get('/forecast/monthly', getMonthlyForecast);
router.get('/summary', getSummaryStats);
router.get('/insights', getBusinessInsights);

module.exports = router;