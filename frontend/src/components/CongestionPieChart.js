import React from 'react';
import {
  PieChart, Pie, Cell, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';

const COLORS = { High: '#ef4444', Medium: '#fbbf24', Low: '#00e5a0' };

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div style={{
      background: '#161b22', border: '1px solid #21262d',
      borderRadius: 8, padding: '10px 14px',
      fontFamily: 'Space Mono, monospace', fontSize: 12,
    }}>
      <div style={{ color: d.payload.fill, fontWeight: 700 }}>{d.name}</div>
      <div style={{ color: '#e6edf3' }}>{d.value} zone{d.value !== 1 ? 's' : ''}</div>
    </div>
  );
};

const renderLegend = ({ payload }) => (
  <div style={{ display: 'flex', gap: 20, justifyContent: 'center', marginTop: 8 }}>
    {payload.map((p, i) => (
      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6,
        fontFamily: 'Space Mono', fontSize: 11, color: '#7d8590' }}>
        <span style={{ width: 10, height: 10, borderRadius: '50%',
          background: p.color, display: 'inline-block' }} />
        {p.value}
      </div>
    ))}
  </div>
);

export default function CongestionPieChart({ data }) {
  const counts = data.reduce((acc, d) => {
    acc[d.congestion] = (acc[d.congestion] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(counts).map(([name, value]) => ({ name, value }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="45%"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={4}
          dataKey="value"
          stroke="none"
        >
          {chartData.map((entry, i) => (
            <Cell key={i} fill={COLORS[entry.name] || '#7d8590'} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend content={renderLegend} />
      </PieChart>
    </ResponsiveContainer>
  );
}
