
const navbar = document.getElementById("navbar");

const currentPage = window.location.pathname.split("/").pop();

navbar.innerHTML = `
    <a href="index.html" class="logo">
        <span class="logo-icon">✦</span>
        <span>LSC Task</span>
    </a>

    <nav class="nav-links">
        <a href="index.html" class="${currentPage === "index.html" ? "active" : ""}">
            Survey
        </a>

        <a href="problems.html" class="${currentPage === "problems.html" ? "active" : ""}">
            Problems & Solutions
        </a>

        <a href="suggestions.html" class="${currentPage === "suggestions.html" ? "active" : ""}">
            My Suggestions
        </a>
    </nav>
`;


// Handle solution and suggestion buttons
document.addEventListener("click", function(event) {

    const button = event.target.closest(
        ".toggle-btn, .suggestion-btn"
    );

    if (!button) return;

    const targetId = button.dataset.target;
    const content = document.getElementById(targetId);

    if (!content) return;

    // Toggle content visibility
    content.hidden = !content.hidden;

    // Update button accessibility state
    button.setAttribute("aria-expanded", !content.hidden);

    // Update solution button text
    if (button.classList.contains("toggle-btn")) {
        button.textContent = content.hidden
            ? "View Solution ↓"
            : "Hide Solution ↑";
    }

});


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".content-card, .problem-card, .suggestion-card, .closing-note"
);

revealElements.forEach(element => {
    element.classList.add("scroll-reveal");
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});

