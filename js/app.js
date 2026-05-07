// =========================================
// APP.JS - Główny plik aplikacji
// Łączy wszystkie moduły
// =========================================

import { getWeatherForCity, getWeatherForCoords } from './api.js';
import {
    showWelcome,
    showLoading,
    showError,
    showWeather,
    renderCurrentWeather,
    renderWeatherDetails,
    renderForecast,
    showSearchError,
    hideSearchError
} from './ui.js';

// ===== STAŁA - klucz Local Storage =====
const LAST_CITY_KEY = 'weatherApp_lastCity';

// =========================================
// INICJALIZACJA
// =========================================

document.addEventListener('DOMContentLoaded', () => {
    initEventListeners();
    loadLastCity();
    console.log('🌤️ Weather App załadowana!');
});

function initEventListeners() {
    // Przycisk szukaj
    document.getElementById('searchBtn').addEventListener('click', handleSearch);
    
    // Enter w polu wyszukiwania
    document.getElementById('cityInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    
    // Geolokalizacja
    document.getElementById('geoBtn').addEventListener('click', handleGeolocation);
    
    // Wyczyść błąd przy wpisywaniu
    document.getElementById('cityInput').addEventListener('input', hideSearchError);
}

// =========================================
// WYSZUKIWANIE
// =========================================

async function handleSearch() {
    const input = document.getElementById('cityInput');
    const city = input.value.trim();
    
    if (!city) {
        showSearchError('Wpisz nazwę miasta!');
        input.focus();
        return;
    }
    
    await loadWeatherForCity(city);
}

async function loadWeatherForCity(cityName) {
    showLoading();
    
    try {
        const { location, weather } = await getWeatherForCity(cityName);
        
        renderCurrentWeather(location, weather.current);
        renderWeatherDetails(weather.current);
        renderForecast(weather.daily);
        
        showWeather();
        
        // Zapisz ostatnie miasto
        localStorage.setItem(LAST_CITY_KEY, location.name);
        
        // Wpisz poprawną nazwę do inputa
        document.getElementById('cityInput').value = location.name;
        
    } catch (error) {
        console.error('Błąd:', error);
        
        showError(
            'Nie znaleziono pogody',
            error.message || 'Sprawdź nazwę miasta i spróbuj ponownie'
        );
    }
}

// =========================================
// GEOLOKALIZACJA
// =========================================

function handleGeolocation() {
    if (!navigator.geolocation) {
        showSearchError('Twoja przeglądarka nie obsługuje geolokalizacji');
        return;
    }
    
    showLoading();
    
    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const { latitude, longitude } = position.coords;
            await loadWeatherForCoords(latitude, longitude);
        },
        (error) => {
            const messages = {
                1: 'Odmówiłeś dostępu do lokalizacji',
                2: 'Nie udało się określić lokalizacji',
                3: 'Przekroczono czas oczekiwania'
            };
            
            showError(
                'Błąd geolokalizacji',
                messages[error.code] || 'Nieznany błąd geolokalizacji'
            );
        }
    );
}

async function loadWeatherForCoords(latitude, longitude) {
    try {
        const { location, weather } = await getWeatherForCoords(latitude, longitude);
        
        renderCurrentWeather(location, weather.current);
        renderWeatherDetails(weather.current);
        renderForecast(weather.daily);
        
        showWeather();
        
    } catch (error) {
        console.error('Błąd:', error);
        showError('Błąd', error.message);
    }
}

// =========================================
// OSTATNIE MIASTO
// =========================================

function loadLastCity() {
    const lastCity = localStorage.getItem(LAST_CITY_KEY);
    
    if (lastCity) {
        document.getElementById('cityInput').value = lastCity;
        loadWeatherForCity(lastCity);
    } else {
        showWelcome();
    }
}