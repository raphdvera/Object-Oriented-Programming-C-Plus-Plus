"use strict";

const enemyTurnDelay = 1500;

class ArenaView {
    #battle;
    #enemyTimer;

    constructor() {
        this.selection = document.querySelector("#selection");
        this.arena = document.querySelector("#arena");
        this.combat = document.querySelector("#combat");
        this.status = document.querySelector("#status");
        this.result = document.querySelector("#result");
        this.resultTitle = document.querySelector("#result-title");
        this.log = document.querySelector("#log");
        this.restart = document.querySelector("#restart");
        this.next = document.querySelector("#next");
        this.actions = [...document.querySelectorAll("[data-action]")];

        const rosterElement = document.querySelector("#roster");
        for (const fighter of roster) {
            const preview = fighter.create();
            const button = document.createElement("button");
            button.type = "button";
            const crest = document.createElement("span");
            crest.className = "crest";
            crest.setAttribute("aria-hidden", "true");
            crest.textContent = fighter.icon;
            const title = document.createElement("strong");
            title.textContent = preview.name;
            const details = document.createElement("span");
            details.textContent = `${preview.maxHealth} HP · ${preview.attackDamage} damage`;
            button.append(crest, title, details);
            button.addEventListener("click", () => {
                document.querySelector("#player-icon").textContent = fighter.icon;
                this.start(new Battle(fighter.create(), new Progression()));
            });
            rosterElement.append(button);
        }

        for (const button of this.actions) {
            button.addEventListener("click", () => {
                if (!this.#battle?.allows(button.dataset.action)) return;
                this.addMessages(this.#battle.play(button.dataset.action));
                this.render();
                if (this.#battle.state === "enemy") {
                    this.status.focus();
                    this.#enemyTimer = setTimeout(() => {
                        this.#enemyTimer = undefined;
                        this.addMessages(this.#battle.playEnemyTurn());
                        this.render();
                    }, enemyTurnDelay);
                }
            });
        }

        this.next.addEventListener("click", () => {
            const battle = this.#battle?.nextBattle();
            if (battle) this.start(battle);
        });

        const showMainMenu = () => {
            this.cancelEnemyTurn();
            this.#battle = undefined;
            this.arena.hidden = true;
            this.restart.hidden = true;
            this.selection.hidden = false;
            this.selection.querySelector("h2").focus();
        };
        this.restart.addEventListener("click", showMainMenu);
        document.querySelector("#main-menu").addEventListener("click", showMainMenu);
    }

    cancelEnemyTurn() {
        clearTimeout(this.#enemyTimer);
        this.#enemyTimer = undefined;
    }

    start(battle) {
        this.cancelEnemyTurn();
        this.#battle = battle;
        this.log.replaceChildren();
        this.selection.hidden = true;
        this.arena.hidden = false;
        this.restart.hidden = false;
        this.addMessages([`${this.#battle.enemy.name} enters the arena.`]);
        this.render();
        this.status.focus();
    }

    addMessages(messages) {
        for (const message of messages) {
            const item = document.createElement("li");
            item.textContent = message;
            this.log.append(item);
        }
        this.log.scrollTop = this.log.scrollHeight;
    }

    render() {
        const { player, enemy, progress, state, turn } = this.#battle;
        const finished = state === "victory" || state === "defeat";
        this.combat.hidden = finished;
        this.result.hidden = !finished;
        this.restart.hidden = finished;
        if (finished) {
            this.showResult(state, progress, player, enemy);
            return;
        }

        this.status.textContent = state === "enemy"
            ? `${enemy.name} is deciding…`
            : `Turn ${turn} · Your turn`;
        document.querySelector("#progress").textContent = `Level ${progress.level} · ${progress.xp} XP`;
        this.renderFighter("player", player);
        this.renderFighter("enemy", enemy);
        for (const button of this.actions) {
            button.disabled = !this.#battle.allows(button.dataset.action);
        }
    }

    showResult(state, progress, player, enemy) {
        const won = state === "victory";
        this.result.dataset.outcome = state;
        this.resultTitle.textContent = won ? "You won!" : "You lost!";
        document.querySelector("#result-icon").textContent = won ? "♛" : "⚔";
        document.querySelector("#result-summary").textContent = won
            ? `+${Progression.xpPerLevel} XP · Level ${progress.level}`
            : `${enemy.name} defeated ${player.name}.`;
        this.next.textContent = won ? "Continue to Next Battle" : "Start New Game";
        this.resultTitle.focus();
    }

    renderFighter(side, fighter) {
        document.querySelector(`#${side}-name`).textContent = fighter.name;
        document.querySelector(`#${side}-hp`).textContent = `${fighter.health} / ${fighter.maxHealth} HP`;
        const health = document.querySelector(`#${side}-health`);
        health.max = fighter.maxHealth;
        health.value = fighter.health;
    }
}

new ArenaView();
