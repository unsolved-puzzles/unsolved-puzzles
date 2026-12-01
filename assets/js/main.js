/* ═══════════════════════════════════════════════════════════════
   main.js — Unsolved Puzzles
   Particle effects, scroll animations, finding filters
   ═══════════════════════════════════════════════════════════════ */

// ── Particles Background ──────────────────────────────────────

async function initParticles() {
    if (typeof tsParticles === 'undefined') return;

    await tsParticles.load("particles-bg", {
        fullScreen: false,
        particles: {
            number: { value: 30, density: { enable: true, area: 1000 } },
            color: { value: ["#d4af37", "#c0392b", "#a8a5a0"] },
            opacity: {
                value: { min: 0.1, max: 0.3 },
                animation: { enable: true, speed: 0.3, minimumValue: 0.05 }
            },
            size: {
                value: { min: 1, max: 3 },
            },
            move: {
                enable: true,
                speed: 0.3,
                direction: "none",
                random: true,
                outModes: "bounce",
            },
            links: { enable: false },
        },
        detectRetina: true,
    });
}

// ── Scroll Animations (GSAP) ──────────────────────────────────

function initScrollAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // Game cards
    gsap.utils.toArray('.game-card').forEach((card, i) => {
        gsap.from(card, {
            y: 40,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.15,
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none none",
            }
        });
    });

    // Contribute cards
    gsap.utils.toArray('.contribute-card').forEach((card, i) => {
        gsap.from(card, {
            y: 30,
            opacity: 0,
            duration: 0.5,
            delay: i * 0.1,
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none none",
            }
        });
    });

    // Finding cards (puzzle pages)
    gsap.utils.toArray('.finding-card').forEach((card, i) => {
        gsap.from(card, {
            y: 20,
            opacity: 0,
            rotation: (Math.random() - 0.5) * 4,
            duration: 0.4,
            delay: i * 0.08,
            clearProps: "opacity",
            scrollTrigger: {
                trigger: card,
                start: "top 90%",
                toggleActions: "play none none none",
            }
        });
    });

    // Theory & condition items
    gsap.utils.toArray('.theory-item, .condition-item').forEach((item, i) => {
        gsap.from(item, {
            x: -20,
            opacity: 0,
            duration: 0.5,
            delay: i * 0.1,
            clearProps: "opacity",
            scrollTrigger: {
                trigger: item,
                start: "top 85%",
                toggleActions: "play none none none",
            }
        });
    });
}

// ── Finding Card Rotations ────────────────────────────────────

function initCardRotations() {
    document.querySelectorAll('.finding-card').forEach(card => {
        const rotation = (Math.random() - 0.5) * 3; // -1.5 to +1.5 degrees
        card.style.setProperty('--rotation', `${rotation}deg`);
    });
}

// ── Findings Filter ───────────────────────────────────────────

function initFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.finding-card');
    const categories = document.querySelectorAll('.findings-category');
    const subcategories = document.querySelectorAll('.findings-subcategory');

    if (!buttons.length || !cards.length) return;

    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();

            // Update active button
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            cards.forEach(card => {
                if (filter === 'all' || card.dataset.status === filter) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });

            // Hide subcategory containers with no visible cards
            subcategories.forEach(sub => {
                const visibleCards = sub.querySelectorAll('.finding-card:not([style*="display: none"])');
                sub.style.display = visibleCards.length ? '' : 'none';
            });

            // Hide category containers with no visible cards
            categories.forEach(cat => {
                const visibleCards = cat.querySelectorAll('.finding-card:not([style*="display: none"])');
                cat.style.display = visibleCards.length ? '' : 'none';
            });
        });
    });
}

// ── Search (Fuse.js — loaded on puzzle pages) ─────────────────

function initSearch() {
    const searchInput = document.getElementById('findings-search');
    if (!searchInput) return;

    const cards = document.querySelectorAll('.finding-card');
    const data = Array.from(cards).map(card => ({
        element: card,
        title: card.querySelector('h3')?.textContent || '',
        desc: card.querySelector('p')?.textContent || '',
    }));

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (!query) {
            cards.forEach(c => c.style.display = '');
            return;
        }
        data.forEach(item => {
            const match = item.title.toLowerCase().includes(query) ||
                          item.desc.toLowerCase().includes(query);
            item.element.style.display = match ? '' : 'none';
        });
    });
}

// ── Dynamic Puzzle Counters ───────────────────────────────────

function initCounters() {
    const statCases = document.getElementById('stat-cases');
    if (!statCases) return; // Only runs on the homepage

    const gameCards = document.querySelectorAll('.games-section .games-grid > a.game-card[href]');
    let totalOpen = 0;
    let pending = gameCards.length;

    if (!pending) return;

    gameCards.forEach(card => {
        const href = card.getAttribute('href');
        // Only fetch local game index pages (not external links)
        if (!href || href.startsWith('http')) {
            pending--;
            return;
        }

        fetch(href)
            .then(r => r.text())
            .then(html => {
                const doc = new DOMParser().parseFromString(html, 'text/html');
                const unsolved = doc.querySelectorAll('.games-grid .badge-unsolved').length;
                totalOpen += unsolved;

                // Update this game card's badge
                const badge = card.querySelector('.game-card-meta .badge-unsolved');
                if (badge && unsolved > 0) {
                    badge.textContent = unsolved + (unsolved === 1 ? ' Open Puzzle' : ' Open Puzzles');
                }
            })
            .catch(() => {})
            .finally(() => {
                pending--;
                if (pending <= 0) {
                    statCases.textContent = totalOpen;
                }
            });
    });
}

