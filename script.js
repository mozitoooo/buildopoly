const pricingPlans = ["Base", "Plus", "Pro", "Premium", "Scale", "Enterprise"];
const playerColors = ["#246b52", "#c99232", "#197b8a", "#b94a48", "#6b5ca5", "#8a6d3b", "#2f6f9f", "#4f7c45"];
const marketColors = {
  "Starter Builds": "#246b52",
  "Productivity Tools": "#197b8a",
  "Creator Economy": "#c99232",
  Marketplaces: "#b94a48",
  "Indie SaaS": "#6b5ca5",
  "AI Tools": "#3f6f9f",
  "B2B & Infrastructure": "#384b54",
  "Elite Startups": "#9b6b25",
  Infrastructure: "#0e766e",
  Systems: "#684d9d",
  Event: "#d66a38",
  Tax: "#994545",
  Corner: "#1f2d33"
};

const businessData = [
  ["Portfolio Builder", "Starter Builds", 30, [2, 10, 30, 90, 160, 250]],
  ["To-Do App", "Starter Builds", 30, [4, 20, 60, 180, 320, 450]],
  ["Landing Page Tool", "Productivity Tools", 50, [6, 30, 90, 270, 400, 550]],
  ["Workflow Automation Tool", "Productivity Tools", 50, [6, 30, 90, 270, 400, 550]],
  ["No-Code Builder", "Productivity Tools", 60, [8, 40, 100, 300, 450, 600]],
  ["Newsletter Platform", "Creator Economy", 70, [10, 50, 150, 450, 625, 750]],
  ["Creator Platform", "Creator Economy", 70, [10, 50, 150, 450, 625, 750]],
  ["Online Course Platform", "Creator Economy", 80, [12, 60, 180, 500, 700, 900]],
  ["Freelance Marketplace", "Marketplaces", 90, [14, 70, 200, 550, 750, 950]],
  ["E-Commerce Brand", "Marketplaces", 90, [14, 70, 200, 550, 750, 950]],
  ["Digital Asset Marketplace", "Marketplaces", 100, [16, 80, 220, 600, 800, 1000]],
  ["Micro-SaaS Tool", "Indie SaaS", 110, [18, 90, 250, 700, 875, 1050]],
  ["Chrome Extension", "Indie SaaS", 110, [18, 90, 250, 700, 875, 1050]],
  ["Mobile App Startup", "Indie SaaS", 120, [20, 100, 300, 750, 925, 1100]],
  ["AI Wrapper", "AI Tools", 130, [22, 110, 330, 800, 975, 1150]],
  ["AI Content Generator", "AI Tools", 130, [22, 110, 330, 800, 975, 1150]],
  ["AI Agent Tool", "AI Tools", 140, [24, 120, 360, 850, 1025, 1200]],
  ["API Service", "B2B & Infrastructure", 150, [26, 130, 390, 900, 1100, 1275]],
  ["Developer Platform", "B2B & Infrastructure", 150, [26, 130, 390, 900, 1100, 1275]],
  ["Cloud Infrastructure", "B2B & Infrastructure", 160, [28, 150, 450, 1000, 1200, 1400]],
  ["YC-Backed Startup", "Elite Startups", 175, [35, 175, 500, 1100, 1300, 1500]],
  ["Billion-Dollar AI Lab", "Elite Startups", 200, [50, 200, 600, 1400, 1700, 2000]]
].map(([name, market, cost, prices]) => ({ name, market, cost, prices }));

const byName = Object.fromEntries(businessData.map((business) => [business.name, business]));

const boardTiles = [
  { name: "Revenue Payout Day", type: "corner" },
  { name: "Portfolio Builder", type: "business" },
  { name: "Founder Life", type: "founder" },
  { name: "To-Do App", type: "business" },
  { name: "AI Bills", type: "tax", amount: 100 },
  { name: "Cloud Hosting", type: "infrastructure" },
  { name: "Landing Page Tool", type: "business" },
  { name: "Internet Chaos", type: "chaos" },
  { name: "Workflow Automation Tool", type: "business" },
  { name: "No-Code Builder", type: "business" },
  { name: "EU Compliance Court", type: "court" },
  { name: "Newsletter Platform", type: "business" },
  { name: "Payment Gateway", type: "system" },
  { name: "Creator Platform", type: "business" },
  { name: "Online Course Platform", type: "business" },
  { name: "AI API Provider", type: "infrastructure" },
  { name: "Freelance Marketplace", type: "business" },
  { name: "Founder Life", type: "founder" },
  { name: "E-Commerce Brand", type: "business" },
  { name: "Digital Asset Marketplace", type: "business" },
  { name: "Zero Revenue Day", type: "corner" },
  { name: "Micro-SaaS Tool", type: "business" },
  { name: "Internet Chaos", type: "chaos" },
  { name: "Chrome Extension", type: "business" },
  { name: "Mobile App Startup", type: "business" },
  { name: "Analytics Platform", type: "infrastructure" },
  { name: "AI Wrapper", type: "business" },
  { name: "AI Content Generator", type: "business" },
  { name: "Authentication System", type: "system" },
  { name: "AI Agent Tool", type: "business" },
  { name: "Go to EU Compliance Court", type: "goToCourt" },
  { name: "API Service", type: "business" },
  { name: "Developer Platform", type: "business" },
  { name: "Founder Life", type: "founder" },
  { name: "Cloud Infrastructure", type: "business" },
  { name: "Distribution Channels", type: "infrastructure" },
  { name: "Internet Chaos", type: "chaos" },
  { name: "YC-Backed Startup", type: "business" },
  { name: "Tax Filing", type: "tax", amount: 200 },
  { name: "Billion-Dollar AI Lab", type: "business" }
].map((tile, index) => ({ ...tile, index, business: byName[tile.name] || null, owner: null, plan: 0 }));

