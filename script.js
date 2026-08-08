document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // MOBILE MENU TOGGLE
  // ==========================================================================
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
      }
    });
  }

  // ==========================================================================
  // THEME TOGGLE (DARK / LIGHT MODE)
  // ==========================================================================
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('portfolio-theme');

  // Apply saved theme or default to dark
  if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');
      const currentTheme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
      localStorage.setItem('portfolio-theme', currentTheme);
    });
  }

  // ==========================================================================
  // HERO TYPING ANIMATION
  // ==========================================================================
  const typingTextSpan = document.getElementById('typing-text');
  if (typingTextSpan) {
    const roles = ["Full Stack Developer", "Problem Solver", "Software Engineer", "Tech Enthusiast"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
      const currentRole = roles[roleIndex];
      
      if (isDeleting) {
        // Deleting characters
        typingTextSpan.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
      } else {
        // Typing characters
        typingTextSpan.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 150;
      }

      // If typed whole word, pause then delete
      if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typingSpeed = 2000; // Pause at end of word
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length; // Move to next word
        typingSpeed = 500; // Pause before typing next word
      }

      setTimeout(type, typingSpeed);
    }

    // Start typing animation after a small delay
    setTimeout(type, 1000);
  }

  // ==========================================================================
  // ACTIVE NAVIGATION ON SCROLL
  // ==========================================================================
  const sections = document.querySelectorAll('section');
  
  function highlightNavOnScroll() {
    const scrollY = window.pageYOffset + 150; // offset for nav header height

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop;
      const sectionId = section.getAttribute('id');
      const activeLink = document.getElementById(`nav-link-${sectionId}`);

      if (activeLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          activeLink.classList.add('active');
        } else {
          activeLink.classList.remove('active');
        }
      }
    });
  }
  
  window.addEventListener('scroll', highlightNavOnScroll);

  // ==========================================================================
  // SCROLL REVEAL & SKILLS ANIMATION (INTERSECTION OBSERVER)
  // ==========================================================================
  const revealElements = document.querySelectorAll('.reveal');
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // If the skills section was revealed, trigger the progress bars
        if (entry.target.id === 'skills') {
          animateSkillBars();
        }
        
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));

  function animateSkillBars() {
    skillBars.forEach(bar => {
      const percent = bar.getAttribute('data-percent');
      bar.style.width = `${percent}%`;
    });
  }

  // Fallback for skills animation if observer is not supported
  if (!window.IntersectionObserver) {
    revealElements.forEach(el => el.classList.add('active'));
    animateSkillBars();
  }

  // ==========================================================================
  // CONTACT FORM VALIDATION & SUBMISSION
  // ==========================================================================
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const subject = document.getElementById('form-subject').value.trim();
      const message = document.getElementById('form-message').value.trim();

      // Simple email validation regex
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // Clear previous status
      formStatus.className = 'form-status';
      formStatus.textContent = '';

      // Form validation
      if (!name || !email || !subject || !message) {
        formStatus.classList.add('error');
        formStatus.textContent = 'Please fill out all fields.';
        return;
      }

      if (!emailRegex.test(email)) {
        formStatus.classList.add('error');
        formStatus.textContent = 'Please enter a valid email address.';
        return;
      }

      // Successful submit mock
      const submitBtn = document.getElementById('form-submit-btn');
      const originalBtnText = submitBtn.innerHTML;
      
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

      // Simulate network request
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        
        formStatus.classList.add('success');
        formStatus.textContent = `Thank you, ${name}! Your message has been sent successfully.`;
        
        // Reset form
        contactForm.reset();
        
        // Clear success message after 5 seconds
        setTimeout(() => {
          formStatus.style.transition = 'opacity 1s ease';
          formStatus.style.opacity = '0';
          setTimeout(() => {
            formStatus.className = 'form-status';
            formStatus.textContent = '';
            formStatus.style.opacity = '1';
            formStatus.style.transition = '';
          }, 1000);
        }, 5000);

      }, 1500);
    });
  }

  // ==========================================================================
  // DYNAMIC FOOTER DATE
  // ==========================================================================
  const currentYearSpan = document.getElementById('current-year');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }
});
