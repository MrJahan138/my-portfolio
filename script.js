
// Mobile Menu
const menuBtn = document.getElementById("menuBtn");
const navbar = document.querySelector(".navbar");

if (menuBtn && navbar) {
    menuBtn.addEventListener("click", function () {
        navbar.classList.toggle("active");
    });
}

// Theme Management
const themeBtn = document.getElementById("themeBtn");

let currentTheme = localStorage.getItem("theme") || "dark";

// Load saved theme
document.documentElement.setAttribute("data-theme", currentTheme);


// Update theme button accessibility
function updateThemeIcon() {
    if (!themeBtn) return;

    themeBtn.setAttribute(
        "aria-label",
        currentTheme === "dark"
            ? "تغییر به حالت روشن"
            : "تغییر به حالت تاریک"
    );
}

updateThemeIcon();


// Toggle theme
if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        currentTheme = currentTheme === "dark" ? "light" : "dark";

        document.documentElement.setAttribute("data-theme", currentTheme);
        localStorage.setItem("theme", currentTheme);

        updateThemeIcon();
    });
}

// Scroll Reveal Animation

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });

} else {
    revealElements.forEach(function (element) {
        element.classList.add("show");
    });
}
