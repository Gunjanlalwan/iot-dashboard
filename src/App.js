import React, { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import { AppProvider } from './context/AppContext';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <AppProvider>
      {isLoggedIn ? (
        <Dashboard onLogout={() => setIsLoggedIn(false)} />
      ) : (
        <Login onLogin={() => setIsLoggedIn(true)} />
      )}
    </AppProvider>
  );
}

export default App;