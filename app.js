const POINTS = ["0", "15", "30", "40"];

const HANDICAP_ROWS = [
  { singles: "Level", doubles: "Level", receive: "Love", owe: "Love", additional: "" },
  { singles: "1", doubles: "1", receive: "Love", owe: "Owe 1/4 15", additional: "Or a 1/2 bisque" },
  { singles: "2", doubles: "2/3", receive: "Love", owe: "Owe 1/2 15", additional: "Or a bisque" },
  { singles: "3", doubles: "4", receive: "Receive 1/2 15", owe: "Love", additional: "" },
  { singles: "4", doubles: "5", receive: "Love", owe: "Owe 15", additional: "" },
  { singles: "5", doubles: "6", receive: "Receive 1/2 15", owe: "Owe 1/2 15", additional: "" },
  { singles: "6", doubles: "7", receive: "Receive 15", owe: "Love", additional: "" },
  { singles: "7", doubles: "8", receive: "Receive 1/2 15", owe: "Owe 15", additional: "" },
  { singles: "8", doubles: "9", receive: "Receive 15", owe: "Owe 1/2 15", additional: "" },
  { singles: "9", doubles: "10", receive: "Receive 1/2 15", owe: "Owe 1/2 30", additional: "" },
  { singles: "10", doubles: "11", receive: "Receive 15", owe: "Owe 15", additional: "" },
  { singles: "11", doubles: "12", receive: "Receive 1/2 15", owe: "Owe 30", additional: "" },
  { singles: "12", doubles: "13", receive: "Receive 15", owe: "Owe 1/2 30", additional: "" },
  { singles: "13", doubles: "14", receive: "Receive 15", owe: "Owe 30", additional: "" },
  { singles: "14", doubles: "15/16", receive: "Receive 1/2 30", owe: "Owe 15", additional: "" },
  { singles: "15", doubles: "17/18", receive: "Receive 1/2 30", owe: "Owe 1/2 30", additional: "" },
  { singles: "16/17", doubles: "19/20", receive: "Receive 1/2 30", owe: "Owe 30", additional: "" },
  { singles: "18/19", doubles: "21/22", receive: "Receive 30", owe: "Owe 15", additional: "" },
  { singles: "20/21", doubles: "23/24", receive: "Receive 30", owe: "Owe 1/2 30", additional: "" },
  { singles: "22/23", doubles: "25/26", receive: "Receive 30", owe: "Owe 30", additional: "" },
  { singles: "24/25", doubles: "27/28", receive: "Receive 30", owe: "Owe 40", additional: "" },
  { singles: "26/27", doubles: "29/30", receive: "Receive 30", owe: "Owe 15", additional: "One serve & banned tambour" },
  { singles: "28/29", doubles: "31/32", receive: "Receive 30", owe: "Owe 1/2 30", additional: "As above" },
  { singles: "30/31", doubles: "33/34", receive: "Receive 30", owe: "Owe 30", additional: "As above" },
  { singles: "32/33", doubles: "35/36", receive: "Receive 30", owe: "Owe 40", additional: "As above" },
  { singles: "34/35", doubles: "37-39", receive: "Receive 30", owe: "Owe 15", additional: "As above, plus chase restrictions" },
  { singles: "36/37", doubles: "40-42", receive: "Receive 30", owe: "Owe 1/2 30", additional: "As above" },
  { singles: "38/39", doubles: "43-45", receive: "Receive 30", owe: "Owe 30", additional: "As above" },
  { singles: "40/41", doubles: "46-48", receive: "Receive 30", owe: "Owe 40", additional: "As above" },
  { singles: "42/43", doubles: "49-51", receive: "Receive 30", owe: "Owe 30", additional: "As above except banned chases worse than 3" },
  { singles: "44/45", doubles: "52-54", receive: "Receive 30", owe: "Owe 40", additional: "As above" },
  { singles: "46/47", doubles: "55-57", receive: "Receive 30", owe: "Owe 1/2 30", additional: "As above except banned chases worse than 2 & 3" },
  { singles: "48/49", doubles: "58-60", receive: "Receive 30", owe: "Owe 30", additional: "As above" },
  { singles: "50+", doubles: "61+", receive: "Receive 30", owe: "Owe 40", additional: "As above" }
];

