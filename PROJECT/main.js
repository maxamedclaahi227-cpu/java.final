const app = document.getElementById('app');

// --- CSS INJECTION ---
const cssStyles = `
:root {
    --bg-color: #0f172a;
    --card-bg: rgba(255, 255, 255, 0.05);
    --card-hover: rgba(255, 255, 255, 0.1);
    --primary-color: #38bdf8;
    --secondary-color: #818cf8;
    --text-color: #f8fafc;
    --accent-color: #f472b6;
    --glass-border: rgba(255, 255, 255, 0.1);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

body {
    background-color: var(--bg-color);
    background-image:
        radial-gradient(at 0% 0%, hsla(253, 16%, 7%, 1) 0, transparent 50%),
        radial-gradient(at 50% 0%, hsla(225, 39%, 30%, 1) 0, transparent 50%),
        radial-gradient(at 100% 0%, hsla(339, 49%, 30%, 1) 0, transparent 50%);
    min-height: 100vh;
    color: var(--text-color);
    overflow-x: hidden;
}

#app {
    width: 100%;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.game-container {
    width: 90%;
    max-width: 600px;
    padding: 2rem;
    background: rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-radius: 24px;
    border: 1px solid var(--glass-border);
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
    margin-top: 80px;
    /* Space for fixed navbar */
    margin-bottom: 60px;
    /* Space for fixed footer */
}

/* Navigation */
.navbar {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    padding: 1rem 5%;
    background: rgba(15, 23, 42, 0.9);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    display: flex;
    justify-content: space-between;
    align-items: center;
    z-index: 1000;
    border-bottom: 1px solid var(--glass-border);
}

.nav-brand {
    font-size: 1.5rem;
    font-weight: 800;
    color: var(--primary-color);
}

.nav-links {
    list-style: none;
    display: flex;
    gap: 2rem;
}

.nav-links a {
    text-decoration: none;
    color: var(--text-color);
    font-weight: 500;
    transition: color 0.3s;
}

.nav-links a:hover,
.nav-links a.active {
    color: var(--primary-color);
}

/* Footer */
.footer {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    padding: 1rem;
    background: rgba(15, 23, 42, 0.9);
    text-align: center;
    color: #94a3b8;
    font-size: 0.8rem;
    border-top: 1px solid var(--glass-border);
    z-index: 1000;
}

/* Player Info Header */
.player-info {
    width: 100%;
    display: flex;
    justify-content: space-between;
    font-size: 0.9rem;
    color: #94a3b8;
    background: rgba(255, 255, 255, 0.05);
    padding: 0.5rem 1rem;
    border-radius: 8px;
    margin-bottom: 1rem;
}

.player-info strong {
    color: var(--secondary-color);
}

/* Forms */
.form-group {
    margin-bottom: 1.5rem;
    text-align: left;
}

.form-group label {
    display: block;
    margin-bottom: 0.5rem;
    color: var(--text-color);
}

.form-group input,
.form-group textarea,
.form-group select {
    width: 100%;
    padding: 0.75rem;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid var(--glass-border);
    color: var(--text-color);
    font-size: 1rem;
}

.form-group textarea {
    resize: vertical;
    min-height: 100px;
}

.form-group input:focus,
.form-group textarea:focus {
    outline: none;
    border-color: var(--primary-color);
}


.start-btn {
    background: linear-gradient(to right, var(--primary-color), var(--secondary-color));
    color: white;
    border: none;
    padding: 1rem 2rem;
    border-radius: 12px;
    font-size: 1.1rem;
    font-weight: 700;
    cursor: pointer;
    width: 100%;
    transition: transform 0.2s;
}

.start-btn:hover {
    transform: scale(1.02);
}

.error-msg {
    color: #ef4444;
    font-size: 0.8rem;
    display: none;
    /* Hidden by default */
    margin-top: 0.25rem;
}

header {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
    margin-bottom: 2rem;
}

h1 {
    font-size: 2.5rem;
    font-weight: 800;
    background: linear-gradient(to right, var(--primary-color), var(--secondary-color));
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    letter-spacing: -0.025em;
}

.stats-container {
    display: flex;
    gap: 2rem;
}

.stat {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.label {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #94a3b8;
    margin-bottom: 0.25rem;
}

.value {
    font-size: 1.5rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
}

.restart-btn {
    background: var(--card-bg);
    border: 1px solid var(--glass-border);
    color: var(--text-color);
    padding: 0.75rem 1.5rem;
    border-radius: 12px;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.restart-btn:hover {
    background: var(--card-hover);
    transform: translateY(-2px);
    border-color: var(--primary-color);
}

.game-board {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
    perspective: 1000px;
}

.card {
    aspect-ratio: 1;
    position: relative;
    cursor: pointer;
    transform-style: preserve-3d;
    transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.card.flipped {
    transform: rotateY(180deg);
}

.card.matched {
    cursor: default;
    animation: pulse 0.5s ease-in-out;
}

.card-face {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 12px;
    border: 1px solid var(--glass-border);
    font-size: 2rem;
    transition: all 0.3s ease;
}

.card-front {
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
    box-shadow: inset 0 0 20px rgba(255, 255, 255, 0.05);
}

.card:hover .card-front {
    background: var(--card-hover);
    border-color: var(--primary-color);
}

.card-back {
    background: linear-gradient(135deg, var(--secondary-color), var(--primary-color));
    transform: rotateY(180deg);
    color: white;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

@keyframes pulse {
    0% {
        transform: scale(1) rotateY(180deg);
    }

    50% {
        transform: scale(1.05) rotateY(180deg);
    }

    100% {
        transform: scale(1) rotateY(180deg);
    }
}

/* Modal Styles */
.modal {
    display: none;
    position: fixed;
    z-index: 100;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    justify-content: center;
    align-items: center;
}

.modal-content {
    background: #1e293b;
    padding: 3rem;
    border-radius: 24px;
    text-align: center;
    border: 1px solid var(--primary-color);
    box-shadow: 0 0 30px rgba(56, 189, 248, 0.2);
    animation: slideUp 0.5s ease-out;
}

@keyframes slideUp {
    from {
        transform: translateY(50px);
        opacity: 0;
    }

    to {
        transform: translateY(0);
        opacity: 1;
    }
}

.modal h2 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    color: var(--primary-color);
}

.modal p {
    font-size: 1.25rem;
    margin-bottom: 0.5rem;
    color: #94a3b8;
}

.play-again-btn {
    margin-top: 2rem;
    background: linear-gradient(to right, var(--primary-color), var(--secondary-color));
    color: white;
    border: none;
    padding: 1rem 2rem;
    border-radius: 12px;
    font-size: 1.1rem;
    font-weight: 700;
    cursor: pointer;
    transition: transform 0.3s ease;
}

.play-again-btn:hover {
    transform: scale(1.05);
}

@media (max-width: 480px) {
    .game-board {
        gap: 0.5rem;
    }

    .card-face {
        font-size: 1.5rem;
    }

    h1 {
        font-size: 2rem;
    }
}

/* About Modal Styling */
.about-content {
    width: 90%;
    max-width: 500px;
}

.about-profile {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
    margin: 1.5rem 0;
}

.about-image {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    object-fit: cover;
    border: 4px solid var(--primary-color);
    box-shadow: 0 0 20px rgba(56, 189, 248, 0.3);
    transition: transform 0.3s ease;
}

.about-image:hover {
    transform: scale(1.05) rotate(5deg);
}

.about-details {
    width: 100%;
    text-align: left;
    background: rgba(255, 255, 255, 0.03);
    padding: 1.5rem;
    border-radius: 16px;
    border: 1px solid var(--glass-border);
}

.about-details p {
    display: flex;
    justify-content: space-between;
    padding: 0.75rem 0;
    border-bottom: 1px solid var(--glass-border);
    color: var(--text-color);
    font-size: 1.1rem;
    margin: 0; /* Reset default p margin */
}

.about-details p:last-child {
    border-bottom: none;
}

.about-details strong {
    color: var(--primary-color);
    font-weight: 600;
}

/* Contact Modal Styling */
.contact-content {
    width: 90%;
    max-width: 500px;
}

/* Home Page Styling */
.home-container {
    width: 90%;
    max-width: 800px;
    text-align: center;
    padding: 2rem;
    background: rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-radius: 24px;
    border: 1px solid var(--glass-border);
    margin-top: 80px;
    margin-bottom: 60px;
}

.home-hero h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
}

.home-description {
    font-size: 1.2rem;
    color: #94a3b8;
    margin-bottom: 2rem;
    line-height: 1.6;
}

.features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
}

.feature-card {
    background: rgba(255, 255, 255, 0.05);
    padding: 1.5rem;
    border-radius: 16px;
    border: 1px solid var(--glass-border);
    transition: transform 0.3s ease;
}

.feature-card:hover {
    transform: translateY(-5px);
    border-color: var(--primary-color);
}

.feature-icon {
    font-size: 2rem;
    color: var(--secondary-color);
    margin-bottom: 1rem;
}

.feature-title {
    font-size: 1.25rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
    color: var(--text-color);
}

.feature-text {
    font-size: 0.9rem;
    color: #94a3b8;
}

.play-now-btn {
    display: inline-block;
    background: linear-gradient(to right, var(--primary-color), var(--secondary-color));
    color: white;
    text-decoration: none;
    font-weight: 800;
    padding: 1rem 3rem;
    border-radius: 50px;
    font-size: 1.25rem;
    box-shadow: 0 0 20px rgba(56, 189, 248, 0.4);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    border: none;
    cursor: pointer;
}

.play-now-btn:hover {
    transform: scale(1.05);
    box-shadow: 0 0 30px rgba(56, 189, 248, 0.6);
}
`;

