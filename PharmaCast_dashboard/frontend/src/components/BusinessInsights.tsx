import React, { useState, useEffect } from 'react';
import { 
  Lightbulb, 
  TrendingUp, 
  AlertTriangle, 
  Target, 
  DollarSign,
  Package
} from 'lucide-react';
import { apiService } from '../services/api';
import { BusinessInsight } from '../types';

const BusinessInsights: React.FC = () => {
  const [insights, setInsights] = useState<BusinessInsight[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const data = await apiService.getBusinessInsights();
        setInsights(data);
      } catch (error) {
        console.error('Error fetching business insights:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInsights();
  }, []);

  const getIcon = (type: string) => {
    switch (type) {
      case 'stock':
        return <Package className="h-5 w-5" />;
      case 'marketing':
        return <Target className="h-5 w-5" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5" />;
      case 'roi':
        return <DollarSign className="h-5 w-5" />;
      case 'trend':
        return <TrendingUp className="h-5 w-5" />;
      default:
        return <Lightbulb className="h-5 w-5" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'border-red-200 bg-red-50 text-red-800';
      case 'medium':
        return 'border-yellow-200 bg-yellow-50 text-yellow-800';
      case 'low':
        return 'border-green-200 bg-green-50 text-green-800';
      default:
        return 'border-[#EAEAEA] bg-gray-50 text-gray-800';
    }
  };

  const getIconColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'text-red-600';
      case 'medium':
        return 'text-yellow-600';
      case 'low':
        return 'text-green-600';
      default:
        return 'text-[#068FFF]';
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Lightbulb className="h-6 w-6 text-[#068FFF]" />
          <h2 className="text-2xl font-bold text-gray-800">Business Insights</h2>
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="border rounded-lg p-4 animate-pulse">
              <div className="h-4 bg-[#EAEAEA] rounded mb-2"></div>
              <div className="h-3 bg-[#EAEAEA] rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Lightbulb className="h-6 w-6 text-[#068FFF]" />
        <h2 className="text-2xl font-bold text-gray-800">Business Insights</h2>
      </div>

      <div className="space-y-4">
        {insights.length === 0 ? (
          <p className="text-[#B2B2B2] text-center py-8">
            No insights available at this time.
          </p>
        ) : (
          insights.map((insight, index) => (
            <div
              key={index}
              className={`border rounded-lg p-4 transition-colors hover:shadow-md ${getSeverityColor(insight.severity)}`}
            >
              <div className="flex items-start space-x-3">
                <div className={`flex-shrink-0 ${getIconColor(insight.severity)}`}>
                  {getIcon(insight.type)}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">
                    {insight.title}
                  </h3>
                  <p className="text-sm text-gray-700">
                    {insight.description}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSeverityColor(insight.severity)}`}>
                    {insight.severity.charAt(0).toUpperCase() + insight.severity.slice(1)}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default BusinessInsights;