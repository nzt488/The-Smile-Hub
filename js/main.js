document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('#nav');

    mobileMenuToggle.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
    });

    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('nav-active');
        });
    });

    // Live Status Clock (IST time calculation)
    const updateLiveStatus = () => {
        const statusDot = document.querySelector('.status-dot');
        const statusText = document.getElementById('statusText');
        
        if (!statusDot || !statusText) return;

        // Get current time in IST (UTC+5:30)
        const now = new Date();
        const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
        const istOffset = 5.5 * 60 * 60000;
        const istTime = new Date(utc + istOffset);
        
        const hours = istTime.getHours();
        const minutes = istTime.getMinutes();
        
        // Clinic hours: 9:00 AM to 9:00 PM (21:00)
        const isOpen = hours >= 9 && hours < 21;
        
        if (isOpen) {
            statusDot.classList.remove('closed');
            statusText.textContent = "Open Now • Closes 9:00 PM";
            statusText.style.color = "var(--color-jade)";
        } else {
            statusDot.classList.add('closed');
            let nextOpen = "9:00 AM tomorrow";
            if (hours < 9) {
                nextOpen = "9:00 AM today";
            }
            statusText.textContent = `Closed • Opens at ${nextOpen}`;
            statusText.style.color = "#EF4444";
        }
    };

    // Initial call and interval setup
    updateLiveStatus();
    setInterval(updateLiveStatus, 60000); // Update every minute

    // Scroll reveal animation (Optional Enhancement)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply reveal classes
    const revealElements = document.querySelectorAll('.card, .specialist-card, .section-title, .hero-content');
    revealElements.forEach(el => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
        observer.observe(el);
    });
});
