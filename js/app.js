import { COURSES } from "./data/courses.js";
import { CS1302_QUESTIONS } from "./data/cs1302-questions.js";
import { CS1302_PAST_EXAM_QUESTIONS } from "./data/cs1302-past-exams.js";
import { CS1302_DECKS } from "./data/cs1302-decks.js";
import { runPythonCode, runPythonTests, runCodeRunnerCases } from "./py-runner.js";

const STORAGE_KEY = "python_practice_platform_v1";

const ALL_QUESTIONS = [...CS1302_QUESTIONS, ...CS1302_PAST_EXAM_QUESTIONS];
const QUESTION_MAP = Object.fromEntries(ALL_QUESTIONS.map((q) => [q.id, q]));

const TUTOR_PRESETS = {
  precedence: `# CS1302 Topic 2 & 3: Precedence & Short-Circuiting
print("1) -2 ** 2 ** 3 =", -2 ** 2 ** 3)
print("2) -7 // 3, -7 % 3 =", -7 // 3, -7 % 3)
print("3) round(2.5), round(3.5) =", round(2.5), round(3.5))
print("4) 1 or 2 and 3 =", 1 or 2 and 3)
print("5) 1 < 2 == True ->", 1 < 2 == True)
`,
  aliasing: `# CS1302 Topic 5 & 7: Aliasing vs Copy
a = [1, 2]
b = a
c = a.copy()
print("a is b:", a is b, "| a is c:", a is c)

grid = [[]] * 3
grid[0].append(9)
print("Shared reference [[]] * 3:", grid)
`,
  generator: `# CS1302 Topic 6: Generator & Exhaustion
def fibonacci_sequence(Fn=0, Fnn=1, stop=None):
    while stop is None or Fn < stop:
        yield Fn
        Fn, Fnn = Fnn, Fnn + Fn

print("stop=10:", list(fibonacci_sequence(stop=10)))
g = (x * x for x in range(4))
print("First sum:", sum(g), "| Second sum (exhausted):", sum(g))
`,
  decorator: `# CS1302 Topic 6: Stacked Decorators
def d1(f):
    return lambda x: f(x) + "1"

def d2(f):
    return lambda x: f(x) + "2"

@d1
@d2
def base(s):
    return s

print("base('A') ->", base("A"))
`,
  dict_hash: `# CS1302 Topic 8: Hashability & Dict Unpacking
print("Equal keys:", {1: "int", 1.0: "float", True: "bool"})
a = {"x": 10, "z": 30}
b = {"y": 20, "z": 40}
print("Unpack precedence {**b, **a}:", {**b, **a})
`
};

const state = {
  courseId: "cs1302",
  globalMode: "practice", // "practice" | "exam"
  filterCategory: "all",
  searchQuery: "",
  activeDeck: null,
  activeQuestions: [],
  attemptMode: "practice",
  perPage: "1", // "1" | "3" | "all"
  currentPage: 0,
  submitted: false,
  reviewMode: false,
  timerSeconds: 0,
  timerInterval: null,
  // per-question runtime state: { [qId]: { answer, checked, marks, rawMarks, status, wrongChecks, lastPenalty, testOutput, testError, flagged } }
  qStates: {},
  persisted: loadPersisted()
};

function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        history: parsed.history || {},
        deckBest: parsed.deckBest || {}
      };
    }
  } catch (_) {
    // ignore storage errors
  }
  return { history: {}, deckBest: {} };
}

function savePersisted() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.persisted));
  } catch (_) {
    // ignore storage errors
  }
}

// DOM Helpers
const $ = (id) => document.getElementById(id);

