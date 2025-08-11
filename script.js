// Theme toggle functionality
function toggleTheme() {
  const body = document.body;
  const themeToggle = document.querySelector(".theme-toggle i");

  if (body.hasAttribute("data-theme")) {
    body.removeAttribute("data-theme");
    themeToggle.className = "fas fa-moon";
    // Note: localStorage is not supported in Claude.ai artifacts
    // localStorage.removeItem('theme');
  } else {
    body.setAttribute("data-theme", "dark");
    themeToggle.className = "fas fa-sun";
    // localStorage.setItem('theme', 'dark');
  }
}

// Initialize theme based on user preference (commented out due to localStorage restriction)
// if (localStorage.getItem('theme') === 'dark') {
//     document.body.setAttribute('data-theme', 'dark');
//     document.querySelector('.theme-toggle i').className = 'fas fa-sun';
// }

// Smooth scrolling for navigation links
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        const offsetTop = target.offsetTop - 80; // Account for fixed navbar
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });
});

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

// Observe all elements with fade-in class when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".fade-in").forEach((el) => {
    observer.observe(el);
  });
});

// Navbar background change on scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 100) {
    navbar.style.background = document.body.hasAttribute("data-theme")
      ? "rgba(15, 23, 42, 0.98)"
      : "rgba(255, 255, 255, 0.98)";
  } else {
    navbar.style.background = document.body.hasAttribute("data-theme")
      ? "rgba(15, 23, 42, 0.95)"
      : "rgba(255, 255, 255, 0.95)";
  }
});

// Mobile menu functionality
document.addEventListener("DOMContentLoaded", function () {
  const mobileMenuBtn = document.querySelector(".mobile-menu");
  const navLinks = document.querySelector(".nav-links");

  mobileMenuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    // Change hamburger icon to X when menu is open
    const icon = this.querySelector("i");
    if (navLinks.classList.contains("active")) {
      icon.className = "fas fa-times";
    } else {
      icon.className = "fas fa-bars";
    }
  });

  // Close mobile menu when clicking on a link
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        navLinks.classList.remove("active");
        document.querySelector(".mobile-menu i").className = "fas fa-bars";
      }
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".navbar")) {
      navLinks.classList.remove("active");
      document.querySelector(".mobile-menu i").className = "fas fa-bars";
    }
  });
});

// Typing effect for hero title
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = "";
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

// Initialize typing effect when page loads
window.addEventListener("load", () => {
  setTimeout(() => {
    const heroTitle = document.querySelector(".hero-text h1");
    if (heroTitle) {
      typeWriter(heroTitle, "Mohd Ali Zilani", 150);
    }
  }, 500);
});

// Particle effect system
class ParticleSystem {
  constructor() {
    this.particles = [];
    this.init();
  }

  init() {
    this.createParticles();
    setInterval(() => this.createParticle(), 3000);
  }

  createParticle() {
    const particle = document.createElement("div");
    particle.className = "particle";

    const size = Math.random() * 4 + 2;
    const left = Math.random() * window.innerWidth;
    const animationDuration = Math.random() * 3 + 4;

    particle.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: var(--primary-color);
            border-radius: 50%;
            pointer-events: none;
            opacity: 0.6;
            z-index: -1;
            left: ${left}px;
            top: ${window.innerHeight}px;
            animation: particleFloat ${animationDuration}s linear forwards;
        `;

    document.body.appendChild(particle);

    setTimeout(() => {
      if (particle.parentNode) {
        particle.remove();
      }
    }, animationDuration * 1000);
  }

  createParticles() {
    // Create initial particles
    for (let i = 0; i < 5; i++) {
      setTimeout(() => this.createParticle(), i * 600);
    }
  }
}

// Initialize particle system when page loads
window.addEventListener("load", () => {
  new ParticleSystem();
});

// Active navigation link highlighting
function updateActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", updateActiveNav);

// Skill items animation on hover
document.addEventListener("DOMContentLoaded", function () {
  const skillItems = document.querySelectorAll(".skill-item");

  skillItems.forEach((item) => {
    item.addEventListener("mouseenter", function () {
      this.style.transform = "scale(1.05) rotate(1deg)";
    });

    item.addEventListener("mouseleave", function () {
      this.style.transform = "scale(1) rotate(0deg)";
    });
  });
});

// Project cards enhanced hover effect
document.addEventListener("DOMContentLoaded", function () {
  const projectCards = document.querySelectorAll(".project-card");

  projectCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px) scale(1.02)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });
});

// Achievement cards animation
document.addEventListener("DOMContentLoaded", function () {
  const achievementCards = document.querySelectorAll(".achievement-card");

  achievementCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;

    card.addEventListener("mouseenter", function () {
      const icon = this.querySelector("i");
      icon.style.transform = "scale(1.2) rotate(10deg)";
      icon.style.color = "var(--secondary-color)";
    });

    card.addEventListener("mouseleave", function () {
      const icon = this.querySelector("i");
      icon.style.transform = "scale(1) rotate(0deg)";
      icon.style.color = "var(--primary-color)";
    });
  });
});

// Parallax effect for hero section
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector(".hero");
  if (hero) {
    hero.style.transform = `translateY(${scrolled * 0.5}px)`;
  }
});

// Cursor trail effect (optional enhancement)
class CursorTrail {
  constructor() {
    this.trails = [];
    this.maxTrails = 5;
    this.init();
  }

  init() {
    document.addEventListener("mousemove", (e) => {
      this.createTrail(e.clientX, e.clientY);
    });
  }

  createTrail(x, y) {
    const trail = document.createElement("div");
    trail.className = "cursor-trail";
    trail.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: var(--primary-color);
            border-radius: 50%;
            pointer-events: none;
            opacity: 0.6;
            z-index: 9999;
            left: ${x - 4}px;
            top: ${y - 4}px;
            animation: trailFade 0.5s ease-out forwards;
        `;

    document.body.appendChild(trail);

    setTimeout(() => {
      if (trail.parentNode) {
        trail.remove();
      }
    }, 500);
  }
}

// Add trail fade animation
const trailStyle = document.createElement("style");
trailStyle.textContent = `
    @keyframes trailFade {
        to {
            opacity: 0;
            transform: scale(0.5);
        }
    }
    
    .nav-links a.active {
        color: var(--primary-color);
    }
    
    .nav-links a.active::after {
        width: 100%;
    }
`;
document.head.appendChild(trailStyle);

// Initialize cursor trail (uncomment if you want this effect)
// window.addEventListener('load', () => {
//     new CursorTrail();
// });

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
  let lastFunc;
  let lastRan;
  return function () {
    const context = this;
    const args = arguments;
    if (!lastRan) {
      func.apply(context, args);
      lastRan = Date.now();
    } else {
      clearTimeout(lastFunc);
      lastFunc = setTimeout(function () {
        if (Date.now() - lastRan >= limit) {
          func.apply(context, args);
          lastRan = Date.now();
        }
      }, limit - (Date.now() - lastRan));
    }
  };
}

// Apply throttling to scroll events
window.addEventListener("scroll", throttle(updateActiveNav, 100));

// Add loading animation
window.addEventListener("load", function () {
  document.body.classList.add("loaded");

  // Animate elements sequentially
  const animatedElements = document.querySelectorAll(".hero-text > *");
  animatedElements.forEach((el, index) => {
    el.style.animationDelay = `${index * 0.2}s`;
  });
});
