document.addEventListener("DOMContentLoaded", () => {
    // 1. Weekly Rainfall Bar Chart
    const ctxRain = document.getElementById('rainfallChart').getContext('2d');
    new Chart(ctxRain, {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Rainfall (mm)',
                data: [12, 19, 45, 80, 110, 65, 30],
                backgroundColor: '#42A5F5', // Matches your secondary color
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });

    // 2. Water Level Line Chart
    const ctxWater = document.getElementById('waterLevelChart').getContext('2d');
    new Chart(ctxWater, {
        type: 'line',
        data: {
            labels: ['8 AM', '10 AM', '12 PM', '2 PM', '4 PM', '6 PM'],
            datasets: [{
                label: 'Water Level (Meters)',
                data: [1.2, 1.5, 2.1, 2.8, 2.5, 2.2],
                borderColor: '#EF5350', // Matches your danger color
                backgroundColor: 'rgba(239, 83, 80, 0.1)',
                fill: true,
                tension: 0.4 // Makes the line smooth and curvy
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
});