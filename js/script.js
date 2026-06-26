document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Navbar Shadow on Scroll ---
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        // Check if navbar exists to prevent errors
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.3)';
            } else {
                navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            }
        }
    });

    // --- 2. Subtle Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Triggers when 15% of the section is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Target all sections with the fade-in class
    document.querySelectorAll('.fade-in').forEach(section => {
        observer.observe(section);
    });
    
});