// ── Image Lightbox ────────────────────────────────────────────

function initLightbox() {
    const images = document.querySelectorAll('.finding-card details img');
    if (!images.length) return;

    let overlay = document.querySelector('.image-lightbox');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'image-lightbox';
        overlay.innerHTML = `
            <button class="image-lightbox-close" aria-label="Close enlarged image">&times;</button>
            <img class="image-lightbox-img" width="0" height="0" alt="Enlarged view">
        `;
        document.body.appendChild(overlay);

        const closeBtn = overlay.querySelector('.image-lightbox-close');
        const overlayImg = overlay.querySelector('.image-lightbox-img');

        const close = () => {
            overlay.classList.remove('active');
            overlayImg.src = '';
        };

        overlay.addEventListener('click', (e) => {
            if (e.target !== overlayImg) close();
        });
        closeBtn.addEventListener('click', close);
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && overlay.classList.contains('active')) close();
        });
    }

    const overlayImg = overlay.querySelector('.image-lightbox-img');
    images.forEach(img => {
        img.addEventListener('click', (e) => {
            e.preventDefault();
            overlayImg.width = img.naturalWidth || Number(img.getAttribute('width'));
            overlayImg.height = img.naturalHeight || Number(img.getAttribute('height'));
            overlayImg.src = img.src;
            overlayImg.alt = img.alt || 'Enlarged view';
            overlay.classList.add('active');
        });
    });
}

// ── Archive Notice (Subpages & Live Reactions) ────────────────

function loadArchiveNoticeReactions(notice) {
    const ISSUE_NUM = 432;
    const CACHE_KEY = 'up_issue_' + ISSUE_NUM;
    const CACHE_TTL = 5 * 60 * 1000;
    const REACTION_MAP = [
        { key: '+1', emoji: '👍' },
        { key: '-1', emoji: '👎' },
        { key: 'laugh', emoji: '😄' },
        { key: 'hooray', emoji: '🎉' },
        { key: 'confused', emoji: '😕' },
        { key: 'heart', emoji: '❤️' },
        { key: 'rocket', emoji: '🚀' },
        { key: 'eyes', emoji: '👀' },
    ];

    function render(issue) {
        if (!issue || !issue.reactions) return;
        const spans = REACTION_MAP
            .filter(r => issue.reactions[r.key] > 0)
            .map(r => '<span class="vote-reaction">' + r.emoji + '<span class="vote-count">' + issue.reactions[r.key] + '</span></span>');
        if (issue.comments > 0) {
            spans.push('<span class="vote-reaction">💬<span class="vote-count">' + issue.comments + '</span></span>');
        }
        if (!spans.length) return;
        let row = notice.querySelector('.archive-notice-reactions');
        if (!row) {
            row = document.createElement('div');
            row.className = 'archive-notice-reactions';
            notice.appendChild(row);
        }
        row.innerHTML = '<span class="vote-reactions">' + spans.join('') + '</span>';
    }

    try {
        const cached = sessionStorage.getItem(CACHE_KEY);
        if (cached) {
            const parsed = JSON.parse(cached);
            if (Date.now() - parsed.ts < CACHE_TTL) {
                render(parsed.data);
                return;
            }
        }
    } catch (_) {}

    fetch('https://api.github.com/repos/unsolved-puzzles/unsolved-puzzles/issues/' + ISSUE_NUM, {
        headers: { Accept: 'application/vnd.github+json' }
    })
        .then(r => (r.ok ? r.json() : null))
        .then(issue => {
            if (!issue) return;
            try {
                sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: issue }));
            } catch (_) {}
            render(issue);
        })
        .catch(() => {});
}

function initArchiveNotice() {
    document.querySelectorAll('.header-nav a[href*="/issues/new"]').forEach(link => {
        link.remove();
    });

    let notice = document.querySelector('.archive-notice');
    if (!notice) {
        const puzzleHeader = document.querySelector('.puzzle-header');
        if (!puzzleHeader) return;

        notice = document.createElement('div');
        notice.className = 'archive-notice';
        notice.setAttribute('role', 'status');
        notice.innerHTML = '<a class="archive-notice-pin" href="https://github.com/unsolved-puzzles/unsolved-puzzles/issues/432" target="_blank" rel="noopener" aria-label="Discuss and react to this notice on GitHub"></a><span class="archive-notice-text"><strong>Archive notice:</strong> This site is no longer actively updated. Existing puzzle pages, live votes, and <a href="https://github.com/unsolved-puzzles/unsolved-puzzles/discussions" target="_blank">GitHub Discussions</a> remain open.</span>';
        puzzleHeader.appendChild(notice);
    }

    loadArchiveNoticeReactions(notice);
}

// ── Init ──────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
    initArchiveNotice();
    initParticles();
    initScrollAnimations();
    initCardRotations();
    initFilters();
    initSearch();
    initCounters();
    initLightbox();
});
