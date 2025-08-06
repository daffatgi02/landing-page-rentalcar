// GSAP Animations & Interactions
document.addEventListener('DOMContentLoaded', function () {
    // Register ScrollTrigger
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    // Loader
    window.addEventListener('load', () => {
        setTimeout(() => {
            document.querySelector('.loader').classList.add('hidden');
        }, 1500);
    });

    // Navigation Scroll Effect
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // GSAP Animations
    if (typeof gsap !== 'undefined') {
        // Hero Animation
        gsap.timeline()
            .from('.hero-content .badge', {
                duration: 0.8,
                y: 30,
                opacity: 0,
                ease: 'power3.out'
            })
            .from('.hero-content h1', {
                duration: 1,
                y: 50,
                opacity: 0,
                ease: 'power3.out'
            }, '-=0.5')
            .from('.hero-content p', {
                duration: 1,
                y: 30,
                opacity: 0,
                ease: 'power3.out'
            }, '-=0.5')
            .from('.hero-content .flex', {
                duration: 1,
                y: 30,
                opacity: 0,
                ease: 'power3.out'
            }, '-=0.5')
            .from('.stat-item', {
                duration: 0.6,
                y: 20,
                opacity: 0,
                stagger: 0.1,
                ease: 'power3.out'
            }, '-=0.3');

        // Car Showcase Animation
        gsap.from('.car-showcase', {
            duration: 1.5,
            scale: 0.8,
            opacity: 0,
            ease: 'power3.out',
            delay: 0.5
        });

        // Floating Animation for Badge
        gsap.to('.floating-badge', {
            y: -10,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'power1.inOut'
        });

        // ScrollTrigger Animations
        if (typeof ScrollTrigger !== 'undefined') {
            // Car Cards Animation
            gsap.utils.toArray('.car-card').forEach((card, index) => {
                gsap.from(card, {
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    },
                    duration: 0.8,
                    y: 50,
                    opacity: 0,
                    delay: index * 0.2,
                    ease: 'power3.out'
                });
            });

            // Service Items Animation
            gsap.utils.toArray('.service-item').forEach((item, index) => {
                gsap.from(item, {
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    },
                    duration: 0.8,
                    y: 30,
                    opacity: 0,
                    delay: index * 0.1,
                    ease: 'power3.out'
                });
            });

            // Pricing Cards Animation
            gsap.utils.toArray('.pricing-card').forEach((card, index) => {
                gsap.from(card, {
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    },
                    duration: 0.8,
                    y: 50,
                    opacity: 0,
                    delay: index * 0.2,
                    ease: 'power3.out'
                });
            });

            // Testimonial Cards Animation
            gsap.utils.toArray('.testimonial-card').forEach((card, index) => {
                gsap.from(card, {
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    },
                    duration: 0.8,
                    scale: 0.9,
                    opacity: 0,
                    delay: index * 0.15,
                    ease: 'power3.out'
                });
            });
        }
    }

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu';
    mobileMenu.innerHTML = `
       <div class="p-6 bg-white h-full">
           <div class="flex justify-between items-center mb-8">
               <div class="flex items-center space-x-3">
                   <div class="w-12 h-12 bg-gradient-to-br from-gray-700 to-gray-900 rounded-xl flex items-center justify-center">
                       <i class="fas fa-car text-white text-xl"></i>
                   </div>
                   <span class="text-2xl font-bold text-gray-800">LuxDrive</span>
               </div>
               <button class="close-menu text-3xl text-gray-600 hover:text-gray-800">
                   <i class="fas fa-times"></i>
               </button>
           </div>
           <nav class="space-y-4">
               <a href="#home" class="block text-xl text-gray-800 py-3 px-4 rounded-lg hover:bg-gray-100 transition-colors">
                   <i class="fas fa-home mr-3 text-gray-600"></i>Beranda
               </a>
               <a href="#fleet" class="block text-xl text-gray-800 py-3 px-4 rounded-lg hover:bg-gray-100 transition-colors">
                   <i class="fas fa-car mr-3 text-gray-600"></i>Armada
               </a>
               <a href="#services" class="block text-xl text-gray-800 py-3 px-4 rounded-lg hover:bg-gray-100 transition-colors">
                   <i class="fas fa-concierge-bell mr-3 text-gray-600"></i>Layanan
               </a>
               <a href="#pricing" class="block text-xl text-gray-800 py-3 px-4 rounded-lg hover:bg-gray-100 transition-colors">
                   <i class="fas fa-tag mr-3 text-gray-600"></i>Harga
               </a>
               <a href="#testimonials" class="block text-xl text-gray-800 py-3 px-4 rounded-lg hover:bg-gray-100 transition-colors">
                   <i class="fas fa-comments mr-3 text-gray-600"></i>Testimoni
               </a>
           </nav>
           <div class="mt-8 space-y-3">
               <a href="https://wa.me/6281337547778?text=Halo%20LuxDrive,%20saya%20ingin%20booking%20mobil" 
                  target="_blank"
                  class="block w-full text-center px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full hover:shadow-lg transition-all">
                   <i class="fab fa-whatsapp mr-2"></i>WhatsApp Booking
               </a>
               <a href="tel:+6281337547778" 
                  class="block w-full text-center px-6 py-3 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition-all">
                   <i class="fas fa-phone mr-2"></i>Telepon Langsung
               </a>
           </div>
           <div class="mt-8 pt-8 border-t border-gray-200">
               <div class="text-center text-gray-600">
                   <p class="mb-2">Jam Operasional</p>
                   <p class="font-semibold text-gray-800">24/7 - Setiap Hari</p>
               </div>
               <div class="flex justify-center gap-4 mt-4">
                   <a href="#" class="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors">
                       <i class="fab fa-facebook-f text-gray-700"></i>
                   </a>
                   <a href="#" class="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors">
                       <i class="fab fa-instagram text-gray-700"></i>
                   </a>
                   <a href="https://wa.me/6281337547778" target="_blank" class="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors">
                       <i class="fab fa-whatsapp text-gray-700"></i>
                   </a>
               </div>
           </div>
       </div>
   `;
    document.body.appendChild(mobileMenu);

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    const closeMenu = mobileMenu.querySelector('.close-menu');
    if (closeMenu) {
        closeMenu.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    // Close mobile menu when clicking on a link
    mobileMenu.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // Category Filter
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons
            categoryBtns.forEach(b => {
                b.classList.remove('active', 'bg-gray-800', 'text-white');
                b.classList.add('bg-gray-100', 'text-gray-700');
            });

            // Add active class to clicked button
            this.classList.add('active', 'bg-gray-800', 'text-white');
            this.classList.remove('bg-gray-100', 'text-gray-700');

            // Animate the change
            if (typeof gsap !== 'undefined') {
                gsap.from('.car-card', {
                    duration: 0.5,
                    scale: 0.9,
                    opacity: 0,
                    stagger: 0.1,
                    ease: 'power2.out'
                });
            }
        });
    });

    // Counter Animation for Stats
    const animateCounter = (element, target, suffix = '') => {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + suffix;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + suffix;
            }
        }, 30);
    };

    // Intersection Observer for Counter Animation
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const statElements = entry.target.querySelectorAll('.stat-item h3');
                statElements.forEach(stat => {
                    const text = stat.textContent;
                    const value = parseInt(text);
                    const suffix = text.replace(/[0-9]/g, '');
                    animateCounter(stat, value, suffix);
                });
            }
        });
    }, observerOptions);

    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        statsObserver.observe(heroContent);
    }

    // WhatsApp Button Hover Effect
    const whatsappFloat = document.querySelector('.whatsapp-float');
    if (whatsappFloat) {
        // Pulse animation every 3 seconds
        setInterval(() => {
            whatsappFloat.style.animation = 'none';
            setTimeout(() => {
                whatsappFloat.style.animation = 'pulse 0.5s ease';
            }, 10);
        }, 3000);
    }

    // Car Image Hover Effect
    document.querySelectorAll('.car-card').forEach(card => {
        card.addEventListener('mouseenter', function () {
            if (typeof gsap !== 'undefined') {
                gsap.to(this.querySelector('.car-image img'), {
                    scale: 1.05,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }
        });

        card.addEventListener('mouseleave', function () {
            if (typeof gsap !== 'undefined') {
                gsap.to(this.querySelector('.car-image img'), {
                    scale: 1,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }
        });
    });

    // CTA Buttons Click Animation
    document.querySelectorAll('.cta-button, a[href*="wa.me"]').forEach(button => {
        button.addEventListener('click', function (e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);

            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
            ripple.style.top = e.clientY - rect.top - size / 2 + 'px';

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Lazy Loading for Images (if needed)
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });

    // Dynamic Year in Footer
    const yearElement = document.querySelector('footer .text-gray-400 p');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.innerHTML = yearElement.innerHTML.replace('2024', currentYear);
    }

    // Add scroll-based parallax effect to hero
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });

    // Form validation for WhatsApp links
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        link.addEventListener('click', function (e) {
            // Track click event (you can add analytics here)
            console.log('WhatsApp link clicked:', this.href);
        });
    });

    // Auto-hide WhatsApp button on scroll down, show on scroll up
    let lastScrollTop = 0;
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const whatsappBtn = document.querySelector('.whatsapp-float');

        if (scrollTop > lastScrollTop && scrollTop > 200) {
            // Scrolling down
            whatsappBtn.style.transform = 'translateX(100px)';
        } else {
            // Scrolling up
            whatsappBtn.style.transform = 'translateX(0)';
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });

    // Add animation to testimonial cards on hover
    document.querySelectorAll('.testimonial-card').forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.querySelector('.rating').style.transform = 'scale(1.1)';
        });

        card.addEventListener('mouseleave', function () {
            this.querySelector('.rating').style.transform = 'scale(1)';
        });
    });

    // Initialize page with smooth fade-in
    document.body.style.opacity = '0';
    window.addEventListener('load', () => {
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });
});

// Add ripple effect styles dynamically
const style = document.createElement('style');
style.textContent = `
   .ripple {
       position: absolute;
       border-radius: 50%;
       background: rgba(255, 255, 255, 0.5);
       transform: scale(0);
       animation: ripple-animation 0.6s ease-out;
       pointer-events: none;
   }
   
   @keyframes ripple-animation {
       to {
           transform: scale(4);
           opacity: 0;
       }
   }
   
   button, a {
       position: relative;
       overflow: hidden;
   }
`;
document.head.appendChild(style);

console.log('LuxDrive Car Rental - Website Loaded Successfully!');
console.log('Contact: +62 812-3456-7890 via WhatsApp');