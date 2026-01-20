# 🧠 Interactive Quiz Master

A stunning, feature-rich quiz application built with modern web technologies. Test your knowledge across multiple categories with beautiful animations, sound effects, and interactive features!

## ✨ Features

### 🎯 Core Quiz Functionality
- **Multiple Categories**: Web Development, Mathematics, General Knowledge, Science, Sports
- **Three Difficulty Levels**: Easy, Medium, Hard
- **Randomized Questions**: Questions and options are shuffled for each quiz
- **Progress Tracking**: Visual progress bar and question counter
- **Scoring System**: Points based on difficulty level

### 🎨 Visual Design
- **Glassmorphic UI**: Modern glass-morphism design with backdrop blur
- **Animated Gradients**: Dynamic color-shifting backgrounds
- **Particle Effects**: Success/error particles and celebrations
- **Smooth Transitions**: Animate.css powered animations
- **Responsive Layout**: Works perfectly on all devices
- **Floating Elements**: Background shapes and sparkles

### 🎵 Interactive Features
- **Sound Effects**: Web Audio API for dynamic sounds
- **Keyboard Shortcuts**: Use 1-4 keys and Enter for navigation
- **Button Ripple Effects**: Material Design inspired ripples
- **Hover Animations**: Interactive feedback on all elements
- **Confetti Celebrations**: For high scores (70%+)

### 🏆 Gamification
- **Streak System**: Track consecutive correct answers
- **Achievement Badges**: 
  - 🏆 Perfect Score (100%)
  - 🔥 Streak Master (5+ streak)
  - ⚡ Speed Demon (under 60 seconds)
  - 💎 Hard Mode Master (70%+ on hard)
- **Performance Messages**: Dynamic feedback based on score
- **Timer Display**: Track completion time

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (recommended)

### Installation
1. Clone or download the repository
2. Navigate to the project directory
3. Start a local web server:

```bash
# Using Python
python -m http.server 3000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:3000
```

4. Open your browser and navigate to `http://localhost:3000`

## 🎮 How to Play

1. **Start Screen**: Choose your preferences
   - Select category (or "All Categories")
   - Choose difficulty level
   - Set number of questions
   - Click "Start Quiz"

2. **Quiz Screen**: Answer questions
   - Click on an option or use keys 1-4
   - Get instant visual and audio feedback
   - Press Enter or click "Next" to continue
   - Watch your streak and progress

3. **Results Screen**: View your performance
   - See your score percentage
   - Check detailed statistics
   - Earn achievement badges
   - Celebrate with confetti (for high scores)
   - Try again or return home

## 🎹 Keyboard Shortcuts

| Key | Action |
|------|--------|
| 1-4 | Select answer option |
| Enter | Go to next question |
| Space | Toggle sound (when available) |

## 🛠️ Technologies Used

### Frontend
- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with animations
- **JavaScript ES6+**: Core functionality and interactivity

### Libraries & Frameworks
- **Animate.css**: Pre-built animations
- **Font Awesome**: Icon library
- **Google Fonts**: Poppins typography

### APIs & Features
- **Web Audio API**: Dynamic sound generation
- **Canvas API**: Particle effects
- **CSS Grid & Flexbox**: Responsive layouts
- **CSS Variables**: Theme management

## 📁 Project Structure

```
dynamix/
├── index.html          # Main HTML structure
├── style.css           # Styles and animations
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🎯 Question Categories

### Web Development
- HTML, CSS, JavaScript fundamentals
- HTTP status codes
- Modern web concepts

### Mathematics
- Basic arithmetic
- Algebra and calculus
- Mathematical concepts

### General Knowledge
- Geography and history
- Arts and culture
- World facts

### Science
- Biology and chemistry
- Physics concepts
- Scientific principles

### Sports
- Popular sports trivia
- Rules and history
- Records and achievements

## 🏅 Scoring System

### Points by Difficulty
- **Easy**: 10 points per correct answer
- **Medium**: 20 points per correct answer
- **Hard**: 30 points per correct answer

### Performance Ratings
- **90-100%**: 🏆 Outstanding - Quiz Master!
- **70-89%**: 🌟 Great Job - You really know your stuff!
- **50-69%**: 👍 Good Effort - Keep practicing!
- **Below 50%**: 💪 Nice Try - Learning is a journey!

## 🎨 Customization

### Adding New Questions
Edit the `questionBank` object in `script.js`:

```javascript
categoryName: {
    difficulty: [
        {
            question: "Your question here?",
            options: ["Option A", "Option B", "Option C", "Option D"],
            correct: 0 // Index of correct answer
        }
    ]
}
```

### Modifying Styles
- Change colors in CSS variables
- Adjust animation speeds
- Modify layout breakpoints

### Sound Customization
Edit the `sounds` object in `initializeSound()` method:

```javascript
this.sounds = {
    correct: { frequency: 523.25, duration: 200 },
    incorrect: { frequency: 261.63, duration: 300 },
    click: { frequency: 440, duration: 100 },
    complete: { frequency: 659.25, duration: 500 }
};
```

## 🐛 Troubleshooting

### Common Issues

**Sound Not Working**
- Check browser audio permissions
- Ensure user interaction before audio plays
- Try refreshing the page

**Particles Not Showing**
- Check if Canvas is supported
- Verify JavaScript console for errors
- Ensure no ad blockers are interfering

**Animations Lagging**
- Close other browser tabs
- Check device performance
- Reduce animation quality if needed

**Layout Issues**
- Refresh the page
- Check browser compatibility
- Ensure viewport meta tag is present

## 🌟 Future Enhancements

- [ ] Multiplayer support
- [ ] Question bank expansion
- [ ] User profiles and statistics
- [ ] Custom themes
- [ ] Voice commands
- [ ] Mobile app version
- [ ] Leaderboard system
- [ ] Question creation tool

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

## 👥 Credits

Created with ❤️ using modern web technologies.

---

**Enjoy the Quiz Master experience! 🎮✨**