const SERVICE_CHASES = [
  { label: "B 1/2", chase: "Better than Half a Yard", kind: "yard" },
  { label: "1/2", chase: "Half a Yard", kind: "yard" },
  { label: "B 1", chase: "Better than a Yard", kind: "yard" },
  { label: "1", chase: "A Yard", kind: "yard" },
  { label: "W 1", chase: "Worse than a Yard", kind: "yard" },
  { label: "1 & 2", chase: "One and Two", kind: "yard" },
  { label: "B 2", chase: "Better than Two", kind: "yard" },
  { label: "2", chase: "Two", kind: "yard" },
  { label: "W 2", chase: "Worse than Two", kind: "yard" },
  { label: "2 & 3", chase: "Two and Three", kind: "yard" },
  { label: "B 3", chase: "Better than Three", kind: "yard" },
  { label: "3", chase: "Three", kind: "yard" },
  { label: "W 3", chase: "Worse than Three", kind: "yard" },
  { label: "3 & 4", chase: "Three and Four", kind: "yard" },
  { label: "B 4", chase: "Better than Four", kind: "yard" },
  { label: "4", chase: "Four", kind: "yard" },
  { label: "W 4", chase: "Worse than Four", kind: "yard" },
  { label: "4 & 5", chase: "Four and Five", kind: "yard" },
  { label: "B 5", chase: "Better than Five", kind: "yard" },
  { label: "5", chase: "Five", kind: "yard" },
  { label: "W 5", chase: "Worse than Five", kind: "yard" },
  { label: "5 & 6", chase: "Five and Six", kind: "yard" },
  { label: "B 6", chase: "Better than Six", kind: "yard" },
  { label: "6", chase: "Six", kind: "yard" },
  { label: "W 6", chase: "Worse than Six", kind: "yard" },
  { label: "1/2 W 6", chase: "Half a Yard Worse than Six", kind: "yard" },
  { label: "B Last", chase: "Better than Last Gallery", kind: "gallery" },
  { label: "Last", chase: "Last Gallery", kind: "gallery" },
  { label: "W Last", chase: "Worse than Last Gallery", kind: "gallery" },
  { label: "1/2 W Last", chase: "Half a Yard Worse than Last Gallery", kind: "gallery" },
  { label: "Nearly W Last", chase: "Nearly a Yard Worse than Last Gallery", kind: "gallery" },
  { label: "1 yd W Last", chase: "A Yard Worse than the Last Gallery", kind: "gallery" },
  { label: ">1 yd W Last", chase: "More than a Yard Worse than the Last Gallery", kind: "gallery" },
  { label: "B Second", chase: "Better than the Second Gallery", kind: "gallery" },
  { label: "Second", chase: "The Second Gallery", kind: "gallery" },
  { label: "W Second", chase: "Worse than the Second Gallery", kind: "gallery" },
  { label: "B Door", chase: "Better than the Door Gallery", kind: "gallery" },
  { label: "Door", chase: "The Door Gallery", kind: "gallery" },
  { label: "W Door", chase: "Worse than the Door Gallery", kind: "gallery" },
  { label: "B First", chase: "Better than the First Gallery", kind: "gallery" },
  { label: "First", chase: "The First Gallery", kind: "gallery" },
  { label: "Line", chase: "The Line", kind: "line" }
];

