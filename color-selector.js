// SIMPLE VERSION - No localStorage at all
const themeToggle = document.getElementById('theme-toggle');
const sunIcon = document.querySelector('.sun-icon');
const moonIcon = document.querySelector('.moon-icon');

// Always start with dark mode by default
applyDarkMode();

function applyDarkMode() {
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
    
    if (sunIcon) sunIcon.style.display = 'none';
    if (moonIcon) moonIcon.style.display = 'block';
}

function applyLightMode() {
    document.body.classList.remove('dark-mode');
    document.body.classList.add('light-mode');
    
    if (sunIcon) sunIcon.style.display = 'block';
    if (moonIcon) moonIcon.style.display = 'none';
}

function toggleTheme() {
    if (document.body.classList.contains('dark-mode')) {
        applyLightMode();
    } else {
        applyDarkMode();
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
}