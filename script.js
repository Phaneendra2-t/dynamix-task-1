class QuizApp {
    constructor() {
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.selectedAnswers = [];
        this.timer = null;
        this.seconds = 0;
        this.streak = 0;
        this.maxStreak = 0;
        this.soundEnabled = true;
        this.particles = [];
        this.achievements = [];
        this.quizSettings = {
            category: 'all',
            difficulty: 'easy',
            questionCount: 10
        };
        
        this.initializeQuestions();
        this.initializeParticles();
        this.initializeSound();
        this.bindEvents();
        this.createSparkles();
    }

    initializeSound() {
        // Create sound effects using Web Audio API
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Define sound frequencies
        this.sounds = {
            correct: { frequency: 523.25, duration: 200 }, // C5
            incorrect: { frequency: 261.63, duration: 300 }, // C4
            click: { frequency: 440, duration: 100 }, // A4
            complete: { frequency: 659.25, duration: 500 } // E5
        };
    }
    
    playSound(soundName) {
        if (!this.soundEnabled || !this.audioContext) return;
        
        const sound = this.sounds[soundName];
        if (!sound) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.value = sound.frequency;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + sound.duration / 1000);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + sound.duration / 1000);
    }
    
    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        const icon = document.querySelector('#soundToggle i');
        icon.className = this.soundEnabled ? 'fas fa-volume-up' : 'fas fa-volume-mute';
        
        if (this.soundEnabled) {
            this.playSound('click');
        }
    }
    
    initializeQuestions() {
        this.questionBank = {
            webdev: {
                easy: [
                    {
                        question: "What does HTML stand for?",
                        options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"],
                        correct: 0
                    },
                    {
                        question: "Which CSS property is used to change the text color?",
                        options: ["text-color", "font-color", "color", "text-style"],
                        correct: 2
                    },
                    {
                        question: "What is the correct JavaScript syntax to change the content of an HTML element?",
                        options: ["document.getElement('p').innerHTML = 'Hello';", "document.getElementById('p').innerHTML = 'Hello';", "#p.innerHTML = 'Hello';", "document.getElementByName('p').innerHTML = 'Hello';"],
                        correct: 1
                    }
                ],
                medium: [
                    {
                        question: "Which method is used to add an element to the end of an array in JavaScript?",
                        options: ["push()", "pop()", "shift()", "unshift()"],
                        correct: 0
                    },
                    {
                        question: "What is the purpose of the CSS box-sizing property?",
                        options: ["To set the size of the box", "To include padding and border in the element's total width and height", "To create 3D box effects", "To set the z-index of elements"],
                        correct: 1
                    },
                    {
                        question: "Which HTTP status code represents 'Not Found'?",
                        options: ["200", "301", "404", "500"],
                        correct: 2
                    }
                ],
                hard: [
                    {
                        question: "What is the difference between == and === in JavaScript?",
                        options: ["No difference", "== checks value and type, === only checks value", "== checks value only, === checks both value and type", "=== is faster than =="],
                        correct: 2
                    },
                    {
                        question: "What is the purpose of CORS in web development?",
                        options: ["To style web pages", "To allow servers to indicate any origins other than its own from which a browser should permit loading resources", "To optimize database queries", "To compress images"],
                        correct: 1
                    },
                    {
                        question: "Which JavaScript feature allows you to work with asynchronous operations in a more synchronous way?",
                        options: ["Callbacks", "Promises", "Async/Await", "Event Listeners"],
                        correct: 2
                    }
                ]
            },
            math: {
                easy: [
                    {
                        question: "What is 15 + 27?",
                        options: ["40", "42", "41", "43"],
                        correct: 1
                    },
                    {
                        question: "What is 8 × 7?",
                        options: ["54", "56", "58", "60"],
                        correct: 1
                    },
                    {
                        question: "What is 100 ÷ 4?",
                        options: ["20", "25", "30", "35"],
                        correct: 1
                    }
                ],
                medium: [
                    {
                        question: "What is the square root of 144?",
                        options: ["10", "11", "12", "13"],
                        correct: 2
                    },
                    {
                        question: "What is 15% of 200?",
                        options: ["25", "30", "35", "40"],
                        correct: 1
                    },
                    {
                        question: "Solve: 2x + 5 = 15",
                        options: ["x = 5", "x = 6", "x = 7", "x = 8"],
                        correct: 0
                    }
                ],
                hard: [
                    {
                        question: "What is the derivative of x² + 3x + 2?",
                        options: ["2x + 3", "x + 3", "2x + 2", "x² + 3"],
                        correct: 0
                    },
                    {
                        question: "What is the value of π (pi) to 2 decimal places?",
                        options: ["3.12", "3.14", "3.16", "3.18"],
                        correct: 1
                    },
                    {
                        question: "What is the logarithm of 1000 base 10?",
                        options: ["1", "2", "3", "4"],
                        correct: 2
                    }
                ]
            },
            gk: {
                easy: [
                    {
                        question: "What is the capital of France?",
                        options: ["London", "Berlin", "Paris", "Madrid"],
                        correct: 2
                    },
                    {
                        question: "How many continents are there?",
                        options: ["5", "6", "7", "8"],
                        correct: 2
                    },
                    {
                        question: "What is the largest ocean?",
                        options: ["Atlantic", "Indian", "Arctic", "Pacific"],
                        correct: 3
                    }
                ],
                medium: [
                    {
                        question: "Who painted the Mona Lisa?",
                        options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                        correct: 2
                    },
                    {
                        question: "In which year did World War II end?",
                        options: ["1943", "1944", "1945", "1946"],
                        correct: 2
                    },
                    {
                        question: "What is the smallest country in the world?",
                        options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
                        correct: 1
                    }
                ],
                hard: [
                    {
                        question: "Who wrote the novel 'War and Peace'?",
                        options: ["Fyodor Dostoevsky", "Leo Tolstoy", "Anton Chekhov", "Ivan Turgenev"],
                        correct: 1
                    },
                    {
                        question: "What is the chemical symbol for gold?",
                        options: ["Go", "Gd", "Au", "Ag"],
                        correct: 2
                    },
                    {
                        question: "Which planet has the most moons?",
                        options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
                        correct: 1
                    }
                ]
            },
            science: {
                easy: [
                    {
                        question: "What is H2O?",
                        options: ["Hydrogen", "Oxygen", "Water", "Carbon Dioxide"],
                        correct: 2
                    },
                    {
                        question: "How many bones are in the human body?",
                        options: ["106", "206", "306", "406"],
                        correct: 1
                    },
                    {
                        question: "What is the largest organ in the human body?",
                        options: ["Heart", "Brain", "Liver", "Skin"],
                        correct: 3
                    }
                ],
                medium: [
                    {
                        question: "What is the speed of light?",
                        options: ["299,792 km/s", "199,792 km/s", "399,792 km/s", "499,792 km/s"],
                        correct: 0
                    },
                    {
                        question: "What is the powerhouse of the cell?",
                        options: ["Nucleus", "Mitochondria", "Ribosome", "Endoplasmic Reticulum"],
                        correct: 1
                    },
                    {
                        question: "What is the chemical formula for table salt?",
                        options: ["NaCl", "KCl", "CaCl", "MgCl"],
                        correct: 0
                    }
                ],
                hard: [
                    {
                        question: "What is the atomic number of Carbon?",
                        options: ["4", "6", "8", "12"],
                        correct: 1
                    },
                    {
                        question: "What is the process by which plants make their own food?",
                        options: ["Respiration", "Photosynthesis", "Transpiration", "Germination"],
                        correct: 1
                    },
                    {
                        question: "What is the smallest unit of matter?",
                        options: ["Molecule", "Atom", "Proton", "Quark"],
                        correct: 3
                    }
                ]
            },
            sports: {
                easy: [
                    {
                        question: "How many players are on a basketball team?",
                        options: ["4", "5", "6", "7"],
                        correct: 1
                    },
                    {
                        question: "In which sport would you perform a slam dunk?",
                        options: ["Tennis", "Basketball", "Volleyball", "Baseball"],
                        correct: 1
                    },
                    {
                        question: "How often are the Olympic Games held?",
                        options: ["Every 2 years", "Every 3 years", "Every 4 years", "Every 5 years"],
                        correct: 2
                    }
                ],
                medium: [
                    {
                        question: "Who is known as 'The King' in basketball?",
                        options: ["Michael Jordan", "LeBron James", "Kobe Bryant", "Stephen Curry"],
                        correct: 1
                    },
                    {
                        question: "In which year did the first FIFA World Cup take place?",
                        options: ["1920", "1924", "1930", "1934"],
                        correct: 2
                    },
                    {
                        question: "What is the maximum score in ten-pin bowling?",
                        options: ["200", "250", "300", "350"],
                        correct: 2
                    }
                ],
                hard: [
                    {
                        question: "Which tennis player has the most Grand Slam titles?",
                        options: ["Roger Federer", "Rafael Nadal", "Novak Djokovic", "Pete Sampras"],
                        correct: 2
                    },
                    {
                        question: "What is the distance of a marathon?",
                        options: ["26.2 km", "42.195 km", "30 km", "35 km"],
                        correct: 1
                    },
                    {
                        question: "Which country has won the most FIFA World Cups?",
                        options: ["Germany", "Argentina", "Brazil", "Italy"],
                        correct: 2
                    }
                ]
            }
        };
    }

    initializeParticles() {
        this.canvas = document.getElementById('particleCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.resizeCanvas();
        
        window.addEventListener('resize', () => this.resizeCanvas());
        this.animateParticles();
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticle(x, y, color) {
        return {
            x,
            y,
            vx: (Math.random() - 0.5) * 4,
            vy: (Math.random() - 0.5) * 4,
            radius: Math.random() * 3 + 1,
            color,
            alpha: 1,
            decay: 0.02
        };
    }
    
    animateParticles() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const particle = this.particles[i];
            
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.alpha -= particle.decay;
            
            if (particle.alpha <= 0) {
                this.particles.splice(i, 1);
                continue;
            }
            
            this.ctx.save();
            this.ctx.globalAlpha = particle.alpha;
            this.ctx.fillStyle = particle.color;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        }
        
        requestAnimationFrame(() => this.animateParticles());
    }
    
    createSparkles() {
        const sparklesContainer = document.querySelector('.sparkles');
        if (!sparklesContainer) return;
        
        for (let i = 0; i < 20; i++) {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.animationDelay = Math.random() * 3 + 's';
            sparklesContainer.appendChild(sparkle);
        }
    }
    
    createRipple(event) {
        const button = event.currentTarget;
        const ripple = document.createElement('div');
        ripple.className = 'btn-ripple';
        
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        button.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }
    
    handleKeyPress(event) {
        if (document.getElementById('quizScreen').classList.contains('active')) {
            const options = document.querySelectorAll('.option');
            
            // Number keys 1-4 for selecting options
            if (event.key >= '1' && event.key <= '4') {
                const index = parseInt(event.key) - 1;
                if (index < options.length && !options[index].classList.contains('selected')) {
                    this.selectOption(index);
                }
            }
            
            // Enter key for next question
            if (event.key === 'Enter' && !document.getElementById('nextBtn').disabled) {
                this.nextQuestion();
            }
        }
    }

    bindEvents() {
        document.getElementById('startBtn').addEventListener('click', () => this.startQuiz());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextQuestion());
        document.getElementById('restartBtn').addEventListener('click', () => this.restartQuiz());
        document.getElementById('homeBtn').addEventListener('click', () => this.goToHome());
        document.getElementById('soundToggle').addEventListener('click', () => this.toggleSound());
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        
        // Button ripple effects
        document.querySelectorAll('button').forEach(button => {
            button.addEventListener('click', (e) => this.createRipple(e));
        });
    }

    startQuiz() {
        this.playSound('click');
        
        this.quizSettings.category = document.getElementById('categorySelect').value;
        this.quizSettings.difficulty = document.getElementById('difficultySelect').value;
        this.quizSettings.questionCount = parseInt(document.getElementById('questionCount').value);
        
        this.loadQuestions();
        this.showScreen('quizScreen');
        this.displayQuestion();
        this.startTimer();
        
        // Create celebration particles
        this.createCelebrationParticles();
    }

    loadQuestions() {
        this.questions = [];
        let availableQuestions = [];

        if (this.quizSettings.category === 'all') {
            Object.keys(this.questionBank).forEach(category => {
                if (this.questionBank[category][this.quizSettings.difficulty]) {
                    availableQuestions.push(...this.questionBank[category][this.quizSettings.difficulty].map(q => ({
                        ...q,
                        category: this.getCategoryName(category)
                    })));
                }
            });
        } else {
            if (this.questionBank[this.quizSettings.category][this.quizSettings.difficulty]) {
                availableQuestions = this.questionBank[this.quizSettings.category][this.quizSettings.difficulty].map(q => ({
                    ...q,
                    category: this.getCategoryName(this.quizSettings.category)
                }));
            }
        }

        // Shuffle and select questions
        availableQuestions = this.shuffleArray(availableQuestions);
        this.questions = availableQuestions.slice(0, Math.min(this.quizSettings.questionCount, availableQuestions.length));
        
        // Shuffle options for each question
        this.questions = this.questions.map(question => {
            const shuffledOptions = this.shuffleArray([...question.options]);
            const newCorrectIndex = shuffledOptions.indexOf(question.options[question.correct]);
            return {
                ...question,
                options: shuffledOptions,
                correct: newCorrectIndex
            };
        });
    }

    getCategoryName(category) {
        const names = {
            webdev: 'Web Development',
            math: 'Mathematics',
            gk: 'General Knowledge',
            science: 'Science',
            sports: 'Sports'
        };
        return names[category] || category;
    }

    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    displayQuestion() {
        if (this.currentQuestionIndex >= this.questions.length) {
            this.showResults();
            return;
        }

        const question = this.questions[this.currentQuestionIndex];
        
        // Update question number and progress
        document.getElementById('questionNumber').textContent = 
            `Question ${this.currentQuestionIndex + 1} of ${this.questions.length}`;
        
        const progressPercentage = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        document.getElementById('progressFill').style.width = `${progressPercentage}%`;
        
        // Update streak
        document.getElementById('streakCount').textContent = this.streak;
        
        // Update category and difficulty badges
        document.getElementById('categoryBadge').textContent = question.category;
        const difficultyBadge = document.getElementById('difficultyBadge');
        difficultyBadge.textContent = this.quizSettings.difficulty.charAt(0).toUpperCase() + this.quizSettings.difficulty.slice(1);
        difficultyBadge.className = `difficulty-badge ${this.quizSettings.difficulty}`;
        
        // Update points display
        const points = this.getPointsForDifficulty(this.quizSettings.difficulty);
        document.getElementById('pointsValue').textContent = `+${points}`;
        
        // Display question with animation
        const questionElement = document.getElementById('questionText');
        questionElement.style.opacity = '0';
        setTimeout(() => {
            questionElement.textContent = question.question;
            questionElement.style.opacity = '1';
        }, 200);
        
        // Display options
        const optionsContainer = document.getElementById('optionsContainer');
        optionsContainer.innerHTML = '';
        
        const optionLetters = ['A', 'B', 'C', 'D'];
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.innerHTML = `
                <div class="option-letter">${optionLetters[index]}</div>
                <div class="option-text">${option}</div>
            `;
            optionElement.addEventListener('click', () => this.selectOption(index));
            optionsContainer.appendChild(optionElement);
            
            // Stagger animation
            setTimeout(() => {
                optionElement.style.opacity = '1';
                optionElement.style.transform = 'translateX(0)';
            }, index * 100);
        });
        
        // Reset next button
        document.getElementById('nextBtn').disabled = true;
        document.getElementById('nextBtn').innerHTML = 'Next <i class="fas fa-arrow-right"></i>';
    }

    selectOption(selectedIndex) {
        const options = document.querySelectorAll('.option');
        const question = this.questions[this.currentQuestionIndex];
        
        // Prevent multiple selections
        if (options[selectedIndex].classList.contains('selected')) return;
        
        this.playSound('click');
        
        // Remove previous selections
        options.forEach(option => option.classList.remove('selected', 'correct', 'incorrect'));
        
        // Mark selected option
        options[selectedIndex].classList.add('selected');
        
        // Store answer
        this.selectedAnswers[this.currentQuestionIndex] = selectedIndex;
        
        // Show correct/incorrect feedback with particles
        setTimeout(() => {
            options[question.correct].classList.add('correct');
            
            if (selectedIndex === question.correct) {
                this.score++;
                this.streak++;
                this.maxStreak = Math.max(this.maxStreak, this.streak);
                this.playSound('correct');
                this.createSuccessParticles(options[selectedIndex]);
            } else {
                this.streak = 0;
                this.playSound('incorrect');
                options[selectedIndex].classList.add('incorrect');
                this.createErrorParticles(options[selectedIndex]);
            }
            
            // Update streak display
            document.getElementById('streakCount').textContent = this.streak;
            
            // Enable next button
            document.getElementById('nextBtn').disabled = false;
            
            // Disable all options
            options.forEach(option => {
                option.style.pointerEvents = 'none';
            });
        }, 300);
    }

    nextQuestion() {
        this.currentQuestionIndex++;
        
        if (this.currentQuestionIndex >= this.questions.length) {
            this.showResults();
        } else {
            this.displayQuestion();
        }
    }

    startTimer() {
        this.seconds = 0;
        this.timer = setInterval(() => {
            this.seconds++;
            this.updateTimerDisplay();
        }, 1000);
    }

    updateTimerDisplay() {
        const minutes = Math.floor(this.seconds / 60);
        const secs = this.seconds % 60;
        const display = `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        document.getElementById('timer').textContent = display;
    }

    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }

    showResults() {
        this.stopTimer();
        this.playSound('complete');
        
        const percentage = Math.round((this.score / this.questions.length) * 100);
        const wrongAnswers = this.questions.length - this.score;
        
        document.getElementById('scorePercentage').textContent = `${percentage}%`;
        document.getElementById('scoreText').textContent = `You scored ${this.score} out of ${this.questions.length}`;
        document.getElementById('correctAnswers').textContent = this.score;
        document.getElementById('wrongAnswers').textContent = wrongAnswers;
        document.getElementById('totalTime').textContent = document.getElementById('timer').textContent;
        
        // Performance message
        let message = '';
        if (percentage >= 90) {
            message = '🏆 Outstanding! You\'re a quiz master!';
        } else if (percentage >= 70) {
            message = '🌟 Great job! You really know your stuff!';
        } else if (percentage >= 50) {
            message = '👍 Good effort! Keep practicing!';
        } else {
            message = '💪 Nice try! Learning is a journey!';
        }
        document.getElementById('performanceMessage').textContent = message;
        
        // Add achievements
        this.addAchievements(percentage);
        
        // Create confetti for high scores
        if (percentage >= 70) {
            this.createConfetti();
        }
        
        this.showScreen('resultsScreen');
    }

    restartQuiz() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.selectedAnswers = [];
        this.seconds = 0;
        
        this.loadQuestions();
        this.showScreen('quizScreen');
        this.displayQuestion();
        this.startTimer();
    }

    goToHome() {
        this.stopTimer();
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.selectedAnswers = [];
        this.seconds = 0;
        
        this.showScreen('startScreen');
    }

    getPointsForDifficulty(difficulty) {
        const points = {
            easy: 10,
            medium: 20,
            hard: 30
        };
        return points[difficulty] || 10;
    }
    
    createSuccessParticles(element) {
        const rect = element.getBoundingClientRect();
        const colors = ['#4caf50', '#8bc34a', '#cddc39'];
        
        for (let i = 0; i < 10; i++) {
            const color = colors[Math.floor(Math.random() * colors.length)];
            this.particles.push(this.createParticle(
                rect.left + rect.width / 2,
                rect.top + rect.height / 2,
                color
            ));
        }
    }
    
    createErrorParticles(element) {
        const rect = element.getBoundingClientRect();
        const colors = ['#f44336', '#ff9800', '#ff5722'];
        
        for (let i = 0; i < 8; i++) {
            const color = colors[Math.floor(Math.random() * colors.length)];
            this.particles.push(this.createParticle(
                rect.left + rect.width / 2,
                rect.top + rect.height / 2,
                color
            ));
        }
    }
    
    createCelebrationParticles() {
        const colors = ['#667eea', '#764ba2', '#f093fb', '#ffd700'];
        
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const color = colors[Math.floor(Math.random() * colors.length)];
                this.particles.push(this.createParticle(
                    Math.random() * window.innerWidth,
                    Math.random() * window.innerHeight,
                    color
                ));
            }, i * 50);
        }
    }
    
    createConfetti() {
        const container = document.querySelector('.confetti-container');
        if (!container) return;
        
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffd700', '#667eea'];
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 3 + 's';
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            container.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 5000);
        }
    }
    
    addAchievements(percentage) {
        const achievements = [];
        
        if (percentage === 100) {
            achievements.push({ icon: '🏆', text: 'Perfect Score!' });
        }
        if (this.maxStreak >= 5) {
            achievements.push({ icon: '🔥', text: `${this.maxStreak} Streak!` });
        }
        if (this.seconds < 60) {
            achievements.push({ icon: '⚡', text: 'Speed Demon!' });
        }
        if (this.quizSettings.difficulty === 'hard' && percentage >= 70) {
            achievements.push({ icon: '💎', text: 'Hard Mode Master!' });
        }
        
        const container = document.getElementById('achievementBadges');
        container.innerHTML = '';
        
        achievements.forEach((achievement, index) => {
            setTimeout(() => {
                const badge = document.createElement('div');
                badge.className = 'achievement-badge';
                badge.innerHTML = `
                    <span>${achievement.icon}</span>
                    <span>${achievement.text}</span>
                `;
                container.appendChild(badge);
            }, index * 200);
        });
    }
showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }
}

// Initialize the quiz app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new QuizApp();
});