const HAZARD_CHASES = [
  { label: "B 1/2", chase: "Better than Half a Yard, Hazard", kind: "yard hazard" },
  { label: "1/2", chase: "Half a Yard, Hazard", kind: "yard hazard" },
  { label: "B 1", chase: "Better than One, Hazard", kind: "yard hazard" },
  { label: "1", chase: "A Yard, Hazard", kind: "yard hazard" },
  { label: "W 1", chase: "Worse than One, Hazard", kind: "yard hazard" },
  { label: "1 & 2", chase: "One and Two, Hazard", kind: "yard hazard" },
  { label: "B 2", chase: "Better than Two, Hazard", kind: "yard hazard" },
  { label: "2", chase: "Two, Hazard", kind: "yard hazard" },
  { label: "W 2", chase: "Worse than Two, Hazard", kind: "yard hazard" },
  { label: "B Second", chase: "Better than the Second Gallery, Hazard", kind: "gallery hazard" },
  { label: "Second", chase: "The Second Gallery, Hazard", kind: "gallery hazard" },
  { label: "W Second", chase: "Worse than the Second Gallery, Hazard", kind: "gallery hazard" },
  { label: "B Door", chase: "Better than the Door Gallery, Hazard", kind: "gallery hazard" },
  { label: "Door", chase: "The Door Gallery, Hazard", kind: "gallery hazard" },
  { label: "W Door", chase: "Worse than the Door Gallery, Hazard", kind: "gallery hazard" },
  { label: "B First", chase: "Better than the First Gallery, Hazard", kind: "gallery hazard" },
  { label: "First", chase: "The First Gallery, Hazard", kind: "gallery hazard" },
  { label: "Line", chase: "The Line, Hazard", kind: "line hazard" }
];

const state = {
  gameType: "singles",
  roles: [
    { name: "Server", points: 0, games: 0 },
    { name: "Receiver", points: 0, games: 0 }
  ],
  handicapStart: [0, 0],
  handicapRowIndex: 0,
  handicapAdvantage: 1,
  handicapGame: false,
  gamesPerSet: 6,
  bestOfSets: 3,
  completedGames: 0,
  completedGameSummaries: 0,
  matchOver: false,
  stats: [createEmptyStats(), createEmptyStats()],
  courtMode: "service",
  lastWinnerIndex: null,
  lastSwapKey: "",
  chases: [],
  log: [],
  snapshots: []
};

function createEmptyStats() {
  return {
    dedans: 0,
    grilles: 0,
    winningGalleries: 0,
    chaseLengthTotal: 0,
    chaseLengthCount: 0
  };
}

const els = {
  setupPanel: document.getElementById("setupPanel"),
  scorerView: document.getElementById("scorerView"),
  setupServerName: document.getElementById("setupServerName"),
  setupReceiverName: document.getElementById("setupReceiverName"),
  handicapAdvantage: document.getElementById("handicapAdvantage"),
  handicapGame: document.getElementById("handicapGame"),
  gamesPerSet: document.getElementById("gamesPerSet"),
  bestOfSets: document.getElementById("bestOfSets"),
  handicapTableBody: document.getElementById("handicapTableBody"),
  handicapPreview: document.getElementById("handicapPreview"),
  startMatch: document.getElementById("startMatch"),
  newSetup: document.getElementById("newSetup"),
  serverCard: document.getElementById("serverCard"),
  receiverCard: document.getElementById("receiverCard"),
  serverLabel: document.getElementById("serverLabel"),
  receiverLabel: document.getElementById("receiverLabel"),
  serverName: document.getElementById("serverName"),
  receiverName: document.getElementById("receiverName"),
  serverPoints: document.getElementById("serverPoints"),
  receiverPoints: document.getElementById("receiverPoints"),
  serverGames: document.getElementById("serverGames"),
  receiverGames: document.getElementById("receiverGames"),
  pointServer: document.getElementById("pointServer"),
  pointReceiver: document.getElementById("pointReceiver"),
  chaseOff: document.getElementById("chaseOff"),
  viewSummary: document.getElementById("viewSummary"),
  undo: document.getElementById("undo"),
  clearChases: document.getElementById("clearChases"),
  chaseList: document.getElementById("chaseList"),
  matchLog: document.getElementById("matchLog"),
  matchSummary: document.getElementById("matchSummary"),
  summaryModal: document.getElementById("summaryModal"),
  summaryTitle: document.getElementById("summaryTitle"),
  backToScoring: document.getElementById("backToScoring"),
  summaryNewSetup: document.getElementById("summaryNewSetup"),
  sideState: document.getElementById("sideState"),
  swapState: document.getElementById("swapState"),
  pointState: document.getElementById("pointState"),
  activeChaseState: document.getElementById("activeChaseState"),
  court: document.getElementById("court"),
  courtDiagram: document.getElementById("courtDiagram"),
  courtModeLabel: document.getElementById("courtModeLabel"),
  courtStartLabel: document.getElementById("courtStartLabel"),
  courtEndLabel: document.getElementById("courtEndLabel"),
  toggleCourtMode: document.getElementById("toggleCourtMode"),
  chaseLegend: document.getElementById("chaseLegend")
};

