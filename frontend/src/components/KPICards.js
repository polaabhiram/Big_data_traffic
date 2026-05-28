import React from 'react';
import './KPICards.css';

export default function KPICards({ kpis }) {
  if (!kpis) return null;

  const cards = [
    {
      label: 'Zones Monitored',
      value: kpis.total_zones,
      unit: 'zones',
      icon: '◈',
      color: 'accent',
    },
    {
      label: 'High Congestion',
      value: kpis.high_congestion,
      unit: 'zones',
      icon: '▲',
      color: 'danger',
      alert: kpis.high_congestion > 3,
    },
    {
      label: 'Medium Congestion',
      value: kpis.medium_congestion,
      unit: 'zones',
      icon: '◆',
      color: 'warn',
    },
    {
      label: 'Low Congestion',
      value: kpis.low_congestion,
      unit: 'zones',
      icon: '●',
      color: 'green',
    },
    {
      label: 'Avg Speed',
      value: kpis.avg_speed,
      unit: 'km/h',
      icon: '⚡',
      color: 'accent',
    },
  ];

  return (
    <div className="kpi-grid">
      {cards.map((c, i) => (
        <div key={i} className={`kpi-card kpi-card--${c.color} ${c.alert ? 'kpi-card--alert' : ''}`}>
          <span className="kpi-icon">{c.icon}</span>
          <div className="kpi-value">
            {c.value}
            <span className="kpi-unit">{c.unit}</span>
          </div>
          <div className="kpi-label">{c.label}</div>
        </div>
      ))}
    </div>
  );
}
