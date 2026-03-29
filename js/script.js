// ============ CURSOR CUSTOMIZADO ============
const cursor = document.getElementById('cursor');
let cursorX = 0;
let cursorY = 0;
let targetX = 0;
let targetY = 0;

document.addEventListener('mousemove', (e) => {
  targetX = e.clientX;
  targetY = e.clientY;
});

function animateCursor() {
  cursorX += (targetX - cursorX) * 0.2;
  cursorY += (targetY - cursorY) * 0.2;
  
  cursor.style.left = cursorX - 15 + 'px';
  cursor.style.top = cursorY - 15 + 'px';
  
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Esconder cursor quando sair da janela
document.addEventListener('mouseenter', () => {
  cursor.style.opacity = '1';
});

document.addEventListener('mouseleave', () => {
  cursor.style.opacity = '0';
});

// ============ SCROLL REVEAL ANIMATION ============
const revealElements = document.querySelectorAll('.reveal');

function revealOnScroll() {
  revealElements.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (elementTop < windowHeight - 100) {
      el.classList.add('show');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Executar na carga

// ============ NAVEGAÇÃO SUAVE ============
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      
      // Fechar menu em mobile se necessário
      const navMenu = document.getElementById('navMenu');
      navMenu.classList.remove('active');
    }
  });
});

// ============ NAVBAR RESPONSIVA ============
const navMenu = document.getElementById('navMenu');

// Adicionar efeito ao scrollar
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  if (scrollTop > 100) {
    navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
  } else {
    navbar.style.boxShadow = 'none';
  }
  
  lastScrollTop = scrollTop;
});

// ============ ADICIONAR CLASSE REVEAL A ELEMENTOS ============
const cards = document.querySelectorAll('.skill-card, .project-card, .contact-btn');
cards.forEach(card => {
  card.classList.add('reveal');
});

const aboutElements = document.querySelectorAll('.about-text, .about-stats, .stat-item');
aboutElements.forEach(el => {
  el.classList.add('reveal');
});

// ============ ANIMAÇÃO DE FADE IN INICIAL ============
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  
  setTimeout(() => {
    document.body.style.transition = 'opacity 1s ease';
    document.body.style.opacity = '1';
  }, 100);
});

// ============ EFEITO PARALLAX (Opcional) ============
const heroSection = document.querySelector('.hero');

if (heroSection) {
  window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    const elements = heroSection.querySelectorAll('.floating-box');
    
    elements.forEach((el, index) => {
      el.style.transform = `translateY(${scrollPosition * 0.5 * (index + 1)}px)`;
    });
  });
}

// ============ VALIDAÇÃO & INTERAÇÕES ============
console.log('%c🚀 Portfolio carregado com sucesso!', 'color: #667eea; font-size: 16px; font-weight: bold;');

// Ativar reveal no carregamento
document.addEventListener('DOMContentLoaded', () => {
  console.log('%cSeu portfolio está pronto para impressionar! ✨', 'color: #00d4ff; font-size: 14px;');
});