function handicapPreviewText() {
  const row = HANDICAP_ROWS[state.handicapRowIndex];
  const start = calculateHandicapStart(0);
  const advantageName = state.handicapAdvantage === 0 ? "server name/pair" : "receiver name/pair";
  const scoring = isHandicapActive() ? "Sudden death at 40-40." : "Deuce/advantage scoring.";
  return `Selected handicap: singles ${row.singles}, doubles ${row.doubles}. ${advantageName} receives: ${row.receive}; other side: ${row.owe}. Next game starts ${pointLabelFromValue(start[0])}-${pointLabelFromValue(start[1])}. ${scoring}`;
}

function roleLabel(index) {
  const isDoubles = state.gameType === "doubles";
  if (index === 0) return isDoubles ? "Server pair" : "Server";
  return isDoubles ? "Receiver pair" : "Receiver";
}

function saveSnapshot() {
  state.snapshots.push(JSON.stringify({
    gameType: state.gameType,
    roles: state.roles,
    handicapStart: state.handicapStart,
    handicapRowIndex: state.handicapRowIndex,
    handicapAdvantage: state.handicapAdvantage,
    handicapGame: state.handicapGame,
    gamesPerSet: state.gamesPerSet,
    bestOfSets: state.bestOfSets,
    completedGames: state.completedGames,
    completedGameSummaries: state.completedGameSummaries,
    matchOver: state.matchOver,
    stats: state.stats,
    courtMode: state.courtMode,
    lastSwapKey: state.lastSwapKey,
    chases: state.chases,
    log: state.log
  }));
}

function restoreSnapshot() {
  const snapshot = state.snapshots.pop();
  if (!snapshot) return;
  Object.assign(state, JSON.parse(snapshot));
  syncInputsFromState();
  renderCourt();
}

function roleName(index) {
  return state.roles[index].name || roleLabel(index);
}

function syncStateFromInputs() {
  state.roles[0].name = els.serverName.value || roleLabel(0);
  state.roles[1].name = els.receiverName.value || roleLabel(1);
}

function syncInputsFromState() {
  els.serverName.value = state.roles[0].name;
  els.receiverName.value = state.roles[1].name;
}

function applyHandicapStart() {
  state.handicapStart = calculateHandicapStart(state.completedGames);
  state.roles[0].points = state.handicapStart[0];
  state.roles[1].points = state.handicapStart[1];
}

function pointValue(text) {
  if (text.includes("40")) return 3;
  if (text.includes("30")) return 2;
  if (text.includes("15")) return 1;
  return 0;
}

function fractionApplies(text, gameIndex) {
  if (text.includes("1/4")) return gameIndex % 4 === 0;
  if (text.includes("1/2")) return gameIndex % 2 === 0;
  return true;
}

function handicapEffect(text, gameIndex) {
  if (!text || text === "Love") return 0;
  if (!fractionApplies(text, gameIndex)) return 0;
  const value = pointValue(text);
  if (text.startsWith("Receive")) return value;
  if (text.startsWith("Owe")) return -value;
  return 0;
}

function calculateHandicapStart(gameIndex) {
  const row = HANDICAP_ROWS[state.handicapRowIndex] || HANDICAP_ROWS[0];
  const start = [0, 0];
  const receivingIndex = Number(state.handicapAdvantage);
  const owingIndex = 1 - receivingIndex;
  start[receivingIndex] = handicapEffect(row.receive, gameIndex);
  start[owingIndex] = handicapEffect(row.owe, gameIndex);
  return start;
}

