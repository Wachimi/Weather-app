// =========================================
// UTILS.JS - Funkcje pomocnicze
// Kody pogody WMO → emoji i opisy
// =========================================

// Mapowanie kodów pogody WMO na emoji i opisy
// https://open-meteo.com/en/docs → WMO Weather Codes
const WEATHER_CODES = {
    0:  { emoji: '☀️',  desc: 'Bezchmurnie' },
    1:  { emoji: '🌤️', desc: 'Przeważnie słonecznie' },
    2:  { emoji: '⛅',  desc: 'Częściowe zachmurzenie' },
    3:  { emoji: '☁️',  desc: 'Pochmurno' },
    45: { emoji: '🌫️', desc: 'Mgła' },
    48: { emoji: '🌫️', desc: 'Szadź' },
    51: { emoji: '🌦️', desc: 'Lekka mżawka' },
    53: { emoji: '🌦️', desc: 'Mżawka' },
    55: { emoji: '🌧️', desc: 'Intensywna mżawka' },
    61: { emoji: '🌧️', desc: 'Lekki deszcz' },
    63: { emoji: '🌧️', desc: 'Deszcz' },
    65: { emoji: '🌧️', desc: 'Intensywny deszcz' },
    71: { emoji: '🌨️', desc: 'Lekki śnieg' },
    73: { emoji: '🌨️', desc: 'Śnieg' },
    75: { emoji: '❄️',  desc: 'Intensywny śnieg' },
    77: { emoji: '🌨️', desc: 'Śnieg ziarnisty' },
    80: { emoji: '🌦️', desc: 'Przelotne opady' },
    81: { emoji: '🌧️', desc: 'Opady' },
    82: { emoji: '⛈️',  desc: 'Gwałtowne opady' },
    85: { emoji: '🌨️', desc: 'Opady śniegu' },
    86: { emoji: '❄️',  desc: 'Intensywne opady śniegu' },
    95: { emoji: '⛈️',  desc: 'Burza' },
    96: { emoji: '⛈️',  desc: 'Burza z gradem' },
    99: { emoji: '⛈️',  desc: 'Burza z silnym gradem' },
};

export function getWeatherInfo(code) {
    return WEATHER_CODES[code] ?? { emoji: '🌡️', desc: 'Nieznana pogoda' };
}

// Formatowanie daty
export function formatDay(dateString, options = {}) {
    const date = new Date(dateString);
    return date.toLocaleDateString('pl-PL', {
        weekday: 'short',
        ...options
    });
}

export function formatFullDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('pl-PL', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

export function isToday(dateString) {
    const date = new Date(dateString);
    const today = new Date();
    return date.toDateString() === today.toDateString();
}

// Formatowanie temperatury
export function formatTemp(temp) {
    return `${Math.round(temp)}°C`;
}

// Formatowanie wiatru
export function formatWind(speed) {
    return `${Math.round(speed)} km/h`;
}