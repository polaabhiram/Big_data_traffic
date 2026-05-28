from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import httpx
import os
from datetime import datetime
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Smart Traffic Intelligence System - Hyderabad")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY", "demo")
WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather"

ZONES = [
    {"name": "Hitech City",     "lat": 17.4435, "lng": 78.3772, "base_speed": 45, "type": "tech"},
    {"name": "Gachibowli",      "lat": 17.4401, "lng": 78.3489, "base_speed": 40, "type": "tech"},
    {"name": "Madhapur",        "lat": 17.4484, "lng": 78.3908, "base_speed": 38, "type": "mixed"},
    {"name": "Banjara Hills",   "lat": 17.4153, "lng": 78.4347, "base_speed": 35, "type": "residential"},
    {"name": "Secunderabad",    "lat": 17.4399, "lng": 78.4983, "base_speed": 30, "type": "commercial"},
    {"name": "Kukatpally",      "lat": 17.4849, "lng": 78.3995, "base_speed": 33, "type": "residential"},
    {"name": "LB Nagar",        "lat": 17.3490, "lng": 78.5490, "base_speed": 28, "type": "commercial"},
    {"name": "Dilsukhnagar",    "lat": 17.3688, "lng": 78.5247, "base_speed": 26, "type": "commercial"},
]


def get_peak_hour_modifier():
    hour = datetime.now().hour
    # Morning peak: 8–10, Evening peak: 17–20
    if 8 <= hour <= 10 or 17 <= hour <= 20:
        return -15
    elif 11 <= hour <= 16:
        return -5
    elif 21 <= hour <= 23 or 0 <= hour <= 6:
        return +10
    return 0


def get_weather_modifier(weather_main: str, temp: float):
    modifier = 0
    weather_lower = weather_main.lower()
    if "rain" in weather_lower or "drizzle" in weather_lower:
        modifier -= 12
    elif "thunderstorm" in weather_lower:
        modifier -= 20
    elif "fog" in weather_lower or "mist" in weather_lower:
        modifier -= 8
    elif "clear" in weather_lower:
        modifier += 3

    if temp > 38:
        modifier -= 3
    elif temp < 15:
        modifier -= 2

    return modifier


def classify_congestion(speed: float) -> str:
    if speed <= 18:
        return "High"
    elif speed <= 30:
        return "Medium"
    return "Low"


async def fetch_weather():
    if OPENWEATHER_API_KEY == "demo":
        return {"weather": "Clear", "temp": 32.0, "humidity": 55, "description": "clear sky"}
    try:
        async with httpx.AsyncClient(timeout=5) as client:
            r = await client.get(WEATHER_URL, params={
                "q": "Hyderabad,IN",
                "appid": OPENWEATHER_API_KEY,
                "units": "metric"
            })
            data = r.json()
            return {
                "weather": data["weather"][0]["main"],
                "temp": data["main"]["temp"],
                "humidity": data["main"]["humidity"],
                "description": data["weather"][0]["description"],
            }
    except Exception:
        return {"weather": "Clear", "temp": 32.0, "humidity": 55, "description": "clear sky"}


@app.get("/api/live-traffic")
async def live_traffic():
    weather = await fetch_weather()
    peak_mod = get_peak_hour_modifier()
    weather_mod = get_weather_modifier(weather["weather"], weather["temp"])

    results = []
    for zone in ZONES:
        import random
        noise = random.uniform(-3, 3)
        speed = max(5, zone["base_speed"] + peak_mod + weather_mod + noise)
        speed = round(speed, 1)
        results.append({
            "zone": zone["name"],
            "lat": zone["lat"],
            "lng": zone["lng"],
            "speed": speed,
            "weather": weather["weather"],
            "temp": weather["temp"],
            "humidity": weather["humidity"],
            "congestion": classify_congestion(speed),
            "zone_type": zone["type"],
        })

    return results


@app.get("/api/kpis")
async def kpis():
    weather = await fetch_weather()
    peak_mod = get_peak_hour_modifier()
    weather_mod = get_weather_modifier(weather["weather"], weather["temp"])

    import random
    speeds = []
    high = 0
    for zone in ZONES:
        noise = random.uniform(-3, 3)
        speed = max(5, zone["base_speed"] + peak_mod + weather_mod + noise)
        speeds.append(speed)
        if classify_congestion(speed) == "High":
            high += 1

    avg_speed = round(sum(speeds) / len(speeds), 1)
    return {
        "total_zones": len(ZONES),
        "high_congestion": high,
        "medium_congestion": sum(1 for s in speeds if classify_congestion(s) == "Medium"),
        "low_congestion": sum(1 for s in speeds if classify_congestion(s) == "Low"),
        "avg_speed": avg_speed,
        "weather": weather["weather"],
        "temp": weather["temp"],
        "humidity": weather["humidity"],
        "peak_hour": 8 <= datetime.now().hour <= 10 or 17 <= datetime.now().hour <= 20,
    }


@app.get("/api/weather")
async def weather_endpoint():
    return await fetch_weather()


@app.get("/")
def root():
    return {"message": "Smart Traffic Intelligence API - Hyderabad"}
