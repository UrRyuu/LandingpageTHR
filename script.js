/**========================================================================
 * AQUAUSV - CORE INTERACTIVITY SCRIPT
 * Handles animations, scrolling, and navigations.
 *========================================================================**/

document.addEventListener('DOMContentLoaded', () => {

    // 1. SCROLL OBSERVER EMULATION FOR ANIMATIONS
    // =======================================================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of element is visible
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add active class to trigger CSS animation
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed to only animate once
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // To trigger animations for elements already in view on load
    setTimeout(() => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add('active');
            }
        });
    }, 100);


    // 2. NAVBAR SCROLL EFFECT
    // =======================================================================
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. SMOOTH SCROLLING FOR ANCHORS
    // =======================================================================
    const navLinksContainer = document.querySelector('.nav-links');
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                // Close mobile menu if it's currently open
                if (window.innerWidth <= 768) {
                    navLinksContainer.removeAttribute('style');
                }
                
                const headerOffset = 80; // Offset for fixed navbar
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
                window.scrollTo({
                     top: offsetPosition,
                     behavior: "smooth"
                });
            }
        });
    });

    // 4. MOBILE MENU TOGGLE
    // =======================================================================
    const mobileToggle = document.getElementById('mobile-toggle');
    
    mobileToggle.addEventListener('click', () => {
        const currentDisplay = window.getComputedStyle(navLinksContainer).display;
        if(currentDisplay === 'none') {
            navLinksContainer.style.display = 'flex';
            navLinksContainer.style.flexDirection = 'column';
            navLinksContainer.style.position = 'absolute';
            navLinksContainer.style.top = '100%';
            navLinksContainer.style.left = '0';
            navLinksContainer.style.width = '100%';
            navLinksContainer.style.background = 'rgba(255, 255, 255, 0.98)';
            navLinksContainer.style.backdropFilter = 'blur(10px)';
            navLinksContainer.style.padding = '2rem';
            navLinksContainer.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
            navLinksContainer.style.borderBottom = '1px solid rgba(0,0,0,0.05)';
        } else {
            navLinksContainer.style.display = 'none';
            // clean up inline styles purely attached for toggle
            setTimeout(() => {
                navLinksContainer.removeAttribute('style');
            }, 100);
        }
    });
    
    // Resize handler to fix mobile menu state if scaled up
    window.addEventListener('resize', () => {
        if(window.innerWidth > 768) {
            navLinksContainer.removeAttribute('style');
        }
    });

});
