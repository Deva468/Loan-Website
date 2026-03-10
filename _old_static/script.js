document.addEventListener('DOMContentLoaded', () => {
    
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle alert (Placeholder for actual mobile menu)
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if(mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            alert('Mobile menu toggle triggered. Add mobile menu UI overlay here.');
        });
    }

    // Interactive Eligibility Form Button
    const verifyBtn = document.querySelector('#eligibilityForm .btn');
    if(verifyBtn) {
        verifyBtn.addEventListener('click', (e) => {
            const originalText = e.target.innerHTML;
            e.target.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Analyzing...';
            
            // Simulate API call
            setTimeout(() => {
                e.target.innerHTML = '<i class="fa-solid fa-check"></i> Eligible for ₹5 Cr+';
                e.target.classList.remove('btn-primary');
                e.target.style.backgroundColor = 'var(--accent)';
                e.target.style.color = 'white';
                
                setTimeout(() => {
                    e.target.innerHTML = originalText;
                    e.target.classList.add('btn-primary');
                    e.target.style.backgroundColor = '';
                }, 3000);
            }, 1500);
        });
    }

    // Scroll Animation Observer (Reveal elements on scroll)
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    };
    
    const revealOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('.nav-links a[href^="#"], .hero-actions a[href^="#"], .footer-col a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if(href !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    const headerOffset = 80; // Navbar height
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
                    window.scrollTo({
                         top: offsetPosition,
                         behavior: "smooth"
                    });
                }
            }
        });
    });

    // Responsive Table data labels mapping for mobile view
    const tableCells = document.querySelectorAll('.modern-table tbody td');
    const tableHeaders = document.querySelectorAll('.modern-table thead th');
    
    if(tableHeaders.length > 0) {
        let headerTexts = Array.from(tableHeaders).map(th => th.innerText);
        
        tableCells.forEach((cell, index) => {
            let colIndex = index % headerTexts.length;
            cell.setAttribute('data-label', headerTexts[colIndex]);
        });
    }
});
