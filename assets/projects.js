// ═══════════════════════════════════════════════
//  projects.js — Aayushi Shah Portfolio
// ═══════════════════════════════════════════════

const PROJECTS = [
    {
        tag: "AgriTech · AI Chatbot",
        title: "AgriBotX",
        descDesktop: `An AI-assisted platform built to support farmers with real-time agricultural information and instant query resolution.<br><br>Combines weather detection, live crop market prices, an AI chatbot for farmer queries, and a crop photo scanner in one accessible interface.`,
        descMobile: `AI-assisted farmer platform with weather detection, real-time crop prices, AI chatbot and crop photo scanner.`,
        stack: ["HTML", "CSS", "JavaScript", "Ratufa"],
        img: "assets/projects/agribotx.svg",
        youtube: null,
        github: null,
        live: null
    },
    {
        tag: "Game Development",
        title: "Pixel Wings",
        descDesktop: `A retro pixel-art game featuring complete gameplay mechanics, built without external API dependencies.<br><br>Includes game controls, obstacle logic, level design, scoring system, in-game store, power-ups, retro pixel art, theme integration and interactive UI.`,
        descMobile: `Retro pixel-art game with obstacle logic, levels, scoring, power-ups, in-game store and API-free gameplay.`,
        stack: ["HTML5", "CSS3", "JavaScript", "Python (Pygame)", "MySQL"],
        img: "assets/projects/pixel-wings.svg",
        youtube: null,
        github: null,
        live: null
    },
    {
        tag: "Full Stack · Event Management",
        title: "Elevate Ventures",
        descDesktop: `An event management platform with event creation, ticket automation, payment integration, real-time notifications, attendee registration, dashboard analytics, Firebase backend and React.js UI deployed on Vercel.`,
        descMobile: `Full-stack event platform with ticketing, payments, notifications, analytics, Firebase and Vercel.`,
        stack: ["React.js", "TypeScript", "Firebase", "Vercel"],
        img: "assets/projects/elevate-ventures.svg",
        youtube: null,
        github: "https://github.com/aaiyushi2511/Elevate-Ventures",
        live: null
    },
    {
        tag: "Data Analysis · Sports Analytics",
        title: "IPL Analysis",
        descDesktop: `A Python data analysis project generating insights from IPL datasets — player rankings, team performance, player statistics and match trends.<br><br>Built with pandas, NumPy, Matplotlib, Seaborn and Kaggle datasets to practice exploratory data analysis and visualization.`,
        descMobile: `Python analysis of IPL data: player rankings, team performance, statistics and match trends.`,
        stack: ["Python", "pandas", "NumPy", "Matplotlib", "Seaborn", "Kaggle"],
        img: "assets/projects/ipl-analysis.svg",
        youtube: null,
        github: null,
        live: null
    },
    {
        tag: "Frontend · Web Form",
        title: "Elevate-Ventures-Form",
        descDesktop: `A responsive event request form for booking enquiries, with fields for event type, INR budget range, attendees, theme and custom suggestions, plus validation and instant submission feedback.`,
        descMobile: `Responsive event request form with validation, budget ranges and instant feedback.`,
        stack: ["HTML5", "CSS3"],
        img: "assets/projects/elevate-form.svg",
        youtube: null,
        github: "https://github.com/aaiyushi2511/Elevate-Ventures-Form",
        live: null
    },
    {
        tag: "Web Development Practicals",
        title: "WD — Web Development Lab",
        descDesktop: `A collection of self-contained web development practicals covering HTML tables, forms, frames, layouts and vanilla JavaScript interactions — built while strengthening front-end fundamentals.`,
        descMobile: `Hands-on HTML, CSS and JavaScript practicals covering tables, forms, frames and layouts.`,
        stack: ["HTML5", "CSS3", "JavaScript"],
        img: "assets/projects/wd.svg",
        youtube: null,
        github: "https://github.com/aaiyushi2511/WD",
        live: null
    }
];

const STEP = 2;
let rendered = 0;

// ── Button styles (shared) ────────────────────
const BTN_STYLE = `
    padding:15px 44px;
    background:transparent;
    border:1px solid #09c6c0;
    color:#09c6c0;
    border-radius:50px;
    font-weight:700;
    font-size:0.88rem;
    letter-spacing:1.5px;
    cursor:pointer;
    text-transform:uppercase;
    display:inline-flex;
    align-items:center;
    gap:10px;
    transition:all 0.3s ease;
    font-family:monospace;
`;

const WRAP_STYLE = `
    width:100%;
    display:flex;
    justify-content:center;
    margin-top:40px;
`;

// ── Build media ───────────────────────────────
function buildMedia(p) {
    if (p.youtube) {
        return `<iframe src="https://www.youtube.com/embed/${p.youtube}"
            title="${p.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen loading="lazy"></iframe>`;
    }
    if (p.img) {
        return `<div class="proj-media-overlay"></div><img src="${p.img}" alt="${p.title}" loading="lazy">`;
    }
    return `<div class="proj-media-placeholder"><i class="fas fa-image"></i></div>`;
}

