// This file contains JavaScript code for interactive features of the portfolio, such as form validation, animations, or dynamic content loading.

document.addEventListener('DOMContentLoaded', function() {
    // Form validation for the contact form
    const contactForm = document.querySelector('form');
    contactForm.addEventListener('submit', function(event) {
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;

        if (!name || !email || !message) {
            event.preventDefault();
            alert('Please fill in all fields.');
        } else {
            alert('Thank you for your message, ' + name + '!');
        }
    });

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            targetElement.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Animation for the typed text
    var typed = new Typed('#textDefil', {
        strings: ["Etudiant en 3eme Année en Génie Logiciel", "Développeur"],
        loop: true,
        startDelay: 100,
        backSpeed: 100,
        typeSpeed: 50,
    });
});