const founderCards = [
  { title: "Unexpected Seed Check", text: "Add $180 funding.", action: (player) => changeFunding(player, 180, "raised a small seed check") },
  { title: "Burnout Week", text: "Pay $120 to the Bank.", action: (player) => chargeBank(player, 120, "lost focus during burnout week") },
  { title: "Advisor Intro", text: "Raise prices on your cheapest Business.", action: (player) => upgradeOwned(player, "got an advisor intro") },
  { title: "Customer Churn", text: "Drop prices on your most expensive Business.", action: (player) => downgradeOwned(player, "had a churn spike") },
  { title: "Regulatory Notice", text: "Go to EU Compliance Court.", action: (player) => sendToCourt(player, "was sent to EU Compliance Court") },
  { title: "Launch Thread Worked", text: "Collect $60 from every active founder.", action: (player) => collectFromAll(player, 60, "won launch day attention") },
  { title: "Cap Table Shuffle", text: "Trade one random Business with another founder.", action: (player) => tradeRandomAsset(player, "got hit by a cap table shuffle") }
];

const chaosCards = [
  { title: "Cloud Outage", text: "Pay $150 to the Bank.", action: (player) => chargeBank(player, 150, "paid for a cloud outage") },
  { title: "Viral Demo", text: "Raise prices on a random Business you own.", action: (player) => upgradeOwned(player, "went viral") },
  { title: "API Pricing Shock", text: "Drop prices on a random Business you own.", action: (player) => downgradeOwned(player, "absorbed API pricing shock") },
  { title: "Acqui-hire Offer", text: "Pay $180 to the Bank.", action: (player) => chargeBank(player, 180, "accepted an acqui-hire offer") },
  { title: "Open Source Boost", text: "Add $120 funding.", action: (player) => changeFunding(player, 120, "got an open source boost") },
  { title: "Growth Tax", text: "Pay $50 to every active founder.", action: (player) => payAll(player, 50, "paid growth tax to competitors") },
  { title: "Hostile Pivot", text: "Swap your highest-value Business with another founder.", action: (player) => tradeRandomAsset(player, "got forced into a hostile pivot") }
];

const state = {
  players: [],
  current: 0,
  lastRoll: 0,
  hasRolled: false,
  gameOver: false,
  founderDeck: shuffle([...founderCards]),
  chaosDeck: shuffle([...chaosCards])
};

const setupScreen = document.querySelector("#setupScreen");
const gameScreen = document.querySelector("#gameScreen");
const setupForm = document.querySelector("#setupForm");
const playerInputs = document.querySelector("#playerInputs");
const setupError = document.querySelector("#setupError");
const board = document.querySelector("#board");
const rollButton = document.querySelector("#rollButton");
const newGameButton = document.querySelector("#newGameButton");
const turnTitle = document.querySelector("#turnTitle");
const fundingValue = document.querySelector("#fundingValue");
const playerTurnSwatch = document.querySelector("#playerTurnSwatch");
const netWorthValue = document.querySelector("#netWorthValue");
const diceValue = document.querySelector("#diceValue");
const tileValue = document.querySelector("#tileValue");
const tileDetails = document.querySelector("#tileDetails");
const playerList = document.querySelector("#playerList");
const activityLog = document.querySelector("#activityLog");
const cardHand = document.querySelector("#cardHand");
const businessCount = document.querySelector("#businessCount");
const modalBackdrop = document.querySelector("#modalBackdrop");
const modalTitle = document.querySelector("#modalTitle");
const modalBody = document.querySelector("#modalBody");
const modalActions = document.querySelector("#modalActions");
const mascotNarrator = document.querySelector("#mascotNarrator");
const mascotBubble = document.querySelector("#mascotBubble");
const roomScene = document.querySelector(".room-scene");
const boardTable = document.querySelector(".board-table");
const playerArmRig = document.querySelector("#playerArmRig");
const diceZone = document.querySelector("#diceZone");
const founderDeckProp = document.querySelector("#founderDeckProp");
const chaosDeckProp = document.querySelector("#chaosDeckProp");
let mascotTimer = null;
let roomAnimationId = null;
let armMotionTimer = null;