function showView(viewId) {
  ["view-hub", "view-cover", "view-quiz", "view-summary"].forEach((id) => {
    const el = $(id);
    if (el) el.classList.toggle("hidden", id !== viewId);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatExplanationHtml(str) {
  return escapeHtml(str).replace(/`([^`]+)`/g, "<code>$1</code>");
}

function formatTimer(totalSec) {
  const s = Math.max(0, totalSec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

// =========================================================
// Hub Rendering (Course Selector, Stats, Decks)
// =========================================================
function renderCourseHeader() {
  const course = COURSES[state.courseId];
  $("hub-course-code").textContent = course.code;
  $("hub-course-status").textContent = course.statusLabel;
  $("course-heading").textContent = course.title;
  $("hub-course-desc").textContent = course.description;

  const isCs1302 = state.courseId === "cs1302";
  $("cs1302-hub-content").classList.toggle("hidden", !isCs1302);
  $("dse-ict-hub-content").classList.toggle("hidden", isCs1302);
  $("hub-stats-card").classList.toggle("hidden", !isCs1302);

  if (isCs1302) {
    renderStats();
    renderDecks();
  }
}

function getMissedAndFlaggedIds() {
  return ALL_QUESTIONS.filter((q) => {
    const h = state.persisted.history[q.id];
    if (!h) return false;
    return h.flagged || (h.everAttempted && h.bestMarks < q.points);
  }).map((q) => q.id);
}

function renderStats() {
  const total = ALL_QUESTIONS.length;
  const history = state.persisted.history;
  let attempted = 0;
  let earnedRatioSum = 0;

  ALL_QUESTIONS.forEach((q) => {
    const h = history[q.id];
    if (h && h.everAttempted) {
      attempted += 1;
      earnedRatioSum += Math.min(1, (h.bestMarks || 0) / (q.points || 1));
    }
  });

  const mastery = attempted > 0 ? Math.round((earnedRatioSum / attempted) * 100) : 0;
  $("stat-total-questions").textContent = String(total);
  $("stat-attempted").textContent = String(attempted);
  $("stat-mastery").textContent = `${mastery}%`;
  $("missed-count").textContent = String(getMissedAndFlaggedIds().length);
}

function deckMatchesQuery(deck, query) {
  if (!query) return true;
  const q = query.toLowerCase();
  if (deck.title.toLowerCase().includes(q) || deck.description.toLowerCase().includes(q) || deck.badge.toLowerCase().includes(q)) {
    return true;
  }
  return deck.questionIds.some((qid) => {
    const item = QUESTION_MAP[qid];
    return item && (item.title.toLowerCase().includes(q) || item.promptHtml.toLowerCase().includes(q));
  });
}

function renderDecks() {
  const container = $("deck-sections");
  const filter = state.filterCategory;
  const query = state.searchQuery.trim();

  const sections = [
    { key: "exam", title: "Mock Exams (Midterm & Final Simulations)", subtitle: "Timed full-syllabus E-Quiz practice" },
    { key: "topic", title: "Topic E-Quizzes (Lectures & Labs 1–9)", subtitle: "Focused practice by CS1302 lecture topic" },
    { key: "coding", title: "Interactive Coding Drills (LectureX & Labs)", subtitle: "Write Python functions tested live in-browser" }
  ];

  let html = "";
  sections.forEach((sec) => {
    if (filter !== "all" && filter !== sec.key) return;
    const decks = CS1302_DECKS.filter((d) => d.category === sec.key && deckMatchesQuery(d, query));
    if (decks.length === 0) return;

    html += `
      <div class="deck-section">
        <div class="deck-section-header">
          <h2>${sec.title}</h2>
          <span>${sec.subtitle}</span>
        </div>
        <div class="deck-grid">
          ${decks.map((deck) => renderDeckCard(deck)).join("")}
        </div>
      </div>
    `;
  });

  if (!html) {
    html = `<div class="coming-soon-card"><p>No CS1302 practice decks matched "<strong>${escapeHtml(query)}</strong>". Try clearing the search filter.</p></div>`;
  }

  container.innerHTML = html;

  container.querySelectorAll("[data-deck-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const deckId = btn.getAttribute("data-deck-id");
      const deck = CS1302_DECKS.find((d) => d.id === deckId);
      if (deck) openDeckCover(deck);
    });
  });
}

function renderDeckCard(deck) {
  const best = state.persisted.deckBest[deck.id];
  const progressStr = best
    ? `Best: ${best.bestMarks.toFixed(1)} / ${best.total}`
    : `${deck.timeLimitMinutes} min (Exam Mode)`;
  const badgeClass = deck.category === "exam" ? "exam" : deck.category === "coding" ? "coding" : "";

  return `
    <article class="deck-card">
      <div>
        <div class="deck-card-top">
          <span class="deck-badge ${badgeClass}">${escapeHtml(deck.badge)}</span>
          <span class="deck-qcount">${deck.questionIds.length} questions</span>
        </div>
        <h3>${escapeHtml(deck.title)}</h3>
        <p>${escapeHtml(deck.description)}</p>
      </div>
      <div class="deck-card-foot">
        <span class="deck-progress-text">${escapeHtml(progressStr)}</span>
        <button type="button" class="btn btn-primary btn-sm" data-deck-id="${deck.id}">
          Open Quiz
        </button>
      </div>
    </article>
  `;
}

// =========================================================
// Cover Page & Starting Attempt
// =========================================================
function openDeckCover(deck) {
  stopTimer();
  state.activeDeck = deck;
  state.attemptMode = state.globalMode;

  $("cover-breadcrumb").textContent = deck.badge;
  $("cover-category-badge").textContent = deck.badge;
  $("cover-title").textContent = deck.title;
  $("cover-description").textContent = deck.description;
  $("cover-question-count").textContent = `${deck.questionIds.length} questions`;

  const isExam = state.attemptMode === "exam";
  $("cover-mode-label").textContent = isExam
    ? "Exam Mode (Timed · Wrong-check penalty active)"
    : "Practice Mode (Untimed · No penalty · Instant explanations)";
  $("cover-time-limit").textContent = isExam ? `${deck.timeLimitMinutes} minutes` : "Untimed";

  showView("view-cover");
}

function handleAttemptClick() {
  const selectedLayout = document.querySelector('input[name="cover-per-page"]:checked')?.value || "1";
  state.perPage = selectedLayout;

  if (state.attemptMode === "exam") {
    $("modal-start-text").textContent = `Your attempt will have a time limit of ${state.activeDeck.timeLimitMinutes} minutes. Incorrect Check submissions attract a 0.33 penalty. Are you sure you wish to start now?`;
    $("modal-start-confirm").classList.remove("hidden");
  } else {
    beginQuizAttempt();
  }
}

function beginQuizAttempt() {
  $("modal-start-confirm").classList.add("hidden");
  stopTimer();

  state.activeQuestions = state.activeDeck.questionIds
    .map((id) => QUESTION_MAP[id])
    .filter(Boolean);
  state.currentPage = 0;
  state.submitted = false;
  state.reviewMode = false;
  state.qStates = {};

  state.activeQuestions.forEach((q) => {
    const prevHist = state.persisted.history[q.id];
    const isEditorQ = q.type === "code" || q.type === "code_runner";
    state.qStates[q.id] = {
      answer: q.type === "mcq_multi" ? [] : isEditorQ ? q.starterCode : "",
      checked: false,
      marks: 0,
      rawMarks: 0,
      status: "unanswered", // unanswered | saved | correct | partial | incorrect
      wrongChecks: 0,
      lastPenalty: 0,
      testOutput: "",
      testError: "",
      caseResults: null,
      flagged: Boolean(prevHist && prevHist.flagged)
    };
  });

  $("quiz-deck-title").textContent = state.activeDeck.title;
  $("quiz-per-page-select").value = state.perPage;

  const isExam = state.attemptMode === "exam";
  $("quiz-mode-chip").textContent = isExam ? "Exam Mode" : "Practice Mode";
  $("quiz-mode-chip").classList.toggle("exam", isExam);
  $("quiz-info-subnote").textContent = isExam
    ? "Exam Mode: Incorrect Check submissions attract penalty deductions (0.33 for E-Quiz / 10% for CodeRunner)."
    : "Practice Mode: No penalties. Click Check anytime for instant grading and step-by-step explanations.";

  if (isExam) {
    state.timerSeconds = state.activeDeck.timeLimitMinutes * 60;
    $("timer-box").classList.remove("hidden");
    $("timer-box").classList.remove("low-time");
    $("timer-display").textContent = formatTimer(state.timerSeconds);
    state.timerInterval = setInterval(() => {
      state.timerSeconds -= 1;
      $("timer-display").textContent = formatTimer(state.timerSeconds);
      if (state.timerSeconds <= 300) {
        $("timer-box").classList.add("low-time");
      }
      if (state.timerSeconds <= 0) {
        stopTimer();
        finalizeSubmission();
      }
    }, 1000);
  } else {
    $("timer-box").classList.add("hidden");
  }

  renderQuizWorkspace();
  showView("view-quiz");
}

// =========================================================
// Quiz Workspace Rendering & Grading
// =========================================================
function getPageSize() {
  if (state.perPage === "all") return Math.max(1, state.activeQuestions.length);
  return Number(state.perPage) || 1;
}

function getTotalPages() {
  return Math.max(1, Math.ceil(state.activeQuestions.length / getPageSize()));
}

function renderQuizWorkspace() {
  const totalPages = getTotalPages();
  if (state.currentPage >= totalPages) state.currentPage = totalPages - 1;
  if (state.currentPage < 0) state.currentPage = 0;

  const size = getPageSize();
  const startIdx = state.currentPage * size;
  const pageQuestions = state.activeQuestions.slice(startIdx, startIdx + size);

  // Show info banner on first page
  $("quiz-info-banner").classList.toggle("hidden", state.currentPage !== 0);

  const container = $("questions-container");
  container.innerHTML = pageQuestions
    .map((q, offset) => renderQuestionBlock(q, startIdx + offset + 1))
    .join("");

  bindQuestionEvents(pageQuestions);
  renderQuizNavGrid();
  renderPagination(totalPages);
}

function getStatusLabel(qs) {
  if (qs.status === "correct") return { text: "Correct", cls: "correct" };
  if (qs.status === "partial") return { text: "Partially correct", cls: "partial" };
  if (qs.status === "incorrect") return { text: "Incorrect", cls: "incorrect" };
  if (qs.status === "saved") return { text: "Answer saved", cls: "" };
  return { text: "Not yet answered", cls: "" };
}

function renderQuestionBlock(q, qNumber) {
  const qs = state.qStates[q.id];
  const st = getStatusLabel(qs);
  const disabledAttr = state.submitted ? "disabled" : "";
  const letters = ["A", "B", "C", "D", "E", "F"];

  let inputHtml = "";
  if (q.type === "mcq_single") {
    inputHtml = `
      <div class="q-select-hint">Select one:</div>
      <div class="options-list" data-q-options="${q.id}">
        ${q.options
          .map((opt, idx) => {
            const checked = qs.answer === idx ? "checked" : "";
            let markIcon = "";
            if (qs.checked || state.submitted) {
              if (qs.answer === idx) {
                markIcon = idx === q.answer
                  ? `<span class="option-state-icon right">✔</span>`
                  : `<span class="option-state-icon wrong">✘</span>`;
              } else if (state.submitted && idx === q.answer) {
                markIcon = `<span class="option-state-icon right">✔</span>`;
              }
            }
            return `
              <label class="option-item">
                <input type="radio" name="q_${q.id}" value="${idx}" ${checked} ${disabledAttr} />
                <span class="option-label-letter">${letters[idx]}.</span>
                <span class="option-text">${opt}${markIcon}</span>
              </label>
            `;
          })
          .join("")}
      </div>
    `;
  } else if (q.type === "mcq_multi") {
    const selectedArr = Array.isArray(qs.answer) ? qs.answer : [];
    inputHtml = `
      <div class="q-select-hint">Select one or more:</div>
      <div class="options-list" data-q-options="${q.id}">
        ${q.options
          .map((opt, idx) => {
            const isSel = selectedArr.includes(idx);
            const checked = isSel ? "checked" : "";
            let markIcon = "";
            if (qs.checked || state.submitted) {
              if (isSel && q.answer.includes(idx)) {
                markIcon = `<span class="option-state-icon right">✔</span>`;
              } else if (isSel && !q.answer.includes(idx)) {
                markIcon = `<span class="option-state-icon wrong">✘</span>`;
              } else if (state.submitted && q.answer.includes(idx)) {
                markIcon = `<span class="option-state-icon right">✔</span>`;
              }
            }
            return `
              <label class="option-item">
                <input type="checkbox" name="q_${q.id}" value="${idx}" ${checked} ${disabledAttr} />
                <span class="option-label-letter">${letters[idx]}.</span>
                <span class="option-text">${opt}${markIcon}</span>
              </label>
            `;
          })
          .join("")}
      </div>
    `;
  } else if (q.type === "text") {
    inputHtml = `
      <div class="text-answer-wrap">
        <label for="input_${q.id}"><strong>Answer:</strong></label>
        <input
          type="text"
          id="input_${q.id}"
          class="text-answer-input"
          value="${escapeHtml(qs.answer || "")}"
          placeholder="Type exact output or value..."
          autocomplete="off"
          ${disabledAttr}
        />
      </div>
    `;
  } else if (q.type === "code" || q.type === "code_runner") {
    let examplesHtml = "";
    if (q.type === "code_runner" && Array.isArray(q.examples) && q.examples.length > 0) {
      examplesHtml = `
        <div class="cr-examples-wrap">
          <div class="cr-examples-label">For example:</div>
          <table class="cr-table">
            <thead>
              <tr><th>Test</th><th>Result</th></tr>
            </thead>
            <tbody>
              ${q.examples
                .map(
                  (ex) => `
                  <tr>
                    <td><pre class="cr-cell-pre">${escapeHtml(ex.test)}</pre></td>
                    <td><pre class="cr-cell-pre">${escapeHtml(ex.expected)}</pre></td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `;
    }
    const penaltyHint = q.type === "code_runner" ? `<span class="cr-penalty-note">Answer: (penalty regime: ${q.penaltyPct || 10}, ${(q.penaltyPct || 10) * 2}, ... % in Exam Mode)</span>` : "";
    inputHtml = `
      ${examplesHtml}
      <div class="coding-box">
        ${penaltyHint}
        <textarea id="code_${q.id}" class="coding-editor" spellcheck="false" ${disabledAttr}>${escapeHtml(qs.answer ?? q.starterCode)}</textarea>
        <div class="coding-actions-row" style="margin-top: 0.5rem;">
          <button type="button" class="btn btn-secondary btn-sm" data-reset-code="${q.id}" ${disabledAttr}>Reset answer</button>
          <button type="button" class="btn btn-outline btn-sm" data-scratch-q="${q.id}">Test in Python Tutor</button>
        </div>
      </div>
    `;
  }

  const scratchBtnHtml = q.scratchCode
    ? `<button type="button" class="q-scratch-btn" data-scratch-q="${q.id}">Test snippet in Python Tutor</button>`
    : "";

  const checkLabel = q.type === "code" || q.type === "code_runner" ? "Check" : "Check";

  return `
    <div class="question-row" id="qrow_${q.id}">
      <div class="q-meta-box">
        <div class="q-meta-title">Question <span class="q-num">${qNumber}</span></div>
        <div class="q-status-line ${st.cls}">${st.text}</div>
        <div>Marked out of ${q.points.toFixed(2)}</div>
        <button type="button" class="meta-link-btn ${qs.flagged ? "flagged" : ""}" data-flag-q="${q.id}">
          <span aria-hidden="true">⚑</span> ${qs.flagged ? "Remove flag" : "Flag question"}
        </button>
      </div>

      <div class="q-card-wrap">
        <div class="q-card">
          <div class="q-card-top">
            <span class="q-topic-pill">${escapeHtml(q.topicLabel)} · ${escapeHtml(q.difficulty)}</span>
            ${scratchBtnHtml}
          </div>
          <div class="q-prompt">
            ${q.promptHtml}
          </div>
          ${inputHtml}
          ${state.submitted ? "" : `<button type="button" class="btn-check" data-check-q="${q.id}">${checkLabel}</button>`}
        </div>
        ${renderFeedbackBanner(q, qs)}
      </div>
    </div>
  `;
}

function renderFeedbackBanner(q, qs) {
  if (!qs.checked && !state.submitted) return "";

  const cls = qs.status === "correct" ? "correct" : qs.status === "partial" ? "partial" : "incorrect";
  const label =
    qs.status === "correct"
      ? "Correct"
      : qs.status === "partial"
      ? "Partially correct"
      : "Incorrect";

  const penaltyText =
    state.attemptMode === "exam" && qs.lastPenalty > 0
      ? ` This submission attracted a penalty of ${qs.lastPenalty.toFixed(2)}.`
      : "";

  const showExplanation = state.attemptMode === "practice" || state.submitted || qs.status === "correct";
  let extraDetails = "";

  if (q.type === "code_runner" && Array.isArray(qs.caseResults)) {
    extraDetails += `
      <div class="cr-results-wrap">
        <table class="cr-table cr-results-table">
          <thead>
            <tr><th></th><th>Test</th><th>Expected</th><th>Got</th><th></th></tr>
          </thead>
          <tbody>
            ${qs.caseResults
              .map(
                (c) => `
                <tr class="${c.passed ? "cr-row-pass" : "cr-row-fail"}">
                  <td class="cr-icon-cell">${c.passed ? '<span class="cr-pass">✔</span>' : '<span class="cr-fail">✘</span>'}</td>
                  <td><pre class="cr-cell-pre">${escapeHtml(c.code)}</pre></td>
                  <td><pre class="cr-cell-pre">${escapeHtml(c.expected)}</pre></td>
                  <td><pre class="cr-cell-pre">${escapeHtml(c.error || c.got || "(no output)")}</pre></td>
                  <td class="cr-icon-cell">${c.passed ? '<span class="cr-pass">✔</span>' : '<span class="cr-fail">✘</span>'}</td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  } else if ((q.type === "code" || q.type === "code_runner") && (qs.testOutput || qs.testError)) {
    extraDetails += `<pre>${escapeHtml(qs.testError || qs.testOutput)}</pre>`;
  }

  if (showExplanation) {
    let ansSummary = "";
    if (state.submitted || qs.status === "correct" || state.attemptMode === "practice") {
      if (q.type === "mcq_single" && (state.submitted || qs.status === "correct")) {
        const letters = ["A", "B", "C", "D", "E", "F"];
        ansSummary = `<p style="margin:0.3rem 0;"><strong>Correct answer:</strong> ${letters[q.answer]}</p>`;
      } else if (q.type === "mcq_multi" && (state.submitted || qs.status === "correct")) {
        const letters = ["A", "B", "C", "D", "E", "F"];
        ansSummary = `<p style="margin:0.3rem 0;"><strong>Correct answers:</strong> ${q.answer.map((i) => letters[i]).join(", ")}</p>`;
      } else if (q.type === "text" && (state.submitted || qs.status === "correct")) {
        ansSummary = `<p style="margin:0.3rem 0;"><strong>Expected answer:</strong> <code>${escapeHtml(q.acceptedAnswers[0])}</code></p>`;
      } else if (q.type === "code" || q.type === "code_runner") {
        ansSummary = `<details style="margin-top:0.45rem;"><summary style="cursor:pointer;font-weight:600;color:#0f6cbf;">Show/hide question author's solution (Python3)</summary><pre><code>${escapeHtml(q.sampleSolution)}</code></pre></details>`;
      }
    }

    extraDetails += `
      <div class="feedback-explanation">
        ${ansSummary}
        <div><strong>Explanation:</strong> ${formatExplanationHtml(q.explanation)}</div>
      </div>
    `;
  }

  return `
    <div class="q-feedback ${cls}">
      <span class="feedback-badge">${label}</span>
      <p class="feedback-marks">Marks for this submission: ${qs.marks.toFixed(2)}/${q.points.toFixed(2)}.${penaltyText}</p>
      ${extraDetails}
    </div>
  `;
}

function bindQuestionEvents(pageQuestions) {
  pageQuestions.forEach((q) => {
    const qs = state.qStates[q.id];

    if (q.type === "mcq_single") {
      document.querySelectorAll(`input[name="q_${q.id}"]`).forEach((radio) => {
        radio.addEventListener("change", (e) => {
          qs.answer = Number(e.target.value);
          if (!qs.checked) qs.status = "saved";
          renderQuizNavGrid();
        });
      });
    } else if (q.type === "mcq_multi") {
      document.querySelectorAll(`input[name="q_${q.id}"]`).forEach((cb) => {
        cb.addEventListener("change", () => {
          const vals = Array.from(document.querySelectorAll(`input[name="q_${q.id}"]:checked`)).map((el) =>
            Number(el.value)
          );
          qs.answer = vals;
          if (!qs.checked) qs.status = vals.length > 0 ? "saved" : "unanswered";
          renderQuizNavGrid();
        });
      });
    } else if (q.type === "text") {
      const inp = $(`input_${q.id}`);
      if (inp) {
        inp.addEventListener("input", (e) => {
          qs.answer = e.target.value;
          if (!qs.checked) qs.status = e.target.value.trim() ? "saved" : "unanswered";
          renderQuizNavGrid();
        });
        inp.addEventListener("keydown", (e) => {
          if (e.key === "Enter" && !state.submitted) {
            e.preventDefault();
            checkQuestion(q);
          }
        });
      }
    } else if (q.type === "code" || q.type === "code_runner") {
      const ta = $(`code_${q.id}`);
      if (ta) {
        ta.addEventListener("input", (e) => {
          qs.answer = e.target.value;
          if (!qs.checked) qs.status = "saved";
        });
        enableTabIndent(ta);
      }
    }
  });

  document.querySelectorAll("[data-flag-q]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qid = btn.getAttribute("data-flag-q");
      const qs = state.qStates[qid];
      qs.flagged = !qs.flagged;
      if (!state.persisted.history[qid]) {
        state.persisted.history[qid] = { everAttempted: false, bestMarks: 0, lastCorrect: false, flagged: qs.flagged };
      } else {
        state.persisted.history[qid].flagged = qs.flagged;
      }
      savePersisted();
      renderStats();
      renderQuizWorkspace();
    });
  });

  document.querySelectorAll("[data-check-q]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const qid = btn.getAttribute("data-check-q");
      const q = QUESTION_MAP[qid];
      if (q) await checkQuestion(q, btn);
    });
  });

  document.querySelectorAll("[data-reset-code]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qid = btn.getAttribute("data-reset-code");
      const q = QUESTION_MAP[qid];
      if (q) {
        state.qStates[qid].answer = q.starterCode;
        renderQuizWorkspace();
      }
    });
  });

  document.querySelectorAll("[data-scratch-q]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qid = btn.getAttribute("data-scratch-q");
      const q = QUESTION_MAP[qid];
      if (!q) return;
      let snippet = q.scratchCode || "";
      if (q.type === "code") {
        snippet = `${state.qStates[qid].answer || q.starterCode}\n\n# Sample test assertions:\n${q.testCode}`;
      } else if (q.type === "code_runner") {
        const sampleTest = q.examples?.[0]?.test || q.tests?.[0]?.code || "";
        snippet = `${state.qStates[qid].answer || q.starterCode}\n\n# Example test:\n${sampleTest}`;
      }
      openTutorDrawer(snippet);
    });
  });
}

