// ==================================
// 1. DARK AND LIGHT THEME
// ==================================

const themeButton = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeButton.textContent = "☀️";
}

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
        themeButton.textContent = "☀️";
        localStorage.setItem("portfolio-theme", "light");
    } else {
        themeButton.textContent = "🌙";
        localStorage.setItem("portfolio-theme", "dark");
    }

});


// ==================================
// 2. AUTOMATIC COPYRIGHT YEAR
// ==================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ==================================
// 3. CONTACT FORM
// ==================================

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            alert("Please fill in all the fields.");
            return;
        }

        const yourEmail = "your.email@example.com";

        const subject = encodeURIComponent("Portfolio Contact Message");

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage: " + message
        );

        window.location.href =
            "mailto:" + yourEmail +
            "?subject=" + subject +
            "&body=" + body;

    });

}


// ==================================
// 4. SCROLL REVEAL ANIMATION
// ==================================

const sections = document.querySelectorAll(".section");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    sections.forEach(function (section) {
        observer.observe(section);
    });

} else {

    sections.forEach(function (section) {
        section.classList.add("show");
    });

}


// ==================================
// 5. NAVIGATION ACTIVE LINK
// ==================================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// ==================================
// 6. WELCOME MESSAGE
// ==================================

console.log("Welcome to my Personal Portfolio Website!");
console.log("Website loaded successfully.");