function money(value) {
  return `$${Math.max(0, Math.round(value)).toLocaleString()}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function shuffle(items) {
  return items
    .map((item) => ({ item, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ item }) => item);
}

function buildInputs() {
  playerInputs.innerHTML = "";
  for (let index = 0; index < 8; index += 1) {
    const input = document.createElement("input");
    input.type = "text";
    input.maxLength = 18;
    input.placeholder = `Founder ${index + 1}`;
    input.autocomplete = "off";
    playerInputs.appendChild(input);
  }
}

function tilePosition(index) {
  if (index <= 10) return { row: 11, col: 11 - index };
  if (index <= 20) return { row: 21 - index, col: 1 };
  if (index <= 30) return { row: 1, col: index - 19 };
  return { row: index - 29, col: 11 };
}

function tileColor(tile) {
  if (tile.business) return marketColors[tile.business.market];
  if (tile.type === "infrastructure") return marketColors.Infrastructure;
  if (tile.type === "system") return marketColors.Systems;
  if (tile.type === "founder" || tile.type === "chaos") return marketColors.Event;
  if (tile.type === "tax" || tile.type === "goToCourt") return marketColors.Tax;
  return marketColors.Corner;
}

function fitElementLines(element, maxLines, minFontSize = 5.6) {
  if (!element) return;
  element.style.fontSize = "";
  for (let attempt = 0; attempt < 18; attempt += 1) {
    const style = window.getComputedStyle(element);
    const fontSize = parseFloat(style.fontSize);
    let lineHeight = parseFloat(style.lineHeight);
    if (!Number.isFinite(lineHeight)) lineHeight = fontSize * 1.05;
    const maxHeight = (lineHeight * maxLines) + 0.8;
    if (element.scrollHeight <= maxHeight && element.scrollWidth <= (element.clientWidth + 0.8)) break;
    if (fontSize <= minFontSize) break;
    element.style.fontSize = `${Math.max(minFontSize, fontSize - 0.35)}px`;
  }
}

function renderBoard() {
  board.innerHTML = "";
  boardTiles.forEach((tile) => {
    const cell = document.createElement("div");
    const position = tilePosition(tile.index);
    cell.dataset.index = String(tile.index);
    cell.className = `tile ${tile.type === "corner" || tile.type === "court" || tile.type === "goToCourt" ? "corner" : ""}`;
    cell.style.gridRow = position.row;
    cell.style.gridColumn = position.col;
    cell.style.setProperty("--tile-color", tileColor(tile));
    if (activePlayer() && activePlayer().position === tile.index) cell.classList.add("active");

    const owner = tile.owner !== null ? state.players[tile.owner] : null;
    const meta = tile.business
      ? money(tile.business.cost)
      : tile.type === "infrastructure"
        ? money(200)
        : tile.type === "system"
          ? money(150)
          : tile.type === "tax"
            ? `Pay ${money(tile.amount)}`
            : tile.type === "founder"
              ? ""
              : tile.type === "chaos"
                ? ""
                : "";

    cell.innerHTML = `
      <div class="tile-band"></div>
      <div class="tile-name">${tile.name}</div>
      <div class="tile-meta">${meta}</div>
      <div class="tokens"></div>
    `;
    fitElementLines(cell.querySelector(".tile-name"), 2, 5.6);
    fitElementLines(cell.querySelector(".tile-meta"), 1, 5.2);

    if (owner) {
      const dot = document.createElement("span");
      dot.className = "owner-dot";
      dot.style.setProperty("--owner-color", owner.color);
      cell.appendChild(dot);
    }

    const tokens = cell.querySelector(".tokens");
    state.players.forEach((player) => {
      if (!player.broke && player.position === tile.index) {
        const token = document.createElement("span");
        token.className = "token";
        token.title = player.name;
        token.style.setProperty("--player-color", player.color);
        tokens.appendChild(token);
      }
    });

    board.appendChild(cell);
  });
}

function renderPlayers() {
  playerList.innerHTML = "";
  state.players.forEach((player, index) => {
    const row = document.createElement("div");
    row.className = `player-row ${index === state.current ? "is-active" : ""} ${player.broke ? "is-broke" : ""}`;
    row.innerHTML = `
      <span class="player-swatch" style="--player-color: ${player.color}"></span>
      <strong>${escapeHtml(player.name)}</strong>
      <span>${money(netWorth(player))}</span>
    `;
    playerList.appendChild(row);
  });
}

function tileDetailHtml(tile) {
  const owner = tile.owner !== null ? state.players[tile.owner].name : "Bank";
  if (tile.business) {
    return `
      <strong>${tile.name}</strong>
      <span>${tile.business.market}</span>
      <span>Owner: ${escapeHtml(owner)}</span>
      <span>Cost: ${money(tile.business.cost)}</span>
      <span>Current plan: ${pricingPlans[tile.plan]} (${money(rentFor(tile))})</span>
      <span>${ownsMarket(tile.owner, tile.business.market) ? "Market Dominance active" : "No Market Dominance"}</span>
    `;
  }

  if (tile.type === "infrastructure") {
    return `
      <strong>${tile.name}</strong>
      <span>Infrastructure</span>
      <span>Owner: ${escapeHtml(owner)}</span>
      <span>Cost: ${money(200)}</span>
      <span>Charge: ${tile.owner === null ? "None yet" : money(infrastructureRent(state.players[tile.owner]))}</span>
    `;
  }

  if (tile.type === "system") {
    return `
      <strong>${tile.name}</strong>
      <span>System</span>
      <span>Owner: ${escapeHtml(owner)}</span>
      <span>Cost: ${money(150)}</span>
      <span>Charge: dice roll x 4, or x 10 if both Systems are owned</span>
    `;
  }

  if (tile.type === "tax") {
    return `<strong>${tile.name}</strong><span>Task fee: ${money(tile.amount)}</span>`;
  }

  if (tile.type === "founder" || tile.type === "chaos") {
    return `<strong>${tile.name}</strong><span>Draw an event card and follow Chad's narration.</span>`;
  }

  if (tile.type === "court") {
    return `<strong>${tile.name}</strong><span>Visitors are safe. Sent founders wait 2 turns or pay ${money(200)}.</span>`;
  }

  if (tile.type === "goToCourt") {
    return `<strong>${tile.name}</strong><span>Go directly to EU Compliance Court.</span>`;
  }

  if (tile.name === "Revenue Payout Day") {
    return `<strong>${tile.name}</strong><span>Pass this tile to collect ${money(200)}.</span>`;
  }

  return `<strong>${tile.name}</strong><span>No effect.</span>`;
}

