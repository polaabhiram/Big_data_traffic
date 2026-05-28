import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import KPICards from './components/KPICards';
import TrafficTable from './components/TrafficTable';
import SpeedBarChart from './components/SpeedBarChart';
import CongestionPieChart from './components/CongestionPieChart';
import TrafficMap from './components/TrafficMap';
import './App.css';

const API = process.env.REACT_APP_API_URL || 'http://localhost:8000';
const REFRESH_INTERVAL = 10000;

export default function App() {
  const [traffic, setTraffic] = useState([]);
  const [kpis, setKpis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [tick, setTick] = useState(0);

  const fetchData = useCallback(async () => {
    try {
      const [trafficRes, kpisRes] = await Promise.all([
        axios.get(`${API}/api/live-traffic`),
        axios.get(`${API}/api/kpis`),
      ]);
      setTraffic(trafficRes.data);
      setKpis(kpisRes.data);
      setLastUpdated(new Date());
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(() => {
      fetchData();
      setTick(t => t + 1);
    }, REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchData]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <div className="logo-mark">
            <span className="logo-dot" />
            <span className="logo-dot pulse" />
          </div>
          <div>
            <h1 className="header-title">TRAFFIC<span className="accent">INTEL</span></h1>
            <p className="header-sub">Hyderabad Smart City · Real-Time Monitoring</p>
          </div>
        </div>
        <div className="header-right">
          {kpis && (
            <div className="weather-badge">
              <span className="weather-icon">{getWeatherEmoji(kpis.weather)}</span>
              <span>{kpis.weather}</span>
              <span className="separator">·</span>
              <span>{kpis.temp}°C</span>
              <span className="separator">·</span>
              <span>{kpis.humidity}% RH</span>
              {kpis.peak_hour && <span className="peak-badge">PEAK HOUR</span>}
            </div>
          )}
          <div className="refresh-info">
            <span className={`live-dot ${loading ? 'loading' : ''}`} />
            {lastUpdated
              ? `Updated ${lastUpdated.toLocaleTimeString()}`
              : 'Connecting...'}
          </div>
        </div>
      </header>

      <main className="app-main">
        {loading && !traffic.length ? (
          <div className="splash">
            <div className="spinner" />
            <p>Initializing traffic intelligence…</p>
          </div>
        ) : (
          <>
            <KPICards kpis={kpis} />

            <div className="grid-2col">
              <section className="panel">
                <h2 className="panel-title">Zone Speed <span className="muted">km/h</span></h2>
                <SpeedBarChart data={traffic} />
              </section>
              <section className="panel">
                <h2 className="panel-title">Congestion Distribution</h2>
                <CongestionPieChart data={traffic} />
              </section>
            </div>

            <section className="panel map-panel">
              <h2 className="panel-title">Live Zone Map</h2>
              <TrafficMap data={traffic} />
            </section>

            <section className="panel">
              <h2 className="panel-title">Zone Details</h2>
              <TrafficTable data={traffic} />
            </section>
          </>
        )}
      </main>

      <footer className="app-footer">
        <span>Smart Traffic Intelligence System · Hyderabad</span>
        <span>Data refreshes every {REFRESH_INTERVAL / 1000}s · Cycle #{tick}</span>
      </footer>
    </div>
  );
}

function getWeatherEmoji(w = '') {
  const m = w.toLowerCase();
  if (m.includes('rain') || m.includes('drizzle')) return '🌧';
  if (m.includes('thunder')) return '⛈';
  if (m.includes('cloud')) return '☁️';
  if (m.includes('fog') || m.includes('mist')) return '🌫';
  if (m.includes('snow')) return '❄️';
  return '☀️';
}
