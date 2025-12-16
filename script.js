// DOM Elements
const loadingScreen = document.getElementById("loading-screen");
const themeToggle = document.getElementById("themeToggle");
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const backToTop = document.getElementById("backToTop");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const submitText = document.getElementById("submitText");

// Current Year for Footer
document.getElementById("currentYear").textContent = new Date().getFullYear();

// ===== LOADING SCREEN =====
window.addEventListener("load", () => {
  setTimeout(() => {
    loadingScreen.style.opacity = "0";
    loadingScreen.style.visibility = "hidden";

    // Initialize animations after loading
    initializeAnimations();
    initializeProjects();
    initializeSkills();
  }, 1500);
});

// ===== THEME TOGGLE =====
function initTheme() {
  const savedTheme = localStorage.getItem("portfolio-theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";

  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("portfolio-theme", newTheme);
  updateThemeIcon(newTheme);
}

document.getElementById("downloadCV").addEventListener("click", () => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF("p", "mm", "a4");

  let y = 20;

  // === Cover Letter Page ===
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.text("Cover Letter", 20, y);
  y += 15;

  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.text("Abdulai Bah", 20, y);
  y += 6;
  doc.text("Freetown, Sierra Leone", 20, y);
  y += 6;
  doc.text("+232-75756395", 20, y);
  y += 6;
  doc.text("abdulai.bah.lafwol@gmail.com", 20, y);
  y += 6;
  doc.text("github.com/abdulaibahh", 20, y);
  y += 15;

  // Dynamic current date
  const today = new Date();
  const options = { year: "numeric", month: "long", day: "numeric" };
  const formattedDate = today.toLocaleDateString("en-US", options);
  doc.text(formattedDate, 20, y);
  y += 15;

  doc.text("Hiring Manager", 20, y);
  y += 6;
  doc.text("[Company Name]", 20, y);
  y += 6;
  doc.text("[Company Address]", 20, y);
  y += 15;

  doc.text("Dear Hiring Manager,", 20, y);
  y += 10;

  const coverText = [
    "I am excited to apply for the Front-End Developer position. As a dedicated IT student at Limkokwing University with a strong foundation in HTML, CSS, and JavaScript, I am eager to contribute to innovative web projects.",
    "",
    "Through self-directed learning and academic projects, I have built responsive websites including a football information platform and a library management system. I am proficient in modern web technologies and passionate about creating user-focused experiences.",
    "",
    "I am particularly drawn to your company because of its commitment to innovative, user-centered web solutions that empower businesses and communities—aligning perfectly with my passion for building responsive, accessible applications as an aspiring front-end developer.",
    "",
    "I would welcome the opportunity to discuss how I can contribute to your projects. Thank you for considering my application.",
  ];

  coverText.forEach((line) => {
    if (line === "") y += 8;
    else {
      doc.text(line, 20, y, { maxWidth: 170 });
      y += 8;
    }
  });

  y += 10;
  doc.text("Sincerely,", 20, y);
  y += 10;
  doc.text("Abdulai Bah", 20, y);

  // === CV Page ===
  doc.addPage();
  y = 20;

  doc.setFontSize(24);
  doc.setFont("helvetica", "bold");
  doc.text("Abdulai Bah", 20, y);
  y += 10;
  doc.setFontSize(14);
  doc.text("Aspiring Front-End Developer & IT Student", 20, y);
  y += 10;
  doc.setFontSize(11);
  doc.text(
    "Freetown, Sierra Leone | +232-75756395 | abdulai.bah.lafwol@gmail.com | github.com/abdulaibahh",
    20,
    y
  );
  y += 20;

  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Professional Summary", 20, y);
  y += 8;
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.text(
    "Passionate aspiring Front-End Developer pursuing B.Sc. in Information Technology at Limkokwing University. Skilled in building modern, responsive web applications with a focus on clean code and user experience.",
    20,
    y,
    { maxWidth: 170 }
  );
  y += 25;

  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Education", 20, y);
  y += 8;
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("B.Sc. (Hons) Information Technology", 20, y);
  y += 6;
  doc.setFont("helvetica", "normal");
  doc.text("Limkokwing University of Creative Technology", 20, y);
  y += 6;
  doc.text("2024 – Present", 20, y);
  y += 6;
  doc.text("Specializing in Full-Stack Development & Web Technologies", 20, y);
  y += 20;

  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Technical Skills", 20, y);
  y += 8;
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript (ES6+)",
    "Responsive Design",
    "Git & GitHub",
    "VS Code",
  ];
  skills.forEach((skill) => {
    doc.text("• " + skill, 25, y);
    y += 6;
  });
  y += 10;
  doc.text(
    "Currently Learning: Modern JavaScript, Tailwind CSS, React, Python OOP",
    20,
    y
  );
  y += 20;

  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Projects", 20, y);
  y += 8;
  doc.setFontSize(11);
  const projects = [
    "SLFA Football Website – HTML, CSS, JavaScript",
    "Smart Library Management System – Python OOP, SQL",
    "Restaurant Frontend – HTML, CSS",
    "Personal Portfolio – HTML, CSS, JavaScript",
  ];
  projects.forEach((proj) => {
    doc.text("• " + proj, 25, y, { maxWidth: 165 });
    y += 8;
  });

  doc.save("Abdulai-Bah-CV.pdf");
});

