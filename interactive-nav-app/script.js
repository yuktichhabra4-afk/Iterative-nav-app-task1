const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

const themes = {
    default: {
        '--background': '#f4f4f4',
        '--text': '#333333',
        '--surface': '#ffffff',
        '--surface-soft': '#f9f9f9',
        '--nav-background': 'rgba(255, 255, 255, 0.95)',
        '--nav-scrolled-background': 'rgba(30, 60, 114, 0.95)',
        '--link': '#007bff',
        '--link-hover': '#0056b3',
        '--accent': '#1e3c72',
        '--accent-strong': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        '--hero-gradient': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    ocean: {
        '--background': '#e8f4ff',
        '--text': '#1f3a6a',
        '--surface': '#f4fbff',
        '--surface-soft': '#e3efff',
        '--nav-background': 'rgba(10, 47, 94, 0.92)',
        '--nav-scrolled-background': 'rgba(4, 29, 63, 0.95)',
        '--link': '#2aa7ff',
        '--link-hover': '#1a6cd8',
        '--accent': '#0f6fa4',
        '--accent-strong': 'linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)',
        '--hero-gradient': 'linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)'
    },
    sunset: {
        '--background': '#fff2ea',
        '--text': '#4d2f2c',
        '--surface': '#ffffff',
        '--surface-soft': '#ffe8d2',
        '--nav-background': 'rgba(130, 54, 40, 0.92)',
        '--nav-scrolled-background': 'rgba(92, 32, 29, 0.95)',
        '--link': '#ff6b35',
        '--link-hover': '#d94822',
        '--accent': '#b73e42',
        '--accent-strong': 'linear-gradient(135deg, #ff9a76 0%, #ff3d5a 100%)',
        '--hero-gradient': 'linear-gradient(135deg, #ff9a76 0%, #ff3d5a 100%)'
    },
    forest: {
        '--background': '#eef7ec',
        '--text': '#264028',
        '--surface': '#ffffff',
        '--surface-soft': '#e1efdd',
        '--nav-background': 'rgba(35, 67, 46, 0.92)',
        '--nav-scrolled-background': 'rgba(16, 35, 24, 0.95)',
        '--link': '#2b8a3e',
        '--link-hover': '#1f6a31',
        '--accent': '#356b2d',
        '--accent-strong': 'linear-gradient(135deg, #7bbf6a 0%, #2f8b3f 100%)',
        '--hero-gradient': 'linear-gradient(135deg, #7bbf6a 0%, #2f8b3f 100%)'
    }
};

const sectionThemes = {
    home: 'default',
    about: 'ocean',
    services: 'sunset',
    portfolio: 'forest',
    contact: 'default'
};

function applyTheme(themeName) {
    const theme = themes[themeName];
    if (!theme) return;

    Object.keys(theme).forEach(variable => {
        document.documentElement.style.setProperty(variable, theme[variable]);
    });
}

function updateNavbarStyle(scrollPosition) {
    if (scrollPosition > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

function getCurrentSection(scrollPosition) {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollPosition >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    return current;
}

function updateActiveLink(scrollPosition) {
    const current = getCurrentSection(scrollPosition);
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
    applyTheme(sectionThemes[current] || 'default');
}

function handleScroll() {
    const scrollPosition = window.scrollY || document.documentElement.scrollTop;
    updateNavbarStyle(scrollPosition);
    updateActiveLink(scrollPosition);
}

window.addEventListener('scroll', handleScroll);
window.addEventListener('load', handleScroll);

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetSection = document.querySelector(this.getAttribute('href'));
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Set default theme on page load
applyTheme('default');

// Mouse move effect on navbar when scrolled
document.addEventListener('mousemove', event => {
    if (!navbar.classList.contains('scrolled')) {
        navbar.style.backgroundPosition = '';
        return;
    }

    const x = (event.clientX / window.innerWidth) * 5;
    const y = (event.clientY / window.innerHeight) * 5;
    navbar.style.backgroundPositionX = x + 'px';
    navbar.style.backgroundPositionY = y + 'px';
});

console.log('Interactive Navigation Menu Loaded Successfully!');

// Mouse move effect on navbar when scrolled
document.addEventListener('mousemove', event => {
    if (!navbar.classList.contains('scrolled')) {
        navbar.style.backgroundPosition = '';
        return;
    }

    const x = (event.clientX / window.innerWidth) * 5;
    const y = (event.clientY / window.innerHeight) * 5;
    navbar.style.backgroundPositionX = x + 'px';
    navbar.style.backgroundPositionY = y + 'px';
});

console.log('Interactive Navigation Menu Loaded Successfully!');
