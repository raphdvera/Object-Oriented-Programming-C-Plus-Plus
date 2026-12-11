# RPG Battle Arena - Development Document

## 1. Purpose

The purpose of this project is to develop an interactive, web-based RPG battle game using object-oriented programming and AI coding agents. Additionally, the player will select a character and participate in turn-based battles against computer-controlled enemies. The project will demonstrate encapsulation, inheritance, polymorphism, abstraction, Single Responsibility Principle (SRP), and Interface Segregation Principle (ISP).

## 2. Project References

- Phaser: https://phaser.io/
- Pokemon: https://www.pokemon.com/
- JavaScript
- Ideas from both the Pokemon and RPG game assignments we did in general.

## 3. Design

The application will be developed using HTML, CSS, and JavaScript which will run in a web browser. HTML provides structure of application, CSS controls the appearance, and JavaScript will implement the game logic using object-oriented programming.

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

User selects a character to perform a battle with an enemy in which they will alternate turns until either character reaches zero health. By winning a battle, it rewards user with experience points which helps the player to level up. Application will prioritize functionality, reliability, simplicity, and usability.

## 4. Object-Oriented Programming Principles

- Encapsulation: Character attributes management through class method protection.
- Inheritance: Character types inherit from a general Character class.
- Polymorphism: Each character type has its own attack behavior.
- Abstraction: Separate game logic from the user interface.
- Single Responsibility Principle (SRP): Each class and agent has a specific responsibility.
- Interface Segregation Principle (ISP): Classes and agents depend only on operations necessary.

### Class Architecture

The application uses multiple classes that work together while maintaining individual responsibilities.

- Character: Health, damage, healing, defense management.
- Vanguard: Inherited from Character and works on physical attacks.
- Arcanist: Inherited from Character and works on magical attacks.
- Ranger: Inherited from Character and works on ranged attacks.
- Warden: Inherited from Charcater and represents computer-controlled enemy.
- Progression: Management of exp points and level.
- Battle: Management of turn-based combat, valid actions, win/lose.
- ArenaView: Manages user interface, health bars, buttons, and battle messages.

### Implementation of Principles

SRP applied to separate character attributes, battle mechanics, and progression/user interface responsibilites into different classes and ISP is applied to limit interactions betwen these classes to properly operate for their responsibilities. JavaScript is also used.

### UML Class Diagram

AI/Codex helped to create UML class diagram.

```mermaid
classDiagram
    class Character {
        -health
        -baseHealth
        -level
        -guarding
        +attack(target)
        +attackStyle()
        +takeDamage(amount)
        +defend()
        +heal()
        +prepareForBattle(level)
    }

    class Vanguard {
        +attackStyle()
    }

    class Arcanist {
        +attackStyle()
    }

    class Ranger {
        +attackStyle()
    }

    class Warden {
        +attackStyle()
        +respond(target, turn)
    }

    class Progression {
        -xp
        +rewardVictory()
    }

    class Battle {
        -state
        -turn
        +allows(action)
        +play(action)
        +playEnemyTurn()
    }

    class ArenaView {
        +start(player, progress)
        +render()
        +showResult()
    }

    Character <|-- Vanguard
    Character <|-- Arcanist
    Character <|-- Ranger
    Character <|-- Warden
    Battle --> Character
    Battle --> Warden
    Battle --> Progression
    ArenaView --> Battle
```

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

### AI Agent Collaboration

The three agents (Developer, Evaluator, Tester) are collaborated through Codex to review and improve the RPG application. The agents also communicated their findings to identify problems and improve functionality and reliability.

### Developer Agent Findings

The developer agent implemented corrections to issues such as battle continuation, enemy-turn timer, invalid character level andling, and protection of battle state.

### Evaluator Agent Findings

The evaluator agent reviewed the application of said OOP and SOLID principles. There was a remaining limitation that was identified that involved battle objects sharing character and progression data.

### Agent Collaboration Workflow

1. Developer agent reviews existing implementation.
2. Evaluator agent reviews design and code.
3. Tester agent executes functionality.
4. Agents communicate their identified issues.
5. Developer agent implements corrections.
6. Tester agent verifies the implementation.
7. I (human programmer) reviews results.

### Agent Reports

- [Developer Agent Report](agents/developer.md)
- [Evaluator Agent Report](agents/evaluator.md)
- [Tester Agent Report](agents/tester.md)

### Evidence of Agent Collaboration

![AI Agent Collaboration](images/agents.png)

## 6. Methods of Execution and Validation

### Methods of Execution

- Programmer establishes requirements.
- Developer Agent implements application.
- Evaluator Agent reviews implementation.
- Tester Agent executes and tests application.
- Developer Agent corrects issues.
- Programmer reviews and approves.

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

### Testing Results

The tester agent performed 18 automated checks on the original application (10 passes, 8 failed). With this, the developer agent corrected the issues, and the tester agent repeated the tests and checked to verify that a completed battle could only be continued once.

### Application Improvements

- Battle continuation functionality corrected.
- Enemy-turn timer improvement.
- Prevented invalid character level handling.
- Protected battle state through improved encapsulation.
- Prevented finished battles from being continued multiple times.

### Functionality Tested

Functionalities such as character selection, fight and heal abilities, health limits, turn-based combat, win/lose, experience/leveling, restart functionality, and battle continuation.

### Remaining Limitations

The automated tests were excuted in a simulated environment and actual browser rendering/real-time timing is required through manual verification. The evaluator agent also found a remaining limitation of shared progression data between completed/current battles.

### Final Evaluation

The collaboration between the three agents improved the functionality and reliability of the application. The agents improved checks, now passing all 19 of them. The development process demonstrates the importance of object-oriented programming, agent responsibilities, continuous evaluation, and testing.

### Manual Browser Testing

The application was manually tested to verify its functionality and all the features worked in addition with the conducted testing by the tester agent. Gameplay screenshots also were captured to prove the functionality and appearance of the application.