const styleElement = document.createElement('style');
styleElement.textContent = cssStyles;
document.head.appendChild(styleElement);

// --- HTML INJECTION ---
const gameHTML = `
    <nav class="navbar">
        <div class="nav-brand">Memory Matrix</div>
        <ul class="nav-links">
            <li><a href="#" class="active" id="homeLink">Home</a></li>
            <li><a href="#help" id="helpLink">Help Page</a></li>
            <li><a href="#about" id="aboutLink">About</a></li>
            <li><a href="#contact" id="contactLink">Contact</a></li>
        </ul>
    </nav>

    <!-- Help Page / Documentation Section -->
    <div id="helpSection" class="home-container" style="display: none; flex-direction: column; align-items: flex-start; text-align: left;">
        <h1 style="align-self: center; margin-bottom: 2rem;">Game Documentation & Code Help</h1>
        
        <div class="about-details" style="width: 100%; margin-bottom: 2rem;">
            <h2 style="color: var(--primary-color); margin-bottom: 1rem;">Project Overview</h2>
            <p style="color: #94a3b8; margin-bottom: 1rem;">
                This is a <strong>Memory Matrix Game</strong> where looking for matching pairs of cards is the main objective. 
                It is a Single Page Application (SPA) built with vanilla JavaScript.
            </p>
            
            <h2 style="color: var(--primary-color); margin-bottom: 1rem; margin-top: 2rem;">Code Structure Explanation</h2>
            
            <div class="feature-card" style="margin-bottom: 1rem;">
                <h3 class="feature-title"><i class="fas fa-file-code"></i> index.html</h3>
                <p class="feature-text">
                    This file is the specific entry point. It contains a single <code>#app</code> container. 
                    All other HTML is injected dynamically by JavaScript.
                </p>
            </div>

            <div class="feature-card" style="margin-bottom: 1rem;">
                <h3 class="feature-title"><i class="fas fa-js"></i> main.js</h3>
                <p class="feature-text">
                    This is the brain of the application. It handles:
                </p>
                <ul style="list-style: disc; margin-left: 20px; color: #94a3b8; margin-top: 10px;">
                    <li><strong>CSS Injection:</strong> Styles are defined in a string and added to the head.</li>
                    <li><strong>HTML Injection:</strong> The entire website structure is built as a template string.</li>
                    <li><strong>Game State:</strong> Variables like <code>cards</code>, <code>flippedCards</code>, <code>moves</code> track the game progress.</li>
                    <li><strong>Event Listeners:</strong> Handles clicks for navigation, card flipping, and form submissions.</li>
                </ul>
            </div>
        </div>

        <div style="width: 100%; padding: 2rem; background: rgba(255, 255, 255, 0.03); border-radius: 24px; border: 1px solid var(--glass-border); align-self: center;">
            <h3 style="color: var(--secondary-color); margin-bottom: 1.5rem;">Deep Dive: How the Code Works</h3>
            
            <div style="margin-bottom: 2rem;">
                <h4 style="color: var(--primary-color); margin-bottom: 0.5rem;"><i class="fas fa-hammer"></i> 1. Creating the Board (<code>createBoard</code>)</h4>
                <p style="color: #94a3b8; line-height: 1.6;">
                    The game board is generated dynamically. We have an array of symbols (e.g., ghost, rocket).
                    <br>
                    <strong>Step A:</strong> We duplicate the symbols to create pairs.
                    <br>
                    <strong>Step B:</strong> We use a <code>shuffle</code> function (Fisher-Yates algorithm) to randomize their order.
                    <br>
                    <strong>Step C:</strong> We loop through this shuffled array, creating a <code>div</code> for each card, adding the <code>card-front</code> and <code>card-back</code> faces, and appending it to the grid.
                </p>
            </div>

            <div style="margin-bottom: 2rem;">
                <h4 style="color: var(--primary-color); margin-bottom: 0.5rem;"><i class="fas fa-hand-pointer"></i> 2. Flipping Cards (<code>flipCard</code>)</h4>
                <p style="color: #94a3b8; line-height: 1.6;">
                    When you click a card, this function is triggered.
                    <br>
                    It first checks if the board is locked (waiting for a mismatch animation) or if the card is already flipped.
                    <br>
                    If valid, it adds the <code>flipped</code> CSS class, which triggers the 3D rotation. It also starts the timer if it's the first move.
                    <br>
                    When 2 cards are flipped, it calls <code>checkMatch()</code>.
                </p>
            </div>

            <div style="margin-bottom: 2rem;">
                <h4 style="color: var(--primary-color); margin-bottom: 0.5rem;"><i class="fas fa-check-double"></i> 3. Checking Matches (<code>checkMatch</code>)</h4>
                <p style="color: #94a3b8; line-height: 1.6;">
                    This compares the <code>dataset.symbol</code> of the two flipped cards.
                    <br>
                    <strong>Match found:</strong> Cards stay flipped, and we check if all pairs are found to end the game.
                    <br>
                    <strong>No Match:</strong> We increment the <code>mistakes</code> counter. If you reach 7 mistakes, the game resets! Otherwise, it waits 1 second (<code>setTimeout</code>) and flips the cards back over.
                </p>
            </div>

             <div style="margin-bottom: 1rem;">
                <h4 style="color: var(--primary-color); margin-bottom: 0.5rem;"><i class="fas fa-save"></i> 4. Saving High Scores (<code>saveScore</code>)</h4>
                <p style="color: #94a3b8; line-height: 1.6;">
                    We use the browser's <code>localStorage</code> API to save data that persists even after you close the tab.
                    <br>
                    When you win, we compare your moves to the saved <code>memoryBestMoves</code>. If your score is lower (better), we save it as the new best score!
                </p>
            </div>
        </div>

        <div style="width: 100%; display: flex; justify-content: center; margin-top: 2rem; margin-bottom: 2rem;">
            <button id="playNowBtn" class="play-now-btn">Play Game</button>
        </div>
    </div>

    <div id="playerModal" class="modal" style="display: flex;">
        <div class="modal-content">
            <h2>Welcome Player</h2>
            <form id="playerForm">
                <div class="form-group">
                    <label for="playerName">Enter Your Name:</label>
                    <input type="text" id="playerName" placeholder="Your Name" autocomplete="off">
                    <small id="nameError" class="error-msg">Name is required!</small>
                </div>
                <div class="form-group">
                    <label for="difficulty">Difficulty:</label>
                    <select id="difficulty">
                        <option value="easy">Normal (4x4)</option>
                    </select>
                </div>
                <button type="submit" class="start-btn">Start Game</button>
            </form>
        </div>
    </div>

    <div class="game-container" style="display: none;" id="gameContainer">
        <header>
            <div class="player-info">
                <span>Player: <strong id="displayPlayerName">Unknown</strong></span>
                <span>Best Score: <strong id="bestScore">-</strong></span>
            </div>
            <h1>Memory Matrix</h1>
            <div class="stats-container">
                <div class="stat">
                    <span class="label">Moves</span>
                    <span id="moves" class="value">0</span>
                </div>
                <div class="stat">
                    <span class="label">Mistakes</span>
                    <span id="mistakes" class="value">0</span>
                </div>
                <div class="stat">
                    <span class="label">Time</span>
                    <span id="timer" class="value">00:00</span>
                </div>
            </div>
            <button id="restart" class="restart-btn">
                <i class="fas fa-undo"></i> Restart
            </button>
        </header>

        <div class="game-board" id="gameBoard"></div>

        <div id="winModal" class="modal">
            <div class="modal-content">
                <h2>Congratulations!</h2>
                <p>You solved the matrix in <span id="finalMoves">0</span> moves.</p>
                <p>Time: <span id="finalTime">00:00</span></p>
                <button id="playAgain" class="play-again-btn">Play Again</button>
            </div>
        </div>
    </div>

    <!-- About Section (Initially Hidden) -->
    <div id="aboutSection" class="modal" style="display: none;">
        <div class="modal-content about-content">
            <h2>About Developer</h2>
            <div class="about-profile">
                <img src="WhatsApp Image 2026-02-06 at 20.31.01.jpeg" alt="Mohamet Apdulahi Mohamet" class="about-image">
                <div class="about-details">
                    <p><strong>Name:</strong> <span>Mohamet Apdulahi Mohamet</span></p>
                    <p><strong>ID:</strong> <span>C6240089</span></p>
                    <p><strong>University:</strong> <span>Just</span></p>
                    <p><strong>Teacher:</strong> <span>Jamilla</span></p>
                </div>
            </div>
            <button id="backToGameBtn" class="play-again-btn">Back to Game</button>
        </div>
    </div>

    <!-- Contact Section (Initially Hidden) -->
    <div id="contactSection" class="modal" style="display: none;">
        <div class="modal-content contact-content">
            <h2>Contact Us</h2>
             <form id="contactForm">
                <div class="form-group">
                    <label for="contactName">Name:</label>
                    <input type="text" id="contactName" placeholder="Your Name" required>
                </div>
                <div class="form-group">
                    <label for="contactEmail">Gmail:</label>
                    <input type="email" id="contactEmail" placeholder="Your Gmail" required>
                </div>
                <div class="form-group">
                    <label for="contactMessage">Message:</label>
                    <textarea id="contactMessage" placeholder="Your Message" required></textarea>
                </div>
                <button type="submit" class="start-btn">Send Message</button>
            </form>
            <button id="closeContactBtn" class="play-again-btn" style="margin-top: 1rem; background: transparent; border: 1px solid var(--primary-color);">Close</button>
        </div>
    </div>

    <footer class="footer">
        <p>&copy; 2026 Memory Matrix Game. All rights reserved.</p>
        <p>Student ID: c6240089</p>
    </footer>
`;

