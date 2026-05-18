// Get the navbar element
const navbar = document.getElementById('navbar');

// Scroll event listener to change navbar style
window.addEventListener('scroll', function() {
    // Get the scroll position
    const scrollPosition = window.scrollY || document.documentElement.scrollTop;

    // If scrolled more than 50px, add the 'scrolled' class
    if (scrollPosition > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Add smooth scrolling for navigation links
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            // Smooth scroll to the target section
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Optional: Add more interactivity - highlight nav item when scrolling to section
window.addEventListener('scroll', function() {
    let current = '';
    
    // Get all sections
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        // Check if section is in viewport
        if (scrollPosition >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    // Remove active class from all nav items and add to current
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Add active state styling in CSS for highlight effect
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        font-weight: bold;
        color: #007bff;
    }
    
    .navbar.scrolled .nav-link.active {
        color: #ffd700;
    }
`;
document.head.appendChild(style);

// Optional: Add mouse tracking effect on navbar background
document.addEventListener('mousemove', function(event) {
    const navbar = document.getElementById('navbar');
    
    // Only apply effect when scrolled
    if (navbar.classList.contains('scrolled')) {
        const x = (event.clientX / window.innerWidth) * 5;
        const y = (event.clientY / window.innerHeight) * 5;
        
        // Subtle gradient shift based on mouse position
        navbar.style.backgroundPositionX = x + 'px';
        navbar.style.backgroundPositionY = y + 'px';
    }
});

// Add transition animation when hover state changes
navLinks.forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

console.log('Interactive Navigation Menu Loaded Successfully!');
