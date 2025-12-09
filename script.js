// script.js - JavaScript completo com sistema de temas

// =========================================
// SISTEMA DE TEMAS (DARK/WHITE)
// =========================================
const themeSwitch = document.getElementById('themeSwitch');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

// Verificar tema salvo ou preferência do sistema
const currentTheme = localStorage.getItem('theme') || 
    (prefersDarkScheme.matches ? 'dark' : 'light');

// Aplicar tema inicial
document.documentElement.setAttribute('data-theme', currentTheme);
if (themeSwitch) {
    themeSwitch.checked = currentTheme === 'dark';
}

// Alternar tema
if (themeSwitch) {
    themeSwitch.addEventListener('change', function() {
        const newTheme = this.checked ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Mostrar notificação
        showNotification(`Tema alterado para ${newTheme === 'dark' ? 'escuro' : 'claro'}`, 'success');
    });
}

// =========================================
// MENU HAMBURGUER PARA MOBILE
// =========================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Bloquear scroll quando menu está aberto
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// =========================================
// NAVEGAÇÃO SUAVE E HIGHLIGHT ATIVO
// =========================================
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// =========================================
// BOTÃO VOLTAR AO TOPO
// =========================================
const backToTopButton = document.getElementById('backToTop');

if (backToTopButton) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });
    
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// =========================================
// ATUALIZAR ANO ATUAL NO FOOTER
// =========================================
const currentYearElement = document.getElementById('currentYear');
if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}

// =========================================
// FORMULÁRIO DE CONTATO COM FORMSPREE
// =========================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Coletar dados do formulário
        const formData = new FormData(this);
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Validação dos campos
        const name = this.querySelector('#name').value.trim();
        const email = this.querySelector('#email').value.trim();
        const message = this.querySelector('#message').value.trim();
        
        // Validação simples
        if (!name || !email || !message) {
            showNotification('Por favor, preencha todos os campos.', 'error');
            return;
        }
        
        // Validar email
        if (!isValidEmail(email)) {
            showNotification('Por favor, insira um email válido.', 'error');
            return;
        }
        
        // Mostrar estado de carregamento
        submitBtn.innerHTML = '<span class="spinner"></span> Enviando...';
        submitBtn.disabled = true;
        
        try {
            // Enviar para Formspree
            const response = await fetch(this.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                showNotification('Mensagem enviada com sucesso! Entrarei em contato em breve.', 'success');
                this.reset();
                
                // Redirecionar para página de sucesso após 2 segundos
                setTimeout(() => {
                    window.location.href = "https://formspree.io/thanks";
                }, 2000);
                
            } else {
                showNotification('Erro ao enviar mensagem. Tente novamente.', 'error');
            }
            
        } catch (error) {
            console.error('Erro:', error);
            showNotification('Erro de conexão. Verifique sua internet e tente novamente.', 'error');
        } finally {
            // Restaurar botão
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// =========================================
// VALIDAÇÃO DE EMAIL
// =========================================
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// =========================================
// SISTEMA DE NOTIFICAÇÃO
// =========================================
function showNotification(message, type = 'info') {
    // Remover notificação existente
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Criar nova notificação
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Adicionar ao corpo
    document.body.appendChild(notification);
    
    // Mostrar com animação
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Fechar notificação
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
    
    // Auto-fechar após 5 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

// =========================================
// ANIMAR BARRAS DE SKILL QUANDO VISÍVEIS
// =========================================
const skillBars = document.querySelectorAll('.skill-progress');

function animateSkillBars() {
    skillBars.forEach(bar => {
        const barPosition = bar.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (barPosition < screenPosition) {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = width;
            }, 300);
        }
    });
}

window.addEventListener('scroll', animateSkillBars);
window.addEventListener('load', animateSkillBars);

// =========================================
// ANIMAÇÃO DE ENTRADA DOS ELEMENTOS
// =========================================
function animateOnScroll() {
    const elements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Aplicar animações iniciais
document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// =========================================
// INICIALIZAR QUANDO A PÁGINA CARREGAR
// =========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfólio de Kaio Henrique carregado com sucesso!');
    
    // Adicionar classe show ao botão voltar ao topo se necessário
    if (backToTopButton && window.pageYOffset > 300) {
        backToTopButton.classList.add('show');
    }
    
    // Executar animações iniciais
    animateOnScroll();
    animateSkillBars();
});

// =========================================
// DETECTAR TECLAS DE ATALHO
// =========================================
document.addEventListener('keydown', function(e) {
    // Ctrl + D para alternar tema (apenas em desenvolvimento)
    if (e.ctrlKey && e.key === 'd') {
        e.preventDefault();
        if (themeSwitch) {
            themeSwitch.click();
        }
    }
    
    // Escape para fechar menu mobile
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
        hamburger.click();
    }
});