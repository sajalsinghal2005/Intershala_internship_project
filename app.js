document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. THEME SWITCHER (DARK / LIGHT MODE)
       ========================================================================== */
    const themeToggleBtn = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;

    // Check for saved theme preference in localStorage, or fall back to system preferences
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        htmlElement.setAttribute('data-theme', 'dark');
    } else {
        htmlElement.setAttribute('data-theme', 'light');
    }

    // Toggle theme on button click
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        let newTheme = 'light';
        
        if (currentTheme === 'light') {
            newTheme = 'dark';
        }
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    /* ==========================================================================
       2. FLOATING NAVIGATION BAR SCROLL SENSING
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Dynamic scroll spy to update active link
        let currentSection = 'hero';
        const sections = document.querySelectorAll('section, footer');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       3. RESPONSIVE MOBILE MENU
       ========================================================================== */
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const mobileMenuIcon = mobileMenuBtn.querySelector('i');

    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Toggle menu icon between bars and close X
        if (navMenu.classList.contains('active')) {
            mobileMenuIcon.classList.remove('fa-bars');
            mobileMenuIcon.classList.add('fa-xmark');
        } else {
            mobileMenuIcon.classList.remove('fa-xmark');
            mobileMenuIcon.classList.add('fa-bars');
        }
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenuIcon.classList.remove('fa-xmark');
            mobileMenuIcon.classList.add('fa-bars');
        });
    });

    /* ==========================================================================
       4. INTERACTIVE CTA MODAL & TABS SYSTEM
       ========================================================================== */
    const ctaBtn = document.getElementById('ctaBtn');
    const ctaModal = document.getElementById('ctaModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.modal-tab-content');
    
    // Open Modal
    const openModal = () => {
        ctaModal.classList.add('active');
        ctaModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    };

    // Close Modal
    const closeModal = () => {
        ctaModal.classList.remove('active');
        ctaModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Restore background scrolling
    };

    ctaBtn.addEventListener('click', openModal);
    modalCloseBtn.addEventListener('click', closeModal);
    
    // Close modal on clicking backdrop
    ctaModal.addEventListener('click', (e) => {
        if (e.target === ctaModal) {
            closeModal();
        }
    });

    // Close modal on Escape key press
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && ctaModal.classList.contains('active')) {
            closeModal();
        }
    });

    // Modal Tabs Navigation
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Remove active states
            tabBtns.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Activate selected tab & corresponding content
            btn.classList.add('active');
            document.getElementById(`tabContent-${targetTab}`).classList.add('active');
        });
    });

    // Donate Amount Select Grid
    const amountBtns = document.querySelectorAll('.amount-btn');
    let selectedAmount = '25'; // Default active amount

    amountBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            amountBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedAmount = btn.getAttribute('data-amount');
        });
    });

    /* ==========================================================================
       5. FORM SUBMISSION PIPELINE & TOAST NOTIFICATION
       ========================================================================== */
    const toast = document.getElementById('toast');
    const toastTitle = document.getElementById('toastTitle');
    const toastBody = document.getElementById('toastBody');
    let toastTimeout;

    const showToast = (title, message) => {
        // Clear previous timeout if already running
        clearTimeout(toastTimeout);
        
        toastTitle.textContent = title;
        toastBody.textContent = message;
        
        toast.classList.add('active');
        
        toastTimeout = setTimeout(() => {
            toast.classList.remove('active');
        }, 4000); // Display toast for 4 seconds
    };

    // Forms handling
    const donateForm = document.getElementById('donateForm');
    const volunteerForm = document.getElementById('volunteerForm');
    const partnerForm = document.getElementById('partnerForm');
    const newsletterForm = document.getElementById('newsletterForm');

    // 1. Donation Submission
    donateForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const donorName = document.getElementById('donateName').value;
        closeModal();
        showToast(
            'Donation Successful!', 
            `Thank you, ${donorName}! Your incredibly generous donation of $${selectedAmount} has been registered.`
        );
        donateForm.reset();
    });

    // 2. Volunteer Submission
    volunteerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const volunteerName = document.getElementById('volunteerName').value;
        closeModal();
        showToast(
            'Application Submitted!', 
            `Thank you, ${volunteerName}! We have received your volunteering application and will contact you shortly.`
        );
        volunteerForm.reset();
    });

    // 3. Partnership Submission
    partnerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const companyName = document.getElementById('partnerCompany').value;
        closeModal();
        showToast(
            'Proposal Sent!', 
            `Thank you! We have received the partnership proposal from ${companyName} and will review it soon.`
        );
        partnerForm.reset();
    });

    // 4. Newsletter Subscription
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('newsletterEmail').value;
        showToast(
            'Subscribed Successfully!', 
            `Welcome to the She Can community! Stories of empowerment will be sent to ${email}.`
        );
        newsletterForm.reset();
    });

    /* ==========================================================================
       6. SCROLL REVEAL (INTERSECTION OBSERVER)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target); // Stop observing after it is revealed once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    /* ==========================================================================
       7. STATS DYNAMIC COUNT-UP ENGINE
       ========================================================================== */
    const statCardsSection = document.getElementById('impact');
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimatedStats = false;

    const animateNumber = (element) => {
        const targetValue = parseFloat(element.getAttribute('data-target'));
        const decimals = parseInt(element.getAttribute('data-decimals') || '0');
        const suffix = element.getAttribute('data-suffix') || '';
        
        let startTimestamp = null;
        const duration = 2000; // Duration of animation: 2 seconds

        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            
            // Linear progression mapping
            const currentValue = progress * targetValue;
            
            if (decimals > 0) {
                element.textContent = currentValue.toFixed(decimals) + suffix;
            } else {
                element.textContent = Math.floor(currentValue).toLocaleString() + suffix;
            }
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                // Ensure absolute correct final target is output
                if (decimals > 0) {
                    element.textContent = targetValue.toFixed(decimals) + suffix;
                } else {
                    element.textContent = Math.floor(targetValue).toLocaleString() + suffix;
                }
            }
        };

        window.requestAnimationFrame(step);
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimatedStats) {
                hasAnimatedStats = true;
                statNumbers.forEach(statNumber => {
                    animateNumber(statNumber);
                });
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.3
    });

    if (statCardsSection) {
        statsObserver.observe(statCardsSection);
    }
});
