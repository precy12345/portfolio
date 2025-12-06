const modeToggle = document.getElementById('modeToggle');
const body = document.body;

// --- Dark Mode Logic ---
function setTheme(isDark) {
    if (isDark) {
        body.classList.add('dark-mode');
        modeToggle.innerHTML = '<i class="fas fa-sun"></i>'; 
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.remove('dark-mode');
        modeToggle.innerHTML = '<i class="fas fa-moon"></i>'; 
        localStorage.setItem('theme', 'light');
    }
}

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    setTheme(true);
} else {
    setTheme(false);
}

modeToggle.addEventListener('click', () => {
    const isDark = body.classList.contains('dark-mode');
    setTheme(!isDark);
});

// --- Hamburger Menu Logic ---
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
const navLinks = mainNav.querySelectorAll('a');

// Toggle Menu Open/Close
menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
    const isOpen = mainNav.classList.contains('open');
    menuToggle.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
});

// Close Menu When a Link is Clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth < 768) {
            mainNav.classList.remove('open');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>'; 
        }
    });
});