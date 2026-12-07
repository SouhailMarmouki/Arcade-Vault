(() => {
  "use strict";

  const TRANSLATIONS = {
    en: {
      dir: "ltr",
      title: "Arcade Vault",
      subtitle: "Interactive Puzzle, Arcade, Racing & Platform Suite",
      diffLabel: "Difficulty",
      easy: "Easy",
      medium: "Medium",
      hard: "Hard",
      langLabel: "Lang",
      guest: "Guest",
      signedInPrefix: "Signed in: ",
      loginSignup: "Log In / Sign Up",
      signOut: "Sign Out",
      soundOn: "Sound: ON",
      soundOff: "Sound: OFF",
      eyebrow: "16 Built-In Mini-Games · Local Save",
      heroTitle: "Pick a game, chase high scores, and unlock higher levels.",
      heroDesc: "Switch difficulty anytime, filter by genre or favorites, and play smoothly on desktop or touch screens.",
      totalBest: "Total Best",
      gamesPlayed: "Games Played",
      favoritesLabel: "Favorites",
      surpriseMe: "Surprise Me",
      allGames: "All Games",
      catFavorites: "Favorites",
      catPuzzle: "Puzzle",
      catArcade: "Arcade",
      catRacing: "Racing",
      catPlatform: "Platform",
      searchPlaceholder: "Search games...",
      playNow: "Play Now",
      leaderboardEyebrow: "Local Hall of Fame",
      leaderboardTitle: "Leaderboard — Top Runs",
      allGamesOpt: "All Games",
      clearBoard: "Clear Board",
      colRank: "#",
      colGame: "Game",
      colMode: "Mode",
      colDiff: "Diff",
      colScore: "Score",
      backToMenu: "← All Games",
      scoreLabel: "Score",
      bestLabel: "Best",
      pauseBtn: "Pause",
      resumeBtn: "Resume",
      restartBtn: "Restart",
      howToPlayBtn: "How to Play",
      howToPlayHeading: "How to Play:",
      modeLabel: "Mode",
      modeStandard: "Standard",
      modeMarathon: "Marathon",
      modeInfinite: "Infinite",
      mode1v1: "1v1 Local",
      streakPrefix: "Streak: ",
      authModalTitle: "Account Access",
      tabLogin: "Log In",
      tabSignup: "Sign Up",
      usernameLabel: "Username",
      usernamePlaceholder: "e.g. player_one",
      passwordLabel: "Password / PIN",
      passwordPlaceholder: "At least 4 characters",
      cancelBtn: "Cancel"
    },
    ar: {
      dir: "rtl",
      title: "أركيد فولت",
      subtitle: "مجموعة ألعاب الألغاز والأركيد والسباق والمنصات",
      diffLabel: "الصعوبة",
      easy: "سهل",
      medium: "متوسط",
      hard: "صعب",
      langLabel: "اللغة",
      guest: "زائر",
      signedInPrefix: "تم الدخول: ",
      loginSignup: "دخول / إنشاء حساب",
      signOut: "خروج",
      soundOn: "الصوت: تشغيل",
      soundOff: "الصوت: إيقاف",
      eyebrow: "16 لعبة مصغّرة · حفظ محلي",
      heroTitle: "اختر لعبة، حقق أعلى النقاط، وافتح مراحل جديدة.",
      heroDesc: "غيّر مستوى الصعوبة في أي وقت، وصفّ حسب النوع أو المفضلة، والعب بسلاسة على الحاسوب أو اللمس.",
      totalBest: "أعلى مجموع",
      gamesPlayed: "مرات اللعب",
      favoritesLabel: "المفضلة",
      surpriseMe: "فاجئني",
      allGames: "كل الألعاب",
      catFavorites: "المفضلة",
      catPuzzle: "ألغاز",
      catArcade: "أركيد",
      catRacing: "سباق",
      catPlatform: "منصات",
      searchPlaceholder: "ابحث عن لعبة...",
      playNow: "العب الآن",
      leaderboardEyebrow: "لوحة الصدارة المحلية",
      leaderboardTitle: "المتصدرون — أفضل الجولات",
      allGamesOpt: "كل الألعاب",
      clearBoard: "مسح اللوحة",
      colRank: "#",
      colGame: "اللعبة",
      colMode: "الوضع",
      colDiff: "الصعوبة",
      colScore: "النقاط",
      backToMenu: "→ كل الألعاب",
      scoreLabel: "النقاط",
      bestLabel: "الأفضل",
      pauseBtn: "إيقاف مؤقت",
      resumeBtn: "استئناف",
      restartBtn: "إعادة",
      howToPlayBtn: "طريقة اللعب",
      howToPlayHeading: "طريقة اللعب:",
      modeLabel: "الوضع",
      modeStandard: "عادي",
      modeMarathon: "ماراثون",
      modeInfinite: "لانهائي",
      mode1v1: "لاعبان محلي",
      streakPrefix: "السلسلة: ",
      authModalTitle: "الدخول إلى الحساب",
      tabLogin: "تسجيل الدخول",
      tabSignup: "إنشاء حساب",
      usernameLabel: "اسم المستخدم",
      usernamePlaceholder: "مثال: player_one",
      passwordLabel: "كلمة المرور / الرمز",
      passwordPlaceholder: "4 أحرف على الأقل",
      cancelBtn: "إلغاء"
    },
    fr: {
      dir: "ltr",
      title: "Arcade Vault",
      subtitle: "Suite de Mini-Jeux : Réflexion, Arcade, Course & Plateforme",
      diffLabel: "Difficulté",
      easy: "Facile",
      medium: "Moyen",
      hard: "Difficile",
      langLabel: "Langue",
      guest: "Invité",
      signedInPrefix: "Connecté : ",
      loginSignup: "Connexion / Inscription",
      signOut: "Déconnexion",
      soundOn: "Son : ACTIVÉ",
      soundOff: "Son : DÉSACTIVÉ",
      eyebrow: "16 Mini-Jeux Intégrés · Sauvegarde Locale",
      heroTitle: "Choisissez un jeu, visez les records et débloquez des niveaux.",
      heroDesc: "Changez la difficulté à tout moment, filtrez par genre ou favoris et jouez au clavier ou au tactile.",
      totalBest: "Meilleur Total",
      gamesPlayed: "Parties Jouées",
      favoritesLabel: "Favoris",
      surpriseMe: "Surprends-moi",
      allGames: "Tous les Jeux",
      catFavorites: "Favoris",
      catPuzzle: "Réflexion",
      catArcade: "Arcade",
      catRacing: "Course",
      catPlatform: "Plateforme",
      searchPlaceholder: "Rechercher un jeu...",
      playNow: "Jouer",
      leaderboardEyebrow: "Classement Local",
      leaderboardTitle: "Classement — Meilleures Parties",
      allGamesOpt: "Tous les Jeux",
      clearBoard: "Effacer",
      colRank: "#",
      colGame: "Jeu",
      colMode: "Mode",
      colDiff: "Diff.",
      colScore: "Score",
      backToMenu: "← Tous les Jeux",
      scoreLabel: "Score",
      bestLabel: "Record",
      pauseBtn: "Pause",
      resumeBtn: "Reprendre",
      restartBtn: "Recommencer",
      howToPlayBtn: "Règles du Jeu",
      howToPlayHeading: "Règles du Jeu :",
      modeLabel: "Mode",
      modeStandard: "Standard",
      modeMarathon: "Marathon",
      modeInfinite: "Infini",
      mode1v1: "1v1 Local",
      streakPrefix: "Série : ",
      authModalTitle: "Accès au Compte",
      tabLogin: "Connexion",
      tabSignup: "Inscription",
      usernameLabel: "Nom d'utilisateur",
      usernamePlaceholder: "ex. player_one",
      passwordLabel: "Mot de passe / PIN",
      passwordPlaceholder: "Au moins 4 caractères",
      cancelBtn: "Annuler"
    }
  };

  const DIFFICULTY_SETTINGS = {
    easy: {
      label: "Easy",
      speedMultiplier: 0.78,
      aiSmartness: 0.25,
      spawnInterval: 1.45,
      livesBonus: 1,
      scoreMultiplier: 1,
      sudokuClues: 44,
      minesCount: 10
    },
    medium: {
      label: "Medium",
      speedMultiplier: 1.0,
      aiSmartness: 0.75,
      spawnInterval: 1.05,
      livesBonus: 0,
      scoreMultiplier: 1.5,
      sudokuClues: 34,
      minesCount: 14
    },
    hard: {
      label: "Hard",
      speedMultiplier: 1.32,
      aiSmartness: 1.0,
      spawnInterval: 0.75,
      livesBonus: 0,
      scoreMultiplier: 2.25,
      sudokuClues: 26,
      minesCount: 20
    }
  };

  class AccountManager {
    constructor(storageKey = "arcadeVaultAccounts_v1") {
      this.storageKey = storageKey;
      this.state = this._load();
    }

    _defaults() {
      return {
        currentUser: null,
        users: {}
      };
    }

    _load() {
      try {
        const raw = localStorage.getItem(this.storageKey);
        return raw ? { ...this._defaults(), ...JSON.parse(raw) } : this._defaults();
      } catch {
        return this._defaults();
      }
    }

    _save() {
      try {
        localStorage.setItem(this.storageKey, JSON.stringify(this.state));
      } catch {
        // Ignore storage errors
      }
    }

    getCurrentUser() {
      return this.state.currentUser;
    }

    signUp(username, password) {
      const cleanName = (username || "").trim();
      const cleanPass = String(password || "");
      if (cleanName.length < 2) {
        return { ok: false, error: "Username must be at least 2 characters." };
      }
      if (cleanPass.length < 4) {
        return { ok: false, error: "Password / PIN must be at least 4 characters." };
      }
      const key = cleanName.toLowerCase();
      if (this.state.users[key]) {
        return { ok: false, error: "That username is already taken. Try logging in." };
      }
      this.state.users[key] = {
        username: cleanName,
        password: cleanPass,
        createdAt: Date.now()
      };
      this.state.currentUser = cleanName;
      this._save();
      return { ok: true, username: cleanName };
    }

    logIn(username, password) {
      const cleanName = (username || "").trim();
      const cleanPass = String(password || "");
      const key = cleanName.toLowerCase();
      const acct = this.state.users[key];
      if (!acct || acct.password !== cleanPass) {
        return { ok: false, error: "Invalid username or password." };
      }
      this.state.currentUser = acct.username;
      this._save();
      return { ok: true, username: acct.username };
    }

    signOut() {
      this.state.currentUser = null;
      this._save();
    }
  }

  class ProgressStore {
    constructor(baseKey = "miniGamesHubComplete_v1", username = null) {
      this.baseKey = baseKey;
      this.username = username;
      this.key = username ? `${baseKey}__user_${username.toLowerCase()}` : baseKey;
      this.data = this._load();
    }

    setUser(username) {
      this.username = username;
      this.key = username ? `${this.baseKey}__user_${username.toLowerCase()}` : this.baseKey;
      this.data = this._load();
    }

    _defaults() {
      return {
        difficulty: "medium",
        soundEnabled: true,
        favorites: [],
        games: {},
        leaderboard: []
      };
    }

    _load() {
      try {
        const raw = localStorage.getItem(this.key);
        return raw ? { ...this._defaults(), ...JSON.parse(raw) } : this._defaults();
      } catch {
        return this._defaults();
      }
    }

    _save() {
      try {
        localStorage.setItem(this.key, JSON.stringify(this.data));
      } catch {
        // Ignore storage quota or private mode issues
      }
    }

    getStats(gameId) {
      if (!this.data.games[gameId]) {
        this.data.games[gameId] = {
          highScore: 0,
          played: 0,
          completed: 0,
          unlockedLevel: 1
        };
      }
      return this.data.games[gameId];
    }

    setDifficulty(level) {
      if (DIFFICULTY_SETTINGS[level]) {
        this.data.difficulty = level;
        this._save();
      }
    }

    toggleSound() {
      this.data.soundEnabled = !this.data.soundEnabled;
      this._save();
      return this.data.soundEnabled;
    }

    toggleFavorite(gameId) {
      const idx = this.data.favorites.indexOf(gameId);
      if (idx === -1) this.data.favorites.push(gameId);
      else this.data.favorites.splice(idx, 1);
      this._save();
      return this.data.favorites.includes(gameId);
    }

    recordStart(gameId) {
      this.getStats(gameId).played += 1;
      this._save();
    }

    recordResult(gameId, { score = 0, won = false, nextLevel = null, mode = "standard", difficulty = "medium", gameTitle = "", isFinal = false }) {
      const s = this.getStats(gameId);
      if (score > s.highScore) s.highScore = score;
      if (won) s.completed += 1;
      if (typeof nextLevel === "number" && nextLevel > s.unlockedLevel) {
        s.unlockedLevel = nextLevel;
      }
      if (isFinal && score > 0) {
        if (!Array.isArray(this.data.leaderboard)) this.data.leaderboard = [];
        this.data.leaderboard.push({
          gameId,
          gameTitle: gameTitle || gameId,
          mode,
          difficulty,
          score,
          at: Date.now()
        });
        this.data.leaderboard.sort((a, b) => b.score - a.score || b.at - a.at);
        this.data.leaderboard = this.data.leaderboard.slice(0, 60);
      }
      this._save();
      return s;
    }

    clearLeaderboard() {
      this.data.leaderboard = [];
      this._save();
    }
  }

  class SoundFX {
    constructor(store) {
      this.store = store;
      this.ctx = null;
    }

    _ensureCtx() {
      if (!this.store.data.soundEnabled) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) this.ctx = new AudioCtx();
      if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
      return this.ctx;
    }

    beep(freq = 440, duration = 0.09, type = "sine", slideTo = null, vol = 0.065) {
      const ctx = this._ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo && slideTo > 0) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
      }
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.01);
    }

    playNotes(notes = [], spacing = 0.075, type = "triangle", vol = 0.06) {
      const ctx = this._ensureCtx();
      if (!ctx || !notes.length) return;
      const start = ctx.currentTime;
      notes.forEach((freq, idx) => {
        const t = start + idx * spacing;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(vol, t);
        gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.15);
      });
    }

    jump() {
      this.beep(280, 0.14, "sine", 620, 0.075);
    }

    laser() {
      this.beep(920, 0.08, "sawtooth", 260, 0.045);
    }

    hit() {
      this.beep(190, 0.18, "sawtooth", 68, 0.085);
    }

    score(pts = 20) {
      const base = pts >= 50 ? 640 : 520;
      this.beep(base, 0.08, "triangle", base * 1.25, 0.06);
    }

    merge() {
      this.playNotes([440, 587.33], 0.055, "sine", 0.065);
    }

    stageClear() {
      this.playNotes([523.25, 659.25, 783.99, 1046.5], 0.075, "triangle", 0.07);
    }

    victory() {
      this.playNotes([523.25, 659.25, 783.99, 1046.5, 1318.5], 0.085, "triangle", 0.075);
    }

    gameOver() {
      this.playNotes([349.23, 311.13, 261.63, 196.0], 0.11, "sawtooth", 0.065);
    }
  }

  class BaseGame {
    constructor({ id, title, instructions, controlsConfig, store, sound, ui, mountEl }) {
      this.id = id;
      this.title = title;
      this.instructions = instructions;
      this.controlsConfig = controlsConfig || { pad: false, actionLabel: null };
      this.store = store;
      this.sound = sound;
      this.ui = ui;
      this.mountEl = mountEl;
      this.state = "idle";
      this.score = 0;
      this._rafId = null;
      this._timers = new Set();
      this._listeners = [];
    }

    diff() {
      return DIFFICULTY_SETTINGS[this.store.data.difficulty] || DIFFICULTY_SETTINGS.medium;
    }

    on(target, type, handler, opts) {
      target.addEventListener(type, handler, opts);
      this._listeners.push({ target, type, handler, opts });
    }

    clearListeners() {
      for (const l of this._listeners) {
        l.target.removeEventListener(l.type, l.handler, l.opts);
      }
      this._listeners = [];
    }

    setTimeoutSafe(fn, ms) {
      const id = window.setTimeout(() => {
        this._timers.delete(id);
        if (this.state !== "idle") fn();
      }, ms);
      this._timers.add(id);
      return id;
    }

    clearTimers() {
      for (const id of this._timers) window.clearTimeout(id);
      this._timers.clear();
    }

    startRAF(loopFn) {
      this.stopRAF();
      let last = performance.now();
      const tick = (now) => {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        if (this.state === "playing") {
          loopFn(dt, now);
        }
        if (this.state === "playing" || this.state === "paused") {
          this._rafId = requestAnimationFrame(tick);
        }
      };
      this._rafId = requestAnimationFrame(tick);
    }

    stopRAF() {
      if (this._rafId !== null) {
        cancelAnimationFrame(this._rafId);
        this._rafId = null;
      }
    }

    addPoints(pts, opts = {}) {
      if (this.state !== "playing" || pts <= 0) return;
      const gained = Math.round(pts * this.diff().scoreMultiplier);
      this.score += gained;
      this.ui.setScore(this.score);
      if (this.ui.spawnPopup) {
        this.ui.spawnPopup(`+${gained}`, opts.tone || "accent");
      }
    }

    isInfinite() {
      return Boolean(this.ui.getMode && this.ui.getMode() === "infinite");
    }

    isLocal1v1() {
      return Boolean(this.ui.isLocal1v1 && this.ui.isLocal1v1());
    }

    isMarathon() {
      const m = this.ui.getMode && this.ui.getMode();
      return m === "marathon" || m === "infinite";
    }

    startLevel() {
      const savedLv = this.store.getStats(this.id).unlockedLevel || 1;
      return Math.max(1, savedLv);
    }

    advanceLevel(nextLv, msg) {
      this.store.recordResult(this.id, { score: this.score, won: false, nextLevel: nextLv });
      this.sound.stageClear();
      this.ui.setExtraHud(msg);
      if (this.ui.spawnPopup) {
        this.ui.spawnPopup(`STAGE ${nextLv}`, "gold");
      }
    }

    start() {
      this.clearTimers();
      this.state = "playing";
      this.score = 0;
      this.ui.setScore(0);
      this.ui.setBest(this.store.getStats(this.id).highScore);
      this.ui.setExtraHud("");
      this.ui.hideOverlay();
      this.ui.configureTouch(this.controlsConfig);
      this.store.recordStart(this.id);
      this.onStart();
    }

    pause() {
      if (this.state !== "playing") return;
      this.state = "paused";
      this.ui.showOverlay("Paused", "Game paused. Click Resume whenever you are ready.", "Resume");
    }

    resume() {
      if (this.state !== "paused") return;
      this.state = "playing";
      this.ui.hideOverlay();
      this.onResume();
    }

    restart() {
      this.destroy();
      this.start();
    }

    finish({ won = false, message = "", nextLevel = null }) {
      if (this.state === "gameover" || this.state === "victory") return;
      this.state = won ? "victory" : "gameover";
      this.stopRAF();
      this.clearTimers();
      const currentMode = this.ui.getMode ? this.ui.getMode() : "standard";
      const stats = this.store.recordResult(this.id, {
        score: this.score,
        won,
        nextLevel,
        mode: currentMode,
        difficulty: this.store.data.difficulty,
        gameTitle: this.title,
        isFinal: true
      });
      this.ui.setBest(stats.highScore);
      if (won) this.sound.victory();
      else this.sound.gameOver();
      this.ui.showOverlay(
        won ? "Victory!" : "Game Over",
        `${message} Final Score: ${this.score}`,
        "Play Again"
      );
    }

    destroy() {
      this.state = "idle";
      this.stopRAF();
      this.clearTimers();
      this.clearListeners();
      if (this.mountEl) this.mountEl.innerHTML = "";
    }

    onStart() {}
    onResume() {}
    onTouchDir(_dir) {}
    onTouchAction() {}
  }

  function createCanvas(mountEl, width, height) {
    mountEl.innerHTML = "";
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    canvas.className = "game-canvas";
    mountEl.appendChild(canvas);
    return canvas;
  }

  /* =========================================================================
     1. PUZZLE: SUDOKU
     ========================================================================= */
  const BASE_SUDOKU = [
    [5,3,4,6,7,8,9,1,2],
    [6,7,2,1,9,5,3,4,8],
    [1,9,8,3,4,2,5,6,7],
    [8,5,9,7,6,1,4,2,3],
    [4,2,6,8,5,3,7,9,1],
    [7,1,3,9,2,4,8,5,6],
    [9,6,1,5,3,7,2,8,4],
    [2,8,7,4,1,9,6,3,5],
    [3,4,5,2,8,6,1,7,9]
  ];

  class SudokuGame extends BaseGame {
    constructor(deps) {
      super({
        ...deps,
        id: "sudoku",
        title: "Sudoku",
        instructions: "Select an empty cell and enter 1–9 (or Backspace/0 to clear). Every row, column, and 3x3 box must contain 1–9.",
        store: deps.store,
        sound: deps.sound,
        ui: deps.ui,
        mountEl: deps.mountEl
      });
      this.solution = [];
      this.board = [];
      this.fixed = [];
      this.selected = null;
      this.mistakes = 0;
    }

    onStart() {
      this.level = this.startLevel();
      this.mistakes = 0;
      this.selected = null;
      this.generatePuzzle();
      this.render();
      this.bindEvents();
      this.ui.setExtraHud(`Stage ${this.level} | Mistakes: 0`);
    }

    generatePuzzle() {
      const digits = [1,2,3,4,5,6,7,8,9];
      const perm = [...digits].sort(() => Math.random() - 0.5);
      const map = {};
      digits.forEach((d, idx) => { map[d] = perm[idx]; });
      this.solution = BASE_SUDOKU.map((row) => row.map((v) => map[v]));

      const clues = Math.max(22, this.diff().sudokuClues - (this.level - 1) * 2);
      const positions = Array.from({ length: 81 }, (_, i) => i).sort(() => Math.random() - 0.5);
      const keepSet = new Set(positions.slice(0, clues));

      this.board = Array.from({ length: 9 }, (_, r) =>
        Array.from({ length: 9 }, (_, c) => (keepSet.has(r * 9 + c) ? this.solution[r][c] : 0))
      );
      this.fixed = this.board.map((row) => row.map((v) => v !== 0));
    }

    isValidPlacement(r, c, val) {
      if (val === 0) return true;
      for (let i = 0; i < 9; i++) {
        if (i !== c && this.board[r][i] === val) return false;
        if (i !== r && this.board[i][c] === val) return false;
      }
      const br = Math.floor(r / 3) * 3;
      const bc = Math.floor(c / 3) * 3;
      for (let rr = br; rr < br + 3; rr++) {
        for (let cc = bc; cc < bc + 3; cc++) {
          if ((rr !== r || cc !== c) && this.board[rr][cc] === val) return false;
        }
      }
      return true;
    }

    setCellValue(val) {
      if (this.state !== "playing" || !this.selected) return;
      const { r, c } = this.selected;
      if (this.fixed[r][c]) return;

      const prev = this.board[r][c];
      this.board[r][c] = val;

      if (val !== 0) {
        if (this.solution[r][c] === val && this.isValidPlacement(r, c, val)) {
          if (prev !== val) this.addPoints(20);
          this.sound.beep(560, 0.07);
        } else {
          this.mistakes += 1;
          this.ui.setExtraHud(`Stage ${this.level} | Mistakes: ${this.mistakes}`);
          this.sound.beep(220, 0.12, "sawtooth");
        }
      }

      this.render();
      this.checkSolved();
    }

    checkSolved() {
      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
          if (this.board[r][c] !== this.solution[r][c]) return;
        }
      }
      this.addPoints(250);
      this.finish({ won: true, message: `Stage ${this.level} solved cleanly! Stage ${this.level + 1} unlocked!`, nextLevel: this.level + 1 });
    }

    bindEvents() {
      this.on(this.mountEl, "click", (e) => {
        if (this.state !== "playing") return;
        const cell = e.target.closest("[data-rc]");
        if (cell) {
          const [r, c] = cell.dataset.rc.split(",").map(Number);
          this.selected = { r, c };
          this.render();
          return;
        }
        const numBtn = e.target.closest("[data-num]");
        if (numBtn) {
          this.setCellValue(Number(numBtn.dataset.num));
        }
      });

      this.on(window, "keydown", (e) => {
        if (this.state !== "playing" || !this.selected) return;
        if (e.key >= "1" && e.key <= "9") {
          this.setCellValue(Number(e.key));
        } else if (e.key === "Backspace" || e.key === "Delete" || e.key === "0") {
          this.setCellValue(0);
        }
      });
    }

    render() {
      let cellsHtml = "";
      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
          const v = this.board[r][c];
          const isFixed = this.fixed[r][c];
          const isSel = this.selected && this.selected.r === r && this.selected.c === c;
          const invalid = v !== 0 && !this.isValidPlacement(r, c, v);
          const classes = ["sudoku-cell"];
          if (isFixed) classes.push("fixed");
          if (isSel) classes.push("selected");
          if (invalid) classes.push("invalid");
          if (c === 2 || c === 5) classes.push("b-right");
          if (r === 2 || r === 5) classes.push("b-bottom");
          cellsHtml += `<button type="button" class="${classes.join(" ")}" data-rc="${r},${c}">${v || ""}</button>`;
        }
      }

      const padHtml = [1,2,3,4,5,6,7,8,9]
        .map((n) => `<button type="button" data-num="${n}">${n}</button>`)
        .join("") + `<button type="button" data-num="0">Clear</button>`;

      this.mountEl.innerHTML = `
        <div class="sudoku-wrap">
          <div class="sudoku-grid">${cellsHtml}</div>
          <div class="numpad">${padHtml}</div>
        </div>
      `;
    }
  }

  /* =========================================================================
     2. PUZZLE: MEMORY CARDS
     ========================================================================= */
  class MemoryCardsGame extends BaseGame {
    constructor(deps) {
      super({
        ...deps,
        id: "memory-cards",
        title: "Memory Cards",
        instructions: "Click two cards to reveal their symbols. Match all pairs before running out of attempts."
      });
      this.allSymbols = ["🚀", "🎯", "💎", "🔥", "⚡", "🍀", "🎸", "👑", "🛸", "🐉", "🌟", "🎲"];
      this.cards = [];
      this.flipped = [];
      this.attempts = 0;
      this.maxAttempts = 24;
      this.locked = false;
      this.level = 1;
    }

    onStart() {
      this.level = this.startLevel();
      this.setupStage(this.level);

      this.on(this.mountEl, "click", (e) => {
        if (this.state !== "playing" || this.locked) return;
        const btn = e.target.closest("[data-card]");
        if (!btn) return;
        this.flipCard(Number(btn.dataset.card));
      });
    }

    setupStage(lvl) {
      const pairCount = Math.min(12, 6 + (lvl - 1) * 2);
      const activeSyms = this.allSymbols.slice(0, pairCount);
      const mult = { easy: 2.3, medium: 1.8, hard: 1.4 }[this.store.data.difficulty] || 1.8;
      this.maxAttempts = Math.round(pairCount * mult);
      this.attempts = 0;
      this.flipped = [];
      this.locked = false;

      this.cards = [...activeSyms, ...activeSyms]
        .sort(() => Math.random() - 0.5)
        .map((sym, idx) => ({ id: idx, sym, matched: false }));
      this.ui.setExtraHud(`Stage ${lvl} | Attempts: 0/${this.maxAttempts}`);
      this.render();
    }

    flipCard(idx) {
      const card = this.cards[idx];
      if (!card || card.matched || this.flipped.includes(idx)) return;

      this.flipped.push(idx);
      this.sound.beep(500, 0.06);
      this.render();

      if (this.flipped.length === 2) {
        this.attempts += 1;
        this.ui.setExtraHud(`Stage ${this.level} | Attempts: ${this.attempts}/${this.maxAttempts}`);
        const [a, b] = this.flipped;
        if (this.cards[a].sym === this.cards[b].sym) {
          this.cards[a].matched = true;
          this.cards[b].matched = true;
          this.flipped = [];
          this.addPoints(50);
          this.sound.beep(700, 0.1, "triangle");
          this.render();

          if (this.cards.every((c) => c.matched)) {
            const bonus = Math.max(0, (this.maxAttempts - this.attempts) * 15);
            this.addPoints(bonus);
            if (this.level < 4 || this.isMarathon()) {
              this.level += 1;
              this.advanceLevel(this.level, `Stage ${this.level} unlocked!`);
              this.locked = true;
              this.setTimeoutSafe(() => this.setupStage(this.level), 650);
            } else {
              this.finish({ won: true, message: `Cleared all 4 Memory stages!`, nextLevel: this.level + 1 });
            }
          }
        } else {
          this.locked = true;
          this.setTimeoutSafe(() => {
            this.flipped = [];
            this.locked = false;
            this.render();
            if (this.attempts >= this.maxAttempts) {
              this.finish({ won: false, message: "Out of attempts!" });
            }
          }, 650);
        }
      }
    }

    render() {
      this.mountEl.innerHTML = `<div class="memory-grid">${this.cards
        .map((c, idx) => {
          const isRev = c.matched || this.flipped.includes(idx);
          const cls = ["memory-card"];
          if (isRev) cls.push("revealed");
          if (c.matched) cls.push("matched");
          return `<button type="button" class="${cls.join(" ")}" data-card="${idx}" ${
            c.matched ? "disabled" : ""
          }>${isRev ? c.sym : "?"}</button>`;
        })
        .join("")}</div>`;
    }
  }

  /* =========================================================================
     3. PUZZLE: TIC-TAC-TOE
     ========================================================================= */
  const TTT_LINES = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  class TicTacToeGame extends BaseGame {
    constructor(deps) {
      super({
        ...deps,
        id: "tic-tac-toe",
        title: "Tic-Tac-Toe",
        instructions: "Click any empty cell to place X. Get 3 in a row to win; AI adapts to difficulty."
      });
      this.board = Array(9).fill(null);
      this.human = "X";
      this.ai = "O";
    }

    onStart() {
      this.round = 1;
      this.maxRounds = this.isMarathon() ? 99 : 5;
      this.wins = 0;
      this.losses = 0;
      this.p1Wins = 0;
      this.p2Wins = 0;
      this.currentTurn = this.human;
      this.board = Array(9).fill(null);
      this.updateTttHud();
      this.render();
      this.on(this.mountEl, "click", (e) => {
        const cell = e.target.closest("[data-cell]");
        if (!cell || this.state !== "playing") return;
        this.makeMove(Number(cell.dataset.cell));
      });
    }

    updateTttHud() {
      const cap = this.isMarathon() ? "∞" : this.maxRounds;
      if (this.isLocal1v1()) {
        this.ui.setExtraHud(`1v1 R${this.round}/${cap} | Turn: ${this.currentTurn} | X:${this.p1Wins} O:${this.p2Wins}`);
      } else {
        this.ui.setExtraHud(`Round ${this.round}/${cap} | W:${this.wins} L:${this.losses}`);
      }
    }

    makeMove(idx) {
      if (idx < 0 || idx > 8 || this.board[idx] !== null) return;

      if (this.isLocal1v1()) {
        const mark = this.currentTurn;
        this.board[idx] = mark;
        this.sound.beep(mark === "X" ? 560 : 420, 0.07, mark === "X" ? "sine" : "triangle");
        const res = this.checkOutcome(this.board);
        if (res) {
          this.render();
          return this.resolve(res);
        }
        this.currentTurn = mark === "X" ? "O" : "X";
        this.updateTttHud();
        this.render();
        return;
      }

      this.board[idx] = this.human;
      this.sound.beep(520, 0.07);
      this.render();

      const res1 = this.checkOutcome(this.board);
      if (res1) return this.resolve(res1);

      const aiIdx = this.chooseAiMove();
      if (aiIdx !== -1) {
        this.board[aiIdx] = this.ai;
        this.sound.beep(330, 0.07, "triangle");
        this.render();
        const res2 = this.checkOutcome(this.board);
        if (res2) return this.resolve(res2);
      }
    }

    chooseAiMove() {
      const empty = this.board.map((v, i) => (v === null ? i : -1)).filter((i) => i !== -1);
      if (!empty.length) return -1;
      if (Math.random() > this.diff().aiSmartness) {
        return empty[Math.floor(Math.random() * empty.length)];
      }
      for (const i of empty) {
        const copy = [...this.board];
        copy[i] = this.ai;
        if (this.checkOutcome(copy)?.winner === this.ai) return i;
      }
      for (const i of empty) {
        const copy = [...this.board];
        copy[i] = this.human;
        if (this.checkOutcome(copy)?.winner === this.human) return i;
      }
      if (this.board[4] === null) return 4;
      const corners = [0, 2, 6, 8].filter((i) => this.board[i] === null);
      if (corners.length) return corners[Math.floor(Math.random() * corners.length)];
      return empty[Math.floor(Math.random() * empty.length)];
    }

    checkOutcome(b) {
      for (const line of TTT_LINES) {
        const [a, c, d] = line;
        if (b[a] && b[a] === b[c] && b[a] === b[d]) return { winner: b[a], line };
      }
      if (b.every((v) => v !== null)) return { winner: "draw", line: [] };
      return null;
    }

    resolve({ winner, line }) {
      line.forEach((i) => {
        const el = this.mountEl.querySelector(`[data-cell="${i}"]`);
        if (el) el.classList.add("is-winning-cell");
      });
      if (this.isLocal1v1()) {
        if (winner === "X") {
          this.p1Wins += 1;
          this.addPoints(100);
          this.sound.beep(660, 0.1, "triangle");
        } else if (winner === "O") {
          this.p2Wins += 1;
          this.addPoints(100);
          this.sound.beep(540, 0.1, "triangle");
        } else {
          this.addPoints(30);
        }

        if (!this.isMarathon() && this.round >= this.maxRounds) {
          const champ = this.p1Wins === this.p2Wins ? "Tie Series!" : (this.p1Wins > this.p2Wins ? "Player X Wins!" : "Player O Wins!");
          return this.finish({
            won: this.p1Wins >= this.p2Wins,
            message: `${champ} (${this.p1Wins} - ${this.p2Wins})`,
            nextLevel: this.startLevel() + 1
          });
        }

        this.round += 1;
        this.currentTurn = this.round % 2 === 1 ? "X" : "O";
        this.updateTttHud();
        this.setTimeoutSafe(() => {
          this.board = Array(9).fill(null);
          this.render();
        }, 650);
        return;
      }

      if (winner === this.human) {
        this.wins += 1;
        this.addPoints(100);
        this.sound.beep(660, 0.1, "triangle");
      } else if (winner === this.ai) {
        this.losses += 1;
        this.sound.beep(220, 0.12, "sawtooth");
      } else {
        this.addPoints(30);
      }

      if (!this.isMarathon() && this.round >= this.maxRounds) {
        const seriesWon = this.wins >= this.losses;
        return this.finish({
          won: seriesWon,
          message: `Series finished (${this.wins}W - ${this.losses}L)!`,
          nextLevel: seriesWon ? this.startLevel() + 1 : null
        });
      }

      this.round += 1;
      this.updateTttHud();
      this.setTimeoutSafe(() => {
        this.board = Array(9).fill(null);
        this.render();
      }, 650);
    }

    render() {
      this.mountEl.innerHTML = `<div class="ttt-board">${this.board
        .map(
          (v, i) =>
            `<button type="button" class="ttt-cell" data-cell="${i}" ${
              v !== null || this.state !== "playing" ? "disabled" : ""
            }>${v ?? ""}</button>`
        )
        .join("")}</div>`;
    }
  }

  /* =========================================================================
     4. PUZZLE: 2048
     ========================================================================= */
  class Game2048 extends BaseGame {
    constructor(deps) {
      super({
        ...deps,
        id: "game-2048",
        title: "2048",
        instructions: "Use Arrow keys, WASD, or touch buttons to slide and merge identical tiles up to 2048.",
        controlsConfig: { pad: true }
      });
      this.grid = [];
      this.won = false;
    }

    onStart() {
      this.won = false;
      this.stage = 1;
      this.milestones = [256, 512, 1024, 2048, 4096];
      this.grid = Array.from({ length: 4 }, () => Array(4).fill(0));
      this.spawn();
      this.spawn();
      this.ui.setExtraHud(`Stage ${this.stage}/5 | Goal: ${this.milestones[0]}`);
      this.render();

      this.on(window, "keydown", (e) => {
        if (this.state !== "playing") return;
        const map = {
          ArrowLeft: "left", KeyA: "left",
          ArrowRight: "right", KeyD: "right",
          ArrowUp: "up", KeyW: "up",
          ArrowDown: "down", KeyS: "down"
        };
        const dir = map[e.code];
        if (!dir) return;
        e.preventDefault();
        this.move(dir);
      });
    }

    onTouchDir(dir) {
      if (this.state === "playing") this.move(dir);
    }

    spawn() {
      const empty = [];
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (this.grid[r][c] === 0) empty.push([r, c]);
        }
      }
      if (!empty.length) return;
      const [r, c] = empty[Math.floor(Math.random() * empty.length)];
      this.grid[r][c] = Math.random() < 0.9 ? 2 : 4;
    }

    slide(line) {
      const nz = line.filter((x) => x !== 0);
      const out = [];
      let gained = 0;
      for (let i = 0; i < nz.length; i++) {
        if (nz[i] === nz[i + 1]) {
          const val = nz[i] * 2;
          out.push(val);
          gained += val;
          const goal = this.milestones[Math.min(this.stage - 1, this.milestones.length - 1)]; if (val >= goal) { if (this.stage < this.milestones.length) { this.stage += 1; this.addPoints(150); this.advanceLevel(this.stage, `Stage ${this.stage}/5 | Goal: ${this.milestones[this.stage - 1]}`); } else { this.won = true; } }
          i++;
        } else {
          out.push(nz[i]);
        }
      }
      while (out.length < 4) out.push(0);
      return { out, gained };
    }

    move(dir) {
      let moved = false;
      let totalGain = 0;
      const next = this.grid.map((row) => [...row]);

      if (dir === "left" || dir === "right") {
        for (let r = 0; r < 4; r++) {
          const src = dir === "right" ? [...next[r]].reverse() : next[r];
          const { out, gained } = this.slide(src);
          const fin = dir === "right" ? out.reverse() : out;
          if (fin.some((v, idx) => v !== next[r][idx])) moved = true;
          next[r] = fin;
          totalGain += gained;
        }
      } else {
        for (let c = 0; c < 4; c++) {
          const col = [next[0][c], next[1][c], next[2][c], next[3][c]];
          const src = dir === "down" ? [...col].reverse() : col;
          const { out, gained } = this.slide(src);
          const fin = dir === "down" ? out.reverse() : out;
          for (let r = 0; r < 4; r++) {
            if (fin[r] !== next[r][c]) moved = true;
            next[r][c] = fin[r];
          }
          totalGain += gained;
        }
      }

      if (!moved) return;
      this.grid = next;
      if (totalGain > 0) this.addPoints(totalGain);
      this.sound.beep(totalGain > 0 ? 580 : 420, 0.06);
      this.spawn();
      this.render();

      if (this.won) return this.finish({ won: true, message: "You reached 2048!" });
      if (!this.hasMoves()) this.finish({ won: false, message: "No legal moves left!" });
    }

    hasMoves() {
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (this.grid[r][c] === 0) return true;
          if (c < 3 && this.grid[r][c] === this.grid[r][c + 1]) return true;
          if (r < 3 && this.grid[r][c] === this.grid[r + 1][c]) return true;
        }
      }
      return false;
    }

    render() {
      this.mountEl.innerHTML = `<div class="g2048-board">${this.grid
        .flat()
        .map((v) => `<div class="g2048-tile" data-val="${v}">${v || ""}</div>`)
        .join("")}</div>`;
    }
  }

  /* =========================================================================
     5. PUZZLE: MINESWEEPER
     ========================================================================= */
  class MinesweeperGame extends BaseGame {
    constructor(deps) {
      super({
        ...deps,
        id: "minesweeper",
        title: "Minesweeper",
        instructions: "Click cells to reveal hints. Toggle Flag mode (or right-click) to mark mines without detonating them."
      });
      this.rows = 8;
      this.cols = 8;
      this.mines = 10;
      this.grid = [];
      this.flagMode = false;
    }

    onStart() {
      this.stage = this.startLevel();
      this.setupStage(this.stage);

      this.on(this.mountEl, "click", (e) => {
        if (this.state !== "playing") return;
        if (e.target.closest("#toggleFlagBtn")) {
          this.flagMode = !this.flagMode;
          this.render();
          return;
        }
        const cell = e.target.closest("[data-rc]");
        if (!cell) return;
        const [r, c] = cell.dataset.rc.split(",").map(Number);
        if (this.flagMode) this.toggleFlag(r, c);
        else this.reveal(r, c);
      });

      this.on(this.mountEl, "contextmenu", (e) => {
        const cell = e.target.closest("[data-rc]");
        if (!cell || this.state !== "playing") return;
        e.preventDefault();
        const [r, c] = cell.dataset.rc.split(",").map(Number);
        this.toggleFlag(r, c);
      });
    }

    setupStage(st) {
      this.rows = Math.min(11, 7 + st);
      this.cols = Math.min(11, 7 + st);
      this.mines = this.diff().minesCount + (st - 1) * 3;
      this.flagMode = false;
      this.initBoard();
      this.render();
      this.updateHud();
    }

    initBoard() {
      this.grid = Array.from({ length: this.rows }, () =>
        Array.from({ length: this.cols }, () => ({
          mine: false,
          open: false,
          flagged: false,
          adj: 0
        }))
      );

      let placed = 0;
      while (placed < this.mines) {
        const r = Math.floor(Math.random() * this.rows);
        const c = Math.floor(Math.random() * this.cols);
        if (!this.grid[r][c].mine) {
          this.grid[r][c].mine = true;
          placed++;
        }
      }

      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          if (this.grid[r][c].mine) continue;
          let count = 0;
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              const nr = r + dr;
              const nc = c + dc;
              if (nr >= 0 && nr < this.rows && nc >= 0 && nc < this.cols && this.grid[nr][nc].mine) {
                count++;
              }
            }
          }
          this.grid[r][c].adj = count;
        }
      }
    }

    toggleFlag(r, c) {
      const cell = this.grid[r][c];
      if (cell.open) return;
      cell.flagged = !cell.flagged;
      this.sound.beep(460, 0.05);
      this.render();
      this.updateHud();
    }

    reveal(r, c) {
      const cell = this.grid[r][c];
      if (cell.open || cell.flagged) return;
      cell.open = true;

      if (cell.mine) {
        this.revealAllMines();
        this.render();
        return this.finish({ won: false, message: "You hit a mine!" });
      }

      this.addPoints(15);
      this.sound.beep(550, 0.05);

      if (cell.adj === 0) {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < this.rows && nc >= 0 && nc < this.cols) {
              if (!this.grid[nr][nc].open && !this.grid[nr][nc].mine) {
                this.reveal(nr, nc);
              }
            }
          }
        }
      }

      this.render();
      if (this.checkWin()) {
        this.addPoints(150 * this.stage);
        if (this.stage < 4 || this.isMarathon()) {
          this.stage += 1;
          this.advanceLevel(this.stage, `Stage ${this.stage} unlocked!`);
          this.setTimeoutSafe(() => this.setupStage(this.stage), 650);
        } else {
          this.finish({ won: true, message: "Cleared all 4 Minesweeper stages!", nextLevel: this.stage + 1 });
        }
      }
    }

    revealAllMines() {
      for (const row of this.grid) {
        for (const cell of row) {
          if (cell.mine) cell.open = true;
        }
      }
    }

    checkWin() {
      for (const row of this.grid) {
        for (const cell of row) {
          if (!cell.mine && !cell.open) return false;
        }
      }
      return true;
    }

    updateHud() {
      let flags = 0;
      for (const row of this.grid) for (const cell of row) if (cell.flagged) flags++;
      this.ui.setExtraHud(`Stage ${this.stage} | Mines: ${this.mines} | Flags: ${flags}`);
    }

    render() {
      let cells = "";
      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          const cell = this.grid[r][c];
          const cls = ["ms-cell"];
          let txt = "";
          if (cell.open) {
            cls.push("open");
            if (cell.mine) {
              cls.push("mine");
              txt = "💣";
            } else if (cell.adj > 0) {
              txt = String(cell.adj);
            }
          } else if (cell.flagged) {
            cls.push("flagged");
            txt = "🚩";
          }
          cells += `<button type="button" class="${cls.join(" ")}" data-rc="${r},${c}">${txt}</button>`;
        }
      }

      this.mountEl.innerHTML = `
        <div class="ms-toolbar">
          <button type="button" id="toggleFlagBtn">${
            this.flagMode ? "Mode: Flag (ON)" : "Mode: Reveal (Flag OFF)"
          }</button>
        </div>
        <div class="ms-grid" style="grid-template-columns: repeat(${this.cols}, auto);">${cells}</div>
      `;
    }
  }

  /* =========================================================================
     6. ARCADE: SNAKE
     ========================================================================= */
  class SnakeGame extends BaseGame {
    constructor(deps) {
      super({
        ...deps,
        id: "snake",
        title: "Snake",
        instructions: "Use Arrow keys, WASD, or touch pad to steer. Eat food to grow; avoid walls and your tail.",
        controlsConfig: { pad: true }
      });
      this.size = 20;
      this.cell = 20;
      this.snake = [];
      this.dir = { x: 1, y: 0 };
      this.nextDir = { x: 1, y: 0 };
      this.food = { x: 10, y: 10 };
      this.moveAccum = 0;
    }

    onStart() {
      const canvas = createCanvas(this.mountEl, this.size * this.cell, this.size * this.cell);
      this.ctx = canvas.getContext("2d");
      this.stage = 1;
      this.eatenInStage = 0;
      this.targetPerStage = 6;
      this.walls = [];
      this.loadSnakeStage(1);

      this.on(window, "keydown", (e) => {
        if (this.state !== "playing") return;
        const map = {
          ArrowUp: { x: 0, y: -1 }, KeyW: { x: 0, y: -1 },
          ArrowDown: { x: 0, y: 1 }, KeyS: { x: 0, y: 1 },
          ArrowLeft: { x: -1, y: 0 }, KeyA: { x: -1, y: 0 },
          ArrowRight: { x: 1, y: 0 }, KeyD: { x: 1, y: 0 }
        };
        const d = map[e.code];
        if (!d) return;
        e.preventDefault();
        this.queueDir(d);
      });

      this.startRAF((dt) => this.update(dt));
    }

    onTouchDir(dirName) {
      const map = {
        up: { x: 0, y: -1 },
        down: { x: 0, y: 1 },
        left: { x: -1, y: 0 },
        right: { x: 1, y: 0 }
      };
      if (map[dirName] && this.state === "playing") this.queueDir(map[dirName]);
    }

    queueDir(d) {
      if (d.x === -this.dir.x && d.y === -this.dir.y) return;
      this.nextDir = d;
    }

    loadSnakeStage(st) {
      this.stage = st;
      this.eatenInStage = 0;
      this.snake = [{ x: 5, y: 10 }, { x: 4, y: 10 }, { x: 3, y: 10 }];
      this.dir = { x: 1, y: 0 };
      this.nextDir = { x: 1, y: 0 };
      this.moveAccum = 0;
      this.walls = [];
      if (st >= 2) {
        for (let x = 6; x <= 13; x++) this.walls.push({ x, y: 5 });
      }
      if (st >= 3) {
        for (let x = 6; x <= 13; x++) this.walls.push({ x, y: 14 });
      }
      if (st >= 4) {
        for (let y = 7; y <= 12; y++) {
          this.walls.push({ x: 3, y });
          this.walls.push({ x: 16, y });
        }
      }
      this.ui.setExtraHud(`Stage ${this.stage} | Food: 0/${this.targetPerStage}`);
      this.placeFood();
      this.draw();
    }

    placeFood() {
      const occupied = new Set([...this.snake, ...this.walls].map((s) => `${s.x},${s.y}`));
      const free = [];
      for (let x = 0; x < this.size; x++) {
        for (let y = 0; y < this.size; y++) {
          if (!occupied.has(`${x},${y}`)) free.push({ x, y });
        }
      }
      if (!free.length) {
        this.addPoints(300);
        return this.finish({ won: true, message: "You filled the entire board!" });
      }
      this.food = free[Math.floor(Math.random() * free.length)];
    }

    update(dt) {
      const speedGrowth = Math.min(0.06, this.score * 0.00015);
      const stepTime = Math.max(0.065, (0.15 - speedGrowth) / this.diff().speedMultiplier);
      this.moveAccum += dt;
      if (this.moveAccum < stepTime) return;
      this.moveAccum -= stepTime;

      this.dir = this.nextDir;
      const head = { x: this.snake[0].x + this.dir.x, y: this.snake[0].y + this.dir.y };

      if (head.x < 0 || head.x >= this.size || head.y < 0 || head.y >= this.size) {
        return this.finish({ won: false, message: "Crashed into the wall!" });
      }
      if (this.snake.some((seg) => seg.x === head.x && seg.y === head.y) || this.walls.some((w) => w.x === head.x && w.y === head.y)) {
        return this.finish({ won: false, message: "Crashed into an obstacle!" });
      }

      this.snake.unshift(head);
      if (head.x === this.food.x && head.y === this.food.y) {
        this.addPoints(20);
        this.eatenInStage += 1;
        this.sound.beep(620, 0.07, "triangle");
        if (this.eatenInStage >= this.targetPerStage) {
          this.addPoints(100);
          if (this.stage < 5 || this.isMarathon()) {
            this.advanceLevel(this.stage + 1, `Stage ${this.stage + 1}!`);
            this.loadSnakeStage(this.stage + 1);
            return;
          } else {
            return this.finish({ won: true, message: "Cleared all 5 Snake stages!", nextLevel: this.stage + 1 });
          }
        }
        this.ui.setExtraHud(`Stage ${this.stage} | Food: ${this.eatenInStage}/${this.targetPerStage}`);
        this.placeFood();
      } else {
        this.snake.pop();
      }
      this.draw();
    }

    draw() {
      const ctx = this.ctx;
      const wPx = this.size * this.cell;
      const hPx = this.size * this.cell;
      const grad = ctx.createLinearGradient(0, 0, 0, hPx);
      grad.addColorStop(0, "#050d1e");
      grad.addColorStop(1, "#020617");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, wPx, hPx);

      // Subtle arena grid dots
      ctx.fillStyle = "rgba(148, 163, 184, 0.08)";
      for (let gx = 0; gx < this.size; gx++) {
        for (let gy = 0; gy < this.size; gy++) {
          ctx.fillRect((gx + 0.5) * this.cell - 1, (gy + 0.5) * this.cell - 1, 2, 2);
        }
      }

      // Obstacles with beveled look
      for (const w of this.walls) {
        ctx.fillStyle = "#334155";
        ctx.beginPath();
        ctx.roundRect(w.x * this.cell + 1.5, w.y * this.cell + 1.5, this.cell - 3, this.cell - 3, 5);
        ctx.fill();
        ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
        ctx.stroke();
      }

      // Pulsing food orb with glow
      const pulse = 0.85 + Math.sin(performance.now() * 0.008) * 0.15;
      const fx = (this.food.x + 0.5) * this.cell;
      const fy = (this.food.y + 0.5) * this.cell;
      ctx.save();
      ctx.shadowColor = "#f43f5e";
      ctx.shadowBlur = 12;
      ctx.fillStyle = "#fb7185";
      ctx.beginPath();
      ctx.arc(fx, fy, this.cell * 0.36 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Snake body & head with eyes
      this.snake.forEach((seg, idx) => {
        const ratio = 1 - idx / Math.max(this.snake.length + 2, 6);
        ctx.fillStyle = idx === 0 ? "#4ade80" : `rgba(34, 197, 94, ${Math.max(0.45, ratio)})`;
        ctx.beginPath();
        ctx.roundRect(seg.x * this.cell + 1.5, seg.y * this.cell + 1.5, this.cell - 3, this.cell - 3, idx === 0 ? 7 : 5);
        ctx.fill();

        if (idx === 0) {
          ctx.fillStyle = "#052e16";
          const cx = (seg.x + 0.5) * this.cell;
          const cy = (seg.y + 0.5) * this.cell;
          const ex = this.dir.x * 4;
          const ey = this.dir.y * 4;
          const px = -this.dir.y * 3.5;
          const py = this.dir.x * 3.5;
          ctx.beginPath();
          ctx.arc(cx + ex + px, cy + ey + py, 2.2, 0, Math.PI * 2);
          ctx.arc(cx + ex - px, cy + ey - py, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }
  }

  /* =========================================================================
     7. ARCADE: FLAPPY BIRD
     ========================================================================= */
  class FlappyBirdGame extends BaseGame {
    constructor(deps) {
      super({
        ...deps,
        id: "flappy-bird",
        title: "Flappy Bird",
        instructions: "Press Space, Up/W, click the canvas, or tap Flap to stay airborne and fly between pipes.",
        controlsConfig: { pad: false, actionLabel: "Flap" }
      });
      this.w = 380;
      this.h = 460;
      this.birdY = 200;
      this.vy = 0;
      this.pipes = [];
      this.spawnTimer = 0;
      this.targetScore = 60;
    }

    onStart() {
      const canvas = createCanvas(this.mountEl, this.w, this.h);
      this.ctx = canvas.getContext("2d");
      this.birdY = this.h * 0.42;
      this.vy = 0;
      this.pipes = [];
      this.spawnTimer = 0;
      this.stage = 1;
      this.pipesPassed = 0;
      this.ui.setExtraHud("Stage 1/5 | Pipes: 0/5");
      this.draw();

      const flap = () => {
        if (this.state === "playing") {
          this.vy = -295;
          this.sound.jump();
        }
      };

      this.on(window, "keydown", (e) => {
        if (["Space", "ArrowUp", "KeyW"].includes(e.code) && this.state === "playing") {
          e.preventDefault();
          flap();
        }
      });
      this.on(canvas, "pointerdown", flap);
      this._flap = flap;

      this.startRAF((dt) => this.update(dt));
    }

    onTouchAction() {
      if (this._flap) this._flap();
    }

    spawnPipe() {
      const gap = Math.max(96, 134 - (this.stage - 1) * 8);
      const margin = 55;
      const topHeight = margin + Math.random() * (this.h - gap - margin * 2);
      this.pipes.push({
        x: this.w,
        w: 48,
        top: topHeight,
        bottomY: topHeight + gap,
        scored: false
      });
    }

    update(dt) {
      const mult = this.diff().speedMultiplier;
      const gravity = 820;
      const pipeSpeed = (150 + (this.stage - 1) * 18) * mult;

      this.vy += gravity * dt;
      this.birdY += this.vy * dt;

      if (this.birdY < 12) {
        this.birdY = 12;
        this.vy = 0;
      }
      if (this.birdY + 12 >= this.h) {
        this.draw();
        return this.finish({ won: false, message: "Hit the ground!" });
      }

      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) {
        this.spawnPipe();
        this.spawnTimer = 1.55 / mult;
      }

      const birdX = 85;
      const birdR = 12;

      for (const p of this.pipes) {
        p.x -= pipeSpeed * dt;

        const hitX = birdX + birdR > p.x && birdX - birdR < p.x + p.w;
        if (hitX && (this.birdY - birdR < p.top || this.birdY + birdR > p.bottomY)) {
          this.draw();
          return this.finish({ won: false, message: "Crashed into a pipe!" });
        }

        if (!p.scored && p.x + p.w < birdX) {
          p.scored = true;
          this.pipesPassed += 1;
          this.addPoints(20);
          this.sound.beep(680, 0.06, "triangle");
          const newStage = Math.floor(this.pipesPassed / 5) + 1;
          if (newStage > this.stage) {
            this.stage = newStage;
            this.addPoints(80);
            if (!this.isMarathon() && this.stage > 5) {
              this.draw();
              return this.finish({ won: true, message: "Cleared all 5 Flappy stages!", nextLevel: 6 });
            }
            this.advanceLevel(this.stage, `Stage ${Math.min(this.stage, 5)}/5 | Pipes: ${this.pipesPassed % 5}/5`);
          } else {
            this.ui.setExtraHud(`Stage ${this.stage}/${this.isMarathon() ? "∞" : 5} | Pipes: ${this.pipesPassed % 5}/5`);
          }
        }
      }

      this.pipes = this.pipes.filter((p) => p.x + p.w > -20);
      this.draw();
    }

    draw() {
      const ctx = this.ctx;
      const sky = ctx.createLinearGradient(0, 0, 0, this.h);
      sky.addColorStop(0, "#0c4a6e");
      sky.addColorStop(0.65, "#0369a1");
      sky.addColorStop(1, "#0284c7");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, this.w, this.h);

      // Soft background clouds
      ctx.fillStyle = "rgba(255, 255, 255, 0.09)";
      const t = performance.now() * 0.025;
      for (let i = 0; i < 4; i++) {
        const cx = ((i * 130 - t) % (this.w + 90) + (this.w + 90)) % (this.w + 90) - 45;
        const cy = 65 + (i % 2) * 55;
        ctx.beginPath();
        ctx.arc(cx, cy, 22, 0, Math.PI * 2);
        ctx.arc(cx + 18, cy + 4, 16, 0, Math.PI * 2);
        ctx.fill();
      }

      // Ground strip
      ctx.fillStyle = "#14532d";
      ctx.fillRect(0, this.h - 14, this.w, 14);

      // Pipes with caps
      for (const p of this.pipes) {
        const pGrad = ctx.createLinearGradient(p.x, 0, p.x + p.w, 0);
        pGrad.addColorStop(0, "#16a34a");
        pGrad.addColorStop(0.5, "#4ade80");
        pGrad.addColorStop(1, "#15803d");
        ctx.fillStyle = pGrad;
        ctx.fillRect(p.x, 0, p.w, p.top);
        ctx.fillRect(p.x - 3, Math.max(0, p.top - 16), p.w + 6, 16);
        ctx.fillRect(p.x, p.bottomY, p.w, this.h - p.bottomY);
        ctx.fillRect(p.x - 3, p.bottomY, p.w + 6, 16);
      }

      // Bird with wing & eye
      const tilt = Math.max(-0.45, Math.min(0.65, this.vy * 0.0016));
      ctx.save();
      ctx.translate(85, this.birdY);
      ctx.rotate(tilt);
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.ellipse(0, 0, 14, 11.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.moveTo(11, -2);
      ctx.lineTo(19, 1);
      ctx.lineTo(11, 5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(5, -3.5, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  /* =========================================================================
     8. ARCADE: BREAKOUT
     ========================================================================= */
  class BreakoutGame extends BaseGame {
    constructor(deps) {
      super({
        ...deps,
        id: "breakout",
        title: "Breakout",
        instructions: "Move paddle with Left/Right arrows, A/D, mouse/touch, or pad to bounce the ball and break all bricks.",
        controlsConfig: { pad: true }
      });
      this.w = 480;
      this.h = 400;
      this.paddle = { x: 195, y: 368, w: 90, h: 12 };
      this.ball = { x: 240, y: 340, r: 7, vx: 180, vy: -220 };
      this.bricks = [];
      this.lives = 3;
      this.level = 1;
      this.keys = new Set();
    }

    onStart() {
      const canvas = createCanvas(this.mountEl, this.w, this.h);
      this.ctx = canvas.getContext("2d");
      this.lives = 3 + this.diff().livesBonus;
      this.level = 1;
      this.buildLevel(this.level);
      this.resetBall();
      this.updateHud();

      this.on(window, "keydown", (e) => {
        if (["ArrowLeft", "ArrowRight", "KeyA", "KeyD"].includes(e.code)) {
          e.preventDefault();
          this.keys.add(e.code);
        }
      });
      this.on(window, "keyup", (e) => this.keys.delete(e.code));

      this.on(canvas, "pointermove", (e) => {
        if (this.state !== "playing") return;
        const rect = canvas.getBoundingClientRect();
        const scaleX = this.w / rect.width;
        const px = (e.clientX - rect.left) * scaleX - this.paddle.w / 2;
        this.paddle.x = Math.max(0, Math.min(this.w - this.paddle.w, px));
      });

      this.startRAF((dt) => this.update(dt));
    }

    onTouchDir(dir) {
      if (this.state !== "playing") return;
      if (dir === "left") this.paddle.x = Math.max(0, this.paddle.x - 28);
      if (dir === "right") this.paddle.x = Math.min(this.w - this.paddle.w, this.paddle.x + 28);
    }

    buildLevel(lvl) {
      const rows = Math.min(6, 3 + lvl);
      const cols = 8;
      const pad = 6;
      const topOffset = 36;
      const bw = (this.w - pad * (cols + 1)) / cols;
      const bh = 18;
      const colors = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#a855f7"];

      this.bricks = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          this.bricks.push({
            x: pad + c * (bw + pad),
            y: topOffset + r * (bh + pad),
            w: bw,
            h: bh,
            hp: lvl >= 5 && r <= 1 ? 3 : (lvl >= 2 && r === 0 ? 2 : 1),
            color: colors[r % colors.length]
          });
        }
      }
    }

    resetBall() {
      const mult = this.diff().speedMultiplier * (1 + (this.level - 1) * 0.1);
      const angle = (Math.random() * 0.6 - 0.3);
      const speed = 250 * mult;
      this.paddle.x = (this.w - this.paddle.w) / 2;
      this.ball.x = this.w / 2;
      this.ball.y = this.paddle.y - this.ball.r - 2;
      this.ball.vx = Math.sin(angle) * speed;
      this.ball.vy = -Math.cos(angle) * speed;
    }

    updateHud() {
      this.ui.setExtraHud(`Stage ${this.level}/10 | Lives: ${this.lives}`);
    }

    update(dt) {
      const moveSpeed = 340 * this.diff().speedMultiplier;
      if (this.keys.has("ArrowLeft") || this.keys.has("KeyA")) {
        this.paddle.x -= moveSpeed * dt;
      }
      if (this.keys.has("ArrowRight") || this.keys.has("KeyD")) {
        this.paddle.x += moveSpeed * dt;
      }
      this.paddle.x = Math.max(0, Math.min(this.w - this.paddle.w, this.paddle.x));

      this.ball.x += this.ball.vx * dt;
      this.ball.y += this.ball.vy * dt;

      if (this.ball.x - this.ball.r < 0) {
        this.ball.x = this.ball.r;
        this.ball.vx *= -1;
      } else if (this.ball.x + this.ball.r > this.w) {
        this.ball.x = this.w - this.ball.r;
        this.ball.vx *= -1;
      }
      if (this.ball.y - this.ball.r < 0) {
        this.ball.y = this.ball.r;
        this.ball.vy *= -1;
      }

      if (
        this.ball.vy > 0 &&
        this.ball.y + this.ball.r >= this.paddle.y &&
        this.ball.y - this.ball.r <= this.paddle.y + this.paddle.h &&
        this.ball.x >= this.paddle.x &&
        this.ball.x <= this.paddle.x + this.paddle.w
      ) {
        const hitPos = (this.ball.x - (this.paddle.x + this.paddle.w / 2)) / (this.paddle.w / 2);
        const speed = Math.hypot(this.ball.vx, this.ball.vy);
        const angle = hitPos * (Math.PI / 3);
        this.ball.vx = Math.sin(angle) * speed;
        this.ball.vy = -Math.abs(Math.cos(angle) * speed);
        this.sound.beep(480, 0.05);
      }

      for (const b of this.bricks) {
        if (b.hp <= 0) continue;
        if (
          this.ball.x + this.ball.r > b.x &&
          this.ball.x - this.ball.r < b.x + b.w &&
          this.ball.y + this.ball.r > b.y &&
          this.ball.y - this.ball.r < b.y + b.h
        ) {
          b.hp -= 1;
          this.ball.vy *= -1;
          this.addPoints(25);
          this.sound.beep(640, 0.06, "triangle");
          break;
        }
      }

      if (this.ball.y - this.ball.r > this.h) {
        this.lives -= 1;
        this.updateHud();
        this.sound.beep(220, 0.14, "sawtooth");
        if (this.lives <= 0) {
          this.draw();
          return this.finish({ won: false, message: "No lives remaining!" });
        }
        this.resetBall();
      }

      if (this.bricks.every((b) => b.hp <= 0)) {
        this.addPoints(150);
        const maxLvl = this.isMarathon() ? 99 : 10;
        if (this.level < maxLvl) {
          this.level += 1;
          if (this.isMarathon() && this.level % 2 === 0) this.lives += 1;
          this.buildLevel(this.level);
          this.resetBall();
          this.updateHud();
        } else {
          this.draw();
          return this.finish({ won: true, message: "Cleared all Breakout levels!", nextLevel: 2 });
        }
      }

      this.draw();
    }

    draw() {
      const ctx = this.ctx;
      ctx.fillStyle = "#030712";
      ctx.fillRect(0, 0, this.w, this.h);

      for (const b of this.bricks) {
        if (b.hp <= 0) continue;
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.roundRect(b.x, b.y, b.w, b.h, 5);
        ctx.fill();
        ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
        ctx.fillRect(b.x + 2, b.y + 2, b.w - 4, 4);
        if (b.hp > 1) {
          ctx.strokeStyle = "rgba(248, 250, 252, 0.7)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(b.x + 1, b.y + 1, b.w - 2, b.h - 2, 5);
          ctx.stroke();
        }
      }

      ctx.save();
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 10;
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.roundRect(this.paddle.x, this.paddle.y, this.paddle.w, this.paddle.h, 6);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.shadowColor = "#ffffff";
      ctx.shadowBlur = 10;
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.arc(this.ball.x, this.ball.y, this.ball.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  /* =========================================================================
     9. ARCADE: SPACE SHOOTER (WITH BOSS WAVES)
     ========================================================================= */
  class SpaceShooterGame extends BaseGame {
    constructor(deps) {
      super({
        ...deps,
        id: "space-shooter",
        title: "Space Shooter",
        instructions: "Move with Arrow keys/WASD or pad; fire with Space or Fire button. Defeat enemy waves and the Boss!",
        controlsConfig: { pad: true, actionLabel: "Fire" }
      });
      this.w = 460;
      this.h = 440;
      this.player = { x: 230, y: 396, w: 32, h: 24, hp: 3 };
      this.bullets = [];
      this.enemies = [];
      this.boss = null;
      this.fireCooldown = 0;
      this.spawnTimer = 0;
      this.wave = 1;
      this.kills = 0;
      this.keys = new Set();
    }

    onStart() {
      const canvas = createCanvas(this.mountEl, this.w, this.h);
      this.ctx = canvas.getContext("2d");
      this.player = { x: this.w / 2, y: this.h - 38, w: 32, h: 24, hp: 3 + this.diff().livesBonus };
      this.bullets = [];
      this.enemies = [];
      this.boss = null;
      this.fireCooldown = 0;
      this.spawnTimer = 0.4;
      this.wave = 1;
      this.kills = 0;
      this.updateHud();

      this.on(window, "keydown", (e) => {
        if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "KeyA", "KeyD", "KeyW", "KeyS", "Space"].includes(e.code)) {
          e.preventDefault();
          this.keys.add(e.code);
        }
      });
      this.on(window, "keyup", (e) => this.keys.delete(e.code));

      this.startRAF((dt) => this.update(dt));
    }

    onTouchDir(dir) {
      if (this.state !== "playing") return;
      const step = 22;
      if (dir === "left") this.player.x = Math.max(20, this.player.x - step);
      if (dir === "right") this.player.x = Math.min(this.w - 20, this.player.x + step);
      if (dir === "up") this.player.y = Math.max(80, this.player.y - step);
      if (dir === "down") this.player.y = Math.min(this.h - 24, this.player.y + step);
    }

    onTouchAction() {
      if (this.state === "playing" && this.fireCooldown <= 0) {
        this.shoot();
      }
    }

    shoot() {
      this.bullets.push({ x: this.player.x, y: this.player.y - 14, vy: -430 });
      this.fireCooldown = 0.19;
      this.sound.laser();
    }

    spawnEnemy() {
      const mult = this.diff().speedMultiplier;
      this.enemies.push({
        x: 24 + Math.random() * (this.w - 48),
        y: -18,
        r: 14,
        vy: (95 + this.wave * 18) * mult,
        hp: this.wave >= 2 ? 2 : 1
      });
    }

    spawnBoss() {
      this.boss = {
        x: this.w / 2,
        y: 72,
        w: 96,
        h: 34,
        vx: 110 * this.diff().speedMultiplier,
        hp: 18,
        maxHp: 18
      };
    }

    updateHud() {
      const bossText = this.boss ? ` | Boss HP: ${this.boss.hp}` : "";
      this.ui.setExtraHud(`HP: ${this.player.hp} | Stage ${this.wave}/6${bossText}`);
    }

    update(dt) {
      const moveSpeed = 270 * this.diff().speedMultiplier;
      if (this.keys.has("ArrowLeft") || this.keys.has("KeyA")) this.player.x -= moveSpeed * dt;
      if (this.keys.has("ArrowRight") || this.keys.has("KeyD")) this.player.x += moveSpeed * dt;
      if (this.keys.has("ArrowUp") || this.keys.has("KeyW")) this.player.y -= moveSpeed * dt;
      if (this.keys.has("ArrowDown") || this.keys.has("KeyS")) this.player.y += moveSpeed * dt;

      this.player.x = Math.max(20, Math.min(this.w - 20, this.player.x));
      this.player.y = Math.max(90, Math.min(this.h - 24, this.player.y));

      this.fireCooldown = Math.max(0, this.fireCooldown - dt);
      if (this.keys.has("Space") && this.fireCooldown <= 0) {
        this.shoot();
      }

      if (!this.boss) {
        this.spawnTimer -= dt;
        if (this.spawnTimer <= 0) {
          this.spawnEnemy();
          this.spawnTimer = Math.max(0.35, this.diff().spawnInterval * 0.85);
        }
      } else {
        this.boss.x += this.boss.vx * dt;
        if (this.boss.x - this.boss.w / 2 < 12 || this.boss.x + this.boss.w / 2 > this.w - 12) {
          this.boss.vx *= -1;
        }
      }

      for (const b of this.bullets) b.y += b.vy * dt;
      this.bullets = this.bullets.filter((b) => b.y > -10);

      for (const b of this.bullets) {
        for (const e of this.enemies) {
          if (e.hp > 0 && Math.hypot(b.x - e.x, b.y - e.y) < e.r + 5) {
            b.y = -999;
            e.hp -= 1;
            if (e.hp <= 0) {
              this.kills += 1;
              this.addPoints(30);
              this.sound.beep(520, 0.06, "triangle");
              const nextWave = Math.min(6, Math.floor(this.kills / 7) + 1);
              if (nextWave > this.wave) {
                this.wave = nextWave;
                this.addPoints(60);
                this.updateHud();
              }
              if (this.kills >= 35 && !this.boss) {
                this.enemies = [];
                this.spawnBoss();
                this.updateHud();
              }
            }
          }
        }

        if (
          this.boss &&
          Math.abs(b.x - this.boss.x) < this.boss.w / 2 + 4 &&
          Math.abs(b.y - this.boss.y) < this.boss.h / 2 + 4
        ) {
          b.y = -999;
          this.boss.hp -= 1;
          this.addPoints(20);
          this.updateHud();
          if (this.boss.hp <= 0) {
            this.addPoints(250);
            if (this.isMarathon()) {
              this.boss = null;
              this.kills = 0;
              this.wave = 1;
              this.player.hp = Math.min(5, this.player.hp + 1);
              this.updateHud();
            } else {
              this.draw();
              return this.finish({ won: true, message: "Boss defeated! Sector secured!" });
            }
          }
        }
      }

      for (const e of this.enemies) {
        if (e.hp <= 0) continue;
        e.y += e.vy * dt;

        if (Math.hypot(e.x - this.player.x, e.y - this.player.y) < e.r + 14) {
          e.hp = 0;
          this.damagePlayer();
          if (this.state !== "playing") return;
        } else if (e.y - e.r > this.h) {
          e.hp = 0;
          this.damagePlayer();
          if (this.state !== "playing") return;
        }
      }

      this.enemies = this.enemies.filter((e) => e.hp > 0);
      this.draw();
    }

    damagePlayer() {
      this.player.hp -= 1;
      this.updateHud();
      this.sound.beep(190, 0.16, "sawtooth");
      if (this.player.hp <= 0) {
        this.draw();
        this.finish({ won: false, message: "Your ship took critical damage!" });
      }
    }

    draw() {
      const ctx = this.ctx;
      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, this.w, this.h);

      // Twinkling starfield
      const tick = performance.now() * 0.04;
      ctx.fillStyle = "rgba(226, 232, 240, 0.35)";
      for (let i = 0; i < 28; i++) {
        const sx = (i * 73) % this.w;
        const sy = ((i * 59 + tick) % this.h);
        ctx.fillRect(sx, sy, 2, 2);
      }

      // Thruster flame
      const flameLen = 7 + Math.sin(performance.now() * 0.035) * 4;
      ctx.fillStyle = "#fb923c";
      ctx.beginPath();
      ctx.moveTo(this.player.x - 6, this.player.y + 12);
      ctx.lineTo(this.player.x, this.player.y + 12 + flameLen);
      ctx.lineTo(this.player.x + 6, this.player.y + 12);
      ctx.closePath();
      ctx.fill();

      // Player ship
      ctx.save();
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 10;
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.moveTo(this.player.x, this.player.y - 15);
      ctx.lineTo(this.player.x - 16, this.player.y + 12);
      ctx.lineTo(this.player.x + 16, this.player.y + 12);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Bullets
      ctx.fillStyle = "#fde047";
      for (const b of this.bullets) {
        ctx.beginPath();
        ctx.roundRect(b.x - 2, b.y - 9, 4, 11, 2);
        ctx.fill();
      }

      // Enemies
      for (const e of this.enemies) {
        ctx.fillStyle = e.hp > 1 ? "#fb7185" : "#f43f5e";
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#0f172a";
        ctx.beginPath();
        ctx.arc(e.x - 4, e.y - 2, 2.2, 0, Math.PI * 2);
        ctx.arc(e.x + 4, e.y - 2, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Boss with HP bar
      if (this.boss) {
        ctx.save();
        ctx.shadowColor = "#a855f7";
        ctx.shadowBlur = 14;
        ctx.fillStyle = "#9333ea";
        ctx.beginPath();
        ctx.roundRect(
          this.boss.x - this.boss.w / 2,
          this.boss.y - this.boss.h / 2,
          this.boss.w,
          this.boss.h,
          8
        );
        ctx.fill();
        ctx.restore();

        const bw = this.boss.w;
        const pct = Math.max(0, this.boss.hp / (this.boss.maxHp || 18));
        ctx.fillStyle = "rgba(15, 23, 42, 0.8)";
        ctx.fillRect(this.boss.x - bw / 2, this.boss.y - this.boss.h / 2 - 10, bw, 5);
        ctx.fillStyle = "#22c55e";
        ctx.fillRect(this.boss.x - bw / 2, this.boss.y - this.boss.h / 2 - 10, bw * pct, 5);
      }
    }
  }

  /* =========================================================================
     10. ARCADE: PONG
     ========================================================================= */
  class PongGame extends BaseGame {
    constructor(deps) {
      super({
        ...deps,
        id: "pong",
        title: "Pong",
        instructions: "Move your left paddle with Up/Down or W/S (or pad). First to 7 points wins!",
        controlsConfig: { pad: true }
      });
      this.w = 500;
      this.h = 340;
      this.paddleH = 68;
      this.paddleW = 10;
      this.playerY = 136;
      this.aiY = 136;
      this.ball = { x: 250, y: 170, r: 7, vx: 240, vy: 150 };
      this.playerScore = 0;
      this.aiScore = 0;
      this.keys = new Set();
    }

    onStart() {
      const canvas = createCanvas(this.mountEl, this.w, this.h);
      this.ctx = canvas.getContext("2d");
      this.playerY = (this.h - this.paddleH) / 2;
      this.aiY = (this.h - this.paddleH) / 2;
      this.playerScore = 0;
      this.aiScore = 0;
      this.resetBall(1);
      this.updateHud();

      this.on(window, "keydown", (e) => {
        if (["ArrowUp", "ArrowDown", "KeyW", "KeyS"].includes(e.code)) {
          e.preventDefault();
          this.keys.add(e.code);
        }
      });
      this.on(window, "keyup", (e) => this.keys.delete(e.code));

      this.startRAF((dt) => this.update(dt));
    }

    onTouchDir(dir) {
      if (this.state !== "playing") return;
      if (dir === "up") this.playerY = Math.max(0, this.playerY - 26);
      if (dir === "down") this.playerY = Math.min(this.h - this.paddleH, this.playerY + 26);
    }

    resetBall(dirX) {
      const speed = 260 * this.diff().speedMultiplier;
      const angle = (Math.random() * 0.7 - 0.35);
      this.ball.x = this.w / 2;
      this.ball.y = this.h / 2;
      this.ball.vx = Math.cos(angle) * speed * dirX;
      this.ball.vy = Math.sin(angle) * speed;
    }

    updateHud() {
      if (this.isLocal1v1()) {
        this.ui.setExtraHud(`1v1 | P1(W/S) ${this.playerScore} - ${this.aiScore} P2(↑/↓)`);
      } else {
        this.ui.setExtraHud(`Stage ${this.stage || 1}/5 | You ${this.playerScore} - ${this.aiScore} AI`);
      }
    }

    update(dt) {
      const pSpeed = 310;
      if (this.isLocal1v1()) {
        if (this.keys.has("KeyW")) this.playerY -= pSpeed * dt;
        if (this.keys.has("KeyS")) this.playerY += pSpeed * dt;
        if (this.keys.has("ArrowUp")) this.aiY -= pSpeed * dt;
        if (this.keys.has("ArrowDown")) this.aiY += pSpeed * dt;
        this.playerY = Math.max(0, Math.min(this.h - this.paddleH, this.playerY));
        this.aiY = Math.max(0, Math.min(this.h - this.paddleH, this.aiY));
      } else {
        if (this.keys.has("ArrowUp") || this.keys.has("KeyW")) this.playerY -= pSpeed * dt;
        if (this.keys.has("ArrowDown") || this.keys.has("KeyS")) this.playerY += pSpeed * dt;
        this.playerY = Math.max(0, Math.min(this.h - this.paddleH, this.playerY));

        // AI tracking scaled by difficulty
        const aiSpeed = (145 + ((this.stage || 1) - 1) * 28 + this.diff().aiSmartness * 130) * this.diff().speedMultiplier;
        const aiCenter = this.aiY + this.paddleH / 2;
        if (aiCenter < this.ball.y - 8) this.aiY += aiSpeed * dt;
        else if (aiCenter > this.ball.y + 8) this.aiY -= aiSpeed * dt;
        this.aiY = Math.max(0, Math.min(this.h - this.paddleH, this.aiY));
      }

      this.ball.x += this.ball.vx * dt;
      this.ball.y += this.ball.vy * dt;

      if (this.ball.y - this.ball.r < 0) {
        this.ball.y = this.ball.r;
        this.ball.vy *= -1;
      } else if (this.ball.y + this.ball.r > this.h) {
        this.ball.y = this.h - this.ball.r;
        this.ball.vy *= -1;
      }

      // Left paddle collision
      const leftX = 24;
      if (
        this.ball.vx < 0 &&
        this.ball.x - this.ball.r <= leftX + this.paddleW &&
        this.ball.x + this.ball.r >= leftX &&
        this.ball.y >= this.playerY &&
        this.ball.y <= this.playerY + this.paddleH
      ) {
        const rel = (this.ball.y - (this.playerY + this.paddleH / 2)) / (this.paddleH / 2);
        const speed = Math.min(480, Math.hypot(this.ball.vx, this.ball.vy) * 1.05);
        this.ball.vx = Math.abs(Math.cos(rel * 0.7) * speed);
        this.ball.vy = Math.sin(rel * 0.7) * speed;
        this.addPoints(10);
        this.sound.beep(520, 0.05);
      }

      // Right AI paddle collision
      const rightX = this.w - 24 - this.paddleW;
      if (
        this.ball.vx > 0 &&
        this.ball.x + this.ball.r >= rightX &&
        this.ball.x - this.ball.r <= rightX + this.paddleW &&
        this.ball.y >= this.aiY &&
        this.ball.y <= this.aiY + this.paddleH
      ) {
        const rel = (this.ball.y - (this.aiY + this.paddleH / 2)) / (this.paddleH / 2);
        const speed = Math.min(480, Math.hypot(this.ball.vx, this.ball.vy) * 1.05);
        this.ball.vx = -Math.abs(Math.cos(rel * 0.7) * speed);
        this.ball.vy = Math.sin(rel * 0.7) * speed;
        this.sound.beep(390, 0.05, "triangle");
      }

      if (this.ball.x < 0) {
        this.aiScore += 1;
        this.updateHud();
        this.sound.beep(220, 0.12, "sawtooth");
        if (!this.isMarathon() && this.aiScore >= 5) {
          this.draw();
          return this.finish({ won: false, message: "AI reached 7 points first!" });
        }
        this.resetBall(1);
      } else if (this.ball.x > this.w) {
        this.playerScore += 1;
        this.addPoints(40);
        this.updateHud();
        this.sound.beep(660, 0.1, "triangle");
        if (!this.isMarathon() && this.playerScore >= 5) {
          this.stage = (this.stage || 1) + 1;
          if (this.stage <= 5) {
            this.playerScore = 0;
            this.aiScore = 0;
            this.addPoints(120);
            this.advanceLevel(this.stage, `Stage ${this.stage}/5 | You 0 - 0 AI`);
            this.resetBall(-1);
            this.draw();
            return;
          }
          this.draw();
          return this.finish({ won: true, message: "Won all 5 Pong Championship stages!", nextLevel: 6 });
        }
        this.resetBall(-1);
      }

      this.draw();
    }

    draw() {
      const ctx = this.ctx;
      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, this.w, this.h);

      ctx.strokeStyle = "#334155";
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(this.w / 2, 0);
      ctx.lineTo(this.w / 2, this.h);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = "#38bdf8";
      ctx.fillRect(24, this.playerY, this.paddleW, this.paddleH);

      ctx.fillStyle = "#f472b6";
      ctx.fillRect(this.w - 24 - this.paddleW, this.aiY, this.paddleW, this.paddleH);

      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.arc(this.ball.x, this.ball.y, this.ball.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /* =========================================================================
     11. RACING: TURBO RACER
     ========================================================================= */
  class RacingGame extends BaseGame {
    constructor(deps) {
      super({
        ...deps,
        id: "racing",
        title: "Turbo Racer",
        instructions: "Up/W accelerates, Down/S brakes, Left/A & Right/D steer (or use touch pad). Complete 3 laps without crashing!",
        controlsConfig: { pad: true }
      });
      this.w = 380;
      this.h = 460;
      this.roadX = 60;
      this.roadW = 260;
      this.car = { x: 175, y: 380, w: 30, h: 52, speed: 180 };
      this.traffic = [];
      this.spawnTimer = 0;
      this.distance = 0;
      this.lapLength = 2200;
      this.lap = 1;
      this.maxLaps = 8;
      this.keys = new Set();
    }

    onStart() {
      const canvas = createCanvas(this.mountEl, this.w, this.h);
      this.ctx = canvas.getContext("2d");
      this.car = { x: this.w / 2 - 15, y: this.h - 76, w: 30, h: 52, speed: 180 };
      this.traffic = [];
      this.spawnTimer = 0.5;
      this.distance = 0;
      this.lap = 1;
      this.updateHud();

      this.on(window, "keydown", (e) => {
        if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "KeyA", "KeyD", "KeyW", "KeyS"].includes(e.code)) {
          e.preventDefault();
          this.keys.add(e.code);
        }
      });
      this.on(window, "keyup", (e) => this.keys.delete(e.code));

      this.startRAF((dt) => this.update(dt));
    }

    onTouchDir(dir) {
      if (this.state !== "playing") return;
      if (dir === "left") this.car.x = Math.max(this.roadX + 6, this.car.x - 24);
      if (dir === "right") this.car.x = Math.min(this.roadX + this.roadW - this.car.w - 6, this.car.x + 24);
      if (dir === "up") this.car.speed = Math.min(420, this.car.speed + 45);
      if (dir === "down") this.car.speed = Math.max(110, this.car.speed - 45);
    }

    spawnOpponent() {
      const lanes = [0, 1, 2];
      const lane = lanes[Math.floor(Math.random() * lanes.length)];
      const laneW = this.roadW / 3;
      const w = 30;
      const h = 50;
      this.traffic.push({
        x: this.roadX + lane * laneW + (laneW - w) / 2,
        y: -h,
        w,
        h,
        speed: (110 + Math.random() * 75) * this.diff().speedMultiplier,
        color: Math.random() < 0.5 ? "#f59e0b" : "#ec4899"
      });
    }

    updateHud() {
      const kmh = Math.round(this.car.speed * 0.45);
      this.ui.setExtraHud(`Stage ${this.lap}/${this.isMarathon() ? "∞" : this.maxLaps} | ${kmh} km/h`);
    }

    update(dt) {
      const mult = this.diff().speedMultiplier;
      const minSpd = 120 * mult;
      const maxSpd = (360 + (this.lap - 1) * 35) * mult;

      if (this.keys.has("ArrowUp") || this.keys.has("KeyW")) {
        this.car.speed = Math.min(maxSpd, this.car.speed + 260 * dt);
      } else if (this.keys.has("ArrowDown") || this.keys.has("KeyS")) {
        this.car.speed = Math.max(minSpd, this.car.speed - 300 * dt);
      } else {
        const cruise = 210 * mult;
        this.car.speed += (cruise - this.car.speed) * Math.min(1, dt * 3);
      }

      const steerSpeed = 230;
      if (this.keys.has("ArrowLeft") || this.keys.has("KeyA")) this.car.x -= steerSpeed * dt;
      if (this.keys.has("ArrowRight") || this.keys.has("KeyD")) this.car.x += steerSpeed * dt;

      if (this.car.x < this.roadX || this.car.x + this.car.w > this.roadX + this.roadW) {
        this.draw();
        return this.finish({ won: false, message: "Went off-track and crashed!" });
      }

      const stepDist = this.car.speed * dt;
      this.distance += stepDist;
      this.addPoints(stepDist * 0.05);

      const newLap = this.isMarathon() ? Math.floor(this.distance / this.lapLength) + 1 : Math.min(this.maxLaps, Math.floor(this.distance / this.lapLength) + 1);
      if (newLap > this.lap) {
        this.lap = newLap;
        this.addPoints(120);
        this.sound.beep(660, 0.12, "triangle");
      }

      if (!this.isMarathon() && this.distance >= this.lapLength * this.maxLaps) {
        this.addPoints(250);
        this.draw();
        return this.finish({ won: true, message: "Cleared all 8 Racing stages in top form!" });
      }

      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) {
        this.spawnOpponent();
        this.spawnTimer = Math.max(0.45, this.diff().spawnInterval * 0.9);
      }

      for (const t of this.traffic) {
        t.y += (this.car.speed - t.speed * 0.45) * dt;
        const hit =
          this.car.x < t.x + t.w - 3 &&
          this.car.x + this.car.w > t.x + 3 &&
          this.car.y < t.y + t.h - 3 &&
          this.car.y + this.car.h > t.y + 3;
        if (hit) {
          this.draw();
          return this.finish({ won: false, message: "Collided with another car!" });
        }
      }

      this.traffic = this.traffic.filter((t) => t.y > -120 && t.y < this.h + 120);
      this.updateHud();
      this.draw();
    }

    draw() {
      const ctx = this.ctx;
      ctx.fillStyle = "#14532d";
      ctx.fillRect(0, 0, this.w, this.h);

      ctx.fillStyle = "#1e293b";
      ctx.fillRect(this.roadX, 0, this.roadW, this.h);

      // Lane dividers
      ctx.strokeStyle = "#94a3b8";
      ctx.setLineDash([18, 16]);
      const offset = (this.distance % 34);
      for (let i = 1; i <= 2; i++) {
        const lx = this.roadX + (this.roadW / 3) * i;
        ctx.beginPath();
        ctx.moveTo(lx, -34 + offset);
        ctx.lineTo(lx, this.h);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Opponents
      for (const t of this.traffic) {
        ctx.fillStyle = t.color;
        ctx.fillRect(t.x, t.y, t.w, t.h);
      }

      // Player car
      ctx.fillStyle = "#38bdf8";
      ctx.fillRect(this.car.x, this.car.y, this.car.w, this.car.h);
    }
  }

  /* =========================================================================
     12. PLATFORM: SKY HOPPER
     ========================================================================= */
  class PlatformerGame extends BaseGame {
    constructor(deps) {
      super({
        ...deps,
        id: "platformer",
        title: "Sky Hopper",
        instructions: "Move with Left/Right or A/D, jump with Up/W/Space (or pad). Reach the green flag across 2 stages!",
        controlsConfig: { pad: true, actionLabel: "Jump" }
      });
      this.w = 520;
      this.h = 360;
      this.stageNum = 1;
      this.lives = 3;
      this.player = { x: 40, y: 260, w: 24, h: 28, vx: 0, vy: 0, grounded: false };
      this.checkpoint = { x: 40, y: 260, reached: false };
      this.platforms = [];
      this.enemies = [];
      this.goal = { x: 470, y: 70, w: 24, h: 42 };
      this.keys = new Set();
    }

    onStart() {
      const canvas = createCanvas(this.mountEl, this.w, this.h);
      this.ctx = canvas.getContext("2d");
      this.stageNum = 1;
      this.lives = 3 + this.diff().livesBonus;
      this.loadStage(1);

      this.on(window, "keydown", (e) => {
        if (["ArrowLeft", "ArrowRight", "ArrowUp", "KeyA", "KeyD", "KeyW", "Space"].includes(e.code)) {
          e.preventDefault();
          this.keys.add(e.code);
          if (["ArrowUp", "KeyW", "Space"].includes(e.code) && this.state === "playing") {
            this.jump();
          }
        }
      });
      this.on(window, "keyup", (e) => this.keys.delete(e.code));

      this.startRAF((dt) => this.update(dt));
    }

    onTouchDir(dir) {
      if (this.state !== "playing") return;
      if (dir === "left") this.player.x = Math.max(0, this.player.x - 18);
      if (dir === "right") this.player.x = Math.min(this.w - this.player.w, this.player.x + 18);
      if (dir === "up") this.jump();
    }

    onTouchAction() {
      if (this.state === "playing") this.jump();
    }

    jump() {
      if (this.player.grounded) {
        this.player.vy = -410;
        this.player.grounded = false;
        this.sound.beep(560, 0.07);
      }
    }

    loadStage(num) {
      this.stageNum = num;
      this.checkpoint = { x: 36, y: 260, reached: false };
      this.resetToCheckpoint();

      if (num === 1) {
        this.platforms = [
          { x: 0, y: 310, w: 150, h: 50 },
          { x: 180, y: 265, w: 120, h: 18 },
          { x: 330, y: 215, w: 190, h: 18 },
          { x: 240, y: 145, w: 110, h: 18 },
          { x: 400, y: 115, w: 120, h: 18 }
        ];
        this.goal = { x: 472, y: 73, w: 22, h: 42 };
        this.enemies = [
          { x: 350, y: 195, w: 22, h: 20, minX: 335, maxX: 495, vx: 65 * this.diff().speedMultiplier }
        ];
      } else if (num === 2) {
        this.platforms = [
          { x: 0, y: 315, w: 120, h: 45 },
          { x: 155, y: 270, w: 95, h: 18 },
          { x: 285, y: 225, w: 105, h: 18 },
          { x: 155, y: 165, w: 100, h: 18 },
          { x: 295, y: 120, w: 225, h: 18 }
        ];
        this.goal = { x: 475, y: 78, w: 22, h: 42 };
        this.enemies = [
          { x: 305, y: 100, w: 22, h: 20, minX: 300, maxX: 450, vx: 85 * this.diff().speedMultiplier }
        ];
      } else if (num === 3) {
        this.platforms = [
          { x: 0, y: 315, w: 105, h: 45 },
          { x: 135, y: 268, w: 85, h: 18 },
          { x: 250, y: 220, w: 90, h: 18 },
          { x: 370, y: 175, w: 85, h: 18 },
          { x: 220, y: 125, w: 95, h: 18 },
          { x: 350, y: 95, w: 170, h: 18 }
        ];
        this.goal = { x: 476, y: 53, w: 22, h: 42 };
        this.enemies = [
          { x: 255, y: 200, w: 22, h: 20, minX: 252, maxX: 320, vx: 75 * this.diff().speedMultiplier },
          { x: 360, y: 75, w: 22, h: 20, minX: 355, maxX: 455, vx: 95 * this.diff().speedMultiplier }
        ];
      } else if (num === 4) {
        this.platforms = [
          { x: 0, y: 320, w: 95, h: 40 },
          { x: 125, y: 280, w: 75, h: 16 },
          { x: 230, y: 240, w: 75, h: 16 },
          { x: 335, y: 200, w: 75, h: 16 },
          { x: 215, y: 150, w: 85, h: 16 },
          { x: 95, y: 110, w: 85, h: 16 },
          { x: 230, y: 82, w: 290, h: 16 }
        ];
        this.goal = { x: 480, y: 40, w: 22, h: 42 };
        this.enemies = [
          { x: 240, y: 62, w: 22, h: 20, minX: 235, maxX: 360, vx: 100 * this.diff().speedMultiplier },
          { x: 380, y: 62, w: 22, h: 20, minX: 365, maxX: 465, vx: 110 * this.diff().speedMultiplier }
        ];
      } else if (num === 5) {
        this.platforms = [
          { x: 0, y: 315, w: 90, h: 45 },
          { x: 120, y: 265, w: 70, h: 16 },
          { x: 25, y: 210, w: 75, h: 16 },
          { x: 145, y: 165, w: 85, h: 16 },
          { x: 270, y: 135, w: 85, h: 16 },
          { x: 390, y: 95, w: 130, h: 16 }
        ];
        this.goal = { x: 480, y: 53, w: 22, h: 42 };
        this.enemies = [
          { x: 150, y: 145, w: 22, h: 20, minX: 145, maxX: 210, vx: 80 * this.diff().speedMultiplier },
          { x: 275, y: 115, w: 22, h: 20, minX: 272, maxX: 335, vx: 90 * this.diff().speedMultiplier }
        ];
      } else {
        this.platforms = [
          { x: 0, y: 320, w: 88, h: 40 },
          { x: 118, y: 275, w: 68, h: 16 },
          { x: 220, y: 230, w: 68, h: 16 },
          { x: 325, y: 185, w: 68, h: 16 },
          { x: 420, y: 140, w: 90, h: 16 },
          { x: 280, y: 95, w: 105, h: 16 },
          { x: 410, y: 68, w: 110, h: 16 }
        ];
        this.goal = { x: 482, y: 26, w: 22, h: 42 };
        this.enemies = [
          { x: 222, y: 210, w: 22, h: 20, minX: 220, maxX: 270, vx: 75 * this.diff().speedMultiplier },
          { x: 285, y: 75, w: 22, h: 20, minX: 282, maxX: 365, vx: 115 * this.diff().speedMultiplier }
        ];
      }
      this.updateHud();
    }

    resetToCheckpoint() {
      this.player.x = this.checkpoint.x;
      this.player.y = this.checkpoint.y;
      this.player.vx = 0;
      this.player.vy = 0;
      this.player.grounded = false;
    }

    updateHud() {
      this.ui.setExtraHud(`Stage ${this.stageNum}/6 | Lives: ${this.lives}`);
    }

    loseLife(reason) {
      this.lives -= 1;
      this.updateHud();
      this.sound.beep(200, 0.15, "sawtooth");
      if (this.lives <= 0) {
        this.draw();
        return this.finish({ won: false, message: reason });
      }
      this.resetToCheckpoint();
    }

    update(dt) {
      const moveSpeed = 210 * this.diff().speedMultiplier;
      this.player.vx = 0;
      if (this.keys.has("ArrowLeft") || this.keys.has("KeyA")) this.player.vx -= moveSpeed;
      if (this.keys.has("ArrowRight") || this.keys.has("KeyD")) this.player.vx += moveSpeed;

      this.player.x = Math.max(0, Math.min(this.w - this.player.w, this.player.x + this.player.vx * dt));

      const prevBottom = this.player.y + this.player.h;
      this.player.vy = Math.min(620, this.player.vy + 980 * dt);
      this.player.y += this.player.vy * dt;
      this.player.grounded = false;

      if (this.player.vy >= 0) {
        for (const p of this.platforms) {
          const horizOverlap = this.player.x + this.player.w > p.x + 2 && this.player.x < p.x + p.w - 2;
          const newBottom = this.player.y + this.player.h;
          if (horizOverlap && prevBottom <= p.y + 6 && newBottom >= p.y) {
            this.player.y = p.y - this.player.h;
            this.player.vy = 0;
            this.player.grounded = true;
            break;
          }
        }
      }

      // Mid-stage checkpoint
      if (!this.checkpoint.reached && this.player.x > 250) {
        this.checkpoint = { x: this.player.x, y: this.player.y - 4, reached: true };
        this.addPoints(50);
        this.sound.beep(640, 0.08, "triangle");
      }

      if (this.player.y > this.h + 20) {
        this.loseLife("Fell into the abyss!");
        if (this.state !== "playing") return;
      }

      for (const e of this.enemies) {
        e.x += e.vx * dt;
        if (e.x <= e.minX || e.x + e.w >= e.maxX) e.vx *= -1;

        const overlap =
          this.player.x < e.x + e.w &&
          this.player.x + this.player.w > e.x &&
          this.player.y < e.y + e.h &&
          this.player.y + this.player.h > e.y;

        if (overlap) {
          // Stomp from above if falling
          if (this.player.vy > 0 && this.player.y + this.player.h - this.player.vy * dt <= e.y + 6) {
            e.x = -999;
            this.player.vy = -280;
            this.addPoints(60);
            this.sound.beep(700, 0.08, "triangle");
          } else {
            this.loseLife("Hit a patrol bot!");
            if (this.state !== "playing") return;
          }
        }
      }

      // Goal flag check
      const reachGoal =
        this.player.x < this.goal.x + this.goal.w &&
        this.player.x + this.player.w > this.goal.x &&
        this.player.y < this.goal.y + this.goal.h &&
        this.player.y + this.player.h > this.goal.y;

      if (reachGoal) {
        this.addPoints(150);
        this.sound.beep(760, 0.12, "triangle");
        if (this.stageNum < 6) {
          this.loadStage(this.stageNum + 1);
        } else {
          this.draw();
          return this.finish({ won: true, message: "Cleared all Sky Hopper stages!", nextLevel: 2 });
        }
      }

      this.draw();
    }

    draw() {
      const ctx = this.ctx;
      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, this.w, this.h);

      // Checkpoint marker
      ctx.fillStyle = this.checkpoint.reached ? "#38bdf8" : "#64748b";
      ctx.fillRect(260, 195, 4, 20);

      // Goal flag
      ctx.fillStyle = "#22c55e";
      ctx.fillRect(this.goal.x, this.goal.y, 5, this.goal.h);
      ctx.fillRect(this.goal.x + 5, this.goal.y, 18, 12);

      // Platforms
      ctx.fillStyle = "#475569";
      for (const p of this.platforms) {
        ctx.fillRect(p.x, p.y, p.w, p.h);
      }

      // Enemies
      ctx.fillStyle = "#f43f5e";
      for (const e of this.enemies) {
        if (e.x < 0) continue;
        ctx.fillRect(e.x, e.y, e.w, e.h);
      }

      // Player
      ctx.fillStyle = "#facc15";
      ctx.fillRect(this.player.x, this.player.y, this.player.w, this.player.h);
    }
  }

/* =========================================================================
     13. ARCADE: SIMON SEQUENCE
     ========================================================================= */
  class SimonSequenceGame extends BaseGame {
    constructor(deps) {
      super({
        ...deps,
        id: "simon-says",
        title: "Simon Sequence",
        instructions: "Watch the 4 color pads light up in order, then click or press 1–4 to repeat the exact sequence."
      });
      this.sequence = [];
      this.stepIndex = 0;
      this.playingPattern = false;
      this.round = 1;
      this.tones = [330, 440, 554, 659];
      this.labels = ["Red", "Green", "Blue", "Amber"];
    }

    onStart() {
      this.round = 1;
      this.sequence = [];
      this.render();
      this.nextRound();

      this.on(this.mountEl, "click", (e) => {
        const pad = e.target.closest("[data-pad]");
        if (!pad || this.state !== "playing" || this.playingPattern) return;
        this.handleInput(Number(pad.dataset.pad));
      });

      this.on(window, "keydown", (e) => {
        if (this.state !== "playing" || this.playingPattern) return;
        const kMap = { Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3 };
        if (kMap[e.code] !== undefined) {
          this.handleInput(kMap[e.code]);
        }
      });
    }

    nextRound() {
      this.stepIndex = 0;
      this.sequence.push(Math.floor(Math.random() * 4));
      this.ui.setExtraHud(`Round ${this.round} | Length ${this.sequence.length}`);
      this.setStatus("Watch the pattern...");
      this.playSequence();
    }

    setStatus(text) {
      const el = this.mountEl.querySelector("#simonStatus");
      if (el) el.textContent = text;
    }

    flashPad(idx, ms = 340) {
      const pad = this.mountEl.querySelector(`[data-pad="${idx}"]`);
      if (pad) pad.classList.add("is-lit");
      this.sound.beep(this.tones[idx], ms / 1000, "triangle");
      this.setTimeoutSafe(() => {
        if (pad) pad.classList.remove("is-lit");
      }, ms);
    }

    playSequence() {
      this.playingPattern = true;
      const pace = Math.max(360, 540 / this.diff().speedMultiplier);
      this.sequence.forEach((padIdx, i) => {
        this.setTimeoutSafe(() => {
          this.flashPad(padIdx, Math.round(pace * 0.68));
          if (i === this.sequence.length - 1) {
            this.setTimeoutSafe(() => {
              this.playingPattern = false;
              this.setStatus("Your turn! Repeat the sequence.");
            }, Math.round(pace * 0.75));
          }
        }, i * pace);
      });
    }

    handleInput(padIdx) {
      this.flashPad(padIdx, 200);
      const expected = this.sequence[this.stepIndex];
      if (padIdx !== expected) {
        return this.finish({
          won: false,
          message: `Missed on round ${this.round}!`
        });
      }

      this.stepIndex += 1;
      this.addPoints(15);

      if (this.stepIndex >= this.sequence.length) {
        this.addPoints(35);
        const targetRounds = this.isMarathon() ? 999 : 15;
        if (this.round >= targetRounds) {
          return this.finish({ won: true, message: "Mastered all 15 Simon stages!", nextLevel: 2 });
        }
        this.round += 1;
        this.playingPattern = true;
        this.setStatus("Nice! Next round coming up...");
        this.setTimeoutSafe(() => this.nextRound(), 700);
      }
    }

    render() {
      this.mountEl.innerHTML = `
        <div class="simon-wrap">
          <div id="simonStatus" class="simon-status">Get ready...</div>
          <div class="simon-grid">
            ${this.labels
              .map((lbl, i) => `<button type="button" class="simon-pad" data-pad="${i}" aria-label="${lbl}">${lbl}</button>`)
              .join("")}
          </div>
        </div>
      `;
    }
  }

  /* =========================================================================
     14. ARCADE: COLOR DASH
     ========================================================================= */
  class ColorDashGame extends BaseGame {
    constructor(deps) {
      super({
        ...deps,
        id: "color-dash",
        title: "Color Dash",
        instructions: "Rotate the top shield with Left/Right, A/D, click canvas, or touch pad so the matching color faces down when the orb arrives!",
        controlsConfig: { pad: true }
      });
      this.w = 380;
      this.h = 420;
      this.colors = ["#ef4444", "#22c55e", "#3b82f6", "#f59e0b"];
      this.shieldIdx = 0; // index of color at bottom of shield
      this.orb = null;
      this.lives = 3;
      this.caught = 0;
    }

    onStart() {
      const canvas = createCanvas(this.mountEl, this.w, this.h);
      this.ctx = canvas.getContext("2d");
      this.shieldIdx = 0;
      this.lives = 3 + this.diff().livesBonus;
      this.caught = 0;
      this.spawnOrb();
      this.updateHud();

      this.on(window, "keydown", (e) => {
        if (this.state !== "playing") return;
        if (["ArrowLeft", "KeyA"].includes(e.code)) {
          e.preventDefault();
          this.rotateShield(-1);
        } else if (["ArrowRight", "KeyD", "Space"].includes(e.code)) {
          e.preventDefault();
          this.rotateShield(1);
        }
      });

      this.on(canvas, "pointerdown", () => {
        if (this.state === "playing") this.rotateShield(1);
      });

      this.startRAF((dt) => this.update(dt));
    }

    onTouchDir(dir) {
      if (this.state !== "playing") return;
      if (dir === "left") this.rotateShield(-1);
      if (dir === "right" || dir === "up" || dir === "down") this.rotateShield(1);
    }

    rotateShield(delta) {
      this.shieldIdx = (this.shieldIdx + delta + this.colors.length) % this.colors.length;
      this.sound.beep(420, 0.04);
      this.draw();
    }

    spawnOrb() {
      const speedBase = (155 + this.caught * 4.5) * this.diff().speedMultiplier;
      this.orb = {
        x: this.w / 2,
        y: 36,
        r: 14,
        colorIdx: Math.floor(Math.random() * this.colors.length),
        vy: speedBase
      };
    }

    updateHud() {
      const st = Math.floor(this.caught / 8) + 1; this.ui.setExtraHud(`Stage ${st}/${this.isMarathon() ? "∞" : 5} | Orbs: ${this.caught} | Lives: ${this.lives}`);
    }

    update(dt) {
      if (!this.orb) this.spawnOrb();
      this.orb.y += this.orb.vy * dt;

      const shieldTopY = this.h - 76;
      if (this.orb.y + this.orb.r >= shieldTopY) {
        if (this.orb.colorIdx === this.shieldIdx) {
          this.caught += 1;
          this.addPoints(20);
          this.sound.beep(660, 0.06, "triangle");
          this.updateHud();
          if (!this.isMarathon() && this.caught >= 40) {
            this.draw();
            return this.finish({ won: true, message: "Cleared all 5 Color Dash stages (40 orbs)!", nextLevel: 2 });
          }
          this.spawnOrb();
        } else {
          this.lives -= 1;
          this.sound.beep(200, 0.14, "sawtooth");
          this.updateHud();
          if (this.lives <= 0) {
            this.draw();
            return this.finish({ won: false, message: "Wrong color shield hit!" });
          }
          this.spawnOrb();
        }
      }

      this.draw();
    }

    draw() {
      const ctx = this.ctx;
      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, this.w, this.h);

      const cx = this.w / 2;
      const cy = this.h - 56;
      const radius = 34;

      // Draw 4 shield quadrants; index shieldIdx is placed at bottom (PI/2)
      for (let i = 0; i < 4; i++) {
        const rel = (i - this.shieldIdx + 4) % 4;
        // rel 0 -> bottom [0.25*PI, 0.75*PI]
        const startAngle = Math.PI * 0.5 + (rel - 0.5) * (Math.PI * 0.5);
        const endAngle = startAngle + Math.PI * 0.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = this.colors[i];
        ctx.fill();
      }

      if (this.orb) {
        ctx.fillStyle = this.colors[this.orb.colorIdx];
        ctx.beginPath();
        ctx.arc(this.orb.x, this.orb.y, this.orb.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  /* =========================================================================
     15. PUZZLE: WORD SCRAMBLE
     ========================================================================= */
  const SCRAMBLE_WORDS = [
    { word: "ARCADE", hint: "Classic gaming spot" },
    { word: "GALAXY", hint: "Vast star system" },
    { word: "PUZZLE", hint: "Brain teaser challenge" },
    { word: "TURBO", hint: "High-speed boost" },
    { word: "SHIELD", hint: "Defensive barrier" },
    { word: "ROCKET", hint: "Space launch vehicle" },
    { word: "ORBIT", hint: "Curved path around a planet" },
    { word: "VICTORY", hint: "Winning the match" },
    { word: "COMBO", hint: "Chained streak bonus" },
    { word: "LEVEL", hint: "Stage of progression" },
    { word: "PLANET", hint: "World orbiting a star" },
    { word: "LASER", hint: "Focused beam of light" },
    { word: "MATRIX", hint: "Grid of numbers or cells" },
    { word: "CIRCUIT", hint: "Closed racing track or path" },
    { word: "TROPHY", hint: "Prize awarded to a champion" },
    { word: "GRAVITY", hint: "Force pulling objects downward" },
    { word: "NEBULA", hint: "Glowing interstellar cloud" },
    { word: "QUEST", hint: "Heroic mission or adventure" },
    { word: "CIPHER", hint: "Secret coded message" },
    { word: "VORTEX", hint: "Spinning whirlpool of energy" }
  ];

  class WordScrambleGame extends BaseGame {
    constructor(deps) {
      super({
        ...deps,
        id: "word-scramble",
        title: "Word Scramble",
        instructions: "Click scrambled letters (or type on your keyboard) to spell each hidden word. Press Backspace to undo."
      });
      this.pool = [];
      this.current = null;
      this.letters = []; // { id, char, used }
      this.picked = []; // indices into this.letters
      this.solvedCount = 0;
      this.goalCount = 12;
    }

    onStart() {
      this.pool = [...SCRAMBLE_WORDS].sort(() => Math.random() - 0.5);
      this.solvedCount = 0;
      this.goalCount = this.isMarathon() ? 999 : 12;
      this.loadNextWord();

      this.on(this.mountEl, "click", (e) => {
        if (this.state !== "playing") return;
        const chip = e.target.closest("[data-let]");
        if (chip) {
          this.pickLetter(Number(chip.dataset.let));
          return;
        }
        const slot = e.target.closest("[data-slot]");
        if (slot) {
          this.unpickSlot(Number(slot.dataset.slot));
          return;
        }
        if (e.target.closest("#clearWordBtn")) {
          this.clearPicked();
        } else if (e.target.closest("#shuffleWordBtn")) {
          this.reshuffleLetters();
        }
      });

      this.on(window, "keydown", (e) => {
        if (this.state !== "playing") return;
        if (e.key === "Backspace") {
          e.preventDefault();
          if (this.picked.length) this.unpickSlot(this.picked.length - 1);
          return;
        }
        const ch = e.key.toUpperCase();
        if (/^[A-Z]$/.test(ch)) {
          const idx = this.letters.findIndex((l, i) => !l.used && l.char === ch && !this.picked.includes(i));
          if (idx !== -1) this.pickLetter(idx);
        }
      });
    }

    loadNextWord() {
      if (!this.pool.length) {
        this.pool = [...SCRAMBLE_WORDS].sort(() => Math.random() - 0.5);
      }
      this.current = this.pool.pop();
      const chars = this.current.word.split("");
      let scrambled = [...chars].sort(() => Math.random() - 0.5);
      if (scrambled.join("") === this.current.word && chars.length > 1) {
        scrambled = [...chars].reverse();
      }
      this.letters = scrambled.map((char, id) => ({ id, char, used: false }));
      this.picked = [];
      this.ui.setExtraHud(`Stage ${this.solvedCount + 1}/${this.isMarathon() ? "∞" : this.goalCount}`);
      this.render();
    }

    pickLetter(idx) {
      const item = this.letters[idx];
      if (!item || item.used) return;
      item.used = true;
      this.picked.push(idx);
      this.sound.beep(520, 0.05);
      this.render();
      this.checkWord();
    }

    unpickSlot(slotPos) {
      const letterIdx = this.picked[slotPos];
      if (letterIdx === undefined) return;
      this.letters[letterIdx].used = false;
      this.picked.splice(slotPos, 1);
      this.sound.beep(380, 0.04);
      this.render();
    }

    clearPicked() {
      this.letters.forEach((l) => { l.used = false; });
      this.picked = [];
      this.render();
    }

    reshuffleLetters() {
      this.clearPicked();
      this.letters.sort(() => Math.random() - 0.5);
      this.render();
    }

    checkWord() {
      if (this.picked.length < this.current.word.length) return;
      const guess = this.picked.map((i) => this.letters[i].char).join("");
      if (guess === this.current.word) {
        this.solvedCount += 1;
        this.addPoints(50);
        this.sound.beep(720, 0.1, "triangle");
        if (!this.isMarathon() && this.solvedCount >= this.goalCount) {
          return this.finish({ won: true, message: `Solved ${this.solvedCount} scrambled words!`, nextLevel: 2 });
        }
        this.setTimeoutSafe(() => this.loadNextWord(), 420);
      } else {
        this.sound.beep(210, 0.12, "sawtooth");
        this.setTimeoutSafe(() => this.clearPicked(), 420);
      }
    }

    render() {
      const slotsHtml = this.current.word
        .split("")
        .map((_, pos) => {
          const lIdx = this.picked[pos];
          const ch = lIdx !== undefined ? this.letters[lIdx].char : "";
          return `<button type="button" class="letter-slot ${ch ? "filled" : ""}" data-slot="${pos}">${ch}</button>`;
        })
        .join("");

      const poolHtml = this.letters
        .map(
          (l, idx) =>
            `<button type="button" class="letter-chip" data-let="${idx}" ${l.used ? "disabled" : ""}>${l.char}</button>`
        )
        .join("");

      this.mountEl.innerHTML = `
        <div class="scramble-box">
          <div class="scramble-hint">Hint: ${this.current.hint}</div>
          <div class="scramble-slots">${slotsHtml}</div>
          <div class="scramble-pool">${poolHtml}</div>
          <div class="scramble-actions">
            <button type="button" id="shuffleWordBtn">Shuffle</button>
            <button type="button" id="clearWordBtn">Clear</button>
          </div>
        </div>
      `;
    }
  }

  /* =========================================================================
     16. PUZZLE: CONNECT 4 (AI + LOCAL 1V1)
     ========================================================================= */
  class Connect4Game extends BaseGame {
    constructor(deps) {
      super({
        ...deps,
        id: "connect-4",
        title: "Connect 4",
        instructions: "Click a column (or press 1–7) to drop a disc. Connect 4 horizontally, vertically, or diagonally. Toggle 1v1 Local for 2 players!",
        controlsConfig: { pad: true, actionLabel: "Drop" }
      });
      this.rows = 6;
      this.cols = 7;
      this.grid = [];
      this.p1 = "R";
      this.p2 = "Y";
      this.turn = "R";
      this.aimCol = 3;
      this.p1Wins = 0;
      this.p2Wins = 0;
      this.round = 1;
      this.maxRounds = 5;
    }

    onStart() {
      this.round = 1;
      this.maxRounds = this.isMarathon() ? 99 : 5;
      this.p1Wins = 0;
      this.p2Wins = 0;
      this.aimCol = 3;
      this.resetBoard("R");
      this.bindInputs();
    }

    resetBoard(starter = "R") {
      this.grid = Array.from({ length: this.rows }, () => Array(this.cols).fill(null));
      this.turn = starter;
      this.winningCells = new Set();
      this.updateC4Hud();
      this.render();
    }

    updateC4Hud() {
      const cap = this.isMarathon() ? "∞" : this.maxRounds;
      if (this.isLocal1v1()) {
        const turnName = this.turn === "R" ? "P1 (Red)" : "P2 (Yellow)";
        this.ui.setExtraHud(`1v1 R${this.round}/${cap} | ${turnName} | R:${this.p1Wins} Y:${this.p2Wins}`);
      } else {
        this.ui.setExtraHud(`R${this.round}/${cap} | You(Red):${this.p1Wins} AI(Yellow):${this.p2Wins}`);
      }
    }

    bindInputs() {
      this.on(this.mountEl, "click", (e) => {
        if (this.state !== "playing") return;
        const cell = e.target.closest("[data-c4-col]");
        if (!cell) return;
        const col = Number(cell.dataset.c4Col);
        this.aimCol = col;
        this.dropInCol(col);
      });

      this.on(window, "keydown", (e) => {
        if (this.state !== "playing") return;
        if (e.key >= "1" && e.key <= "7") {
          e.preventDefault();
          const col = Number(e.key) - 1;
          this.aimCol = col;
          this.dropInCol(col);
        } else if (e.code === "ArrowLeft" || e.code === "KeyA") {
          e.preventDefault();
          this.aimCol = (this.aimCol + this.cols - 1) % this.cols;
          this.render();
        } else if (e.code === "ArrowRight" || e.code === "KeyD") {
          e.preventDefault();
          this.aimCol = (this.aimCol + 1) % this.cols;
          this.render();
        } else if (e.code === "Space" || e.code === "ArrowDown" || e.code === "KeyS") {
          e.preventDefault();
          this.dropInCol(this.aimCol);
        }
      });
    }

    onTouchDir(dir) {
      if (this.state !== "playing") return;
      if (dir === "left") {
        this.aimCol = (this.aimCol + this.cols - 1) % this.cols;
        this.render();
      } else if (dir === "right") {
        this.aimCol = (this.aimCol + 1) % this.cols;
        this.render();
      } else if (dir === "down") {
        this.dropInCol(this.aimCol);
      }
    }

    onTouchAction() {
      if (this.state === "playing") {
        this.dropInCol(this.aimCol);
      }
    }

    findAvailableRow(grid, col) {
      for (let r = this.rows - 1; r >= 0; r--) {
        if (grid[r][col] === null) return r;
      }
      return -1;
    }

    checkWinnerOnGrid(grid) {
      const dirs = [
        [0, 1],
        [1, 0],
        [1, 1],
        [1, -1]
      ];
      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          const p = grid[r][c];
          if (!p) continue;
          for (const [dr, dc] of dirs) {
            const line = [[r, c]];
            for (let k = 1; k < 4; k++) {
              const nr = r + dr * k;
              const nc = c + dc * k;
              if (nr >= 0 && nr < this.rows && nc >= 0 && nc < this.cols && grid[nr][nc] === p) {
                line.push([nr, nc]);
              } else {
                break;
              }
            }
            if (line.length === 4) return { winner: p, line };
          }
        }
      }
      const full = grid[0].every((cell) => cell !== null);
      if (full) return { winner: "draw", line: [] };
      return null;
    }

    chooseAiCol() {
      const validCols = [];
      for (let c = 0; c < this.cols; c++) {
        if (this.findAvailableRow(this.grid, c) !== -1) validCols.push(c);
      }
      if (!validCols.length) return -1;
      if (Math.random() > this.diff().aiSmartness) {
        return validCols[Math.floor(Math.random() * validCols.length)];
      }
      // Winning move for AI (Y)
      for (const c of validCols) {
        const r = this.findAvailableRow(this.grid, c);
        const copy = this.grid.map((row) => [...row]);
        copy[r][c] = this.p2;
        if (this.checkWinnerOnGrid(copy)?.winner === this.p2) return c;
      }
      // Block immediate win for Red (R)
      for (const c of validCols) {
        const r = this.findAvailableRow(this.grid, c);
        const copy = this.grid.map((row) => [...row]);
        copy[r][c] = this.p1;
        if (this.checkWinnerOnGrid(copy)?.winner === this.p1) return c;
      }
      if (validCols.includes(3)) return 3;
      return validCols[Math.floor(Math.random() * validCols.length)];
    }

    dropInCol(col) {
      if (this.state !== "playing") return;
      const row = this.findAvailableRow(this.grid, col);
      if (row === -1) return;

      const disc = this.turn;
      this.grid[row][col] = disc;
      this.sound.beep(disc === "R" ? 540 : 410, 0.07, disc === "R" ? "sine" : "triangle");

      const outcome = this.checkWinnerOnGrid(this.grid);
      if (outcome) {
        this.winningCells = new Set(outcome.line.map(([r, c]) => `${r},${c}`));
        this.render();
        return this.resolveRound(outcome.winner);
      }

      if (this.isLocal1v1()) {
        this.turn = disc === "R" ? "Y" : "R";
        this.updateC4Hud();
        this.render();
        return;
      }

      // Single-player: switch to AI
      this.turn = this.p2;
      this.updateC4Hud();
      this.render();

      const aiCol = this.chooseAiCol();
      if (aiCol !== -1) {
        const aiRow = this.findAvailableRow(this.grid, aiCol);
        if (aiRow !== -1) {
          this.grid[aiRow][aiCol] = this.p2;
          this.sound.beep(340, 0.07, "triangle");
          const aiOutcome = this.checkWinnerOnGrid(this.grid);
          if (aiOutcome) {
            this.winningCells = new Set(aiOutcome.line.map(([r, c]) => `${r},${c}`));
            this.render();
            return this.resolveRound(aiOutcome.winner);
          }
        }
      }
      this.turn = this.p1;
      this.updateC4Hud();
      this.render();
    }

    resolveRound(winner) {
      if (this.isLocal1v1()) {
        if (winner === "R") {
          this.p1Wins += 1;
          this.addPoints(120);
        } else if (winner === "Y") {
          this.p2Wins += 1;
          this.addPoints(120);
        } else {
          this.addPoints(40);
        }

        if (!this.isMarathon() && this.round >= this.maxRounds) {
          const champ =
            this.p1Wins === this.p2Wins
              ? "Tie Series!"
              : this.p1Wins > this.p2Wins
              ? "Player 1 (Red) Wins!"
              : "Player 2 (Yellow) Wins!";
          return this.finish({
            won: this.p1Wins >= this.p2Wins,
            message: `${champ} (${this.p1Wins} - ${this.p2Wins})`,
            nextLevel: this.startLevel() + 1
          });
        }

        this.round += 1;
        const nextStarter = this.round % 2 === 1 ? "R" : "Y";
        this.setTimeoutSafe(() => this.resetBoard(nextStarter), 700);
        return;
      }

      if (winner === this.p1) {
        this.p1Wins += 1;
        this.addPoints(120);
      } else if (winner === this.p2) {
        this.p2Wins += 1;
      } else {
        this.addPoints(40);
      }

      if (!this.isMarathon() && this.round >= this.maxRounds) {
        const wonSeries = this.p1Wins >= this.p2Wins;
        return this.finish({
          won: wonSeries,
          message: `Series finished (${this.p1Wins}W - ${this.p2Wins}L)!`,
          nextLevel: wonSeries ? this.startLevel() + 1 : null
        });
      }

      this.round += 1;
      this.setTimeoutSafe(() => this.resetBoard("R"), 700);
    }

    render() {
      let cellsHtml = "";
      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          const v = this.grid[r][c];
          const isWin = this.winningCells && this.winningCells.has(`${r},${c}`);
          const isAim = c === this.aimCol;
          const discClass = v === "R" ? "disc-red" : v === "Y" ? "disc-yellow" : "";
          cellsHtml += `<button type="button" class="c4-cell ${isAim ? "aim-col" : ""} ${isWin ? "win-cell" : ""}" data-c4-col="${c}" ${
            this.state !== "playing" ? "disabled" : ""
          }><span class="c4-disc ${discClass}"></span></button>`;
        }
      }

      this.mountEl.innerHTML = `
        <div class="c4-wrap">
          <div class="c4-board">${cellsHtml}</div>
        </div>
      `;
    }
  }

  /* =========================================================================
     HUB CONTROLLER
     ========================================================================= */
  function initHub() {
    const accounts = new AccountManager();
    const store = new ProgressStore("miniGamesHubComplete_v1", accounts.getCurrentUser());
    const sound = new SoundFX(store);

    const catalogEl = document.getElementById("gamesCatalog");
    const stageEl = document.getElementById("gameStage");
    const mountEl = document.getElementById("gameMount");
    const titleEl = document.getElementById("activeGameTitle");
    const extraHudEl = document.getElementById("extraHudSlot");
    const scoreEl = document.getElementById("scoreValue");
    const bestEl = document.getElementById("bestValue");
    const howToPlayBox = document.getElementById("howToPlayBox");
    const overlayEl = document.getElementById("gameOverlay");
    const overlayTitle = document.getElementById("overlayTitle");
    const overlayMessage = document.getElementById("overlayMessage");
    const overlayActionBtn = document.getElementById("overlayActionBtn");
    const pauseResumeBtn = document.getElementById("pauseResumeBtn");
    const restartGameBtn = document.getElementById("restartGameBtn");
    const howToPlayBtn = document.getElementById("howToPlayBtn");
    const backToMenuBtn = document.getElementById("backToMenuBtn");
    const difficultyGroup = document.getElementById("difficultyGroup");
    const activeDiffBadge = document.getElementById("activeDiffBadge");
    const categoryTabs = document.getElementById("categoryTabs");
    const gameSearchInput = document.getElementById("gameSearchInput");
    const emptyFilterState = document.getElementById("emptyFilterState");
    const resetFiltersBtn = document.getElementById("resetFiltersBtn");
    const overlayMenuBtn = document.getElementById("overlayMenuBtn");
    const countAllEl = document.getElementById("countAll");
    const countFavEl = document.getElementById("countFav");
    const totalBestScoreEl = document.getElementById("totalBestScore");
    const totalGamesPlayedEl = document.getElementById("totalGamesPlayed");
    const summaryFavCountEl = document.getElementById("summaryFavCount");
    const randomGameBtn = document.getElementById("randomGameBtn");
    const streakBadgeEl = document.getElementById("streakBadge");
    let sessionMode = "standard";
    let local1v1Enabled = false;
    const local1v1Btn = document.getElementById("local1v1Btn");
    local1v1Btn?.addEventListener("click", () => {
      local1v1Enabled = !local1v1Enabled;
      local1v1Btn.classList.toggle("is-active", local1v1Enabled);
      local1v1Btn.setAttribute("data-1v1", local1v1Enabled ? "on" : "off");
      if (activeGame) activeGame.restart();
    });
    let winStreak = 0;
    const syncStreakUI = () => {
      if (streakBadgeEl) streakBadgeEl.textContent = `Streak: ${winStreak}`;
    };
    const soundToggleBtn = document.getElementById("soundToggleBtn");
    const touchPad = document.getElementById("touchPad");
    const touchActionBtn = document.getElementById("touchActionBtn");

    if (!catalogEl || !stageEl || !mountEl) return;

    const authStatusBadge = document.getElementById("authStatusBadge");
    const openAuthBtn = document.getElementById("openAuthBtn");
    const signOutBtn = document.getElementById("signOutBtn");
    const authModal = document.getElementById("authModal");
    const closeAuthBtn = document.getElementById("closeAuthBtn");
    const authCancelBtn = document.getElementById("authCancelBtn");
    const tabLoginBtn = document.getElementById("tabLoginBtn");
    const tabSignupBtn = document.getElementById("tabSignupBtn");
    const authForm = document.getElementById("authForm");
    const authUsername = document.getElementById("authUsername");
    const authPassword = document.getElementById("authPassword");
    const authErrorMsg = document.getElementById("authErrorMsg");
    const authSubmitBtn = document.getElementById("authSubmitBtn");
    let authMode = "login";

    const syncAuthUI = () => {
      const user = accounts.getCurrentUser();
      if (authStatusBadge) {
        authStatusBadge.textContent = user ? `Signed in: ${user}` : "Guest";
        authStatusBadge.classList.toggle("is-signed-in", Boolean(user));
      }
      if (openAuthBtn) openAuthBtn.classList.toggle("hidden", Boolean(user));
      if (signOutBtn) signOutBtn.classList.toggle("hidden", !user);
    };

    const setAuthMode = (mode) => {
      authMode = mode === "signup" ? "signup" : "login";
      tabLoginBtn?.classList.toggle("is-active", authMode === "login");
      tabSignupBtn?.classList.toggle("is-active", authMode === "signup");
      if (authSubmitBtn) authSubmitBtn.textContent = authMode === "signup" ? "Sign Up" : "Log In";
      if (authErrorMsg) {
        authErrorMsg.textContent = "";
        authErrorMsg.classList.add("hidden");
      }
    };

    const closeAuthModal = () => {
      authModal?.classList.add("hidden");
      if (authForm) authForm.reset();
    };

    openAuthBtn?.addEventListener("click", () => {
      setAuthMode("login");
      authModal?.classList.remove("hidden");
      authUsername?.focus();
    });

    tabLoginBtn?.addEventListener("click", () => setAuthMode("login"));
    tabSignupBtn?.addEventListener("click", () => setAuthMode("signup"));
    closeAuthBtn?.addEventListener("click", closeAuthModal);
    authCancelBtn?.addEventListener("click", closeAuthModal);

    authForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const res =
        authMode === "signup"
          ? accounts.signUp(authUsername?.value, authPassword?.value)
          : accounts.logIn(authUsername?.value, authPassword?.value);
      if (!res.ok) {
        if (authErrorMsg) {
          authErrorMsg.textContent = res.error;
          authErrorMsg.classList.remove("hidden");
        }
        return;
      }
      store.setUser(res.username);
      syncAuthUI();

    const languageGroup = document.getElementById("languageGroup");
    let currentLang = "en";
    try {
      const savedLang = localStorage.getItem("arcadeVaultLang_v1");
      if (savedLang && TRANSLATIONS[savedLang]) currentLang = savedLang;
    } catch {}

    const applyLanguage = (lang) => {
      currentLang = TRANSLATIONS[lang] ? lang : "en";
      try {
        localStorage.setItem("arcadeVaultLang_v1", currentLang);
      } catch {}
      const t = TRANSLATIONS[currentLang];
      document.documentElement.lang = currentLang;
      document.documentElement.dir = t.dir;

      languageGroup?.querySelectorAll("[data-lang]").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.lang === currentLang);
      });

      const h1 = document.querySelector(".hub-header h1");
      if (h1) h1.textContent = t.title;
      const sub = document.querySelector(".hub-header .subtitle");
      if (sub) sub.textContent = t.subtitle;

      const diffLabels = document.querySelectorAll(".control-label");
      if (diffLabels[0]) diffLabels[0].textContent = t.diffLabel;
      if (diffLabels[1]) diffLabels[1].textContent = t.langLabel;

      const diffMap = { easy: t.easy, medium: t.medium, hard: t.hard };
      difficultyGroup?.querySelectorAll("[data-diff]").forEach((btn) => {
        if (diffMap[btn.dataset.diff]) btn.textContent = diffMap[btn.dataset.diff];
      });

      if (openAuthBtn) openAuthBtn.textContent = t.loginSignup;
      if (signOutBtn) signOutBtn.textContent = t.signOut;

      const heroEyebrow = document.querySelector(".hero-eyebrow");
      if (heroEyebrow) heroEyebrow.textContent = t.eyebrow;
      const heroH2 = document.querySelector(".hero-copy h2");
      if (heroH2) heroH2.textContent = t.heroTitle;
      const heroP = document.querySelector(".hero-copy p");
      if (heroP) heroP.textContent = t.heroDesc;

      const chipLabels = document.querySelectorAll(".summary-chip .chip-label");
      if (chipLabels[0]) chipLabels[0].textContent = t.totalBest;
      if (chipLabels[1]) chipLabels[1].textContent = t.gamesPlayed;
      if (chipLabels[2]) chipLabels[2].textContent = t.favoritesLabel;
      if (randomGameBtn) randomGameBtn.textContent = t.surpriseMe;

      const catTextMap = {
        all: t.allGames,
        favorites: t.catFavorites,
        puzzle: t.catPuzzle,
        arcade: t.catArcade,
        racing: t.catRacing,
        platform: t.catPlatform
      };
      categoryTabs?.querySelectorAll("[data-cat]").forEach((tab) => {
        const key = tab.dataset.cat;
        const badge = tab.querySelector(".count-pill");
        if (catTextMap[key]) {
          tab.childNodes[0].textContent = catTextMap[key] + (badge ? " " : "");
        }
      });

      if (gameSearchInput) gameSearchInput.placeholder = t.searchPlaceholder;
      document.querySelectorAll(".play-btn").forEach((b) => { b.textContent = t.playNow; });

      const lbEyebrow = document.querySelector(".leaderboard-header .hero-eyebrow");
      if (lbEyebrow) lbEyebrow.textContent = t.leaderboardEyebrow;
      const lbH3 = document.querySelector(".leaderboard-header h3");
      if (lbH3) lbH3.textContent = t.leaderboardTitle;
      const allOpt = leaderboardGameFilter?.querySelector('option[value="all"]');
      if (allOpt) allOpt.textContent = t.allGamesOpt;
      if (clearLeaderboardBtn) clearLeaderboardBtn.textContent = t.clearBoard;

      const ths = document.querySelectorAll(".leaderboard-table th");
      if (ths[0]) ths[0].textContent = t.colRank;
      if (ths[1]) ths[1].textContent = t.colGame;
      if (ths[2]) ths[2].textContent = t.colMode;
      if (ths[3]) ths[3].textContent = t.colDiff;
      if (ths[4]) ths[4].textContent = t.colScore;

      if (backToMenuBtn) backToMenuBtn.textContent = t.backToMenu;
      const statLabels = document.querySelectorAll(".stage-topbar .stat-label");
      if (statLabels[0]) statLabels[0].textContent = t.scoreLabel;
      if (statLabels[1]) statLabels[1].textContent = t.bestLabel;

      if (restartGameBtn) restartGameBtn.textContent = t.restartBtn;
      if (howToPlayBtn) howToPlayBtn.textContent = t.howToPlayBtn;
      const howHeading = howToPlayBox?.querySelector("strong");
      if (howHeading) howHeading.textContent = t.howToPlayHeading;

      const modeLbl = document.querySelector(".mode-label");
      if (modeLbl) modeLbl.textContent = t.modeLabel;
      const modeNames = {
        standard: t.modeStandard,
        marathon: t.modeMarathon,
        infinite: t.modeInfinite
      };
      document.querySelectorAll("[data-mode]").forEach((b) => {
        if (modeNames[b.dataset.mode]) b.textContent = modeNames[b.dataset.mode];
      });
      if (local1v1Btn) local1v1Btn.textContent = t.mode1v1;

      const modalTitle = document.getElementById("authModalTitle");
      if (modalTitle) modalTitle.textContent = t.authModalTitle;
      if (tabLoginBtn) tabLoginBtn.textContent = t.tabLogin;
      if (tabSignupBtn) tabSignupBtn.textContent = t.tabSignup;
      const fieldSpans = authForm?.querySelectorAll(".auth-field span");
      if (fieldSpans?.[0]) fieldSpans[0].textContent = t.usernameLabel;
      if (fieldSpans?.[1]) fieldSpans[1].textContent = t.passwordLabel;
      if (authUsername) authUsername.placeholder = t.usernamePlaceholder;
      if (authPassword) authPassword.placeholder = t.passwordPlaceholder;
      if (authCancelBtn) authCancelBtn.textContent = t.cancelBtn;
      setAuthMode(authMode);

      const user = accounts.getCurrentUser();
      if (authStatusBadge) {
        authStatusBadge.textContent = user ? `${t.signedInPrefix}${user}` : t.guest;
      }
      if (streakBadgeEl) {
        streakBadgeEl.textContent = `${t.streakPrefix}${winStreak}`;
      }
      if (soundToggleBtn) {
        const lbl = soundToggleBtn.querySelector("span:last-child");
        if (lbl) lbl.textContent = store.data.soundEnabled ? t.soundOn : t.soundOff;
      }

      const overlayTitleText = overlayTitle?.textContent || "";
      if (overlayTitleText === "Paused") overlayTitle.textContent = currentLang === "ar" ? "متوقف مؤقتاً" : currentLang === "fr" ? "En pause" : "Paused";
      if (overlayTitleText === "Victory!") overlayTitle.textContent = currentLang === "ar" ? "فوز!" : currentLang === "fr" ? "Victoire !" : "Victory!";
      if (overlayTitleText === "Game Over") overlayTitle.textContent = currentLang === "ar" ? "انتهت اللعبة" : currentLang === "fr" ? "Partie terminée" : "Game Over";
      if (overlayActionBtn?.textContent === "Resume") overlayActionBtn.textContent = t.resumeBtn;
      if (overlayActionBtn?.textContent === "Play Again") overlayActionBtn.textContent = currentLang === "ar" ? "العب مجدداً" : currentLang === "fr" ? "Rejouer" : "Play Again";
      if (overlayMenuBtn) overlayMenuBtn.textContent = currentLang === "ar" ? "العودة للقائمة" : currentLang === "fr" ? "Retour au menu" : "Back to Hub";

    };

    languageGroup?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lang]");
      if (!btn) return;
      const chosen = btn.dataset.lang;
      languageGroup.querySelectorAll("[data-lang]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      applyLanguage(chosen);
    });

    applyLanguage(currentLang);
      closeAuthModal();
      refreshCatalog();
      if (activeGame) activeGame.restart();
    });

    signOutBtn?.addEventListener("click", () => {
      accounts.signOut();
      store.setUser(null);
      syncAuthUI();
      refreshCatalog();
      if (activeGame) activeGame.restart();
    });

    syncAuthUI();


    const boardWrapperEl = document.querySelector(".board-wrapper");
    const ui = {
      setScore: (n) => {
        if (scoreEl) {
          scoreEl.textContent = String(n);
          scoreEl.classList.remove("score-pulse");
          void scoreEl.offsetWidth;
          scoreEl.classList.add("score-pulse");
        }
      },
      setBest: (n) => { if (bestEl) bestEl.textContent = String(n); },
      setExtraHud: (txt) => { if (extraHudEl) extraHudEl.textContent = txt; },
      getMode: () => sessionMode,
      isLocal1v1: () => local1v1Enabled,
      spawnPopup: (label, tone = "accent") => {
        if (!boardWrapperEl) return;
        const pop = document.createElement("div");
        pop.className = `score-popup tone-${tone}`;
        pop.textContent = label;
        boardWrapperEl.appendChild(pop);
        window.setTimeout(() => pop.remove(), 820);
      },
      showOverlay: (title, msg, btnLabel) => {
        if (!overlayEl) return;
        if (title === "Victory!") {
          winStreak += 1;
          syncStreakUI();
        } else if (title === "Game Over") {
          winStreak = 0;
          syncStreakUI();
        }
        const tagEl = document.getElementById("overlayTag");
        if (tagEl) tagEl.textContent = title.toUpperCase();
        overlayTitle.textContent = title;
        overlayMessage.textContent = msg;
        overlayActionBtn.textContent = btnLabel || "Restart";
        overlayEl.classList.remove("hidden");
      },
      hideOverlay: () => {
        if (overlayEl) overlayEl.classList.add("hidden");
      },
      configureTouch: ({ pad, actionLabel }) => {
        if (!touchPad) return;
        const showAny = Boolean(pad || actionLabel);
        touchPad.classList.toggle("hidden", !showAny);
        touchPad.querySelectorAll("[data-dir]").forEach((btn) => {
          btn.classList.toggle("hidden", !pad);
        });
        if (touchActionBtn) {
          touchActionBtn.classList.toggle("hidden", !actionLabel);
          if (actionLabel) touchActionBtn.textContent = actionLabel;
        }
      }
    };

    const factories = {
      "sudoku": () => new SudokuGame({ store, sound, ui, mountEl }),
      "memory-cards": () => new MemoryCardsGame({ store, sound, ui, mountEl }),
      "tic-tac-toe": () => new TicTacToeGame({ store, sound, ui, mountEl }),
      "game-2048": () => new Game2048({ store, sound, ui, mountEl }),
      "minesweeper": () => new MinesweeperGame({ store, sound, ui, mountEl }),
      "snake": () => new SnakeGame({ store, sound, ui, mountEl }),
      "flappy-bird": () => new FlappyBirdGame({ store, sound, ui, mountEl }),
      "breakout": () => new BreakoutGame({ store, sound, ui, mountEl }),
      "space-shooter": () => new SpaceShooterGame({ store, sound, ui, mountEl }),
      "pong": () => new PongGame({ store, sound, ui, mountEl }),
      "racing": () => new RacingGame({ store, sound, ui, mountEl }),
      "platformer": () => new PlatformerGame({ store, sound, ui, mountEl }),
      "simon-says": () => new SimonSequenceGame({ store, sound, ui, mountEl }),
      "color-dash": () => new ColorDashGame({ store, sound, ui, mountEl }),
      "word-scramble": () => new WordScrambleGame({ store, sound, ui, mountEl }),
      "connect-4": () => new Connect4Game({ store, sound, ui, mountEl })
    };

    let activeGame = null;

    let activeCategory = "all";
    let searchQuery = "";

    const syncDifficultyUI = () => {
      const current = store.data.difficulty;
      if (difficultyGroup) {
        difficultyGroup.querySelectorAll("[data-diff]").forEach((btn) => {
          btn.classList.toggle("is-active", btn.dataset.diff === current);
        });
      }
      if (activeDiffBadge) {
        activeDiffBadge.textContent = DIFFICULTY_SETTINGS[current]?.label || "Medium";
      }
    };

    const applyCatalogFilters = () => {
      const cards = Array.from(document.querySelectorAll("[data-game-card]"));
      let visibleCount = 0;
      cards.forEach((card) => {
        const id = card.getAttribute("data-game-card");
        const cat = card.getAttribute("data-cat");
        const title = card.querySelector("h2")?.textContent.toLowerCase() || "";
        const desc = card.querySelector("p")?.textContent.toLowerCase() || "";
        const matchesCat =
          activeCategory === "all" ||
          cat === activeCategory ||
          (activeCategory === "favorites" && store.data.favorites.includes(id));
        const matchesSearch = !searchQuery || title.includes(searchQuery) || desc.includes(searchQuery);
        const show = matchesCat && matchesSearch;
        card.classList.toggle("hidden", !show);
        if (show) visibleCount++;
      });
      if (emptyFilterState) {
        emptyFilterState.classList.toggle("hidden", visibleCount > 0);
      }
    };

    const refreshCatalog = () => {
      const gameIds = Object.keys(factories);
      let sumBest = 0;
      let sumPlayed = 0;
      gameIds.forEach((gid) => {
        const gs = store.getStats(gid);
        sumBest += gs.highScore || 0;
        sumPlayed += gs.played || 0;
      });
      if (totalBestScoreEl) totalBestScoreEl.textContent = String(sumBest);
      if (totalGamesPlayedEl) totalGamesPlayedEl.textContent = String(sumPlayed);
      if (summaryFavCountEl) summaryFavCountEl.textContent = String(store.data.favorites.length);

      const totalCards = document.querySelectorAll("[data-game-card]").length;
      if (countAllEl) countAllEl.textContent = String(totalCards);
      if (countFavEl) countFavEl.textContent = String(store.data.favorites.length);

      document.querySelectorAll("[data-stats]").forEach((el) => {
        const id = el.getAttribute("data-stats");
        const s = store.getStats(id);
        el.textContent = `Best: ${s.highScore} · Played: ${s.played}`;
      });
      document.querySelectorAll("[data-level]").forEach((el) => {
        const id = el.getAttribute("data-level");
        const s = store.getStats(id);
        el.textContent = `Lv.${s.unlockedLevel}`;
      });
      document.querySelectorAll("[data-fav]").forEach((btn) => {
        const id = btn.getAttribute("data-fav");
        const fav = store.data.favorites.includes(id);
        btn.classList.toggle("is-fav", fav);
        btn.textContent = fav ? "★" : "☆";
      });
      syncDifficultyUI();
      applyCatalogFilters();
      renderLeaderboard();
    };

    difficultyGroup?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-diff]");
      if (!btn) return;
      store.setDifficulty(btn.dataset.diff);
      syncDifficultyUI();
      if (activeGame) activeGame.restart();
    });

    categoryTabs?.addEventListener("click", (e) => {
      const tab = e.target.closest("[data-cat]");
      if (!tab) return;
      activeCategory = tab.dataset.cat;
      categoryTabs.querySelectorAll("[data-cat]").forEach((t) => {
        t.classList.toggle("is-active", t === tab);
      });
      applyCatalogFilters();
    });

    gameSearchInput?.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      applyCatalogFilters();
    });

    resetFiltersBtn?.addEventListener("click", () => {
      activeCategory = "all";
      searchQuery = "";
      if (gameSearchInput) gameSearchInput.value = "";
      categoryTabs?.querySelectorAll("[data-cat]").forEach((t) => {
        t.classList.toggle("is-active", t.dataset.cat === "all");
      });
      applyCatalogFilters();
    });

    if (soundToggleBtn) {
      const syncSound = () => {
        const on = store.data.soundEnabled;
        soundToggleBtn.classList.toggle("is-muted", !on);
        soundToggleBtn.setAttribute("aria-pressed", String(on));
        const labelSpan = soundToggleBtn.querySelector("span:last-child");
        if (labelSpan) labelSpan.textContent = `Sound: ${on ? "ON" : "OFF"}`;
      };
      syncSound();
      soundToggleBtn.addEventListener("click", () => {
        store.toggleSound();
        syncSound();
      });
    }

    const launchGameById = (id) => {
      const factory = factories[id];
      if (!factory) return;

      if (activeGame) activeGame.destroy();
      activeGame = factory();
      titleEl.textContent = activeGame.title;
      const thumbEl = document.getElementById("activeGameThumb");
      const cardImg = document.querySelector(`[data-game-card="${id}"] .card-cover img`);
      if (thumbEl && cardImg) { thumbEl.src = cardImg.getAttribute("src"); thumbEl.alt = activeGame.title; }
      const howText = document.getElementById("howToPlayText");
      if (howText) howText.textContent = activeGame.instructions;
      else howToPlayBox.textContent = activeGame.instructions;
      howToPlayBox.classList.add("hidden");
      pauseResumeBtn.textContent = "Pause";

      catalogEl.classList.add("hidden");
      stageEl.classList.remove("hidden");
      activeGame.start();
    };

    document.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sessionMode = btn.dataset.mode || "standard";
        document.querySelectorAll("[data-mode]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        if (activeGame) activeGame.restart();
      });
    });

    randomGameBtn?.addEventListener("click", () => {
      const visibleIds = Array.from(document.querySelectorAll("[data-game-card]:not(.hidden)"))
        .map((el) => el.getAttribute("data-game-card"))
        .filter(Boolean);
      const pool = visibleIds.length ? visibleIds : Object.keys(factories);
      const picked = pool[Math.floor(Math.random() * pool.length)];
      launchGameById(picked);
    });

    catalogEl.addEventListener("click", (e) => {
      const favBtn = e.target.closest("[data-fav]");
      if (favBtn) {
        store.toggleFavorite(favBtn.getAttribute("data-fav"));
        window.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement !== gameSearchInput && !stageEl.classList.contains("hidden") === false) {
        e.preventDefault();
        gameSearchInput?.focus();
      } else if (e.key === "Escape" && activeGame) {
        if (activeGame.state === "playing") {
          activeGame.pause();
          pauseResumeBtn.textContent = "Resume";
        } else if (activeGame.state === "paused") {
          activeGame.resume();
          pauseResumeBtn.textContent = "Pause";
        }
      }
    });

    refreshCatalog();
        return;
      }

      const playBtn = e.target.closest("[data-play]");
      if (!playBtn) return;

      launchGameById(playBtn.getAttribute("data-play"));
    });

    pauseResumeBtn?.addEventListener("click", () => {
      if (!activeGame) return;
      if (activeGame.state === "playing") {
        activeGame.pause();
        pauseResumeBtn.textContent = "Resume";
      } else if (activeGame.state === "paused") {
        activeGame.resume();
        pauseResumeBtn.textContent = "Pause";
      }
    });

    restartGameBtn?.addEventListener("click", () => {
      if (!activeGame) return;
      pauseResumeBtn.textContent = "Pause";
      activeGame.restart();
    });

    howToPlayBtn?.addEventListener("click", () => {
      howToPlayBox.classList.toggle("hidden");
    });

    overlayActionBtn?.addEventListener("click", () => {
      if (!activeGame) return;
      if (activeGame.state === "paused") {
        activeGame.resume();
        pauseResumeBtn.textContent = "Pause";
      } else {
        pauseResumeBtn.textContent = "Pause";
        activeGame.restart();
      }
    });

    touchPad?.addEventListener("click", (e) => {
      if (!activeGame) return;
      const dirBtn = e.target.closest("[data-dir]");
      if (dirBtn) activeGame.onTouchDir(dirBtn.dataset.dir);
    });

    touchActionBtn?.addEventListener("click", () => {
      if (activeGame) activeGame.onTouchAction();
    });

    overlayMenuBtn?.addEventListener("click", () => {
      backToMenuBtn?.click();
    });

    backToMenuBtn?.addEventListener("click", () => {
      if (activeGame) {
        activeGame.destroy();
        activeGame = null;
      }
      stageEl.classList.add("hidden");
      catalogEl.classList.remove("hidden");
      refreshCatalog();
    });

    const leaderboardBody = document.getElementById("leaderboardBody");
    const leaderboardGameFilter = document.getElementById("leaderboardGameFilter");
    const clearLeaderboardBtn = document.getElementById("clearLeaderboardBtn");

    if (leaderboardGameFilter) {
      Object.entries(factories).forEach(([id, fn]) => {
        const opt = document.createElement("option");
        opt.value = id;
        const sampleTitle = document.querySelector(`[data-game-card="${id}"] h2`)?.textContent || id;
        opt.textContent = sampleTitle;
        leaderboardGameFilter.appendChild(opt);
      });
      leaderboardGameFilter.addEventListener("change", () => renderLeaderboard());
    }

    clearLeaderboardBtn?.addEventListener("click", () => {
      store.clearLeaderboard();
      renderLeaderboard();
    });

    function renderLeaderboard() {
      if (!leaderboardBody) return;
      const filterGame = leaderboardGameFilter?.value || "all";
      const list = (store.data.leaderboard || [])
        .filter((row) => filterGame === "all" || row.gameId === filterGame)
        .slice(0, 12);

      if (!list.length) {
        leaderboardBody.innerHTML = `<tr><td colspan="5" class="lb-empty">No runs recorded yet. Finish a game to claim a spot!</td></tr>`;
        return;
      }

      leaderboardBody.innerHTML = list
        .map((row, idx) => {
          const modeLabel = row.mode === "infinite" ? "Infinite" : row.mode === "marathon" ? "Marathon" : "Standard";
          const diffLabel = (row.difficulty || "medium").toUpperCase();
          return `
            <tr>
              <td class="lb-rank">#${idx + 1}</td>
              <td>${row.gameTitle}</td>
              <td><span class="lb-mode lb-mode-${row.mode || "standard"}">${modeLabel}</span></td>
              <td>${diffLabel}</td>
              <td class="lb-score">${row.score}</td>
            </tr>
          `;
        })
        .join("");
    }

    refreshCatalog();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHub);
  } else {
    initHub();
  }
})();
