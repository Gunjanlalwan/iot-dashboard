import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/AppContext';
import DeviceCard from './DeviceCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const LiveMonitor = () => {
  const { devices, setDevices, thresholds } = useContext(AppContext);
  const [chartData, setChartData] = useState([]);

  // Update device data every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setDevices(prev => prev.map(d => ({
        ...d,
        temperature: Math.floor(Math.random() * 15) + 20,
        humidity: Math.floor(Math.random() * 30) + 40,
        lastUpdated: new Date().toISOString()
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, [setDevices]);

  // Update chart data when devices change
  useEffect(() => {
    const newDataPoint = {
      time: new Date().toLocaleTimeString(),
      avgTemp: devices.reduce((sum, d) => sum + d.temperature, 0) / devices.length,
      avgHumidity: devices.reduce((sum, d) => sum + d.humidity, 0) / devices.length
    };
    
    setChartData(prev => [...prev.slice(-20), newDataPoint]);
  }, [devices]);

  const toggleDevice = (id) => {
    setDevices(prev => prev.map(d => 
      d.id === id ? { ...d, status: !d.status } : d
    ));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Live Monitor</h2>
      
      {/* Device Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {devices.map(device => (
          <DeviceCard
            key={device.id}
            device={device}
            thresholds={thresholds}
            onToggle={toggleDevice}
          />
        ))}
      </div>
      
      {/* Live Chart */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold mb-4">Live Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="avgTemp" stroke="#3B82F6" name="Avg Temperature (°C)" />
            <Line type="monotone" dataKey="avgHumidity" stroke="#10B981" name="Avg Humidity (%)" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default LiveMonitor;