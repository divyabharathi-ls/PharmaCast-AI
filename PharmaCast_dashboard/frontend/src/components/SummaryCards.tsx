import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Crown, AlertTriangle, DollarSign } from 'lucide-react';
import { apiService } from '../services/api';
import { SummaryStats } from '../types';

const SummaryCards: React.FC = () => {
  const [stats, setStats] = useState<SummaryStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await apiService.getSummaryStats();
        setStats(data);
      } catch (error) {
        console.error('Error fetching summary stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
            <div className="h-4 bg-[#EAEAEA] rounded mb-2"></div>
            <div className="h-8 bg-[#EAEAEA] rounded mb-2"></div>
            <div className="h-3 bg-[#EAEAEA] rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!stats) return null;

  const isPositiveChange = stats.percentageChange >= 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Monthly Revenue Card */}
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Monthly Forecast</h3>
          <DollarSign className="h-6 w-6 text-[#068FFF]" />
        </div>
        <div className="space-y-2">
          <p className="text-2xl font-bold text-[#068FFF]">
            {stats.totalSales.toLocaleString()} units
          </p>
          <p className="text-xl font-semibold text-green-600">
            ${stats.totalRevenue.toLocaleString()} revenue
          </p>
          <p className="text-sm text-[#B2B2B2]">
            Based on $5 per unit average
          </p>
        </div>
      </div>

      {/* Top & Least Performing Drugs */}
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Drug Performance</h3>
          <Crown className="h-6 w-6 text-[#068FFF]" />
        </div>
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-4 w-4 text-green-500" />
            <div>
              <p className="text-sm font-medium text-gray-800">Top Seller</p>
              <p className="text-lg font-bold text-[#068FFF] capitalize">
                {stats.topDrug.replace(/([A-Z])/g, ' $1').trim()}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-4 w-4 text-orange-500" />
            <div>
              <p className="text-sm font-medium text-gray-800">Needs Attention</p>
              <p className="text-lg font-bold text-orange-600 capitalize">
                {stats.leastDrug.replace(/([A-Z])/g, ' $1').trim()}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Month-over-Month Change */}
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Growth Trend</h3>
          {isPositiveChange ? (
            <TrendingUp className="h-6 w-6 text-green-500" />
          ) : (
            <TrendingDown className="h-6 w-6 text-red-500" />
          )}
        </div>
        <div className="space-y-2">
          <p className={`text-2xl font-bold ${isPositiveChange ? 'text-green-600' : 'text-red-600'}`}>
            {isPositiveChange ? '+' : ''}{stats.percentageChange.toFixed(1)}%
          </p>
          <p className={`text-lg font-semibold ${stats.revenueChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {stats.revenueChange >= 0 ? '+' : ''}${Math.abs(stats.revenueChange).toLocaleString()}
          </p>
          <p className="text-sm text-[#B2B2B2]">
            Compared to previous month
          </p>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;