function evaluateStaticQuestion(q, qs) {
  let rawMarks = 0;
  let status = "incorrect";

  if (q.type === "mcq_single") {
    if (qs.answer === q.answer) {
      rawMarks = 1;
      status = "correct";
    }
  } else if (q.type === "mcq_multi") {
    const selected = Array.isArray(qs.answer) ? qs.answer : [];
    const correctSet = new Set(q.answer);
    let hits = 0;
    let wrongs = 0;
    selected.forEach((idx) => {
      if (correctSet.has(idx)) hits += 1;
      else wrongs += 1;
    });
    const frac = hits / q.answer.length - wrongs / q.options.length;
    rawMarks = Math.max(0, Math.min(1, Number(frac.toFixed(2))));
    if (hits === q.answer.length && wrongs === 0) {
      rawMarks = 1;
      status = "correct";
    } else if (rawMarks > 0) {
      status = "partial";
    }
  } else if (q.type === "text") {
    const userRaw = String(qs.answer ?? "");
    const userTrim = userRaw.trim();
    const matched = q.acceptedAnswers.some((acc) => {
      if (acc === userRaw || acc.trim() === userTrim) return true;
      // Normalize internal line endings
      return acc.replace(/\r\n/g, "\n").trim() === userRaw.replace(/\r\n/g, "\n").trim();
    });
    if (matched) {
      rawMarks = 1;
      status = "correct";
    }
  }

  return { rawMarks, status };
}

