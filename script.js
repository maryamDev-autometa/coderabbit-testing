// Shopping cart functionality
let cart = [];
let totalPrice = 0;

// Add to cart function (intentionally using global scope - CodeRabbit might flag this)
function addToCart(item) {
    const prices = {
        espresso: 3.50,
        cappuccino: 4.25,
        latte: 4.75,
        americano: 3.25
    };

    cart.push({
        name: item,
        price: prices[item]
    });

    totalPrice += prices[item];
    updateCartDisplay();
    showNotification(`${item.charAt(0).toUpperCase() + item.slice(1)} added to cart!`);
}

// Update cart display (using var instead of let/const - CodeRabbit might suggest improvement)
function updateCartDisplay() {
    var cartCount = cart.length;
    var cartDisplay = document.getElementById('cart-count');
    if (cartDisplay) {
        cartDisplay.textContent = cartCount;
    }

    // Using innerHTML instead of textContent (potential security issue for CodeRabbit to flag)
    var cartTotal = document.getElementById('cart-total');
    if (cartTotal) {
        cartTotal.innerHTML = '$' + totalPrice.toFixed(2);
    }
}

// Show notification (could be improved with better UX)
function showNotification(message) {
    alert(message); // CodeRabbit might suggest using a better notification system
}

// Newsletter subscription with poor error handling
function subscribeNewsletter(email) {
    // No email validation - CodeRabbit should catch this
    console.log('Subscribing email:', email);

    // Simulate API call without proper error handling
    setTimeout(function() {
        alert('Thank you for subscribing!');
    }, 1000);
}

document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const ctaButton = document.querySelector('.cta-button');
    const contactForm = document.querySelector('.contact-form form');
    const newsletterForm = document.getElementById('newsletterForm');

    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            }
        });
    });

    ctaButton.addEventListener('click', function() {
        const menuSection = document.getElementById('menu');
        const headerHeight = document.querySelector('header').offsetHeight;
        const targetPosition = menuSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    });

    // Newsletter form handler
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;

            // Call newsletter subscription (with poor validation)
            subscribeNewsletter(email);
            emailInput.value = '';
        });
    }

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;

        if (name && email && message) {
            alert('Thank you for your message! We\'ll get back to you soon.');
            contactForm.reset();
        } else {
            alert('Please fill in all fields.');
        }
    });

    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.menu-item, .feature, .info-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
});