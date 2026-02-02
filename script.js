// Game State
let gameState = {
    playerName: '',
    currentScore: 0,
    timeRemaining: 60,
    picks: [],
    bans: [],
    threats: [],
    needs: [],
    difficulty: 'medium',
    gameTime: 60,
    soundsEnabled: true,
    theme: 'dark',
    timerInterval: null,
    scoreBreakdown: {
        basePoints: 0,
        synergyBonus: 0,
        counterBonus: 0,
        timeBonus: 0,
        penalties: 0
    },
    sessionStats: {
        gamesPlayed: 0,
        totalScore: 0,
        averageScore: 0,
        bestScore: 0
    }
};

// Champion Pool Data
const champions = [
    { name: 'Jinx', role: 'ADC', counters: ['Assassin'], synergies: ['Support', 'Tank'] },
    { name: 'Yasuo', role: 'Mid', counters: ['Mage'], synergies: ['Support', 'Jungle'] },
    { name: 'Thresh', role: 'Support', counters: ['Engage'], synergies: ['ADC', 'Tank'] },
    { name: 'Zed', role: 'Assassin', counters: ['ADC', 'Mage'], synergies: ['Jungle'] },
    { name: 'Garen', role: 'Tank', counters: ['Assassin'], synergies: ['Support', 'ADC'] },
    { name: 'Lux', role: 'Mage', counters: ['Tank'], synergies: ['Support', 'Jungle'] },
    { name: 'Lee Sin', role: 'Jungle', counters: ['Tank'], synergies: ['Mid', 'Support'] },
    { name: 'Vayne', role: 'ADC', counters: ['Tank'], synergies: ['Support', 'Tank'] },
    { name: 'Ahri', role: 'Mage', counters: ['Assassin'], synergies: ['Jungle', 'Support'] },
    { name: 'Braum', role: 'Support', counters: ['Engage'], synergies: ['ADC', 'Tank'] },
    { name: 'Katarina', role: 'Assassin', counters: ['Mage', 'ADC'], synergies: ['Jungle'] },
    { name: 'Malphite', role: 'Tank', counters: ['ADC'], synergies: ['Mage', 'Support'] },
    { name: 'Ezreal', role: 'ADC', counters: ['Assassin'], synergies: ['Support', 'Mage'] },
    { name: 'Orianna', role: 'Mage', counters: ['Assassin'], synergies: ['Jungle', 'Tank'] },
    { name: 'Nautilus', role: 'Tank', counters: ['Mage'], synergies: ['ADC', 'Support'] },
    { name: 'Kai\'Sa', role: 'ADC', counters: ['Tank'], synergies: ['Support', 'Jungle'] },
    { name: 'Syndra', role: 'Mage', counters: ['Assassin'], synergies: ['Jungle', 'Support'] },
    { name: 'Leona', role: 'Support', counters: ['Mage'], synergies: ['ADC', 'Jungle'] },
    { name: 'Talon', role: 'Assassin', counters: ['ADC', 'Mage'], synergies: ['Jungle'] },
    { name: 'Ornn', role: 'Tank', counters: ['Mage'], synergies: ['ADC', 'Support'] },
    { name: 'Jhin', role: 'ADC', counters: ['Assassin'], synergies: ['Support', 'Tank'] },
    { name: 'Zoe', role: 'Mage', counters: ['Assassin'], synergies: ['Jungle', 'Support'] },
    { name: 'Rakan', role: 'Support', counters: ['Engage'], synergies: ['ADC', 'Mage'] },
    { name: 'Akali', role: 'Assassin', counters: ['ADC', 'Mage'], synergies: ['Jungle'] },
    { name: 'Sion', role: 'Tank', counters: ['Mage'], synergies: ['ADC', 'Support'] }
];

// Threat Types
const threatTypes = ['Assassin', 'Mage', 'Tank', 'Engage', 'ADC', 'Jungle'];

