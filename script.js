// ===== FUNCIONALIDAD DE TEMA OSCURO/CLARO =====

// Obtener elementos del DOM
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');

// Función para establecer el tema
function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Actualizar icono
    if (theme === 'dark') {
        themeIcon.className = 'fas fa-sun';
        themeToggle.setAttribute('aria-label', 'Cambiar a modo claro');
    } else {
        themeIcon.className = 'fas fa-moon';
        themeToggle.setAttribute('aria-label', 'Cambiar a modo oscuro');
    }
}

// Función para cambiar el tema
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

// Inicializar tema al cargar la página
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Usar tema guardado, preferencia del sistema o tema claro por defecto
    if (savedTheme) {
        setTheme(savedTheme);
    } else if (systemPrefersDark) {
        setTheme('dark');
    } else {
        setTheme('light');
    }
}

// ===== TOGGLE DE NAVEGACIÓN MÓVIL =====

const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    
    // Actualizar atributo aria-expanded para accesibilidad
    const isExpanded = navMenu.classList.contains('active');
    navToggle.setAttribute('aria-expanded', isExpanded);
}

// ===== DESPLAZAMIENTO SUAVE =====

function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            // Si es el enlace de inicio, ir al top
            if (targetId === '#inicio') {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }
            
            const target = document.querySelector(targetId);
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Cerrar menú móvil si está abierto
                if (navMenu.classList.contains('active')) {
                    toggleMobileMenu();
                }
            }
        });
    });
}

// ===== EFECTOS DE SCROLL =====

function setupScrollEffects() {
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }
    });
}

// ===== OBSERVER PARA ANIMACIONES =====

function setupAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar todas las tarjetas para animación
    const cards = document.querySelectorAll('.method-card, .myth-card, .masculinity-card, .right-card, .resource-card');
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// ===== CONTADOR DE VISITAS SIMPLE =====

function setupVisitCounter() {
    if (!localStorage.getItem('firstVisit')) {
        localStorage.setItem('firstVisit', new Date().toISOString());
        console.log('¡Bienvenido/a a tu primera visita!');
    }
}

// ===== DETECCIÓN DE TECLAS DE ACCESIBILIDAD =====

function setupAccessibility() {
    document.addEventListener('keydown', (e) => {
        // Tecla Tab para navegación por teclado
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
    });
}

// ===== INICIALIZAR TODO CUANDO EL DOM ESTÉ CARGADO =====

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar tema
    initializeTheme();
    
    // Configurar event listeners
    themeToggle.addEventListener('click', toggleTheme);
    navToggle.addEventListener('click', toggleMobileMenu);
    
    // Configurar otras funcionalidades
    setupSmoothScrolling();
    setupScrollEffects();
    setupAnimations();
    setupVisitCounter();
    setupAccessibility();
    
    // Cerrar menú móvil al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav') && navMenu.classList.contains('active')) {
            toggleMobileMenu();
        }
    });
    
    // Cerrar menú móvil al redimensionar la ventana (si se cambia a escritorio)
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
            toggleMobileMenu();
        }
    });
    
    // Mensaje de consola de bienvenida
    console.log('🌐 Salud Sexual - Web cargada correctamente');
    console.log('💡 Consejo: Usa el botón de tema para cambiar entre modo claro y oscuro');
});

// ===== DETECCIÓN DE PREFERENCIAS DEL SISTEMA EN TIEMPO REAL =====

// Escuchar cambios en la preferencia de tema del sistema
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    // Solo cambiar si el usuario no ha establecido una preferencia manual
    if (!localStorage.getItem('theme')) {
        setTheme(e.matches ? 'dark' : 'light');
    }
});