async function checkQuestion(q, btnEl) {
  const qs = state.qStates[q.id];
  const maxPts = q.points || 1;
  let rawMarks = 0;
  let status = "incorrect";

  if (q.type === "code_runner") {
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.textContent = "Running Python tests...";
    }
    try {
      const res = await runCodeRunnerCases(qs.answer || "", q.tests || [], (s) => {
        $("py-runtime-status").textContent = s;
      });
      qs.caseResults = res.cases || [];
      qs.testError = res.compileError || "";
      if (res.allPassed) {
        rawMarks = maxPts;
        status = "correct";
      }
    } catch (err) {
      qs.caseResults = null;
      qs.testError = `Could not load Pyodide runtime (${err.message}). Check internet connection or view sample solution.`;
    }
  } else if (q.type === "code") {
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.textContent = "Running Python tests...";
    }
    try {
      const res = await runPythonTests(qs.answer || "", q.testCode, (s) => {
        $("py-runtime-status").textContent = s;
      });
      qs.testOutput = res.stdout || "";
      qs.testError = res.error || "";
      if (res.passed) {
        rawMarks = maxPts;
        status = "correct";
      }
    } catch (err) {
      qs.testError = `Could not load Pyodide runtime (${err.message}). Check internet connection or use Practice Mode review.`;
    }
  } else {
    const res = evaluateStaticQuestion(q, qs);
    rawMarks = Number((res.rawMarks * maxPts).toFixed(2));
    status = res.status;
  }

  qs.checked = true;
  qs.rawMarks = rawMarks;
  qs.status = status;

  if (state.attemptMode === "exam") {
    const stepPenalty =
      q.type === "code_runner"
        ? Number((((q.penaltyPct || 10) / 100) * maxPts).toFixed(2))
        : Number((0.33 * maxPts).toFixed(2));
    if (status !== "correct") {
      qs.wrongChecks += 1;
      qs.lastPenalty = stepPenalty;
    } else {
      qs.lastPenalty = 0;
    }
    const totalPenalty = qs.wrongChecks * stepPenalty;
    qs.marks = Math.max(0, Number((rawMarks - totalPenalty).toFixed(2)));
  } else {
    qs.lastPenalty = 0;
    qs.marks = rawMarks;
  }

  recordQuestionProgress(q.id, qs);
  renderQuizWorkspace();
}

