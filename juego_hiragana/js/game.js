/* ─── CONSTANTS ──────────────────────────────────────────── */
const TOTAL_ROUND  = 10;
const STORAGE_KEY  = "hiragana_game_state";
const FINISHED_IMG = "assets/terminado.jpg";

/* ─── STATE ──────────────────────────────────────────────── */
let state = {
  queue:    [],   // array of hiraganaData entries for this round (10 items)
  index:    0,    // current position in the queue
  correct:  0,
  wrong:    0,
  attempts: 0,
  history:  [],   // { seq, char, answer, ok }
  finished: false
};

/* ─── DOM REFERENCES ─────────────────────────────────────── */
const progressLabel = document.getElementById("progressLabel");
const imageStage    = document.getElementById("imageStage");
const hiraganaImg   = document.getElementById("hiraganaImg");
const answerInput   = document.getElementById("answerInput");
const btnCheck      = document.getElementById("btnCheck");
const btnReset      = document.getElementById("btnReset");
const feedbackEl    = document.getElementById("feedback");

const statCorrect  = document.getElementById("statCorrect");
const statWrong    = document.getElementById("statWrong");
const statAttempts = document.getElementById("statAttempts");
const statPending  = document.getElementById("statPending");

const historyBody  = document.getElementById("historyBody");

/* ─── HELPERS ────────────────────────────────────────────── */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickQueue() {
  return shuffle(hiraganaData).slice(0, TOTAL_ROUND);
}

/* ─── RENDER ─────────────────────────────────────────────── */
function renderCard() {
  if (state.finished) {
    progressLabel.textContent = "¡Juego terminado!";
    imageStage.classList.add("finished");
    hiraganaImg.src = FINISHED_IMG;
    hiraganaImg.alt = "Juego terminado";
    answerInput.disabled = true;
    btnCheck.disabled    = true;
    setFeedback("", "");
    return;
  }

  const item = state.queue[state.index];
  const num  = state.index + 1;

  progressLabel.textContent = `Imagen ${num} de ${TOTAL_ROUND} (${TOTAL_ROUND} aleatorias)`;
  imageStage.classList.remove("finished");

  hiraganaImg.classList.add("loading");
  hiraganaImg.src = item.img;
  hiraganaImg.alt = `Carácter hiragana: ${item.char}`;
  hiraganaImg.onload = () => hiraganaImg.classList.remove("loading");
  hiraganaImg.onerror = () => {
    // Fallback: show the unicode character as text placeholder
    hiraganaImg.classList.remove("loading");
  };

  answerInput.disabled = false;
  btnCheck.disabled    = false;
  answerInput.value    = "";
  answerInput.focus();
  setFeedback("", "");
}

function renderStats() {
  const pending = TOTAL_ROUND - state.index - (state.finished ? 0 : 0);
  // pending = items not yet answered correctly
  const done = state.correct; // correct = advanced = done
  statCorrect.textContent  = state.correct;
  statWrong.textContent    = state.wrong;
  statAttempts.textContent = state.attempts;
  statPending.textContent  = Math.max(0, TOTAL_ROUND - state.correct);
}

function renderHistory() {
  if (state.history.length === 0) {
    historyBody.innerHTML = `
      <tr class="empty-row">
        <td colspan="4">Todavía no hay respuestas registradas.</td>
      </tr>`;
    return;
  }

  historyBody.innerHTML = state.history.map((entry, i) => `
    <tr>
      <td>${i + 1}</td>
      <td class="kana-cell">${entry.char}</td>
      <td>${escapeHTML(entry.answer)}</td>
      <td class="${entry.ok ? "result-correct" : "result-wrong"}">
        ${entry.ok ? "✓ Correcto" : `✗ Incorrecto (era: ${entry.expected})`}
      </td>
    </tr>
  `).join("");
}

function setFeedback(msg, type) {
  feedbackEl.textContent = msg;
  feedbackEl.className   = "feedback " + (type || "");
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/* ─── CORE LOGIC ─────────────────────────────────────────── */
function check() {
  if (state.finished) return;

  const item     = state.queue[state.index];
  const answer   = answerInput.value.trim().toLowerCase();
  const expected = item.name.toLowerCase();

  if (!answer) {
    setFeedback("Escribe tu respuesta antes de comprobar.", "wrong");
    return;
  }

  state.attempts++;

  const ok = answer === expected;

  // Record in history
  state.history.push({
    char:     item.char,
    answer:   answer,
    expected: expected,
    ok:       ok
  });

  if (ok) {
    state.correct++;
    setFeedback(`¡Correcto! "${item.name}" — ${item.char}`, "correct");

    state.index++;
    if (state.index >= TOTAL_ROUND) {
      state.finished = true;
    }

    // Advance after short delay
    setTimeout(() => {
      renderCard();
      renderStats();
      renderHistory();
      saveState();
    }, 900);
  } else {
    state.wrong++;
    setFeedback(`Incorrecto. Inténtalo de nuevo o prueba con otra imagen.`, "wrong");
    answerInput.value = "";
    answerInput.focus();
  }

  renderStats();
  renderHistory();
  saveState();
}

function reset() {
  state = {
    queue:    pickQueue(),
    index:    0,
    correct:  0,
    wrong:    0,
    attempts: 0,
    history:  [],
    finished: false
  };

  clearState();
  renderCard();
  renderStats();
  renderHistory();
}

/* ─── LOCAL STORAGE ──────────────────────────────────────── */
function saveState() {
  // Only persist if at least one attempt has been made
  if (state.attempts === 0) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // Storage might be unavailable
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const saved = JSON.parse(raw);
    // Validate minimal structure
    if (!Array.isArray(saved.queue) || typeof saved.index !== "number") return false;
    state = saved;
    return true;
  } catch (e) {
    return false;
  }
}

function clearState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {}
}

/* ─── EVENT LISTENERS ────────────────────────────────────── */
btnCheck.addEventListener("click", check);
btnReset.addEventListener("click", reset);

answerInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") check();
});

/* ─── INIT ───────────────────────────────────────────────── */
(function init() {
  const restored = loadState();
  if (!restored) {
    state.queue = pickQueue();
  }
  renderCard();
  renderStats();
  renderHistory();
})();
