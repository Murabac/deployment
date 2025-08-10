// GSAP Animations for Carostris Website
const gsapAnimations = {
    // Initialize all animations
    initAll: function() {
        this.initScrollAnimations();
        setTimeout(() => {
            this.animateHero();
            this.animateNavbar();
            this.animateIndustries();
            this.animatePortfolio();
        }, 100);
    },

    // Initialize scroll-triggered animations
    initScrollAnimations: function() {
        // Fade up animations
        gsap.utils.toArray('[data-animate="fade-up"]').forEach(element => {
            const delay = element.getAttribute('data-delay') || 0;
            gsap.fromTo(element, 
                { y: 60, opacity: 0 },
                { 
                    y: 0, 
                    opacity: 1, 
                    duration: 0.8, 
                    delay: parseFloat(delay), 
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 85%",
                        end: "bottom 15%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });

        // Fade in animations
        gsap.utils.toArray('[data-animate="fade-in"]').forEach(element => {
            const delay = element.getAttribute('data-delay') || 0;
            gsap.fromTo(element, 
                { opacity: 0 },
                { 
                    opacity: 1, 
                    duration: 0.8, 
                    delay: parseFloat(delay), 
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 85%",
                        end: "bottom 15%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });

        // Scale animations
        gsap.utils.toArray('[data-animate="scale"]').forEach(element => {
            const delay = element.getAttribute('data-delay') || 0;
            gsap.fromTo(element, 
                { scale: 0.8, opacity: 0 },
                { 
                    scale: 1, 
                    opacity: 1, 
                    duration: 0.8, 
                    delay: parseFloat(delay), 
                    ease: "back.out(1.7)",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 85%",
                        end: "bottom 15%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });
    },

    // Hero section animations
    animateHero: function() {
        const tl = gsap.timeline();
        
        tl.from('.hero h1', {
            y: 100,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        })
        .from('.hero p', {
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.5")
        .from('.hero .btn', {
            y: 30,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out"
        }, "-=0.3")
        .from('.hero-image', {
            scale: 0.8,
            opacity: 0,
            duration: 1,
            ease: "back.out(1.7)"
        }, "-=0.8");
    },

    // Navbar animations
    animateNavbar: function() {
        gsap.from('.navbar', {
            y: -100,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out"
        });
    },

    // Industries section animations
    animateIndustries: function() {
        const tl = gsap.timeline();
        
        tl.from('.industry-card', {
            y: 60,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out"
        }, "-=0.4");
    },

    // Portfolio section animations
    animatePortfolio: function() {
        const tl = gsap.timeline();
        
        tl.from('.portfolio-item', {
            y: 60,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out"
        }, "-=0.4");

        // Add hover effects for portfolio items
        gsap.utils.toArray('.portfolio-item').forEach(item => {
            item.addEventListener('mouseenter', () => {
                gsap.to(item, { scale: 1.02, duration: 0.3, ease: "power2.out" });
            });
            item.addEventListener('mouseleave', () => {
                gsap.to(item, { scale: 1, duration: 0.3, ease: "power2.out" });
            });
        });
    },

    // About section animations
    animateAbout: function() {
        const tl = gsap.timeline();
        
        tl.from('.about-content h2', {
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out"
        })
        .from('.about-content p', {
            y: 30,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out"
        }, "-=0.4")
        .from('.about-image', {
            x: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.6");
    },

    // Contact section animations
    animateContact: function() {
        const tl = gsap.timeline();
        
        tl.from('.contact-form', {
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out"
        })
        .from('.contact-info', {
            x: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.6");
    }
};

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    gsapAnimations.initAll();
});

// Reinitialize animations on page resize
window.addEventListener('resize', function() {
    // Refresh ScrollTrigger on resize
    ScrollTrigger.refresh();
});
