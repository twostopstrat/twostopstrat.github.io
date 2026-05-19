const RRC_DATA = {
    tracks: [
        { id: 'ajmera', name: 'Ajmera Indikarting', location: 'Mumbai, MH', layouts: ['Pro Layout', 'Reverse', 'Junior'], karts: ['Sodi GT5', 'Rotax Max', 'Electric'] },
        { id: 'rok', name: 'Republic of Karting', location: 'Pune, MH', layouts: ['Main Circuit', 'Short Loop'], karts: ['Sodi RT8', 'Competition 2-Stroke'] },
        { id: 'panvel', name: 'Hakone Panvel', location: 'Navi Mumbai, MH', layouts: ['Standard', 'High Speed'], karts: ['Rental 200cc', 'Pro 390cc'] }
    ],
    leaderboards: [
        { trackId: 'ajmera', layout: 'Pro Layout', kart: 'Rotax Max', drivers: [
            { id: 1, name: 'Aditya S.', rank: 'Apex', time: '32.451', gap: '-', date: '2026-05-18' },
            { id: 2, name: 'Ishaan K.', rank: 'Diamond', time: '32.610', gap: '+0.159', date: '2026-05-17' },
            { id: 3, name: 'Rahul M.', rank: 'Platinum', time: '32.902', gap: '+0.451', date: '2026-05-15' },
            { id: 4, name: 'Alex Rossi', rank: 'Diamond', time: '33.102', gap: '+0.651', date: '2026-05-19' }
        ]},
        { trackId: 'rok', layout: 'Main Circuit', kart: 'Sodi RT8', drivers: [
            { id: 5, name: 'Sana V.', rank: 'Apex', time: '38.120', gap: '-', date: '2026-05-14' },
            { id: 6, name: 'Kevin D.', rank: 'Diamond', time: '38.550', gap: '+0.430', date: '2026-05-12' }
        ]}
    ],
    events: [
        { id: 1, title: 'RRC Invitational Cup', date: '2026-05-24', time: '10:00 AM', track: 'Ajmera Indikarting', type: 'Grand Prix', registered: 42, max: 50 },
        { id: 2, title: 'Weekend Sprint Series', date: '2026-05-30', time: '04:30 PM', track: 'Republic of Karting', type: 'Sprint', registered: 18, max: 24 },
        { id: 3, title: 'Endurance Masters', date: '2026-06-07', time: '08:00 AM', track: 'Hakone Panvel', type: 'Endurance', registered: 12, max: 15 }
    ],
    user: {
        name: 'Alex "The Ace" Rossi',
        nickname: 'The Ace',
        city: 'Mumbai',
        state: 'Maharashtra',
        type: 'Karting',
        email: 'alex.rossi@formula.com',
        phone: '+91 98765 43210',
        age: 24,
        rank: 'Diamond',
        percentile: 'Top 2.5%',
        gapToNext: '0.142s to Apex',
        bestTimes: [
            { track: 'Ajmera Indikarting', layout: 'Pro Layout', kart: 'Rotax Max', time: '33.102', rank: 'Diamond' },
            { track: 'Republic of Karting', layout: 'Main Circuit', kart: 'Sodi RT8', time: '38.920', rank: 'Platinum' }
        ],
        stats: { wins: 12, podiums: 28, poles: 8, races: 54, avgFinish: 4.2 },
        badges: [
            { id: 'pioneer', name: 'Founding Member', icon: '🏆' },
            { id: 'speedster', name: 'Purple Sector', icon: '⚡' },
            { id: 'clean', name: 'Clean Racer', icon: '🛡️' }
        ]
    }
};

class RRCApp {
    constructor() {
        this.activeTrackId = 'ajmera';
        this.activeLayout = 'Pro Layout';
        this.activeKart = 'Rotax Max';
        this.currentScreen = 'home';
    }

    init() {
        this.setupNavigation();
        this.renderAll();
    }

