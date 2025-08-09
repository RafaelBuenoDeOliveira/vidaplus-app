import React, { useState } from 'react';
import './App.css';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Navbar from './components/Navbar';

function App() {
  const [logado, setLogado] = useState(false);

  const handleLogin = () => {
    setLogado(true);
  };

  const containerClassName = logado ? 'app-container-dashboard' : 'app-container-login';

  return (
    <div className={containerClassName}>
      {logado ? (
        <>
          <Navbar />
          <Dashboard />
        </>
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;