document.addEventListener("DOMContentLoaded", () => {
    const searchBtn = document.getElementById('search-btn');
    const cityInput = document.getElementById('city-search');

    // Load default Mumbai weather on startup
    fetchWeatherAndMap("Mumbai");

    // Listen for Button Click
    searchBtn.addEventListener('click', () => {
        const query = cityInput.value.trim();
        if (query) fetchWeatherAndMap(query);
    });

    // Listen for 'Enter' Key on Keyboard
    cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const query = cityInput.value.trim();
            if (query) fetchWeatherAndMap(query);
        }
    });

    function fetchWeatherAndMap(city) {
        document.getElementById('location-name').innerHTML = `📍 ${city} <span style="font-size: 0.9rem; color: gray;">(Searching...)</span>`;

        // 1. Geocoding API: Turn City Name into GPS Coordinates
        fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`)
            .then(res => res.json())
            .then(geoData => {
                if (!geoData.results || geoData.results.length === 0) {
                    alert("City not found! Please check the spelling.");
                    document.getElementById('location-name').innerHTML = `📍 ${city} (Not Found)`;
                    return;
                }

                const location = geoData.results[0];
                const lat = location.latitude;
                const lon = location.longitude;
                const name = location.name;

                document.getElementById('location-name').innerHTML = `📍 ${name}, ${location.country || ''}`;

                // 2. Weather API: Fetch detailed data including precipitation (rainfall)
                const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation`;
                
                return fetch(weatherUrl)
                    .then(res => res.json())
                    .then(weatherData => {
                        const current = weatherData.current;
                        
                        // Update UI Dashboard
                        document.getElementById('temp').innerText = `${current.temperature_2m}°C`;
                        document.getElementById('humidity').innerText = `${current.relative_humidity_2m}%`;
                        document.getElementById('wind').innerText = `${current.wind_speed_10m} km/h`;
                        document.getElementById('rain').innerText = `${current.precipitation} mm`;

                        // 3. Move the Map and Drop a Pin
                        updateMap(lat, lon, name, current.precipitation, current.temperature_2m);
                    });
            })
            .catch(err => console.error("Error fetching data:", err));
    }

    function updateMap(lat, lon, name, rain, temp) {
        // Wait until map from map.js is fully loaded
        if (!window.floodMap) return;

        // Move camera to the searched city
        window.floodMap.setView([lat, lon], 12);

        // Determine Pin Color based on Rain (Flooding Logic)
        let iconUrl = 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png';
        let status = "Safe (No Rainfall)";

        if (rain > 5) { // Heavy Rain
            iconUrl = 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png';
            status = "High Risk (Heavy Rainfall)";
        } else if (rain > 0) { // Light Rain
            iconUrl = 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png';
            status = "Moderate Risk (Light Rain)";
        }

        const dynamicIcon = L.icon({
            iconUrl: iconUrl,
            iconSize: [25, 41],
            iconAnchor: [12, 41],
            popupAnchor: [1, -34]
        });

        // Remove the old search marker if the user searches for a new city
        if (window.weatherSearchMarker) {
            window.floodMap.removeLayer(window.weatherSearchMarker);
        }

        // Drop the new marker and attach a popup
        window.weatherSearchMarker = L.marker([lat, lon], {icon: dynamicIcon}).addTo(window.floodMap)
            .bindPopup(`<b>${name} Live Weather</b><br>Status: <strong>${status}</strong><br>Rainfall: ${rain} mm<br>Temperature: ${temp}°C`)
            .openPopup();
    }
});