    setupNavigation() {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const screen = e.currentTarget.dataset.screen;
                this.showScreen(screen);
            });
        });
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        const target = document.getElementById(`screen-${screenId}`);
        if (target) target.classList.add('active');
        
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        const btn = document.querySelector(`.tab-btn[data-screen="${screenId}"]`);
        if (btn) btn.classList.add('active');
        
        this.currentScreen = screenId;
        this.renderScreen(screenId);
    }

    renderScreen(screenId) {
        switch(screenId) {
            case 'home': this.renderHome(); break;
            case 'leaderboards': this.renderLeaderboards(); break;
            case 'events': this.renderEvents(); break;
            case 'profile': this.renderProfile(); break;
        }
    }

    renderHome() {
        const statsGrid = document.getElementById('stats-grid');
        if (statsGrid) {
            statsGrid.innerHTML = `
                <div class="card glass">
                    <div class="text-muted uppercase" style="font-size: 10px;">Wins</div>
                    <div class="stat-value" style="font-size: 24px;">${RRC_DATA.user.stats.wins}</div>
                </div>
                <div class="card glass">
                    <div class="text-muted uppercase" style="font-size: 10px;">Podiums</div>
                    <div class="stat-value" style="font-size: 24px;">${RRC_DATA.user.stats.podiums}</div>
                </div>
                <div class="card glass">
                    <div class="text-muted uppercase" style="font-size: 10px;">Poles</div>
                    <div class="stat-value" style="font-size: 24px;">${RRC_DATA.user.stats.poles}</div>
                </div>
            `;
        }
        
        const homeEvents = document.getElementById('home-events-list');
        if (homeEvents) {
            homeEvents.innerHTML = RRC_DATA.events.slice(0, 2).map(e => `
                <div class="card glass" style="margin-bottom: 12px; border-left: 3px solid var(--accent);">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                        <div>
                            <div style="font-weight: 600; font-size: 14px;">${e.title}</div>
                            <div class="text-muted" style="font-size: 11px;">${e.track} • ${e.date}</div>
                        </div>
                        <div class="badge" style="background: rgba(255,255,255,0.05);">${e.type}</div>
                    </div>
                </div>
            `).join('');
        }
    }

    renderLeaderboards() {
        const filterContainer = document.getElementById('leaderboard-filters');
        if (!filterContainer) return;

        const currentTrack = RRC_DATA.tracks.find(t => t.id === this.activeTrackId);
        
        filterContainer.innerHTML = `
            <div class="filter-group">
                <label>Track</label>
                <select onchange="window.rrcApp.setTrack(this.value)">
                    ${RRC_DATA.tracks.map(t => `<option value="${t.id}" ${t.id === this.activeTrackId ? 'selected' : ''}>${t.name}</option>`).join('')}
                </select>
            </div>
            <div class="filter-row" style="display: flex; gap: 8px; margin-top: 8px;">
                <div class="filter-group" style="flex: 1;">
                    <label>Layout</label>
                    <select onchange="window.rrcApp.setLayout(this.value)">
                        ${currentTrack.layouts.map(l => `<option value="${l}" ${l === this.activeLayout ? 'selected' : ''}>${l}</option>`).join('')}
                    </select>
                </div>
                <div class="filter-group" style="flex: 1;">
                    <label>Kart</label>
                    <select onchange="window.rrcApp.setKart(this.value)">
                        ${currentTrack.karts.map(k => `<option value="${k}" ${k === this.activeKart ? 'selected' : ''}>${k}</option>`).join('')}
                    </select>
                </div>
            </div>
        `;

        const list = document.getElementById('leaderboard-list');
        const lb = RRC_DATA.leaderboards.find(l => l.trackId === this.activeTrackId && l.layout === this.activeLayout && l.kart === this.activeKart);
        
        if (lb && list) {
            list.innerHTML = lb.drivers.map((d, i) => `
                <div class="card leaderboard-row glass ${d.name.includes('Alex') ? 'user-row' : ''}" style="margin-bottom: 8px; display: flex; align-items: center; justify-content: space-between;">
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <span class="stat-value" style="width: 20px; color: ${i === 0 ? 'var(--accent)' : 'var(--fg-muted)'}">${i + 1}</span>
                        <div>
                            <div style="font-weight: 600; font-size: 14px;">${d.name}</div>
                            <div class="badge badge-${d.rank.toLowerCase()}" style="font-size: 8px;">${d.rank}</div>
                        </div>
                    </div>
                    <div style="text-align: right;">
                        <div class="stat-value text-accent" style="font-size: 14px;">${d.time}</div>
                        <div class="text-muted" style="font-size: 10px;">${d.gap}</div>
                    </div>
                </div>
            `).join('');
        } else if (list) {
            list.innerHTML = '<div class="text-muted" style="text-align: center; padding: 40px;">No entries for this combination.</div>';
        }
    }

    renderEvents() {
        const container = document.getElementById('events-container');
        if (!container) return;

        container.innerHTML = `
            <div class="calendar-mini card glass" style="margin-bottom: 24px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 16px;">
                    <span style="font-weight: 700;">MAY 2026</span>
                    <div style="display: flex; gap: 12px; color: var(--accent);"><span>←</span><span>→</span></div>
                </div>
                <div class="calendar-grid" style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; text-align: center; font-size: 10px;">
                    <div class="text-muted">MO</div><div class="text-muted">TU</div><div class="text-muted">WE</div><div class="text-muted">TH</div><div class="text-muted">FR</div><div class="text-muted">SA</div><div class="text-muted">SU</div>
                    ${Array.from({length: 31}, (_, i) => {
                        const day = i + 1;
                        const hasEvent = RRC_DATA.events.some(e => new Date(e.date).getDate() === day);
                        return `<div style="padding: 6px; border-radius: 4px; ${hasEvent ? 'background: var(--accent-glow); color: var(--accent); font-weight: 700;' : ''}">${day}</div>`;
                    }).join('')}
                </div>
            </div>
            <h3 class="uppercase" style="font-size: 12px; margin-bottom: 16px;">Upcoming Races</h3>
            ${RRC_DATA.events.map(e => `
                <div class="card glass" style="margin-bottom: 12px;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                        <div>
                            <div class="text-muted uppercase" style="font-size: 10px;">${e.date} • ${e.time}</div>
                            <div style="font-weight: 700; font-size: 16px;">${e.title}</div>
                            <div style="font-size: 12px; color: var(--fg-muted);">${e.track}</div>
                        </div>
                        <div class="badge badge-apex">${e.type}</div>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 16px;">
                        <div style="font-size: 11px; color: var(--fg-muted);">${e.registered}/${e.max} Registered</div>
                        <button class="btn btn-primary" style="padding: 6px 12px; font-size: 11px;">Register</button>
                    </div>
                </div>
            `).join('')}
        `;
    }

    renderProfile() {
        const profileHeader = document.getElementById('profile-header');
        if (profileHeader) {
            profileHeader.innerHTML = `
                <div style="position: relative; width: 100px; height: 100px; margin: 0 auto 16px;">
                    <div style="width: 100%; height: 100%; border-radius: 30px; background: var(--surface-elevated); border: 2px solid var(--accent); overflow: hidden; display: flex; align-items: center; justify-content: center; font-size: 40px;">
                        👤
                    </div>
                    <div style="position: absolute; bottom: -5px; right: -5px; background: var(--accent); color: white; width: 32px; height: 32px; border-radius: 10px; border: 3px solid var(--bg); display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 800;">
                        ${RRC_DATA.user.rank[0]}
                    </div>
                </div>
                <h2 style="font-size: 24px; margin-bottom: 4px;">${RRC_DATA.user.name}</h2>
                <div class="text-muted" style="font-size: 14px;">@${RRC_DATA.user.nickname.toLowerCase().replace(' ', '')} • ${RRC_DATA.user.city}, ${RRC_DATA.user.state}</div>
            `;
        }

        const badgeContainer = document.getElementById('badge-container');
        if (badgeContainer) {
            badgeContainer.innerHTML = RRC_DATA.user.badges.map(b => `
                <div class="card glass" style="padding: 12px; text-align: center;">
                    <div style="font-size: 24px; margin-bottom: 4px;">${b.icon}</div>
                    <div style="font-size: 9px; font-weight: 700; line-height: 1.1;">${b.name.toUpperCase()}</div>
                </div>
            `).join('');
        }

        const historyContainer = document.getElementById('lap-history-list');
        if (historyContainer) {
            historyContainer.innerHTML = RRC_DATA.user.bestTimes.map(t => `
                <div class="card glass" style="margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <div style="font-weight: 600; font-size: 13px;">${t.track}</div>
                        <div class="text-muted" style="font-size: 10px;">${t.layout} • ${t.kart}</div>
                    </div>
                    <div style="text-align: right;">
                        <div class="stat-value text-accent">${t.time}</div>
                        <div class="badge badge-${t.rank.toLowerCase()}" style="font-size: 7px;">${t.rank}</div>
                    </div>
                </div>
            `).join('');
        }
    }

    setTrack(trackId) {
        this.activeTrackId = trackId;
        const track = RRC_DATA.tracks.find(t => t.id === trackId);
        this.activeLayout = track.layouts[0];
        this.activeKart = track.karts[0];
        this.renderLeaderboards();
    }

    setLayout(layout) {
        this.activeLayout = layout;
        this.renderLeaderboards();
    }

    setKart(kart) {
        this.activeKart = kart;
        this.renderLeaderboards();
    }

    renderAll() {
        this.renderHome();
        this.renderLeaderboards();
        this.renderEvents();
        this.renderProfile();
    }
}

window.rrcApp = new RRCApp();
document.addEventListener('DOMContentLoaded', () => window.rrcApp.init());
