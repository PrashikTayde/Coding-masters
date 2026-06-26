document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById('admin-login-form');
    const loginBox = document.getElementById('login-box');
    const adminDashboard = document.getElementById('admin-dashboard');
    const loginError = document.getElementById('login-error');
    const pendingList = document.getElementById('admin-pending-list');
    const logoutBtn = document.getElementById('logout-btn');

    // 1. Mock Login Authentication
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const adminId = document.getElementById('admin-id').value;
            const adminPass = document.getElementById('admin-pass').value;

            if (adminId === 'admin' && adminPass === 'admin123') {
                loginBox.style.display = 'none';
                adminDashboard.style.display = 'block';
                renderAdminReports();
            } else {
                loginError.style.display = 'block';
                setTimeout(() => { loginError.style.display = 'none'; }, 3000);
            }
        });
    }

    // 2. Render Reports filtering for Action buttons
    function renderAdminReports() {
        let reports = JSON.parse(localStorage.getItem('floodReports')) || [];
        pendingList.innerHTML = '';

        // Filter out reports to show what requires validation
        const pendingReports = reports.filter(r => r.status === 'Pending');

        if (pendingReports.length === 0) {
            pendingList.innerHTML = '<p style="color: grey; font-style: italic;">All submitted public reports have been verified. System cleared.</p>';
            return;
        }

        pendingReports.forEach(report => {
            const rowHTML = `
                <div class="card" style="display: flex; justify-content: space-between; align-items: center; border-left: 5px solid var(--danger);">
                    <div>
                        <h4>📍 Location Area: ${report.location}</h4>
                        <p style="margin: 4px 0;"><strong>Estimated Flooding Level:</strong> ${report.waterLevel} | <strong>Logged At:</strong> ${report.time}</p>
                    </div>
                    <div>
                        <button class="btn btn-primary verify-btn" data-id="${report.id}" style="padding: 6px 14px; background-color: var(--success); font-size: 0.9rem;"><i class="fa-solid fa-check"></i> Verify & Authorize</button>
                    </div>
                </div>
            `;
            pendingList.insertAdjacentHTML('beforeend', rowHTML);
        });

        // Attach event listeners to dynamic verify buttons
        document.querySelectorAll('.verify-btn').forEach(button => {
            button.addEventListener('click', function() {
                const reportId = parseInt(this.getAttribute('data-id'));
                approveReport(reportId);
            });
        });
    }

    // 3. Status State Mutation Logic
    function approveReport(id) {
        let reports = JSON.parse(localStorage.getItem('floodReports')) || [];
        
        // Find targeted report inside matching database array and change status
        reports = reports.map(report => {
            if (report.id === id) {
                report.status = 'Verified';
            }
            return report;
        });

        localStorage.setItem('floodReports', JSON.stringify(reports));
        renderAdminReports(); // Rerender admin interface immediately
    }

    // 4. Clean exit logout handler
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            adminDashboard.style.display = 'none';
            loginBox.style.display = 'block';
            loginForm.reset();
        });
    }
});