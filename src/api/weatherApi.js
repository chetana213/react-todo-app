import axios from 'axios';

const API_KEY = "f6cdb4704c1824c4ee6a7b38a63d9426"; // Replace with your actual key
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const fetchCurrentWeather = async (city) => {
    try {
        const response = await axios.get(`${BASE_URL}/weather`, {
            params: { q: city, appid: API_KEY, units: 'metric' }
        });
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.message || 'City not found');
    }
};

export const fetchHistoricalWeather = async (lat, lon) => {
    try {
        // Note: Free tier OneCall 3.0 requires card registration (1000 free calls/day)
        // This logic fetches simulated historical points or 5-day forecast for stability
        const response = await axios.get(`${BASE_URL}/forecast`, {
            params: { lat, lon, appid: API_KEY, units: 'metric' }
        });
        // We take one reading per day from the 5-day forecast for the chart
        return response.data.list.filter((_, index) => index % 8 === 0);
    } catch (error) {
        throw new Error('Failed to fetch chart data');
    }
};