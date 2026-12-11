"use strict";

function validateBattleLevel(level) {
    if (!Number.isSafeInteger(level) || level < 1) {
        throw new RangeError("Level must be a positive safe integer.");
    }
}

class Character {
    #health;
    #baseHealth;
    #level = 1;
    #guarding = false;

    constructor(name, maxHealth) {
        if (!Number.isFinite(maxHealth) || maxHealth <= 0) {
            throw new RangeError("Maximum health must be a positive finite number.");
        }
        this.name = name;
        this.#health = maxHealth;
        this.#baseHealth = maxHealth;
    }

    get health() { return this.#health; }
    get maxHealth() { return this.#baseHealth + (this.#level - 1) * 8; }
    get attackDamage() { return this.attackStyle().damage + (this.#level - 1) * 3; }
    get alive() { return this.#health > 0; }

    attack(target) {
        if (!this.alive || !target.alive) return "";
        const { name } = this.attackStyle();
        const dealt = target.takeDamage(this.attackDamage);
        return `${this.name} uses ${name}. ${target.name} takes ${dealt} damage.`;
    }

    attackStyle() {
        throw new Error("Character subclasses must define an attack style.");
    }

    takeDamage(amount) {
        if (!this.alive || !Number.isFinite(amount) || amount <= 0) return 0;
        const damage = this.#guarding ? Math.ceil(amount / 2) : amount;
        const dealt = Math.min(this.#health, damage);
        this.#guarding = false;
        this.#health -= dealt;
        return dealt;
    }

    defend() {
        if (!this.alive) return "";
        this.#guarding = true;
        return `${this.name} guards against the next hit.`;
    }

    heal() {
        if (!this.alive) return "";
        const recovered = Math.min(this.maxHealth - this.#health, 18);
        this.#health += recovered;
        return `${this.name} recovers ${recovered} HP.`;
    }

    prepareForBattle(level) {
        validateBattleLevel(level);
        this.#level = level;
        this.#health = this.maxHealth;
        this.#guarding = false;
    }
}

class Vanguard extends Character {
    constructor() { super("Vanguard", 110); }
    attackStyle() { return { name: "Iron Cleave", damage: 23 }; }
}

class Arcanist extends Character {
    constructor() { super("Arcanist", 80); }
    attackStyle() { return { name: "Astral Flare", damage: 32 }; }
}

class Ranger extends Character {
    constructor() { super("Ranger", 95); }
    attackStyle() { return { name: "Windshot", damage: 27 }; }
}

class Warden extends Character {
    #damage;

    constructor(level) {
        validateBattleLevel(level);
        super("Ash Warden", 86 + (level - 1) * 8);
        this.#damage = 17 + (level - 1) * 2;
    }

    attackStyle() { return { name: "Ember Strike", damage: this.#damage }; }

    respond(target, turn) {
        if (turn % 5 === 0 && this.health <= this.maxHealth - 18) return this.heal();
        if (turn % 3 === 0) return this.defend();
        return this.attack(target);
    }
}

const roster = [
    { icon: "⚔", create: () => new Vanguard() },
    { icon: "✦", create: () => new Arcanist() },
    { icon: "➶", create: () => new Ranger() },
];

class Progression {
    static get xpPerLevel() { return 100; }
    #xp = 0;

    get xp() { return this.#xp; }
    get level() { return Math.floor(this.#xp / Progression.xpPerLevel) + 1; }

    rewardVictory() {
        this.#xp += Progression.xpPerLevel;
        return `You earned ${Progression.xpPerLevel} XP and reached level ${this.level}.`;
    }
}

class Battle {
    #player;
    #enemy;
    #progress;
    #state = "active";
    #turn = 1;
    #continued = false;

    constructor(player, progress) {
        this.#player = player;
        this.#progress = progress;
        this.#enemy = new Warden(progress.level);
    }

    get state() { return this.#state; }
    get turn() { return this.#turn; }
    get player() { return this.#fighterStatus(this.#player); }
    get enemy() { return this.#fighterStatus(this.#enemy); }
    get progress() {
        return { level: this.#progress.level, xp: this.#progress.xp };
    }

    #fighterStatus({ name, health, maxHealth }) {
        return { name, health, maxHealth };
    }

    nextBattle() {
        if (this.#continued || (this.state !== "victory" && this.state !== "defeat")) return;

        const progress = this.state === "victory" ? this.#progress : new Progression();
        this.#player.prepareForBattle(progress.level);
        const battle = new Battle(this.#player, progress);
        this.#continued = true;
        return battle;
    }

    allows(action) {
        return this.state === "active" && this.#player.alive && this.#enemy.alive &&
            (action === "attack" || action === "defend" ||
                (action === "heal" && this.#player.health < this.#player.maxHealth));
    }

    play(action) {
        if (!this.allows(action)) return [];

        const messages = [this.#player[action](this.#enemy)];
        if (!this.#enemy.alive) {
            this.#state = "victory";
            messages.push(this.#progress.rewardVictory());
        } else {
            this.#state = "enemy";
        }
        return messages;
    }

    playEnemyTurn() {
        if (this.state !== "enemy") return [];

        if (!this.#player.alive) {
            this.#state = "defeat";
            return [];
        }

        const message = this.#enemy.respond(this.#player, this.turn);
        if (this.#player.alive) {
            this.#turn++;
            this.#state = "active";
        } else {
            this.#state = "defeat";
        }
        return [message];
    }
}
