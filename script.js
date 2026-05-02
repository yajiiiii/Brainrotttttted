const options = [
  {
    name: "Fanum Tax",
    subtitle: "guard your snacks and your peace",
    image: "images/fanumtax.png",
    result: "Your plate was never safe. This is not theft, it is redistribution with aura."
  },
  {
    name: "Grimace Shake",
    subtitle: "purple chaos in beverage form",
    image: "images/grimace.png",
    result: "One sip and the plot turned suspicious. The timeline is purple now."
  },
  {
    name: "Lvl 10 Gyatt",
    subtitle: "the comment section has entered orbit",
    image: "images/lvl10gyatt.png",
    result: "The algorithm paused, gasped, and immediately sent this to the group chat."
  },
  {
    name: "Mewing",
    subtitle: "jawline loading, please wait",
    image: "images/mewing.png",
    result: "No talking. Only posture, discipline, and deeply unserious facial geometry."
  },
  {
    name: "Only in Ohio",
    subtitle: "geography but make it cursed",
    image: "images/onlyinohio.png",
    result: "The laws of reality took a day off. Naturally, Ohio got blamed."
  },
  {
    name: "Sigma Male",
    subtitle: "grindset monologue detected",
    image: "images/sigmamale.png",
    result: "You rejected the matrix and immediately made a productivity spreadsheet about it."
  },
  {
    name: "Skibidi Toilet",
    subtitle: "the cinematic universe nobody escaped",
    image: "images/skibiditoilet.png",
    result: "The brainrot boss fight has begun. There is no lore explanation strong enough."
  },
  {
    name: "The Rizzler",
    subtitle: "tiny legend, maximum charm",
    image: "images/therizzler.png",
    result: "The charisma stats are maxed. Scientists are calling it deeply powerful nonsense."
  }
];

const matchupLines = [
  "Choose with your whole chest. No pressure, except all of it.",
  "This matchup is deeply unserious and somehow very personal.",
  "Pick the one that would ruin your For You Page faster.",
  "The loser goes to drafts. The winner gets lore."
];

const state = {
  currentRound: [],
  nextRound: [],
  roundNumber: 1,
  matchupIndex: 0,
  totalMatchups: 0,
  completedMatchups: 0,
  selectedHistory: []
};

const startScreen = document.querySelector("#start-screen");
const matchupScreen = document.querySelector("#matchup-screen");
const resultScreen = document.querySelector("#result-screen");
const startButton = document.querySelector("#start-button");
const restartButton = document.querySelector("#restart-button");
const roundLabel = document.querySelector("#round-label");
const matchupTitle = document.querySelector("#matchup-title");
const matchCount = document.querySelector("#match-count");
const progressFill = document.querySelector("#progress-fill");
const microCopy = document.querySelector("#micro-copy");
const choiceButtons = [document.querySelector("#choice-a"), document.querySelector("#choice-b")];
const winnerName = document.querySelector("#winner-name");
const winnerImage = document.querySelector("#winner-image");
const resultCopy = document.querySelector("#result-copy");
const confettiLayer = document.querySelector("#confetti-layer");

function shuffleOptions(items) {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled;
}

function startBracket() {
  state.currentRound = shuffleOptions(options);
  state.nextRound = [];
  state.roundNumber = 1;
  state.matchupIndex = 0;
  state.totalMatchups = options.length - 1;
  state.completedMatchups = 0;
  state.selectedHistory = [];

  showScreen(matchupScreen);
  renderMatchup();
}

function showScreen(activeScreen) {
  [startScreen, matchupScreen, resultScreen].forEach((screen) => {
    screen.classList.toggle("hidden", screen !== activeScreen);
    screen.classList.remove("screen-swap");
  });

  activeScreen.classList.add("screen-swap");
}

function renderMatchup() {
  const firstOption = state.currentRound[state.matchupIndex];
  const secondOption = state.currentRound[state.matchupIndex + 1];
  const matchupNumber = Math.floor(state.matchupIndex / 2) + 1;
  const roundMatchups = Math.ceil(state.currentRound.length / 2);

  if (!secondOption) {
    advanceWinner(firstOption);
    return;
  }

  roundLabel.textContent = getRoundName();
  matchupTitle.textContent = state.roundNumber === 1 ? "Pick your fighter" : "Winner stays on";
  matchCount.textContent = `Matchup ${matchupNumber} of ${roundMatchups}`;
  microCopy.textContent = matchupLines[(state.completedMatchups + state.roundNumber) % matchupLines.length];

  updateChoiceCard(choiceButtons[0], firstOption, "Option A");
  updateChoiceCard(choiceButtons[1], secondOption, "Option B");
  updateProgress();
}

