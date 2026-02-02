# Draft Rush

A fast-paced esports drafting game where players act as coaches making strategic picks and bans under time pressure.

## 🎮 Game Overview

Draft Rush challenges players to draft a complete team of 5 champions/agents and ban 3 threats within 60 seconds. Score points based on synergy, counters, and speed!

## ✨ Features

- **60-Second Drafting Rounds**: Fast-paced strategic decision making
- **Strategic Scoring System**: Points for synergy, counters, and time bonuses
- **Player Registration**: Save your name and track your progress
- **LocalStorage Persistence**: Scores and settings saved locally
- **Settings Panel**: Customize game time, difficulty, sounds, and themes
- **Interactive Rules**: Accordion-style rules section
- **Live Score Display**: Real-time score updates with animations
- **Leaderboard**: Track top 10 scores
- **Session Statistics**: Games played, average score, best score
- **Export/Import Scores**: Backup and restore your scores
- **Responsive Design**: Optimized for desktop and touchscreen booths
- **Sound Effects**: Audio feedback for picks, bans, and warnings
- **Difficulty Levels**: Easy, Medium, and Hard modes

## 🎯 How to Play

1. Enter your name on the welcome screen
2. Review the rules and adjust settings if needed
3. Start a 60-second draft round
4. Select 5 champions for your team
5. Ban 3 threats from the opponent
6. Score points based on:
   - Base points for each pick/ban
   - Synergy bonuses for complementary roles
   - Counter bonuses for picking against threats
   - Time bonus multiplier
   - Penalties for unbalanced compositions

## 🚀 Getting Started

Simply open `index.html` in a modern web browser. No build process or dependencies required!

## 🎨 Design

- **Primary Color**: Blue (#03A9F4)
- **Theme**: Dark esports aesthetic with light theme option
- **Touch-Friendly**: Large buttons optimized for touchscreen booths
- **Visual Feedback**: Clear animations and visual cues for all actions

## 📁 Project Structure

```
draftrush/
├── index.html          # Main game HTML
├── styles.css          # Game styles
├── script.js           # Game logic
├── README.md           # This file
├── LICENSE             # MIT License
├── .gitignore          # Git ignore rules
└── projectdocs/        # Project documentation (not committed)
```

## 🛠️ Technologies

- Pure HTML5
- CSS3 (with CSS Grid and Flexbox)
- Vanilla JavaScript (ES6+)
- LocalStorage API
- Web Audio API (for sound effects)

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎮 Game Mechanics

### Scoring Breakdown

- **Base Points**: 10 points per pick/ban
- **Synergy Bonus**: +15 points for complementary roles
- **Counter Bonus**: +20 points for countering threats
- **Time Bonus**: Multiplier based on remaining time
- **Penalties**: -10 points for unbalanced compositions

### Difficulty Levels

- **Easy**: Simple threats, more time
- **Medium**: Moderate threats, standard time
- **Hard**: Complex threats, less time

## 🔧 Settings

- Adjustable game time (30-120 seconds)
- Difficulty selection
- Sound effects toggle
- Theme selection (Dark/Light)
- Score export/import
- Clear all scores option

## 📊 Leaderboard

The leaderboard tracks the top 10 scores with player names and dates. Scores are stored locally in your browser.

## 🎵 Sound Effects

- Pick sound: High-pitched beep
- Ban sound: Low-pitched beep
- Start sound: Game start notification
- End sound: Two-tone completion
- Warning sound: Time running low

Enjoy drafting! 🎮

