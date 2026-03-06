const roger = {
  maxHp: 120,
  hp: 120,
  guard: false,
};

const enemies = [
  { name: "Mardnak Grunt 1", maxHp: 70, hp: 70 },
  { name: "Mardnak Grunt 2", maxHp: 85, hp: 85 },
  { name: "Mardnak Captain", maxHp: 105, hp: 105 },
];

let currentEnemyIndex = 0;
let gameOver = false;

const ui = {
  rogerHp: document.getElementById("roger-hp"),
  rogerBar: document.getElementById("roger-bar"),
  rogerState: document.getElementById("roger-state"),
  enemyName: document.getElementById("enemy-name"),
  enemyHp: document.getElementById("enemy-hp"),
  enemyBar: document.getElementById("enemy-bar"),
  enemyCount: document.getElementById("enemy-count"),
  attackBtn: document.getElementById("attack-btn"),
  guardBtn: document.getElementById("guard-btn"),
  healBtn: document.getElementById("heal-btn"),
  restartBtn: document.getElementById("restart-btn"),
  log: document.getElementById("battle-log"),
};

function enemy() {
  return enemies[currentEnemyIndex];
}

function addLog(text) {
  const item = document.createElement("li");
  item.textContent = text;
  ui.log.prepend(item);
}

function percent(value, max) {
  return `${Math.max(0, (value / max) * 100)}%`;
}

function updateUi() {
  const activeEnemy = enemy();

  ui.rogerHp.textContent = roger.hp;
  ui.rogerBar.style.width = percent(roger.hp, roger.maxHp);
  ui.rogerState.textContent = roger.guard
    ? "Roger is guarding and ready for the hit."
    : "Roger is on offense.";

  if (activeEnemy) {
    ui.enemyName.textContent = activeEnemy.name;
    ui.enemyHp.textContent = activeEnemy.hp;
    ui.enemyBar.style.width = percent(activeEnemy.hp, activeEnemy.maxHp);
    ui.enemyCount.textContent = `Enemies left: ${enemies.length - currentEnemyIndex}`;
  } else {
    ui.enemyName.textContent = "No enemies remain";
    ui.enemyHp.textContent = "0";
    ui.enemyBar.style.width = "0%";
    ui.enemyCount.textContent = "Enemies left: 0";
  }

  const disableActions = gameOver;
  ui.attackBtn.disabled = disableActions;
  ui.guardBtn.disabled = disableActions;
  ui.healBtn.disabled = disableActions;
}

function nextEnemyIfDefeated() {
  const activeEnemy = enemy();
  if (!activeEnemy || activeEnemy.hp > 0) {
    return;
  }

  addLog(`${activeEnemy.name} is defeated!`);
  currentEnemyIndex += 1;

  if (!enemy()) {
    gameOver = true;
    addLog("Roger wins! The Mardnak guys are beaten.");
  } else {
    addLog(`${enemy().name} jumps into the fight!`);
  }
}

function enemyTurn() {
  if (gameOver || !enemy()) {
    return;
  }

  const base = 11 + Math.floor(Math.random() * 10);
  const damage = roger.guard ? Math.ceil(base / 2) : base;
  roger.hp = Math.max(0, roger.hp - damage);

  addLog(`${enemy().name} hits Roger for ${damage} damage.`);
  roger.guard = false;

  if (roger.hp <= 0) {
    gameOver = true;
    addLog("Roger has fallen. The Mardnak guys win this round.");
  }
}

function attack() {
  if (gameOver || !enemy()) {
    return;
  }

  const damage = 16 + Math.floor(Math.random() * 11);
  enemy().hp = Math.max(0, enemy().hp - damage);
  addLog(`Roger attacks ${enemy().name} for ${damage} damage.`);

  nextEnemyIfDefeated();
  enemyTurn();
  updateUi();
}

function guard() {
  if (gameOver) {
    return;
  }

  roger.guard = true;
  addLog("Roger braces for impact. Incoming damage is reduced.");
  enemyTurn();
  updateUi();
}

function heal() {
  if (gameOver) {
    return;
  }

  const amount = 14 + Math.floor(Math.random() * 8);
  const before = roger.hp;
  roger.hp = Math.min(roger.maxHp, roger.hp + amount);
  addLog(`Roger heals ${roger.hp - before} HP.`);

  enemyTurn();
  updateUi();
}

function restart() {
  roger.hp = roger.maxHp;
  roger.guard = false;
  currentEnemyIndex = 0;
  gameOver = false;

  enemies[0].hp = enemies[0].maxHp;
  enemies[1].hp = enemies[1].maxHp;
  enemies[2].hp = enemies[2].maxHp;

  ui.log.innerHTML = "";
  addLog("New battle! Roger faces the Mardnak crew.");
  updateUi();
}

ui.attackBtn.addEventListener("click", attack);
ui.guardBtn.addEventListener("click", guard);
ui.healBtn.addEventListener("click", heal);
ui.restartBtn.addEventListener("click", restart);

restart();
