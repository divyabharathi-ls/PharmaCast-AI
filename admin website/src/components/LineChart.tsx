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

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface DataPoint {
  datum: string;
  value: number;
}

interface LineChartProps {
  data: DataPoint[];
  title: string;
  color: string;
  category: string;
}

const LineChart: React.FC<LineChartProps> = ({ data, title, color, category }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: '2-digit'
    });
  };

  const chartData = {
    labels: data.map(point => formatDate(point.datum)),
    datasets: [
      {
        label: category === 'all' ? 'Total Sales' : category.charAt(0).toUpperCase() + category.slice(1),
        data: data.map(point => point.value),
        borderColor: color,
        backgroundColor: color + '20',
        pointBackgroundColor: color,
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        borderWidth: 2,
        tension: 0.1,
        fill: true,
      },
    ],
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
          color: '#000000',
        },
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        titleFont: {
          family: 'Verdana, Geneva, Tahoma, sans-serif',
          size: 12,
        },
        bodyFont: {
          family: 'Verdana, Geneva, Tahoma, sans-serif',
          size: 11,
        },
        cornerRadius: 6,
        callbacks: {
          label: function(context: any) {
            return `Sales: ${context.parsed.y.toLocaleString()}`;
          }
        }
      },
    },
    scales: {
      x: {
        display: true,
        title: {
          display: true,
          text: 'Week',
          font: {
            family: 'Verdana, Geneva, Tahoma, sans-serif',
            size: 12,
            weight: 'bold',
          },
          color: '#000000',
        },
        ticks: {
          font: {
            family: 'Verdana, Geneva, Tahoma, sans-serif',
            size: 10,
          },
          color: '#B2B2B2',
          maxTicksLimit: 10,
        },
        grid: {
          color: '#EAEAEA',
          lineWidth: 1,
        },
      },
      y: {
        display: true,
        title: {
          display: true,
          text: 'Sales Volume',
          font: {
            family: 'Verdana, Geneva, Tahoma, sans-serif',
            size: 12,
            weight: 'bold',
          },
          color: '#000000',
        },
        ticks: {
          font: {
            family: 'Verdana, Geneva, Tahoma, sans-serif',
            size: 10,
          },
          color: '#B2B2B2',
          callback: function(value: any) {
            return value.toLocaleString();
          }
        },
        grid: {
          color: '#EAEAEA',
          lineWidth: 1,
        },
      },
    },
    interaction: {
      intersect: false,
      mode: 'index' as const,
    },
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold text-black mb-6" style={{ fontFamily: 'Verdana, Geneva, Tahoma, sans-serif' }}>
        {title}
      </h2>
      <div className="h-80">
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
};

export default LineChart;