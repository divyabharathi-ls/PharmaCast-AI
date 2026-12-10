import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { DrugData, DrugCategory, DRUG_CATEGORIES } from '../types';
import { format } from 'date-fns';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface ChartProps {
  data: DrugData[];
  drugCategory: DrugCategory | 'all';
  title: string;
}

const Chart: React.FC<ChartProps> = ({ data, drugCategory, title }) => {
  const colors = [
    '#068FFF', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8'
  ];

  const getChartData = () => {
    if (!data || data.length === 0) {
      return {
        labels: [],
        datasets: []
      };
    }

    const labels = data.map(item => format(new Date(item.datum), 'MMM dd, yyyy'));

    if (drugCategory === 'all') {
      const datasets = DRUG_CATEGORIES.map((category, index) => ({
        label: category.label,
        data: data.map(item => item[category.value]),
        borderColor: colors[index % colors.length],
        backgroundColor: `${colors[index % colors.length]}20`,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
      }));

      return { labels, datasets };
    } else {
      const categoryLabel = DRUG_CATEGORIES.find(cat => cat.value === drugCategory)?.label || drugCategory;
      
      return {
        labels,
        datasets: [{
          label: categoryLabel,
          data: data.map(item => item[drugCategory]),
          borderColor: colors[0],
          backgroundColor: `${colors[0]}20`,
          tension: 0.4,
          pointRadius: 4,
          pointHoverRadius: 6,
          fill: true,
        }]
      };
    }
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          font: {
            family: 'Verdana, Geneva, Tahoma, sans-serif',
            size: 12,
          },
          padding: 20,
        },
      },
      title: {
        display: true,
        text: title,
        font: {
          family: 'Verdana, Geneva, Tahoma, sans-serif',
          size: 16,
          weight: 'bold' as const,
        },
        padding: {
          top: 10,
          bottom: 30,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleFont: {
          family: 'Verdana, Geneva, Tahoma, sans-serif',
        },
        bodyFont: {
          family: 'Verdana, Geneva, Tahoma, sans-serif',
        },
        callbacks: {
          label: function(context: any) {
            return `${context.dataset.label}: ${context.formattedValue} units`;
          }
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          font: {
            family: 'Verdana, Geneva, Tahoma, sans-serif',
          },
        },
        grid: {
          color: '#EAEAEA',
        },
      },
      x: {
        ticks: {
          font: {
            family: 'Verdana, Geneva, Tahoma, sans-serif',
          },
          maxRotation: 45,
        },
        grid: {
          color: '#EAEAEA',
        },
      },
    },
  };

  return (
    <div className="h-96">
      <Line data={getChartData()} options={options} />
    </div>
  );
};

export default Chart;