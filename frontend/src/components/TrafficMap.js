import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const getCongestionColor = (c) => {
  if (c === 'High') return '#ef4444';
  if (c === 'Medium') return '#fbbf24';
  return '#00e5a0';
};

export default function TrafficMap({ data }) {
  if (!data.length) return null;

  return (
    <MapContainer
      center={[17.4135, 78.4534]}
      zoom={12}
      style={{ height: 420, borderRadius: 8 }}
      zoomControl={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {data.map((zone, i) => (
        <CircleMarker
          key={i}
          center={[zone.lat, zone.lng]}
          radius={20}
          fillColor={getCongestionColor(zone.congestion)}
          fillOpacity={0.75}
          color={getCongestionColor(zone.congestion)}
          weight={2}
          opacity={1}
        >
          <Popup>
            <div style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 12,
              minWidth: 160,
            }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8, color: '#111' }}>
                {zone.zone}
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <tbody>
                  {[
                    ['Speed', `${zone.speed} km/h`],
                    ['Congestion', zone.congestion],
                    ['Weather', zone.weather],
                    ['Temp', `${zone.temp}°C`],
                    ['Zone Type', zone.zone_type],
                  ].map(([k, v]) => (
                    <tr key={k}>
                      <td style={{ color: '#666', paddingRight: 8, paddingBottom: 4 }}>{k}</td>
                      <td style={{
                        fontWeight: 600,
                        color: k === 'Congestion' ? getCongestionColor(v) : '#111',
                      }}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
