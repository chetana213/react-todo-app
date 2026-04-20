import React from 'react';
import { Line } from 'react-chartjs-2';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend,
  Filler // Added for a better UI background under the line
} from 'chart.js';

// CRITICAL: You must register these components or the chart won't render
ChartJS.register(
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend,
  Filler
);

const WeatherChart = ({ temperatures }) => {
  // If there's no data yet, show a simple message instead of a broken chart
  if (!temperatures || temperatures.length === 0) {
    return (
      <div className="text-center mt-4 p-4 border rounded bg-light">
        <p className="text-muted">No historical data available to display.</p>
      </div>
    );
  }

  const data = {
    labels: temperatures.map((_, i) => `Point ${i + 1}`),
    datasets: [
      {
        label: 'Temperature (°C)',
        data: temperatures,
        borderColor: '#0d6efd', // Professional Blue
        backgroundColor: 'rgba(13, 110, 253, 0.1)',
        tension: 0.4, // Makes the line smooth/curvy
        fill: true,
        pointRadius: 5,
        pointHoverRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // Allows the chart to fit your container better
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: '5-Day Temperature Trend',
        font: { size: 18 }
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        title: {
          display: true,
          text: 'Celsius (°C)'
        }
      }
    }
  };

  return (
    <div className="mt-4 p-3 bg-white rounded shadow-sm" style={{ height: '350px' }}>
      <Line data={data} options={options} />
    </div>
  );
};

export default WeatherChart;