// Function to create animated background particles
function createParticles() {
  const container = document.getElementById('particles');
  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 6 + 's';
    particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
    container.appendChild(particle);
  }
}

// Function to animate the counter numbers
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');
  const speed = 200;

  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const updateCount = () => {
      const currentCount = +counter.innerText;
      const increment = target / speed;

      if (currentCount < target) {
        counter.innerText = Math.ceil(currentCount + increment);
        requestAnimationFrame(updateCount);
      } else {
        counter.innerText = target;
      }
    };
    updateCount();
  });
}

// Function to check if the stats section is in view to start the animation
function startCounterAnimation() {
  const statsSection = document.querySelector('.stats');
  if (statsSection) {
    const sectionTop = statsSection.offsetTop;
    const windowHeight = window.innerHeight;
    const scrollPosition = window.pageYOffset;

    if (scrollPosition + windowHeight > sectionTop) {
      animateCounters();
      window.removeEventListener('scroll', startCounterAnimation);
    }
  }
}

// Function to animate a service card on hover/click (for touch devices)
function animateCard(card) {
  card.style.transform = 'scale(0.95)';
  setTimeout(() => {
    card.style.transform = 'translateY(-10px) scale(1.02)';
  }, 150);
  setTimeout(() => {
    card.style.transform = 'translateY(-10px) scale(1)';
  }, 300);
}

// Event listener for smooth scrolling on navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      const header = document.querySelector('header');
      const headerHeight = header.offsetHeight;
      
      const elementPosition = targetElement.offsetTop;
      const offsetPosition = elementPosition - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      // Close the mobile menu after clicking a link
      const navLinks = document.querySelector('.nav-links');
      if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
      }
    }
  });
});

// Parallax effect for the hero section image
window.addEventListener('scroll', function() {
  const scrolled = window.pageYOffset;
  const heroImage = document.querySelector('.hero-image');
  if (heroImage) {
    const speed = scrolled * 0.15;
    heroImage.style.transform = 'translateY(' + speed + 'px)';
  }
});

// Event listener for the mobile hamburger menu
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // Initialize particles and counter animation on page load
  createParticles();
  window.addEventListener('scroll', startCounterAnimation);

  // Add mouseenter/mouseleave effects for service cards
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px)';
    });

    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });
});