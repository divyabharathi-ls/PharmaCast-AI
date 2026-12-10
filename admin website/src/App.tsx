import React from 'react';
import Header from './components/Header';
import DataSection from './components/DataSection';

function App() {
  return (
    <div className="min-h-screen bg-[#EAEAEA]" style={{ fontFamily: 'Verdana, Geneva, Tahoma, sans-serif' }}>
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-12">
          {/* Forecast Section */}
          <DataSection
            title="Forecasted Data"
            apiEndpoint="/api/forecast_weekly"
            chartColor="#068FFF"
          />

          {/* Test Data Section */}
          <DataSection
            title="Test Data"
            apiEndpoint="/api/historical_data"
            chartColor="#000000"
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-[#B2B2B2]" style={{ fontFamily: 'Verdana, Geneva, Tahoma, sans-serif' }}>
            © 2025 PharmaCast AI. Advanced pharmaceutical analytics platform.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;