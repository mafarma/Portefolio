const translations = {
    fr: {
        "nav.home": "Accueil", "nav.projects": "Projets", "nav.experience": "Parcours", "nav.contact": "Contact",
        "hero.greeting": "Disponible pour de nouveaux projets",
        "hero.cta_work": "Mes Projets", "hero.cta_contact": "Contactez-moi",
        "about.p1": "Ingénieur de conception spécialisé en Data Science & IA.",
        "projects.title": "Réalisations Phares", "experience.title": "Parcours Professionnel",
        "stack.title": "Expertise Technique"
    },
    en: {
        "nav.home": "Home", "nav.projects": "Projects", "nav.experience": "Experience", "nav.contact": "Contact",
        "hero.greeting": "Available for new projects",
        "hero.cta_work": "My Projects", "hero.cta_contact": "Contact Me",
        "about.p1": "Design Engineer specialized in Data Science & AI.",
        "projects.title": "Key Achievements", "experience.title": "Professional Journey",
        "stack.title": "Technical Expertise"
    }
};

const projectData = [
    { title: "Predictive Health AI", fr_desc: "Deep Learning pour la prévision épidémiologique (R² = 0.94).", img: "data_analyse_graphe/prediction_vs_reel_R2_0.94.png", tech: ["Python", "TensorFlow"], size: "large" },
    { title: "Aucode.BF", fr_desc: "E-commerce React Native haut de gamme.", img: "AppliMobile/AucodeBFHome.jpg", tech: ["React Native", "Expo"], size: "wide" },
    { title: "eGESTM (WinDev)", fr_desc: "Gestion pharmaceutique utilisée dans plusieurs villes.", img: "appliWindev/GestMHome.jpg", tech: ["WinDev"], size: "small" },
    { title: "CaisseFacile", fr_desc: "POS ultra-rapide pour alimentations.", img: "appliWindev/StockFacileHome.jpg", tech: ["WinDev"], size: "small" },
    { title: "Data Scraping Engine", fr_desc: "Collecte automatisée via BeautifulSoup & Selenium.", img: "data_analyse_graphe/diagrameTraitementData.png", tech: ["Python", "Scraping"], size: "wide" }
];

