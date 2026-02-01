/* main.js */
document.addEventListener('DOMContentLoaded', () => {
    // Theme Handling
    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme') || 'light';

    document.documentElement.setAttribute('data-theme', savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';

            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    // Sidebar injector (Simple version)
    const sidebarContainer = document.getElementById('sidebar-container');
    if (sidebarContainer) {
        sidebarContainer.innerHTML = `
            <aside class="sidebar">
                <div class="sidebar-header">
                    <h2>Student Portal</h2>
                </div>
                <nav class="sidebar-nav">
                    <a href="dashboard.html" class="nav-link">Dashboard</a>
                    <a href="profile.html" class="nav-link">Profile</a>
                    <a href="attendance.html" class="nav-link">Attendance</a>
                    <a href="grades.html" class="nav-link">Grades</a>
                    <a href="timetable.html" class="nav-link">Timetable</a>
                </nav>
                <div class="sidebar-footer">
                    <button id="logout-btn" class="btn btn-sm text-danger">Logout</button>
                </div>
            </aside>
        `;

        // Highlight active link
        const currentPath = window.location.pathname.split('/').pop() || 'dashboard.html';
        const links = sidebarContainer.querySelectorAll('.nav-link');
        links.forEach(link => {
            if (link.getAttribute('href') === currentPath) {
                link.classList.add('active');
            }
        });

        // Bind Logout
        document.getElementById('logout-btn').addEventListener('click', AuthService.logout);
    }
});
