# 🌊 FloodGuard — Smart Flood Alert & Community Reporting

> **Stay informed. Stay safe. Report flooding in your community.**

FloodGuard is a real-time flood monitoring and community reporting web application designed to help citizens and authorities respond quickly to flood situations. It aggregates live weather data, crowd-sourced flood reports, and interactive maps to provide a unified disaster awareness platform.

---

## 📌 Problem Statement

Urban flooding is one of the most frequent and damaging natural disasters, particularly in cities like Mumbai. During heavy rainfall seasons:

- Citizens lack a centralized, real-time source of flood status across localities.
- Emergency responders have no structured way to receive crowd-sourced ground reports.
- There is no easy mechanism for the public to verify flood severity before travelling.
- Authorities cannot efficiently track and respond to waterlogging hotspots in real time.

**FloodGuard addresses these challenges** by providing a community-powered, real-time flood intelligence platform.

---

## 🛠️ Solution Explanation & Architecture

### Core Features

| Feature | Description |
|---|---|
| 🔔 Live Alerts | Real-time flood alerts with severity levels (Moderate / High Risk) for multiple localities |
| 🗺️ Live Map & Weather | Interactive map (Leaflet.js) showing flood markers with live weather data (temperature, humidity, wind, rainfall) |
| 📋 Community Reporting | Citizens can submit flood reports with location, estimated water level, and hazard details |
| ✅ Report Verification | Admin-verified community reports displayed with "Verified" / "Pending Verification" badges |
| 📊 Flood Analytics | Charts showing weekly rainfall trends and water level trends throughout the day |
| 🚨 Emergency Contacts | Quick-access emergency numbers — Ambulance (108), Fire Brigade (101), Police (100), Disaster Management (1077) |
| 🔐 Admin Portal | A dedicated admin interface to manage and verify community reports |

### Architecture Overview

```
FloodGuard
├── Frontend (HTML / CSS / JavaScript)
│   ├── index.html          — Main landing page
│   ├── alerts.html         — Live alerts page
│   ├── map.html            — Interactive map & weather
│   ├── report.html         — Community flood reporting form
│   └── admin.html          — Admin portal for report management
│
├── Data Layer
│   ├── Live weather API    — Fetches real-time temperature, humidity, wind & rainfall
│   ├── Local storage / JSON — Community reports stored and retrieved dynamically
│   └── Map tiles           — OpenStreetMap via Leaflet.js
│
└── Visualization
    ├── Chart.js            — Weekly rainfall bar chart & water level line chart
    └── Leaflet.js          — Interactive flood location map
```

### Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Mapping:** Leaflet.js + OpenStreetMap
- **Charts:** Chart.js
- **Weather Data:** Open-Meteo / OpenWeatherMap API
- **Server:** Live Server (local development on port 5500)

### How It Works

1. **Citizens** visit FloodGuard and view live flood alerts and the interactive map for their area.
2. **Reporters** submit flood incidents via the "Report a Flood" form — entering location, water level, and any specific hazards.
3. **Admins** log into the Admin Portal to review submissions and verify legitimate reports.
4. **Verified reports** appear on the community dashboard with risk-level badges, helping others make informed decisions.
5. **Analytics** show historical rainfall and water level trends to identify patterns and high-risk time windows.

---

## 🔭 Future Scope

- **SMS/Push Notifications:** Alert citizens automatically when flood risk is detected in their registered locality.
- **AI-Powered Risk Prediction:** Use historical rainfall + water level data to predict flood-prone zones before they are reported.
- **Image Upload in Reports:** Allow citizens to attach photos when submitting flood reports for better verification.
- **Multi-Language Support:** Add regional language support (Marathi, Hindi) to reach a wider audience.
- **IoT Sensor Integration:** Connect physical water-level sensors installed at flood-prone locations to provide automated, real-time data feeds.
- **Mobile App:** Develop a companion Android/iOS application for on-the-go reporting and alerts.
- **Government API Integration:** Connect with municipal corporation and IMD (India Meteorological Department) APIs for official data feeds.
- **Heatmap Analytics:** Visualize flood density over time on the map to help urban planners identify infrastructure improvements.
- **Offline Mode (PWA):** Progressive Web App support so citizens can access cached alerts even with limited connectivity during emergencies.

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/<your-username>/FloodGuard.git

# Navigate into the project directory
cd FloodGuard

# Open with Live Server (VS Code extension) or any local HTTP server
# The app runs at http://127.0.0.1:5500/index.html
```

> No backend setup required for the base version — all data is served client-side.

---

## 📞 Emergency Contacts (India)

| Service | Number |
|---|---|
| 🚑 Ambulance | 108 |
| 🔥 Fire Brigade | 101 |
| 👮 Police | 100 |
| 🆘 Disaster Management | 1077 |

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you'd like to change.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

*Built with ❤️ for community safety — FloodGuard: A community initiative.*
