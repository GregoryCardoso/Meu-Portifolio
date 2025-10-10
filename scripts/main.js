document.addEventListener("DOMContentLoaded", function () {

    // Navbar Mobile 
    const mobileBtn = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden'); // abre/fecha menu

            const spans = mobileBtn.querySelectorAll('span');

            if (!mobileBtn.classList.contains('open')) {
                // Transformar hambúrguer em X
                spans[0].style.transform = 'rotate(45deg) translateY(11px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translateY(-11px)';
            } else {
                // Voltar para hambúrguer
                spans[0].style.transform = 'rotate(0) translateY(0)';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'rotate(0) translateY(0)';
            }

            mobileBtn.classList.toggle('open');
        });
    }



    // Dark mode - desktop + mobile
    const toggle = document.getElementById('toggle-theme');
    const toggleMobileTheme = document.getElementById('toggle-theme-mobile');
    const html = document.documentElement;

    const themeSwitch = document.getElementById('theme-switch');
    const themeIcon = document.getElementById('theme-icon');

    const themeSwitchMobile = document.getElementById('theme-switch-mobile');
    const themeIconMobile = document.getElementById('theme-icon-mobile');

    // Atualiza switch animado e ícones
    function updateSwitch() {
        const isDark = html.classList.contains('dark');

        // Desktop
        themeSwitch.style.left = isDark ? '32px' : '4px';
        themeIcon.textContent = isDark ? '🌙' : '☀️';

        // Mobile
        if (themeSwitchMobile) {
            themeSwitchMobile.style.left = isDark ? '32px' : '4px';
            themeIconMobile.textContent = isDark ? '🌙' : '☀️';
        }
    }

    // Aplica preferência anterior ao carregar a página
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        html.classList.add('dark');
    } else {
        html.classList.remove('dark');
    }
    updateSwitch();

    // Toggle desktop
    if (toggle) {
        toggle.addEventListener('click', () => {
            html.classList.toggle('dark');
            localStorage.theme = html.classList.contains('dark') ? 'dark' : 'light';
            updateSwitch();
            applyWordmarkState();
        });
    }

    // Toggle mobile
    if (toggleMobileTheme) {
        toggleMobileTheme.addEventListener('click', () => {
            html.classList.toggle('dark');
            localStorage.theme = html.classList.contains('dark') ? 'dark' : 'light';
            updateSwitch();
            applyWordmarkState();
        });
    }

    // função de scroll suave pro menu
function scrollToSection(target, duration = 1200) {
    const element = document.querySelector(target);
    const navbarHeight = 80; // altura da navbar
    const extraOffset = 130;  // quanto mais para baixo quer que fique o conteúdo
    const start = window.scrollY;
    const end = element.getBoundingClientRect().top + start - navbarHeight - extraOffset;
    const distance = end - start;
    let startTime = null;

    function animation(currentTime) {
        if (!startTime) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        const ease = progress < 0.5
            ? 2 * progress * progress
            : -1 + (4 - 2 * progress) * progress;

        window.scrollTo(0, start + distance * ease);

        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        }
    }

    requestAnimationFrame(animation);
}

// Links da navbar
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        scrollToSection(this.getAttribute('href'), 1200);
    });
});

  // Alternância entre hard e soft skills
        const btnHard = document.getElementById('btn-hard');
        const btnSoft = document.getElementById('btn-soft');
        const hardList = document.getElementById('hard-skills-list');
        const softList = document.getElementById('soft-skills-list');

        // Estado inicial: Hard Skills selecionado
        btnHard.classList.add('bg-teal-600', 'text-white');
        btnHard.classList.remove('bg-gray-200', 'dark:bg-gray-700', 'text-gray-800', 'dark:text-gray-100');
        btnSoft.classList.remove('bg-teal-600', 'text-white');
        btnSoft.classList.add('bg-gray-200', 'dark:bg-gray-700', 'text-gray-800', 'dark:text-gray-100');
        hardList.classList.remove('hidden');
        softList.classList.add('hidden');

        btnHard.addEventListener('click', function () {
            btnHard.classList.add('bg-teal-600', 'text-white');
            btnHard.classList.remove('bg-gray-200', 'dark:bg-gray-700', 'text-gray-800', 'dark:text-gray-100');
            btnSoft.classList.remove('bg-teal-600', 'text-white');
            btnSoft.classList.add('bg-gray-200', 'dark:bg-gray-700', 'text-gray-800', 'dark:text-gray-100');
            hardList.classList.remove('hidden');
            softList.classList.add('hidden');
        });
        btnSoft.addEventListener('click', function () {
            btnSoft.classList.add('bg-teal-600', 'text-white');
            btnSoft.classList.remove('bg-gray-200', 'dark:bg-gray-700', 'text-gray-800', 'dark:text-gray-100');
            btnHard.classList.remove('bg-teal-600', 'text-white');
            btnHard.classList.add('bg-gray-200', 'dark:bg-gray-700', 'text-gray-800', 'dark:text-gray-100');
            softList.classList.remove('hidden');
            hardList.classList.add('hidden');
        });
        
    // carrega 10 pontinhos onde '{pontinhos}' aparece
    function renderSkillDots() {
        // de 0 a 10, ajustar conforme o nivel.
        const defaults = {
            // Frontend
            'HTML5': 9,
            'CSS3': 8,
            'JavaScript': 8,
            'Tailwind CSS': 6,
            'Next.js': 4,
            // Backend
            'Java': 7,
            'PHP': 3,
            'Python': 7,
            'MySQL': 8,
            'MongoDB': 4,
            'Redis': 3,
            'Node.js': 7,
            'TypeScript': 7,
            // Ferramentas
            'Docker': 3,
            'GitHub': 7,
            'Git': 7,
            'Linux': 5,
            'Firebase': 6,
            'Vercel': 6
        };

        const placeholders = Array.from(document.querySelectorAll('div.flex.space-x-1')).filter(d => d.textContent.trim() === '{pontinhos}');

        placeholders.forEach(container => {
            const parent = container.parentElement;
            const nameEl = parent ? parent.querySelector('img') : null;
            let skillName = nameEl ? nameEl.alt.trim() : null;

            let level = 0;
            const dataLevel = container.getAttribute('data-level');
            if (dataLevel !== null) {
                const n = parseInt(dataLevel, 10);
                if (!isNaN(n)) level = Math.max(0, Math.min(10, n));
            } else if (skillName && defaults[skillName] !== undefined) {
                level = defaults[skillName];
            } else {
                level = 5; // fallback
            }

            const dots = [];
            for (let i = 1; i <= 10; i++) {
                if (i <= level) {
                    dots.push('<span class="w-3 h-3 rounded-full bg-teal-500" aria-hidden="true"></span>');
                } else {
                    dots.push('<span class="w-3 h-3 rounded-full bg-teal-200 dark:bg-gray-600" aria-hidden="true"></span>');
                }
            }

            container.innerHTML = dots.join('\n');
            if (skillName) container.setAttribute('title', skillName + ' — ' + level + '/10');
        });
    }

    // carregar skills
    renderSkillDots();

});
