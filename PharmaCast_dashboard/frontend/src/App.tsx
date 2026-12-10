import React from 'react';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import ForecastedData from './components/ForecastedData';
import HistoricalData from './components/HistoricalData';
import BusinessInsights from './components/BusinessInsights';

function App() {
  return (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: 'Verdana, Geneva, Tahoma, sans-serif' }}>
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <SummaryCards />
        <ForecastedData />
        <HistoricalData />
        <BusinessInsights />
      </main>
    </div>
  );
}

export default App;