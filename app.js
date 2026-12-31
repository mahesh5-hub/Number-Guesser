(() => {
  "use strict";

  const CHARS = window.CHARACTERS;
  const CAMEOS = window.CAMEOS;
  const EASTER_EGGS = window.EASTER_EGGS;

  const state = {
    charId: "deadpool",
    phase: "setup", // "setup" | "play" | "won" | "bluff"
    initialL: 1n,
    initialR: 100n,
    left: 1n,
    right: 100n,
    initialMaxSteps: 7,
    steps: 0,
    history: [], // snapshots for undo + move log
    soundOn: true,
    lastQuote: ""
  };

  // --- DOM refs ---
  const el = {
    rosterButtons: document.getElementById("rosterButtons"),
    soundToggle: document.getElementById("soundToggle"),
    logToggle: document.getElementById("logToggle"),
    resetBtn: document.getElementById("resetBtn"),
    portraitCard: document.getElementById("portraitCard"),
    portraitImg: document.getElementById("portraitImg"),
    portraitFrame: document.getElementById("portraitFrame"),
    variantTag: document.getElementById("variantTag"),
    statusPill: document.getElementById("statusPill"),
    charName: document.getElementById("charName"),
    meterPct: document.getElementById("meterPct"),
    meterActive: document.getElementById("meterActive"),
    meterMid: document.getElementById("meterMid"),
    meterMin: document.getElementById("meterMin"),
    meterMax: document.getElementById("meterMax"),
    dialogueText: document.getElementById("dialogueText"),
    cameoText: document.getElementById("cameoText"),
    setupPanel: document.getElementById("setupPanel"),
    playPanel: document.getElementById("playPanel"),
    resultPanel: document.getElementById("resultPanel"),
    rangeForm: document.getElementById("rangeForm"),
    inputLeft: document.getElementById("inputLeft"),
    inputRight: document.getElementById("inputRight"),
    rangePreview: document.getElementById("rangePreview"),
    rangeError: document.getElementById("rangeError"),
    statRange: document.getElementById("statRange"),
    statLeft: document.getElementById("statLeft"),
    statMax: document.getElementById("statMax"),
    statStep: document.getElementById("statStep"),
    guessNumber: document.getElementById("guessNumber"),
    subLt: document.getElementById("subLt"),
    subEq: document.getElementById("subEq"),
    subGt: document.getElementById("subGt"),
    subGte: document.getElementById("subGte"),
    undoBtn: document.getElementById("undoBtn"),
    changeHostBtn: document.getElementById("changeHostBtn"),
    resultBadge: document.getElementById("resultBadge"),
    resultNumber: document.getElementById("resultNumber"),
    resultSummary: document.getElementById("resultSummary"),
    easterLine: document.getElementById("easterLine"),
    playAgainSameBtn: document.getElementById("playAgainSameBtn"),
    playAgainNewBtn: document.getElementById("playAgainNewBtn"),
    bluffUndoBtn: document.getElementById("bluffUndoBtn"),
    logDrawer: document.getElementById("logDrawer"),
    logCloseBtn: document.getElementById("logCloseBtn"),
    logList: document.getElementById("logList")
  };

  // --- Tiny Web Audio SFX (no external assets needed) ---
  let audioCtx = null;
  function playSfx(type) {
    if (!state.soundOn) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      const now = audioCtx.currentTime;
      const tone = (freq, dur, wave = "triangle", gainVal = 0.08, delay = 0) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, now + delay);
        gain.gain.setValueAtTime(gainVal, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + dur);
      };

      if (type === "click") tone(420, 0.06, "triangle", 0.07);
      else if (type === "start") {
        tone(330, 0.08, "sawtooth", 0.05, 0);
        tone(494, 0.11, "triangle", 0.07, 0.06);
      } else if (type === "swap") {
        tone(280, 0.06, "triangle", 0.06, 0);
        tone(560, 0.08, "triangle", 0.06, 0.05);
      } else if (type === "win") {
        tone(523.25, 0.1, "triangle", 0.09, 0);
        tone(659.25, 0.1, "triangle", 0.09, 0.08);
        tone(783.99, 0.12, "triangle", 0.09, 0.16);
        tone(1046.5, 0.24, "triangle", 0.1, 0.24);
      } else if (type === "bluff") {
        tone(190, 0.14, "sawtooth", 0.08, 0);
        tone(135, 0.22, "sawtooth", 0.08, 0.11);
      }
    } catch {
      // Ignore Web Audio blocks gracefully.
    }
  }

  // --- Overflow-free BigInt Binary Search Math ---
  // Matches the user's C++ split: mid = left + (right - left + 1) / 2
  function computeMid(left, right) {
    return left + (right - left + 1n) / 2n;
  }

  // Exact worst-case remaining steps: ceil(log2(right - left + 1))
  function maxSteps(left, right) {
    if (left >= right) return 0;
    let span = right - left;
    let steps = 0;
    while (span > 0n) {
      span >>= 1n;
      steps += 1;
    }
    return steps;
  }

  function formatBigInt(n) {
    const s = n.toString();
    const neg = s.startsWith("-");
    const digits = neg ? s.slice(1) : s;
    if (digits.length > 15) {
      const lead = digits.slice(0, 1) + "." + digits.slice(1, 3);
      return `${neg ? "-" : ""}${lead}e${digits.length - 1}`;
    }
    const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return neg ? "-" + grouped : grouped;
  }

  function formatExactCount(left, right) {
    const count = right - left + 1n;
    return formatBigInt(count);
  }

  function parseBigIntStrict(raw) {
    const trimmed = raw.trim().replace(/,/g, "");
    if (!/^[+-]?\d+$/.test(trimmed)) return null;
    try {
      return BigInt(trimmed);
    } catch {
      return null;
    }
  }

  function stepWord(n) {
    return n === 1 ? "step" : "steps";
  }

  // --- Dialogue Picker ---
  function currentChar() {
    return CHARS[state.charId];
  }

  function pickLine(pool, vars = {}) {
    if (!pool || pool.length === 0) return "";
    let candidates = pool.filter((l) => l !== state.lastQuote);
    if (candidates.length === 0) candidates = pool;
    const raw = candidates[Math.floor(Math.random() * candidates.length)];
    state.lastQuote = raw;
    return raw.replace(/\{(\w+)\}/g, (_, key) => (key in vars ? String(vars[key]) : `{${key}}`));
  }

  function say(text, statusKey, cameoLine = "") {
    el.dialogueText.textContent = text;
    if (statusKey) {
      const labels = currentChar().statusLabels;
      el.statusPill.textContent = labels[statusKey] || statusKey.toUpperCase();
    }
    if (cameoLine) {
      el.cameoText.textContent = cameoLine;
      el.cameoText.classList.remove("hidden");
    } else {
      el.cameoText.classList.add("hidden");
      el.cameoText.textContent = "";
    }
  }

  function maybeCameo() {
    if (state.steps < 2 || Math.random() > 0.24) return "";
    const pool = state.charId === "wolverine" ? CAMEOS.fromDeadpool : CAMEOS.fromWolverine;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function animatePortrait(kind) {
    el.portraitCard.classList.remove("anim-pop", "anim-shake", "anim-win");
    void el.portraitCard.offsetWidth;
    if (kind === "shake") el.portraitCard.classList.add("anim-shake");
    else if (kind === "win") el.portraitCard.classList.add("anim-win");
    else el.portraitCard.classList.add("anim-pop");
  }

  // --- Visual Range Meter ---
  function updateMeter(showMid = false) {
    const total = state.initialR - state.initialL + 1n;
    const current = state.right >= state.left ? state.right - state.left + 1n : 0n;

    el.meterMin.textContent = formatBigInt(state.initialL);
    el.meterMax.textContent = formatBigInt(state.initialR);

    if (total <= 0n || current <= 0n) {
      el.meterActive.style.left = "0%";
      el.meterActive.style.width = "0%";
      el.meterPct.textContent = "0% left";
      el.meterMid.classList.remove("visible");
      return;
    }

    const SCALE = 10000n;
    const leftRatio = Number(((state.left - state.initialL) * SCALE) / total) / 100;
    const widthRatio = Math.max(2, Number((current * SCALE) / total) / 100);
    el.meterActive.style.left = `${Math.min(100 - widthRatio, Math.max(0, leftRatio))}%`;
    el.meterActive.style.width = `${Math.min(100, widthRatio)}%`;

    const pct = Number((current * 1000n) / total) / 10;
    el.meterPct.textContent = pct < 0.1 && current > 0n ? "<0.1% left" : `${pct.toFixed(pct >= 10 || pct === 0 ? 0 : 1)}% left`;

    if (showMid && state.left < state.right) {
      const mid = computeMid(state.left, state.right);
      const midRatio = Number(((mid - state.initialL) * SCALE) / total) / 100;
      el.meterMid.style.left = `${Math.min(99, Math.max(1, midRatio))}%`;
      el.meterMid.classList.add("visible");
    } else {
      el.meterMid.classList.remove("visible");
    }
  }

  // --- Host Roster & Theme ---
  function buildRoster() {
    el.rosterButtons.innerHTML = "";
    Object.values(CHARS).forEach((ch) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "roster-chip";
      btn.dataset.charId = ch.id;
      btn.style.setProperty("--chip-accent", ch.accent);
      btn.style.setProperty("--chip-text", ch.badgeText);

      const img = document.createElement("img");
      img.src = ch.image;
      img.alt = "";
      img.onerror = () => {
        img.style.visibility = "hidden";
      };

      const label = document.createElement("span");
      label.textContent = ch.shortName;

      btn.appendChild(img);
      btn.appendChild(label);
      btn.addEventListener("click", () => switchHost(ch.id));
      el.rosterButtons.appendChild(btn);
    });
  }

  function applyTheme(ch) {
    document.documentElement.style.setProperty("--accent", ch.accent);
    document.documentElement.style.setProperty("--accent-dark", ch.accentDark);
    document.documentElement.style.setProperty("--accent-text", ch.badgeText);

    el.charName.textContent = ch.name;
    el.variantTag.textContent = ch.tag;
    el.portraitFrame.style.background = ch.fallbackBg;
    el.portraitImg.src = ch.image;
    el.portraitImg.alt = `${ch.name} portrait`;

    el.rosterButtons.querySelectorAll(".roster-chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.charId === ch.id);
    });
  }

  function switchHost(charId, silent = false) {
    if (!CHARS[charId] || (charId === state.charId && !silent)) return;
    state.charId = charId;
    const ch = currentChar();
    applyTheme(ch);

    if (!silent) {
      playSfx("swap");
      animatePortrait("pop");
      if (state.phase === "play") {
        const mid = formatBigInt(computeMid(state.left, state.right));
        say(`${pickLine(ch.swapIn)} Back to ${mid}.`, "thinking");
      } else if (state.phase === "setup") {
        say(pickLine(ch.swapIn), "idle");
      } else {
        say(pickLine(ch.swapIn), state.phase === "bluff" ? "bluff" : "won");
      }
    }
  }

  // --- Panels ---
  function showPanel(panelName) {
    el.setupPanel.classList.toggle("hidden", panelName !== "setup");
    el.playPanel.classList.toggle("hidden", panelName !== "play");
    el.resultPanel.classList.toggle("hidden", panelName !== "result");
  }

  function updateRangePreview() {
    const a = parseBigIntStrict(el.inputLeft.value);
    const b = parseBigIntStrict(el.inputRight.value);
    el.rangeError.classList.add("hidden");

    if (a === null || b === null) {
      el.rangePreview.innerHTML = "<span>Enter two whole numbers to preview the step limit.</span>";
      return;
    }

    const lo = a <= b ? a : b;
    const hi = a <= b ? b : a;
    const count = formatExactCount(lo, hi);
    const max = maxSteps(lo, hi);
    const flipNote = a > b ? ` <span class="dot">·</span> <span>(will flip to [${formatBigInt(lo)}, ${formatBigInt(hi)}])</span>` : "";

    el.rangePreview.innerHTML =
      `<span><strong>${count}</strong> ${lo === hi ? "possibility" : "possibilities"}</span>` +
      `<span class="dot">·</span>` +
      `<span>At most <strong>${max} ${stepWord(max)}</strong></span>` +
      flipNote;
  }

  // --- Move Log ---
  function renderLog() {
    if (state.history.length === 0) {
      el.logList.innerHTML = '<p class="log-empty">No guesses yet. Start a round to see every cut.</p>';
      return;
    }
    el.logList.innerHTML = "";
    state.history.forEach((item, idx) => {
      const row = document.createElement("div");
      row.className = "log-row";
      row.innerHTML =
        `<span>#${idx + 1}</span>` +
        `<span>guess <strong>${formatBigInt(item.mid)}</strong> from [${formatBigInt(item.prevL)}, ${formatBigInt(item.prevR)}]</span>` +
        `<span class="log-reply">→ ${item.replyLabel}</span>`;
      el.logList.appendChild(row);
    });
    el.logList.scrollTop = el.logList.scrollHeight;
  }

  // --- Game Flow ---
  function startRound(rawL, rawR) {
    let l = rawL;
    let r = rawR;
    let wasFlipped = false;

    if (l > r) {
      [l, r] = [r, l];
      wasFlipped = true;
    }

    state.initialL = l;
    state.initialR = r;
    state.left = l;
    state.right = r;
    state.initialMaxSteps = maxSteps(l, r);
    state.steps = 0;
    state.history = [];
    renderLog();

    const ch = currentChar();

    if (l === r) {
      state.phase = "won";
      updateMeter(false);
      showResult({
        badge: "ZERO EFFORT",
        number: l,
        summary: "Found in 0 steps (only one possibility).",
        isBluff: false
      });
      say(pickLine(ch.single, { n: formatBigInt(l) }), "won");
      playSfx("win");
      animatePortrait("win");
      return;
    }

    state.phase = "play";
    showPanel("play");
    renderPlayTurn();
    playSfx("start");
    animatePortrait("pop");

    const vars = {
      l: formatBigInt(l),
      r: formatBigInt(r),
      count: formatExactCount(l, r),
      max: state.initialMaxSteps
    };

    const opening = wasFlipped
      ? `${pickLine(ch.reversed, vars)} ${pickLine(ch.start, vars)}`
      : pickLine(ch.start, vars);

    say(opening, "thinking");
  }

  function renderPlayTurn() {
    const mid = computeMid(state.left, state.right);
    const rem = maxSteps(state.left, state.right);
    const midText = formatBigInt(mid);

    el.statRange.textContent = `[${formatBigInt(state.left)}, ${formatBigInt(state.right)}]`;
    el.statLeft.textContent = formatExactCount(state.left, state.right);
    el.statMax.textContent = `${rem} ${stepWord(rem)}`;
    el.statStep.textContent = String(state.steps + 1);

    el.guessNumber.textContent = midText;
    el.guessNumber.classList.remove("bump");
    void el.guessNumber.offsetWidth;
    el.guessNumber.classList.add("bump");

    el.subLt.textContent = `less than ${midText}`;
    el.subEq.textContent = `it's ${midText}`;
    el.subGt.textContent = `more than ${midText}`;
    el.subGte.textContent = `${midText} or higher`;

    el.undoBtn.disabled = state.history.length === 0;
    updateMeter(true);
  }

  function showResult({ badge, number, summary, isBluff }) {
    showPanel("result");
    el.resultBadge.textContent = badge;
    el.resultBadge.classList.toggle("bluff", Boolean(isBluff));
    el.resultNumber.textContent = isBluff ? "NOPE" : formatBigInt(number);
    el.resultSummary.textContent = summary;
    el.bluffUndoBtn.classList.toggle("hidden", !(isBluff && state.history.length > 0));

    const easter = !isBluff ? EASTER_EGGS[number.toString()] : null;
    if (easter) {
      el.easterLine.textContent = easter;
      el.easterLine.classList.remove("hidden");
    } else {
      el.easterLine.classList.add("hidden");
    }
  }

  function handleAnswer(action) {
    if (state.phase !== "play") return;

    const prevL = state.left;
    const prevR = state.right;
    const mid = computeMid(prevL, prevR);

    let nextL = prevL;
    let nextR = prevR;
    let replyLabel = action;
    let exactHit = false;

    if (action === "lt") {
      nextR = mid - 1n;
      replyLabel = `< ${formatBigInt(mid)}`;
    } else if (action === "gt") {
      nextL = mid + 1n;
      replyLabel = `> ${formatBigInt(mid)}`;
    } else if (action === "gte") {
      nextL = mid;
      replyLabel = `>= ${formatBigInt(mid)}`;
    } else if (action === "eq") {
      nextL = mid;
      nextR = mid;
      replyLabel = `= ${formatBigInt(mid)}`;
      exactHit = true;
    }

    state.history.push({ prevL, prevR, mid, replyLabel });
    state.left = nextL;
    state.right = nextR;
    state.steps += 1;
    renderLog();

    const ch = currentChar();

    // Contradiction / bluff caught
    if (state.left > state.right) {
      state.phase = "bluff";
      updateMeter(false);
      showResult({
        badge: "BLUFF CAUGHT",
        number: 0n,
        summary: `Lower bound ${formatBigInt(state.left)} passed upper bound ${formatBigInt(state.right)} after ${state.steps} ${stepWord(state.steps)}.`,
        isBluff: true
      });
      say(
        pickLine(ch.bluff, { l: formatBigInt(state.left), r: formatBigInt(state.right) }),
        "bluff"
      );
      playSfx("bluff");
      animatePortrait("shake");
      return;
    }

    // Found the number (either exact "=" or narrowed to 1 possibility)
    if (exactHit || state.left === state.right) {
      state.phase = "won";
      const finalNum = state.left;
      updateMeter(false);
      const beatBound = state.steps < state.initialMaxSteps;
      const vars = {
        n: formatBigInt(finalNum),
        steps: state.steps,
        stepWord: stepWord(state.steps),
        max: state.initialMaxSteps
      };

      let line;
      let badge = "NAILED IT";
      if (state.steps === 1) {
        line = pickLine(ch.winSingleClick, vars);
        badge = "FIRST TRY!";
      } else if (beatBound) {
        line = pickLine(ch.winFast, vars);
        badge = "UNDER PAR";
      } else {
        line = pickLine(ch.win, vars);
      }

      showResult({
        badge,
        number: finalNum,
        summary: `Found in ${state.steps} ${stepWord(state.steps)} (promised at most ${state.initialMaxSteps}).`,
        isBluff: false
      });
      say(line, "won");
      playSfx("win");
      animatePortrait("win");
      return;
    }

    // Continue narrowing
    const rem = maxSteps(state.left, state.right);
    const nextMid = computeMid(state.left, state.right);
    renderPlayTurn();
    playSfx("click");
    animatePortrait("pop");

    const vars = {
      mid: formatBigInt(nextMid),
      rem,
      l: formatBigInt(state.left),
      r: formatBigInt(state.right)
    };
    const pool = rem <= 2 ? ch.close : ch.guess;
    say(pickLine(pool, vars), rem <= 2 ? "close" : "thinking", maybeCameo());
  }

  function handleUndo() {
    if (state.history.length === 0) return;
    const last = state.history.pop();
    state.left = last.prevL;
    state.right = last.prevR;
    state.steps = Math.max(0, state.steps - 1);
    state.phase = "play";
    renderLog();
    showPanel("play");
    renderPlayTurn();
    playSfx("click");
    animatePortrait("pop");
    say(pickLine(currentChar().undo), "thinking");
  }

  function goToSetup() {
    state.phase = "setup";
    state.history = [];
    state.steps = 0;
    renderLog();
    showPanel("setup");
    updateRangePreview();
    el.meterActive.style.left = "0%";
    el.meterActive.style.width = "100%";
    el.meterPct.textContent = "Ready";
    el.meterMin.textContent = "—";
    el.meterMax.textContent = "—";
    el.meterMid.classList.remove("visible");
    say(pickLine(currentChar().greeting), "idle");
    el.inputLeft.focus();
  }

  // --- Event Listeners ---
  el.rangeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const a = parseBigIntStrict(el.inputLeft.value);
    const b = parseBigIntStrict(el.inputRight.value);
    if (a === null || b === null) {
      el.rangeError.textContent = "Enter two valid whole numbers (like 1 and 100).";
      el.rangeError.classList.remove("hidden");
      animatePortrait("shake");
      playSfx("bluff");
      return;
    }
    el.rangeError.classList.add("hidden");
    startRound(a, b);
  });

  el.inputLeft.addEventListener("input", updateRangePreview);
  el.inputRight.addEventListener("input", updateRangePreview);

  document.querySelectorAll(".preset-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      if (chip.dataset.preset === "chaos") {
        const starts = [-9999, -500, -100, 0, 1, 13, 42];
        const spans = [50, 250, 1000, 9999, 50000, 1000000];
        const l = starts[Math.floor(Math.random() * starts.length)];
        const r = l + spans[Math.floor(Math.random() * spans.length)];
        el.inputLeft.value = String(l);
        el.inputRight.value = String(r);
      } else {
        el.inputLeft.value = chip.dataset.l;
        el.inputRight.value = chip.dataset.r;
      }
      playSfx("click");
      updateRangePreview();
    });
  });

  document.querySelectorAll(".ans-btn").forEach((btn) => {
    btn.addEventListener("click", () => handleAnswer(btn.dataset.action));
  });

  el.undoBtn.addEventListener("click", handleUndo);
  el.bluffUndoBtn.addEventListener("click", handleUndo);

  el.changeHostBtn.addEventListener("click", () => {
    const others = Object.keys(CHARS).filter((id) => id !== state.charId);
    const pick = others[Math.floor(Math.random() * others.length)];
    switchHost(pick);
  });

  el.playAgainSameBtn.addEventListener("click", () => startRound(state.initialL, state.initialR));
  el.playAgainNewBtn.addEventListener("click", goToSetup);
  el.resetBtn.addEventListener("click", goToSetup);

  el.soundToggle.addEventListener("click", () => {
    state.soundOn = !state.soundOn;
    el.soundToggle.textContent = state.soundOn ? "SFX: ON" : "SFX: OFF";
    el.soundToggle.setAttribute("aria-pressed", String(state.soundOn));
    if (state.soundOn) playSfx("click");
  });

  el.logToggle.addEventListener("click", () => {
    el.logDrawer.classList.toggle("hidden");
    playSfx("click");
  });

  el.logCloseBtn.addEventListener("click", () => {
    el.logDrawer.classList.add("hidden");
  });

  document.addEventListener("keydown", (e) => {
    if (state.phase !== "play") return;
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

    if (e.key === "ArrowLeft" || e.key === "<") {
      e.preventDefault();
      handleAnswer("lt");
    } else if (e.key === "ArrowRight" || e.key === ">") {
      e.preventDefault();
      handleAnswer("gt");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      handleAnswer("gte");
    } else if (e.key === "Enter" || e.key === "=") {
      e.preventDefault();
      handleAnswer("eq");
    } else if (e.key === "z" || e.key === "Z" || e.key === "Backspace") {
      e.preventDefault();
      handleUndo();
    }
  });

  // --- Init ---
  buildRoster();
  applyTheme(currentChar());
  goToSetup();
})();
