/* ===================================================================
   QuizVerse — script.js
   Features: Random Q generator, Timer, Score tracking, Leaderboard
   =================================================================== */

// ===== QUESTION BANK (50+ questions) =====
const QUESTIONS = [
  // ── SCIENCE ──
  { q: "What is the chemical symbol for gold?", options: ["Au", "Ag", "Fe", "Cu"], answer: 0, category: "science", difficulty: "easy" },
  { q: "What planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: 1, category: "science", difficulty: "easy" },
  { q: "What gas do plants absorb from the atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], answer: 2, category: "science", difficulty: "easy" },
  { q: "How many bones are in the adult human body?", options: ["186", "206", "226", "256"], answer: 1, category: "science", difficulty: "medium" },
  { q: "What is the speed of light in vacuum (km/s)?", options: ["150,000", "300,000", "450,000", "600,000"], answer: 1, category: "science", difficulty: "medium" },
  { q: "What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi Body"], answer: 2, category: "science", difficulty: "easy" },
  { q: "Which element has the atomic number 1?", options: ["Helium", "Hydrogen", "Lithium", "Carbon"], answer: 1, category: "science", difficulty: "easy" },
  { q: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Platinum"], answer: 2, category: "science", difficulty: "medium" },
  { q: "What type of bond shares electrons between atoms?", options: ["Ionic", "Covalent", "Metallic", "Hydrogen"], answer: 1, category: "science", difficulty: "hard" },
  { q: "What is the SI unit of electric current?", options: ["Volt", "Watt", "Ampere", "Ohm"], answer: 2, category: "science", difficulty: "medium" },

  // ── TECH ──
  { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"], answer: 0, category: "tech", difficulty: "easy" },
  { q: "Who is the co-founder of Microsoft?", options: ["Steve Jobs", "Bill Gates", "Elon Musk", "Jeff Bezos"], answer: 1, category: "tech", difficulty: "easy" },
  { q: "What does CPU stand for?", options: ["Central Process Unit", "Central Processing Unit", "Computer Personal Unit", "Central Program Utility"], answer: 1, category: "tech", difficulty: "easy" },
  { q: "Which programming language is known as the 'language of the web'?", options: ["Python", "Java", "JavaScript", "C++"], answer: 2, category: "tech", difficulty: "easy" },
  { q: "What does API stand for?", options: ["Application Programming Interface", "Applied Program Integration", "Automated Process Interface", "Application Process Integration"], answer: 0, category: "tech", difficulty: "medium" },
  { q: "Which company developed the Android operating system?", options: ["Apple", "Microsoft", "Google", "Samsung"], answer: 2, category: "tech", difficulty: "easy" },
  { q: "What is the primary function of a DNS server?", options: ["Store files", "Translate domain names to IPs", "Send emails", "Block viruses"], answer: 1, category: "tech", difficulty: "medium" },
  { q: "What year was the first iPhone released?", options: ["2005", "2006", "2007", "2008"], answer: 2, category: "tech", difficulty: "medium" },
  { q: "What does 'SQL' stand for?", options: ["Simple Query Language", "Structured Question Language", "Structured Query Language", "System Query Logic"], answer: 2, category: "tech", difficulty: "medium" },
  { q: "Which data structure uses LIFO (Last In, First Out)?", options: ["Queue", "Stack", "Array", "Linked List"], answer: 1, category: "tech", difficulty: "hard" },

  // ── HISTORY ──
  { q: "In which year did World War II end?", options: ["1943", "1944", "1945", "1946"], answer: 2, category: "history", difficulty: "easy" },
  { q: "Who was the first President of the United States?", options: ["John Adams", "Thomas Jefferson", "George Washington", "Abraham Lincoln"], answer: 2, category: "history", difficulty: "easy" },
  { q: "The Great Wall of China was primarily built to protect against invasions from the...?", options: ["South", "East", "West", "North"], answer: 3, category: "history", difficulty: "medium" },
  { q: "Which ancient civilization built the Machu Picchu complex?", options: ["Aztec", "Inca", "Maya", "Olmec"], answer: 1, category: "history", difficulty: "medium" },
  { q: "In what year did the Titanic sink?", options: ["1910", "1911", "1912", "1913"], answer: 2, category: "history", difficulty: "medium" },
  { q: "Who painted the Mona Lisa?", options: ["Michelangelo", "Raphael", "Donatello", "Leonardo da Vinci"], answer: 3, category: "history", difficulty: "easy" },
  { q: "Which empire was ruled by Genghis Khan?", options: ["Roman", "Ottoman", "Mongol", "Persian"], answer: 2, category: "history", difficulty: "medium" },
  { q: "The French Revolution began in which year?", options: ["1779", "1789", "1799", "1769"], answer: 1, category: "history", difficulty: "hard" },
  { q: "Who discovered penicillin?", options: ["Marie Curie", "Louis Pasteur", "Alexander Fleming", "Robert Koch"], answer: 2, category: "history", difficulty: "medium" },
  { q: "What was the longest war in history?", options: ["World War II", "Hundred Years' War", "Reconquista", "Thirty Years' War"], answer: 2, category: "history", difficulty: "hard" },

  // ── SPORTS ──
  { q: "How many players are on a standard soccer team?", options: ["9", "10", "11", "12"], answer: 2, category: "sports", difficulty: "easy" },
  { q: "In which sport is the term 'love' used for zero?", options: ["Badminton", "Cricket", "Tennis", "Table Tennis"], answer: 2, category: "sports", difficulty: "easy" },
  { q: "Which country has won the most FIFA World Cups?", options: ["Germany", "Argentina", "Italy", "Brazil"], answer: 3, category: "sports", difficulty: "easy" },
  { q: "What is the duration of an NBA basketball quarter?", options: ["10 min", "12 min", "15 min", "20 min"], answer: 1, category: "sports", difficulty: "medium" },
  { q: "Which sport uses a shuttlecock?", options: ["Tennis", "Badminton", "Squash", "Table Tennis"], answer: 1, category: "sports", difficulty: "easy" },
  { q: "Who holds the record for the most Olympic gold medals?", options: ["Usain Bolt", "Carl Lewis", "Michael Phelps", "Mark Spitz"], answer: 2, category: "sports", difficulty: "medium" },
  { q: "In cricket, how many runs is a 'century'?", options: ["50", "75", "100", "150"], answer: 2, category: "sports", difficulty: "easy" },
  { q: "What is the diameter of a basketball hoop in inches?", options: ["16", "18", "20", "22"], answer: 1, category: "sports", difficulty: "hard" },
  { q: "Which Formula 1 driver has the most World Championships?", options: ["Ayrton Senna", "Michael Schumacher", "Lewis Hamilton", "Sebastian Vettel"], answer: 2, category: "sports", difficulty: "hard" },
  { q: "In golf, what is one stroke under par called?", options: ["Eagle", "Birdie", "Bogey", "Albatross"], answer: 1, category: "sports", difficulty: "medium" },

  // ── GENERAL KNOWLEDGE ──
  { q: "What is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: 3, category: "general", difficulty: "easy" },
  { q: "What is the smallest country in the world?", options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], answer: 1, category: "general", difficulty: "easy" },
  { q: "How many continents are there on Earth?", options: ["5", "6", "7", "8"], answer: 2, category: "general", difficulty: "easy" },
  { q: "Which language has the most native speakers?", options: ["English", "Spanish", "Hindi", "Mandarin Chinese"], answer: 3, category: "general", difficulty: "medium" },
  { q: "What is the tallest mountain in the world?", options: ["K2", "Kangchenjunga", "Mount Everest", "Lhotse"], answer: 2, category: "general", difficulty: "easy" },
  { q: "What is the currency of Japan?", options: ["Won", "Yuan", "Yen", "Ringgit"], answer: 2, category: "general", difficulty: "easy" },
  { q: "How many hearts does an octopus have?", options: ["1", "2", "3", "4"], answer: 2, category: "general", difficulty: "medium" },
  { q: "What is the most spoken language in the world?", options: ["English", "Mandarin", "Spanish", "Hindi"], answer: 0, category: "general", difficulty: "medium" },
  { q: "Which planet has the most moons?", options: ["Jupiter", "Saturn", "Uranus", "Neptune"], answer: 1, category: "general", difficulty: "hard" },
  { q: "What is the rarest blood type?", options: ["A-", "O-", "AB-", "B-"], answer: 2, category: "general", difficulty: "hard" },
  { q: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Brisbane"], answer: 2, category: "general", difficulty: "medium" },
  { q: "What is the longest river in the world?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], answer: 1, category: "general", difficulty: "medium" },
];

// ===== CATEGORY EMOJI MAP =====
const CATEGORY_MAP = {
  science: "🔬 Science",
  tech: "💻 Technology",
  history: "📜 History",
  sports: "⚽ Sports",
  general: "🧠 General Knowledge",
};

// ===== GAME STATE =====
let gameState = {
  username: "",
  category: "all",
  difficulty: "all",
  questionCount: 10,
  questions: [],
  currentIndex: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  correctCount: 0,
  wrongCount: 0,
  skippedCount: 0,
  totalTimeUsed: 0,
  timerInterval: null,
  timeLeft: 15,
  answered: false,
};

const TIMER_DURATION = 15;
const POINTS_BASE = 100;
const STREAK_BONUS = 25;

// ===== DOM REFS =====
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const screens = {
  start: $("#start-screen"),
  quiz: $("#quiz-screen"),
  result: $("#result-screen"),
  leaderboard: $("#leaderboard-screen"),
};

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  initParticles();
  initSelectGrids();
  initEventListeners();
});

// ===== SCREEN NAVIGATION =====
function showScreen(name) {
  Object.values(screens).forEach((s) => s.classList.remove("active"));
  screens[name].classList.add("active");
  // Re-trigger animation
  screens[name].style.animation = "none";
  screens[name].offsetHeight; // reflow
  screens[name].style.animation = "";
}

// ===== SELECT GRID LOGIC =====
function initSelectGrids() {
  ["category-select", "difficulty-select", "count-select"].forEach((gridId) => {
    const grid = document.getElementById(gridId);
    grid.addEventListener("click", (e) => {
      const btn = e.target.closest(".select-btn");
      if (!btn) return;
      grid.querySelectorAll(".select-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
}

// ===== EVENT LISTENERS =====
function initEventListeners() {
  // Start button
  $("#start-btn").addEventListener("click", startQuiz);

  // Leaderboard from start
  $("#show-leaderboard-btn").addEventListener("click", () => {
    renderLeaderboard();
    showScreen("leaderboard");
  });

  // Result screen buttons
  $("#play-again-btn").addEventListener("click", startQuiz);
  $("#result-leaderboard-btn").addEventListener("click", () => {
    renderLeaderboard();
    showScreen("leaderboard");
  });
  $("#result-home-btn").addEventListener("click", () => showScreen("start"));

  // Leaderboard buttons
  $("#lb-home-btn").addEventListener("click", () => showScreen("start"));
  $("#clear-lb-btn").addEventListener("click", () => {
    if (confirm("Clear all leaderboard scores?")) {
      localStorage.removeItem("quizverse_leaderboard");
      renderLeaderboard();
    }
  });

  // Option buttons
  $$(".option-btn").forEach((btn) => {
    btn.addEventListener("click", () => handleAnswer(parseInt(btn.dataset.index)));
  });

  // Enter to start
  $("#username-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") startQuiz();
  });
}

// ===== START QUIZ =====
function startQuiz() {
  const username = $("#username-input").value.trim() || "Player";
  const category = document.querySelector("#category-select .select-btn.active")?.dataset.value || "all";
  const difficulty = document.querySelector("#difficulty-select .select-btn.active")?.dataset.value || "all";
  const count = parseInt(document.querySelector("#count-select .select-btn.active")?.dataset.value || "10");

  // Reset state
  gameState = {
    username,
    category,
    difficulty,
    questionCount: count,
    questions: [],
    currentIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    wrongCount: 0,
    skippedCount: 0,
    totalTimeUsed: 0,
    timerInterval: null,
    timeLeft: TIMER_DURATION,
    answered: false,
  };

  // Generate random questions
  gameState.questions = generateQuestions(category, difficulty, count);

  if (gameState.questions.length === 0) {
    alert("No questions available for this filter. Try a different category or difficulty.");
    return;
  }

  // Update total count display
  $("#total-q").textContent = gameState.questions.length;

  // Create progress dots
  createProgressDots();

  // Show quiz
  showScreen("quiz");
  loadQuestion();
}

// ===== RANDOM QUESTION GENERATOR =====
function generateQuestions(category, difficulty, count) {
  let pool = [...QUESTIONS];

  // Filter by category
  if (category !== "all") {
    pool = pool.filter((q) => q.category === category);
  }

  // Filter by difficulty
  if (difficulty !== "all") {
    pool = pool.filter((q) => q.difficulty === difficulty);
  }

  // Shuffle (Fisher-Yates)
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  // Slice to desired count
  return pool.slice(0, Math.min(count, pool.length));
}

// ===== PROGRESS DOTS =====
function createProgressDots() {
  const container = $("#progress-dots");
  container.innerHTML = "";
  gameState.questions.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className = "progress-dot" + (i === 0 ? " current" : "");
    container.appendChild(dot);
  });
}

// ===== LOAD QUESTION =====
function loadQuestion() {
  const q = gameState.questions[gameState.currentIndex];
  gameState.answered = false;

  // Update UI
  $("#current-q").textContent = gameState.currentIndex + 1;
  $("#live-score").textContent = gameState.score;
  $("#live-streak").textContent = gameState.streak;
  $("#q-category").textContent = CATEGORY_MAP[q.category] || q.category;
  $("#question-text").textContent = q.q;

  // Shuffle options order for variety (but track correct answer)
  const optionIndices = [0, 1, 2, 3];
  for (let i = optionIndices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [optionIndices[i], optionIndices[j]] = [optionIndices[j], optionIndices[i]];
  }

  const optionBtns = $$(".option-btn");
  optionBtns.forEach((btn, i) => {
    const origIdx = optionIndices[i];
    btn.textContent = q.options[origIdx];
    btn.dataset.origIndex = origIdx;
    btn.className = "option-btn";
  });

  // Store shuffled mapping for answer checking
  gameState._optionMap = optionIndices;

  // Reset feedback
  const feedback = $("#question-feedback");
  feedback.className = "question-feedback";
  feedback.textContent = "";

  // Update progress dots
  $$(".progress-dot").forEach((dot, i) => {
    dot.classList.toggle("current", i === gameState.currentIndex);
  });

  // Start timer
  startTimer();
}

// ===== TIMER =====
function startTimer() {
  clearInterval(gameState.timerInterval);
  gameState.timeLeft = TIMER_DURATION;
  const bar = $("#timer-bar");
  const text = $("#timer-text");

  bar.style.width = "100%";
  bar.className = "timer-bar";
  text.textContent = TIMER_DURATION;

  gameState.timerInterval = setInterval(() => {
    gameState.timeLeft -= 0.1;

    if (gameState.timeLeft <= 0) {
      gameState.timeLeft = 0;
      clearInterval(gameState.timerInterval);
      handleTimeout();
    }

    const pct = (gameState.timeLeft / TIMER_DURATION) * 100;
    bar.style.width = pct + "%";
    text.textContent = Math.ceil(gameState.timeLeft);

    // Color states
    if (gameState.timeLeft <= 3) {
      bar.className = "timer-bar danger";
    } else if (gameState.timeLeft <= 7) {
      bar.className = "timer-bar warning";
    } else {
      bar.className = "timer-bar";
    }
  }, 100);
}

// ===== HANDLE ANSWER =====
function handleAnswer(btnIndex) {
  if (gameState.answered) return;
  gameState.answered = true;
  clearInterval(gameState.timerInterval);

  const q = gameState.questions[gameState.currentIndex];
  const selectedOrigIndex = parseInt($$(".option-btn")[btnIndex].dataset.origIndex);
  const isCorrect = selectedOrigIndex === q.answer;
  const timeUsed = TIMER_DURATION - gameState.timeLeft;
  gameState.totalTimeUsed += timeUsed;

  const optionBtns = $$(".option-btn");
  const feedback = $("#question-feedback");

  // Disable all
  optionBtns.forEach((btn) => btn.classList.add("disabled"));

  // Highlight correct answer
  optionBtns.forEach((btn) => {
    if (parseInt(btn.dataset.origIndex) === q.answer) {
      btn.classList.add("correct");
    }
  });

  if (isCorrect) {
    // Calculate points: base + speed bonus + streak bonus
    const speedBonus = Math.round((gameState.timeLeft / TIMER_DURATION) * 50);
    const streakBonus = gameState.streak * STREAK_BONUS;
    const points = POINTS_BASE + speedBonus + streakBonus;

    gameState.score += points;
    gameState.streak++;
    gameState.correctCount++;
    if (gameState.streak > gameState.bestStreak) gameState.bestStreak = gameState.streak;

    feedback.textContent = `+${points} pts! ${streakBonus > 0 ? "🔥 Streak x" + gameState.streak : "✨ Correct!"}`;
    feedback.className = "question-feedback correct-feedback show";

    // Score pop animation
    showScorePop(optionBtns[btnIndex], `+${points}`);

    // Update dot
    $$(".progress-dot")[gameState.currentIndex]?.classList.add("correct-dot");
  } else {
    optionBtns[btnIndex].classList.add("wrong");
    gameState.streak = 0;
    gameState.wrongCount++;

    feedback.textContent = `Wrong! The answer was: ${q.options[q.answer]}`;
    feedback.className = "question-feedback wrong-feedback show";

    $$(".progress-dot")[gameState.currentIndex]?.classList.add("wrong-dot");
  }

  // Update live displays
  $("#live-score").textContent = gameState.score;
  $("#live-streak").textContent = gameState.streak;

  // Auto advance after delay
  setTimeout(() => advanceQuestion(), 1500);
}

// ===== HANDLE TIMEOUT =====
function handleTimeout() {
  if (gameState.answered) return;
  gameState.answered = true;

  const q = gameState.questions[gameState.currentIndex];
  gameState.totalTimeUsed += TIMER_DURATION;
  gameState.skippedCount++;
  gameState.streak = 0;

  const optionBtns = $$(".option-btn");
  optionBtns.forEach((btn) => btn.classList.add("disabled"));

  // Show correct
  optionBtns.forEach((btn) => {
    if (parseInt(btn.dataset.origIndex) === q.answer) {
      btn.classList.add("correct");
    }
  });

  const feedback = $("#question-feedback");
  feedback.textContent = `⏰ Time's up! Answer: ${q.options[q.answer]}`;
  feedback.className = "question-feedback timeout-feedback show";

  $("#live-streak").textContent = "0";
  $$(".progress-dot")[gameState.currentIndex]?.classList.add("skipped-dot");

  setTimeout(() => advanceQuestion(), 1500);
}

// ===== ADVANCE QUESTION =====
function advanceQuestion() {
  gameState.currentIndex++;

  if (gameState.currentIndex >= gameState.questions.length) {
    endQuiz();
  } else {
    loadQuestion();
  }
}

// ===== END QUIZ =====
function endQuiz() {
  clearInterval(gameState.timerInterval);

  const total = gameState.questions.length;
  const pct = total > 0 ? (gameState.correctCount / total) * 100 : 0;
  const avgTime = total > 0 ? (gameState.totalTimeUsed / total).toFixed(1) : 0;

  // Title & emoji
  let emoji, title, subtitle;
  if (pct === 100) {
    emoji = "🏆"; title = "PERFECT!"; subtitle = "Absolute genius!";
  } else if (pct >= 80) {
    emoji = "🌟"; title = "Amazing!"; subtitle = "You really know your stuff!";
  } else if (pct >= 60) {
    emoji = "😎"; title = "Great Job!"; subtitle = "Well done, keep it up!";
  } else if (pct >= 40) {
    emoji = "🤔"; title = "Not Bad!"; subtitle = "Room for improvement though!";
  } else if (pct >= 20) {
    emoji = "📚"; title = "Keep Learning!"; subtitle = "Practice makes perfect!";
  } else {
    emoji = "💪"; title = "Don't Give Up!"; subtitle = "Try again, you'll do better!";
  }

  $("#result-emoji").textContent = emoji;
  $("#result-title").textContent = title;
  $("#result-subtitle").textContent = subtitle;
  $("#final-score").textContent = gameState.score;
  $("#stat-correct").textContent = gameState.correctCount;
  $("#stat-wrong").textContent = gameState.wrongCount;
  $("#stat-skipped").textContent = gameState.skippedCount;
  $("#stat-time").textContent = avgTime + "s";
  $("#best-streak").textContent = gameState.bestStreak;

  // Animate the score ring
  requestAnimationFrame(() => {
    const ring = $("#score-ring-fill");
    if (ring) {
      const circumference = 2 * Math.PI * 52; // ~326.7
      const offset = circumference - (circumference * pct) / 100;
      ring.style.strokeDashoffset = offset;
    }
  });

  // Add SVG gradient for ring (inject once)
  if (!document.getElementById("ring-gradient")) {
    const svg = document.querySelector(".score-ring-svg");
    if (svg) {
      const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
      defs.innerHTML = `
        <linearGradient id="ring-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#22d3ee"/>
          <stop offset="100%" stop-color="#7c3aed"/>
        </linearGradient>
      `;
      svg.prepend(defs);
    }
  }

  // Save to leaderboard
  saveToLeaderboard();

  // Show result
  showScreen("result");

  // Confetti for good scores
  if (pct >= 60) spawnConfetti();
}

// ===== SCORE POP ANIMATION =====
function showScorePop(element, text) {
  const pop = document.createElement("div");
  pop.className = "score-pop";
  pop.textContent = text;

  const rect = element.getBoundingClientRect();
  pop.style.left = rect.left + rect.width / 2 - 30 + "px";
  pop.style.top = rect.top - 10 + "px";

  document.body.appendChild(pop);
  setTimeout(() => pop.remove(), 800);
}

// ===== CONFETTI =====
function spawnConfetti() {
  const container = document.createElement("div");
  container.className = "confetti-container";
  document.body.appendChild(container);

  const colors = ["#7c3aed", "#22d3ee", "#f472b6", "#34d399", "#fbbf24", "#fb923c", "#f87171"];

  for (let i = 0; i < 60; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = (Math.random() * 2 + 1.5) + "s";
    piece.style.animationDelay = Math.random() * 0.8 + "s";
    piece.style.width = (Math.random() * 8 + 6) + "px";
    piece.style.height = (Math.random() * 8 + 6) + "px";
    piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
    container.appendChild(piece);
  }

  setTimeout(() => container.remove(), 4000);
}

// ===== LEADERBOARD (localStorage) =====
function getLeaderboard() {
  try {
    return JSON.parse(localStorage.getItem("quizverse_leaderboard") || "[]");
  } catch {
    return [];
  }
}

function saveToLeaderboard() {
  const lb = getLeaderboard();
  lb.push({
    name: gameState.username,
    score: gameState.score,
    correct: gameState.correctCount,
    total: gameState.questions.length,
    category: gameState.category,
    difficulty: gameState.difficulty,
    streak: gameState.bestStreak,
    date: new Date().toLocaleDateString(),
  });

  // Sort by score descending, keep top 50
  lb.sort((a, b) => b.score - a.score);
  localStorage.setItem("quizverse_leaderboard", JSON.stringify(lb.slice(0, 50)));
}

function renderLeaderboard() {
  const lb = getLeaderboard();
  const list = $("#leaderboard-list");
  const empty = $("#leaderboard-empty");

  list.innerHTML = "";

  if (lb.length === 0) {
    list.style.display = "none";
    empty.classList.add("show");
    return;
  }

  list.style.display = "flex";
  empty.classList.remove("show");

  // Show top 10
  lb.slice(0, 10).forEach((entry, i) => {
    const rank = i + 1;
    let rankClass = "other";
    let rankContent = rank;
    if (rank === 1) { rankClass = "gold"; rankContent = "🥇"; }
    else if (rank === 2) { rankClass = "silver"; rankContent = "🥈"; }
    else if (rank === 3) { rankClass = "bronze"; rankContent = "🥉"; }

    const div = document.createElement("div");
    div.className = "lb-entry";
    div.innerHTML = `
      <div class="lb-rank ${rankClass}">${rankContent}</div>
      <div class="lb-info">
        <div class="lb-name">${escapeHtml(entry.name)}</div>
        <div class="lb-details">${entry.correct}/${entry.total} correct · 🔥${entry.streak} streak · ${entry.date}</div>
      </div>
      <div class="lb-score">${entry.score}</div>
    `;
    list.appendChild(div);
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// ===== PARTICLE BACKGROUND =====
function initParticles() {
  const canvas = document.getElementById("particles-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let animId;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener("resize", resize);

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.4 + 0.1;
      this.hue = Math.random() > 0.5 ? 260 : 190; // purple or cyan
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
        this.reset();
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, 80%, 65%, ${this.opacity})`;
      ctx.fill();
    }
  }

  // Create particles
  const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(124, 58, 237, ${0.06 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    particles.forEach((p) => {
      p.update();
      p.draw();
    });

    animId = requestAnimationFrame(animate);
  }

  animate();
}
