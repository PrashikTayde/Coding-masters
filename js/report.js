document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById('flood-report-form');
    const reportsContainer = document.getElementById('reports-container');
    const liveStatusContainer = document.getElementById('live-status-container');
    const successMessage = document.getElementById('success-message');

    // 1. Setup default dummy data matching your screenshots if storage is clean
    initializeDefaultData();

    // 2. Load and render data on page display
    refreshDashboards();

    // 3. Handle user report form submission
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const location = document.getElementById('location').value;
            const waterLevel = document.getElementById('water-level').value;
            const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});

            // Create report object defaulting to "Pending" status
            const newReport = {
                id: Date.now(), // unique identifier for admin mapping
                location: location,
                waterLevel: waterLevel,
                time: time,
                status: 'Pending',
                rainfall: 'N/A'
            };

            saveReport(newReport);
            refreshDashboards();

            successMessage.style.display = 'block';
            form.reset();
            setTimeout(() => { successMessage.style.display = 'none'; }, 3000);
        });
    }

    // --- Core Functions ---

    function initializeDefaultData() {
        if (!localStorage.getItem('floodReports')) {
            const defaultReports = [
                { id: 1, location: 'Shivaji Nagar', waterLevel: '2.5 m', time: 'Just now', status: 'Verified', rainfall: '78 mm', risk: 'Moderate Risk' },
                { id: 2, location: 'Sakinaka', waterLevel: 'Dangerous', time: '13:35', status: 'Pending', rainfall: 'N/A', risk: 'High Risk' }
            ];
            localStorage.setItem('floodReports', JSON.stringify(defaultReports));
        }
    }

    function saveReport(report) {
        let reports = JSON.parse(localStorage.getItem('floodReports')) || [];
        reports.unshift(report);
        localStorage.setItem('floodReports', JSON.stringify(reports));
    }

    function refreshDashboards() {
        let reports = JSON.parse(localStorage.getItem('floodReports')) || [];
        
        if (reportsContainer) reportsContainer.innerHTML = '';
        if (liveStatusContainer) liveStatusContainer.innerHTML = '';

        reports.forEach(report => {
            // Render to Recent Community Reports (All items appear here)
            if (reportsContainer) {
                const statusClass = report.status === 'Verified' ? 'safe' : 'moderate';
                const cardHTML = `
                    <div class="card">
                        <h3>📍 ${report.location}</h3>
                        <p><strong>Water Level:</strong> ${report.waterLevel}</p>
                        <p><strong>Reported At:</strong> ${report.time}</p>
                        <span class="status-indicator ${statusClass}">${report.status === 'Verified' ? 'Verified' : 'Pending Verification'}</span>
                    </div>
                `;
                reportsContainer.insertAdjacentHTML('beforeend', cardHTML);
            }

            // Render to Live Status Section (Only verified items appear here)
            if (liveStatusContainer && report.status === 'Verified') {
                // Determine risk style tags matching image 1000213890.jpg
                let riskTag = report.risk || 'High Risk';
                let indicatorClass = 'high-risk';
                
                if (report.waterLevel.includes('Ankle') || report.waterLevel.includes('2.5 m') || report.waterLevel.includes('Knee')) {
                    riskTag = 'Moderate Risk';
                    indicatorClass = 'moderate';
                }

                const liveHTML = `
                    <div class="card status-card">
                        <h3>📍 ${report.location}</h3>
                        <div class="status-indicator ${indicatorClass}">${riskTag}</div>
                        <p><strong>Water Level:</strong> ${report.waterLevel}</p>
                        <p><strong>Rainfall:</strong> ${report.rainfall || 'Calculating...'}</p>
                    </div>
                `;
                liveStatusContainer.insertAdjacentHTML('beforeend', liveHTML);
            }
        });
    }
});