function recordQuestionProgress(qid, qs) {
  const prev = state.persisted.history[qid] || {
    everAttempted: false,
    bestMarks: 0,
    lastCorrect: false,
    flagged: qs.flagged
  };
  state.persisted.history[qid] = {
    everAttempted: true,
    bestMarks: Math.max(prev.bestMarks || 0, qs.marks),
    lastCorrect: qs.status === "correct",
    flagged: qs.flagged
  };
  savePersisted();
  renderStats();
}

function renderQuizNavGrid() {
  const grid = $("quiz-nav-grid");
  const size = getPageSize();
  const startIdx = state.currentPage * size;
  const endIdx = startIdx + size;

  const infoBtn = `<button type="button" class="nav-item-btn ${state.currentPage === 0 ? "current" : ""}" data-jump-info="1" title="Quiz information">i</button>`;
  const qBtns = state.activeQuestions
    .map((q, idx) => {
      const qs = state.qStates[q.id];
      const isCurrent = idx >= startIdx && idx < endIdx;
      const classes = ["nav-item-btn"];
      if (isCurrent) classes.push("current");
      if (qs.status === "correct") classes.push("correct");
      else if (qs.status === "partial") classes.push("partial");
      else if (qs.status === "incorrect") classes.push("incorrect");
      else if (qs.status === "saved") classes.push("answered");
      if (qs.flagged) classes.push("flagged");

      return `<button type="button" class="${classes.join(" ")}" data-jump-q="${idx}" title="Question ${idx + 1}">${idx + 1}</button>`;
    })
    .join("");

  grid.innerHTML = infoBtn + qBtns;

  grid.querySelectorAll("[data-jump-info]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.currentPage = 0;
      renderQuizWorkspace();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  grid.querySelectorAll("[data-jump-q]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-jump-q"));
      const q = state.activeQuestions[idx];
      state.currentPage = Math.floor(idx / getPageSize());
      renderQuizWorkspace();
      const row = $(`qrow_${q.id}`);
      if (row) row.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function renderPagination(totalPages) {
  $("page-indicator").textContent = `Page ${state.currentPage + 1} of ${totalPages}`;
  $("btn-prev-page").disabled = state.currentPage === 0;
  const isLast = state.currentPage >= totalPages - 1;
  $("btn-next-page").classList.toggle("hidden", isLast);
  $("btn-bottom-finish").classList.toggle("hidden", !isLast);
}

// =========================================================
// Summary & Submission Flow
// =========================================================
function openSummaryView() {
  if (state.submitted) {
    renderSubmittedSummary();
    showView("view-summary");
    return;
  }

  $("summary-badge").textContent = "Attempt Summary";
  $("summary-heading").textContent = `${state.activeDeck.title} — Summary of attempt`;
  $("summary-score-box").classList.add("hidden");
  $("review-topic-breakdown").classList.add("hidden");
  $("summary-pre-submit-actions").classList.remove("hidden");
  $("summary-post-submit-actions").classList.add("hidden");

  const tbody = $("summary-table-body");
  tbody.innerHTML = state.activeQuestions
    .map((q, idx) => {
      const qs = state.qStates[q.id];
      const st = getStatusLabel(qs);
      const marksText = qs.checked ? `${qs.marks.toFixed(2)} / ${q.points.toFixed(2)}` : "—";
      return `
        <tr>
          <td><button type="button" class="link-btn" data-sum-jump="${idx}">Question ${idx + 1}</button></td>
          <td>${escapeHtml(q.topicLabel)}</td>
          <td>${st.text}</td>
          <td>${marksText}</td>
        </tr>
      `;
    })
    .join("");

  tbody.querySelectorAll("[data-sum-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-sum-jump"));
      state.currentPage = Math.floor(idx / getPageSize());
      renderQuizWorkspace();
      showView("view-quiz");
    });
  });

  showView("view-summary");
}