// Need Types
const needTypes = ['Damage', 'Tank', 'Support', 'CC', 'Mobility', 'Wave Clear'];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    loadSessionStats();
    setupEventListeners();
    updateTheme();
    initializeAccordion();
});

// Event Listeners
function setupEventListeners() {
    // Welcome Screen
    document.getElementById('start-game-btn').addEventListener('click', startGame);
    document.getElementById('view-rules-btn').addEventListener('click', () => showScreen('rules-screen'));
    document.getElementById('view-settings-btn').addEventListener('click', () => showScreen('settings-screen'));
    document.getElementById('view-leaderboard-btn').addEventListener('click', showLeaderboard);

    // Rules Screen
    document.getElementById('back-from-rules').addEventListener('click', () => showScreen('welcome-screen'));

    // Settings Screen
    document.getElementById('back-from-settings').addEventListener('click', () => showScreen('welcome-screen'));
    document.getElementById('game-time').addEventListener('change', (e) => {
        gameState.gameTime = parseInt(e.target.value);
        saveSettings();
    });
    document.getElementById('difficulty').addEventListener('change', (e) => {
        gameState.difficulty = e.target.value;
        saveSettings();
    });
    document.getElementById('sound-toggle').addEventListener('change', (e) => {
        gameState.soundsEnabled = e.target.checked;
        saveSettings();
    });
    document.getElementById('theme-select').addEventListener('change', (e) => {
        gameState.theme = e.target.value;
        updateTheme();
        saveSettings();
    });
    document.getElementById('export-scores').addEventListener('click', exportScores);
    document.getElementById('import-scores').addEventListener('click', () => {
        document.getElementById('import-file').click();
    });
    document.getElementById('import-file').addEventListener('change', importScores);
    document.getElementById('clear-scores').addEventListener('click', clearScores);

    // Game Screen
    document.getElementById('end-game-btn').addEventListener('click', endGame);

    // Results Screen
    document.getElementById('play-again-btn').addEventListener('click', () => {
        showScreen('welcome-screen');
        resetGame();
    });
    document.getElementById('back-to-menu-btn').addEventListener('click', () => {
        showScreen('welcome-screen');
        resetGame();
    });

    // Leaderboard Screen
    document.getElementById('back-from-leaderboard').addEventListener('click', () => showScreen('welcome-screen'));

    // Enter key on name input
    document.getElementById('player-name').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            startGame();
        }
    });
}

// Screen Management
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// Accordion
function initializeAccordion() {
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const content = item.querySelector('.accordion-content');
            const isActive = content.classList.contains('active');

            document.querySelectorAll('.accordion-content').forEach(c => c.classList.remove('active'));
            document.querySelectorAll('.accordion-header').forEach(h => h.classList.remove('active'));

            if (!isActive) {
                content.classList.add('active');
                header.classList.add('active');
            }
        });
    });
}

// Game Functions
function startGame() {
    const playerName = document.getElementById('player-name').value.trim();
    if (!playerName) {
        alert('Please enter your name!');
        return;
    }

    gameState.playerName = playerName;
    gameState.currentScore = 0;
    gameState.picks = [];
    gameState.bans = [];
    gameState.timeRemaining = gameState.gameTime;
    gameState.scoreBreakdown = {
        basePoints: 0,
        synergyBonus: 0,
        counterBonus: 0,
        timeBonus: 0,
        penalties: 0
    };

    generateThreatsAndNeeds();
    setupGameScreen();
    showScreen('game-screen');
    startTimer();
    playSound('start');
}

function generateThreatsAndNeeds() {
    const difficultyMultiplier = {
        easy: 1,
        medium: 2,
        hard: 3
    };

    const numThreats = difficultyMultiplier[gameState.difficulty];
    const numNeeds = difficultyMultiplier[gameState.difficulty];

    gameState.threats = [];
    gameState.needs = [];

    // Generate threats
    for (let i = 0; i < numThreats; i++) {
        const threat = threatTypes[Math.floor(Math.random() * threatTypes.length)];
        if (!gameState.threats.includes(threat)) {
            gameState.threats.push(threat);
        }
    }

    // Generate needs
    for (let i = 0; i < numNeeds; i++) {
        const need = needTypes[Math.floor(Math.random() * needTypes.length)];
        if (!gameState.needs.includes(need)) {
            gameState.needs.push(need);
        }
    }
}

