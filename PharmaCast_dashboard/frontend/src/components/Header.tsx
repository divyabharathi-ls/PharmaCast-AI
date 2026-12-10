import React from 'react';
import { Activity } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center space-x-3">
          <Activity className="h-8 w-8 text-[#068FFF]" />
          <div>
            <h1 className="text-3xl font-bold">
              <span className="text-[#068FFF]">Pharma</span>
              <span className="text-black">Cast AI</span>
            </h1>
            <p className="text-sm text-[#B2B2B2] mt-1">
              Advanced pharmaceutical sales forecasting and analytics platform
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;