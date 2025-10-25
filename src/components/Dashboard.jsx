import React, { useState } from 'react';
import LiveMonitor from './LiveMonitor';
import ThresholdSettings from './ThresholdSettings';
import HistoricalData from './HistoricalData';

const Dashboard = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('monitor');

  const tabs = [
    { id: 'monitor', label: 'Live Monitor' },
    { id: 'thresholds', label: 'Threshold Settings' },
    { id: 'historical', label: 'Historical Data' }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">IoT Dashboard</h1>
          <button
            onClick={onLogout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-6 border-b">
          <nav className="flex gap-4">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 font-medium border-b-2 ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'monitor' && <LiveMonitor />}
        {activeTab === 'thresholds' && <ThresholdSettings />}
        {activeTab === 'historical' && <HistoricalData />}
      </div>
    </div>
  );
};

export default Dashboard;