function setupGameScreen() {
    document.getElementById('current-player-name').textContent = gameState.playerName;
    document.getElementById('current-score').textContent = gameState.currentScore;
    document.getElementById('timer').textContent = gameState.timeRemaining;

    // Display threats
    const threatsList = document.getElementById('threats-list');
    threatsList.innerHTML = '';
    gameState.threats.forEach(threat => {
        const badge = document.createElement('div');
        badge.className = 'threat-badge';
        badge.textContent = threat;
        threatsList.appendChild(badge);
    });

    // Display needs
    const needsList = document.getElementById('needs-list');
    needsList.innerHTML = '';
    gameState.needs.forEach(need => {
        const badge = document.createElement('div');
        badge.className = 'need-badge';
        badge.textContent = need;
        needsList.appendChild(badge);
    });

    // Setup picks and bans containers
    setupPicksBansContainers();
    
    // Setup champion pool
    setupChampionPool();
}

function setupPicksBansContainers() {
    const picksContainer = document.getElementById('picks-container');
    const bansContainer = document.getElementById('bans-container');
    
    picksContainer.innerHTML = '';
    bansContainer.innerHTML = '';

    for (let i = 0; i < 5; i++) {
        const slot = document.createElement('div');
        slot.className = 'champion-slot';
        slot.id = `pick-slot-${i}`;
        slot.textContent = 'Empty';
        picksContainer.appendChild(slot);
    }

    for (let i = 0; i < 3; i++) {
        const slot = document.createElement('div');
        slot.className = 'champion-slot';
        slot.id = `ban-slot-${i}`;
        slot.textContent = 'Empty';
        bansContainer.appendChild(slot);
    }
}

function setupChampionPool() {
    const pool = document.getElementById('champion-pool');
    pool.innerHTML = '';

    champions.forEach(champion => {
        const card = document.createElement('div');
        card.className = 'champion-card';
        card.dataset.championName = champion.name;
        
        const name = document.createElement('div');
        name.className = 'champion-name';
        name.textContent = champion.name;
        
        const role = document.createElement('div');
        role.className = 'champion-role';
        role.textContent = champion.role;
        
        card.appendChild(name);
        card.appendChild(role);
        
        card.addEventListener('click', () => selectChampion(champion));
        pool.appendChild(card);
    });

    updateChampionPool();
}

function selectChampion(champion) {
    if (gameState.picks.length < 5) {
        // Add to picks
        gameState.picks.push(champion);
        updatePicksDisplay();
        playSound('pick');
        updateScore();
    } else if (gameState.bans.length < 3) {
        // Add to bans
        gameState.bans.push(champion);
        updateBansDisplay();
        playSound('ban');
        updateScore();
    }

    updateChampionPool();

    // Check if game is complete
    if (gameState.picks.length === 5 && gameState.bans.length === 3) {
        setTimeout(() => {
            endGame();
        }, 500);
    }
}

function updatePicksDisplay() {
    for (let i = 0; i < 5; i++) {
        const slot = document.getElementById(`pick-slot-${i}`);
        if (i < gameState.picks.length) {
            slot.textContent = gameState.picks[i].name;
            slot.classList.add('filled');
        } else {
            slot.textContent = 'Empty';
            slot.classList.remove('filled');
        }
    }
}

function updateBansDisplay() {
    for (let i = 0; i < 3; i++) {
        const slot = document.getElementById(`ban-slot-${i}`);
        if (i < gameState.bans.length) {
            slot.textContent = gameState.bans[i].name;
            slot.classList.add('filled');
        } else {
            slot.textContent = 'Empty';
            slot.classList.remove('filled');
        }
    }
}