async function finalizeSubmission() {
  stopTimer();
  state.submitted = true;

  // Grade any unchecked questions
  for (const q of state.activeQuestions) {
    const qs = state.qStates[q.id];
    const maxPts = q.points || 1;
    if (!qs.checked) {
      if (q.type === "code_runner") {
        if ((qs.answer || "").trim() === q.starterCode.trim()) {
          qs.marks = 0;
          qs.status = "incorrect";
        } else {
          try {
            const res = await runCodeRunnerCases(qs.answer || "", q.tests || []);
            qs.caseResults = res.cases || [];
            qs.testError = res.compileError || "";
            qs.marks = res.allPassed ? maxPts : 0;
            qs.status = res.allPassed ? "correct" : "incorrect";
          } catch (_) {
            qs.marks = 0;
            qs.status = "incorrect";
          }
        }
      } else if (q.type === "code") {
        if ((qs.answer || "").trim() === q.starterCode.trim()) {
          qs.marks = 0;
          qs.status = "incorrect";
        } else {
          try {
            const res = await runPythonTests(qs.answer || "", q.testCode);
            qs.testOutput = res.stdout || "";
            qs.testError = res.error || "";
            qs.marks = res.passed ? maxPts : 0;
            qs.status = res.passed ? "correct" : "incorrect";
          } catch (_) {
            qs.marks = 0;
            qs.status = "incorrect";
          }
        }
      } else {
        const res = evaluateStaticQuestion(q, qs);
        qs.rawMarks = Number((res.rawMarks * maxPts).toFixed(2));
        qs.marks = qs.rawMarks;
        qs.status = res.status;
      }
      qs.checked = true;
      recordQuestionProgress(q.id, qs);
    }
  }

  // Save best deck score
  const totalEarned = state.activeQuestions.reduce((acc, q) => acc + state.qStates[q.id].marks, 0);
  const totalPossible = state.activeQuestions.reduce((acc, q) => acc + (q.points || 1), 0);
  const prevBest = state.persisted.deckBest[state.activeDeck.id];
  if (!prevBest || totalEarned > prevBest.bestMarks) {
    state.persisted.deckBest[state.activeDeck.id] = {
      bestMarks: totalEarned,
      total: totalPossible
    };
    savePersisted();
  }

  renderSubmittedSummary();
  showView("view-summary");
}

