import React from 'react';

const DeviceCard = ({ device, thresholds, onToggle }) => {
  const tempAlert = device.temperature > thresholds.maxTemp || 
                    device.temperature < thresholds.minTemp;
  const humidityAlert = device.humidity > thresholds.maxHumidity || 
                        device.humidity < thresholds.minHumidity;
  const hasAlert = tempAlert || humidityAlert;

  return (
    <div className={`bg-white rounded-lg shadow-md p-6 border-2 ${
      hasAlert ? 'border-red-500' : 'border-gray-200'
    }`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold">{device.name}</h3>
          <p className="text-sm text-gray-500">ID: {device.id}</p>
        </div>
        <button
          onClick={() => onToggle(device.id)}
          className={`px-4 py-2 rounded ${
            device.status ? 'bg-green-500' : 'bg-gray-400'
          } text-white`}
        >
          {device.status ? 'ON' : 'OFF'}
        </button>
      </div>
      
      <div className="space-y-3">
        <div className={`p-3 rounded ${tempAlert ? 'bg-red-50' : 'bg-blue-50'}`}>
          <span className="text-sm font-medium">Temperature</span>
          <p className={`text-2xl font-bold ${
            tempAlert ? 'text-red-600' : 'text-blue-600'
          }`}>
            {device.temperature}°C
          </p>
        </div>
        
        <div className={`p-3 rounded ${humidityAlert ? 'bg-red-50' : 'bg-green-50'}`}>
          <span className="text-sm font-medium">Humidity</span>
          <p className={`text-2xl font-bold ${
            humidityAlert ? 'text-red-600' : 'text-green-600'
          }`}>
            {device.humidity}%
          </p>
        </div>
      </div>
    </div>
  );
};

export default DeviceCard;