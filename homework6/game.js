const player = {
  name: "Принц Віктор",
  health: 100,
  attackPower: 20
};

const monster = {
  name: "Залізний Дракон",
  health: 80,
  attackPower: 15
};

const inventory = ["Сталевий меч", "Дубовий щит", "Зілля здоров'я"];

function attack() {
  monster.health -= player.attackPower;
  if (monster.health < 0) {
    monster.health = 0;
  }
  console.log(`${player.name} атакує ${monster.name}!`);
  console.log(`Здоров'я монстра: ${monster.health} HP\n`);
}

function monsterAttack() {
  player.health -= monster.attackPower;
  if (player.health < 0) {
    player.health = 0;
  }
  console.log(`${monster.name} атакує гравця!`);
  console.log(`Здоров'я гравця: ${player.health} HP\n`);
}

function showStatus() {
  console.log(`Гравець: ${player.name}`);
  console.log(`Здоров'я: ${player.health} HP`);
  console.log(`Інвентар: ${inventory.join(", ")}\n`);
  console.log(`Монстр: ${monster.name}`);
  console.log(`Здоров'я: ${monster.health} HP\n`);
}

console.log("Гра «Полювання на Залізного Дракона»\n");
showStatus();

let round = 1;

while (player.health > 0 && monster.health > 0) {
  console.log(`=== Раунд ${round} ===`);
  attack();

  if (monster.health <= 0) {
    break;
  }

  monsterAttack();
  round++;
}

if (player.health > 0) {
  console.log("🏆 Перемога!");
  console.log(`${player.name} переміг монстра!`);
} else {
  console.log("💀 Поразка!");
  console.log(`${monster.name} переміг у цій битві.`);
}
