document.addEventListener('DOMContentLoaded', () => {
    
    // Typewriter effect for Hero section
    const typewriterElement = document.getElementById('typewriter-text');
    const text = "> Initializing security assessment... \n> Target acquired. Analyzing Dalvik bytecode... \n> Identifying vulnerabilities.";
    let i = 0;
    
    function typeWriter() {
        if (i < text.length) {
            if (text.charAt(i) === '\n') {
                typewriterElement.innerHTML += '<br>';
            } else {
                typewriterElement.innerHTML += text.charAt(i);
            }
            i++;
            setTimeout(typeWriter, 40); // typing speed
        }
    }
    
    // Start typing after a short delay
    setTimeout(typeWriter, 500);

    // Scroll Observer for Fade-in effects
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Select all elements with the fade-in-scroll class
    const elementsToAnimate = document.querySelectorAll('.fade-in-scroll');
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Adjust for fixed header height
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Dynamic mouse glow effect
    const orb = document.querySelector('.glow-orb');
    if (orb) {
        document.addEventListener('mousemove', (e) => {
            // Smoothly follow the mouse with a slight delay using CSS transform
            requestAnimationFrame(() => {
                orb.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
                // We set top/left to 0 in CSS when using this method, 
                // but since we used absolute positioning initially, let's just update left/top for simplicity
                orb.style.left = (e.clientX - 250) + 'px'; // Center the 500px orb
                orb.style.top = (e.clientY - 250) + 'px';
            });
        });
    }
});
