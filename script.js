async function getWeather() {
    const cityInput = document.getElementById("cityInput").value.trim();

    if (!cityInput) {
        alert("Please enter a city name!");
        return;
    }

    try {
        // Find city coordinates
        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityInput)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            alert("City not found!");
            return;
        }

        const city = geoData.results[0];

        // Get weather data
        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`;

        const weatherResponse = await fetch(weatherURL);
        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        // Display weather
        document.getElementById("city").innerText = city.name;
        document.getElementById("temperature").innerText =
            Math.round(current.temperature_2m) + "°C";

        document.getElementById("feelsLike").innerText =
            "Feels Like: " + Math.round(current.apparent_temperature) + "°C";

        document.getElementById("humidity").innerText =
            current.relative_humidity_2m + "%";

        document.getElementById("wind").innerText =
            current.wind_speed_10m + " km/h";

        // Weather condition
        const code = current.weather_code;
        let condition = "Clear Sky";
        let icon = "☀️";

        if (code === 0) {
            condition = "Clear Sky";
            icon = "☀️";
        } else if ([1, 2, 3].includes(code)) {
            condition = "Partly Cloudy";
            icon = "🌤️";
        } else if ([45, 48].includes(code)) {
            condition = "Foggy";
            icon = "🌫️";
        } else if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
            condition = "Rainy";
            icon = "🌧️";
        } else if ([71, 73, 75, 77, 85, 86].includes(code)) {
            condition = "Snowy";
            icon = "❄️";
        } else if ([95, 96, 99].includes(code)) {
            condition = "Thunderstorm";
            icon = "⛈️";
        }

        document.getElementById("icon").innerText = icon;
        document.getElementById("condition").innerText = condition;

    } catch (error) {
        alert("Something went wrong. Please try again!");
        console.error(error);
    }
}

// Load Mumbai weather when website opens
window.onload = function () {
    document.getElementById("cityInput").value = "Mumbai";
    getWeather();
};