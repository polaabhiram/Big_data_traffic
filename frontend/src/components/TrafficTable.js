import React, { useState } from 'react';
import './TrafficTable.css';

const badge = (congestion) => {
  const colors = { High: '#ef4444', Medium: '#fbbf24', Low: '#22c55e' };
  return (
    <span className="badge" style={{ '--badge-color': colors[congestion] || '#7d8590' }}>
      {congestion}
    </span>
  );
};

export default function TrafficTable({ data }) {
  const [sort, setSort] = useState({ key: 'speed', dir: 'asc' });

  const sorted = [...data].sort((a, b) => {
    const va = a[sort.key], vb = b[sort.key];
    if (typeof va === 'number') return sort.dir === 'asc' ? va - vb : vb - va;
    return sort.dir === 'asc' ? String(va).localeCompare(vb) : String(vb).localeCompare(va);
  });

  const toggle = (key) => setSort(s => ({
    key, dir: s.key === key && s.dir === 'asc' ? 'desc' : 'asc',
  }));

  const th = (key, label) => (
    <th className={`sortable ${sort.key === key ? 'active' : ''}`} onClick={() => toggle(key)}>
      {label} {sort.key === key ? (sort.dir === 'asc' ? '↑' : '↓') : '⇅'}
    </th>
  );

  return (
    <div className="table-wrap">
      <table className="traffic-table">
        <thead>
          <tr>
            {th('zone', 'Zone')}
            {th('speed', 'Speed (km/h)')}
            {th('congestion', 'Congestion')}
            {th('weather', 'Weather')}
            {th('temp', 'Temp (°C)')}
            {th('zone_type', 'Type')}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row, i) => (
            <tr key={i} className={`row-${row.congestion.toLowerCase()}`}>
              <td className="zone-name">{row.zone}</td>
              <td className="speed-cell">
                <div className="speed-bar-wrap">
                  <span>{row.speed}</span>
                  <div className="speed-bar">
                    <div
                      className="speed-fill"
                      style={{
                        width: `${Math.min(100, (row.speed / 60) * 100)}%`,
                        background: row.congestion === 'High' ? '#ef4444'
                          : row.congestion === 'Medium' ? '#fbbf24' : '#00e5a0',
                      }}
                    />
                  </div>
                </div>
              </td>
              <td>{badge(row.congestion)}</td>
              <td>{row.weather}</td>
              <td>{row.temp}</td>
              <td><span className="type-tag">{row.zone_type}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
