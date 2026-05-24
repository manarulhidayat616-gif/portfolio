const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");
const header = document.getElementById("header");
const year = document.getElementById("year");
const loader = document.getElementById("loader");
const themeToggle = document.getElementById("themeToggle");
const cursorGlow = document.getElementById("cursorGlow");

if (year) {
  year.textContent = new Date().getFullYear();
}

/* ========================= */
/* LOADING SCREEN */
/* ========================= */

window.addEventListener("load", () => {
  setTimeout(() => {
    loader?.classList.add("hide");
  }, 700);
});

/* ========================= */
/* MOBILE MENU */
/* ========================= */

if (menuBtn && navbar) {
  menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("show");

    const icon = menuBtn.querySelector("i");

    if (icon) {
      icon.classList.toggle("bx-menu");
      icon.classList.toggle("bx-x");
    }
  });
}

/* ========================= */
/* NAVBAR ACTIVE + CLOSE */
/* ========================= */

const navLinks = document.querySelectorAll(".navbar a");
const sections = document.querySelectorAll("section[id]");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navbar?.classList.remove("show");

    const icon = menuBtn?.querySelector("i");

    if (icon) {
      icon.classList.add("bx-menu");
      icon.classList.remove("bx-x");
    }
  });
});

function handleScroll() {
  header?.classList.toggle("scrolled", window.scrollY > 40);

  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 170;
    const sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", handleScroll);
handleScroll();

/* ========================= */
/* SMOOTH ANCHOR SCROLL */
/* ========================= */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    const target = document.querySelector(targetId);

    if (!target) return;

    e.preventDefault();

    window.scrollTo({
      top: target.offsetTop - 80,
      behavior: "smooth",
    });
  });
});

/* ========================= */
/* SCROLL REVEAL */
/* ========================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.16,
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

/* ========================= */
/* DARK / LIGHT MODE */
/* ========================= */

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");

  const icon = themeToggle?.querySelector("i");

  if (icon) {
    icon.classList.remove("bx-moon");
    icon.classList.add("bx-sun");
  }
}

themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const icon = themeToggle.querySelector("i");

  if (document.body.classList.contains("dark-mode")) {
    icon.classList.remove("bx-moon");
    icon.classList.add("bx-sun");

    localStorage.setItem("theme", "dark");
  } else {
    icon.classList.remove("bx-sun");
    icon.classList.add("bx-moon");

    localStorage.setItem("theme", "light");
  }
});

/* ========================= */
/* CURSOR GLOW */
/* ========================= */

window.addEventListener("mousemove", (e) => {
  if (!cursorGlow || window.innerWidth <= 768) return;

  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

/* ========================= */
/* 3D TILT CARD */
/* ========================= */

const tiltCards = document.querySelectorAll(
  ".profile-card, .skill-card, .project-card, .timeline-card"
);

tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    if (window.innerWidth <= 768) return;

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--x", `${x}px`);
    card.style.setProperty("--y", `${y}px`);

    const rotateX = ((y - rect.height / 2) / rect.height) * -10;
    const rotateY = ((x - rect.width / 2) / rect.width) * 10;

    card.style.transform = `
      perspective(1100px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-10px)
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

/* ========================= */
/* MAGNETIC BUTTON */
/* ========================= */

const magneticItems = document.querySelectorAll(
  ".btn, .socials a, .contact-actions a, .theme-toggle"
);

magneticItems.forEach((item) => {
  item.addEventListener("mousemove", (e) => {
    if (window.innerWidth <= 768) return;

    const rect = item.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    item.style.transform = `translate(${x * 0.14}px, ${y * 0.14}px)`;
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "";
  });
});

/* ========================= */
/* COUNTER ANIMATION */
/* ========================= */

const statNumbers = document.querySelectorAll(".hero-stats strong");

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const item = entry.target;
      const original = item.textContent.trim();

      if (!original.includes("+")) {
        counterObserver.unobserve(item);
        return;
      }

      const target = parseInt(original.replace(/\D/g, ""), 10);

      if (Number.isNaN(target)) {
        counterObserver.unobserve(item);
        return;
      }

      let current = 0;

      const interval = setInterval(() => {
        current += Math.ceil(target / 42);

        if (current >= target) {
          item.textContent = `${target}+`;
          clearInterval(interval);
        } else {
          item.textContent = `${current}+`;
        }
      }, 24);

      counterObserver.unobserve(item);
    });
  },
  {
    threshold: 0.7,
  }
);

statNumbers.forEach((number) => {
  counterObserver.observe(number);
});

/* ========================= */
/* SCROLL PROGRESS BAR */
/* ========================= */

const progressBar = document.createElement("div");
progressBar.className = "scroll-progress";
document.body.appendChild(progressBar);

const progressStyle = document.createElement("style");
progressStyle.textContent = `
  .scroll-progress {
    position: fixed;
    top: 0;
    left: 0;
    height: 4px;
    width: 0%;
    z-index: 3000;
    background: linear-gradient(135deg, #2563eb, #06b6d4, #7c3aed);
    transition: width 0.1s linear;
  }
`;

document.head.appendChild(progressStyle);

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  progressBar.style.width = `${progress}%`;
});

/* ========================= */
/* PARTICLE BACKGROUND */
/* ========================= */

const canvas = document.getElementById("particleCanvas");
const ctx = canvas?.getContext("2d");

let particles = [];

function resizeCanvas() {
  if (!canvas) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticles() {
  if (!canvas) return;

  particles = [];

  const total = window.innerWidth <= 768 ? 32 : 70;

  for (let i = 0; i < total; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 1,
      dx: (Math.random() - 0.5) * 0.5,
      dy: (Math.random() - 0.5) * 0.5,
    });
  }
}

function drawParticles() {
  if (!ctx || !canvas) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, index) => {
    p.x += p.dx;
    p.y += p.dy;

    if (p.x < 0 || p.x > canvas.width) {
      p.dx *= -1;
    }

    if (p.y < 0 || p.y > canvas.height) {
      p.dy *= -1;
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = document.body.classList.contains("dark-mode")
      ? "rgba(6, 182, 212, 0.45)"
      : "rgba(37, 99, 235, 0.35)";
    ctx.fill();

    for (let j = index + 1; j < particles.length; j++) {
      const q = particles[j];
      const distance = Math.hypot(p.x - q.x, p.y - q.y);

      if (distance < 120) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);

        ctx.strokeStyle = document.body.classList.contains("dark-mode")
          ? `rgba(6, 182, 212, ${1 - distance / 120})`
          : `rgba(37, 99, 235, ${1 - distance / 120})`;

        ctx.lineWidth = 0.4;
        ctx.stroke();
      }
    }
  });

  requestAnimationFrame(drawParticles);
}

if (canvas && ctx) {
  resizeCanvas();
  createParticles();
  drawParticles();

  window.addEventListener("resize", () => {
    resizeCanvas();
    createParticles();
  });
}