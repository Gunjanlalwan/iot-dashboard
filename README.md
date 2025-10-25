# IoT Device Dashboard

A React-based Single Page Application for monitoring IoT devices in real-time.

## Features

- 🔐 User Authentication
- 📊 Live Device Monitoring (updates every 5 seconds)
- ⚠️ Threshold Alerts
- 📈 Real-time Charts
- ⚙️ Configurable Thresholds
- 📜 Historical Data Visualization
- 📥 CSV Data Export
- 📱 Mobile Responsive

## Technology Stack

- React.js (Functional Components & Hooks)
- Recharts (Data Visualization)
- Tailwind CSS (Styling)
- Context API (State Management)
- localStorage (Data Persistence)

## Setup Instructions

1. Clone the repository:
```bash
git clone <your-repo-url>
cd iot-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open http://localhost:3000 in your browser

## Login Credentials

- Email: `admin@example.com`
- Password: `password123`

## Features Details

### Live Monitor
- Displays 4 IoT devices
- Real-time temperature and humidity updates
- Visual alerts for threshold violations
- ON/OFF device toggle
- Live trend charts

### Threshold Settings
- Set minimum and maximum limits for temperature
- Set minimum and maximum limits for humidity
- Settings persist in localStorage

### Historical Data
- View historical trends
- Filter by device
- Filter by time range (24h, 7 days, 3 months)
- Export data to CSV

## Project Structure
```
src/
├── components/
│   ├── Login.js
│   ├── Dashboard.js
│   ├── LiveMonitor.js
│   ├── ThresholdSettings.js
│   ├── HistoricalData.js
│   └── DeviceCard.js
├── context/
│   └── AppContext.js
├── utils/
│   └── mockData.js
├── App.js
└── index.js
```

## Deployment

Deploy to Vercel, Netlify, or GitHub Pages:
```bash
npm run build
```

## Sample CSV Export

The CSV export includes:
- Timestamp
- Device Name
- Temperature (°C)
- Humidity (%)