function renderHand() {
  const player = activePlayer();
  const owned = boardTiles.filter((tile) => tile.owner === state.current);
  cardHand.innerHTML = "";
  businessCount.textContent = `${owned.length} ${owned.length === 1 ? "card" : "cards"}`;

  if (!owned.length) {
    const empty = document.createElement("p");
    empty.textContent = "No Businesses yet. Land on open tiles to start building.";
    empty.style.color = "var(--muted)";
    cardHand.appendChild(empty);
    return;
  }

  owned.forEach((tile, index) => {
    const middle = (owned.length - 1) / 2;
    const rotation = (index - middle) * 6;
    const card = document.createElement("button");
    card.className = "business-card";
    card.type = "button";
    card.style.setProperty("--fan-rot", `${rotation}deg`);
    card.style.setProperty("--tile-color", tileColor(tile));
    const value = assetValue(tile);
    const plan = tile.business ? pricingPlans[tile.plan] : "Owned";
    const rent = tile.business ? rentFor(tile) : tile.type === "infrastructure" ? infrastructureRent(player) : "Roll based";
    card.innerHTML = `
      <div class="card-band">${tile.name}</div>
      <div class="card-body">
        <span>${tile.business ? tile.business.market : tile.type}</span>
        <strong>${plan}</strong>
        <span>Value: ${money(value)}</span>
        <span>Charge: ${typeof rent === "number" ? money(rent) : rent}</span>
      </div>
    `;
    card.addEventListener("click", () => showAssetModal(tile));
    cardHand.appendChild(card);
  });
}

function updateBoardFocus(position) {
  if (!boardTable) return;
  const { row, col } = tilePosition(position);
  const x = Math.max(-145, Math.min(145, (6 - col) * 22));
  const y = Math.max(-110, Math.min(110, (6 - row) * 16));
  boardTable.style.setProperty("--focus-shift-x", `${x}px`);
  boardTable.style.setProperty("--focus-shift-y", `${y}px`);
}

function renderStatus() {
  const player = activePlayer();
  if (!player) return;
  turnTitle.textContent = `${player.name}'s turn`;
  if (playerTurnSwatch) playerTurnSwatch.style.background = player.color;
  fundingValue.textContent = money(player.funding);
  netWorthValue.textContent = money(netWorth(player));
  diceValue.textContent = state.lastRoll ? String(state.lastRoll) : "Ready";
  tileValue.textContent = boardTiles[player.position].name;
  tileDetails.innerHTML = tileDetailHtml(boardTiles[player.position]);
  rollButton.disabled = state.hasRolled || state.gameOver || player.broke;
  renderBoard();
  updateBoardFocus(player.position);
  renderPlayers();
  renderHand();
}

function renderAll() {
  renderStatus();
}

function activePlayer() {
  return state.players[state.current];
}

function netWorth(player) {
  return player.funding + boardTiles.filter((tile) => tile.owner === player.id).reduce((sum, tile) => sum + assetValue(tile), 0);
}

function assetValue(tile) {
  if (tile.business) {
    return tile.business.cost + tile.business.prices.slice(0, tile.plan).reduce((sum, price) => sum + price, 0);
  }
  if (tile.type === "infrastructure") return 200;
  if (tile.type === "system") return 150;
  return 0;
}

function ownsMarket(playerId, market) {
  const marketTiles = boardTiles.filter((tile) => tile.business && tile.business.market === market);
  return marketTiles.length > 0 && marketTiles.every((tile) => tile.owner === playerId);
}

function rentFor(tile) {
  const base = tile.business.prices[tile.plan];
  return ownsMarket(tile.owner, tile.business.market) ? base * 2 : base;
}

function infrastructureRent(owner) {
  const count = boardTiles.filter((tile) => tile.owner === owner.id && tile.type === "infrastructure").length;
  return count * 50;
}

function systemRent(owner) {
  const count = boardTiles.filter((tile) => tile.owner === owner.id && tile.type === "system").length;
  return state.lastRoll * (count === 2 ? 10 : 4);
}

function log(message) {
  const line = document.createElement("div");
  line.className = "log-line";
  line.textContent = message;
  activityLog.prepend(line);
}

