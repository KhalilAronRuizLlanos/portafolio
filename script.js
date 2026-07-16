/* ==========================================================================
   DYNAMIC INTERACTIONS - PORTFOLIO DE KHALIL ARON RUIZ
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  
  // 0. Theme Switcher (Dark/Light Mode)
  const themeToggleBtn = document.getElementById("themeToggle");
  const currentTheme = localStorage.getItem("theme");

  // Set default to dark unless explicitly saved as light
  if (currentTheme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const targetTheme = current === "light" ? "dark" : "light";
      
      document.documentElement.setAttribute("data-theme", targetTheme);
      localStorage.setItem("theme", targetTheme);
    });
  }
  // 1. Mobile Menu Toggling
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      menuBtn.classList.toggle("open");
    });

    // Close menu when a link is clicked
    document.querySelectorAll(".nav-links a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.classList.remove("open");
      });
    });
  }

  // 2. Navbar Scroll Behavior
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // 3. Active Nav Link on Scroll
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-links a");

  function activeMenu() {
    let scrollPos = window.scrollY || document.documentElement.scrollTop;
    
    sections.forEach(section => {
      const offsetTop = section.offsetTop - 120;
      const offsetHeight = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
        navItems.forEach(item => {
          item.classList.remove("active");
          if (item.getAttribute("href") === `#${id}`) {
            item.classList.add("active");
          }
        });
      }
    });
  }
  
  window.addEventListener("scroll", activeMenu);
  activeMenu(); // Run on load

  // 4. Update Copyright Year Dynamically
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 5. Scroll Reveal Intersection Observer
  const observerOptions = {
    root: null,
    threshold: 0.12,
    rootMargin: "0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        // Optionally stop observing once visible
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
  });

  // 6. Typewriter Effect
  const words = [
    "Egresado de Desarrollo de Software",
    "Desarrollador Web",
    "Egresado de SENATI",
    "Creador de Soluciones Digitales"
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typewriterElement = document.getElementById("typewriter");

  function type() {
    if (!typewriterElement) return;
    const currentWord = words[wordIndex];
    
    let text = isDeleting 
      ? currentWord.substring(0, charIndex - 1) 
      : currentWord.substring(0, charIndex + 1);
      
    typewriterElement.textContent = text || "\u00A0";
    
    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    let typeSpeed = isDeleting ? 30 : 60;

    if (!isDeleting && charIndex === currentWord.length) {
      typeSpeed = 2000; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 500; // Pause before typing next word
    }

    setTimeout(type, typeSpeed);
  }

  if (typewriterElement) {
    setTimeout(type, 800);
  }

  // 6.5. Textarea Auto-resize
  const messageInput = document.getElementById("message");
  if (messageInput) {
    messageInput.addEventListener("input", function() {
      this.style.height = "auto";
      this.style.height = this.scrollHeight + "px";
    });
  }

  // 7. Simulated Contact Form Submission
  const contactForm = document.getElementById("contactForm");
  const formBtn = document.getElementById("formSubmitBtn");

  if (contactForm && formBtn) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const originalText = formBtn.querySelector("span").textContent;
      formBtn.disabled = true;
      formBtn.querySelector("span").textContent = "Enviando mensaje...";
      formBtn.style.opacity = "0.7";
      
      // Add subtle visual processing state
      formBtn.style.cursor = "not-allowed";

      const formData = new FormData(contactForm);

      fetch("https://formsubmit.co/ajax/aronruizllanos@gmail.com", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })
      .then(response => response.json())
      .then(data => {
        // Change button status to success
        formBtn.querySelector("span").textContent = "¡Mensaje Enviado!";
        formBtn.style.background = "hsl(142, 70%, 40%)";
        formBtn.style.borderColor = "hsl(142, 70%, 40%)";
        formBtn.style.color = "#ffffff";
        formBtn.style.opacity = "1";

        // Reset button and form after a while
        setTimeout(() => {
          contactForm.reset();
          formBtn.disabled = false;
          formBtn.querySelector("span").textContent = originalText;
          formBtn.style.background = "";
          formBtn.style.borderColor = "";
          formBtn.style.color = "";
          formBtn.style.opacity = "1";
          formBtn.style.cursor = "pointer";
        }, 4000);
      })
      .catch(error => {
        formBtn.querySelector("span").textContent = "Error al enviar";
        formBtn.disabled = false;
        formBtn.style.opacity = "1";
        formBtn.style.cursor = "pointer";
      });
    });
  }



});
