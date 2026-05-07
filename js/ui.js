// =========================================
// UI.JS - Renderowanie interfejsu
// Tylko DOM, brak logiki biznesowej
// =========================================

import {
    getWeatherInfo,
    formatDay,
    formatFullDate,
    formatTemp,
    formatWind,
    isToday
} from './utils.js';

// ===== STANY =====

export function showWelcome() {
    hideAll();
    document.getElementById('welcomeState').classList.remove('hidden');
}

export function showLoading() {
    hideAll();
    document.getElementById('loadingState').classList.remove('hidden');
}

export function showError(title, message) {
    hideAll();
    document.getElementById('errorTitle').textContent = title;
    document.getElementById('errorMessage').textContent = message;
    document.getElementById('errorState').classList.remove('hidden');
}

export function showWeather() {
    hideAll();
    document.getElementById('weatherContent').classList.remove('hidden');
}

function hideAll() {
    ['welcomeState', 'loadingState', 'errorState', 'weatherContent']
        .forEach(id => document.getElementById(id).classList.add('hidden'));
}

// ===== AKTUALNA POGODA =====

export function renderCurrentWeather(location, current) {
    const { temperature_2m, apparent_temperature, weather_code } = current;
    const weatherInfo = getWeatherInfo(weather_code);
    
    document.getElementById('currentWeather').innerHTML = `
        <div class="current-header">
            <div>
                <div class="city-name">${location.name}</div>
                <div class="country-name">🌍 ${location.country}</div>
            </div>
            <div class="current-date">
                ${formatFullDate(new Date().toISOString())}
            </div>
        </div>
        <div class="weather-main">
            <div class="weather-icon">${weatherInfo.emoji}</div>
            <div class="weather-temp-info">
                <div class="temperature">${formatTemp(temperature_2m)}</div>
                <div class="feels-like">Odczuwalna: ${formatTemp(apparent_temperature)}</div>
                <div class="description">${weatherInfo.desc}</div>
            </div>
        </div>
    `;
}

// ===== SZCZEGÓŁY =====

export function renderWeatherDetails(current) {
    const { relative_humidity_2m, wind_speed_10m, precipitation } = current;
    
    const details = [
        { icon: '💧', value: `${relative_humidity_2m}%`, label: 'Wilgotność' },
        { icon: '💨', value: formatWind(wind_speed_10m), label: 'Wiatr' },
        { icon: '🌧️', value: `${precipitation} mm`, label: 'Opady' },
    ];
    
    document.getElementById('weatherDetails').innerHTML = details.map(detail => `
        <div class="detail-card">
            <div class="detail-icon">${detail.icon}</div>
            <div class="detail-value">${detail.value}</div>
            <div class="detail-label">${detail.label}</div>
        </div>
    `).join('');
}

// ===== PROGNOZA =====

export function renderForecast(daily) {
    const { time, weather_code, temperature_2m_max, temperature_2m_min } = daily;
    
    document.getElementById('forecastCards').innerHTML = time.map((date, i) => {
        const weatherInfo = getWeatherInfo(weather_code[i]);
        const today = isToday(date);
        
        return `
            <div class="forecast-card ${today ? 'today' : ''}">
                <div class="forecast-day">${today ? 'Dziś' : formatDay(date)}</div>
                <div class="forecast-icon">${weatherInfo.emoji}</div>
                <div class="forecast-temps">
                    <span class="max-temp">${formatTemp(temperature_2m_max[i])}</span>
                    <span class="min-temp">${formatTemp(temperature_2m_min[i])}</span>
                </div>
            </div>
        `;
    }).join('');
}

// ===== BŁĄD W WYSZUKIWARCE =====

export function showSearchError(message) {
    const el = document.getElementById('searchError');
    el.textContent = message;
    el.classList.remove('hidden');
    setTimeout(() => el.classList.add('hidden'), 4000);
}

export function hideSearchError() {
    document.getElementById('searchError').classList.add('hidden');
}