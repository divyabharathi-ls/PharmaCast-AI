import axios from 'axios';
import { DrugData, SummaryStats, BusinessInsight } from '../types';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  // Get historical data
  getHistoricalData: async (params?: {
    drugType?: string;
    year?: number;
    quartile?: string;
  }): Promise<DrugData[]> => {
    const response = await api.get('/historical', { params });
    return response.data;
  },

  // Get weekly forecast data
  getWeeklyForecast: async (params?: {
    drugType?: string;
  }): Promise<DrugData[]> => {
    const response = await api.get('/forecast/weekly', { params });
    return response.data;
  },

  // Get monthly forecast data
  getMonthlyForecast: async (params?: {
    drugType?: string;
  }): Promise<DrugData[]> => {
    const response = await api.get('/forecast/monthly', { params });
    return response.data;
  },

  // Get summary statistics
  getSummaryStats: async (): Promise<SummaryStats> => {
    const response = await api.get('/summary');
    return response.data;
  },

  // Get business insights
  getBusinessInsights: async (): Promise<BusinessInsight[]> => {
    const response = await api.get('/insights');
    return response.data;
  },
};