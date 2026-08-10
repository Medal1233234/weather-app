import axios from "axios";
import { useState, useEffect } from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

// API key now comes from an environment variable instead of being
// hardcoded in source. Add this to your .env file (and .gitignore it):
//   VITE_OPENWEATHER_API_KEY=your_new_key_here
// If you're on Create React App instead of Vite, use:
//   process.env.REACT_APP_OPENWEATHER_API_KEY
const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

function Home() {
    const [city, setCity] = useState("Kathmandu");
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState([]);
    const [unit, setUnit] = useState(localStorage.getItem("unit") || "metric");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadData(city);
    }, [city, unit]);

    const loadData = async (selectedCity) => {
        setLoading(true);
        setError(null);
        try {
            await Promise.all([
                fetchWeather(selectedCity),
                fetchForecast(selectedCity),
            ]);
        } finally {
            setLoading(false);
        }
    };

    const fetchWeather = async (selectedCity) => {
        try {
            const response = await axios.get(
                `https://api.openweathermap.org/data/2.5/weather?q=${selectedCity}&appid=${apiKey}&units=${unit}`
            );
            setWeather(response.data);
        } catch (err) {
            console.error(err);
            setError("Couldn't fetch weather for that city.");
            setWeather(null);
        }
    };

    // pulls the 5 day / 3 hour forecast endpoint and keeps the next 8 entries
    // (24 hours) to plot on the chart
    const fetchForecast = async (selectedCity) => {
        try {
            const response = await axios.get(
                `https://api.openweathermap.org/data/2.5/forecast?q=${selectedCity}&appid=${apiKey}&units=${unit}`
            );
            const next24h = response.data.list.slice(0, 8).map((entry) => ({
                time: entry.dt_txt.slice(11, 16),
                temp: entry.main.temp,
            }));
            setForecast(next24h);
        } catch (err) {
            console.error(err);
            setForecast([]);
        }
    };

    const handleUnitChange = () => {
        const newUnit = unit === "metric" ? "imperial" : "metric";
        setUnit(newUnit);
        localStorage.setItem("unit", newUnit);
    };

    return (
        <div className="home-page">
            <h1>Weather Dashboard</h1>
            <select value={city} onChange={(e) => setCity(e.target.value)}>
                <option>Kathmandu</option>
                <option>London</option>
                <option>Paris</option>
                <option>Sydney</option>
                <option>Tokyo</option>
            </select>

            <div>
                <button onClick={handleUnitChange}>
                    Units ({unit === "metric" ? "Celsius" : "Fahrenheit"})
                </button>
            </div>

            {loading && <p>Loading...</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}

            {weather && !loading && (
                <div className="weather-card">
                    <h2>{weather.name}</h2>
                    <p>
                        Temperature {Math.round(weather.main.temp)}
                        {unit === "metric" ? "C" : "F"}
                    </p>
                    <p>Humidity {weather.main.humidity}%</p>
                    <p>Condition {weather.weather[0].description}</p>
                </div>
            )}

            {forecast.length > 0 && (
                <div className="chart-container">
                    <h3>24-Hour Temperature Forecast</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={forecast}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="time" />
                            <YAxis unit={unit === "metric" ? "C" : "F"} />
                            <Tooltip />
                            <Line
                                type="monotone"
                                dataKey="temp"
                                stroke="#3b82f6"
                                strokeWidth={2}
                                dot={false}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    );
}

export default Home;