// --- Mobile Hamburger Menu ---
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
        // Toggle 'active' class on both hamburger and nav menu
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    // Close menu when a link is clicked
    document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    }));
}


// --- Animate on Scroll ---
// This will add the 'is-visible' class to elements when they enter the viewport
const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
        } 
    });
}, {
    threshold: 0.1 // Trigger when 10% of the element is visible
});

// Find all elements to animate on scroll and observe them
const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
elementsToAnimate.forEach(el => {
    scrollObserver.observe(el);
});