function updateChampionPool() {
    const allSelected = [...gameState.picks, ...gameState.bans].map(c => c.name);
    
    document.querySelectorAll('.champion-card').forEach(card => {
        const championName = card.dataset.championName;
        if (allSelected.includes(championName)) {
            card.classList.add('disabled');
        } else {
            card.classList.remove('disabled');
        }

        // Disable if picks/bans are full
        if (gameState.picks.length >= 5 && gameState.bans.length >= 3) {
            card.classList.add('disabled');
        }
    });
}

// Timer
function startTimer() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
    }

    gameState.timerInterval = setInterval(() => {
        gameState.timeRemaining--;
        updateTimerDisplay();

        if (gameState.timeRemaining <= 0) {
            clearInterval(gameState.timerInterval);
            endGame();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const timerEl = document.getElementById('timer');
    const timerFill = document.getElementById('timer-fill');
    
    timerEl.textContent = gameState.timeRemaining;
    
    const percentage = (gameState.timeRemaining / gameState.gameTime) * 100;
    timerFill.style.width = percentage + '%';

    // Update timer color
    timerEl.classList.remove('warning', 'danger');
    if (gameState.timeRemaining <= 10) {
        timerEl.classList.add('danger');
        playSound('warning');
    } else if (gameState.timeRemaining <= 20) {
        timerEl.classList.add('warning');
    }
}

// Scoring
function updateScore() {
    let basePoints = 0;
    let synergyBonus = 0;
    let counterBonus = 0;
    let penalties = 0;

    // Base points
    basePoints = (gameState.picks.length * 10) + (gameState.bans.length * 10);

    // Synergy bonus
    const roles = gameState.picks.map(p => p.role);
    const uniqueRoles = new Set(roles);
    if (uniqueRoles.size >= 4) {
        synergyBonus = 15 * gameState.picks.length;
    } else if (uniqueRoles.size >= 3) {
        synergyBonus = 10 * gameState.picks.length;
    }

    // Check for specific synergies
    gameState.picks.forEach(pick => {
        pick.synergies.forEach(synergy => {
            if (roles.includes(synergy)) {
                synergyBonus += 5;
            }
        });
    });

    // Counter bonus
    gameState.picks.forEach(pick => {
        pick.counters.forEach(counter => {
            if (gameState.threats.includes(counter)) {
                counterBonus += 20;
            }
        });
    });

    gameState.bans.forEach(ban => {
        if (gameState.threats.some(threat => ban.counters.includes(threat))) {
            counterBonus += 15;
        }
    });

    // Penalties for unbalanced comp
    const roleCounts = {};
    roles.forEach(role => {
        roleCounts[role] = (roleCounts[role] || 0) + 1;
    });
    
    Object.values(roleCounts).forEach(count => {
        if (count > 2) {
            penalties += 10;
        }
    });

    // Missing picks/bans penalty
    if (gameState.picks.length < 5) {
        penalties += (5 - gameState.picks.length) * 5;
    }
    if (gameState.bans.length < 3) {
        penalties += (3 - gameState.bans.length) * 5;
    }

    gameState.scoreBreakdown = {
        basePoints,
        synergyBonus,
        counterBonus,
        timeBonus: 0,
        penalties
    };

    gameState.currentScore = basePoints + synergyBonus + counterBonus - penalties;
    
    // Animate score update
    const scoreEl = document.getElementById('current-score');
    scoreEl.style.transform = 'scale(1.2)';
    setTimeout(() => {
        scoreEl.style.transform = 'scale(1)';
    }, 200);
    scoreEl.textContent = gameState.currentScore;
}

function calculateFinalScore() {
    // Time bonus
    const timeMultiplier = gameState.timeRemaining / gameState.gameTime;
    const timeBonus = Math.floor(gameState.currentScore * timeMultiplier * 0.5);
    gameState.scoreBreakdown.timeBonus = timeBonus;

    gameState.currentScore += timeBonus;
    return gameState.currentScore;
}

// End Game
function endGame() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
    }

    const finalScore = calculateFinalScore();
    saveScore(gameState.playerName, finalScore);
    updateSessionStats(finalScore);
    showResults(finalScore);
    playSound('end');
}

