// ===== TYPING ANIMATION =====
const titles = [
  "Developer",
  "UI/UX Designer",
  "Digital Marketer",
  "Graphic Designer",
  "Social Media Marketing",
  "Search Engine Marketing",
  "SEO Specialist",
  "Figma Expert",
  "Google Ads / Meta Ads"
];

const heroTitle = document.getElementById('heroTitle');
let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 80;

function typeEffect() {
  const current = titles[titleIndex];
  if (isDeleting) {
    heroTitle.innerHTML = current.substring(0, charIndex - 1) + '<span class="cursor"></span>';
    charIndex--;
    typingSpeed = 40;
  } else {
    heroTitle.innerHTML = current.substring(0, charIndex + 1) + '<span class="cursor"></span>';
    charIndex++;
    typingSpeed = 80;
  }

  if (!isDeleting && charIndex === current.length) {
    isDeleting = true;
    typingSpeed = 1800;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    titleIndex = (titleIndex + 1) % titles.length;
    typingSpeed = 400;
  }

  setTimeout(typeEffect, typingSpeed);
}
setTimeout(typeEffect, 1000);

// ===== DARK MODE TOGGLE =====
const darkToggle = document.getElementById('darkToggle');
const body = document.body;
let isDark = false;

darkToggle.addEventListener('click', () => {
  isDark = !isDark;
  body.classList.toggle('dark-mode', isDark);
  darkToggle.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('darkMode', isDark);
});

// check saved preference
if (localStorage.getItem('darkMode') === 'true') {
  isDark = true;
  body.classList.add('dark-mode');
  darkToggle.textContent = '☀️';
}

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('open');
});

// Close menu on link click
navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
  });
});

// ===== SCROLL SPY (Active Nav Link) =====
const sections = document.querySelectorAll('section[id], .hero[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLink() {
  let current = '';
  const scrollY = window.scrollY + 100;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    if (scrollY >= top && scrollY < top + height) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-section') === current) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveLink);

// ===== BACK TO TOP =====
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== INTERSECTION OBSERVER (Scroll Reveal) =====
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Animate skill rings when visible
      if (entry.target.classList.contains('skill-card')) {
        const progress = entry.target.getAttribute('data-progress');
        const circumference = 2 * Math.PI * 35; // r=35
        const offset = circumference - (progress / 100) * circumference;
        const ring = entry.target.querySelector('.ring-progress');
        if (ring) {
          ring.style.strokeDasharray = circumference;
          ring.style.strokeDashoffset = offset;
        }
      }
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ===== HERO PARALLAX (Mouse Move) =====
const heroName = document.getElementById('heroName');

document.addEventListener('mousemove', (e) => {
  if (window.innerWidth < 768) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 2;
  const y = (e.clientY / window.innerHeight - 0.5) * 2;

  if (heroName) {
    heroName.style.transform = `translate(${x * 8}px, ${y * 5}px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg)`;
  }

  const profileFrame = document.querySelector('.profile-frame');
  if (profileFrame) {
    profileFrame.style.transform = `translate(${-x * 6}px, ${-y * 6}px) rotateX(${y * 4}deg) rotateY(${-x * 4}deg) scale(1)`;
  }
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  contactForm.style.display = 'none';
  formSuccess.classList.add('show');

  setTimeout(() => {
    contactForm.style.display = 'block';
    formSuccess.classList.remove('show');
    contactForm.reset();
  }, 4000);
});

// ===== 3D TILT EFFECT ON CARDS =====
document.querySelectorAll('.neu-flat').forEach(card => {
  card.addEventListener('mousemove', function(e) {
    if (window.innerWidth < 768) return;
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;

    this.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener('mouseleave', function() {
    this.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
  });
});

// ===== FAQ ACCORDION =====
document.querySelectorAll('.faq-question').forEach(question => {
  question.addEventListener('click', () => {
    const faqItem = question.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Close other FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
      item.classList.remove('active');
    });
    
    // Toggle current item
    if (!isActive) {
      faqItem.classList.add('active');
    }
  });
});