function pointLabelFromValue(value) {
  if (value < 0) return `Owe ${POINTS[Math.abs(value)]}`;
  return POINTS[value] || "Adv";
}

function isGamePoint() {
  return state.roles.some((role, index) => {
    const other = state.roles[1 - index].points;
    if (isHandicapActive()) return role.points >= 3 && role.points >= other;
    return role.points >= 3 && role.points > other;
  });
}

function isHandicapActive() {
  return state.handicapGame || state.handicapRowIndex > 0;
}

function isGameWon(index) {
  const role = state.roles[index];
  const other = state.roles[1 - index];
  if (isHandicapActive()) return role.points >= 4 && role.points > other.points;
  return role.points >= 4 && role.points - other.points >= 2;
}

function shouldSwapSides() {
  return Boolean(swapReason());
}

function swapReason() {
  if (state.chases.length >= 2) {
    return { key: `two-chases-${state.chases.length}`, text: "two chases are waiting" };
  }

  if (state.chases.length === 1 && isGamePoint()) {
    return { key: "one-chase-game-point", text: "one chase is waiting at game point" };
  }

  return null;
}

function isPlayingChases() {
  return Boolean(state.lastSwapKey && state.chases.length);
}

function activeChase() {
  return isPlayingChases() ? state.chases[0] : "";
}

function swapSides(reason) {
  state.roles.reverse();
  state.handicapAdvantage = 1 - state.handicapAdvantage;
  state.log.unshift(`Server and receiver swap: ${reason}.`);
  syncInputsFromState();
}

function applyAutomaticSwap() {
  if (isPlayingChases()) return;
  const reason = swapReason();
  if (!reason || reason.key === state.lastSwapKey) return;
  state.lastSwapKey = reason.key;
  swapSides(reason.text);
}

function layChase(chase) {
  if (state.matchOver) {
    state.log.unshift("Match is complete. Start a new setup to score again.");
    render();
    return;
  }

  if (isPlayingChases()) {
    state.log.unshift("Cannot lay another chase while a chase is being played.");
    render();
    return;
  }

  if (state.chases.length >= 2) {
    state.log.unshift("Cannot lay more than two chases.");
    render();
    return;
  }

  saveSnapshot();
  syncStateFromInputs();
  state.chases.push(chase);
  recordChaseLength(chase, state.lastWinnerIndex);
  state.log.unshift(`Chase laid: ${chase}.`);
  applyAutomaticSwap();

  render();
}

function recordWinningTarget(target) {
  if (state.matchOver) {
    state.log.unshift("Match is complete. Start a new setup to score again.");
    render();
    return;
  }

  const targetWinner = target === "Dedan" ? 1 : 0;
  awardPoint(targetWinner, target);
}

function recordScoringTarget(target) {
  const winnerIndex = target === "Dedan" ? 1 : 0;
  if (target === "Dedan") state.stats[winnerIndex].dedans += 1;
  if (target === "Grille") state.stats[winnerIndex].grilles += 1;
  if (target === "Winning Gallery") state.stats[winnerIndex].winningGalleries += 1;
}

function chaseLength(chase) {
  const text = chase.toLowerCase();
  const hazard = text.includes("hazard");
  const galleryOrLine = text.includes("gallery") || text.includes("line") || text.includes("door");
  if (galleryOrLine) return null;

  const between = text.match(/(one|two|three|four|five) and (two|three|four|five|six)/);
  if (between) return wordNumber(between[1]) + 0.5;
  if (text.includes("half")) return 0.5;

  const numberMatch = text.match(/(one|two|three|four|five|six)/);
  if (!numberMatch) return null;

  const base = wordNumber(numberMatch[1]);
  if (text.includes("better")) return Math.max(0, base - 0.25);
  if (text.includes("worse")) return base + 0.25;
  return hazard ? base : base;
}

function wordNumber(word) {
  return {
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    six: 6
  }[word] || 0;
}

function recordChaseLength(chase, teamIndex) {
  if (teamIndex === null || teamIndex === undefined) return;
  const length = chaseLength(chase);
  if (length === null) return;
  state.stats[teamIndex].chaseLengthTotal += length;
  state.stats[teamIndex].chaseLengthCount += 1;
}

