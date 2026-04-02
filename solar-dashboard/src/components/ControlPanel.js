import React from 'react';
import { Power } from 'lucide-react';

function ControlPanel({ port1, port2, onTogglePort }) {
  return (
    <div className="control-panel">
      <h2>⚙️ Contrôles</h2>
      <div className="control-buttons">
        <button 
          className={`control-btn ${port1 ? 'active' : ''}`}
          onClick={() => onTogglePort(1)}
        >
          <Power size={20} />
          Port USB 1: {port1 ? 'ON' : 'OFF'}
        </button>
        <button 
          className={`control-btn ${port2 ? 'active' : ''}`}
          onClick={() => onTogglePort(2)}
        >
          <Power size={20} />
          Port USB 2: {port2 ? 'ON' : 'OFF'}
        </button>
      </div>
    </div>
  );
}

export default ControlPanel;