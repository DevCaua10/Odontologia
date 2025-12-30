// Carrossel de Depoimentos
let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const totalTestimonials = testimonialCards.length;

// Criar indicadores
const indicatorsContainer = document.getElementById('testimonialDots');
for (let i = 0; i < totalTestimonials; i++) {
    const dot = document.createElement('div');
    dot.classList.add('indicator-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToTestimonial(i));
    indicatorsContainer.appendChild(dot);
}

const indicatorDots = document.querySelectorAll('.indicator-dot');

function showTestimonial(index) {
    testimonialCards.forEach(card => {
        card.classList.remove('active', 'prev');
    });
    
    indicatorDots.forEach(dot => {
        dot.classList.remove('active');
    });

    if (index >= totalTestimonials) {
        currentTestimonial = 0;
    }
    if (index < 0) {
        currentTestimonial = totalTestimonials - 1;
    }

    testimonialCards[currentTestimonial].classList.add('active');
    indicatorDots[currentTestimonial].classList.add('active');
}

function moveTestimonial(direction) {
    currentTestimonial += direction;
    showTestimonial(currentTestimonial);
}

function goToTestimonial(index) {
    currentTestimonial = index;
    showTestimonial(currentTestimonial);
}

// Auto-play do carrossel (6 segundos)
let testimonialAutoplay = setInterval(() => {
    moveTestimonial(1);
}, 6000);

// Pausar auto-play ao interagir
const testimonialWrapper = document.querySelector('.testimonials-wrapper');
testimonialWrapper.addEventListener('mouseenter', () => {
    clearInterval(testimonialAutoplay);
});

testimonialWrapper.addEventListener('mouseleave', () => {
    testimonialAutoplay = setInterval(() => {
        moveTestimonial(1);
    }, 6000);
});

// Smooth scroll para navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Animação ao scroll - Intersection Observer
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -80px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animação
const animatedElements = document.querySelectorAll(
    '.about-content, .differential-item, .contact-wrapper, .footer-content'
);

animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    fadeInObserver.observe(el);
});

// Efeito parallax suave no header
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('.header');
    
    if (header && scrolled < window.innerHeight) {
        header.style.transform = `translateY(${scrolled * 0.5}px)`;
        header.style.opacity = 1 - (scrolled / 800);
    }
});

// Validação e envio do formulário
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formInputs = contactForm.querySelectorAll('input, select, textarea');
    let isFormValid = true;
    
    formInputs.forEach(input => {
        if (input.hasAttribute('required') && !input.value.trim()) {
            isFormValid = false;
            input.style.borderColor = '#ef4444';
            
            // Adicionar shake animation
            input.classList.add('shake');
            setTimeout(() => input.classList.remove('shake'), 500);
        } else {
            input.style.borderColor = '#e2e8f0';
        }
    });
    
    if (isFormValid) {
        // Animação de sucesso
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Enviando...';
        submitBtn.style.background = '#10b981';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.textContent = '✓ Enviado com Sucesso!';
            
            setTimeout(() => {
                alert('Obrigado pelo contato! Retornaremos em breve.');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 1500);
        }, 1000);
    } else {
        // Scroll para o primeiro campo com erro
        const firstError = contactForm.querySelector('input[style*="border-color: rgb(239, 68, 68)"]');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstError.focus();
        }
    }
});

// Limpar erro ao digitar
contactForm.querySelectorAll('input, select, textarea').forEach(input => {
    input.addEventListener('input', () => {
        input.style.borderColor = '#e2e8f0';
    });
    
    input.addEventListener('focus', () => {
        input.style.borderColor = '#3b82f6';
    });
    
    input.addEventListener('blur', () => {
        if (!input.value.trim() && input.hasAttribute('required')) {
            input.style.borderColor = '#e2e8f0';
        }
    });
});

// Adicionar classe de scroll ao nav
let lastScroll = 0;
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        nav.style.background = 'rgba(30, 58, 138, 0.95)';
        nav.style.backdropFilter = 'blur(10px)';
        nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        nav.style.padding = '15px 50px';
    } else {
        nav.style.background = 'transparent';
        nav.style.backdropFilter = 'none';
        nav.style.boxShadow = 'none';
        nav.style.padding = '25px 50px';
    }
    
    lastScroll = currentScroll;
});

// Animação de contagem para estatísticas
const stats = document.querySelectorAll('.stat-number');
let statsAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            statsAnimated = true;
            stats.forEach(stat => {
                const target = parseInt(stat.textContent);
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        stat.textContent = Math.floor(current) + (stat.textContent.includes('+') ? '+' : '') + 
                                          (stat.textContent.includes('%') ? '%' : '');
                        requestAnimationFrame(updateCounter);
                    } else {
                        stat.textContent = target + (stat.textContent.includes('+') ? '+' : '') + 
                                          (stat.textContent.includes('%') ? '%' : '');
                    }
                };
                
                updateCounter();
            });
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// Adicionar estilo de shake para validação
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    .shake {
        animation: shake 0.5s;
    }
`;
document.head.appendChild(style);

// Log de carregamento
console.log('Dr. Pedro Morgan - Website carregado com sucesso! ✨');

// contato por forms
 const contactForm2 = document.getElementById("contactForm");

  contactForm2.addEventListener("submit", function (e) {
    e.preventDefault();

    const inputs = contactForm2.querySelectorAll("input, select, textarea");

    const nome = inputs[0].value;
    const email = inputs[1].value;
    const telefone = inputs[2].value;
    const tratamento = inputs[3].options[inputs[3].selectedIndex].text;
    const mensagem = inputs[4].value || "Não informada";

    const texto = `
Olá, gostaria de solicitar uma avaliação.

*Nome:* ${nome}
*Email:* ${email}
*Telefone:* ${telefone}
*Tratamento:* ${tratamento}

*Mensagem:*
${mensagem}
    `;

    const whatsappURL = `https://api.whatsapp.com/send?phone=5584981412650&text=${encodeURIComponent(texto)}`;

    window.open(whatsappURL, "_blank");

    contactForm2.reset();
  });