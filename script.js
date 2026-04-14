document.addEventListener('DOMContentLoaded', () => {
    
    // --- Fade-in Animation on Scroll ---
    const faders = document.querySelectorAll('.fade-in');
    
    const appearOptions = {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver((entries, appearOnScroll) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // --- Mobile Menu Toggle (Basic) ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            // Simple toggle logic - in a real project we would add a 'mobile-active' class
            // For this version, we will focus on the smooth experience
            alert('Menu mobile acessado! Em uma versão completa, aqui abriria o menu lateral.');
        });
    }

    // --- WhatsApp Click Tracking (Optional/Simulation) ---
    const whatsappButtons = document.querySelectorAll('.btn-whatsapp, .whatsapp-fixed');
    whatsappButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            console.log('Redirecionando para o WhatsApp do Clima Perfeito...');
        });
    });

    // --- Header Background Change on Scroll ---
    const header = document.querySelector('#header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '0.5rem 0';
            header.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.padding = '1rem 0';
            header.style.background = '#FFFFFF';
        }
    });

});
