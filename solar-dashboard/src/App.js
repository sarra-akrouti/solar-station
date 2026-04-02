import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  Battery, Sun, Thermometer, Cloud, Zap, Droplets, Wind, 
  Power, Wifi, WifiOff, TrendingUp, TrendingDown, Activity, 
  AlertTriangle, CheckCircle, Info, RefreshCw, Download,
  Shield, Cpu, Settings, BarChart3, Home, Moon, Calendar,
  Clock, DollarSign, Leaf, Users, Bell, Save, Trash2,
  Plus, Minus, Edit2, Eye, Database, Server, HardDrive
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer, Line, LineChart,
  BarChart, Bar, PieChart, Pie, Cell, RadarChart, 
  PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ComposedChart
} from 'recharts';

export default function SolarDashboard() {
  const [sensorData, setSensorData] = useState({
    voltage: 12.4,
    current: 2.1,
    power: 12.5,
    soc: 85,
    temperature: 25.5,
    humidity: 65,
    dust: 35,
    rain: false,
    port1: true,
    port2: false,
    batteryHealth: 92,
    efficiency: 87.5
  });

  const [dataHistory, setDataHistory] = useState([]);
  const [hourlyData, setHourlyData] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [isConnected, setIsConnected] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [darkMode, setDarkMode] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState('30m');
  
  // Settings state
  const [settings, setSettings] = useState({
    autoMode: true,
    batteryProtection: true,
    maxChargeCurrent: 5,
    minBatteryVoltage: 11.0,
    maxBatteryVoltage: 14.4,
    temperatureLimit: 45,
    notifications: true,
    dataLogging: true,
    systemName: 'Solar Station #1',
    location: 'Tunis, Tunisia'
  });

  // Generate sample data for 24 hours
  const generateHourlyData = useCallback(() => {
    const hours = Array.from({ length: 24 }, (_, i) => {
      const hour = i.toString().padStart(2, '0');
      const isSunnyHour = i >= 6 && i <= 18;
      return {
        hour: `${hour}:00`,
        production: isSunnyHour ? Math.floor(50 + Math.random() * 150) : Math.floor(Math.random() * 20),
        consumption: Math.floor(30 + Math.random() * 80),
        efficiency: isSunnyHour ? 70 + Math.random() * 25 : 20 + Math.random() * 30,
        solarIrradiance: isSunnyHour ? 400 + Math.random() * 600 : Math.random() * 100
      };
    });
    setHourlyData(hours);
  }, []);

  // Data for Analytics tab
  const weeklyData = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => ({
      day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
      production: Math.floor(800 + Math.random() * 400),
      consumption: Math.floor(600 + Math.random() * 300),
      saved: Math.floor(200 + Math.random() * 200)
    }));
  }, []);

  const monthlyData = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
      production: Math.floor(15000 + Math.random() * 10000),
      cost: Math.floor(100 + Math.random() * 50)
    }));
  }, []);

  // System performance metrics
  const performanceMetrics = useMemo(() => ({
    mpptEfficiency: 98.2,
    inverterEfficiency: 96.5,
    chargeControllerTemp: 32.5,
    batteryTemp: 28.3,
    panelTemp: 45.2,
    systemUptime: 99.7,
    totalCycles: 342,
    capacityRetention: 94.5
  }), []);

  // Radar data for performance
  const radarData = useMemo(() => [
    { subject: 'Efficiency', A: sensorData.efficiency, fullMark: 100 },
    { subject: 'Health', A: sensorData.batteryHealth, fullMark: 100 },
    { subject: 'Performance', A: performanceMetrics.mpptEfficiency, fullMark: 100 },
    { subject: 'Temperature', A: 100 - (sensorData.temperature / 50 * 100), fullMark: 100 },
    { subject: 'Charge', A: sensorData.soc, fullMark: 100 }
  ], [sensorData, performanceMetrics]);

  useEffect(() => {
    generateHourlyData();
  }, [generateHourlyData]);

  // Simulate intermittent connection
  useEffect(() => {
    const simulateConnection = () => {
      setIsConnected(prev => {
        if (Math.random() < 0.02) return !prev;
        return prev;
      });
    };

    const connectionInterval = setInterval(simulateConnection, 10000);
    return () => clearInterval(connectionInterval);
  }, []);

  // Periodic data update
  useEffect(() => {
    const interval = setInterval(() => {
      const newData = {
        voltage: (12 + Math.random() * 2).toFixed(2),
        current: (Math.random() * 3).toFixed(2),
        power: (Math.random() * 15).toFixed(2),
        soc: Math.max(0, Math.min(100, sensorData.soc + (Math.random() - 0.5) * 2)),
        temperature: (20 + Math.random() * 15).toFixed(1),
        humidity: Math.floor(40 + Math.random() * 40),
        dust: Math.floor(Math.random() * 100),
        rain: Math.random() > 0.8,
        batteryHealth: Math.max(80, sensorData.batteryHealth - Math.random() * 0.01),
        efficiency: 85 + Math.random() * 10,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        port1: sensorData.port1,
        port2: sensorData.port2
      };

      setSensorData(newData);
      setDataHistory(prev => {
        const updated = [...prev, newData];
        return updated.slice(-30);
      });
      checkAlerts(newData);
    }, 2000);

    return () => clearInterval(interval);
  }, [sensorData.port1, sensorData.port2, sensorData.soc, sensorData.batteryHealth]);

  // Alert checking
  const checkAlerts = useCallback((data) => {
    const newAlerts = [];
    
    if (data.soc < 20) {
      newAlerts.push({ 
        type: 'danger', 
        message: '⚡ Battery very low - Critical charge', 
        time: new Date().toLocaleTimeString(),
        priority: 1 
      });
    } else if (data.soc < 30) {
      newAlerts.push({ 
        type: 'warning', 
        message: '⚠️ Battery low', 
        time: new Date().toLocaleTimeString(),
        priority: 2 
      });
    }
    
    if (parseFloat(data.temperature) > 40) {
      newAlerts.push({ 
        type: 'danger', 
        message: '🔥 Temperature very critical', 
        time: new Date().toLocaleTimeString(),
        priority: 1 
      });
    } else if (parseFloat(data.temperature) > 35) {
      newAlerts.push({ 
        type: 'warning', 
        message: '🌡️ High temperature', 
        time: new Date().toLocaleTimeString(),
        priority: 2 
      });
    }
    
    if (data.rain) {
      newAlerts.push({ 
        type: 'info', 
        message: '🌧️ Rain detected - Protection activated', 
        time: new Date().toLocaleTimeString(),
        priority: 3 
      });
    }
    
    if (data.dust > 80) {
      newAlerts.push({ 
        type: 'danger', 
        message: '💨 Dangerous dust level', 
        time: new Date().toLocaleTimeString(),
        priority: 1 
      });
    } else if (data.dust > 60) {
      newAlerts.push({ 
        type: 'warning', 
        message: '💨 Excessive dust', 
        time: new Date().toLocaleTimeString(),
        priority: 2 
      });
    }

    if (data.batteryHealth < 85) {
      newAlerts.push({
        type: 'warning',
        message: '🔋 Battery health degraded',
        time: new Date().toLocaleTimeString(),
        priority: 2
      });
    }

    setAlerts(prev => {
      const combined = [...newAlerts, ...prev];
      return combined
        .sort((a, b) => a.priority - b.priority)
        .slice(0, 5);
    });
  }, []);

  const togglePort = useCallback((port) => {
    setSensorData(prev => ({
      ...prev,
      [`port${port}`]: !prev[`port${port}`]
    }));
  }, []);

  const refreshData = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      generateHourlyData();
      setIsLoading(false);
    }, 1000);
  }, [generateHourlyData]);

  const downloadReport = useCallback(() => {
    const report = {
      timestamp: new Date().toISOString(),
      sensorData,
      alerts,
      efficiency: sensorData.efficiency,
      weeklyData,
      monthlyData,
      settings
    };
    
    const dataStr = JSON.stringify(report, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `solar-report-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  }, [sensorData, alerts, weeklyData, monthlyData, settings]);

  // Data for pie chart
  const energyData = useMemo(() => [
    { 
      name: 'Production', 
      value: parseFloat(sensorData.power) || 0,
      color: '#4ade80' 
    },
    { 
      name: 'Consumption', 
      value: (parseFloat(sensorData.power) * 0.7) || 0,
      color: '#3b82f6' 
    },
    { 
      name: 'Loss', 
      value: (parseFloat(sensorData.power) * 0.1) || 0,
      color: '#fbbf24' 
    },
  ], [sensorData.power]);

  const COLORS = ['#4ade80', '#3b82f6', '#fbbf24', '#ef4444'];

  // Function to save settings
  const handleSaveSettings = useCallback(() => {
    localStorage.setItem('solarSettings', JSON.stringify(settings));
    alert('Settings saved successfully!');
  }, [settings]);

  // Function to reset settings
  const handleResetSettings = useCallback(() => {
    if (window.confirm('Are you sure you want to reset all settings?')) {
      setSettings({
        autoMode: true,
        batteryProtection: true,
        maxChargeCurrent: 5,
        minBatteryVoltage: 11.0,
        maxBatteryVoltage: 14.4,
        temperatureLimit: 45,
        notifications: true,
        dataLogging: true,
        systemName: 'Solar Station #1',
        location: 'Tunis, Tunisia'
      });
      alert('Settings reset!');
    }
  }, []);

  // StatCard component
  const StatCard = React.memo(({ title, value, subValue, icon: Icon, color, trend, unit }) => (
    <div className="stat-card">
      <div className="stat-header">
        <div className="stat-icon" style={{ background: `${color}15` }}>
          <Icon size={24} color={color} strokeWidth={2.5} />
        </div>
        <div className="stat-trend">
          {trend.startsWith('+') ? 
            <TrendingUp size={16} color="#4ade80" /> : 
            <TrendingDown size={16} color="#ef4444" />}
          <span style={{ color: trend.startsWith('+') ? '#4ade80' : '#ef4444' }}>
            {trend}
          </span>
        </div>
      </div>
      <div className="stat-body">
        <h3>{title}</h3>
        <div className="stat-value" style={{ color }}>
          {value}<span className="stat-unit">{unit}</span>
        </div>
        <div className="stat-sub">{subValue}</div>
      </div>
      <div className="stat-glow" style={{ background: `${color}20` }}></div>
    </div>
  ));

  // ProgressRing component
  const ProgressRing = React.memo(({ progress, color, size = 120, label, sublabel }) => {
    const radius = (size - 20) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;

    return (
      <div className="progress-ring-container">
        <svg width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="10"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            style={{ transition: 'stroke-dashoffset 0.5s ease' }}
          />
        </svg>
        <div className="progress-text">
          <div className="progress-value">{progress.toFixed(1)}%</div>
          <div className="progress-label">{label}</div>
          {sublabel && <div className="progress-sublabel">{sublabel}</div>}
        </div>
      </div>
    );
  });

  return (
    <div className={`dashboard ${darkMode ? 'dark' : 'light'}`}>
      <style>{`
        :root {
          --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          --card-bg: rgba(255, 255, 255, 0.05);
          --text-primary: #fff;
          --text-secondary: #a0aec0;
          --border-color: rgba(255, 255, 255, 0.1);
        }
        
        .dashboard.light {
          --card-bg: rgba(255, 255, 255, 0.9);
          --text-primary: #1a202c;
          --text-secondary: #718096;
          --border-color: rgba(0, 0, 0, 0.1);
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          min-height: 100vh;
          color: var(--text-primary);
          transition: all 0.3s ease;
        }
        
        .dark {
          background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
        }
        
        .dashboard {
          max-width: 1800px;
          margin: 0 auto;
          padding: 20px;
          animation: fadeIn 0.6s ease;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        
        @keyframes slideIn {
          from { transform: translateX(-20px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        /* Header */
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          padding: 25px 30px;
          background: var(--card-bg);
          backdrop-filter: blur(20px);
          border-radius: 20px;
          border: 1px solid var(--border-color);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }
        
        .header-left h1 {
          font-size: 28px;
          font-weight: 700;
          background: var(--primary-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 5px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .header-left p {
          color: var(--text-secondary);
          font-size: 14px;
        }
        
        .header-actions {
          display: flex;
          gap: 15px;
          align-items: center;
        }
        
        .action-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          color: var(--text-primary);
          font-weight: 500;
          font-size: 14px;
        }
        
        .action-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(102, 126, 234, 0.2);
        }
        
        .action-btn.primary {
          background: var(--primary-gradient);
          border: none;
          color: white;
        }
        
        .action-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        
        .connection-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          background: ${isConnected ? 'rgba(74, 222, 128, 0.1)' : 'rgba(239, 68, 68, 0.1)'};
          border: 1px solid ${isConnected ? 'rgba(74, 222, 128, 0.3)' : 'rgba(239, 68, 68, 0.3)'};
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          color: ${isConnected ? '#4ade80' : '#ef4444'};
          animation: pulse 2s infinite;
        }
        
        /* Tabs */
        .tabs {
          display: flex;
          gap: 10px;
          margin-bottom: 25px;
          background: var(--card-bg);
          backdrop-filter: blur(20px);
          border-radius: 12px;
          padding: 8px;
          border: 1px solid var(--border-color);
        }
        
        .tab {
          flex: 1;
          padding: 12px 24px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 600;
          color: var(--text-secondary);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        
        .tab.active {
          background: var(--primary-gradient);
          color: white;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }
        
        .tab:hover:not(.active) {
          background: rgba(255, 255, 255, 0.05);
        }
        
        /* Time Range Selector */
        .time-range-selector {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }
        
        .time-range-btn {
          padding: 8px 16px;
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 500;
          color: var(--text-secondary);
          transition: all 0.3s ease;
        }
        
        .time-range-btn.active {
          background: var(--primary-gradient);
          color: white;
          border-color: transparent;
        }
        
        /* Stats Grid */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
          margin-bottom: 25px;
        }
        
        .stat-card {
          position: relative;
          padding: 25px;
          background: var(--card-bg);
          backdrop-filter: blur(20px);
          border-radius: 20px;
          border: 1px solid var(--border-color);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
        }
        
        .stat-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
          border-color: rgba(255, 255, 255, 0.2);
        }
        
        .stat-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 15px;
        }
        
        .stat-icon {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.3s ease;
        }
        
        .stat-card:hover .stat-icon {
          transform: scale(1.1) rotate(5deg);
        }
        
        .stat-trend {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          font-weight: 600;
        }
        
        .stat-body h3 {
          color: var(--text-secondary);
          font-size: 13px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 8px;
        }
        
        .stat-value {
          font-size: 32px;
          font-weight: 700;
          margin-bottom: 5px;
          display: flex;
          align-items: baseline;
        }
        
        .stat-unit {
          font-size: 16px;
          opacity: 0.8;
          margin-left: 4px;
          font-weight: 500;
        }
        
        .stat-sub {
          color: var(--text-secondary);
          font-size: 13px;
        }
        
        .stat-glow {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 4px;
          filter: blur(8px);
        }
        
        /* Charts Grid */
        .charts-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 20px;
          margin-bottom: 25px;
        }
        
        @media (max-width: 1200px) {
          .charts-grid {
            grid-template-columns: 1fr;
          }
        }
        
        .chart-card {
          padding: 25px;
          background: var(--card-bg);
          backdrop-filter: blur(20px);
          border-radius: 20px;
          border: 1px solid var(--border-color);
        }
        
        .chart-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        
        .chart-header h2 {
          font-size: 18px;
          font-weight: 600;
        }
        
        /* Battery Section */
        .battery-section {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-bottom: 25px;
        }
        
        @media (max-width: 1024px) {
          .battery-section {
            grid-template-columns: 1fr;
          }
        }
        
        .battery-card {
          padding: 30px;
          background: var(--card-bg);
          backdrop-filter: blur(20px);
          border-radius: 20px;
          border: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        
        .progress-ring-container {
          position: relative;
          display: inline-block;
          margin-bottom: 20px;
        }
        
        .progress-text {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
        }
        
        .progress-value {
          font-size: 28px;
          font-weight: 700;
          color: #4ade80;
        }
        
        .progress-label {
          font-size: 14px;
          color: var(--text-secondary);
          margin-top: 5px;
        }
        
        .progress-sublabel {
          font-size: 12px;
          color: var(--text-secondary);
          opacity: 0.7;
        }
        
        .battery-info {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        
        .battery-stat {
          display: flex;
          justify-content: space-between;
          padding: 10px 15px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 10px;
        }
        
        .battery-stat-label {
          color: var(--text-secondary);
          font-size: 13px;
        }
        
        .battery-stat-value {
          font-weight: 600;
          color: #4ade80;
        }
        
        /* Bottom Grid */
        .bottom-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        
        @media (max-width: 768px) {
          .bottom-grid {
            grid-template-columns: 1fr;
          }
        }
        
        /* Control Panel */
        .control-panel, .alerts-panel {
          padding: 25px;
          background: var(--card-bg);
          backdrop-filter: blur(20px);
          border-radius: 20px;
          border: 1px solid var(--border-color);
        }
        
        .control-panel h2, .alerts-panel h2 {
          font-size: 18px;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .alerts-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        
        .alerts-count {
          background: var(--primary-gradient);
          color: white;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }
        
        .control-grid {
          display: grid;
          gap: 15px;
        }
        
        .control-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 20px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 12px;
          transition: all 0.3s ease;
        }
        
        .control-item:hover {
          background: rgba(255, 255, 255, 0.06);
        }
        
        .control-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .control-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(102, 126, 234, 0.15);
        }
        
        .control-text h4 {
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 3px;
        }
        
        .control-text p {
          font-size: 12px;
          color: var(--text-secondary);
        }
        
        /* Toggle Switch */
        .toggle {
          position: relative;
          width: 50px;
          height: 26px;
          background: #2d3748;
          border-radius: 20px;
          cursor: pointer;
          transition: background 0.3s ease;
        }
        
        .toggle.active {
          background: var(--primary-gradient);
        }
        
        .toggle-slider {
          position: absolute;
          top: 3px;
          left: 3px;
          width: 20px;
          height: 20px;
          background: white;
          border-radius: 50%;
          transition: transform 0.3s ease;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        
        .toggle.active .toggle-slider {
          transform: translateX(24px);
        }
        
        /* Alerts */
        .alerts-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          max-height: 300px;
          overflow-y: auto;
        }
        
        .alert-item {
          display: flex;
          gap: 12px;
          padding: 15px;
          border-radius: 12px;
          animation: slideIn 0.3s ease;
        }
        
        .alert-content {
          flex: 1;
        }
        
        .alert-message {
          font-weight: 600;
          margin-bottom: 3px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .alert-time {
          font-size: 11px;
          color: var(--text-secondary);
        }
        
        .alert-priority {
          display: inline-block;
          padding: 2px 8px;
          border-radius: 10px;
          font-size: 10px;
          font-weight: 600;
          text-transform: uppercase;
        }
        
        .priority-1 { background: rgba(239, 68, 68, 0.2); color: #ef4444; }
        .priority-2 { background: rgba(251, 191, 36, 0.2); color: #fbbf24; }
        .priority-3 { background: rgba(59, 130, 246, 0.2); color: #3b82f6; }
        
        .alert-item.success { 
          background: rgba(74, 222, 128, 0.1); 
          border-left: 3px solid #4ade80; 
        }
        .alert-item.info { 
          background: rgba(59, 130, 246, 0.1); 
          border-left: 3px solid #3b82f6; 
        }
        .alert-item.warning { 
          background: rgba(251, 191, 36, 0.1); 
          border-left: 3px solid #fbbf24; 
        }
        .alert-item.danger { 
          background: rgba(239, 68, 68, 0.1); 
          border-left: 3px solid #ef4444; 
        }
        
        .loading-spinner {
          animation: spin 1s linear infinite;
        }

        /* Settings Section */
        .settings-section {
          display: grid;
          gap: 20px;
        }

        .settings-card {
          padding: 25px;
          background: var(--card-bg);
          backdrop-filter: blur(20px);
          border-radius: 20px;
          border: 1px solid var(--border-color);
        }

        .settings-card h3 {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--text-primary);
        }

        .settings-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 0;
          border-bottom: 1px solid var(--border-color);
        }

        .settings-row:last-child {
          border-bottom: none;
        }

        .settings-label {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .settings-label h4 {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .settings-label p {
          font-size: 12px;
          color: var(--text-secondary);
        }

        .settings-input {
          padding: 8px 15px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          color: var(--text-primary);
          font-size: 14px;
          width: 200px;
        }

        .settings-input:focus {
          outline: none;
          border-color: #667eea;
          background: rgba(255, 255, 255, 0.08);
        }

        .settings-actions {
          display: flex;
          gap: 15px;
          margin-top: 20px;
        }

        .settings-btn {
          flex: 1;
          padding: 12px 20px;
          border: none;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .settings-btn.primary {
          background: var(--primary-gradient);
          color: white;
        }

        .settings-btn.secondary {
          background: rgba(239, 68, 68, 0.2);
          color: #ef4444;
          border: 1px solid rgba(239, 68, 68, 0.3);
        }

        .settings-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
        }

        /* Analytics Section */
        .analytics-grid {
          display: grid;
          gap: 20px;
          margin-bottom: 25px;
        }

        .analytics-summary {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          margin-bottom: 20px;
        }

        .summary-card {
          padding: 20px;
          background: var(--card-bg);
          backdrop-filter: blur(20px);
          border-radius: 15px;
          border: 1px solid var(--border-color);
          text-align: center;
        }

        .summary-card h4 {
          font-size: 12px;
          color: var(--text-secondary);
          margin-bottom: 10px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .summary-value {
          font-size: 24px;
          font-weight: 700;
          color: #4ade80;
          margin-bottom: 5px;
        }

        .summary-change {
          font-size: 11px;
          color: var(--text-secondary);
        }

        /* Performance Section */
        .performance-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
          margin-bottom: 25px;
        }

        .metric-card {
          padding: 20px;
          background: var(--card-bg);
          backdrop-filter: blur(20px);
          border-radius: 15px;
          border: 1px solid var(--border-color);
        }

        .metric-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }

        .metric-title {
          font-size: 14px;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .metric-value {
          font-size: 28px;
          font-weight: 700;
          color: #4ade80;
        }

        .metric-bar {
          width: 100%;
          height: 8px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          overflow: hidden;
          margin-top: 10px;
        }

        .metric-fill {
          height: 100%;
          background: var(--primary-gradient);
          border-radius: 10px;
          transition: width 0.5s ease;
        }
        
        /* Responsive */
        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .header {
            flex-direction: column;
            gap: 15px;
            text-align: center;
          }
          
          .header-actions {
            width: 100%;
            flex-wrap: wrap;
            justify-content: center;
          }
          
          .tabs {
            flex-direction: column;
          }

          .battery-section {
            grid-template-columns: 1fr;
          }

          .performance-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Header */}
      <div className="header">
        <div className="header-left">
          <h1><Zap size={32} /> Solar Charging Station</h1>
          <p>Real-Time Monitoring & Control</p>
        </div>
        <div className="header-actions">
          <button 
            className="action-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            <Moon size={18} />
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
          <button 
            className={`action-btn ${isLoading ? 'loading' : ''}`}
            onClick={refreshData}
            disabled={isLoading}
          >
            <RefreshCw size={18} className={isLoading ? 'loading-spinner' : ''} />
            Refresh
          </button>
          <button 
            className="action-btn primary"
            onClick={downloadReport}
          >
            <Download size={18} />
            Download
          </button>
          <div className="connection-badge">
            {isConnected ? <Wifi size={18} /> : <WifiOff size={18} />}
            {isConnected ? 'Connected' : 'Disconnected'}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <div 
          className={`tab ${activeTab === 'overview' ? 'active' : ''}`} 
          onClick={() => setActiveTab('overview')}
        >
          <Home size={18} />
          Overview
        </div>
        <div 
          className={`tab ${activeTab === 'analytics' ? 'active' : ''}`} 
          onClick={() => setActiveTab('analytics')}
        >
          <BarChart3 size={18} />
          Analytics
        </div>
        <div 
          className={`tab ${activeTab === 'performance' ? 'active' : ''}`} 
          onClick={() => setActiveTab('performance')}
        >
          <Cpu size={18} />
          Performance
        </div>
        <div 
          className={`tab ${activeTab === 'settings' ? 'active' : ''}`} 
          onClick={() => setActiveTab('settings')}
        >
          <Settings size={18} />
          Settings
        </div>
      </div>

      {/* OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="overview-content">
          {/* Time Range Selector */}
          <div className="time-range-selector">
            {['30m', '1h', '6h', '24h', '7d'].map(range => (
              <button
                key={range}
                className={`time-range-btn ${selectedTimeRange === range ? 'active' : ''}`}
                onClick={() => setSelectedTimeRange(range)}
              >
                {range}
              </button>
            ))}
          </div>

          {/* Stats Grid */}
          <div className="stats-grid">
            <StatCard 
              title="Solar Production"
              value={sensorData.power}
              unit="W"
              subValue="Current power"
              icon={Sun}
              color="#4ade80"
              trend="+12.5%"
            />
            <StatCard 
              title="Battery"
              value={sensorData.soc}
              unit="%"
              subValue={`${sensorData.voltage}V • ${sensorData.current}A`}
              icon={Battery}
              color="#3b82f6"
              trend="+3.2%"
            />
            <StatCard 
              title="Temperature"
              value={sensorData.temperature}
              unit="°C"
              subValue="System nominal"
              icon={Thermometer}
              color="#fbbf24"
              trend="-2.1%"
            />
            <StatCard 
              title="Efficiency"
              value={sensorData.efficiency.toFixed(1)}
              unit="%"
              subValue="Overall performance"
              icon={Activity}
              color="#a78bfa"
              trend="+5.3%"
            />
          </div>

          {/* Charts Grid */}
          <div className="charts-grid">
            {/* Production Chart */}
            <div className="chart-card">
              <div className="chart-header">
                <h2>📈 Production & Consumption (24h)</h2>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={hourlyData}>
                  <defs>
                    <linearGradient id="productionGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4ade80" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#4ade80" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis 
                    dataKey="hour" 
                    stroke="var(--text-secondary)" 
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke="var(--text-secondary)" 
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      background: 'rgba(30, 30, 46, 0.95)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="production" 
                    stroke="#4ade80" 
                    fill="url(#productionGradient)"
                    strokeWidth={2}
                    name="Production (W)"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="consumption" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    name="Consumption (W)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Energy Distribution Pie Chart */}
            <div className="chart-card">
              <div className="chart-header">
                <h2>🥧 Energy Distribution</h2>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={energyData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {energyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value) => [`${parseFloat(value).toFixed(1)}W`, 'Value']}
                    contentStyle={{
                      background: 'rgba(30, 30, 46, 0.95)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Battery Section */}
          <div className="battery-section">
            <div className="battery-card">
              <ProgressRing 
                progress={sensorData.soc} 
                color="#4ade80" 
                label="Charge"
                sublabel={`${sensorData.soc.toFixed(1)}%`}
              />
              <div className="battery-info">
                <div className="battery-stat">
                  <span className="battery-stat-label">Voltage</span>
                  <span className="battery-stat-value">{sensorData.voltage}V</span>
                </div>
                <div className="battery-stat">
                  <span className="battery-stat-label">Current</span>
                  <span className="battery-stat-value">{sensorData.current}A</span>
                </div>
                <div className="battery-stat">
                  <span className="battery-stat-label">Power</span>
                  <span className="battery-stat-value">{sensorData.power}W</span>
                </div>
              </div>
            </div>

            <div className="battery-card">
              <ProgressRing 
                progress={sensorData.batteryHealth} 
                color="#3b82f6" 
                label="Health"
                sublabel={`${sensorData.batteryHealth.toFixed(1)}%`}
              />
              <div className="battery-info">
                <div className="battery-stat">
                  <span className="battery-stat-label">Cycles</span>
                  <span className="battery-stat-value">342</span>
                </div>
                <div className="battery-stat">
                  <span className="battery-stat-label">Capacity</span>
                  <span className="battery-stat-value">24Ah</span>
                </div>
                <div className="battery-stat">
                  <span className="battery-stat-label">Status</span>
                  <span className="battery-stat-value">Excellent</span>
                </div>
              </div>
            </div>

            <div className="battery-card">
              <ProgressRing 
                progress={sensorData.efficiency} 
                color="#fbbf24" 
                label="Efficiency"
                sublabel={`${sensorData.efficiency.toFixed(1)}%`}
              />
              <div className="battery-info">
                <div className="battery-stat">
                  <span className="battery-stat-label">MPPT</span>
                  <span className="battery-stat-value">98%</span>
                </div>
                <div className="battery-stat">
                  <span className="battery-stat-label">Charger</span>
                  <span className="battery-stat-value">95%</span>
                </div>
                <div className="battery-stat">
                  <span className="battery-stat-label">System</span>
                  <span className="battery-stat-value">{sensorData.efficiency.toFixed(1)}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Controls & Alerts */}
          <div className="bottom-grid">
            <div className="control-panel">
              <div className="alerts-header">
                <h2><Zap size={20} /> Port Controls</h2>
                <Shield size={20} color="#4ade80" />
              </div>
              <div className="control-grid">
                <div className="control-item">
                  <div className="control-info">
                    <div className="control-icon">
                      <Power size={20} color="#667eea" />
                    </div>
                    <div className="control-text">
                      <h4>USB Port 1 - Fast Charging</h4>
                      <p>{sensorData.port1 ? '3.1A @ 5V' : 'Inactive'}</p>
                    </div>
                  </div>
                  <div className={`toggle ${sensorData.port1 ? 'active' : ''}`} onClick={() => togglePort(1)}>
                    <div className="toggle-slider"></div>
                  </div>
                </div>

                <div className="control-item">
                  <div className="control-info">
                    <div className="control-icon">
                      <Power size={20} color="#667eea" />
                    </div>
                    <div className="control-text">
                      <h4>USB Port 2 - PD 45W</h4>
                      <p>{sensorData.port2 ? '20V @ 2.25A' : 'Inactive'}</p>
                    </div>
                  </div>
                  <div className={`toggle ${sensorData.port2 ? 'active' : ''}`} onClick={() => togglePort(2)}>
                    <div className="toggle-slider"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="alerts-panel">
              <div className="alerts-header">
                <h2><Activity size={20} /> Alerts & Notifications</h2>
                <span className="alerts-count">{alerts.length}</span>
              </div>
              <div className="alerts-list">
                {alerts.length === 0 ? (
                  <div className="alert-item success">
                    <CheckCircle size={20} color="#4ade80" />
                    <div className="alert-content">
                      <div className="alert-message">System Operational</div>
                      <div className="alert-time">All parameters are normal</div>
                    </div>
                  </div>
                ) : (
                  alerts.map((alert, i) => (
                    <div key={i} className={`alert-item ${alert.type}`}>
                      {alert.type === 'danger' && <AlertTriangle size={20} color="#ef4444" />}
                      {alert.type === 'warning' && <AlertTriangle size={20} color="#fbbf24" />}
                      {alert.type === 'info' && <Info size={20} color="#3b82f6" />}
                      <div className="alert-content">
                        <div className="alert-message">
                          {alert.message}
                          <span className={`alert-priority priority-${alert.priority}`}>
                            {alert.priority === 1 ? 'Critical' : alert.priority === 2 ? 'Important' : 'Info'}
                          </span>
                        </div>
                        <div className="alert-time">{alert.time}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className="analytics-content">
          {/* Summary Cards */}
          <div className="analytics-summary">
            <div className="summary-card">
              <h4>Total Production</h4>
              <div className="summary-value">156.4 kWh</div>
              <div className="summary-change">+18% this month</div>
            </div>
            <div className="summary-card">
              <h4>Savings</h4>
              <div className="summary-value">$42.80</div>
              <div className="summary-change">+22% this month</div>
            </div>
            <div className="summary-card">
              <h4>CO₂ Avoided</h4>
              <div className="summary-value">78.2 kg</div>
              <div className="summary-change">+15% this month</div>
            </div>
            <div className="summary-card">
              <h4>Runtime</h4>
              <div className="summary-value">672 h</div>
              <div className="summary-change">99.7% uptime</div>
            </div>
          </div>

          {/* Weekly Production */}
          <div className="chart-card" style={{ marginBottom: '20px' }}>
            <div className="chart-header">
              <h2><Calendar size={20} /> Weekly Production</h2>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <ComposedChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis 
                  dataKey="day" 
                  stroke="var(--text-secondary)" 
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="var(--text-secondary)" 
                  style={{ fontSize: '12px' }}
                />
                <Tooltip 
                  contentStyle={{
                    background: 'rgba(30, 30, 46, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
                <Legend />
                <Bar dataKey="production" fill="#4ade80" name="Production (Wh)" />
                <Bar dataKey="consumption" fill="#3b82f6" name="Consumption (Wh)" />
                <Line 
                  type="monotone" 
                  dataKey="saved" 
                  stroke="#fbbf24" 
                  strokeWidth={2}
                  name="Saved (Wh)"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          {/* Monthly Trends */}
          <div className="charts-grid">
            <div className="chart-card">
              <div className="chart-header">
                <h2><TrendingUp size={20} /> Annual Trend</h2>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis 
                    dataKey="month" 
                    stroke="var(--text-secondary)" 
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke="var(--text-secondary)" 
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      background: 'rgba(30, 30, 46, 0.95)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="production" 
                    stroke="#4ade80" 
                    strokeWidth={3}
                    name="Production (Wh)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-card">
              <div className="chart-header">
                <h2><DollarSign size={20} /> Cost Avoided</h2>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis 
                    dataKey="month" 
                    stroke="var(--text-secondary)" 
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke="var(--text-secondary)" 
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      background: 'rgba(30, 30, 46, 0.95)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                    formatter={(value) => [`$${value}`, 'Savings']}
                  />
                  <Bar dataKey="cost" fill="#fbbf24" name="Cost Avoided ($)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Environmental Impact */}
          <div className="stats-grid" style={{ marginTop: '20px' }}>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#4ade8015' }}>
                <Leaf size={24} color="#4ade80" />
              </div>
              <div className="stat-body">
                <h3>Trees Equivalent</h3>
                <div className="stat-value" style={{ color: '#4ade80' }}>
                  12<span className="stat-unit">trees</span>
                </div>
                <div className="stat-sub">CO₂ absorbed equivalent</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#3b82f615' }}>
                <Cloud size={24} color="#3b82f6" />
              </div>
              <div className="stat-body">
                <h3>Emissions Avoided</h3>
                <div className="stat-value" style={{ color: '#3b82f6' }}>
                  234<span className="stat-unit">kg</span>
                </div>
                <div className="stat-sub">CO₂ not emitted this year</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#fbbf2415' }}>
                <Zap size={24} color="#fbbf24" />
              </div>
              <div className="stat-body">
                <h3>Green Energy</h3>
                <div className="stat-value" style={{ color: '#fbbf24' }}>
                  1,847<span className="stat-unit">kWh</span>
                </div>
                <div className="stat-sub">Total cumulative production</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PERFORMANCE */}
      {activeTab === 'performance' && (
        <div className="performance-content">
          {/* Performance Metrics Grid */}
          <div className="performance-grid">
            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-title">MPPT Efficiency</span>
                <Cpu size={20} color="#4ade80" />
              </div>
              <div className="metric-value">{performanceMetrics.mpptEfficiency}%</div>
              <div className="metric-bar">
                <div className="metric-fill" style={{ width: `${performanceMetrics.mpptEfficiency}%` }}></div>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-title">Inverter</span>
                <Zap size={20} color="#3b82f6" />
              </div>
              <div className="metric-value">{performanceMetrics.inverterEfficiency}%</div>
              <div className="metric-bar">
                <div className="metric-fill" style={{ width: `${performanceMetrics.inverterEfficiency}%` }}></div>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-title">System Uptime</span>
                <Activity size={20} color="#fbbf24" />
              </div>
              <div className="metric-value">{performanceMetrics.systemUptime}%</div>
              <div className="metric-bar">
                <div className="metric-fill" style={{ width: `${performanceMetrics.systemUptime}%` }}></div>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-title">Capacity Retention</span>
                <Battery size={20} color="#a78bfa" />
              </div>
              <div className="metric-value">{performanceMetrics.capacityRetention}%</div>
              <div className="metric-bar">
                <div className="metric-fill" style={{ width: `${performanceMetrics.capacityRetention}%` }}></div>
              </div>
            </div>
          </div>

          {/* Temperature Monitoring */}
          <div className="chart-card" style={{ marginBottom: '20px' }}>
            <div className="chart-header">
              <h2><Thermometer size={20} /> Thermal Monitoring</h2>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={[
                { name: 'Controller', temp: performanceMetrics.chargeControllerTemp },
                { name: 'Battery', temp: performanceMetrics.batteryTemp },
                { name: 'Panel', temp: performanceMetrics.panelTemp },
                { name: 'System', temp: parseFloat(sensorData.temperature) }
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis 
                  dataKey="name" 
                  stroke="var(--text-secondary)" 
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="var(--text-secondary)" 
                  style={{ fontSize: '12px' }}
                />
                <Tooltip 
                  contentStyle={{
                    background: 'rgba(30, 30, 46, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                  formatter={(value) => [`${value}°C`, 'Temperature']}
                />
                <Bar dataKey="temp" fill="#fbbf24" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Performance Radar */}
          <div className="charts-grid">
            <div className="chart-card">
              <div className="chart-header">
                <h2><Activity size={20} /> Performance Analysis</h2>
              </div>
              <ResponsiveContainer width="100%" height={350}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis dataKey="subject" stroke="var(--text-secondary)" />
                  <PolarRadiusAxis stroke="var(--text-secondary)" />
                  <Radar 
                    name="Performance" 
                    dataKey="A" 
                    stroke="#667eea" 
                    fill="#667eea" 
                    fillOpacity={0.3} 
                  />
                  <Tooltip 
                    contentStyle={{
                      background: 'rgba(30, 30, 46, 0.95)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-card">
              <div className="chart-header">
                <h2><Database size={20} /> System Statistics</h2>
              </div>
              <div className="battery-info" style={{ padding: '20px 0' }}>
                <div className="battery-stat">
                  <span className="battery-stat-label">Charge Cycles</span>
                  <span className="battery-stat-value">{performanceMetrics.totalCycles}</span>
                </div>
                <div className="battery-stat">
                  <span className="battery-stat-label">MPPT Efficiency</span>
                  <span className="battery-stat-value">{performanceMetrics.mpptEfficiency}%</span>
                </div>
                <div className="battery-stat">
                  <span className="battery-stat-label">Controller Temp</span>
                  <span className="battery-stat-value">{performanceMetrics.chargeControllerTemp}°C</span>
                </div>
                <div className="battery-stat">
                  <span className="battery-stat-label">Battery Temp</span>
                  <span className="battery-stat-value">{performanceMetrics.batteryTemp}°C</span>
                </div>
                <div className="battery-stat">
                  <span className="battery-stat-label">Panel Temp</span>
                  <span className="battery-stat-value">{performanceMetrics.panelTemp}°C</span>
                </div>
                <div className="battery-stat">
                  <span className="battery-stat-label">System Uptime</span>
                  <span className="battery-stat-value">{performanceMetrics.systemUptime}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* System Health */}
          <div className="stats-grid" style={{ marginTop: '20px' }}>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#4ade8015' }}>
                <Shield size={24} color="#4ade80" />
              </div>
              <div className="stat-body">
                <h3>Battery Status</h3>
                <div className="stat-value" style={{ color: '#4ade80' }}>
                  Excellent
                </div>
                <div className="stat-sub">Health: {sensorData.batteryHealth.toFixed(1)}%</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#3b82f615' }}>
                <Server size={24} color="#3b82f6" />
              </div>
              <div className="stat-body">
                <h3>System</h3>
                <div className="stat-value" style={{ color: '#3b82f6' }}>
                  Optimal
                </div>
                <div className="stat-sub">All components OK</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: '#fbbf2415' }}>
                <HardDrive size={24} color="#fbbf24" />
              </div>
              <div className="stat-body">
                <h3>Storage</h3>
                <div className="stat-value" style={{ color: '#fbbf24' }}>
                  2.4 GB
                </div>
                <div className="stat-sub">Historical data</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SETTINGS */}
      {activeTab === 'settings' && (
        <div className="settings-section">
          {/* General Settings */}
          <div className="settings-card">
            <h3><Settings size={20} /> General Settings</h3>
            <div className="settings-row">
              <div className="settings-label">
                <h4>System Name</h4>
                <p>Your station identifier</p>
              </div>
              <input 
                type="text" 
                className="settings-input" 
                value={settings.systemName}
                onChange={(e) => setSettings({...settings, systemName: e.target.value})}
              />
            </div>
            <div className="settings-row">
              <div className="settings-label">
                <h4>Location</h4>
                <p>Geographic location</p>
              </div>
              <input 
                type="text" 
                className="settings-input" 
                value={settings.location}
                onChange={(e) => setSettings({...settings, location: e.target.value})}
              />
            </div>
          </div>

          {/* Battery Settings */}
          <div className="settings-card">
            <h3><Battery size={20} /> Battery Configuration</h3>
            <div className="settings-row">
              <div className="settings-label">
                <h4>Max Charge Current</h4>
                <p>Charge current limit (A)</p>
              </div>
              <input 
                type="number" 
                className="settings-input" 
                value={settings.maxChargeCurrent}
                onChange={(e) => setSettings({...settings, maxChargeCurrent: parseFloat(e.target.value)})}
                step="0.1"
              />
            </div>
            <div className="settings-row">
              <div className="settings-label">
                <h4>Min Battery Voltage</h4>
                <p>Minimum discharge voltage (V)</p>
              </div>
              <input 
                type="number" 
                className="settings-input" 
                value={settings.minBatteryVoltage}
                onChange={(e) => setSettings({...settings, minBatteryVoltage: parseFloat(e.target.value)})}
                step="0.1"
              />
            </div>
            <div className="settings-row">
              <div className="settings-label">
                <h4>Max Battery Voltage</h4>
                <p>Maximum charge voltage (V)</p>
              </div>
              <input 
                type="number" 
                className="settings-input" 
                value={settings.maxBatteryVoltage}
                onChange={(e) => setSettings({...settings, maxBatteryVoltage: parseFloat(e.target.value)})}
                step="0.1"
              />
            </div>
            <div className="settings-row">
              <div className="settings-label">
                <h4>Battery Protection</h4>
                <p>Enable deep discharge protection</p>
              </div>
              <div 
                className={`toggle ${settings.batteryProtection ? 'active' : ''}`} 
                onClick={() => setSettings({...settings, batteryProtection: !settings.batteryProtection})}
              >
                <div className="toggle-slider"></div>
              </div>
            </div>
          </div>

          {/* System Settings */}
          <div className="settings-card">
            <h3><Cpu size={20} /> System Configuration</h3>
            <div className="settings-row">
              <div className="settings-label">
                <h4>Auto Mode</h4>
                <p>Automatic charge management</p>
              </div>
              <div 
                className={`toggle ${settings.autoMode ? 'active' : ''}`} 
                onClick={() => setSettings({...settings, autoMode: !settings.autoMode})}
              >
                <div className="toggle-slider"></div>
              </div>
            </div>
            <div className="settings-row">
              <div className="settings-label">
                <h4>Temperature Limit</h4>
                <p>Maximum system temperature (°C)</p>
              </div>
              <input 
                type="number" 
                className="settings-input" 
                value={settings.temperatureLimit}
                onChange={(e) => setSettings({...settings, temperatureLimit: parseFloat(e.target.value)})}
              />
            </div>
            <div className="settings-row">
              <div className="settings-label">
                <h4>Data Logging</h4>
                <p>Log data continuously</p>
              </div>
              <div 
                className={`toggle ${settings.dataLogging ? 'active' : ''}`} 
                onClick={() => setSettings({...settings, dataLogging: !settings.dataLogging})}
              >
                <div className="toggle-slider"></div>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="settings-card">
            <h3><Bell size={20} /> Notifications</h3>
            <div className="settings-row">
              <div className="settings-label">
                <h4>Notifications Enabled</h4>
                <p>Receive system alerts</p>
              </div>
              <div 
                className={`toggle ${settings.notifications ? 'active' : ''}`} 
                onClick={() => setSettings({...settings, notifications: !settings.notifications})}
              >
                <div className="toggle-slider"></div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="settings-card">
            <div className="settings-actions">
              <button className="settings-btn primary" onClick={handleSaveSettings}>
                <Save size={18} />
                Save Settings
              </button>
              <button className="settings-btn secondary" onClick={handleResetSettings}>
                <Trash2 size={18} />
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}