# 🚦 Smart Traffic Intelligence System – Hyderabad

A full-stack, real-time traffic monitoring dashboard built with **React** (frontend) and **FastAPI** (backend), integrating live weather data to intelligently model congestion across Hyderabad zones.

---

## 📁 Project Structure

```
traffic-system/
├── backend/
│   ├── main.py              # FastAPI app – traffic engine, REST APIs
│   ├── requirements.txt     # Python dependencies
│   └── .env.example         # Environment variable template
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js           # Root component, data fetching
    │   ├── App.css
    │   ├── index.js
    │   ├── index.css
    │   └── components/
    │       ├── KPICards.js         # KPI summary cards
    │       ├── SpeedBarChart.js    # Zone vs Speed bar chart
    │       ├── CongestionPieChart.js # Congestion distribution pie
    │       ├── TrafficMap.js       # Leaflet interactive map
    │       └── TrafficTable.js     # Sortable data table
    └── package.json
```

---

## ⚙️ Setup Instructions

### Prerequisites

- **Python 3.9+**
- **Node.js 18+** and **npm**
- (Optional) Free API key from [OpenWeatherMap](https://openweathermap.org/api)

---

### Step 1 — Backend Setup

```bash
cd traffic-system/backend

# Create and activate virtual environment
python -m venv venv

# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment (optional – works without API key in demo mode)
cp .env.example .env
# Edit .env and add your OpenWeatherMap API key
# OPENWEATHER_API_KEY=your_actual_key_here

# Start the backend server
uvicorn main:app --reload --port 8000
```

The backend will be available at: **http://localhost:8000**

API endpoints:
- `GET /api/live-traffic` — All zone traffic data
- `GET /api/kpis` — Dashboard KPI summary
- `GET /api/weather` — Current Hyderabad weather
- `GET /docs` — Interactive Swagger UI

---

### Step 2 — Frontend Setup

Open a **new terminal**:

```bash
cd traffic-system/frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will open at: **http://localhost:3000**

---

## 🌤️ Weather API (Optional)

Without a key, the system runs in **demo mode** with realistic simulated weather (Clear sky, 32°C).

To enable real weather:
1. Register free at https://openweathermap.org/api
2. Get your API key
3. Add it to `backend/.env`:
   ```
   OPENWEATHER_API_KEY=abc123yourkeyhere
   ```
4. Restart the backend

---

## 🧠 How the Traffic Engine Works

```
Base Zone Speed
    ↓
+ Peak Hour Modifier   (–15 km/h during 8–10am, 5–8pm)
    ↓
+ Weather Modifier     (–12 for rain, –20 for thunderstorm, +3 for clear)
    ↓
+ Temperature Effect   (–3 if >38°C)
    ↓
+ Small Random Noise   (±3 km/h for realism)
    ↓
= Final Speed → Congestion Label
```

| Speed     | Congestion |
|-----------|------------|
| ≤ 18 km/h | 🔴 High    |
| ≤ 30 km/h | 🟡 Medium  |
| > 30 km/h | 🟢 Low     |

---

## 🗺️ Monitored Zones

| Zone          | Base Speed | Type        |
|---------------|-----------|-------------|
| Hitech City   | 45 km/h   | Tech        |
| Gachibowli    | 40 km/h   | Tech        |
| Madhapur      | 38 km/h   | Mixed       |
| Banjara Hills | 35 km/h   | Residential |
| Secunderabad  | 30 km/h   | Commercial  |
| Kukatpally    | 33 km/h   | Residential |
| LB Nagar      | 28 km/h   | Commercial  |
| Dilsukhnagar  | 26 km/h   | Commercial  |

---

## 🚀 Features

- ✅ Real-time traffic estimation (auto-refreshes every 10s)
- ✅ Weather-driven congestion modeling
- ✅ Time-of-day peak hour detection
- ✅ Interactive Leaflet map with color-coded zones
- ✅ Bar chart (speed per zone) + Pie chart (congestion distribution)
- ✅ KPI cards with alert highlighting
- ✅ Sortable zone details table
- ✅ REST API with Swagger docs

---

## 📈 Future Enhancements (Planned)

- Kafka streaming pipeline for real-time data ingestion
- Apache Spark ML for traffic prediction models
- PostgreSQL for historical storage and trend analysis
- Real traffic sensor/GPS API integration
- Forecasting dashboard with hourly predictions

---

## 🛠️ Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18, Recharts, React-Leaflet |
| Backend   | FastAPI, Python, httpx            |
| Mapping   | Leaflet, OpenStreetMap            |
| Weather   | OpenWeatherMap API                |
| Styling   | CSS3, Google Fonts (Syne, Space Mono) |

---

## 📋 One-Line Summary (For Resume/Viva)

> Built a full-stack smart traffic monitoring system using React and FastAPI that integrates real-time weather data, applies intelligent traffic modeling, and visualizes congestion through interactive dashboards and maps.
