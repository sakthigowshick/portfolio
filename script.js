const events = [
    { title: "Inter-College Football", date: "2026-02-01", category: "Sports", description: "Battle of champions." },
    { title: "AI Workshop", date: "2026-02-03", category: "Workshop", description: "Hands-on AI session." },
    { title: "Guest Lecture: Cyber Security", date: "2026-02-05", category: "Lecture", description: "Industry expert talk." },
    { title: "Basketball Finals", date: "2026-02-07", category: "Sports", description: "High voltage match." },
    { title: "Web Dev Bootcamp", date: "2026-02-09", category: "Workshop", description: "From zero to hero." },
    { title: "Entrepreneur Talk", date: "2026-02-10", category: "Lecture", description: "Startup insights." }
];

const eventsPerPage = 5;
let currentPage = 1;
let filteredEvents = [...events];

const container = document.getElementById("eventsContainer");
const pageInfo = document.getElementById("pageInfo");

function renderEvents() {
    container.innerHTML = "";

    const start = (currentPage - 1) * eventsPerPage;
    const end = start + eventsPerPage;
    const pageEvents = filteredEvents.slice(start, end);

    pageEvents.forEach(e => {
        const card = document.createElement("div");
        card.className = "event-card";

        card.innerHTML = `
            <h3>${e.title}</h3>
            <p>📅 ${e.date}</p>
            <p>${e.description}</p>
            <button>View Details</button>
        `;

        container.appendChild(card);
    });

    // ✅ FIXED (template string)
    pageInfo.textContent = `Page ${currentPage} of ${Math.ceil(filteredEvents.length / eventsPerPage)}`;
}

function applyFilters() {
    const search = document.getElementById("searchInput").value.toLowerCase();
    const category = document.getElementById("categoryFilter").value;

    filteredEvents = events.filter(e =>
        (e.title.toLowerCase().includes(search) || e.date.includes(search)) &&
        (category === "All" || e.category === category)
    );

    currentPage = 1;
    renderEvents();
}

document.getElementById("searchInput").addEventListener("input", applyFilters);
document.getElementById("categoryFilter").addEventListener("change", applyFilters);

document.getElementById("nextBtn").onclick = () => {
    if (currentPage * eventsPerPage < filteredEvents.length) {
        currentPage++;
        renderEvents();
    }
};

document.getElementById("prevBtn").onclick = () => {
    if (currentPage > 1) {
        currentPage--;
        renderEvents();
    }
};

renderEvents();
