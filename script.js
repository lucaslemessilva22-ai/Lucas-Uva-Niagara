document.addEventListener('DOMContentLoaded', () => {

    // 1. Rolagem Suave (Smooth Scroll) para links de navegação
    const navLinks = document.querySelectorAll('nav a, .hero-content a');

    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            const targetId = link.getAttribute('href');
            
            if (targetId.startsWith('#')) {
                event.preventDefault();
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // 2. Validação e Feedback do Formulário de Newsletter
    const form = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('email-input');
    const feedbackMsg = document.getElementById('feedback-msg');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = emailInput.value.trim();

            if (email !== '') {
                feedbackMsg.textContent = 'Obrigado por se subscrever! Enviámos um e-mail de confirmação.';
                feedbackMsg.className = 'feedback-success';

                emailInput.value = '';

                setTimeout(() => {
                    feedbackMsg.className = 'feedback-hidden';
                }, 5000);
            }
        });
    }

    // 3. Animação de entrada (Fade-in e Slide) ao fazer scroll
    const animatedElements = document.querySelectorAll('.card, .section-img');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.15 });

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(25px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        
        observer.observe(el);
    });
});