function narrate(message, mood = "talking") {
  mascotBubble.textContent = message;
  mascotNarrator.className = `mascot-narrator is-${mood}`;
  window.clearTimeout(mascotTimer);
  mascotTimer = window.setTimeout(() => {
    mascotNarrator.className = "mascot-narrator";
  }, 1200);
}

function getRoomTargetFromTile(tileIndex) {
  if (!roomScene) return null;
  const tileElement = board.querySelector(`.tile[data-index="${tileIndex}"]`);
  if (!tileElement) return null;
  const tileRect = tileElement.getBoundingClientRect();
  const roomRect = roomScene.getBoundingClientRect();
  const x = ((tileRect.left + (tileRect.width / 2) - roomRect.left) / roomRect.width) * 100;
  const y = ((tileRect.top + (tileRect.height / 2) - roomRect.top) / roomRect.height) * 100;
  return { x, y };
}

function triggerArm(action, point = null) {
  if (!playerArmRig || !roomScene) return;

  const defaultTargets = {
    roll: { x: 88, y: 73 },
    trade: { x: 24, y: 80 },
    eventFounder: { x: 17, y: 18 },
    eventChaos: { x: 83, y: 18 },
    move: { x: 50, y: 62 }
  };
  const target = point || defaultTargets[action] || defaultTargets.move;
  const origin = { x: 50, y: 106 };
  const roomRect = roomScene.getBoundingClientRect();
  const deltaXPx = ((target.x - origin.x) / 100) * roomRect.width;
  const deltaYPx = ((target.y - origin.y) / 100) * roomRect.height;
  const length = Math.max(120, Math.min(420, Math.hypot(deltaXPx, deltaYPx)));
  const angle = Math.atan2(deltaYPx, deltaXPx) * (180 / Math.PI);

  playerArmRig.dataset.action = action;
  playerArmRig.style.setProperty("--arm-angle", `${angle}deg`);
  playerArmRig.style.setProperty("--arm-length", `${length}px`);
  playerArmRig.classList.remove("is-extending");
  void playerArmRig.offsetWidth;
  playerArmRig.classList.add("is-extending");

  [diceZone, founderDeckProp, chaosDeckProp].forEach((prop) => prop?.classList.remove("is-targeted"));

  if (diceZone && action === "roll") {
    diceZone.classList.remove("is-rolling");
    void diceZone.offsetWidth;
    diceZone.classList.add("is-rolling");
    diceZone.classList.add("is-targeted");
  }

  if (action === "eventFounder" && founderDeckProp) founderDeckProp.classList.add("is-targeted");
  if (action === "eventChaos" && chaosDeckProp) chaosDeckProp.classList.add("is-targeted");

  window.clearTimeout(armMotionTimer);
  armMotionTimer = window.setTimeout(() => {
    playerArmRig.classList.remove("is-extending");
    [diceZone, founderDeckProp, chaosDeckProp].forEach((prop) => prop?.classList.remove("is-targeted"));
    if (diceZone) diceZone.classList.remove("is-rolling");
  }, 1350);
}

function initRoomCanvas() {
  const canvas = document.querySelector("#roomCanvas");
  if (!canvas || !window.THREE || roomAnimationId) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 4.5, 8.5);
  camera.lookAt(0, 0.7, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

  const keyLight = new THREE.DirectionalLight(0xfff0cf, 1.8);
  keyLight.position.set(2.5, 5, 5);
  scene.add(keyLight);
  scene.add(new THREE.AmbientLight(0x8fb2b0, 1.2));

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 16),
    new THREE.MeshStandardMaterial({ color: 0x8d745b, roughness: 0.92, metalness: 0.02 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.25;
  scene.add(floor);

  const backWall = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 8),
    new THREE.MeshStandardMaterial({ color: 0xd8e1dc, roughness: 0.85 })
  );
  backWall.position.set(0, 2.6, -5.4);
  scene.add(backWall);

  const table = new THREE.Mesh(
    new THREE.BoxGeometry(6.4, 0.28, 4.6),
    new THREE.MeshStandardMaterial({ color: 0x4d392e, roughness: 0.7 })
  );
  table.position.set(0, -0.62, 0.25);
  scene.add(table);

  const laptopGlow = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 0.05, 0.7),
    new THREE.MeshStandardMaterial({ color: 0x44c2bd, emissive: 0x1d7f7b, emissiveIntensity: 0.7 })
  );
  laptopGlow.position.set(-2.35, -0.42, -1.35);
  laptopGlow.rotation.y = 0.28;
  scene.add(laptopGlow);

  const resizeRoom = () => {
    const bounds = canvas.getBoundingClientRect();
    const width = Math.max(1, Math.floor(bounds.width));
    const height = Math.max(1, Math.floor(bounds.height));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };

  const animateRoom = () => {
    const time = performance.now() * 0.001;
    table.rotation.y = Math.sin(time * 0.32) * 0.018;
    laptopGlow.material.emissiveIntensity = 0.55 + Math.sin(time * 1.8) * 0.12;
    renderer.render(scene, camera);
    roomAnimationId = window.requestAnimationFrame(animateRoom);
  };

  window.addEventListener("resize", resizeRoom);
  resizeRoom();
  animateRoom();
}

