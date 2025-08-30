document.getElementById("getWeatherBtn").addEventListener("click", async () => {
    const city = document.getElementById("cityInput").value.trim();
    const resultDiv = document.getElementById("weatherResult");
    const weatherIcon = document.getElementById("weatherIcon");
    resultDiv.innerHTML = "Loading...";
    if (!city) {
        resultDiv.innerHTML = "Please enter a city name.";
        return;
    }
    try {
        const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
        const geoData = await geoRes.json();
        if (!geoData.results || geoData.results.length === 0) {
            resultDiv.innerHTML = "City not found. Try another.";
            return;
        }
        const { latitude, longitude, name, country } = geoData.results[0];
        const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
        const weatherData = await weatherRes.json();
        const weather = weatherData.current_weather;
        changeBackground(weather.weathercode);
        weatherIcon.src = getWeatherIcon(weather.weathercode);
        resultDiv.innerHTML = `
            <h2>${name}, ${country}</h2>
            <p>Temperature: ${weather.temperature}°C</p>
            <p>Wind Speed: ${weather.windspeed} km/h</p>
            <p>Condition: ${getWeatherDescription(weather.weathercode)}</p>
        `;
    } catch (error) {
        resultDiv.innerHTML = "Error fetching weather data.";
        console.error(error);
    }
});
function changeBackground(code) {
    let backgroundStyle;

    if ([0, 1].includes(code)) {
        backgroundStyle = "linear-gradient(120deg, #56CCF2, #2F80ED)"; 
    } else if (code === 2) {
        backgroundStyle = "linear-gradient(120deg, #89f7fe, #66a6ff)"; 
    } else if (code === 3) {
        backgroundStyle = "linear-gradient(120deg, #bdc3c7, #2c3e50)"; 
    } else if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
        backgroundStyle = "linear-gradient(120deg, #4b79a1, #283e51)";
    } else if ([71, 73, 75, 77, 85, 86].includes(code)) {
        backgroundStyle = "linear-gradient(120deg, #E0EAFC, #CFDEF3)"; 
    } else if ([95, 96, 99].includes(code)) {
        backgroundStyle = "linear-gradient(120deg, #232526, #414345)";
    } else {
        backgroundStyle = "linear-gradient(120deg, #74ebd5, #ACB6E5)";
    }

    document.body.style.background = backgroundStyle;
}
function getWeatherDescription(code) {
    const descriptions = {
        0: "Clear sky",
        1: "Mostly clear",
        2: "Partly cloudy",
        3: "Overcast",
        45: "Foggy",
        48: "Foggy",
        51: "Light drizzle",
        53: "Moderate drizzle",
        55: "Dense drizzle",
        61: "Light rain",
        63: "Moderate rain",
        65: "Heavy rain",
        71: "Light snow",
        73: "Moderate snow",
        75: "Heavy snow",
        77: "Snow grains",
        80: "Rain showers",
        81: "Moderate rain showers",
        82: "Heavy rain showers",
        85: "Light snow showers",
        86: "Heavy snow showers",
        95: "Thunderstorm",
        96: "Thunderstorm with hail",
        99: "Severe thunderstorm with hail"
    };
    return descriptions[code] || "Unknown weather";
}
function getWeatherIcon(code) {
    if ([0, 1].includes(code)) return "https://cdn-icons-png.flaticon.com/512/869/869869.png";
    if (code === 2) return "https://cdn-icons-png.flaticon.com/512/414/414927.png"; 
    if (code === 3) return "https://cdn-icons-png.flaticon.com/512/414/414825.png"; 
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return "https://cdn-icons-png.flaticon.com/512/414/414974.png"; 
    if ([71, 73, 75, 77, 85, 86].includes(code)) return "https://cdn-icons-png.flaticon.com/512/414/414974.png"; 
    if ([95, 96, 99].includes(code)) return "https://cdn-icons-png.flaticon.com/512/1146/1146860.png"; 
    return "https://cdn-icons-png.flaticon.com/512/1163/1163661.png"; 
}