function showResults(finalScore) {
    document.getElementById('final-score').textContent = finalScore;

    // Score breakdown
    const breakdown = document.getElementById('score-breakdown');
    breakdown.innerHTML = `
        <div class="breakdown-item">
            <span>Base Points:</span>
            <span>${gameState.scoreBreakdown.basePoints}</span>
        </div>
        <div class="breakdown-item">
            <span>Synergy Bonus:</span>
            <span>+${gameState.scoreBreakdown.synergyBonus}</span>
        </div>
        <div class="breakdown-item">
            <span>Counter Bonus:</span>
            <span>+${gameState.scoreBreakdown.counterBonus}</span>
        </div>
        <div class="breakdown-item">
            <span>Time Bonus:</span>
            <span>+${gameState.scoreBreakdown.timeBonus}</span>
        </div>
        <div class="breakdown-item">
            <span>Penalties:</span>
            <span>-${gameState.scoreBreakdown.penalties}</span>
        </div>
        <div class="breakdown-item" style="border-top: 2px solid var(--primary-blue); margin-top: 10px; padding-top: 10px; font-weight: bold;">
            <span>Total Score:</span>
            <span>${finalScore}</span>
        </div>
    `;

    // Session stats
    const stats = document.getElementById('session-stats');
    stats.innerHTML = `
        <div class="stat-item">
            <span>Games Played:</span>
            <span>${gameState.sessionStats.gamesPlayed}</span>
        </div>
        <div class="stat-item">
            <span>Average Score:</span>
            <span>${Math.round(gameState.sessionStats.averageScore)}</span>
        </div>
        <div class="stat-item">
            <span>Best Score:</span>
            <span>${gameState.sessionStats.bestScore}</span>
        </div>
    `;

    showScreen('results-screen');
}

function resetGame() {
    gameState.picks = [];
    gameState.bans = [];
    gameState.currentScore = 0;
    gameState.timeRemaining = gameState.gameTime;
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
    }
}

// Leaderboard
function showLeaderboard() {
    const scores = getScores();
    const leaderboardList = document.getElementById('leaderboard-list');
    
    if (scores.length === 0) {
        leaderboardList.innerHTML = '<p style="text-align: center; color: var(--text-muted);">No scores yet. Play a game to get on the leaderboard!</p>';
    } else {
        leaderboardList.innerHTML = '';
        scores.forEach((score, index) => {
            const item = document.createElement('div');
            item.className = 'leaderboard-item' + (index < 3 ? ' top' : '');
            
            item.innerHTML = `
                <div class="leaderboard-rank">#${index + 1}</div>
                <div class="leaderboard-name">${score.name}</div>
                <div class="leaderboard-score">${score.score}</div>
                <div class="leaderboard-date">${new Date(score.date).toLocaleDateString()}</div>
            `;
            
            leaderboardList.appendChild(item);
        });
    }
    
    showScreen('leaderboard-screen');
}

// LocalStorage Functions
function saveScore(name, score) {
    const scores = getScores();
    scores.push({
        name,
        score,
        date: new Date().toISOString()
    });
    
    scores.sort((a, b) => b.score - a.score);
    scores.splice(10); // Keep top 10
    
    localStorage.setItem('draftRushScores', JSON.stringify(scores));
}

function getScores() {
    const scores = localStorage.getItem('draftRushScores');
    return scores ? JSON.parse(scores) : [];
}

function saveSettings() {
    localStorage.setItem('draftRushSettings', JSON.stringify({
        gameTime: gameState.gameTime,
        difficulty: gameState.difficulty,
        soundsEnabled: gameState.soundsEnabled,
        theme: gameState.theme
    }));
}