function awardPoint(index, scoringTarget = "") {
  if (state.matchOver) {
    state.log.unshift("Match is complete. Start a new setup to score again.");
    render();
    return;
  }

  saveSnapshot();
  syncStateFromInputs();
  const playedChase = activeChase();
  const role = state.roles[index];
  role.points += 1;
  state.lastWinnerIndex = index;
  const targetText = scoringTarget ? ` via ${scoringTarget}` : "";
  if (scoringTarget) recordScoringTarget(scoringTarget);
  state.log.unshift(
    playedChase
      ? `Point to ${roleName(index)} (${roleLabel(index)})${targetText}. Chase played: ${playedChase}.`
      : `Point to ${roleName(index)} (${roleLabel(index)})${targetText}.`
  );

  if (playedChase) {
    state.chases.shift();
    if (!state.chases.length) state.lastSwapKey = "";
  }

  if (isGameWon(index)) {
    role.games += 1;
    state.completedGames += 1;
    state.completedGameSummaries += 1;
    state.chases = [];
    state.lastSwapKey = "";
    state.log.unshift(`Game to ${roleName(index)}. Chases cleared.`);
    if (role.games >= state.gamesPerSet) {
      role.sets += 1;
      state.log.unshift(`Set to ${roleName(index)}.`);
      state.roles[0].games = 0;
      state.roles[1].games = 0;

      if (role.sets >= Math.ceil(state.bestOfSets / 2)) {
        state.log.unshift(`Match to ${roleName(index)}.`);
        state.matchOver = true;
        showSummary();
      }
    }
    if (!state.matchOver) applyHandicapStart();
  } else {
    applyAutomaticSwap();
  }

  render();
}

function chaseOff() {
  if (state.matchOver) {
    state.log.unshift("Match is complete. Start a new setup to score again.");
    render();
    return;
  }

  const playedChase = activeChase();
  if (!playedChase) {
    state.log.unshift("Chase off is only available while a chase is being played.");
    render();
    return;
  }

  saveSnapshot();
  syncStateFromInputs();
  state.chases.shift();
  if (!state.chases.length) state.lastSwapKey = "";
  state.log.unshift(`Chase off: ${playedChase}.`);
  render();
}

function pointLabel(index) {
  const own = state.roles[index].points;
  const other = state.roles[1 - index].points;

  if (!isHandicapActive() && own >= 3 && other >= 3) {
    if (own === other) return "Deuce";
    return own > other ? "Adv" : "40";
  }

  return pointLabelFromValue(own);
}

function renderList(container, items, fallback) {
  container.innerHTML = "";
  if (!items.length) {
    const item = document.createElement("li");
    item.textContent = fallback;
    container.append(item);
    return;
  }

  items.forEach((text) => {
    const item = document.createElement("li");
    item.textContent = text;
    container.append(item);
  });
}

function renderSummary() {
  els.matchSummary.innerHTML = "";
  state.roles.forEach((role, index) => {
    const stats = state.stats[index];
    const average = stats.chaseLengthCount
      ? `${(stats.chaseLengthTotal / stats.chaseLengthCount).toFixed(2)} yards`
      : "No measurable yard chases";
    const panel = document.createElement("section");
    panel.className = "summary-team";
    panel.innerHTML = `
      <h3>${role.name || roleLabel(index)}</h3>
      <ul>
        <li>Dedans: ${stats.dedans}</li>
        <li>Grilles: ${stats.grilles}</li>
        <li>Winning galleries: ${stats.winningGalleries}</li>
        <li>Average chase length: ${average}</li>
      </ul>
    `;
    els.matchSummary.append(panel);
  });
}

function showSummary() {
  els.summaryTitle.textContent = state.matchOver ? "Match complete" : "Match summary";
  renderSummary();
  els.summaryModal.classList.remove("is-hidden");
}

function hideSummary() {
  els.summaryModal.classList.add("is-hidden");
}

