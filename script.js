(() => {
  "use strict";

  const STORAGE_KEY = "iks-mastery-quiz-state-v1";
  const THEME_KEY = "iks-mastery-theme";
  const TOTAL = QUIZ_QUESTIONS.length;
  const questionById = new Map(QUIZ_QUESTIONS.map((question) => [question.id, question]));

  const elements = {
    root: document.documentElement,
    quizScreen: document.querySelector("#quiz-screen"),
    resultScreen: document.querySelector("#result-screen"),
    questionCard: document.querySelector("#question-card"),
    questionText: document.querySelector("#question-text"),
    categoryBadge: document.querySelector("#category-badge"),
    sourceNumber: document.querySelector("#source-number"),
    optionsList: document.querySelector("#options-list"),
    feedback: document.querySelector("#feedback"),
    progressLabel: document.querySelector("#progress-label"),
    attemptedLabel: document.querySelector("#attempted-label"),
    progressTrack: document.querySelector(".progress-track"),
    progressFill: document.querySelector("#progress-fill"),
    correctCount: document.querySelector("#correct-count"),
    incorrectCount: document.querySelector("#incorrect-count"),
    remainingCount: document.querySelector("#remaining-count"),
    headerScore: document.querySelector("#header-score"),
    headerScoreTotal: document.querySelector("#header-score-total"),
    previousButton: document.querySelector("#previous-button"),
    nextButton: document.querySelector("#next-button"),
    restartButtons: [document.querySelector("#restart-button"), document.querySelector("#result-restart-button")],
    reviewButton: document.querySelector("#review-button"),
    questionGrid: document.querySelector("#question-grid"),
    questionSearch: document.querySelector("#question-search"),
    categoryFilter: document.querySelector("#category-filter"),
    navigator: document.querySelector(".navigator-card"),
    openNavigator: document.querySelector("#open-navigator"),
    closeNavigator: document.querySelector("#close-navigator"),
    fabCount: document.querySelector("#fab-count"),
    themeToggle: document.querySelector("#theme-toggle"),
    restartDialog: document.querySelector("#restart-dialog"),
    toast: document.querySelector("#toast"),
    scoreRing: document.querySelector("#score-ring"),
    resultPercentage: document.querySelector("#result-percentage"),
    resultTitle: document.querySelector("#result-title"),
    resultMessage: document.querySelector("#result-message"),
    resultScore: document.querySelector("#result-score"),
    resultCorrect: document.querySelector("#result-correct"),
    resultIncorrect: document.querySelector("#result-incorrect"),
    resultAttempted: document.querySelector("#result-attempted")
  };

  let state = loadState();
  let toastTimer;

  function shuffle(values) {
    const copy = [...values];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
    }
    return copy;
  }

  function newState() {
    return {
      order: shuffle(QUIZ_QUESTIONS.map((question) => question.id)),
      answers: {},
      currentIndex: 0,
      completed: false,
      reviewMode: false,
      startedAt: Date.now()
    };
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      const validOrder = saved && Array.isArray(saved.order) && saved.order.length === TOTAL &&
        new Set(saved.order).size === TOTAL && saved.order.every((id) => questionById.has(id));
      if (!validOrder || !saved.answers || typeof saved.currentIndex !== "number") return newState();
      saved.currentIndex = Math.min(Math.max(saved.currentIndex, 0), TOTAL - 1);
      saved.reviewMode = Boolean(saved.reviewMode);
      saved.completed = Boolean(saved.completed);
      return saved;
    } catch (error) {
      return newState();
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function currentQuestion() {
    return questionById.get(state.order[state.currentIndex]);
  }

  function getStats() {
    const entries = Object.entries(state.answers);
    const correct = entries.reduce((count, [id, answer]) => {
      const question = questionById.get(Number(id));
      return count + (question && question.correct === answer ? 1 : 0);
    }, 0);
    return { attempted: entries.length, correct, incorrect: entries.length - correct };
  }

  function render() {
    if (state.completed && !state.reviewMode) {
      renderResults();
      return;
    }
    elements.resultScreen.hidden = true;
    elements.quizScreen.hidden = false;
    elements.openNavigator.hidden = false;
    renderQuestion();
    renderStats();
    renderNavigator();
  }

  function renderQuestion() {
    const question = currentQuestion();
    const selected = state.answers[question.id];
    const answered = selected !== undefined;

    elements.questionCard.classList.add("refresh");
    void elements.questionCard.offsetWidth;
    elements.questionCard.classList.remove("refresh");
    elements.questionText.textContent = question.question;
    elements.categoryBadge.textContent = question.category;
    elements.sourceNumber.textContent = `Source #${question.id}`;
    elements.progressLabel.textContent = `${state.reviewMode ? "Review" : "Question"} ${state.currentIndex + 1} of ${TOTAL}`;
    elements.previousButton.disabled = state.currentIndex === 0;
    elements.nextButton.disabled = false;
    elements.nextButton.textContent = state.currentIndex === TOTAL - 1 ? (state.reviewMode ? "Back to results" : "Finish quiz") : "Next →";
    elements.optionsList.replaceChildren();

    question.options.forEach((optionText, optionIndex) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option";
      button.dataset.index = optionIndex;
      button.setAttribute("aria-label", `Option ${optionIndex + 1}: ${optionText}`);
      button.innerHTML = `<span class="option-key">${String.fromCharCode(65 + optionIndex)}</span><span class="option-text"></span>`;
      button.querySelector(".option-text").textContent = optionText;

      if (answered || state.reviewMode) {
        button.disabled = true;
        if (optionIndex === question.correct) button.classList.add("correct");
        if (optionIndex === selected && selected !== question.correct) button.classList.add("incorrect");
      }
      button.addEventListener("click", (event) => selectAnswer(optionIndex, event));
      elements.optionsList.append(button);
    });

    renderFeedback(question, selected);
  }

  function renderFeedback(question, selected) {
    elements.feedback.hidden = true;
    elements.feedback.className = "feedback";
    if (selected === undefined && !state.reviewMode) return;

    const selectedText = selected === undefined ? "Not answered" : question.options[selected];
    const correctText = question.options[question.correct];
    if (state.reviewMode) {
      elements.feedback.classList.add("review");
      elements.feedback.innerHTML = `<strong>Your answer:</strong> ${escapeHtml(selectedText)}<br><strong>Correct answer:</strong> ${escapeHtml(correctText)}<br><strong>Explanation:</strong> ${escapeHtml(question.explanation || "No explanation was provided in the source PDF.")}`;
    } else if (selected === question.correct) {
      elements.feedback.classList.add("correct");
      elements.feedback.innerHTML = `<strong>Correct.</strong> ${escapeHtml(question.explanation || "That is the answer marked in the source PDF.")}`;
    } else {
      elements.feedback.classList.add("incorrect");
      elements.feedback.innerHTML = `<strong>Not quite.</strong> The correct answer is ${escapeHtml(correctText)}.${question.explanation ? ` ${escapeHtml(question.explanation)}` : ""}`;
    }
    elements.feedback.hidden = false;
  }

  function renderStats() {
    const stats = getStats();
    const progress = (stats.attempted / TOTAL) * 100;
    elements.attemptedLabel.textContent = `${stats.attempted} attempted`;
    elements.progressTrack.setAttribute("aria-valuenow", stats.attempted);
    elements.progressFill.style.width = `${progress}%`;
    elements.correctCount.textContent = stats.correct;
    elements.incorrectCount.textContent = stats.incorrect;
    elements.remainingCount.textContent = TOTAL - stats.attempted;
    elements.headerScore.textContent = stats.correct;
    elements.headerScoreTotal.textContent = `/ ${TOTAL}`;
    elements.fabCount.textContent = `${stats.attempted}/${TOTAL}`;
  }

  function renderNavigator() {
    const query = elements.questionSearch.value.trim().toLowerCase();
    const category = elements.categoryFilter.value;
    const fragment = document.createDocumentFragment();
    let matches = 0;

    state.order.forEach((id, orderIndex) => {
      const question = questionById.get(id);
      if (category && question.category !== category) return;
      if (query && !`${question.question} ${question.options.join(" ")}`.toLowerCase().includes(query)) return;
      matches += 1;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "question-jump";
      button.textContent = orderIndex + 1;
      button.title = question.question;
      button.setAttribute("aria-label", `Go to question ${orderIndex + 1}: ${question.question}`);
      if (orderIndex === state.currentIndex) button.classList.add("current");
      const selected = state.answers[id];
      if (selected !== undefined) button.classList.add(selected === question.correct ? "correct" : "incorrect");
      button.addEventListener("click", () => goToQuestion(orderIndex));
      fragment.append(button);
    });

    elements.questionGrid.replaceChildren(fragment);
    if (!matches) {
      const empty = document.createElement("p");
      empty.className = "empty-filter";
      empty.textContent = "No questions match this filter.";
      elements.questionGrid.append(empty);
    }
  }

  function selectAnswer(optionIndex, event) {
    if (state.reviewMode) return;
    const question = currentQuestion();
    if (state.answers[question.id] !== undefined) return;

    addRipple(event.currentTarget, event);
    state.answers[question.id] = optionIndex;
    saveState();
    renderQuestion();
    renderStats();
    renderNavigator();
  }

  function navigate(direction) {
    if (direction < 0 && state.currentIndex > 0) {
      state.currentIndex -= 1;
    } else if (direction > 0 && state.currentIndex < TOTAL - 1) {
      state.currentIndex += 1;
    } else if (direction > 0 && state.currentIndex === TOTAL - 1) {
      if (state.reviewMode) {
        state.reviewMode = false;
        saveState();
        renderResults();
      } else {
        finishQuiz();
      }
      return;
    }
    saveState();
    render();
    focusQuestion();
  }

  function goToQuestion(orderIndex) {
    state.currentIndex = orderIndex;
    saveState();
    closeNavigator();
    render();
    focusQuestion();
  }

  function finishQuiz() {
    const stats = getStats();
    if (stats.attempted < TOTAL) {
      const firstOpenIndex = state.order.findIndex((id) => state.answers[id] === undefined);
      showToast(`${TOTAL - stats.attempted} questions are still unanswered. Jumping to the first one.`);
      goToQuestion(firstOpenIndex);
      return;
    }
    state.completed = true;
    state.reviewMode = false;
    saveState();
    renderResults();
  }

  function renderResults() {
    const stats = getStats();
    const percentage = Math.round((stats.correct / TOTAL) * 100);
    let title;
    let message;
    if (percentage >= 90) {
      title = "Excellent.";
      message = "An exceptional command of the material. Your consistency across the full question set really shows.";
    } else if (percentage >= 75) {
      title = "Great job.";
      message = "A strong performance with solid understanding. Review the misses and the final stretch is within reach.";
    } else if (percentage >= 50) {
      title = "Good effort.";
      message = "You have a useful foundation. A focused review of the incorrect answers will make the next attempt much stronger.";
    } else {
      title = "Keep practicing.";
      message = "Every attempt builds familiarity. Review each answer, then return with a fresh shuffle and sharpen the weak areas.";
    }

    elements.quizScreen.hidden = true;
    elements.resultScreen.hidden = false;
    elements.openNavigator.hidden = true;
    elements.headerScore.textContent = stats.correct;
    elements.resultPercentage.textContent = `${percentage}%`;
    elements.scoreRing.style.setProperty("--score-angle", `${percentage}%`);
    elements.resultTitle.textContent = title;
    elements.resultMessage.textContent = message;
    elements.resultScore.textContent = `${stats.correct} / ${TOTAL}`;
    elements.resultCorrect.textContent = stats.correct;
    elements.resultIncorrect.textContent = stats.incorrect;
    elements.resultAttempted.textContent = stats.attempted;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startReview() {
    state.reviewMode = true;
    state.currentIndex = 0;
    saveState();
    render();
    focusQuestion();
  }

  function requestRestart() {
    if (typeof elements.restartDialog.showModal === "function") {
      elements.restartDialog.showModal();
    } else if (window.confirm("Restart the quiz and clear all progress?")) {
      restartQuiz();
    }
  }

  function restartQuiz() {
    state = newState();
    elements.questionSearch.value = "";
    elements.categoryFilter.value = "";
    saveState();
    render();
    focusQuestion();
  }

  function populateCategories() {
    const categories = [...new Set(QUIZ_QUESTIONS.map((question) => question.category))];
    elements.categoryFilter.append(new Option("All categories", ""));
    categories.forEach((category) => elements.categoryFilter.append(new Option(category, category)));
  }

  function applyTheme(theme) {
    const nextTheme = theme === "light" ? "light" : "dark";
    elements.root.dataset.theme = nextTheme;
    elements.themeToggle.setAttribute("aria-label", `Switch to ${nextTheme === "dark" ? "light" : "dark"} theme`);
    localStorage.setItem(THEME_KEY, nextTheme);
  }

  function openNavigator() {
    elements.navigator.classList.add("open");
    document.body.classList.add("navigator-open");
    window.setTimeout(() => elements.questionSearch.focus(), 250);
  }

  function closeNavigator() {
    elements.navigator.classList.remove("open");
    document.body.classList.remove("navigator-open");
  }

  function focusQuestion() {
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.setTimeout(() => elements.questionText.focus({ preventScroll: true }), 100);
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.classList.add("show");
    toastTimer = window.setTimeout(() => elements.toast.classList.remove("show"), 3200);
  }

  function addRipple(target, event) {
    const circle = document.createElement("span");
    const diameter = Math.max(target.clientWidth, target.clientHeight);
    const rect = target.getBoundingClientRect();
    circle.className = "ripple";
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - rect.left - diameter / 2}px`;
    circle.style.top = `${event.clientY - rect.top - diameter / 2}px`;
    target.append(circle);
    window.setTimeout(() => circle.remove(), 600);
  }

  function escapeHtml(value) {
    const span = document.createElement("span");
    span.textContent = String(value);
    return span.innerHTML;
  }

  elements.previousButton.addEventListener("click", () => navigate(-1));
  elements.nextButton.addEventListener("click", () => navigate(1));
  elements.restartButtons.forEach((button) => button.addEventListener("click", requestRestart));
  elements.reviewButton.addEventListener("click", startReview);
  elements.questionSearch.addEventListener("input", renderNavigator);
  elements.categoryFilter.addEventListener("change", renderNavigator);
  elements.openNavigator.addEventListener("click", openNavigator);
  elements.closeNavigator.addEventListener("click", closeNavigator);
  elements.themeToggle.addEventListener("click", () => applyTheme(elements.root.dataset.theme === "dark" ? "light" : "dark"));
  elements.restartDialog.addEventListener("close", () => {
    if (elements.restartDialog.returnValue === "confirm") restartQuiz();
  });
  document.addEventListener("click", (event) => {
    if (document.body.classList.contains("navigator-open") && !elements.navigator.contains(event.target) && !elements.openNavigator.contains(event.target)) closeNavigator();
  });
  document.addEventListener("keydown", (event) => {
    if (event.target.matches("input, select") || elements.resultScreen.hidden === false) return;
    if (["1", "2", "3", "4"].includes(event.key)) {
      const button = elements.optionsList.children[Number(event.key) - 1];
      if (button && !button.disabled) button.click();
    } else if (event.key === "ArrowLeft") {
      navigate(-1);
    } else if (event.key === "ArrowRight") {
      navigate(1);
    }
  });

  populateCategories();
  const preferredTheme = localStorage.getItem(THEME_KEY) || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  applyTheme(preferredTheme);
  saveState();
  render();
})();
