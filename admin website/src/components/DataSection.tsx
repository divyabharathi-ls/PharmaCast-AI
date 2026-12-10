import React, { useState, useEffect } from 'react';
import LineChart from './LineChart';
import CategoryDropdown from './CategoryDropdown';
import { Loader2, AlertCircle } from 'lucide-react';

interface DataPoint {
  datum: string;
  value: number;
}

interface Category {
  value: string;
  label: string;
}

interface DataSectionProps {
  title: string;
  apiEndpoint: string;
  chartColor: string;
}

const DataSection: React.FC<DataSectionProps> = ({ title, apiEndpoint, chartColor }) => {
  const [data, setData] = useState<DataPoint[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch categories on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/categories');
        const result = await response.json();
        
        if (result.success) {
          setCategories(result.categories);
        }
      } catch (err) {
        console.error('Error fetching categories:', err);
      }
    };

    fetchCategories();
  }, []);

  // Fetch data when component mounts or category changes
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch(`http://localhost:3001${apiEndpoint}?category=${selectedCategory}`);
        const result = await response.json();
        
        if (result.success) {
          setData(result.data);
        } else {
          throw new Error(result.error || 'Failed to fetch data');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedCategory, apiEndpoint]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-black mb-6" style={{ fontFamily: 'Verdana, Geneva, Tahoma, sans-serif' }}>
          {title}
        </h2>
        <div className="flex items-center justify-center h-64 text-red-600">
          <AlertCircle className="w-6 h-6 mr-2" />
          <span style={{ fontFamily: 'Verdana, Geneva, Tahoma, sans-serif' }}>
            Error loading data: {error}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-2xl font-bold text-black" style={{ fontFamily: 'Verdana, Geneva, Tahoma, sans-serif' }}>
          {title}
        </h2>
        <div className="w-full sm:w-64">
          <CategoryDropdown
            value={selectedCategory}
            onChange={handleCategoryChange}
            categories={categories}
          />
        </div>
      </div>

      {loading ? (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-center h-80">
            <Loader2 className="w-8 h-8 animate-spin text-[#068FFF]" />
            <span className="ml-2 text-[#B2B2B2]" style={{ fontFamily: 'Verdana, Geneva, Tahoma, sans-serif' }}>
              Loading chart data...
            </span>
          </div>
        </div>
      ) : (
        <LineChart
          data={data}
          title=""
          color={chartColor}
          category={selectedCategory}
        />
      )}
    </div>
  );
};

export default DataSection;