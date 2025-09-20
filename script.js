document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    navbar.classList.toggle('scrolled', scrollTop > 100);
});


const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 200) {
            current = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
});

const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

sections.forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

const contactForm = document.getElementById('contact-form');
const formInputs = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    subject: document.getElementById('subject'),
    message: document.getElementById('message')
};

const errorElements = {
    name: document.getElementById('name-error'),
    email: document.getElementById('email-error'),
    subject: document.getElementById('subject-error'),
    message: document.getElementById('message-error')
};

function validateName(name) {
    return name.trim().length >= 2;
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateSubject(subject) {
    return subject.trim().length >= 5;
}

function validateMessage(message) {
    return message.trim().length >= 10;
}

function validateField(field) {
    const value = formInputs[field].value;
    let isValid = false;
    let errorMessage = '';

    switch (field) {
        case 'name':
            isValid = validateName(value);
            errorMessage = isValid ? '' : 'Name must be at least 2 characters long';
            break;
        case 'email':
            isValid = validateEmail(value);
            errorMessage = isValid ? '' : 'Please enter a valid email address';
            break;
        case 'subject':
            isValid = validateSubject(value);
            errorMessage = isValid ? '' : 'Subject must be at least 5 characters long';
            break;
        case 'message':
            isValid = validateMessage(value);
            errorMessage = isValid ? '' : 'Message must be at least 10 characters long';
            break;
    }

    errorElements[field].textContent = errorMessage;
    formInputs[field].style.borderColor = isValid ? '#10b981' : '#ef4444';

    return isValid;
}

Object.keys(formInputs).forEach(field => {
    formInputs[field].addEventListener('blur', () => validateField(field));
    formInputs[field].addEventListener('input', () => {
        if (errorElements[field].textContent) {
            validateField(field);
        }
    });
});

contactForm.addEventListener('submit', e => {
    e.preventDefault();

    const validations = Object.keys(formInputs).map(field => validateField(field));
    if (validations.every(Boolean)) {
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        setTimeout(() => {
            alert("Thank you for your message! I'll get back to you soon.");
            contactForm.reset();

            Object.keys(formInputs).forEach(field => {
                formInputs[field].style.borderColor = '#e5e7eb';
                errorElements[field].textContent = '';
            });

            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }
});

function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        typeWriter(heroTitle, heroTitle.textContent, 50);
    }
});