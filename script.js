// Mobile menu toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
const navLinkItems = document.querySelectorAll('.nav-links a');
navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll effect to navbar
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
        navbar.style.backdropFilter = 'none';
    }
    
    lastScroll = currentScroll;
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const leftSection = document.querySelector('.left-section');
    const rightSection = document.querySelector('.right-section');
    
    if (leftSection) {
        leftSection.style.opacity = '0';
        leftSection.style.transform = 'translateY(30px)';
        leftSection.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(leftSection);
    }
    
    if (rightSection) {
        rightSection.style.opacity = '0';
        rightSection.style.transform = 'translateX(30px)';
        rightSection.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(rightSection);
    }
});

// Button click handlers
const hireMeBtn = document.querySelector('.btn-primary');
const resumeBtn = document.querySelectorAll('.btn-primary')[1];
const contactBtn = document.querySelector('.contact-btn');

if (hireMeBtn) {
    hireMeBtn.addEventListener('click', () => {
        alert('Hire me button clicked! This would typically open a contact form.');
    });
}

if (resumeBtn) {
    resumeBtn.addEventListener('click', () => {
        alert('Resume button clicked! This would typically download or open a resume.');
    });
}

if (contactBtn) {
    contactBtn.addEventListener('click', () => {
        alert('Contact button clicked! This would typically open a contact form or scroll to contact section.');
    });
}


