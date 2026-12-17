// Select the menu toggle button and navigation links
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

// Mobile navigation menu functionality
if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function () {

        // Show or hide the navigation menu
        navigation.classList.toggle("active");

        // Update accessibility attribute
        const isExpanded = navigation.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isExpanded);

        // Change menu icon
        menuToggle.textContent = isExpanded ? "✕" : "☰";
    });

    // Close menu when a navigation link is clicked
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navigation.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}
