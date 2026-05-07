// =========================================
// API.JS - Komunikacja z Open-Meteo API
// Bez klucza API, darmowe
// =========================================

const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

// Zamień nazwę miasta na koordynaty
export async function geocodeCity(cityName) {
    const params = new URLSearchParams({
        name: cityName,
        count: 1,
        language: 'pl',
        format: 'json'
    });

    const response = await fetch(`${GEO_URL}?${params}`);

    if (!response.ok) {
        throw new Error(`Błąd serwera: ${response.status}`);
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error(`Nie znaleziono miasta: "${cityName}"`);
    }

    const { latitude, longitude, name, country } = data.results[0];
    return { latitude, longitude, name, country };
}

// Pobierz pogodę na podstawie koordynatów
export async function fetchWeather(latitude, longitude) {
    const params = new URLSearchParams({
        latitude,
        longitude,
        current: [
            'temperature_2m',
            'apparent_temperature',
            'relative_humidity_2m',
            'weather_code',
            'wind_speed_10m',
            'precipitation'
        ].join(','),
        daily: [
            'weather_code',
            'temperature_2m_max',
            'temperature_2m_min'
        ].join(','),
        timezone: 'auto',
        forecast_days: 5,
        wind_speed_unit: 'kmh'
    });

    const response = await fetch(`${WEATHER_URL}?${params}`);

    if (!response.ok) {
        throw new Error(`Błąd pobierania pogody: ${response.status}`);
    }

    return await response.json();
}

// Pobierz pogodę dla miasta (łączy geokodowanie + pogodę)
export async function getWeatherForCity(cityName) {
    const location = await geocodeCity(cityName);
    const weather = await fetchWeather(location.latitude, location.longitude);

    return { location, weather };
}

// Pobierz pogodę dla koordynatów (geolokalizacja)
export async function getWeatherForCoords(latitude, longitude) {
    const weather = await fetchWeather(latitude, longitude);

    // Odwrotne geokodowanie - znajdź nazwę miejsca
    const params = new URLSearchParams({
        latitude,
        longitude,
        count: 1,
        format: 'json'
    });

    // Użyjemy prostego rozwiązania - nazwy z koordynatów
    const location = {
        name: `${latitude.toFixed(2)}°N, ${longitude.toFixed(2)}°E`,
        country: 'GPS',
        latitude,
        longitude
    };

    return { location, weather };
}