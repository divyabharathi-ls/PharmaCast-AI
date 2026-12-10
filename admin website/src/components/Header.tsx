import React from 'react';
import { Activity } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center gap-3">
          <Activity className="w-8 h-8 text-[#068FFF]" />
          <div>
            <h1 className="text-3xl font-bold" style={{ fontFamily: 'Verdana, Geneva, Tahoma, sans-serif' }}>
              <span className="text-[#068FFF]">Pharma</span>
              <span className="text-black">Cast AI</span>
            </h1>
            <p className="text-sm text-[#B2B2B2] mt-1" style={{ fontFamily: 'Verdana, Geneva, Tahoma, sans-serif' }}>
              Advanced pharmaceutical sales forecasting and analytics platform
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;