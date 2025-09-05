// Mobile Menu Toggle
const mobileMenu = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (mobileMenu) {
    mobileMenu.addEventListener('click', () => {
        navLinks?.classList.toggle('active');
    });
}

// Scroll suave com offset do header fixo
const header = document.querySelector('header');

/** Calcula o offset com base na altura atual do header (dinâmico)*/
function getHeaderOffset() {
    const headerHeight = header ? header.getBoundingClientRect().height : 0;
    // margem extra para dar "respiração"
    const extra = 8;
    return headerHeight + extra;
}

/**Faz o scroll suave até o elemento alvo, considerando o offset do header.*/
function smoothScrollTo(targetEl) {
    if (!targetEl) return;
    const rect = targetEl.getBoundingClientRect();
    const targetY = rect.top + window.pageYOffset - getHeaderOffset();

    window.scrollTo({
        top: Math.max(0, targetY),
        behavior: 'smooth',
    });
}

// Intercepta cliques em âncoras internas e aplica o deslocamento
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Ignora "#" vazio ou links externos
        if (!href || href === '#') return;

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();

        // Fecha o menu mobile ao navegar
        navLinks?.classList.remove('active');

        // Aplica o scroll com offset
        smoothScrollTo(target);

        history.pushState(null, '', href);
    });
});

// Se a página carregar já com hash (ex.: .../index.html#countdown), ajusta a posição
window.addEventListener('load', () => {
    if (location.hash) {
        const target = document.querySelector(location.hash);
        if (target) {
            // Pequeno timeout para garantir que o layout esteja pronto
            setTimeout(() => smoothScrollTo(target), 50);
        }
    }
});

window.addEventListener('hashchange', () => {
    if (location.hash) {
        const target = document.querySelector(location.hash);
        if (target) smoothScrollTo(target);
    }
});

// Countdown Timer
function updateCountdown() {
    const now = new Date().getTime();
    const currentYear = new Date().getFullYear();

    // Aniversário: 6 de maio (mês 4 pois é 0-indexado)
    let targetDate = new Date(currentYear, 4, 6);

    // Se já passou este ano, ajusta para o próximo
    if (now > targetDate.getTime()) {
        targetDate = new Date(currentYear + 1, 4, 6);
    }

    const distance = targetDate.getTime() - now;

    if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');

        if (daysEl) daysEl.textContent = String(days).padStart(3, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    } else {
        // É o aniversário! 🎉
        const ids = ['days', 'hours', 'minutes', 'seconds'];
        ids.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.textContent = id === 'days' ? '000' : '00';
        });
        const countdownTitle = document.querySelector('.countdown-section h2');
        if (countdownTitle) countdownTitle.innerHTML = '🎉 Feliz Aniversário! 🎉';
    }
}

// Idade e dias vividos
function calculateAge() {
    const birthDate = new Date(2004, 4, 6); // 6/5/2004 (mês 4)
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    const timeDiff = today.getTime() - birthDate.getTime();
    const daysLived = Math.floor(timeDiff / (1000 * 60 * 60 * 24));

    const yearsOldEl = document.getElementById('years-old');
    const daysLivedEl = document.getElementById('days-lived');

    if (yearsOldEl) yearsOldEl.textContent = age;
    if (daysLivedEl) daysLivedEl.textContent = daysLived.toLocaleString();
}

// Inicialização countdown/idade
updateCountdown();
calculateAge();
const countdownInterval = setInterval(updateCountdown, 1000);

// Intersection Observer para animações (animate.css)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationDelay = '0.2s';
            entry.target.style.animationFillMode = 'both';
        }
    });
}, observerOptions);

document.querySelectorAll('.animate__animated').forEach(el => {
    observer.observe(el);
});