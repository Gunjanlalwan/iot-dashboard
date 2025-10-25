export const generateDeviceData = (deviceId) => ({
  id: deviceId,
  name: `Device ${deviceId}`,
  temperature: Math.floor(Math.random() * 15) + 20, // 20-35°C
  humidity: Math.floor(Math.random() * 30) + 40,    // 40-70%
  status: Math.random() > 0.3, // 70% chance online
  lastUpdated: new Date().toISOString()
});

export const DEMO_DEVICES = [1, 2, 3, 4].map(id => generateDeviceData(id));

export const generateHistoricalData = (hours) => {
  const data = [];
  const now = new Date();
  
  for (let i = hours; i >= 0; i--) {
    const timestamp = new Date(now - i * 3600000);
    data.push({
      timestamp: timestamp.toISOString(),
      displayTime: timestamp.toLocaleString(),
      temperature: Math.floor(Math.random() * 15) + 20,
      humidity: Math.floor(Math.random() * 30) + 40
    });
  }
  
  return data;
};