function render() {
  els.serverLabel.textContent = roleLabel(0);
  els.receiverLabel.textContent = roleLabel(1);
  els.serverPoints.textContent = pointLabel(0);
  els.receiverPoints.textContent = pointLabel(1);
  els.serverGames.textContent = `${state.roles[0].games} games, ${state.roles[0].sets || 0} sets`;
  els.receiverGames.textContent = `${state.roles[1].games} games, ${state.roles[1].sets || 0} sets`;
  els.pointServer.textContent = `Point to ${roleLabel(0)}`;
  els.pointReceiver.textContent = `Point to ${roleLabel(1)}`;

  els.serverCard.classList.add("player-card--active");
  els.receiverCard.classList.remove("player-card--active");

  els.sideState.textContent = `${roleName(0)} serving to ${roleName(1)}`;
  const reason = swapReason();
  els.swapState.textContent = reason
    ? state.lastSwapKey ? "Sides swapped" : "Swap sides now"
    : "No swap due";
  els.activeChaseState.textContent = activeChase()
    ? `Playing chase: ${activeChase()}`
    : "No chase being played";
  els.pointState.textContent = state.chases.length
    ? `${state.chases.length} chase${state.chases.length === 1 ? "" : "s"} waiting`
    : "Tap a court region to lay a chase";
  if (state.matchOver) {
    els.activeChaseState.textContent = "Match complete";
    els.swapState.textContent = "Scoring locked";
    els.pointState.textContent = "Start a new setup to score another match";
  }

  document.querySelectorAll(".chase-region").forEach((region) => {
    region.classList.toggle("selected", state.chases.includes(region.dataset.chase));
    region.disabled = state.matchOver;
  });
  document.querySelectorAll(".point-button, .target-button").forEach((button) => {
    button.disabled = state.matchOver;
  });
  els.chaseOff.disabled = state.matchOver || !activeChase();
  els.viewSummary.disabled = state.completedGameSummaries === 0;

  renderList(els.chaseList, state.chases, "No chases waiting");
  renderList(els.matchLog, state.log.slice(0, 8), "No scoring events yet");
  els.handicapPreview.textContent = handicapPreviewText();
}

function renderHandicapTable() {
  els.handicapTableBody.innerHTML = "";
  HANDICAP_ROWS.forEach((row, index) => {
    const tr = document.createElement("tr");
    tr.classList.toggle("selected", index === state.handicapRowIndex);
    tr.innerHTML = `
      <td>${row.singles}</td>
      <td>${row.doubles}</td>
      <td>${row.receive}</td>
      <td>${row.owe}</td>
      <td>${row.additional}</td>
    `;
    tr.addEventListener("click", () => {
      state.handicapRowIndex = index;
      renderHandicapTable();
      render();
    });
    els.handicapTableBody.append(tr);
  });
}

function regionStart(index, total) {
  return (index / total) * 100;
}

function regionWidth(total) {
  return 100 / total;
}

function renderCourtTrack(regions) {
  els.courtDiagram.innerHTML = "";
  els.chaseLegend.innerHTML = "";
  regions.forEach((region, index) => {
    const button = document.createElement("button");
    const span = document.createElement("span");
    const isGallery = region.kind.includes("gallery") || region.kind.includes("line");
    button.className = `chase-region ${isGallery ? "chase-region--gallery" : "chase-region--yard"}`;
    button.style.setProperty("--start", regionStart(index, regions.length));
    button.style.setProperty("--width", regionWidth(regions.length));
    button.style.setProperty("--label-top", `${index % 2 === 0 ? 23 : 77}%`);
    button.dataset.chase = region.chase;
    button.setAttribute("aria-label", `Lay chase ${region.chase}`);
    button.title = region.chase;
    span.textContent = region.label;
    button.append(span);
    button.addEventListener("click", () => layChase(region.chase));
    els.courtDiagram.append(button);
  });

  els.chaseLegend.textContent = "B = better than, W = worse than. Tap a region to lay that chase.";
}

