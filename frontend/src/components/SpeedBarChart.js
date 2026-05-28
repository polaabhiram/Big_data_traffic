import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell, ReferenceLine,
} from 'recharts';

const getCongestionColor = (speed) => {
  if (speed <= 18) return '#ef4444';
  if (speed <= 30) return '#fbbf24';
  return '#00e5a0';
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div style={{
      background: '#161b22', border: '1px solid #21262d',
      borderRadius: 8, padding: '10px 14px',
      fontFamily: 'Space Mono, monospace', fontSize: 12,
    }}>
      <div style={{ color: '#e6edf3', fontWeight: 700, marginBottom: 4 }}>{d.zone}</div>
      <div style={{ color: getCongestionColor(d.speed) }}>{d.speed} km/h</div>
      <div style={{ color: '#7d8590', marginTop: 2 }}>Congestion: {d.congestion}</div>
    </div>
  );
};

export default function SpeedBarChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 4, right: 16, bottom: 40, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#21262d" vertical={false} />
        <XAxis
          dataKey="zone"
          tick={{ fill: '#7d8590', fontSize: 10, fontFamily: 'Space Mono' }}
          angle={-30}
          textAnchor="end"
          interval={0}
          tickLine={false}
          axisLine={{ stroke: '#21262d' }}
        />
        <YAxis
          tick={{ fill: '#7d8590', fontSize: 10, fontFamily: 'Space Mono' }}
          tickLine={false}
          axisLine={false}
          domain={[0, 60]}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
        <ReferenceLine y={18} stroke="#ef4444" strokeDasharray="4 4" strokeOpacity={0.5} />
        <ReferenceLine y={30} stroke="#fbbf24" strokeDasharray="4 4" strokeOpacity={0.5} />
        <Bar dataKey="speed" radius={[4, 4, 0, 0]} maxBarSize={40}>
          {data.map((entry, i) => (
            <Cell key={i} fill={getCongestionColor(entry.speed)} fillOpacity={0.85} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
