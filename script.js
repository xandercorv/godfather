document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    menuToggle?.addEventListener('click', () => {
        navMenu?.classList.toggle('active');
        menuToggle.classList.toggle('open');
    });

    // Testimonial Carousel
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(document.querySelectorAll('.testimonial-slide'));
    const nextBtn = document.querySelector('.carousel-btn.next');
    const prevBtn = document.querySelector('.carousel-btn.prev');

    if (track && slides.length > 0) {
        let currentIndex = 0;
        const slideWidth = 100;

        const updateCarousel = () => {
            track.style.transform = `translateX(-${currentIndex * slideWidth}%)`;
        };

        const nextSlide = () => {
            currentIndex = (currentIndex + 1) % slides.length;
            updateCarousel();
        };

        const prevSlide = () => {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateCarousel();
        };

        nextBtn?.addEventListener('click', () => {
            nextSlide();
            resetAutoScroll();
        });

        prevBtn?.addEventListener('click', () => {
            prevSlide();
            resetAutoScroll();
        });

        // Auto Scroll
        let autoScrollInterval = setInterval(nextSlide, 5000);

        const resetAutoScroll = () => {
            clearInterval(autoScrollInterval);
            autoScrollInterval = setInterval(nextSlide, 5000);
        };

        const carouselWrapper = document.querySelector('.testimonial-carousel-wrapper');
        if (carouselWrapper) {
            carouselWrapper.addEventListener('mouseenter', () => clearInterval(autoScrollInterval));
            carouselWrapper.addEventListener('mouseleave', () => resetAutoScroll());
            carouselWrapper.addEventListener('touchstart', () => clearInterval(autoScrollInterval), { passive: true });
            carouselWrapper.addEventListener('touchend', () => resetAutoScroll(), { passive: true });
        }
    }

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .testimonial-content-box, .about-text, .hero-text').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
        observer.observe(el);
    });

    const style = document.createElement('style');
    style.innerHTML = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        .nav-menu.active {
            display: flex !important;
            flex-direction: column;
            position: absolute;
            top: 80px;
            left: 0;
            width: 100%;
            background: white;
            padding: 30px;
            box-shadow: 0 15px 30px rgba(0,0,0,0.1);
            gap: 20px;
            z-index: 999;
        }
        .mobile-menu-toggle.open span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
        .mobile-menu-toggle.open span:nth-child(2) { opacity: 0; }
        .mobile-menu-toggle.open span:nth-child(3) { transform: rotate(-45deg) translate(7px, -7px); }
    `;
    document.head.appendChild(style);

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                navMenu?.classList.remove('active');
                menuToggle?.classList.remove('open');
            }
        });
    });
});