// Inject HTML
app.innerHTML = gameHTML;

// --- Game Logic ---

const symbols = [
    'fa-ghost', 'fa-ghost', 'fa-rocket', 'fa-rocket',
    'fa-bolt', 'fa-bolt', 'fa-shield-halved', 'fa-shield-halved',
    'fa-shuttle-space', 'fa-shuttle-space', 'fa-dragon', 'fa-dragon',
    'fa-moon', 'fa-moon', 'fa-star', 'fa-star'
];

let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let mistakes = 0;
let timer = null;
let seconds = 0;
let isLocked = false;
let gameStarted = false;
let currentPlayer = '';

// DOM Elements
const gameBoard = document.getElementById('gameBoard');
const movesDisplay = document.getElementById('moves');
const mistakesDisplay = document.getElementById('mistakes');
const timerDisplay = document.getElementById('timer');
const restartBtn = document.getElementById('restart');
const winModal = document.getElementById('winModal');
const finalMovesDisplay = document.getElementById('finalMoves');
const finalTimeDisplay = document.getElementById('finalTime');
const playAgainBtn = document.getElementById('playAgain');
const playerModal = document.getElementById('playerModal');
const playerForm = document.getElementById('playerForm');
const playerNameInput = document.getElementById('playerName');
const nameError = document.getElementById('nameError');
const displayPlayerName = document.getElementById('displayPlayerName');
const bestScoreDisplay = document.getElementById('bestScore');
const gameContainer = document.getElementById('gameContainer');

