import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { generateHistoricalData } from '../utils/mockData';

const HistoricalData = () => {
  const { devices } = useContext(AppContext);
  const [selectedDevice, setSelectedDevice] = useState('all');
  const [timeRange, setTimeRange] = useState('24h');
  const [historicalData, setHistoricalData] = useState([]);

  useEffect(() => {
    const hours = timeRange === '24h' ? 24 : timeRange === '7d' ? 168 : 2160;
    const data = generateHistoricalData(hours).map(item => ({
      ...item,
      device: selectedDevice === 'all' ? 'All Devices' : `Device ${selectedDevice}`
    }));
    setHistoricalData(data);
  }, [selectedDevice, timeRange]);

  const exportToCSV = () => {
    const headers = ['Timestamp', 'Device', 'Temperature (°C)', 'Humidity (%)'];
    const csvContent = [
      headers.join(','),
      ...historicalData.map(row => 
        [row.timestamp, row.device, row.temperature, row.humidity].join(',')
      )
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `iot-data-${new Date().toISOString()}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Historical Data</h2>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        {/* Filters */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1">
            <label className="block text-sm font-medium mb-2">Device</label>
            <select
              value={selectedDevice}
              onChange={(e) => setSelectedDevice(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
            >
              <option value="all">All Devices</option>
              {devices.map(d => (
                <option key={d.id} value={d.id}>Device {d.id}</option>
              ))}
            </select>
          </div>
          
          <div className="flex-1">
            <label className="block text-sm font-medium mb-2">Time Range</label>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
            >
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="3m">Last 3 Months</option>
            </select>
          </div>
          
          <div className="flex items-end">
            <button
              onClick={exportToCSV}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
            >
              Export CSV
            </button>
          </div>
        </div>
        
        {/* Chart */}
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={historicalData.slice(-100)}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="displayTime" 
              angle={-45} 
              textAnchor="end" 
              height={100} 
            />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="temperature" stroke="#3B82F6" name="Temperature (°C)" />
            <Line type="monotone" dataKey="humidity" stroke="#10B981" name="Humidity (%)" />
          </LineChart>
        </ResponsiveContainer>
        
        <p className="text-sm text-gray-600 mt-4">
          Showing {historicalData.length} data points
        </p>
      </div>
    </div>
  );
};

export default HistoricalData;