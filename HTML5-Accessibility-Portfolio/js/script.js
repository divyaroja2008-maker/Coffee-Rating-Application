
document.addEventListener("DOMContentLoaded", function () {

    // Contact Form
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            formStatus.textContent =
                "Thank you! Your message has been submitted successfully.";

            contactForm.reset();
        });
    }

    // Light and Dark Mode
    const header = document.querySelector("header");

    if (header) {
        const themeButton = document.createElement("button");

        themeButton.textContent = "🌙 Dark Mode";
        themeButton.className = "theme-toggle";
        themeButton.type = "button";

        header.appendChild(themeButton);

        const savedTheme = localStorage.getItem("portfolio-theme");

        if (savedTheme === "dark") {
            document.body.classList.add("dark-theme");
            themeButton.textContent = "☀️ Light Mode";
        }

        themeButton.addEventListener("click", function () {

            document.body.classList.toggle("dark-theme");

            const isDark =
                document.body.classList.contains("dark-theme");

            localStorage.setItem(
                "portfolio-theme",
                isDark ? "dark" : "light"
            );

            themeButton.textContent =
                isDark ? "☀️ Light Mode" : "🌙 Dark Mode";

        });
    }

});
