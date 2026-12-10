import React, { useState, useEffect } from 'react';
import { BarChart3, Table } from 'lucide-react';
import Chart from './Chart';
import DataTable from './DataTable';
import { apiService } from '../services/api';
import { DrugData, DrugCategory, DRUG_CATEGORIES } from '../types';

const ForecastedData: React.FC = () => {
  const [data, setData] = useState<DrugData[]>([]);
  const [loading, setLoading] = useState(true);
  const [drugCategory, setDrugCategory] = useState<DrugCategory | 'all'>('all');
  const [timeRange, setTimeRange] = useState<'quartile' | 'year'>('quartile');
  const [viewMode, setViewMode] = useState<'chart' | 'table'>('chart');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const params = drugCategory !== 'all' ? { drugType: drugCategory } : {};
        
        if (timeRange === 'quartile') {
          const weeklyData = await apiService.getWeeklyForecast(params);
          setData(weeklyData);
        } else {
          const monthlyData = await apiService.getMonthlyForecast(params);
          setData(monthlyData);
        }
      } catch (error) {
        console.error('Error fetching forecast data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [drugCategory, timeRange]);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 lg:mb-0">Forecasted Data</h2>
        
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Drug Category Filter */}
          <select
            value={drugCategory}
            onChange={(e) => setDrugCategory(e.target.value as DrugCategory | 'all')}
            className="px-4 py-2 border border-[#EAEAEA] rounded-lg focus:ring-2 focus:ring-[#068FFF] focus:border-transparent"
          >
            <option value="all">All Drugs</option>
            {DRUG_CATEGORIES.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>

          {/* Time Range Filter */}
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as 'quartile' | 'year')}
            className="px-4 py-2 border border-[#EAEAEA] rounded-lg focus:ring-2 focus:ring-[#068FFF] focus:border-transparent"
          >
            <option value="quartile">Next Quartile</option>
            <option value="year">Next Year</option>
          </select>

          {/* View Toggle */}
          <div className="flex bg-[#EAEAEA] rounded-lg p-1">
            <button
              onClick={() => setViewMode('chart')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                viewMode === 'chart'
                  ? 'bg-[#068FFF] text-white'
                  : 'text-gray-600 hover:text-[#068FFF]'
              }`}
            >
              <BarChart3 className="h-4 w-4" />
              <span>Chart</span>
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                viewMode === 'table'
                  ? 'bg-[#068FFF] text-white'
                  : 'text-gray-600 hover:text-[#068FFF]'
              }`}
            >
              <Table className="h-4 w-4" />
              <span>Table</span>
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="h-96 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#068FFF]"></div>
        </div>
      ) : (
        <div>
          {viewMode === 'chart' ? (
            <Chart
              data={data}
              drugCategory={drugCategory}
              title={`${timeRange === 'quartile' ? 'Weekly' : 'Monthly'} Sales Forecast`}
            />
          ) : (
            <DataTable
              data={data}
              title={`${timeRange === 'quartile' ? 'Weekly' : 'Monthly'} Sales Forecast`}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default ForecastedData;