function renderCourt() {
  const isHazard = state.courtMode === "hazard";
  els.court.classList.toggle("court--service", !isHazard);
  els.court.classList.toggle("court--hazard", isHazard);
  els.courtModeLabel.textContent = isHazard ? "Hazard chases" : "Service chases";
  els.toggleCourtMode.textContent = isHazard ? "Show service end" : "Show hazard end";
  els.courtStartLabel.textContent = isHazard ? "Receiving end" : "Service end";
  els.courtEndLabel.textContent = isHazard ? "Service end" : "Receiving end";
  renderCourtTrack(isHazard ? HAZARD_CHASES : SERVICE_CHASES);
  render();
}

function startMatch() {
  const gameType = document.querySelector("input[name='gameType']:checked").value;
  state.gameType = gameType;
  state.handicapAdvantage = Number(els.handicapAdvantage.value);
  state.handicapGame = els.handicapGame.checked;
  state.gamesPerSet = Number(els.gamesPerSet.value) || 6;
  state.bestOfSets = Number(els.bestOfSets.value) || 3;
  state.handicapStart = calculateHandicapStart(0);
  state.roles = [
    { name: els.setupServerName.value || roleLabel(0), points: state.handicapStart[0], games: 0, sets: 0 },
    { name: els.setupReceiverName.value || roleLabel(1), points: state.handicapStart[1], games: 0, sets: 0 }
  ];
  state.chases = [];
  state.lastSwapKey = "";
  state.completedGames = 0;
  state.completedGameSummaries = 0;
  state.matchOver = false;
  state.stats = [createEmptyStats(), createEmptyStats()];
  state.lastWinnerIndex = null;
  state.log = [`Match started: ${gameType}, ${state.gamesPerSet} games per set, best of ${state.bestOfSets}.`];
  state.snapshots = [];
  syncInputsFromState();
  els.setupPanel.classList.add("is-hidden");
  els.scorerView.classList.remove("is-hidden");
  hideSummary();
  render();
}

els.pointServer.addEventListener("click", () => awardPoint(0));
els.pointReceiver.addEventListener("click", () => awardPoint(1));
els.chaseOff.addEventListener("click", chaseOff);
els.viewSummary.addEventListener("click", showSummary);
els.undo.addEventListener("click", restoreSnapshot);
els.clearChases.addEventListener("click", () => {
  saveSnapshot();
  state.chases = [];
  state.lastSwapKey = "";
  state.log.unshift("Chases cleared manually.");
  render();
});

els.serverName.addEventListener("input", () => {
  syncStateFromInputs();
  render();
});
els.receiverName.addEventListener("input", () => {
  syncStateFromInputs();
  render();
});
els.handicapAdvantage.addEventListener("input", () => {
  state.handicapAdvantage = Number(els.handicapAdvantage.value);
  render();
});
els.handicapGame.addEventListener("change", () => {
  state.handicapGame = els.handicapGame.checked;
  render();
});
els.gamesPerSet.addEventListener("input", () => {
  state.gamesPerSet = Number(els.gamesPerSet.value) || 6;
  render();
});
els.bestOfSets.addEventListener("input", () => {
  state.bestOfSets = Number(els.bestOfSets.value) || 3;
  render();
});
document.querySelectorAll("input[name='gameType']").forEach((input) => {
  input.addEventListener("change", render);
});
els.startMatch.addEventListener("click", startMatch);
els.newSetup.addEventListener("click", () => {
  hideSummary();
  els.setupPanel.classList.remove("is-hidden");
  els.scorerView.classList.add("is-hidden");
});
els.backToScoring.addEventListener("click", hideSummary);
els.summaryNewSetup.addEventListener("click", () => {
  hideSummary();
  els.setupPanel.classList.remove("is-hidden");
  els.scorerView.classList.add("is-hidden");
});
els.toggleCourtMode.addEventListener("click", () => {
  state.courtMode = state.courtMode === "service" ? "hazard" : "service";
  renderCourt();
});
document.querySelectorAll(".target-button").forEach((button) => {
  button.addEventListener("click", () => recordWinningTarget(button.dataset.target));
});

renderHandicapTable();
renderCourt();
