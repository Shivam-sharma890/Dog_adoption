// ---------------- USER LOGIN / LOGOUT (Your Original Code) ----------------

// Handle logout
function handleLogout() {
    localStorage.removeItem('user');
    updateUserSection();
}

// Update user section in header
function updateUserSection() {
    const userSection = document.getElementById('userSection');
    if (!userSection) return;

    const user = localStorage.getItem('user');
    if (user) {
        try {
            const userData = JSON.parse(user);
            const username = userData.username || 'User';
            userSection.innerHTML = `
                <div class="user-info-section">
                    <i class="fas fa-user-circle" style="font-size: 1.5rem; color: #6c63ff;"></i>
                    <span class="user-name">${username}</span>
                </div>
                <button class="logout-btn" onclick="handleLogout()">
                    <i class="fas fa-sign-out-alt"></i> Logout
                </button>
            `;
        } catch (e) {
            userSection.innerHTML = `
                <a href="login.html" class="login-btn-header">
                    <i class="fas fa-sign-in-alt"></i> Login
                </a>
            `;
        }
    } else {
        userSection.innerHTML = `
            <a href="login.html" class="login-btn-header">
                <i class="fas fa-sign-in-alt"></i> Login
            </a>
        `;
    }
}
window.handleLogout = handleLogout;



// ---------------- DOG DATA (Make this dynamic if needed later) ----------------
const dogs = [
    { name: "Buddy", status: "Adopted", date: "2024-11-10" },
    { name: "Luna", status: "Pending", date: "2024-11-12" },
    { name: "Max", status: "Available", date: "2024-11-14" },
    { name: "Rocky", status: "Available", date: "2024-11-15" },
    { name: "Charlie", status: "Adopted", date: "2024-11-09" }
];



// ---------------- UPDATE COUNTERS ----------------
function updateDogStats() {
    const available = dogs.filter(d => d.status === "Available").length;
    const adopted = dogs.filter(d => d.status === "Adopted").length;
    const pending = dogs.filter(d => d.status === "Pending").length;

    document.querySelector(".available .stat-number").innerText = available;
    document.querySelector(".adopted .stat-number").innerText = adopted;
    document.querySelector(".pending .stat-number").innerText = pending;
}



// ---------------- CHART GENERATION ----------------
function generateAdoptionChart() {
    const ctx = document.getElementById("adoptionChart");

    if (!ctx) return; // Chart canvas not found

    const last7Days = [...Array(7)].map((_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        return d.toISOString().split("T")[0];
    });

    const adoptionCounts = last7Days.map(day =>
        dogs.filter(d => d.status === "Adopted" && d.date === day).length
    );

    new Chart(ctx, {
        type: "line",
        data: {
            labels: last7Days,
            datasets: [{
                label: "Daily Adoptions",
                data: adoptionCounts,
                borderWidth: 2,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}



// ---------------- ANIMATION + LOAD ----------------
document.addEventListener('DOMContentLoaded', function () {

    // Update user
    updateUserSection();

    // Update stats from actual data
    updateDogStats();

    // Generate graph
    generateAdoptionChart();

    // Animate numbers
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach((stat) => {
        const target = parseInt(stat.textContent);
        let count = 0;
        const duration = 1500;
        const frameRate = 30;
        const totalFrames = duration / (1000 / frameRate);
        const increment = target / totalFrames;

        const timer = setInterval(() => {
            count += increment;
            if (count >= target) {
                count = target;
                clearInterval(timer);
            }
            stat.textContent = Math.round(count);
        }, 1000 / frameRate);
    });
});