// Navigation Elements
const homeLink = document.getElementById('homeLink');
const helpLink = document.getElementById('helpLink');
const aboutLink = document.getElementById('aboutLink');
const contactLink = document.getElementById('contactLink');
const aboutSection = document.getElementById('aboutSection');
const contactSection = document.getElementById('contactSection');
const helpSection = document.getElementById('helpSection');
const backToGameBtn = document.getElementById('backToGameBtn');
const closeContactBtn = document.getElementById('closeContactBtn');
const playNowBtn = document.getElementById('playNowBtn');

// Contact Form Elements
const contactForm = document.getElementById('contactForm');

// Navigation Logic
function showHome() {
    aboutSection.style.display = 'none';
    contactSection.style.display = 'none';
    helpSection.style.display = 'none';

    // Check if game is in progress or just starting
    if (currentPlayer) {
        gameContainer.style.display = 'block';
        playerModal.style.display = 'none';
        winModal.style.display = 'none';
    } else {
        playerModal.style.display = 'flex';
        gameContainer.style.display = 'none';
        winModal.style.display = 'none';
    }

    homeLink.classList.add('active');
    helpLink.classList.remove('active');
    aboutLink.classList.remove('active');
    contactLink.classList.remove('active');
}

function showHelp() {
    gameContainer.style.display = 'none';
    playerModal.style.display = 'none';
    winModal.style.display = 'none';
    aboutSection.style.display = 'none';
    contactSection.style.display = 'none';

    helpSection.style.display = 'flex';

    helpLink.classList.add('active');
    homeLink.classList.remove('active');
    aboutLink.classList.remove('active');
    contactLink.classList.remove('active');
}

