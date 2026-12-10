import React, { useState, useEffect } from 'react';
import { BarChart3, Table } from 'lucide-react';
import Chart from './Chart';
import DataTable from './DataTable';
import { apiService } from '../services/api';
import { DrugData, DrugCategory, DRUG_CATEGORIES } from '../types';

const HistoricalData: React.FC = () => {
  const [data, setData] = useState<DrugData[]>([]);
  const [loading, setLoading] = useState(true);
  const [drugCategory, setDrugCategory] = useState<DrugCategory | 'all'>('all');
  const [year, setYear] = useState<number | 'all'>('all');
  const [quartile, setQuartile] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'chart' | 'table'>('chart');

  const years = [2014, 2015, 2016, 2017, 2018, 2019];
  const quartiles = [
    { value: 'all', label: 'All Quarters' },
    { value: 'Q1', label: 'Q1 (Jan-Mar)' },
    { value: 'Q2', label: 'Q2 (Apr-Jun)' },
    { value: 'Q3', label: 'Q3 (Jul-Sep)' },
    { value: 'Q4', label: 'Q4 (Oct-Dec)' },
  ];

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const params: any = {};
        if (drugCategory !== 'all') params.drugType = drugCategory;
        if (year !== 'all') params.year = year;
        if (quartile !== 'all') params.quartile = quartile;

        const historicalData = await apiService.getHistoricalData(params);
        setData(historicalData);
      } catch (error) {
        console.error('Error fetching historical data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [drugCategory, year, quartile]);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 lg:mb-0">Historical Data</h2>
        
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

          {/* Year Filter */}
          <select
            value={year}
            onChange={(e) => setYear(e.target.value === 'all' ? 'all' : parseInt(e.target.value))}
            className="px-4 py-2 border border-[#EAEAEA] rounded-lg focus:ring-2 focus:ring-[#068FFF] focus:border-transparent"
          >
            <option value="all">All Years</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>

          {/* Quartile Filter */}
          <select
            value={quartile}
            onChange={(e) => setQuartile(e.target.value)}
            className="px-4 py-2 border border-[#EAEAEA] rounded-lg focus:ring-2 focus:ring-[#068FFF] focus:border-transparent"
          >
            {quartiles.map((q) => (
              <option key={q.value} value={q.value}>
                {q.label}
              </option>
            ))}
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
              title="Historical Sales Data"
            />
          ) : (
            <DataTable
              data={data}
              title="Historical Sales Data"
            />
          )}
        </div>
      )}
    </div>
  );
};

export default HistoricalData;