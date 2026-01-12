const QUESTIONS_NEEDED = 5;

let score = 0;
let currentQuestion = null;
let gameActive = true;

const gameScreen = document.getElementById('gameScreen');
const winScreen = document.getElementById('winScreen');
const questionEl = document.getElementById('question');
const answerInput = document.getElementById('answerInput');
const submitBtn = document.getElementById('submitBtn');
const feedbackEl = document.getElementById('feedback');
const scoreEl = document.getElementById('score');
const restartBtn = document.getElementById('restartBtn');

// Event listeners
submitBtn.addEventListener('click', handleSubmit);
answerInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSubmit();
    }
});
restartBtn.addEventListener('click', restartGame);

// Initialize game
function initGame() {
    score = 0;
    gameActive = true;
    gameScreen.classList.remove('hidden');
    winScreen.classList.add('hidden');
    scoreEl.textContent = score;
    generateQuestion();
    answerInput.focus();
}

// Generate a random arithmetic question
function generateQuestion() {
    const operations = ['+', '-', '*', '/'];
    const operation = operations[Math.floor(Math.random() * operations.length)];
    
    let num1 = Math.floor(Math.random() * 20) + 1;
    let num2 = Math.floor(Math.random() * 20) + 1;
    
    // For division, ensure we get whole number results
    if (operation === '/') {
        num1 = Math.floor(Math.random() * 12) * (Math.floor(Math.random() * 12) + 1);
        num2 = Math.floor(Math.random() * 12) + 1;
    }
    
    // For subtraction, ensure positive results
    if (operation === '-' && num1 < num2) {
        [num1, num2] = [num2, num1];
    }
    
    currentQuestion = {
        num1: num1,
        num2: num2,
        operation: operation
    };
    
    const correctAnswer = eval(`${num1} ${operation} ${num2}`);
    currentQuestion.correctAnswer = Math.round(correctAnswer * 100) / 100;
    
    questionEl.textContent = `${num1} ${operation} ${num2} = ?`;
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    answerInput.value = '';
}

// Handle answer submission
function handleSubmit() {
    if (!gameActive) return;
    
    const userAnswer = parseFloat(answerInput.value);
    
    if (isNaN(userAnswer)) {
        feedbackEl.textContent = 'Please enter a valid number';
        feedbackEl.className = 'feedback feedback-error';
        return;
    }
    
    if (Math.abs(userAnswer - currentQuestion.correctAnswer) < 0.01) {
        // Correct answer
        score++;
        scoreEl.textContent = score;
        feedbackEl.textContent = '✓ Correct!';
        feedbackEl.className = 'feedback feedback-correct';
        
        if (score >= QUESTIONS_NEEDED) {
            gameActive = false;
            endGame();
        } else {
            setTimeout(() => {
                generateQuestion();
                answerInput.focus();
            }, 1500);
        }
    } else {
        // Wrong answer
        feedbackEl.textContent = `✗ Wrong! The correct answer is ${currentQuestion.correctAnswer}`;
        feedbackEl.className = 'feedback feedback-error';
        
        setTimeout(() => {
            generateQuestion();
            answerInput.focus();
        }, 2000);
    }
}

// End game and show win screen
function endGame() {
    gameScreen.classList.add('hidden');
    winScreen.classList.remove('hidden');
}

// Restart game
function restartGame() {
    initGame();
}

// Start the game when page loads
window.addEventListener('load', initGame);