function loadSettings() {
    const settings = localStorage.getItem('draftRushSettings');
    if (settings) {
        const parsed = JSON.parse(settings);
        gameState.gameTime = parsed.gameTime || 60;
        gameState.difficulty = parsed.difficulty || 'medium';
        gameState.soundsEnabled = parsed.soundsEnabled !== undefined ? parsed.soundsEnabled : true;
        gameState.theme = parsed.theme || 'dark';
        
        document.getElementById('game-time').value = gameState.gameTime;
        document.getElementById('difficulty').value = gameState.difficulty;
        document.getElementById('sound-toggle').checked = gameState.soundsEnabled;
        document.getElementById('theme-select').value = gameState.theme;
    }
}

function loadSessionStats() {
    const stats = localStorage.getItem('draftRushSessionStats');
    if (stats) {
        gameState.sessionStats = JSON.parse(stats);
    }
}

function updateSessionStats(finalScore) {
    gameState.sessionStats.gamesPlayed++;
    gameState.sessionStats.totalScore += finalScore;
    gameState.sessionStats.averageScore = gameState.sessionStats.totalScore / gameState.sessionStats.gamesPlayed;
    
    if (finalScore > gameState.sessionStats.bestScore) {
        gameState.sessionStats.bestScore = finalScore;
    }
    
    localStorage.setItem('draftRushSessionStats', JSON.stringify(gameState.sessionStats));
}

function exportScores() {
    const scores = getScores();
    const dataStr = JSON.stringify(scores, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'draftrush-scores.json';
    link.click();
    URL.revokeObjectURL(url);
}

function importScores(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const scores = JSON.parse(e.target.result);
            if (Array.isArray(scores)) {
                localStorage.setItem('draftRushScores', JSON.stringify(scores));
                alert('Scores imported successfully!');
                showLeaderboard();
            } else {
                alert('Invalid file format!');
            }
        } catch (error) {
            alert('Error importing scores: ' + error.message);
        }
    };
    reader.readAsText(file);
    event.target.value = ''; // Reset file input
}

function clearScores() {
    if (confirm('Are you sure you want to clear all scores? This cannot be undone.')) {
        localStorage.removeItem('draftRushScores');
        localStorage.removeItem('draftRushSessionStats');
        gameState.sessionStats = {
            gamesPlayed: 0,
            totalScore: 0,
            averageScore: 0,
            bestScore: 0
        };
        alert('All scores cleared!');
    }
}

function updateTheme() {
    if (gameState.theme === 'light') {
        document.body.classList.add('light-theme');
    } else {
        document.body.classList.remove('light-theme');
    }
}

// Sound Effects
function playSound(type) {
    if (!gameState.soundsEnabled) return;

    // Create audio context for simple beep sounds
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    switch (type) {
        case 'pick':
            oscillator.frequency.value = 800;
            oscillator.type = 'sine';
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
            break;
        case 'ban':
            oscillator.frequency.value = 400;
            oscillator.type = 'sawtooth';
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.15);
            break;
        case 'start':
            oscillator.frequency.value = 600;
            oscillator.type = 'sine';
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.2);
            break;
        case 'end':
            // Two-tone ending
            [600, 800].forEach((freq, i) => {
                const osc = audioContext.createOscillator();
                const gain = audioContext.createGain();
                osc.connect(gain);
                gain.connect(audioContext.destination);
                osc.frequency.value = freq;
                osc.type = 'sine';
                gain.gain.setValueAtTime(0.1, audioContext.currentTime + i * 0.1);
                gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + i * 0.1 + 0.2);
                osc.start(audioContext.currentTime + i * 0.1);
                osc.stop(audioContext.currentTime + i * 0.1 + 0.2);
            });
            break;
        case 'warning':
            oscillator.frequency.value = 300;
            oscillator.type = 'square';
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
            break;
    }
}

