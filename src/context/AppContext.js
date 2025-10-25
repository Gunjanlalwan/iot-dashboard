import React, { createContext, useState, useEffect } from 'react';
import { DEMO_DEVICES } from '../utils/mockData';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [devices, setDevices] = useState(DEMO_DEVICES);
  
  // Load thresholds from localStorage
  const [thresholds, setThresholds] = useState(() => {
    const saved = localStorage.getItem('thresholds');
    return saved ? JSON.parse(saved) : {
      minTemp: 18,
      maxTemp: 30,
      minHumidity: 30,
      maxHumidity: 70
    };
  });

  // Save thresholds to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('thresholds', JSON.stringify(thresholds));
  }, [thresholds]);

  return (
    <AppContext.Provider value={{ devices, setDevices, thresholds, setThresholds }}>
      {children}
    </AppContext.Provider>
  );
};