function updateThemeIcon(theme) {
  const moonIcon = themeToggle.querySelector(".fa-moon");
  const sunIcon = themeToggle.querySelector(".fa-sun");

  if (theme === "dark") {
    moonIcon.style.color = "white";
    sunIcon.style.color = "var(--text-secondary)";
  } else {
    moonIcon.style.color = "var(--text-secondary)";
    sunIcon.style.color = "#f59e0b";
  }
}

// ===== NAVIGATION =====
function toggleMobileMenu() {
  navMenu.classList.toggle("active");
  navToggle.innerHTML = navMenu.classList.contains("active")
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
}

function closeMobileMenu() {
  navMenu.classList.remove("active");
  navToggle.innerHTML = '<i class="fas fa-bars"></i>';
}

function setActiveNavLink() {
  const scrollPosition = window.scrollY + 100;

  navLinks.forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (section) {
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    }
  });
}

// ===== TYPING EFFECT =====
function initTypingEffect() {
  const typingText = document.getElementById("typing-text");
  const text = "Front-End Developer & IT Student";
  let index = 0;

  function type() {
    if (index < text.length) {
      typingText.textContent += text.charAt(index);
      index++;
      setTimeout(type, 100);
    } else {
      startCursorBlink();
    }
  }

  function startCursorBlink() {
    const cursor = document.querySelector(".cursor");
    setInterval(() => {
      cursor.style.opacity = cursor.style.opacity === "0" ? "1" : "0";
    }, 500);
  }

  setTimeout(type, 500);
}

// ===== ANIMATE NUMBERS =====
function animateNumbers() {
  const numberElements = document.querySelectorAll("[data-count]");

  numberElements.forEach((element) => {
    const target =
      parseInt(element.getAttribute("data-count")) ||
      element.textContent.replace(/[^0-9]/g, "");
    const increment = target / 50;
    let current = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const timer = setInterval(() => {
              if (current < target) {
                current += increment;
                element.textContent =
                  Math.ceil(current) +
                  (element.textContent.includes("%") ||
                  element.textContent.includes("+") ||
                  element.textContent === "24/7"
                    ? element.textContent.replace(/[0-9]/g, "")
                    : "");
              } else {
                element.textContent =
                  target +
                  (element.textContent.match(/[^0-9]/g)
                    ? element.textContent.match(/[^0-9]/g).join("")
                    : "");
                clearInterval(timer);
              }
            }, 30);

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(element);
  });
}

// ===== PROJECTS =====
const projectsData = [
  {
    id: 1,
    title: "SLFA Football Website",
    description:
      "A football information website developed for the Sierra Leone Football Association to display news, fixtures, results, and updates.",
    technologies: ["HTML", "CSS", "JavaScript"],
    category: "javascript academic",
    image: "images/slfa-football.png",
    github: "https://github.com/abdulaibahh",
    live: "",
    featured: true,
  },
  {
    id: 2,
    title: "Smart Library Management System",
    description:
      "End-of-semester major project designed to manage books, users, and borrowing records efficiently using object-oriented programming.",
    technologies: ["Python (OOP)", "SQL"],
    category: "python academic",
    image: "images/smart-library.png",
    github: "https://github.com/abdulaibahh",
    live: "",
    featured: true,
  },
  {
    id: 3,
    title: "User Profile UI Design",
    description:
      "UI design assignment focused on creating a clean and structured user profile interface using only HTML and CSS.",
    technologies: ["HTML", "CSS"],
    category: "ui htmlcss",
    image: "images/user-profile-ui.png",
    github: "https://github.com/abdulaibahh/user_profile",
    live: "",
  },
  {
    id: 4,
    title: "Restaurant Frontend Website",
    description:
      "A modern and minimal restaurant website frontend featuring sections for menu, services, reservation, and contact.",
    technologies: ["HTML", "CSS"],
    category: "htmlcss",
    image: "./images/restaurant-frontend.png",
    github: "https://github.com/abdulaibahh/restaurant-frontend",
    live: "",
  },
  {
    id: 5,
    title: "Personal Portfolio Website",
    description:
      "A simple personal portfolio built to practice and strengthen HTML and CSS fundamentals.",
    technologies: ["HTML", "CSS"],
    category: "htmlcss academic",
    image: "images/basic-portfolio.png",
    github: "https://github.com/abdulaibahh/portfolio",
    live: "",
  },
];

