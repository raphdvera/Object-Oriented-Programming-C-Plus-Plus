# RPG Battle Arena - Development Document

## 1. Purpose

The purpose of this project is to develop an interactive, web-based RPG battle game using object-oriented programming and AI coding agents.

Additionally, the player will select a character and participate in turn-based battles against computer-controlled enemies.

This project will demonstrate encapsulation, inheritance, polymorphism, abstraction, Single Responsibility Principle (SRP), and Interface Segregation Principle (ISP).

## 2. Project References

- Phaser: https://phaser.io/
- Pokemon: https://www.pokemon.com/
- JavaScript
- Ideas from both the Pokemon and RPG game assignments we did in general.

## 3. Design

The application will be developed using HTML, CSS, and JavaScript which will run in a web browser.

HTML provides structure of application, CSS controls the appearance, and JavaScript will implement the game logic using object-oriented programming.

### Inputs

- Character selection.
- Attack, defend, and heal buttons.
- Restart button.

### Outputs

- Player/enemy health bars.
- Battle messages.
- Damage dealt output.
- Experience points and character level.
- Victory or defeat notification.

### Constraints

- Health ranges from zero to maximum health.
- Each character takes turns performing one action.
- Defeated characters cannot perform anymore.
- Experience points cannot be negative.
- Invalid actions must be prevented.

### Behavior and Priorities

User selects a character to perform a battle with an enemy in which they will alternate turns until either character reaches zero health.

By winning a battle, it rewards user with experience points which helps the player to level up.

Application will prioritize functionality, reliability, simplicity, and usability.

## 4. Object-Oriented Programming Principles

- Encapsulation: Character attributes management through class method protection.
- Inheritance: Character types inherit from a general Character class.
- Polymorphism: Each character type has its own attack behavior.
- Abstraction: Separate game logic from the user interface.
- Single Responsibility Principle (SRP): Each class and agent has a specific responsibility.
- Interface Segregation Principle (ISP): Classes and agents depend only on operations necessary.

## 5. AI Coding Agents

### Developer Agent

- Implement classes, methods, and mechanics for the game.
- Develop graphical user interface.
- Correct identified issues.

### Evaluator Agent

- Reviews source code and design.
- Verifies OOP, SRP, and ISP principles.
- Identifies violations of project requirements.

### Tester Agent

- Executes application.
- Tests functionalities and edge cases.
- Identifies bugs and report results.

### Human Programmer

- Establishes requirements and constraints.
- Supervises agents and reviews work.
- Approves changes and maintains documentation.
- Commit and push changes to GitHub.

## 6. Methods of Execution and Validation

### Methods of Execution

1. Programmer establishes requirements.
2. Developer Agent implements application.
3. Evaluator Agent reviews implementation.
4. Tester Agent executes and tests application.
5. Developer Agent corrects issues.
6. Programmer reviews and approves.

Application will be developed through VS Code and Codex.

### Methods of Validation

- Verifies character selection.
- Verifies attack, defend, and heal abilities.
- Verifies minimum and maximum health limits.
- Verifies correct turn-based behavior.
- Verifies win/lose conditions.
- Verifies experience points/leveling.
- Verifies restart functionality.
- Checks invalid actions and runtime errors.

Evaluation and testing repeats until application satisfies project requirements.

# 7. Development History

- Established project purpose/reference.
- Defined application design/requirement.
- Identified needed inputs, outputs, and constraints.
- Made known OOP and other principles.
- Defined three coding agents and their responsibilities.
- Made clear methods of execution/validation.