function showAbout() {
    gameContainer.style.display = 'none';
    playerModal.style.display = 'none';
    winModal.style.display = 'none';
    contactSection.style.display = 'none';
    helpSection.style.display = 'none';

    aboutSection.style.display = 'flex';
    aboutLink.classList.add('active');
    homeLink.classList.remove('active');
    helpLink.classList.remove('active');
    contactLink.classList.remove('active');
}

function showContact() {
    gameContainer.style.display = 'none';
    playerModal.style.display = 'none';
    winModal.style.display = 'none';
    aboutSection.style.display = 'none';
    helpSection.style.display = 'none';

    contactSection.style.display = 'flex';
    contactLink.classList.add('active');
    homeLink.classList.remove('active');
    helpLink.classList.remove('active');
    aboutLink.classList.remove('active');
}

function startGameFlow() {
    showHome();
}

homeLink.addEventListener('click', (e) => {
    e.preventDefault();
    showHome();
});

helpLink.addEventListener('click', (e) => {
    e.preventDefault();
    showHelp();
});

playNowBtn.addEventListener('click', startGameFlow);

aboutLink.addEventListener('click', (e) => {
    e.preventDefault();
    showAbout();
});

contactLink.addEventListener('click', (e) => {
    e.preventDefault();
    showContact();
});

