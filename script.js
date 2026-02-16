// Stackly Banking - 404 PAGE WITHOUT NAVIGATION BAR
document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ---------- ELEMENTS ----------
    const overlay = document.getElementById('init-overlay');
    const progressBar = document.getElementById('progressBar');
    const errorModal = document.getElementById('error404-modal');
    const closeErrorBtn = document.getElementById('closeErrorBtn');
    const logoTriggers = document.querySelectorAll('.stackly-logo');
    const navButtons = document.querySelectorAll('.nav-btn');
    const mobileToggle = document.getElementById('mobileToggle');
    const primaryNav = document.querySelector('.primary-nav');
    
    // ---------- INITIALIZATION ----------
    function triggerStacklyInit(event) {
        if (event) event.preventDefault();
        
        overlay.classList.remove('init-hidden');
        progressBar.style.width = '0%';
        
        let startTime = null;
        const duration = 1000 + Math.random() * 500;
        
        function animateProgress(timestamp) {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            let progress = Math.min(elapsed / duration, 1);
            progressBar.style.width = (progress * 100) + '%';
            
            if (progress < 1) {
                requestAnimationFrame(animateProgress);
            } else {
                overlay.classList.add('init-hidden');
                window.location.reload();
            }
        }
        
        requestAnimationFrame(animateProgress);
    }

    // ---------- SMOOTH SCROLL TO SECTION ----------
    function scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            const offset = 80;
            const elementPosition = section.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            
            // Update URL without page jump
            history.pushState(null, null, `#${sectionId}`);
        }
    }

    // ---------- ACTIVATE NAV BUTTON ----------
    function activateNavButton(sectionId) {
        navButtons.forEach(btn => {
            btn.classList.remove('active');
            btn.removeAttribute('aria-current');
            if (btn.dataset.section === sectionId) {
                btn.classList.add('active');
                btn.setAttribute('aria-current', 'page');
            }
        });
    }

    // ---------- HANDLE NAVIGATION CLICKS (ONLY THESE WORK) ----------
    navButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const sectionId = this.dataset.section;
            
            // Scroll to section
            scrollToSection(sectionId);
            
            // Activate button
            activateNavButton(sectionId);
            
            // Close mobile menu
            if (window.innerWidth <= 768 && primaryNav) {
                primaryNav.classList.remove('show');
                mobileToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // ---------- HIGHLIGHT ACTIVE SECTION ON SCROLL ----------
    function highlightActiveSection() {
        const scrollPosition = window.scrollY + 100;
        let activeFound = false;
        
        document.querySelectorAll('.scroll-section').forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                activateNavButton(sectionId);
                activeFound = true;
            }
        });
        
        // If no section is active (at top), activate hero
        if (!activeFound && window.scrollY < 100) {
            activateNavButton('hero');
        }
    }

    window.addEventListener('scroll', highlightActiveSection);

    // ---------- LOGO CLICK (REFRESH PAGE) ----------
    logoTriggers.forEach(logo => {
        logo.addEventListener('click', function(e) {
            e.preventDefault();
            triggerStacklyInit(e);
        });
    });

    // ===== 404 HANDLER - ALL NON-NAVIGATION BUTTONS SHOW 404 =====
    function show404Modal() {
        errorModal.classList.add('show');
        // Prevent body scrolling when modal is open
        document.body.style.overflow = 'hidden';
    }

    function hide404Modal() {
        errorModal.classList.remove('show');
        // Restore body scrolling
        document.body.style.overflow = '';
        
        // Scroll to home (hero section)
        scrollToSection('hero');
        activateNavButton('hero');
    }

    // ALL elements with class 'fake-nav' show 404
    document.addEventListener('click', function(e) {
        // Check if clicked element or its parent has fake-nav class
        const fakeNavElement = e.target.closest('.fake-nav');
        
        if (fakeNavElement) {
            e.preventDefault();
            e.stopPropagation();
            show404Modal();
        }
    });

    // Close 404 modal with GO BACK button
    if (closeErrorBtn) {
        closeErrorBtn.addEventListener('click', function(e) {
            e.preventDefault();
            hide404Modal();
        });
    }

    // Close 404 modal when clicking outside (optional)
    window.addEventListener('click', function(e) {
        if (e.target === errorModal) {
            hide404Modal();
        }
    });

    // Close 404 modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && errorModal.classList.contains('show')) {
            hide404Modal();
        }
    });

    // ---------- MOBILE MENU ----------
    if (mobileToggle && primaryNav) {
        mobileToggle.addEventListener('click', function() {
            const expanded = this.getAttribute('aria-expanded') === 'true' ? false : true;
            primaryNav.classList.toggle('show');
            this.setAttribute('aria-expanded', expanded);
        });
    }

    // ---------- CHECK URL HASH ON LOAD ----------
    if (window.location.hash) {
        const sectionId = window.location.hash.substring(1);
        const section = document.getElementById(sectionId);
        if (section) {
            setTimeout(() => {
                scrollToSection(sectionId);
                activateNavButton(sectionId);
            }, 100);
        }
    } else {
        // Default to hero
        activateNavButton('hero');
    }

    // Hide overlay
    overlay.classList.add('init-hidden');

    console.log('✅ 404 fixed: No navigation bar, GO BACK button returns to home');
    console.log('✅ Only navigation buttons work, everything else shows 404');
});