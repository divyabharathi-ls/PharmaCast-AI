import express from 'express';
import cors from 'cors';
import pkg from 'pg';

const { Pool } = pkg;
const app = express();
const PORT = process.env.PORT || 3002;

// PostgreSQL connection pool
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: 5433,
  database: 'pharmacast_db',
  user: 'postgres',
  password: 'divya',
});

// Middleware
app.use(cors());
app.use(express.json());

// Drug categories
const DRUG_CATEGORIES = [
  'antiinflammatory',
  'antirheumatic',
  'analgesics',
  'antipyretics',
  'psycholeptics',
  'sedatives',
  'bronchodilators',
  'antihistamines'
];

/**
 * GET /api/historical_data
 */
app.get('/api/historical_data', async (req, res) => {
  try {
    const { category = 'all' } = req.query;

    // Fetch all rows from test_data
    const result = await pool.query(`SELECT * FROM test_data ORDER BY datum ASC`);
    const testData = result.rows;

    let processedData;
    if (category === 'all') {
      processedData = testData.map(row => ({
        datum: row.datum,
        value: DRUG_CATEGORIES.reduce((sum, cat) => sum + (parseFloat(row[cat]) || 0), 0)
      }));
    } else {
      if (!DRUG_CATEGORIES.includes(category.toLowerCase())) {
        return res.status(400).json({
          error: 'Invalid category. Must be one of: ' + DRUG_CATEGORIES.join(', ') + ', or "all"'
        });
      }
      processedData = testData.map(row => ({
        datum: row.datum,
        value: parseFloat(row[category.toLowerCase()]) || 0
      }));
    }

    res.json({
      success: true,
      data: processedData,
      category,
      total_records: processedData.length
    });

  } catch (error) {
    console.error('Error fetching historical data:', error);
    res.status(500).json({
      error: 'Failed to fetch historical data',
      details: error.message
    });
  }
});

/**
 * GET /api/forecast_weekly
 */
app.get('/api/forecast_weekly', async (req, res) => {
  try {
    const { category = 'all' } = req.query;

    // Fetch all rows from forecast_data
    const result = await pool.query(`SELECT * FROM forecast_data ORDER BY datum ASC`);
    const forecastData = result.rows;

    let processedData;
    if (category === 'all') {
      processedData = forecastData.map(row => ({
        datum: row.datum,
        value: DRUG_CATEGORIES.reduce((sum, cat) => sum + (parseFloat(row[cat]) || 0), 0)
      }));
    } else {
      if (!DRUG_CATEGORIES.includes(category.toLowerCase())) {
        return res.status(400).json({
          error: 'Invalid category. Must be one of: ' + DRUG_CATEGORIES.join(', ') + ', or "all"'
        });
      }
      processedData = forecastData.map(row => ({
        datum: row.datum,
        value: parseFloat(row[category.toLowerCase()]) || 0
      }));
    }

    res.json({
      success: true,
      data: processedData,
      category,
      total_records: processedData.length
    });

  } catch (error) {
    console.error('Error fetching forecast data:', error);
    res.status(500).json({
      error: 'Failed to fetch forecast data',
      details: error.message
    });
  }
});

/**
 * GET /api/categories
 */
app.get('/api/categories', (req, res) => {
  res.json({
    success: true,
    categories: DRUG_CATEGORIES.map(cat => ({
      value: cat,
      label: cat.charAt(0).toUpperCase() + cat.slice(1)
    }))
  });
});

/**
 * Health check
 */
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'PharmaCast AI API is running',
    timestamp: new Date().toISOString()
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    error: 'Internal server error',
    details: err.message
  });
});

// Handle 404
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`PharmaCast AI API server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});
