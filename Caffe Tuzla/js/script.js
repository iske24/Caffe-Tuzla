// MOBILE MENU TOGGLE
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu after click
            navLinks.classList.remove('active');
        }
    });
});

// CONTACT FORM HANDLING
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    
    // Simulate form submission
    console.log('Form submitted:', { name, email });
    
    // Show success message
    alert('Hvala na poruci, ' + name + '! Kontaktirat ćemo vas uskoro na: ' + email);
    
    // Reset form
    this.reset();
});

// HEADER BACKGROUND ON SCROLL
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'white';
        header.style.backdropFilter = 'none';
    }
});



// MENU ITEM ANIMATION
const menuItems = document.querySelectorAll('.menu-item');
menuItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`;
});

// INITIALIZE APP
document.addEventListener('DOMContentLoaded', function() {
    console.log('Cafe Tuzla website loaded successfully!');
    
    // Add loading animation to gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.2}s`;
    });
});

    images.forEach(path => {
        const img = new Image();
        img.onload = function() {
            console.log('✅ Image loaded:', path);
        };
        img.onerror = function() {
            console.log('❌ Image NOT found:', path);
        };
        img.src = path;
    });


