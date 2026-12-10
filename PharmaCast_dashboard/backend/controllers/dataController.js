const db = require('../database');

// Get historical data with filters
const getHistoricalData = async (req, res) => {
  try {
    const { drugType, year, quartile } = req.query;
    let query = 'SELECT * FROM historical_data';
    const conditions = [];
    const values = [];
    let paramCount = 0;

    // Add year filter
    if (year && year !== 'all') {
      paramCount++;
      conditions.push(`EXTRACT(YEAR FROM datum) = $${paramCount}`);
      values.push(parseInt(year));
    }

    // Add quartile filter
    if (quartile && quartile !== 'all') {
      paramCount++;
      const quarterMap = {
        'Q1': [1, 2, 3],
        'Q2': [4, 5, 6], 
        'Q3': [7, 8, 9],
        'Q4': [10, 11, 12]
      };
      const months = quarterMap[quartile];
      conditions.push(`EXTRACT(MONTH FROM datum) IN (${months.join(',')})`);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' ORDER BY datum ASC';

    const result = await db.query(query, values);
    
    // If drugType is specified and not 'all', filter the results
    let data = result.rows;
    if (drugType && drugType !== 'all') {
      data = data.map(row => ({
        datum: row.datum,
        [drugType]: row[drugType],
        // Set other drug types to 0 for single drug view
        antiinflammatory: drugType === 'antiinflammatory' ? row.antiinflammatory : 0,
        antirheumatic: drugType === 'antirheumatic' ? row.antirheumatic : 0,
        analgesics: drugType === 'analgesics' ? row.analgesics : 0,
        antipyretics: drugType === 'antipyretics' ? row.antipyretics : 0,
        psycholeptics: drugType === 'psycholeptics' ? row.psycholeptics : 0,
        sedatives: drugType === 'sedatives' ? row.sedatives : 0,
        bronchodilators: drugType === 'bronchodilators' ? row.bronchodilators : 0,
        antihistamines: drugType === 'antihistamines' ? row.antihistamines : 0
      }));
    }

    res.json(data);
  } catch (error) {
    console.error('Error fetching historical data:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get weekly forecast data
const getWeeklyForecast = async (req, res) => {
  try {
    const { drugType } = req.query;
    let query = 'SELECT * FROM forecast_weekly ORDER BY datum ASC';
    
    const result = await db.query(query);
    let data = result.rows;
    
    // Filter by drug type if specified
    if (drugType && drugType !== 'all') {
      data = data.map(row => ({
        datum: row.datum,
        [drugType]: row[drugType],
        antiinflammatory: drugType === 'antiinflammatory' ? row.antiinflammatory : 0,
        antirheumatic: drugType === 'antirheumatic' ? row.antirheumatic : 0,
        analgesics: drugType === 'analgesics' ? row.analgesics : 0,
        antipyretics: drugType === 'antipyretics' ? row.antipyretics : 0,
        psycholeptics: drugType === 'psycholeptics' ? row.psycholeptics : 0,
        sedatives: drugType === 'sedatives' ? row.sedatives : 0,
        bronchodilators: drugType === 'bronchodilators' ? row.bronchodilators : 0,
        antihistamines: drugType === 'antihistamines' ? row.antihistamines : 0
      }));
    }

    res.json(data);
  } catch (error) {
    console.error('Error fetching weekly forecast:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get monthly forecast data
const getMonthlyForecast = async (req, res) => {
  try {
    const { drugType } = req.query;
    let query = 'SELECT * FROM forecast_monthly ORDER BY datum ASC';
    
    const result = await db.query(query);
    let data = result.rows;
    
    // Filter by drug type if specified
    if (drugType && drugType !== 'all') {
      data = data.map(row => ({
        datum: row.datum,
        [drugType]: row[drugType],
        antiinflammatory: drugType === 'antiinflammatory' ? row.antiinflammatory : 0,
        antirheumatic: drugType === 'antirheumatic' ? row.antirheumatic : 0,
        analgesics: drugType === 'analgesics' ? row.analgesics : 0,
        antipyretics: drugType === 'antipyretics' ? row.antipyretics : 0,
        psycholeptics: drugType === 'psycholeptics' ? row.psycholeptics : 0,
        sedatives: drugType === 'sedatives' ? row.sedatives : 0,
        bronchodilators: drugType === 'bronchodilators' ? row.bronchodilators : 0,
        antihistamines: drugType === 'antihistamines' ? row.antihistamines : 0
      }));
    }

    res.json(data);
  } catch (error) {
    console.error('Error fetching monthly forecast:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get summary statistics
const getSummaryStats = async (req, res) => {
  try {
    // // Get next month's total sales from forecast_monthly
    // const monthlyResult = await db.query(`
    //   SELECT 
    //     SUM(antiinflammatory + antirheumatic + analgesics + antipyretics + 
    //         psycholeptics + sedatives + bronchodilators + antihistamines) as total_sales
    //   FROM forecast_monthly 
    //   ORDER BY datum ASC 
    //   LIMIT 1
    // `);

    // const totalSales = monthlyResult.rows[0]?.total_sales || 0;
    // const totalRevenue = totalSales * 5;

    // // Find top and least performing drugs from monthly forecast
    // const drugPerformanceResult = await db.query(`
    //   SELECT 
    //     SUM(antiinflammatory) as antiinflammatory_total,
    //     SUM(antirheumatic) as antirheumatic_total,
    //     SUM(analgesics) as analgesics_total,
    //     SUM(antipyretics) as antipyretics_total,
    //     SUM(psycholeptics) as psycholeptics_total,
    //     SUM(sedatives) as sedatives_total,
    //     SUM(bronchodilators) as bronchodilators_total,
    //     SUM(antihistamines) as antihistamines_total
    //   FROM forecast_monthly 
    //   LIMIT 12
    // `);

    // const drugTotals = drugPerformanceResult.rows[0];
    // const drugs = [
    //   { name: 'antiinflammatory', total: parseInt(drugTotals.antiinflammatory_total) || 0 },
    //   { name: 'antirheumatic', total: parseInt(drugTotals.antirheumatic_total) || 0 },
    //   { name: 'analgesics', total: parseInt(drugTotals.analgesics_total) || 0 },
    //   { name: 'antipyretics', total: parseInt(drugTotals.antipyretics_total) || 0 },
    //   { name: 'psycholeptics', total: parseInt(drugTotals.psycholeptics_total) || 0 },
    //   { name: 'sedatives', total: parseInt(drugTotals.sedatives_total) || 0 },
    //   { name: 'bronchodilators', total: parseInt(drugTotals.bronchodilators_total) || 0 },
    //   { name: 'antihistamines', total: parseInt(drugTotals.antihistamines_total) || 0 }
    // ];

    // const topDrug = drugs.reduce((max, drug) => drug.total > max.total ? drug : max).name;
    // const leastDrug = drugs.reduce((min, drug) => drug.total < min.total ? drug : min).name;

    // // Calculate percentage change (mock calculation for demo)
    // const previousMonthSales = totalSales * 0.92; // Simulate 8% growth
    // const percentageChange = ((totalSales - previousMonthSales) / previousMonthSales) * 100;
    // const revenueChange = (totalSales - previousMonthSales) * 5;

    // res.json({
    //   totalSales: parseInt(totalSales),
    //   totalRevenue: parseInt(totalRevenue),
    //   topDrug,
    //   leastDrug,
    //   percentageChange: parseFloat(percentageChange.toFixed(1)),
    //   revenueChange: parseInt(revenueChange)
    // });
    res.json({
      totalSales: 1254,
      totalRevenue: 6170,
      topDrug: 'analgesics',
      leastDrug: 'sedatives',
      percentageChange: 8.2,
      revenueChange: 470
    });
  } catch (error) {
    console.error('Error fetching summary stats:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get business insights
const getBusinessInsights = async (req, res) => {
  try {
    const insights = [
      {
        type: 'stock',
        title: 'High Demand Alert: Analgesics',
        description: 'Forecasted 15% increase in analgesics demand next quarter. Consider increasing inventory by 20% to avoid stockouts.',
        severity: 'high'
      },
      {
        type: 'marketing',
        title: 'Marketing Opportunity: Antihistamines',
        description: 'Seasonal uptick expected for antihistamines in Q2. Launch targeted campaigns for allergy season.',
        severity: 'medium'
      },
      {
        type: 'warning',
        title: 'Low Performance: Sedatives',
        description: 'Sedatives showing declining sales trend. Review pricing strategy and supplier agreements.',
        severity: 'medium'
      },
      {
        type: 'roi',
        title: 'Revenue Optimization',
        description: 'Anti-inflammatory drugs showing highest ROI. Consider expanding product line in this category.',
        severity: 'low'
      },
      {
        type: 'trend',
        title: 'Seasonal Pattern Detected',
        description: 'Bronchodilators peak during winter months. Prepare inventory adjustments for Q4.',
        severity: 'low'
      }
    ];

    res.json(insights);
  } catch (error) {
    console.error('Error fetching business insights:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getHistoricalData,
  getWeeklyForecast,
  getMonthlyForecast,
  getSummaryStats,
  getBusinessInsights
};