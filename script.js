



// Mobile Menu
const menuBtn = document.getElementById("menuBtn");
const navbar = document.querySelector(".navbar");

if (menuBtn && navbar) {

    function closeMenu() {
        navbar.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "باز کردن منو");
        menuBtn.textContent = "☰";
    }

    menuBtn.addEventListener("click", function (event) {
        event.stopPropagation();

        const isOpen = navbar.classList.toggle("active");

        menuBtn.setAttribute("aria-expanded", isOpen);
        menuBtn.setAttribute(
            "aria-label",
            isOpen ? "بستن منو" : "باز کردن منو"
        );

        menuBtn.textContent = isOpen ? "×" : "☰";
    });

    // Close menu after selecting a page
    navbar.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    // Close menu when clicking outside
    document.addEventListener("click", function (event) {
        if (
            !navbar.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {
            closeMenu();
        }
    });

    // Close menu with Escape key
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMenu();
        }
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