function initializeProjects() {
  const projectsGrid = document.getElementById("projectsGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");

  renderProjects(projectsData);

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const filter = button.getAttribute("data-filter");
      const filteredProjects =
        filter === "all"
          ? projectsData
          : projectsData.filter((project) => project.category.includes(filter));

      renderProjects(filteredProjects);
    });
  });

  function renderProjects(projects) {
    projectsGrid.innerHTML = "";

    projects.forEach((project) => {
      const projectCard = document.createElement("div");
      projectCard.className = "project-card";
      projectCard.setAttribute("data-category", project.category);

      projectCard.innerHTML = `
                <div class="project-image">
                    <img src="${project.image}" alt="${
        project.title
      }" loading="lazy">
                    ${
                      project.featured
                        ? '<span class="project-badge">Featured</span>'
                        : ""
                    }
                </div>
                <div class="project-content">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="project-tech">
                        ${project.technologies
                          .map((tech) => `<span>${tech}</span>`)
                          .join("")}
                    </div>
                    <div class="project-links">
                        <a href="${
                          project.github
                        }" target="_blank" class="project-link">
                            <i class="fab fa-github"></i> Code
                        </a>
                        ${
                          project.live
                            ? `<a href="${project.live}" target="_blank" class="project-link">
                            <i class="fas fa-external-link-alt"></i> Live Demo
                        </a>`
                            : '<span class="project-link disabled">Live Demo (Soon)</span>'
                        }
                    </div>
                </div>
            `;

      projectsGrid.appendChild(projectCard);
    });
  }
}

// ===== SKILLS =====
const skillsData = {
  frontend: {
    label: "Frontend",
    icon: "fas fa-code",
    skills: [
      { name: "HTML5", level: 90, experience: "1 year" },
      { name: "CSS3", level: 85, experience: "1 year" },
      { name: "JavaScript (ES6+)", level: 70, experience: "6 months" },
      { name: "Responsive Design", level: 80, experience: "Ongoing" },
      { name: "Git & GitHub", level: 75, experience: "6 months" },
    ],
  },
  tools: {
    label: "Tools",
    icon: "fas fa-tools",
    skills: [
      { name: "VS Code", level: 95, experience: "1 year" },
      { name: "Figma (Basics)", level: 50, experience: "Learning" },
      { name: "Browser Dev Tools", level: 80, experience: "Ongoing" },
    ],
  },
  learning: {
    label: "Currently Learning",
    icon: "fas fa-book-open",
    skills: [
      { name: "Modern JavaScript", level: 40 },
      { name: "Tailwind CSS", level: 30 },
      { name: "React Basics", level: 20 },
      { name: "Python OOP", level: 35 },
    ],
  },
};

function initializeSkills() {
  const skillsCategories = document.getElementById("skillsCategories");
  const skillsList = document.getElementById("skillsList");
  const currentCategory = document.getElementById("currentCategory");

  Object.entries(skillsData).forEach(([key, category], index) => {
    const button = document.createElement("button");
    button.className = `skill-category ${index === 0 ? "active" : ""}`;
    button.setAttribute("data-category", key);

    button.innerHTML = `
            <div class="category-header">
                <div class="category-icon">
                    <i class="${category.icon}"></i>
                </div>
                <div class="category-content">
                    <h4>${category.label}</h4>
                    <p>${category.skills.length} skills</p>
                </div>
            </div>
        `;

    button.addEventListener("click", () => {
      document
        .querySelectorAll(".skill-category")
        .forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      displaySkills(key);
    });

    skillsCategories.appendChild(button);
  });

  displaySkills("frontend");

  function displaySkills(categoryKey) {
    const category = skillsData[categoryKey];
    currentCategory.textContent = `${category.label} Skills`;

    skillsList.innerHTML = "";

    category.skills.forEach((skill) => {
      const skillItem = document.createElement("div");
      skillItem.className = "skill-item";

      skillItem.innerHTML = `
                <div class="skill-info">
                    <div class="skill-name">
                        <i class="fas fa-check-circle"></i>
                        ${skill.name}
                    </div>
                    <div class="skill-percentage">${skill.level}%</div>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${
                      skill.level
                    }%"></div>
                </div>
                ${
                  skill.experience
                    ? `<div class="skill-experience">${skill.experience}</div>`
                    : ""
                }
            `;

      skillsList.appendChild(skillItem);
    });
  }
}

// ===== BACK TO TOP =====
function handleBackToTop() {
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#") return;
      e.preventDefault();
      const targetElement = document.querySelector(href);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth",
        });
        closeMobileMenu();
      }
    });
  });
}

// ===== INITIALIZE EVERYTHING =====
function initializeAnimations() {
  initTypingEffect();
  animateNumbers();
}

// ===== INITIALIZE APP =====
function initApp() {
  initTheme();
  themeToggle.addEventListener("click", toggleTheme);
  navToggle.addEventListener("click", toggleMobileMenu);

  document.addEventListener("click", (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
      closeMobileMenu();
    }
  });

  navLinks.forEach((link) => link.addEventListener("click", closeMobileMenu));

  window.addEventListener("scroll", setActiveNavLink);
  setActiveNavLink();

  handleBackToTop();
  initSmoothScroll();

  // Form submission (your original AJAX code here if needed)
}

document.addEventListener("DOMContentLoaded", initApp);
