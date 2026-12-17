class Character {
  #health;

  constructor(name, health, attackPower) {
    this.name = name;
    this.#health = health;
    this.attackPower = attackPower;
  }

  get health() {
    return this.#health;
  }

  isAlive() {
    return this.#health > 0;
  }

  takeDamage(damage) {
    this.#health -= damage;
    if (this.#health < 0) {
      this.#health = 0;
    }
  }

  attack(target) {
    target.takeDamage(this.attackPower);
    console.log(`${this.name} атакує ${target.name}!`);
    console.log(`Здоров'я ${target.name}: ${target.health} HP\n`);
  }

  showStatus() {
    console.log(`${this.name} — Здоров'я: ${this.#health} HP`);
  }
}

class Player extends Character {
  constructor(name) {
    super(name, 100, 20);
    this.inventory = ["Сталевий меч", "Дубовий щит", "Зілля здоров'я"];
  }

  showStatus() {
    super.showStatus();
    console.log(`Інвентар: ${this.inventory.join(", ")}\n`);
  }
}

class Monster extends Character {
  constructor(name) {
    super(name, 80, 15);
  }
}

const player = new Player("Принц Віктор");
const monster = new Monster("Залізний Дракон");

console.log("Гра «Полювання на Залізного Дракона»\n");
player.showStatus();
monster.showStatus();
console.log("");

let round = 1;

while (player.isAlive() && monster.isAlive()) {
  console.log(`=== Раунд ${round} ===`);
  player.attack(monster);

  if (!monster.isAlive()) {
    break;
  }

  monster.attack(player);
  round++;
}

if (player.isAlive()) {
  console.log("🏆 Перемога!");
  console.log(`${player.name} переміг монстра!`);
} else {
  console.log("💀 Поразка!");
  console.log(`${monster.name} переміг у цій битві.`);
}
