// Typing animation
const typingElement = document.getElementById('hero-title');
const titles = [
  'Full Stack Developer',
  'Frontend Expert',
  'Backend Specialist',
  'Cybersecurity Enthusiast'
];
let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
  const currentTitle = titles[titleIndex];
  
  if (isDeleting) {
    typingElement.textContent = currentTitle.substring(0, charIndex - 1);
    charIndex--;
    
    if (charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      setTimeout(typeWriter, 500);
      return;
    }
  } else {
    typingElement.textContent = currentTitle.substring(0, charIndex + 1);
    charIndex++;
    
    if (charIndex === currentTitle.length) {
      isDeleting = true;
      setTimeout(typeWriter, 2000);
      return;
    }
  }
  
  const speed = isDeleting ? 50 : 100;
  setTimeout(typeWriter, speed);
}

// Start typing animation
setTimeout(typeWriter, 500);

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Observe all section-reveal elements
document.querySelectorAll('.section-reveal').forEach(el => {
  observer.observe(el);
});

// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
const sunIcon = document.getElementById('sun-icon');
const moonIcon = document.getElementById('moon-icon');
const html = document.documentElement;

let isDarkMode = false;

function updateTheme(isDark) {
  if (isDark) {
    html.classList.add('dark');
    sunIcon.classList.remove('hidden');
    moonIcon.classList.add('hidden');
  } else {
    html.classList.remove('dark');
    sunIcon.classList.add('hidden');
    moonIcon.classList.remove('hidden');
  }
}

themeToggle.addEventListener('click', () => {
  isDarkMode = !isDarkMode;
  updateTheme(isDarkMode);
});

// Modal controls
const contactBtn = document.getElementById('contact-btn');
const contactModal = document.getElementById('contact-modal');
const closeModal = document.getElementById('close-modal');
const modalBackdrop = document.getElementById('modal-backdrop');

contactBtn.addEventListener('click', () => {
  contactModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
});

function hideModal() {
  contactModal.classList.add('hidden');
  document.body.style.overflow = '';
}

closeModal.addEventListener('click', hideModal);
modalBackdrop.addEventListener('click', hideModal);

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !contactModal.classList.contains('hidden')) {
    hideModal();
  }
});

// Smooth scroll for navigation links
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