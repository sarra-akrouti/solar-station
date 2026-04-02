import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function ChartPanel({ data }) {
  return (
    <div className="chart-panel">
      <h2>📊 Historique en Temps Réel</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="timestamp" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="voltage" stroke="#4CAF50" name="Tension (V)" />
          <Line type="monotone" dataKey="current" stroke="#2196F3" name="Courant (A)" />
          <Line type="monotone" dataKey="power" stroke="#FF9800" name="Puissance (W)" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ChartPanel;