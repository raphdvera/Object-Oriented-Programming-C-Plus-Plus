"use strict";

const enemyTurnDelay = 1500;

class ArenaView {
    #battle;
    #enemyTimer;

    constructor() {
        this.selection = document.querySelector("#selection");
        this.arena = document.querySelector("#arena");
        this.status = document.querySelector("#status");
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
                this.start(fighter.create(), new Progression());
            });
            rosterElement.append(button);
        }

        for (const button of this.actions) {
            button.addEventListener("click", () => {
                if (!this.#battle?.allows(button.dataset.action)) return;
                this.addMessages(this.#battle.play(button.dataset.action));
                this.render();
                if (this.#battle.state === "victory") this.next.focus();
                if (this.#battle.state === "enemy") {
                    this.status.focus();
                    this.#enemyTimer = setTimeout(() => {
                        this.addMessages(this.#battle.playEnemyTurn());
                        this.render();
                        if (this.#battle.state === "defeat") this.restart.focus();
                    }, enemyTurnDelay);
                }
            });
        }

        this.next.addEventListener("click", () => {
            const { player, progress } = this.#battle;
            player.prepareForBattle(progress.level);
            this.start(player, progress);
        });

        this.restart.addEventListener("click", () => {
            clearTimeout(this.#enemyTimer);
            this.#battle = undefined;
            this.arena.hidden = true;
            this.restart.hidden = true;
            this.selection.hidden = false;
            this.selection.querySelector("h2").focus();
        });
    }

    start(player, progress) {
        this.#battle = new Battle(player, progress);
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
        this.status.textContent = {
            active: `Turn ${turn} · Your turn`,
            enemy: `${enemy.name} is deciding…`,
            victory: "Victory!",
            defeat: "Defeat",
        }[state];

        document.querySelector("#progress").textContent = `Level ${progress.level} · ${progress.xp} XP`;
        this.renderFighter("player", player);
        this.renderFighter("enemy", enemy);
        for (const button of this.actions) {
            button.disabled = !this.#battle.allows(button.dataset.action);
        }
        this.next.hidden = state !== "victory";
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