function updateChoiceCard(button, option, tag) {
  button.dataset.optionName = option.name;
  button.querySelector(".choice-tag").textContent = tag;
  button.querySelector(".choice-image").src = option.image;
  button.querySelector(".choice-name").textContent = option.name;
  button.querySelector(".choice-subtitle").textContent = option.subtitle;
  button.classList.remove("selected");
}

function handleChoice(event) {
  const selectedName = event.currentTarget.dataset.optionName;
  const selectedOption = state.currentRound.find((option) => option.name === selectedName);

  if (!selectedOption) {
    return;
  }

  event.currentTarget.classList.add("selected");
  state.selectedHistory.push(selectedOption.name);

  window.setTimeout(() => {
    advanceWinner(selectedOption);
  }, 180);
}

function advanceWinner(winner) {
  state.nextRound.push(winner);
  state.completedMatchups += 1;
  state.matchupIndex += 2;

  if (state.matchupIndex < state.currentRound.length) {
    renderMatchup();
    return;
  }

  if (state.nextRound.length === 1) {
    showResult(state.nextRound[0]);
    return;
  }

  state.currentRound = [...state.nextRound];
  state.nextRound = [];
  state.roundNumber += 1;
  state.matchupIndex = 0;
  renderMatchup();
}

function getRoundName() {
  if (state.currentRound.length === 2) {
    return `Round ${state.roundNumber}: Final Round`;
  }

  if (state.currentRound.length === 4) {
    return `Round ${state.roundNumber}: Semifinals`;
  }

  return `Round ${state.roundNumber}`;
}

function updateProgress() {
  const progress = Math.min((state.completedMatchups / state.totalMatchups) * 100, 100);
  progressFill.style.width = `${progress}%`;
}

function showResult(winner) {
  winnerName.textContent = winner.name;
  winnerImage.src = winner.image;
  winnerImage.alt = `${winner.name} brainrot winner`;
  resultCopy.textContent = winner.result;
  progressFill.style.width = "100%";
  showScreen(resultScreen);
  launchConfetti();
}

function launchConfetti() {
  confettiLayer.replaceChildren();

  const colors = ["#ff3ea5", "#ffe45e", "#59ffd1", "#5d7cff", "#ffffff", "#ceb7ff"];

  for (let index = 0; index < 100; index += 1) {
    const piece = document.createElement("span");
    const rotStart = Math.random() * 360;

    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[index % colors.length];
    piece.style.animationDelay = `${(Math.random() * -6).toFixed(2)}s`;
    piece.style.animationDuration = `${(3 + Math.random() * 3).toFixed(2)}s`;
    piece.style.width = `${8 + Math.floor(Math.random() * 8)}px`;
    piece.style.height = `${14 + Math.floor(Math.random() * 10)}px`;
    piece.style.setProperty("--rot-start", `${rotStart}deg`);
    piece.style.setProperty("--rot-mid", `${rotStart + 360 + Math.random() * 180}deg`);
    piece.style.setProperty("--rot-end", `${rotStart + 720 + Math.random() * 360}deg`);
    confettiLayer.append(piece);
  }
}

function restartBracket() {
  confettiLayer.replaceChildren();
  showScreen(startScreen);
}

startButton.addEventListener("click", startBracket);
restartButton.addEventListener("click", restartBracket);
choiceButtons.forEach((button) => {
  button.addEventListener("click", handleChoice);
});

// ── Music ─────────────────────────────────────────────────────────────────────

const musicToggle = document.querySelector("#music-toggle");
const bgMusic = document.querySelector("#bg-music");

bgMusic.volume = 0.6;

function startMusic() {
  bgMusic.play().catch(() => {
    // Autoplay blocked — will try again on next interaction
  });
}

function toggleMusic() {
  if (bgMusic.paused) {
    bgMusic.play();
    musicToggle.textContent = "🔊";
    musicToggle.classList.remove("muted");
  } else {
    bgMusic.pause();
    musicToggle.textContent = "🔇";
    musicToggle.classList.add("muted");
  }
}

// Start on first user interaction (browser autoplay policy)
function handleFirstInteraction() {
  startMusic();
  document.removeEventListener("click", handleFirstInteraction);
  document.removeEventListener("keydown", handleFirstInteraction);
}

document.addEventListener("click", handleFirstInteraction);
document.addEventListener("keydown", handleFirstInteraction);

musicToggle.addEventListener("click", (event) => {
  // Prevent the first-interaction handler from re-triggering
  event.stopPropagation();
  toggleMusic();
});