function renderSubmittedSummary() {
  const totalEarned = state.activeQuestions.reduce((acc, q) => acc + state.qStates[q.id].marks, 0);
  const totalPossible = state.activeQuestions.reduce((acc, q) => acc + (q.points || 1), 0);
  const pct = totalPossible > 0 ? Math.round((totalEarned / totalPossible) * 100) : 0;

  $("summary-badge").textContent = "Submitted & Graded";
  $("summary-heading").textContent = `${state.activeDeck.title} — Results`;
  $("summary-score-box").classList.remove("hidden");
  $("summary-score-big").textContent = `${totalEarned.toFixed(2)} / ${totalPossible.toFixed(2)}`;
  $("summary-score-pct").textContent = `${pct}% accuracy`;

  // Topic breakdown
  const byTopic = {};
  state.activeQuestions.forEach((q) => {
    const label = q.topicLabel;
    if (!byTopic[label]) byTopic[label] = { earned: 0, total: 0 };
    byTopic[label].earned += state.qStates[q.id].marks;
    byTopic[label].total += q.points || 1;
  });

  const breakdownEl = $("review-topic-breakdown");
  breakdownEl.classList.remove("hidden");
  breakdownEl.innerHTML = Object.entries(byTopic)
    .map(([label, d]) => {
      const p = d.total > 0 ? Math.round((d.earned / d.total) * 100) : 0;
      return `
        <div class="breakdown-item">
          <div><strong>${escapeHtml(label)}</strong></div>
          <div>${d.earned.toFixed(1)} / ${d.total.toFixed(1)} (${p}%)</div>
          <div class="breakdown-bar"><div class="breakdown-fill" style="width:${p}%"></div></div>
        </div>
      `;
    })
    .join("");

  const tbody = $("summary-table-body");
  tbody.innerHTML = state.activeQuestions
    .map((q, idx) => {
      const qs = state.qStates[q.id];
      const st = getStatusLabel(qs);
      return `
        <tr>
          <td><button type="button" class="link-btn" data-rev-jump="${idx}">Question ${idx + 1}: ${escapeHtml(q.title)}</button></td>
          <td>${escapeHtml(q.topicLabel)}</td>
          <td><span class="q-status-line ${st.cls}">${st.text}</span></td>
          <td>${qs.marks.toFixed(2)} / ${q.points.toFixed(2)}</td>
        </tr>
      `;
    })
    .join("");

  tbody.querySelectorAll("[data-rev-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-rev-jump"));
      state.currentPage = Math.floor(idx / getPageSize());
      renderQuizWorkspace();
      showView("view-quiz");
    });
  });

  const missedIds = state.activeQuestions
    .filter((q) => state.qStates[q.id].marks < (q.points || 1))
    .map((q) => q.id);

  $("btn-retry-missed").classList.toggle("hidden", missedIds.length === 0);
  $("summary-pre-submit-actions").classList.add("hidden");
  $("summary-post-submit-actions").classList.remove("hidden");
}

// =========================================================
// Online Python Tutor / Scratchpad Drawer
// =========================================================
function openTutorDrawer(initialCode = null) {
  $("tutor-drawer").classList.remove("hidden");
  if (typeof initialCode === "string" && initialCode.trim()) {
    $("tutor-code").value = initialCode;
  }
}

function closeTutorDrawer() {
  $("tutor-drawer").classList.add("hidden");
}

function enableTabIndent(textarea) {
  textarea.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      textarea.value = textarea.value.slice(0, start) + "    " + textarea.value.slice(end);
      textarea.selectionStart = textarea.selectionEnd = start + 4;
    }
  });
}

async function handleRunScratchpad() {
  const code = $("tutor-code").value;
  const stdin = $("tutor-stdin").value;
  const outEl = $("tutor-output");
  const runBtn = $("btn-tutor-run");

  runBtn.disabled = true;
  runBtn.textContent = "Running...";
  outEl.textContent = "Executing Python...";

  try {
    const res = await runPythonCode(code, stdin, (s) => {
      $("py-runtime-status").textContent = s;
    });
    let combined = "";
    if (res.stdout) combined += res.stdout;
    if (res.stderr) combined += (combined ? "\n" : "") + res.stderr;
    if (res.error) combined += (combined ? "\n" : "") + res.error;
    outEl.textContent = combined || "(Program finished with no output)";
  } catch (err) {
    outEl.textContent = `Runtime error: ${err.message}`;
  } finally {
    runBtn.disabled = false;
    runBtn.textContent = "▶ Run Python";
  }
}

