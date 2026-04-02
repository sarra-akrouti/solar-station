import React from 'react';
import { Wifi, WifiOff } from 'lucide-react';

function Header({ isConnected }) {
  return (
    <header className="header">
      <div className="header-content">
        <h1>🔋 Station de Charge Solaire</h1>
        <div className="connection-status">
          {isConnected ? (
            <>
              <Wifi color="#4CAF50" size={24} />
              <span style={{ color: '#4CAF50' }}>Connecté</span>
            </>
          ) : (
            <>
              <WifiOff color="#f44336" size={24} />
              <span style={{ color: '#f44336' }}>Déconnecté</span>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;