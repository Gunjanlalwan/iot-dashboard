import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const ThresholdSettings = () => {
  const { thresholds, setThresholds } = useContext(AppContext);
  const [localThresholds, setLocalThresholds] = useState(thresholds);

  const handleSave = () => {
    setThresholds(localThresholds);
    alert('Thresholds saved successfully!');
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Threshold Settings</h2>
      
      <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl">
        <h3 className="text-lg font-semibold mb-4">Global Thresholds</h3>
        
        <div className="space-y-6">
          {/* Temperature */}
          <div>
            <h4 className="font-medium mb-3">Temperature Limits (°C)</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-2">Minimum</label>
                <input
                  type="number"
                  value={localThresholds.minTemp}
                  onChange={(e) => setLocalThresholds({
                    ...localThresholds, 
                    minTemp: Number(e.target.value)
                  })}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm mb-2">Maximum</label>
                <input
                  type="number"
                  value={localThresholds.maxTemp}
                  onChange={(e) => setLocalThresholds({
                    ...localThresholds, 
                    maxTemp: Number(e.target.value)
                  })}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
            </div>
          </div>
          
          {/* Humidity */}
          <div>
            <h4 className="font-medium mb-3">Humidity Limits (%)</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-2">Minimum</label>
                <input
                  type="number"
                  value={localThresholds.minHumidity}
                  onChange={(e) => setLocalThresholds({
                    ...localThresholds, 
                    minHumidity: Number(e.target.value)
                  })}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm mb-2">Maximum</label>
                <input
                  type="number"
                  value={localThresholds.maxHumidity}
                  onChange={(e) => setLocalThresholds({
                    ...localThresholds, 
                    maxHumidity: Number(e.target.value)
                  })}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
            </div>
          </div>
          
          <button
            onClick={handleSave}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Save Thresholds
          </button>
        </div>
      </div>
    </div>
  );
};

export default ThresholdSettings;