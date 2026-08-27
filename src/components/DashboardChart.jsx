import React, { useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function DashboardChart({ weeklySteps, theme }) {
  const chartRef = useRef(null);

  const isDark = theme === 'dark';
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const gridColor = isDark ? 'rgba(51, 65, 85, 0.2)' : 'rgba(226, 232, 240, 0.6)';

  const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Steps Walked',
        data: weeklySteps,
        backgroundColor: 'rgba(55, 114, 255, 0.85)',
        hoverBackgroundColor: '#3772ff',
        borderRadius: 8,
        borderSkipped: false
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: isDark ? '#0f172a' : '#ffffff',
        titleColor: isDark ? '#f8fafc' : '#1e293b',
        bodyColor: isDark ? '#f8fafc' : '#1e293b',
        borderColor: 'rgba(55, 114, 255, 0.3)',
        borderWidth: 1,
        displayColors: false,
        callbacks: {
          label: function(context) {
            return ` ${context.parsed.y.toLocaleString()} steps`;
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: textColor,
          font: {
            family: 'Plus Jakarta Sans',
            weight: '600'
          }
        }
      },
      y: {
        grid: {
          color: gridColor
        },
        ticks: {
          color: textColor,
          font: {
            family: 'Plus Jakarta Sans',
            weight: '600'
          },
          callback: function(value) {
            return value >= 1000 ? (value / 1000) + 'k' : value;
          }
        }
      }
    }
  };

  return (
    <div className="chart-container" style={{ height: '300px', position: 'relative' }}>
      <Bar ref={chartRef} data={data} options={options} />
    </div>
  );
}
