import React, { useState } from 'react';
import { fetchCurrentWeather, fetchHistoricalWeather } from '../api/weatherApi';
import WeatherChart from './WeatherChart';

const WeatherDashboard = () => {
    const [city, setCity] = useState('');
    const [weather, setWeather] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSearch = async () => {
        if (!city) return;
        setLoading(true);
        setError('');
        try {
            const current = await fetchCurrentWeather(city);
            setWeather(current);
            const historical = await fetchHistoricalWeather(current.coord.lat, current.coord.lon);
            setHistory(historical.map(item => item.main.temp));
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5" style={{maxWidth: '700px'}}>
            <div className="card shadow-lg p-4 bg-light">
                <h1 className="text-center text-primary mb-4">Weather Dashboard</h1>
                <div className="input-group mb-3">
                    <input type="text" className="form-control" placeholder="Enter City Name (e.g. Hyderabad)" value={city} onChange={e => setCity(e.target.value)} />
                    <button className="btn btn-primary" onClick={handleSearch}>Search</button>
                </div>

                {loading && <div className="text-center"><div className="spinner-border text-primary"></div></div>}
                {error && <div className="alert alert-danger">{error}</div>}

                {weather && (
                    <div className="text-center mt-3 p-3 bg-white rounded shadow-sm">
                        <h2 className="display-4">{weather.name}</h2>
                        <h3 className="text-muted">{weather.main.temp} °C</h3>
                        <p className="text-capitalize fw-bold">{weather.weather[0].description}</p>
                    </div>
                )}

                {history.length > 0 && <WeatherChart temperatures={history} />}
            </div>
        </div>
    );
};
export default WeatherDashboard;