import React from 'react';
import { AlertTriangle, Info, CheckCircle } from 'lucide-react';

function AlertPanel({ alerts }) {
  const getIcon = (type) => {
    switch(type) {
      case 'danger': return <AlertTriangle color="#f44336" />;
      case 'warning': return <AlertTriangle color="#FF9800" />;
      case 'info': return <Info color="#2196F3" />;
      default: return <CheckCircle color="#4CAF50" />;
    }
  };

  return (
    <div className="alert-panel">
      <h2>🔔 Alertes</h2>
      <div className="alerts-list">
        {alerts.length === 0 ? (
          <div className="alert-item success">
            <CheckCircle color="#4CAF50" />
            <span>Système OK</span>
          </div>
        ) : (
          alerts.map((alert, index) => (
            <div key={index} className={`alert-item ${alert.type}`}>
              {getIcon(alert.type)}
              <span>{alert.message}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AlertPanel;