// =========================================================
// Initialization & Event Wiring
// =========================================================
function init() {
  renderCourseHeader();
  enableTabIndent($("tutor-code"));

  $("btn-home").addEventListener("click", () => {
    stopTimer();
    renderCourseHeader();
    showView("view-hub");
  });

  $("course-select").addEventListener("change", (e) => {
    stopTimer();
    state.courseId = e.target.value;
    renderCourseHeader();
    showView("view-hub");
  });

  $("btn-switch-cs1302").addEventListener("click", () => {
    state.courseId = "cs1302";
    $("course-select").value = "cs1302";
    renderCourseHeader();
  });

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.globalMode = btn.getAttribute("data-mode");
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.filterCategory = tab.getAttribute("data-filter");
      document.querySelectorAll(".filter-tab").forEach((t) => t.classList.toggle("active", t === tab));
      renderDecks();
    });
  });

  $("deck-search").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderDecks();
  });

  $("btn-review-missed").addEventListener("click", () => {
    const ids = getMissedAndFlaggedIds();
    if (ids.length === 0) {
      alert("You have no missed or flagged CS1302 questions yet! Try a quiz or flag questions while practicing.");
      return;
    }
    openDeckCover({
      id: "missed-flagged",
      category: "topic",
      badge: "Personal Review",
      title: "Missed & Flagged CS1302 Questions",
      description: "Focused drill containing every question you flagged or scored below 1.00 on.",
      timeLimitMinutes: Math.max(15, ids.length * 2),
      questionIds: ids
    });
  });

  $("btn-reset-progress").addEventListener("click", () => {
    if (confirm("Clear all saved CS1302 practice scores and flags?")) {
      state.persisted = { history: {}, deckBest: {} };
      savePersisted();
      renderStats();
      renderDecks();
    }
  });

  // Cover navigation
  $("cover-back-home").addEventListener("click", () => showView("view-hub"));
  $("btn-cover-cancel").addEventListener("click", () => showView("view-hub"));
  $("btn-attempt-quiz").addEventListener("click", handleAttemptClick);

  // Start modal
  $("modal-start-close").addEventListener("click", () => $("modal-start-confirm").classList.add("hidden"));
  $("modal-start-cancel-btn").addEventListener("click", () => $("modal-start-confirm").classList.add("hidden"));
  $("modal-start-confirm-btn").addEventListener("click", beginQuizAttempt);

  // Quiz navigation & actions
  $("quiz-back-home").addEventListener("click", () => {
    stopTimer();
    renderCourseHeader();
    showView("view-hub");
  });

  $("quiz-per-page-select").addEventListener("change", (e) => {
    state.perPage = e.target.value;
    state.currentPage = 0;
    renderQuizWorkspace();
  });

  $("btn-prev-page").addEventListener("click", () => {
    if (state.currentPage > 0) {
      state.currentPage -= 1;
      renderQuizWorkspace();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  $("btn-next-page").addEventListener("click", () => {
    if (state.currentPage < getTotalPages() - 1) {
      state.currentPage += 1;
      renderQuizWorkspace();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  $("btn-finish-attempt").addEventListener("click", openSummaryView);
  $("btn-bottom-finish").addEventListener("click", openSummaryView);

  $("btn-restart-quiz").addEventListener("click", () => {
    if (state.activeDeck) beginQuizAttempt();
  });

  // Summary actions
  $("btn-return-attempt").addEventListener("click", () => showView("view-quiz"));
  $("btn-submit-all").addEventListener("click", () => $("modal-submit-confirm").classList.remove("hidden"));
  $("modal-submit-close").addEventListener("click", () => $("modal-submit-confirm").classList.add("hidden"));
  $("modal-submit-cancel-btn").addEventListener("click", () => $("modal-submit-confirm").classList.add("hidden"));
  $("modal-submit-confirm-btn").addEventListener("click", async () => {
    $("modal-submit-confirm").classList.add("hidden");
    await finalizeSubmission();
  });

  $("btn-review-all-questions").addEventListener("click", () => {
    state.perPage = "all";
    $("quiz-per-page-select").value = "all";
    state.currentPage = 0;
    renderQuizWorkspace();
    showView("view-quiz");
  });

  $("btn-retry-missed").addEventListener("click", () => {
    const missedIds = state.activeQuestions
      .filter((q) => state.qStates[q.id].marks < 1)
      .map((q) => q.id);
    if (missedIds.length > 0) {
      openDeckCover({
        id: "retry-missed",
        category: "topic",
        badge: "Targeted Retry",
        title: `Retry Missed — ${state.activeDeck.title}`,
        description: "Re-practice the questions you missed from your previous attempt.",
        timeLimitMinutes: Math.max(10, missedIds.length * 2),
        questionIds: missedIds
      });
    }
  });

  $("btn-summary-home").addEventListener("click", () => {
    renderCourseHeader();
    showView("view-hub");
  });

  // Tutor drawer
  $("btn-open-tutor").addEventListener("click", () => openTutorDrawer());
  $("btn-inline-tutor").addEventListener("click", () => openTutorDrawer());
  $("btn-close-tutor").addEventListener("click", closeTutorDrawer);
  $("tutor-preset-select").addEventListener("change", (e) => {
    const key = e.target.value;
    if (key && TUTOR_PRESETS[key]) {
      $("tutor-code").value = TUTOR_PRESETS[key];
    }
  });
  $("btn-tutor-clear").addEventListener("click", () => {
    $("tutor-code").value = "";
  });
  $("btn-clear-output").addEventListener("click", () => {
    $("tutor-output").textContent = "";
  });
  $("btn-tutor-run").addEventListener("click", handleRunScratchpad);
}

document.addEventListener("DOMContentLoaded", init);
