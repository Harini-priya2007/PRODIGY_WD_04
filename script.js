/* ==========================================================================
   PORTFOLIO JAVASCRIPT - HARINI PRIYA K
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --- Theme Toggle Engine (Dark / Light Mode) --- */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Check system preference or stored setting
    const savedTheme = localStorage.getItem('theme');
    const userPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Set initial theme
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else {
        htmlElement.setAttribute('data-theme', userPrefersDark ? 'dark' : 'light');
    }

    // Toggle theme function
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });


    /* --- Mobile Navigation Menu Toggle --- */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        mobileToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
    };

    const closeMenu = () => {
        mobileToggle.classList.remove('open');
        navMenu.classList.remove('open');
    };

    mobileToggle.addEventListener('click', toggleMenu);

    // Close menu when clicking navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu when resizing screen past tablet breakpoint
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });


    /* --- Navigation Active Link Tracking on Scroll --- */
    const sections = document.querySelectorAll('section');
    
    const navActiveObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        root: null,
        rootMargin: '-50% 0px -50% 0px' // Trigger when section occupies center viewport
    });

    sections.forEach(section => {
        navActiveObserver.observe(section);
    });


    /* --- Header Background Change on Scroll --- */
    const header = document.querySelector('.navbar-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });


    /* --- Typing Animation (Hero Section) --- */
    const typingTextSpan = document.getElementById('typing-text');
    const roles = ["Web Developer", "CSE Student @ SVCE", "Problem Solver", "UI/UX Enthusiast"];
    
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const typeRole = () => {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            // Deleting state
            typingTextSpan.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deletes faster
        } else {
            // Typing state
            typingTextSpan.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Natural typing pace
        }

        // State machines logic
        if (!isDeleting && charIndex === currentRole.length) {
            // Completed typing whole word - Pause at the end
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Completed deleting whole word - Move to next
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Brief pause before typing next
        }

        setTimeout(typeRole, typingSpeed);
    };

    // Initialize Typing Effect
    if (typingTextSpan) {
        setTimeout(typeRole, 1000);
    }


    /* --- Scroll Reveal Animations (Intersection Observer) --- */
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Reveal once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* --- Skill Bar Progress Animation --- */
    const skillBars = document.querySelectorAll('.skill-bar');
    const skillsSection = document.getElementById('skills');

    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBars.forEach(bar => {
                    const targetProgress = bar.getAttribute('data-progress');
                    bar.style.width = targetProgress;
                });
                observer.unobserve(entry.target); // Animate once
            }
        });
    }, {
        threshold: 0.2
    });

    if (skillsSection) {
        skillObserver.observe(skillsSection);
    }


    /* --- Contact Form Validation & Submission --- */
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('form-submit-btn');

    // Fields
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const subjectInput = document.getElementById('form-subject');
    const messageInput = document.getElementById('form-message');

    // Helper functions for validating inputs
    const setFieldError = (inputElement, errorElementId, show) => {
        const errorElement = document.getElementById(errorElementId);
        const formGroup = inputElement.closest('.form-group');
        
        if (show) {
            formGroup.classList.add('has-error');
            errorElement.style.display = 'block';
        } else {
            formGroup.classList.remove('has-error');
            errorElement.style.display = 'none';
        }
    };

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    // Real-time validation listeners
    nameInput.addEventListener('input', () => setFieldError(nameInput, 'error-name', nameInput.value.trim() === ''));
    emailInput.addEventListener('input', () => {
        const emailVal = emailInput.value.trim();
        setFieldError(emailInput, 'error-email', emailVal === '' || !validateEmail(emailVal));
    });
    subjectInput.addEventListener('input', () => setFieldError(subjectInput, 'error-subject', subjectInput.value.trim() === ''));
    messageInput.addEventListener('input', () => setFieldError(messageInput, 'error-message', messageInput.value.trim() === ''));

    // Handle Form Submit
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const subject = subjectInput.value.trim();
        const message = messageInput.value.trim();

        // Flag
        let isValid = true;

        // Perform final check
        if (name === '') {
            setFieldError(nameInput, 'error-name', true);
            isValid = false;
        }
        if (email === '' || !validateEmail(email)) {
            setFieldError(emailInput, 'error-email', true);
            isValid = false;
        }
        if (subject === '') {
            setFieldError(subjectInput, 'error-subject', true);
            isValid = false;
        }
        if (message === '') {
            setFieldError(messageInput, 'error-message', true);
            isValid = false;
        }

        if (!isValid) {
            formStatus.className = 'form-status error';
            formStatus.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Please fix the errors in the form fields.';
            formStatus.classList.remove('hidden');
            return;
        }

        // Mock Submission animation
        submitBtn.disabled = true;
        const origSubmitBtnHtml = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Sending Message...</span> <i class="fa-solid fa-spinner fa-spin btn-icon"></i>';
        formStatus.classList.add('hidden');

        setTimeout(() => {
            // Restore button
            submitBtn.disabled = false;
            submitBtn.innerHTML = origSubmitBtnHtml;

            // Show Success Notification
            formStatus.className = 'form-status success';
            formStatus.innerHTML = '<i class="fa-solid fa-circle-check"></i> Thank you! Your message was sent successfully.';
            formStatus.classList.remove('hidden');

            // Reset Form fields
            contactForm.reset();
            
            // Auto hide success notice after 5 seconds
            setTimeout(() => {
                formStatus.classList.add('hidden');
            }, 6000);

        }, 1500); // Simulate network call latency
    });


    /* --- CV / Resume Download Emulation --- */
    const downloadResumeBtn = document.getElementById('download-resume-btn');
    
    if (downloadResumeBtn) {
        downloadResumeBtn.addEventListener('click', () => {
            const resumeContent = `===========================================================
HARINI PRIYA K - CURRICULUM VITAE
Email: 2024cs0249@svce.ac.in | Phone: +91 63839 15737
Role: Aspiring Web Developer & Computer Science Student
College: Sri Venkateswara College of Engineering (SVCE)
===========================================================

EDUCATION:
- B.E. Computer Science and Engineering
  Sri Venkateswara College of Engineering (SVCE)
  Duration: 2024 - Present

CORE SKILLS:
- Languages: HTML5, CSS3, JavaScript (ES6+), Python, Java
- Methodologies: Responsive Web Design, Git & GitHub, Problem Solving
- Soft Skills: Communication, Collaboration, Teamwork

PROJECTS:
1. Responsive Landing Page
   A responsive landing page featuring smooth visual transitions and layouts.
2. Tic-Tac-Toe Web Application
   An interactive web application showcasing modular JavaScript state management.
3. Portfolio Website
   A fully responsive personal portfolio designed with glassmorphism and modern UI elements.
4. To-Do List Application
   A task checklist app utilizing local storage for local persistence.

CERTIFICATIONS & MILESTONES:
- Blockchain Certification
- Java Certification
- National Service Scheme (NSS) Member
===========================================================
Thank you for viewing my profile!
`;

            const blob = new Blob([resumeContent], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            
            const link = document.createElement('a');
            link.href = url;
            link.download = 'Harini_Priya_K_Resume.txt';
            
            document.body.appendChild(link);
            link.click();
            
            // Clean up
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        });
    }

    // Set active year in footer
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }
});