backToGameBtn.addEventListener('click', showHome);
closeContactBtn.addEventListener('click', showHome);

// Contact Form Logic
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get values (not strictly used here but good practice)
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;

    if (name && email && message) {
        alert("Message sent successfully! We will reply to you soon.");
        contactForm.reset();
        showHome();
    }
});


// Game Initialization Logic
document.addEventListener('DOMContentLoaded', () => {
    loadBestScore();
});

playerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = playerNameInput.value.trim();

    if (name === '') {
        nameError.style.display = 'block';
        return;
    }

    nameError.style.display = 'none';
    currentPlayer = name;
    displayPlayerName.textContent = currentPlayer;

    // Switch Views
    playerModal.style.display = 'none';
    gameContainer.style.display = 'block';
    createBoard();
});

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function createBoard() {
    gameBoard.innerHTML = '';
    const shuffledSymbols = shuffle([...symbols]);
    cards = [];

    shuffledSymbols.forEach((symbol, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.symbol = symbol;
        card.dataset.index = index;

        card.innerHTML = `
            <div class="card-face card-front"></div>
            <div class="card-face card-back">
                <i class="fas ${symbol}"></i>
            </div>
        `;

        card.addEventListener('click', () => flipCard(card));
        gameBoard.appendChild(card);
        cards.push(card);
    });
}

