// We make the map and marker "Global" so the weather script can move them
window.floodMap = null;
window.weatherSearchMarker = null;

document.addEventListener("DOMContentLoaded", () => {
    // Initialize the map on Mumbai
    window.floodMap = L.map('flood-map').setView([19.0760, 72.8777], 11);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(window.floodMap);


    // Define custom icon colors
    const redIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34]
    });

    const greenIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34]
    });

    const orangeIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34]
    });

    // Add Markers with Popups - FIXED: Now adding to window.floodMap
    L.marker([19.0820, 72.8810], {icon: redIcon}).addTo(window.floodMap)
        .bindPopup("<b>High Risk Zone</b><br>Status: Flooded<br>Water Level: 3ft");

    L.marker([19.0520, 72.9000], {icon: orangeIcon}).addTo(window.floodMap)
        .bindPopup("<b>Moderate Risk</b><br>Status: Waterlogging<br>Water Level: 1.5ft");

    L.marker([19.1136, 72.8697], {icon: greenIcon}).addTo(window.floodMap)
        .bindPopup("<b>Safe Zone</b><br>Status: Normal<br>Water Level: 0ft");
});