const stackCategories = [
    {
        name: "IA & Data Science",
        items: [
            { name: "Python", icon: "devicon-python-plain colored" },
            { name: "PyTorch", icon: "devicon-pytorch-original colored" },
            { name: "TensorFlow", icon: "devicon-tensorflow-original colored" },
            { name: "Pandas", icon: "devicon-pandas-original colored" },
            { name: "Scikit-Learn", icon: "devicon-scikitlearn-plain colored" }
        ]
    },
    {
        name: "Backend & Databases",
        items: [
            { name: "MySQL", icon: "devicon-mysql-original colored" },
            { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
            { name: "SQLite", icon: "devicon-sqlite-plain colored" },
            { name: "HFSQL", icon: "logo-windev.svg", isCustom: true },
            { name: "PocketBase", icon: "fa-solid fa-database" }
        ]
    },
    {
        name: "Frontend & Mobile",
        items: [
            { name: "React Native", icon: "devicon-react-original colored" },
            { name: "Flutter", icon: "devicon-flutter-plain colored" },
            { name: "React JS", icon: "devicon-react-original colored" },
            { name: "WinDev", icon: "logo-windev.svg", isCustom: true }
        ]
    },
    {
        name: "DevOps & Tools",
        items: [
            { name: "Git", icon: "devicon-git-plain colored" },
            { name: "Docker", icon: "devicon-docker-plain colored" },
            { name: "Jenkins", icon: "devicon-jenkins-line colored" },
            { name: "GitHub Actions", icon: "devicon-github-original colored" }
        ]
    }
];

const experienceData = [
    { date: "Depuis Oct. 2025", company: "Aucode.BF / FasoCouture", fr_role: "Ingénieur Full-stack Mobile", en_role: "Full-stack Mobile Engineer" },
    { date: "2024", company: "UVBF (Master 2)", fr_role: "Data Scientist / IA", en_role: "Data Scientist / AI" },
    { date: "Depuis 2021", company: "Projets WinDev (eGestM)", fr_role: "Concepteur Logiciel", en_role: "Software Designer" }
];

document.addEventListener('DOMContentLoaded', () => {
    let currentLang = localStorage.getItem('lang') || 'fr';
    let currentTheme = localStorage.getItem('theme') || 'dark';

    const applyTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        document.getElementById('theme-toggle').innerHTML = theme === 'dark' ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
        localStorage.setItem('theme', theme);
    };
    document.getElementById('theme-toggle').onclick = () => applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    applyTheme(currentTheme);

    const type = () => {
        const roles = currentLang === 'fr' ? ["Ingénieur IA", "Data Scientist", "Dév Full-stack", "Expert Scraping"] : ["AI Engineer", "Data Scientist", "Full-stack Dev", "Scraping Specialist"];
        let roleIdx = 0, charIdx = 0, isDeleting = false;
        const innerType = () => {
            const currentRole = roles[roleIdx];
            document.getElementById('typing-text').textContent = currentRole.substring(0, isDeleting ? charIdx - 1 : charIdx + 1);
            charIdx += isDeleting ? -1 : 1;
            if (!isDeleting && charIdx === currentRole.length) { setTimeout(() => isDeleting = true, 2000); }
            else if (isDeleting && charIdx === 0) { isDeleting = false; roleIdx = (roleIdx + 1) % roles.length; }
            setTimeout(innerType, isDeleting ? 50 : 100);
        };
        innerType();
    };

    const render = () => {
        // Render Projects
        document.getElementById('projects-container').innerHTML = projectData.map(p => `
            <div class="bento-item ${p.size} reveal">
                <div class="bento-img"><img src="${p.img}" alt="${p.title}" onerror="this.src='https://via.placeholder.com/400x280'"></div>
                <div class="bento-content">
                    <h3>${p.title}</h3>
                    <p>${p.fr_desc}</p>
                    <div class="p-tech">${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
                </div>
            </div>
        `).join('');

        // Render Stack Categories
        document.getElementById('stack-container').innerHTML = stackCategories.map(cat => `
            <div class="stack-category reveal">
                <h3>${cat.name}</h3>
                <div class="tech-grid">
                    ${cat.items.map(item => `
                        <div class="tech-card">
                            ${item.isCustom ? `<img src="${item.icon}">` : `<i class="${item.icon}"></i>`}
                            <span>${item.name}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('');

        // Render Timeline
        document.getElementById('timeline-container').innerHTML = experienceData.map((exp, idx) => `
            <div class="timeline-item ${idx % 2 === 0 ? 'left' : 'right'} reveal">
                <div class="t-card">
                    <span style="color:var(--primary); font-weight:800;">${exp.date}</span>
                    <h3 style="margin:10px 0;">${exp.company}</h3>
                    <h4 style="color:var(--accent)">${currentLang === 'fr' ? exp.fr_role : exp.en_role}</h4>
                </div>
            </div>
        `).join('');

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[currentLang][key]) el.textContent = translations[currentLang][key];
        });
    };

    const createFloatingIcons = () => {
        const container = document.getElementById('floating-icons');
        const icons = ['devicon-python-plain', 'devicon-react-original', 'devicon-pytorch-original', 'devicon-docker-plain'];
        for (let i = 0; i < 15; i++) {
            const icon = document.createElement('i');
            icon.className = `colored ${icons[Math.floor(Math.random() * icons.length)]}`;
            icon.style.left = Math.random() * 100 + 'vw';
            icon.style.top = Math.random() * 100 + 'vh';
            icon.style.animationDuration = (Math.random() * 10 + 15) + 's';
            icon.style.position = 'absolute';
            icon.style.opacity = '0.1';
            icon.style.fontSize = '2rem';
            container.appendChild(icon);
        }
    };

    updateLang = (lang) => { currentLang = lang; render(); };
    document.getElementById('btn-fr').onclick = () => updateLang('fr');
    document.getElementById('btn-en').onclick = () => updateLang('en');
    
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('active'); });
    }, { threshold: 0.1 });

    render(); type(); createFloatingIcons();
    setInterval(() => document.querySelectorAll('.reveal').forEach(el => observer.observe(el)), 500);
});