function flipCard(card) {
    if (isLocked || card.classList.contains('flipped') || card.classList.contains('matched')) return;

    if (!gameStarted) {
        startTimer();
        gameStarted = true;
    }

    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        incrementMoves();
        checkMatch();
    }
}

function checkMatch() {
    isLocked = true;
    const [card1, card2] = flippedCards;
    const match = card1.dataset.symbol === card2.dataset.symbol;

    if (match) {
        handleMatch();
    } else {
        mistakes++;
        mistakesDisplay.textContent = mistakes;

        if (mistakes >= 7) {
            setTimeout(() => {
                alert('Game Over! You made too many mistakes.');
                resetGame();
            }, 500);
        } else {
            unflipCards();
        }
    }
}

function handleMatch() {
    flippedCards.forEach(card => card.classList.add('matched'));
    matchedPairs++;
    flippedCards = [];
    isLocked = false;

    if (matchedPairs === symbols.length / 2) {
        endGame();
    }
}

function unflipCards() {
    setTimeout(() => {
        flippedCards.forEach(card => card.classList.remove('flipped'));
        flippedCards = [];
        isLocked = false;
    }, 1000);
}

function incrementMoves() {
    moves++;
    movesDisplay.textContent = moves;
}

function startTimer() {
    if (timer) clearInterval(timer);
    seconds = 0;
    timer = setInterval(() => {
        seconds++;
        const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
        const secs = (seconds % 60).toString().padStart(2, '0');
        timerDisplay.textContent = `${mins}:${secs}`;
    }, 1000);
}

function stopTimer() {
    clearInterval(timer);
}

function resetGame() {
    stopTimer();
    seconds = 0;
    moves = 0;
    mistakes = 0;
    matchedPairs = 0;
    flippedCards = [];
    isLocked = false;
    gameStarted = false;

    movesDisplay.textContent = '0';
    mistakesDisplay.textContent = '0';
    timerDisplay.textContent = '00:00';
    winModal.style.display = 'none';

    createBoard();
}

function endGame() {
    stopTimer();
    finalMovesDisplay.textContent = moves;
    finalTimeDisplay.textContent = timerDisplay.textContent;
    saveScore();
    setTimeout(() => {
        winModal.style.display = 'flex';
    }, 500);
}

function saveScore() {
    const previousBest = localStorage.getItem('memoryBestMoves');
    if (!previousBest || moves < parseInt(previousBest)) {
        localStorage.setItem('memoryBestMoves', moves);
        localStorage.setItem('memoryBestPlayer', currentPlayer);
        loadBestScore();
    }
}

function loadBestScore() {
    const bestMoves = localStorage.getItem('memoryBestMoves');
    const bestPlayer = localStorage.getItem('memoryBestPlayer');

    if (bestMoves && bestPlayer) {
        bestScoreDisplay.textContent = `${bestMoves} moves (${bestPlayer})`;
    } else {
        bestScoreDisplay.textContent = '-';
    }
}

restartBtn.addEventListener('click', resetGame);
playAgainBtn.addEventListener('click', resetGame);
playAgainBtn.addEventListener('click', resetGame);

// About Modal Event Listeners
aboutLink.addEventListener('click', (e) => {
    e.preventDefault();
    aboutModal.style.display = 'flex';
});

closeAboutBtn.addEventListener('click', () => {
    aboutModal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === aboutModal) {
        aboutModal.style.display = 'none';
    }
});
