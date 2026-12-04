(() => {
  "use strict";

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

  class ProgressStore {
    constructor(key = "miniGamesHubComplete_v1") {
      this.key = key;
      this.data = this._load();
    }

    _defaults() {
      return {
        difficulty: "medium",
        soundEnabled: true,
        favorites: [],
        games: {}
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

    recordResult(gameId, { score = 0, won = false, nextLevel = null }) {
      const s = this.getStats(gameId);
      if (score > s.highScore) s.highScore = score;
      if (won) s.completed += 1;
      if (typeof nextLevel === "number" && nextLevel > s.unlockedLevel) {
        s.unlockedLevel = nextLevel;
      }
      this._save();
      return s;
    }
  }

  class SoundFX {
    constructor(store) {
      this.store = store;
      this.ctx = null;
    }

    beep(freq = 440, duration = 0.09, type = "sine") {
      if (!this.store.data.soundEnabled) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.ctx) this.ctx = new AudioCtx();
      if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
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

    addPoints(pts) {
      if (this.state !== "playing" || pts <= 0) return;
      this.score += Math.round(pts * this.diff().scoreMultiplier);
      this.ui.setScore(this.score);
    }

    isMarathon() {
      return Boolean(this.ui.getMode && this.ui.getMode() === "marathon");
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
      const stats = this.store.recordResult(this.id, { score: this.score, won, nextLevel });
      this.ui.setBest(stats.highScore);
      this.sound.beep(won ? 660 : 200, 0.22, won ? "triangle" : "sawtooth");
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
      this.mistakes = 0;
      this.selected = null;
      this.generatePuzzle();
      this.render();
      this.bindEvents();
      this.ui.setExtraHud("Mistakes: 0");
    }

    generatePuzzle() {
      const digits = [1,2,3,4,5,6,7,8,9];
      const perm = [...digits].sort(() => Math.random() - 0.5);
      const map = {};
      digits.forEach((d, idx) => { map[d] = perm[idx]; });
      this.solution = BASE_SUDOKU.map((row) => row.map((v) => map[v]));

      const clues = this.diff().sudokuClues;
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
          this.ui.setExtraHud(`Mistakes: ${this.mistakes}`);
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
      this.finish({ won: true, message: "Puzzle solved cleanly!" });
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
      this.symbols = ["🚀", "🎯", "💎", "🔥", "⚡", "🍀", "🎸", " crown".trim()];
      this.cards = [];
      this.flipped = [];
      this.attempts = 0;
      this.maxAttempts = 24;
      this.locked = false;
    }

    onStart() {
      const limits = { easy: 32, medium: 24, hard: 18 };
      this.maxAttempts = limits[this.store.data.difficulty] || 24;
      this.attempts = 0;
      this.flipped = [];
      this.locked = false;

      const deck = [...this.symbols, ...this.symbols]
        .sort(() => Math.random() - 0.5)
        .map((sym, idx) => ({ id: idx, sym, matched: false }));
      this.cards = deck;
      this.ui.setExtraHud(`Attempts: 0/${this.maxAttempts}`);
      this.render();

      this.on(this.mountEl, "click", (e) => {
        if (this.state !== "playing" || this.locked) return;
        const btn = e.target.closest("[data-card]");
        if (!btn) return;
        this.flipCard(Number(btn.dataset.card));
      });
    }

    flipCard(idx) {
      const card = this.cards[idx];
      if (!card || card.matched || this.flipped.includes(idx)) return;

      this.flipped.push(idx);
      this.sound.beep(500, 0.06);
      this.render();

      if (this.flipped.length === 2) {
        this.attempts += 1;
        this.ui.setExtraHud(`Attempts: ${this.attempts}/${this.maxAttempts}`);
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
            this.finish({ won: true, message: `Matched all pairs in ${this.attempts} attempts!` });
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
      this.board = Array(9).fill(null);
      this.render();
      this.on(this.mountEl, "click", (e) => {
        const cell = e.target.closest("[data-cell]");
        if (!cell || this.state !== "playing") return;
        this.makeMove(Number(cell.dataset.cell));
      });
    }

    makeMove(idx) {
      if (idx < 0 || idx > 8 || this.board[idx] !== null) return;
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
      if (winner === this.human) {
        this.addPoints(100);
        this.finish({ won: true, message: "You beat the AI!" });
      } else if (winner === this.ai) {
        this.finish({ won: false, message: "AI won this round." });
      } else {
        this.addPoints(25);
        this.finish({ won: true, message: "Draw game! +25 bonus." });
      }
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
      this.grid = Array.from({ length: 4 }, () => Array(4).fill(0));
      this.spawn();
      this.spawn();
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
          if (val >= 2048) this.won = true;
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
      this.mines = this.diff().minesCount;
      this.flagMode = false;
      this.initBoard();
      this.render();
      this.updateHud();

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
        this.addPoints(150);
        this.finish({ won: true, message: "All safe squares cleared!" });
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
      this.ui.setExtraHud(`Mines: ${this.mines} | Flags: ${flags}`);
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
      this.snake = [{ x: 5, y: 10 }, { x: 4, y: 10 }, { x: 3, y: 10 }];
      this.dir = { x: 1, y: 0 };
      this.nextDir = { x: 1, y: 0 };
      this.moveAccum = 0;
      this.placeFood();
      this.draw();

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

    placeFood() {
      const occupied = new Set(this.snake.map((s) => `${s.x},${s.y}`));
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
      if (this.snake.some((seg) => seg.x === head.x && seg.y === head.y)) {
        return this.finish({ won: false, message: "Ran into your own tail!" });
      }

      this.snake.unshift(head);
      if (head.x === this.food.x && head.y === this.food.y) {
        this.addPoints(20);
        this.sound.beep(620, 0.07, "triangle");
        this.placeFood();
      } else {
        this.snake.pop();
      }
      this.draw();
    }

    draw() {
      const ctx = this.ctx;
      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, this.size * this.cell, this.size * this.cell);

      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(
        (this.food.x + 0.5) * this.cell,
        (this.food.y + 0.5) * this.cell,
        this.cell * 0.4,
        0,
        Math.PI * 2
      );
      ctx.fill();

      this.snake.forEach((seg, idx) => {
        ctx.fillStyle = idx === 0 ? "#4ade80" : "#22c55e";
        ctx.fillRect(seg.x * this.cell + 1, seg.y * this.cell + 1, this.cell - 2, this.cell - 2);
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
      this.draw();

      const flap = () => {
        if (this.state === "playing") {
          this.vy = -290;
          this.sound.beep(540, 0.05);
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
      const gap = 128;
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
      const pipeSpeed = 155 * mult;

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
          this.addPoints(20);
          this.sound.beep(680, 0.06, "triangle");
          if (!this.isMarathon() && this.score >= this.targetScore * this.diff().scoreMultiplier) {
            this.draw();
            return this.finish({ won: true, message: "Cleared the obstacle course!" });
          }
        }
      }

      this.pipes = this.pipes.filter((p) => p.x + p.w > -20);
      this.draw();
    }

    draw() {
      const ctx = this.ctx;
      ctx.fillStyle = "#082f49";
      ctx.fillRect(0, 0, this.w, this.h);

      ctx.fillStyle = "#22c55e";
      for (const p of this.pipes) {
        ctx.fillRect(p.x, 0, p.w, p.top);
        ctx.fillRect(p.x, p.bottomY, p.w, this.h - p.bottomY);
      }

      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.arc(85, this.birdY, 12, 0, Math.PI * 2);
      ctx.fill();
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
            hp: lvl >= 2 && r === 0 ? 2 : 1,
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
      this.ui.setExtraHud(`Level: ${this.level} | Lives: ${this.lives}`);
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
        const maxLvl = this.isMarathon() ? 99 : 5;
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
      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, this.w, this.h);

      for (const b of this.bricks) {
        if (b.hp <= 0) continue;
        ctx.fillStyle = b.color;
        ctx.fillRect(b.x, b.y, b.w, b.h);
        if (b.hp > 1) {
          ctx.strokeStyle = "#f8fafc";
          ctx.strokeRect(b.x + 1, b.y + 1, b.w - 2, b.h - 2);
        }
      }

      ctx.fillStyle = "#38bdf8";
      ctx.fillRect(this.paddle.x, this.paddle.y, this.paddle.w, this.paddle.h);

      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.arc(this.ball.x, this.ball.y, this.ball.r, 0, Math.PI * 2);
      ctx.fill();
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
      this.bullets.push({ x: this.player.x, y: this.player.y - 14, vy: -420 });
      this.fireCooldown = 0.2;
      this.sound.beep(780, 0.04, "square");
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
      this.ui.setExtraHud(`HP: ${this.player.hp} | Wave: ${this.wave}${bossText}`);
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
              if (this.kills === 10 && this.wave === 1) {
                this.wave = 2;
                this.updateHud();
              } else if (this.kills === 20 && this.wave === 2) {
                this.wave = 3;
                this.updateHud();
              } else if (this.kills >= 30 && !this.boss) {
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

      // Player ship
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.moveTo(this.player.x, this.player.y - 14);
      ctx.lineTo(this.player.x - 16, this.player.y + 12);
      ctx.lineTo(this.player.x + 16, this.player.y + 12);
      ctx.closePath();
      ctx.fill();

      // Bullets
      ctx.fillStyle = "#facc15";
      for (const b of this.bullets) {
        ctx.fillRect(b.x - 2, b.y - 8, 4, 10);
      }

      // Enemies
      ctx.fillStyle = "#f43f5e";
      for (const e of this.enemies) {
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Boss
      if (this.boss) {
        ctx.fillStyle = "#a855f7";
        ctx.fillRect(
          this.boss.x - this.boss.w / 2,
          this.boss.y - this.boss.h / 2,
          this.boss.w,
          this.boss.h
        );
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
      this.ui.setExtraHud(`You ${this.playerScore} - ${this.aiScore} AI`);
    }

    update(dt) {
      const pSpeed = 300;
      if (this.keys.has("ArrowUp") || this.keys.has("KeyW")) this.playerY -= pSpeed * dt;
      if (this.keys.has("ArrowDown") || this.keys.has("KeyS")) this.playerY += pSpeed * dt;
      this.playerY = Math.max(0, Math.min(this.h - this.paddleH, this.playerY));

      // AI tracking scaled by difficulty
      const aiSpeed = (150 + this.diff().aiSmartness * 140) * this.diff().speedMultiplier;
      const aiCenter = this.aiY + this.paddleH / 2;
      if (aiCenter < this.ball.y - 8) this.aiY += aiSpeed * dt;
      else if (aiCenter > this.ball.y + 8) this.aiY -= aiSpeed * dt;
      this.aiY = Math.max(0, Math.min(this.h - this.paddleH, this.aiY));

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
        if (!this.isMarathon() && this.aiScore >= 11) {
          this.draw();
          return this.finish({ won: false, message: "AI reached 7 points first!" });
        }
        this.resetBall(1);
      } else if (this.ball.x > this.w) {
        this.playerScore += 1;
        this.addPoints(40);
        this.updateHud();
        this.sound.beep(660, 0.1, "triangle");
        if (!this.isMarathon() && this.playerScore >= 11) {
          this.draw();
          return this.finish({ won: true, message: "You won the Pong match 11-" + this.aiScore + "!" });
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
      this.maxLaps = 5;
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
      this.ui.setExtraHud(`Lap ${this.lap}/${this.maxLaps} | ${kmh} km/h`);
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
        return this.finish({ won: true, message: "Finished all 5 laps in top form!" });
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
      } else {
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
      this.ui.setExtraHud(`Stage ${this.stageNum}/3 | Lives: ${this.lives}`);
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
        if (this.stageNum < 3) {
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
        const targetRounds = this.isMarathon() ? 999 : 10;
        if (this.round >= targetRounds) {
          return this.finish({ won: true, message: "Mastered all 10 Simon rounds!", nextLevel: 2 });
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
      this.ui.setExtraHud(`Matched: ${this.caught} | Lives: ${this.lives}`);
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
          if (!this.isMarathon() && this.caught >= 30) {
            this.draw();
            return this.finish({ won: true, message: "Matched 30 color orbs!", nextLevel: 2 });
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
    { word: "LEVEL", hint: "Stage of progression" }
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
      this.goalCount = 6;
    }

    onStart() {
      this.pool = [...SCRAMBLE_WORDS].sort(() => Math.random() - 0.5);
      this.solvedCount = 0;
      this.goalCount = this.isMarathon() ? 999 : 6;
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
      this.ui.setExtraHud(`Words: ${this.solvedCount}/${this.isMarathon() ? "∞" : this.goalCount}`);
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
     HUB CONTROLLER
     ========================================================================= */
  function initHub() {
    const store = new ProgressStore();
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
    let winStreak = 0;
    const syncStreakUI = () => {
      if (streakBadgeEl) streakBadgeEl.textContent = `Streak: ${winStreak}`;
    };
    const soundToggleBtn = document.getElementById("soundToggleBtn");
    const touchPad = document.getElementById("touchPad");
    const touchActionBtn = document.getElementById("touchActionBtn");

    if (!catalogEl || !stageEl || !mountEl) return;

    const ui = {
      setScore: (n) => { if (scoreEl) scoreEl.textContent = String(n); },
      setBest: (n) => { if (bestEl) bestEl.textContent = String(n); },
      setExtraHud: (txt) => { if (extraHudEl) extraHudEl.textContent = txt; },
      getMode: () => sessionMode,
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
      "word-scramble": () => new WordScrambleGame({ store, sound, ui, mountEl })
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

    refreshCatalog();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHub);
  } else {
    initHub();
  }
})();
