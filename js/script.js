/* =========================================
   1. THEME TOGGLE
   ========================================= */
const themeButton = document.getElementById('theme-toggle');
const darkTheme = 'dark-theme'; // We utilize data-theme attribute, but this text is for local storage
const iconTheme = 'fa-sun'; // The icon to show when in dark mode (clicking transforms to sun)

// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme');
const selectedIcon = localStorage.getItem('selected-icon');

// We obtain the current theme that the interface has by validating the dark-theme class
const getCurrentTheme = () => document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
const getCurrentIcon = () => themeButton.querySelector('i').classList.contains('fa-sun') ? 'fa-sun' : 'fa-moon';

// Validate if user previously chose a topic
if (selectedTheme) {
  document.documentElement.setAttribute('data-theme', selectedTheme === 'dark' ? 'dark' : 'light');
  themeButton.querySelector('i').classList[selectedTheme === 'dark' ? 'remove' : 'add'](iconTheme);
  themeButton.querySelector('i').classList[selectedTheme === 'dark' ? 'add' : 'remove']('fa-moon');
  // Adjust icon logic for initial load
  if(selectedTheme === 'light') {
    themeButton.querySelector('i').classList.remove('fa-sun');
    themeButton.querySelector('i').classList.add('fa-moon');
  } else {
    themeButton.querySelector('i').classList.add('fa-sun');
    themeButton.querySelector('i').classList.remove('fa-moon');
  }
}

// Activate / deactivate the theme manually with the button
themeButton.addEventListener('click', () => {
    let current = document.documentElement.getAttribute('data-theme');
    let target = current === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', target);
    
    // Icon Change
    themeButton.querySelector('i').classList.toggle('fa-sun');
    themeButton.querySelector('i').classList.toggle('fa-moon');

    // We save the theme and the current icon that the user chose
    localStorage.setItem('selected-theme', target);
    localStorage.setItem('selected-icon', getCurrentIcon());
});

/* =========================================
   2. MOBILE MENU
   ========================================= */
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if(hamburger){
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('show-menu');
    });
}

// Close menu when link is clicked
navLinks.forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('show-menu');
}));

/* =========================================
   3. HEADER SHADOW ON SCROLL
   ========================================= */
function scrollHeader(){
    const header = document.querySelector('.header');
    if(this.scrollY >= 50) header.classList.add('scroll-header'); else header.classList.remove('scroll-header');
}
window.addEventListener('scroll', scrollHeader);

/* =========================================
   4. SCROLL SECTIONS ACTIVE LINK
   ========================================= */
const sections = document.querySelectorAll('section[id]');

function scrollActive(){
    const scrollY = window.pageYOffset;

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100; // Offset for header
        const sectionId = current.getAttribute('id');
        const sectionLink = document.querySelector('.nav-menu a[href*=' + sectionId + ']');

        if(sectionLink){
            if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
                sectionLink.classList.add('active');
            }else{
                sectionLink.classList.remove('active');
            }
        }
    });
}
window.addEventListener('scroll', scrollActive);

/* =========================================
   5. SCROLL ANIMATIONS (INTERSECTION OBSERVER)
   ========================================= */
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Optional: stop observing once visible
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-left, .fade-in-right, .big-fade-up');
animatedElements.forEach((el) => observer.observe(el));

/* =========================================
   6. CUSTOM CURSOR
   ========================================= */
const cursor = document.querySelector('.mouse-cursor');

if(cursor && window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Hover effects
    document.querySelectorAll('a, button, .project-card, .skills-category').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursor.style.backgroundColor = 'rgba(var(--first-color-rgb), 0.1)'; 
        });
        el.addEventListener('mouseleave', () => {
             cursor.style.transform = 'translate(-50%, -50%) scale(1)';
             cursor.style.backgroundColor = 'transparent';
        });
    });
}