window.initBuildopolyRoom = initRoomCanvas;

function showModal(title, bodyHtml, actions) {
  modalTitle.textContent = title;
  modalBody.innerHTML = bodyHtml;
  modalActions.innerHTML = "";
  actions.forEach(({ label, onClick }) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", onClick);
    modalActions.appendChild(button);
  });
  modalBackdrop.classList.remove("hidden");
}

function closeModal() {
  modalBackdrop.classList.add("hidden");
}

function showAssetModal(tile) {
  const owner = tile.owner !== null ? state.players[tile.owner].name : "Bank";
  const planRows = tile.business
    ? tile.business.prices.map((price, index) => `<li>${pricingPlans[index]}: ${money(price)}</li>`).join("")
    : "";
  const actions = [{ label: "Close", onClick: closeModal }];

  showModal(
    tile.name,
    `
      <p>Owner: ${escapeHtml(owner)}</p>
      <p>Value: ${money(assetValue(tile))}</p>
      ${tile.business ? `<p>Market: ${tile.business.market}</p><ul>${planRows}</ul>` : ""}
    `,
    actions
  );
}

function rollDice() {
  const player = activePlayer();
  if (state.gameOver || state.hasRolled || !player || player.broke) return;

  if (player.jailTurns > 0) {
    narrate(`${player.name} is in EU Compliance Court. Pay up or lose two turns in founder jail.`, "alert");
    showModal(
      "EU Compliance Court",
      `<p>${escapeHtml(player.name)} is stuck for ${player.jailTurns} more turn${player.jailTurns === 1 ? "" : "s"}.</p>`,
      [
        {
          label: "Pay $200",
          onClick: () => {
            if (player.funding >= 200) {
              player.funding -= 200;
              player.jailTurns = 0;
              log(`${player.name} paid ${money(200)} to leave EU Compliance Court.`);
              narrate(`${player.name} paid the compliance toll. Back to building, blazer intact.`, "money");
              closeModal();
              finishTurn();
            }
          }
        },
        {
          label: "Wait",
          onClick: () => {
            player.jailTurns -= 1;
            log(`${player.name} waited in EU Compliance Court.`);
            narrate(`${player.name} is waiting out the compliance timeout. Painful, but very enterprise.`, "alert");
            closeModal();
            finishTurn();
          }
        }
      ]
    );
    return;
  }

  triggerArm("roll");
  const first = Math.ceil(Math.random() * 6);
  const second = Math.ceil(Math.random() * 6);
  const roll = first + second;
  state.lastRoll = roll;
  state.hasRolled = true;

  const start = player.position;
  player.position = (player.position + roll) % boardTiles.length;
  if (player.position < start) {
    player.funding += 200;
    log(`${player.name} passed Revenue Payout Day and collected ${money(200)}.`);
    narrate(`${player.name} collected ${money(200)}. Revenue day is the best day.`, "money");
  }

  log(`${player.name} rolled ${roll} and landed on ${boardTiles[player.position].name}.`);
  narrate(`${player.name} rolled ${roll}. Landing page says: ${boardTiles[player.position].name}.`, "talking");
  renderAll();
  triggerArm("move", getRoomTargetFromTile(player.position));
  resolveTile(player, boardTiles[player.position]);
}

function resolveTile(player, tile) {
  if (tile.type === "business") return resolveOwnable(player, tile, tile.business.cost);
  if (tile.type === "infrastructure") return resolveOwnable(player, tile, 200);
  if (tile.type === "system") return resolveOwnable(player, tile, 150);
  if (tile.type === "tax") {
    narrate(`${player.name} received a task: handle ${tile.name} for ${money(tile.amount)}. Inbox zero is a myth.`, "alert");
    return afterPayment(chargeBank(player, tile.amount, `paid ${money(tile.amount)} for ${tile.name}`));
  }
  if (tile.type === "founder") return drawEvent("Founder Life", state.founderDeck, founderCards, player);
  if (tile.type === "chaos") return drawEvent("Internet Chaos", state.chaosDeck, chaosCards, player);
  if (tile.type === "goToCourt") {
    sendToCourt(player, "went directly to EU Compliance Court");
    return finishTurn();
  }
  return finishTurn();
}

