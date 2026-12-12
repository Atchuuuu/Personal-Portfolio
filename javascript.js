// Select elements
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");


// Mobile Navigation
menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});


// Close menu when a navigation link is clicked
navItems.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});


// Display current year in footer
document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// Highlight the active navigation link while scrolling
const sections = document.querySelectorAll("main section[id]");

function updateActiveLink() {
    let currentSection = "home";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }
    });

    navItems.forEach((link) => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentSection}`
        );
    });
}

window.addEventListener("scroll", updateActiveLink);
updateActiveLink();


// Contact Form
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

// Replace with your actual email address
const portfolioEmail = "your-email@example.com";

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        formFeedback.textContent = "Please complete all fields.";
        return;
    }

    if (portfolioEmail === "your-email@example.com") {
        formFeedback.textContent =
            "Please update your email address in script.js first.";
        return;
    }

    const subject = encodeURIComponent(
        `Portfolio enquiry from ${name}`
    );

    const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    const mailtoLink =
        `mailto:${portfolioEmail}?subject=${subject}&body=${body}`;

    formFeedback.textContent =
        "Opening your email application...";

    window.location.href = mailtoLink;
});
