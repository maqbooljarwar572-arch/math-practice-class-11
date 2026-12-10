// ============================================================================
// Class 11 Math Step-by-Step Practice Engine (100% Offline Ready)
// Path in GitHub repo: www/app.js
// ============================================================================

(function () {
  "use strict";

  const STORAGE_KEY = "math_practice_ex4_1_progress_v1";
  const LETTERS = ["A", "B", "C", "D"];

  // App state
  let progress = loadProgress();
  let currentQIndex = null;
  let currentStepIndex = 0;
  let firstTryHits = 0;
  let stepHadWrongAttempt = false;
  let isTransitioning = false;

  // DOM Elements
  const viewHome = document.getElementById("view-home");
  const viewPractice = document.getElementById("view-practice");
  const btnBack = document.getElementById("btn-back");
  const headerTitle = document.getElementById("header-title");
  const headerSubtitle = document.getElementById("header-subtitle");
  const progressText = document.getElementById("progress-text");
  const progressFill = document.getElementById("progress-fill");
  const btnResetAll = document.getElementById("btn-reset-all");
  const questionListEl = document.getElementById("question-list");

  const practiceBadge = document.getElementById("practice-badge");
  const practiceTopic = document.getElementById("practice-topic");
  const stepCounter = document.getElementById("step-counter");
  const problemText = document.getElementById("problem-text");
  const btnTrick = document.getElementById("btn-trick");
  const trickBox = document.getElementById("trick-box");

  const notebookSection = document.getElementById("notebook-section");
  const notebookList = document.getElementById("notebook-list");

  const activeStepCard = document.getElementById("active-step-card");
  const stepTitle = document.getElementById("step-title");
  const stepPrompt = document.getElementById("step-prompt");
  const optionsList = document.getElementById("options-list");
  const feedbackBox = document.getElementById("feedback-box");
  const btnHint = document.getElementById("btn-hint");
  const hintBox = document.getElementById("hint-box");

  const completeCard = document.getElementById("complete-card");
  const completeStats = document.getElementById("complete-stats");
  const finalAnswerText = document.getElementById("final-answer-text");
  const btnRetryQ = document.getElementById("btn-retry-q");
  const btnNextQ = document.getElementById("btn-next-q");

  const btnFormulas = document.getElementById("btn-formulas");
  const formulaModal = document.getElementById("formula-modal");
  const btnCloseModal = document.getElementById("btn-close-modal");
  const formulaList = document.getElementById("formula-list");

  // ================= KATEX LOADER (LOCAL FIRST, CDN FALLBACK) =================
  function renderMathIn(el) {
    if (!el) return;
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false
        });
      } catch (e) {
        // Fallback leaves raw math visible if anything fails
      }
    }
  }

  function ensureKatexLoaded(onReady) {
    if (typeof window.renderMathInElement === "function") {
      onReady();
      return;
    }
    // Load from CDN only if local libs/katex was not bundled yet (e.g. GitHub Pages preview)
    const s1 = document.createElement("script");
    s1.src = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js";
    s1.onload = function () {
      const s2 = document.createElement("script");
      s2.src = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js";
      s2.onload = onReady;
      s2.onerror = onReady;
      document.head.appendChild(s2);
    };
    s1.onerror = onReady;
    document.head.appendChild(s1);
  }

  // ================= OFFLINE PROGRESS STORAGE =================
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  // ================= RENDER FORMULA SHEET =================
  function buildFormulaSheet() {
    if (!window.EX_4_1 || !window.EX_4_1.formulas) return;
    formulaList.innerHTML = "";
    window.EX_4_1.formulas.forEach(function (item) {
      const div = document.createElement("div");
      div.className = "formula-item";
      div.innerHTML =
        '<div class="formula-name">' + escapeHtml(item.name) + "</div>" +
        '<div class="formula-math">' + escapeHtml(item.formula) + "</div>";
      formulaList.appendChild(div);
    });
    renderMathIn(formulaList);
  }

  // ================= HOME SCREEN =================
  function showHome(pushHistory) {
    currentQIndex = null;
    viewPractice.classList.add("hidden");
    viewHome.classList.remove("hidden");
    btnBack.classList.add("hidden");
    headerTitle.textContent = window.EX_4_1.title;
    headerSubtitle.textContent = window.EX_4_1.chapter;

    renderHomeList();
    window.scrollTo({ top: 0, behavior: "instant" });

    if (pushHistory && window.history && window.history.replaceState) {
      window.history.replaceState({ view: "home" }, "");
    }
  }

  function renderHomeList() {
    const questions = window.EX_4_1.questions;
    let doneCount = 0;

    questionListEl.innerHTML = "";

    questions.forEach(function (q, idx) {
      const saved = progress[q.id];
      const isSolved = Boolean(saved && saved.completed);
      if (isSolved) doneCount++;

      const card = document.createElement("button");
      card.type = "button";
      card.className = "q-card" + (isSolved ? " solved" : "");
      card.innerHTML =
        '<div class="q-card-top">' +
          '<div class="q-left-badges">' +
            '<span class="badge">' + escapeHtml(q.number) + "</span>" +
            '<span class="topic-tag">' + escapeHtml(q.topic) + "</span>" +
          "</div>" +
          '<span class="status-pill ' + (isSolved ? "done" : "todo") + '">' +
            (isSolved ? "✓ Solved" : "Practice →") +
          "</span>" +
        "</div>" +
        '<div class="q-preview">' + escapeHtml(q.problem) + "</div>" +
        '<div class="q-meta-bottom">' +
          "<span>" + q.steps.length + " Steps</span>" +
          "<span>" + (isSolved ? "Best Score: " + saved.bestScore + "/" + q.steps.length : "Tap to start") + "</span>" +
        "</div>";

      card.addEventListener("click", function () {
        openQuestion(idx, true);
      });

      questionListEl.appendChild(card);
    });

    const total = questions.length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    progressText.textContent = doneCount + " / " + total + " Completed";
    progressFill.style.width = pct + "%";

    renderMathIn(questionListEl);
  }

  // ================= PRACTICE SCREEN =================
  function openQuestion(index, pushHistory) {
    const q = window.EX_4_1.questions[index];
    if (!q) return;

    currentQIndex = index;
    currentStepIndex = 0;
    firstTryHits = 0;
    stepHadWrongAttempt = false;
    isTransitioning = false;

    viewHome.classList.add("hidden");
    viewPractice.classList.remove("hidden");
    btnBack.classList.remove("hidden");

    headerTitle.textContent = q.title;
    headerSubtitle.textContent = q.topic;

    practiceBadge.textContent = q.number;
    practiceTopic.textContent = q.topic;
    problemText.textContent = q.problem;
    renderMathIn(problemText);
    renderMathIn(practiceTopic);

    trickBox.textContent = q.easyTrick;
    trickBox.classList.add("hidden");
    btnTrick.textContent = "💡 Easy Trick Dekhein";
    renderMathIn(trickBox);

    notebookList.innerHTML = "";
    notebookSection.classList.add("hidden");

    completeCard.classList.add("hidden");
    activeStepCard.classList.remove("hidden");

    renderCurrentStep();
    window.scrollTo({ top: 0, behavior: "instant" });

    if (pushHistory && window.history && window.history.pushState) {
      window.history.pushState({ view: "practice", index: index }, "");
    }
  }

  function renderCurrentStep() {
    const q = window.EX_4_1.questions[currentQIndex];
    const step = q.steps[currentStepIndex];

    stepHadWrongAttempt = false;
    isTransitioning = false;

    stepCounter.textContent = "Step " + (currentStepIndex + 1) + " / " + q.steps.length;

    stepTitle.textContent = step.stepTitle;
    stepPrompt.textContent = step.prompt;
    hintBox.textContent = step.hint;
    hintBox.classList.add("hidden");
    btnHint.textContent = "💡 Hint Chahiye?";

    feedbackBox.classList.add("hidden");
    feedbackBox.className = "feedback-box hidden";
    feedbackBox.textContent = "";

    optionsList.innerHTML = "";
    step.options.forEach(function (optLatex, optIdx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.innerHTML =
        '<span class="option-letter">' + LETTERS[optIdx] + "</span>" +
        '<span class="option-content">' + escapeHtml(optLatex) + "</span>";

      btn.addEventListener("click", function () {
        handleOptionClick(btn, optIdx);
      });

      optionsList.appendChild(btn);
    });

    renderMathIn(activeStepCard);
  }

  function handleOptionClick(clickedBtn, selectedIndex) {
    if (isTransitioning) return;

    const q = window.EX_4_1.questions[currentQIndex];
    const step = q.steps[currentStepIndex];

    if (selectedIndex === step.correct) {
      isTransitioning = true;
      if (!stepHadWrongAttempt) {
        firstTryHits++;
      }

      clickedBtn.classList.add("correct");
      feedbackBox.className = "feedback-box success";
      feedbackBox.textContent = "✓ Bilkul Sahi! Agla step unlock ho raha hai...";
      feedbackBox.classList.remove("hidden");

      // Add solved step to notebook
      appendToNotebook(step.stepTitle, step.solvedLine);

      setTimeout(function () {
        if (currentStepIndex + 1 < q.steps.length) {
          currentStepIndex++;
          renderCurrentStep();
          activeStepCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
        } else {
          showQuestionComplete();
        }
      }, 650);
    } else {
      stepHadWrongAttempt = true;
      clickedBtn.classList.remove("wrong");
      // Trigger reflow so shake animation replays on repeated tap
      void clickedBtn.offsetWidth;
      clickedBtn.classList.add("wrong");

      feedbackBox.className = "feedback-box error";
      feedbackBox.textContent = "✕ " + step.wrongFeedback;
      feedbackBox.classList.remove("hidden");
      renderMathIn(feedbackBox);
    }
  }

  function appendToNotebook(title, solvedLine) {
    notebookSection.classList.remove("hidden");
    const item = document.createElement("div");
    item.className = "notebook-item";
    item.innerHTML =
      '<div class="notebook-step-name">✓ ' + escapeHtml(title) + "</div>" +
      '<div class="notebook-math">' + escapeHtml(solvedLine) + "</div>";
    notebookList.appendChild(item);
    renderMathIn(item);
  }

  function showQuestionComplete() {
    const q = window.EX_4_1.questions[currentQIndex];
    activeStepCard.classList.add("hidden");
    completeCard.classList.remove("hidden");

    stepCounter.textContent = "Completed ✓";
    completeStats.textContent =
      "First-Try Accuracy: " + firstTryHits + " / " + q.steps.length + " steps";
    finalAnswerText.textContent = q.finalAnswer;
    renderMathIn(finalAnswerText);

    // Save offline progress
    const prevBest = progress[q.id] ? progress[q.id].bestScore : 0;
    progress[q.id] = {
      completed: true,
      bestScore: Math.max(prevBest, firstTryHits)
    };
    saveProgress();

    // Update Next Question button label
    if (currentQIndex + 1 < window.EX_4_1.questions.length) {
      btnNextQ.textContent = "Agla Sawal →";
    } else {
      btnNextQ.textContent = "Home par Jayein ✓";
    }

    completeCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  // ================= HELPERS & EVENTS =================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  btnBack.addEventListener("click", function () {
    showHome(true);
  });

  btnTrick.addEventListener("click", function () {
    const isHidden = trickBox.classList.toggle("hidden");
    btnTrick.textContent = isHidden ? "💡 Easy Trick Dekhein" : "💡 Easy Trick Chhupayein";
    if (!isHidden) renderMathIn(trickBox);
  });

  btnHint.addEventListener("click", function () {
    const isHidden = hintBox.classList.toggle("hidden");
    btnHint.textContent = isHidden ? "💡 Hint Chahiye?" : "💡 Hint Chhupayein";
    if (!isHidden) renderMathIn(hintBox);
  });

  btnRetryQ.addEventListener("click", function () {
    if (currentQIndex !== null) {
      openQuestion(currentQIndex, false);
    }
  });

  btnNextQ.addEventListener("click", function () {
    if (currentQIndex + 1 < window.EX_4_1.questions.length) {
      openQuestion(currentQIndex + 1, false);
    } else {
      showHome(true);
    }
  });

  btnResetAll.addEventListener("click", function () {
    if (confirm("Kya aap saari practice progress reset karna chahte hain?")) {
      progress = {};
      saveProgress();
      renderHomeList();
    }
  });

  // Formula Modal Events
  btnFormulas.addEventListener("click", function () {
    formulaModal.classList.remove("hidden");
    renderMathIn(formulaList);
  });

  btnCloseModal.addEventListener("click", function () {
    formulaModal.classList.add("hidden");
  });

  formulaModal.addEventListener("click", function (e) {
    if (e.target === formulaModal) {
      formulaModal.classList.add("hidden");
    }
  });

  // Android Hardware Back Button support
  window.addEventListener("popstate", function () {
    if (!formulaModal.classList.contains("hidden")) {
      formulaModal.classList.add("hidden");
      return;
    }
    if (currentQIndex !== null) {
      showHome(false);
    }
  });

  // ================= INIT =================
  function init() {
    if (!window.EX_4_1) {
      questionListEl.innerHTML =
        '<div class="progress-card">Error: <code>data/ex4_1.js</code> file load nahi hui. Check karein ke file path <code>www/data/ex4_1.js</code> sahi hai.</div>';
      return;
    }
    ensureKatexLoaded(function () {
      buildFormulaSheet();
      showHome(true);
    });
  }

  init();
})();