function resolveOwnable(player, tile, cost) {
  if (tile.owner === null) {
    const typeLabel = tile.business ? "Business" : tile.type === "system" ? "System" : "Infrastructure";
    narrate(`${tile.name} is available. ${player.name}, do we buy the asset or preserve runway?`, "card");
    showModal(
      `Buy ${tile.name}?`,
      `<p>${typeLabel} cost: ${money(cost)}</p><p>${tile.business ? `Base charge starts at ${money(tile.business.prices[0])}.` : "This asset creates recurring charges when competitors land on it."}</p>`,
      [
        {
          label: `Buy for ${money(cost)}`,
          onClick: () => {
            if (player.funding < cost) {
              log(`${player.name} needs ${money(cost)} to buy ${tile.name}.`);
              narrate(`${player.name} wants ${tile.name}, but the runway says no.`, "alert");
              closeModal();
              finishTurn();
              return;
            }
            player.funding -= cost;
            tile.owner = player.id;
            log(`${player.name} bought ${tile.name} for ${money(cost)}.`);
            narrate(`${player.name} bought ${tile.name}. Huge founder energy, very scalable.`, "money");
            closeModal();
            finishTurn();
          }
        },
        {
          label: "Skip",
          onClick: () => {
            log(`${player.name} skipped ${tile.name}.`);
            narrate(`${player.name} passed on ${tile.name}. Sometimes discipline is the moat.`, "talking");
            closeModal();
            finishTurn();
          }
        }
      ]
    );
    return;
  }

  if (tile.owner === player.id) {
    if (tile.business && tile.plan < pricingPlans.length - 1) {
      tile.plan += 1;
      log(`${player.name} raised prices on ${tile.name} to ${pricingPlans[tile.plan]}.`);
      narrate(`${player.name} raised prices on ${tile.name}. Monetization arc unlocked.`, "money");
      showModal("Prices Raised", `<p>${tile.name} is now on the ${pricingPlans[tile.plan]} plan.</p>`, [
        { label: "Continue", onClick: () => { closeModal(); finishTurn(); } }
      ]);
      return;
    }
    log(`${player.name} landed on their own ${tile.name}.`);
    finishTurn();
    return;
  }

  const owner = state.players[tile.owner];
  const amount = tile.business ? rentFor(tile) : tile.type === "infrastructure" ? infrastructureRent(owner) : systemRent(owner);
  payPlayer(player, owner, amount, `${player.name} paid ${owner.name} ${money(amount)} for ${tile.name}.`);
  narrate(`${player.name} paid ${owner.name} ${money(amount)}. That is not rent, that is recurring revenue.`, "money");
  if (tile.business && tile.plan < pricingPlans.length - 1) {
    tile.plan += 1;
    log(`${tile.name} automatically rose to ${pricingPlans[tile.plan]}.`);
    narrate(`${tile.name} upgraded to ${pricingPlans[tile.plan]}. The pricing page is getting spicy.`, "card");
  }
  finishTurn();
}

function drawEvent(label, deck, sourceDeck, player) {
  if (!deck.length) deck.push(...shuffle([...sourceDeck]));
  const card = deck.shift();
  triggerArm(label === "Founder Life" ? "eventFounder" : "eventChaos");
  narrate(`${player.name} received a ${label} card: ${card.title}. Let's see what the startup universe wants.`, "card");
  showModal(label, `<p><strong>${card.title}</strong></p><p>${card.text}</p>`, [
    {
      label: "Apply",
      onClick: () => {
        closeModal();
        card.action(player);
        finishTurn();
      }
    }
  ]);
}

function changeFunding(player, amount, reason) {
  player.funding += amount;
  log(`${player.name} ${reason} and received ${money(amount)}.`);
  narrate(`${player.name} received ${money(amount)}. Runway extended, confidence irrationally high.`, "money");
  renderAll();
  return true;
}

function chargeBank(player, amount, reason) {
  const paid = settleDebt(player, amount);
  log(`${player.name} ${reason}: ${money(paid)} paid to the Bank.`);
  narrate(`${player.name} paid ${money(paid)} to the Bank. The finance dashboard is judging silently.`, "alert");
  return paid >= amount;
}

function payPlayer(from, to, amount, message) {
  const paid = settleDebt(from, amount);
  to.funding += paid;
  log(paid < amount ? `${from.name} could only pay ${to.name} ${money(paid)}.` : message);
}

function collectFromAll(player, amount, reason) {
  state.players.forEach((other) => {
    if (other.id !== player.id && !other.broke) {
      const paid = settleDebt(other, amount);
      player.funding += paid;
    }
  });
  log(`${player.name} ${reason} and collected from active founders.`);
  narrate(`${player.name} collected from every founder. Distribution beats vibes.`, "money");
}

function payAll(player, amount, reason) {
  state.players.forEach((other) => {
    if (other.id !== player.id && !other.broke) {
      const paid = settleDebt(player, amount);
      other.funding += paid;
    }
  });
  log(`${player.name} ${reason}.`);
  narrate(`${player.name} paid the table. That growth loop had expensive terms.`, "alert");
}

function settleDebt(player, amount) {
  let paid = Math.min(player.funding, amount);
  player.funding -= paid;

  while (paid < amount && ownedTiles(player).length) {
    const tile = ownedTiles(player).sort((a, b) => assetValue(a) - assetValue(b))[0];
    const value = Math.floor(assetValue(tile) * 0.75);
    tile.owner = null;
    tile.plan = 0;
    player.funding += value;
    log(`${player.name} sold ${tile.name} back to the Bank for ${money(value)}.`);
    narrate(`${player.name} sold ${tile.name} for ${money(value)} to cover debt. Emergency liquidity mode.`, "alert");
    const nextPayment = Math.min(player.funding, amount - paid);
    player.funding -= nextPayment;
    paid += nextPayment;
  }

  if (player.funding <= 0 && ownedTiles(player).length === 0) {
    player.broke = true;
    player.funding = 0;
    log(`${player.name} is broke and out of the game.`);
    narrate(`${player.name} is out of funding and assets. Startup winter arrived.`, "alert");
  }

  renderAll();
  return paid;
}