// ── Build card ────────────────────────────────
function buildCard(p) {
    const isMobile = window.innerWidth <= 768;
    const desc = isMobile ? p.descMobile : p.descDesktop;
    const stackHTML = p.stack.map(s => `<span class="proj-stack-chip">${s}</span>`).join('');

    const githubBtn = p.github ? `<a href="${p.github}" target="_blank" rel="noopener noreferrer"
        class="proj-btn proj-btn--outline"
        style="flex:1;justify-content:center;padding:11px 8px;font-size:0.82rem;">
        <i class="fab fa-github"></i> GitHub</a>` : '';

    const liveBtn = p.live ? `<a href="${p.live}" target="_blank" rel="noopener noreferrer"
        class="proj-btn proj-btn--fill"
        style="flex:1;justify-content:center;padding:11px 8px;font-size:0.82rem;">
        <i class="fas fa-external-link-alt"></i> View Project</a>` : '';

    const card = document.createElement('article');
    card.className = 'proj-card';
    card.innerHTML = `
        <div class="proj-media">${buildMedia(p)}</div>
        <div class="proj-info">
            <span class="proj-tag">${p.tag}</span>
            <h3 class="proj-title">${p.title}</h3>
            <p class="proj-desc">${desc}</p>
            <div class="proj-stack">${stackHTML}</div>
            <div class="proj-buttons" style="flex-direction:row;flex-wrap:wrap;">${githubBtn}${liveBtn}</div>
        </div>`;

    card.style.cssText = 'opacity:0;transform:translateY(50px) scale(0.97);transition:opacity 0.55s ease,transform 0.55s cubic-bezier(0.34,1.56,0.64,1);';
    return card;
}

// ── Render batch ──────────────────────────────
function renderBatch(from, to) {
    const list = document.getElementById('projectsList');
    if (!list) return;
    const newCards = [];
    for (let i = from; i < to; i++) {
        const card = buildCard(PROJECTS[i]);
        card.style.transitionDelay = `${(i - from) * 0.1}s`;
        list.appendChild(card);
        newCards.push(card);
    }
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            newCards.forEach(c => {
                c.style.opacity = '1';
                c.style.transform = 'translateY(0) scale(1)';
            });
            setTimeout(() => newCards.forEach(c => c.style.transitionDelay = '0s'), 700);
        });
    });
    if (window.AOS) AOS.refresh();
}

// ── Sync buttons ──────────────────────────────
function syncButtons() {
    const moreWrap = document.getElementById('_projMore');
    const lessWrap = document.getElementById('_projLess');

    if (moreWrap) moreWrap.style.display = rendered < PROJECTS.length  ? 'flex' : 'none';
    if (lessWrap) lessWrap.style.display = rendered >= PROJECTS.length ? 'flex' : 'none';
}

// ── Show More ─────────────────────────────────
window.showMoreProjects = function () {
    if (rendered >= PROJECTS.length) return;
    const next = Math.min(rendered + STEP, PROJECTS.length);
    renderBatch(rendered, next);
    rendered = next;
    syncButtons();
};

// ── Show Less ─────────────────────────────────
window.showLessProjects = function () {
    const list = document.getElementById('projectsList');
    if (!list) return;
    Array.from(list.querySelectorAll('.proj-card')).forEach((c, i) => {
        if (i >= STEP) {
            c.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            c.style.opacity = '0';
            c.style.transform = 'translateY(30px)';
            setTimeout(() => c.remove(), 320);
        }
    });
    rendered = STEP;
    setTimeout(() => {
        syncButtons();
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 350);
};

// ── Init ──────────────────────────────────────
function initProjects() {
    const list = document.getElementById('projectsList');
    if (!list || !PROJECTS.length) return;

    // Inject "View More" button right after the list
    const moreWrap = document.createElement('div');
    moreWrap.id = '_projMore';
    moreWrap.style.cssText = WRAP_STYLE + 'display:none;';
    const moreBtn = document.createElement('button');
    moreBtn.style.cssText = BTN_STYLE;
    moreBtn.innerHTML = 'View More <i class="fas fa-chevron-down"></i>';
    moreBtn.onmouseenter = function() { this.style.background='#09c6c0'; this.style.color='#000'; this.style.transform='translateY(-3px)'; };
    moreBtn.onmouseleave = function() { this.style.background='transparent'; this.style.color='#09c6c0'; this.style.transform='translateY(0)'; };
    moreBtn.onclick = window.showMoreProjects;
    moreWrap.appendChild(moreBtn);

    // Inject "View Less" button after View More
    const lessWrap = document.createElement('div');
    lessWrap.id = '_projLess';
    lessWrap.style.cssText = WRAP_STYLE + 'display:none;';
    const lessBtn = document.createElement('button');
    lessBtn.style.cssText = BTN_STYLE;
    lessBtn.innerHTML = 'View Less <i class="fas fa-chevron-up"></i>';
    lessBtn.onmouseenter = function() { this.style.background='#09c6c0'; this.style.color='#000'; this.style.transform='translateY(-3px)'; };
    lessBtn.onmouseleave = function() { this.style.background='transparent'; this.style.color='#09c6c0'; this.style.transform='translateY(0)'; };
    lessBtn.onclick = window.showLessProjects;
    lessWrap.appendChild(lessBtn);

    // Insert both right after the list div
    list.insertAdjacentElement('afterend', lessWrap);
    list.insertAdjacentElement('afterend', moreWrap);

    // Render first batch
    const initial = Math.min(STEP, PROJECTS.length);
    renderBatch(0, initial);
    rendered = initial;
    syncButtons();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProjects);
} else {
    initProjects();
}