# RPG Battle Arena

## ECE 2310 - Agentic Programming

This project is a web-based RPG battle game developed by using object-oriented programming and AI coding agents.

The purpose of this project is to apply OOP concepts and SOLID principles while using AI agents to implement, evaluate, and test an application.

## AI Coding Agents

- [Developer Agent](agents/developer.md)
- [Evaluator Agent](agents/evaluator.md)
- [Tester Agent](agents/tester.md)

### Agent Collaboration

The agents identified the issues, communicated, and implemented their corrections and verified the application.

![AI Agent Collaboration](images/agents.png)

### Automated Testing Results

Original: 10 passed, 8 failed.
Improved: 19 passed, 0 failed.

## Technologies

- HTML
- CSS
- JavaScript
- OpenAI Codex
- Github

## Development Document

[Development Document](Development.md)

## Play locally

Open `index.html` in a browser. The game requires no installation or build.

Choose Vanguard, Arcanist, or Ranger. Take your time choosing an action. If the Ash Warden survives, it responds after 1.5 seconds. Attack deals damage, Defend halves the next incoming hit (rounded up), and Heal restores up to 18 HP.

A win awards 100 XP and raises your level. Choose **Continue to Next Battle** to restore your health and face a stronger opponent. Each level adds 8 maximum HP and 3 attack damage. After a loss, **Start New Game** starts a fresh run with the same fighter. **Back to Main Menu** returns to character selection after either result.

## Application Screenshots

### Character Selection

![Character Selection](images/selection.png)

### Battle in Progress

![Battle](images/battle.png)

### Victory

![Victory](images/victory.png)

### Defeat

![Defeat](images/defeat.png)

## How to Run the Application

1. Download/clone GitHub repository.
2. Open repository through Visual Studio Code.
3. Navigate Agentic-Programming folder.
4. Open index.html using Live Server extension.
5. Select a character to begin the game.

### How to Play

Choosing to attack deals damage to the enemy, defending reduces incoming damage, healing restores your characters' health, by continuing, it advances to the next battle (may be a harder battle if you win your current one), as well as a restart to reset the game. As said above, players earn experience points by defeating enemies and they can level up as they progress through battles.