function ownedTiles(player) {
  return boardTiles.filter((tile) => tile.owner === player.id);
}

function upgradeOwned(player, reason) {
  const candidates = ownedTiles(player).filter((tile) => tile.business && tile.plan < pricingPlans.length - 1);
  if (!candidates.length) {
    log(`${player.name} had no Business to upgrade.`);
    narrate(`${player.name} had no Business ready for a pricing glow-up.`, "talking");
    return;
  }
  const tile = candidates.sort((a, b) => assetValue(a) - assetValue(b))[0];
  tile.plan += 1;
  log(`${player.name} ${reason}; ${tile.name} rose to ${pricingPlans[tile.plan]}.`);
  narrate(`${tile.name} rose to ${pricingPlans[tile.plan]}. Someone update the pricing page.`, "money");
  renderAll();
}

function downgradeOwned(player, reason) {
  const candidates = ownedTiles(player).filter((tile) => tile.business && tile.plan > 0);
  if (!candidates.length) {
    log(`${player.name} had no upgraded Business to downgrade.`);
    narrate(`${player.name} dodged the downgrade because nothing was upgraded yet.`, "talking");
    return;
  }
  const tile = candidates.sort((a, b) => assetValue(b) - assetValue(a))[0];
  tile.plan -= 1;
  log(`${player.name} ${reason}; ${tile.name} dropped to ${pricingPlans[tile.plan]}.`);
  narrate(`${tile.name} dropped to ${pricingPlans[tile.plan]}. Churn has entered the chat.`, "alert");
  renderAll();
}

function tradeRandomAsset(player, reason) {
  triggerArm("trade");
  const playerAssets = ownedTiles(player).filter((tile) => tile.business);
  const rivals = state.players.filter((other) => (
    other.id !== player.id && !other.broke && ownedTiles(other).some((tile) => tile.business)
  ));

  if (!playerAssets.length || !rivals.length) {
    log(`${player.name} had no valid Business trade partner.`);
    narrate(`${player.name} tried to trade a Business, but the deal room was empty. Classic.`, "talking");
    return;
  }

  const rival = rivals[Math.floor(Math.random() * rivals.length)];
  const mine = playerAssets.sort((a, b) => assetValue(b) - assetValue(a))[0];
  const theirs = ownedTiles(rival).filter((tile) => tile.business).sort((a, b) => assetValue(b) - assetValue(a))[0];
  mine.owner = rival.id;
  theirs.owner = player.id;
  log(`${player.name} traded ${mine.name} with ${rival.name} for ${theirs.name}.`);
  narrate(`${player.name} traded ${mine.name} for ${rival.name}'s ${theirs.name}. Boardroom drama, signed and closed.`, "card");
  renderAll();
}

function sendToCourt(player, reason) {
  player.position = 10;
  player.jailTurns = 2;
  log(`${player.name} ${reason}.`);
  narrate(`${player.name} is going to EU Compliance Court. Founder prison, but with paperwork.`, "alert");
  renderAll();
  triggerArm("move", getRoomTargetFromTile(10));
}

function afterPayment() {
  finishTurn();
}

function finishTurn() {
  renderAll();
  const winner = checkWinner();
  if (winner) {
    state.gameOver = true;
    rollButton.disabled = true;
    narrate(`${winner.name} wins Buildopoly. Tech bro confetti, legally distinct.`, "money");
    showModal("Winner", `<p>${escapeHtml(winner.name)} wins Buildopoly with ${money(netWorth(winner))} net worth.</p>`, [
      { label: "New Game", onClick: () => window.location.reload() }
    ]);
    return;
  }

  state.hasRolled = false;
  do {
    state.current = (state.current + 1) % state.players.length;
  } while (state.players[state.current].broke);
  renderAll();
}

function checkWinner() {
  const active = state.players.filter((player) => !player.broke);
  if (active.length === 1) return active[0];
  return active.find((player) => netWorth(player) >= 10000) || null;
}

function startGame(names) {
  state.players = names.map((name, index) => ({
    id: index,
    name,
    color: playerColors[index],
    funding: 1500,
    position: 0,
    jailTurns: 0,
    broke: false
  }));
  setupScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  log("Game started. Press Enter or use Roll the Dice on your turn.");
  narrate("Buildopoly is live. Ship fast, price higher, and try not to meet compliance court.", "talking");
  renderAll();
}

setupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const names = [...playerInputs.querySelectorAll("input")]
    .map((input) => input.value.trim())
    .filter(Boolean);

  if (names.length < 2) {
    setupError.textContent = "Buildopoly needs at least 2 founders.";
    return;
  }

  if (names.length > 8) {
    setupError.textContent = "Buildopoly supports up to 8 founders.";
    return;
  }

  startGame(names);
});

rollButton.addEventListener("click", rollDice);
if (newGameButton) newGameButton.addEventListener("click", () => window.location.reload());

window.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !gameScreen.classList.contains("hidden") && modalBackdrop.classList.contains("hidden")) {
    event.preventDefault();
    rollDice();
  }
});

buildInputs();
renderBoard();
initRoomCanvas();
