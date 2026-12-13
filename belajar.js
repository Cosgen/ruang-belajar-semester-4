"use strict";

const $ = (id) => document.getElementById(id);
const storageKey = "ruang-belajar-semester-4-v1";
const letters = "ABCD";
let state = { course: courses[0].id, scopes: {}, sessions: {}, attempts: [], essays: [], essayChoices: {}, history: [] };

try {
  const saved = localStorage.getItem(storageKey);
  if (saved) Object.assign(state, JSON.parse(saved));
} catch {
  $("storage-notice").hidden = false;
}

const entryParams = new URLSearchParams(location.search);
const requestedCourse = entryParams.get("course");
let course = courses.find((item) => item.id === (requestedCourse || state.course)) || courses[0];
let scope = state.scopes[course.id] || "all";
let view = course.id === "FSAP4102" && entryParams.get("paket") === "pdf"
  ? "module-practice"
  : state.sessions[sessionKey()] ? "practice" : "lesson";

for (const [key, savedSession] of Object.entries(state.sessions)) {
  if (!savedSession.recorded && savedSession.index === savedSession.ids.length) {
    const [id, module] = key.split(":");
    recordResult(savedSession, id, module || "all");
  }
}

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    $("storage-notice").hidden = false;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function currentBank() {
  return banks[course.id];
}

function sessionKey() {
  return scope === "all" ? course.id : course.id + ":" + scope;
}

function moduleReference(file, label) {
  const reference = escapeHtml(label);
  const content = location.protocol === "file:"
    ? '<a href="file:///D:/Kuliah/Semester%204/' + escapeHtml(file) + '">' + reference + "</a>"
    : reference;
  return '<p class="source">' + content + "</p>";
}

function scopeLabel(item, value) {
  return value === "all" ? "Semua modul" : "Modul " + value + " · " + curriculum[item.id][Number(value) - 1].title;
}

function setScope(value) {
  scope = value;
  state.scopes[course.id] = scope;
  persist();
  render();
}

function recordResult(session, id, module) {
  const correct = session.answers.filter((entry) => entry.firstTry && entry.correct).length;
  const total = session.ids.length;
  state.history.push({
    course: id, scope: module, correct, total,
    date: session.answers.at(-1)?.date || new Date().toISOString()
  });
  session.recorded = true;
  persist();
}

function summary(item) {
  const latest = new Map();
  for (const entry of state.attempts) {
    if (entry.course === item.id && entry.firstTry) latest.set(entry.question, entry);
  }
  const attempts = [...latest.values()];
  return {
    seen: attempts.length,
    right: attempts.filter((entry) => entry.correct).length,
    review: [...new Set(attempts.filter((entry) => !entry.correct || !entry.firstTry || entry.confidence === "Rendah").map((entry) => entry.concept))]
  };
}

function moduleBreakdown(item) {
  const latest = new Map();
  for (const entry of state.attempts) {
    if (entry.course === item.id && entry.firstTry) latest.set(entry.question, entry);
  }
  const results = Object.fromEntries(curriculum[item.id].map((_, i) => [i + 1, { total: 0, correct: 0, concepts: new Map() }]));
  const questionById = new Map(banks[item.id].map((entry) => [entry.id, entry]));
  for (const entry of latest.values()) {
    const question = questionById.get(entry.question);
    if (!question) continue;
    const result = results[question.module];
    result.total++;
    if (entry.correct) result.correct++;
    if (!entry.correct || entry.confidence === "Rendah") {
      result.concepts.set(entry.concept, (result.concepts.get(entry.concept) || 0) + 1);
    }
  }
  return results;
}

function setView(mode, focus = false) {
  view = mode;
  render();
  document.dispatchEvent(new CustomEvent("study-view", { detail: view }));
  if (focus) document.querySelector("#" + mode + " h2")?.focus();
}

function render() {
  $("courses").innerHTML = ["5", "12", "13"].map((date) =>
    '<div class="course-date"><p class="eyebrow">' + date + ' Desember</p>' + courses.filter((item) => item.day === date).map((item) =>
      '<button class="course" data-course="' + item.id + '" aria-current="' + (item.id === course.id) + '"><small>' + item.id + '</small>' + item.title + '</button>'
    ).join("") + "</div>"
  ).join("");
  $("mobile-courses").innerHTML = ["5", "12", "13"].map((day) => '<optgroup label="' + day + ' Desember">' +
    courses.filter((item) => item.day === day).map((item) => '<option value="' + item.id + '">' + item.title + "</option>").join("") + "</optgroup>"
  ).join("");
  $("mobile-courses").value = course.id;
  $("course-meta").textContent = course.id + " · " + course.day + " Desember · " + course.time;
  $("course-title").textContent = course.title;
  $("scope").innerHTML = '<option value="all">Semua modul</option>' + curriculum[course.id].map((_, i) =>
    '<option value="' + (i + 1) + '">' + escapeHtml(scopeLabel(course, i + 1)) + "</option>"
  ).join("");
  $("scope").value = scope;
  for (const mode of ["lesson", "practice", "module-practice"]) $(mode).hidden = view !== mode;
  if (view === "lesson") renderLesson();
  else if (view === "practice") renderPractice();
  else if (window.ModulePractice) window.ModulePractice.render(course.id, scope);
}

function renderLesson() {
  if (scope !== "all") {
    const unit = curriculum[course.id][Number(scope) - 1];
    $("lesson").innerHTML = '<article class="card"><p class="eyebrow">Modul ' + scope + '</p><h2 tabindex="-1">' +
      escapeHtml(unit.title) + "</h2><p>Bayangkan situasinya, lalu hubungkan dengan konsep yang dipakai.</p>" +
      unit.cards.map((card) => '<section class="concept-note"><h3>' + escapeHtml(card[0]) + "</h3><p>" +
        escapeHtml(card[3]) + "</p><p><strong>Cara berpikirnya.</strong> " + escapeHtml(card[2]) + "</p></section>").join("") +
      moduleReference(course.book + "/" + course.book + "_M" + scope + ".pdf", "BMP " + course.book + " · Modul " + scope) +
      '<div class="row"><button id="to-practice" class="primary">Latihan modul ini</button></div></article>';
    $("to-practice").onclick = () => setView("practice", true);
    return;
  }
  const directory = '<article class="card"><h2 tabindex="-1">Pilih modul untuk dipelajari</h2><ul class="unit-list">' +
    curriculum[course.id].map((_, i) => '<li><button data-unit="' + (i + 1) + '">' + escapeHtml(scopeLabel(course, i + 1)) + "</button></li>").join("") +
    '</ul><button id="mixed-practice" class="primary">Latihan semua modul</button></article>';
  if (!course.lesson) {
    $("lesson").innerHTML = directory;
    bindDirectory();
    return;
  }
  const interactive = course.id === "STSI4204";
  $("lesson").innerHTML =
    '<article class="card"><p class="eyebrow">Pelajaran pertama</p><h2 tabindex="-1">' + course.lesson + '</h2>' +
    "<p>" + course.analogy + "</p><ol>" + course.steps.map((step) => "<li>" + step + "</li>").join("") + "</ol>" +
    (interactive ? '<div class="visual"><ul class="number-list" aria-label="Waktu pengiriman terurut" id="number-list"></ul><p id="number-result" aria-live="polite"></p><button id="change-number" class="quiet" aria-pressed="false">Coba ubah paket terakhir</button></div>' : "") +
    "<p>" + course.extra + "</p>" + moduleReference(course.file, course.source) +
    '<div class="row"><button id="to-practice" class="primary">Latih pemahaman</button></div></article>' + directory;
  $("to-practice").onclick = () => setView("practice", true);
  bindDirectory();
  if (interactive) {
    let changed = false;
    const renderNumbers = () => {
      $("number-list").innerHTML = [9, 10, 11, 12, changed ? 38 : 13].map((number, i) =>
        "<li" + (i === 2 ? ' class="middle"' : i === 4 && changed ? ' class="changed"' : "") + ">" + number + "</li>"
      ).join("");
      $("number-result").textContent = changed
        ? "Median tetap 11 menit. Total sekarang 80, jadi rata-rata 80 ÷ 5 = 16 menit."
        : "Rata-rata 11 menit. Median 11 menit. Kartu berwarna gelap ada di posisi tengah.";
      $("change-number").textContent = changed ? "Kembalikan ke 13 menit" : "Ubah paket terakhir menjadi 38 menit";
      $("change-number").setAttribute("aria-pressed", changed);
    };
    $("change-number").onclick = () => {
      changed = !changed;
      renderNumbers();
    };
    renderNumbers();
  }
}

function bindDirectory() {
  for (const button of $("lesson").querySelectorAll("[data-unit]")) {
    button.onclick = () => {
      setScope(button.dataset.unit);
      $("lesson").querySelector("h2").focus();
    };
  }
  $("mixed-practice").onclick = () => setView("practice", true);
}

function usableBank() {
  return currentBank().filter((item) => scope === "all" || item.module === Number(scope));
}

function freshQuestions(bank) {
  const excluded = new Set(state.attempts.filter((entry) => entry.course === course.id).map((entry) => entry.question));
  for (const [key, session] of Object.entries(state.sessions)) {
    if (key !== course.id && !key.startsWith(course.id + ":")) continue;
    if (session.index < session.ids.length) {
      for (const id of session.ids.slice(session.index)) excluded.add(id);
    }
    if (key === sessionKey()) {
      for (const id of session.skipped || []) excluded.add(id);
    }
  }
  return bank.filter((item) => !excluded.has(item.id));
}

function balancedQuestions(items, length) {
  const buckets = new Map();
  const recent = new Set(state.attempts.filter((entry) => entry.course === course.id).slice(-150).map((entry) => entry.question));
  for (const item of shuffle(items)) {
    if (!buckets.has(item.module)) buckets.set(item.module, []);
    buckets.get(item.module).push(item);
  }
  const pools = shuffle([...buckets.values()]);
  const used = new Map();
  const questions = [];
  while (questions.length < length && pools.some((pool) => pool.length)) {
    for (const pool of pools) {
      if (!pool.length || questions.length >= length) continue;
      const priority = (item) => (used.get(item.module + ":" + item.concept) || 0) * 2 +
        Number(recent.has(item.id)) + (item.comparison && length <= 5 ? 3 : 0);
      const next = pool.reduce((best, item, index) => priority(item) < priority(pool[best]) ? index : best, 0);
      const [selected] = pool.splice(next, 1);
      const key = selected.module + ":" + selected.concept;
      used.set(key, (used.get(key) || 0) + 1);
      questions.push(selected);
    }
  }
  return questions;
}

function startSession(length, review = false) {
  const bank = usableBank();
  const concepts = new Set(summary(course).review);
  const eligible = review ? bank.filter((item) => concepts.has(item.concept)) : freshQuestions(bank);
  const questions = balancedQuestions(eligible, length);
  if (!questions.length) return;
  state.sessions[sessionKey()] = {
    ids: questions.map((item) => item.id),
    orders: questions.map(() => shuffle([0, 1, 2, 3])),
    index: 0, answers: [], feedback: null,
    notice: !review && questions.length < length
      ? "Tersedia " + questions.length + " soal baru dari " + length + " yang kamu pilih."
      : ""
  };
  persist();
  renderPractice(true);
}

function replaceQuestion(session, unit) {
  if (session.feedback || session.triedIndex === session.index) return;
  const candidates = freshQuestions(usableBank()).filter((item) => item.module === unit);
  const [replacement] = shuffle(candidates);
  if (!replacement) return;
  (session.skipped ||= []).push(session.ids[session.index]);
  session.orders ||= session.ids.map(() => [0, 1, 2, 3]);
  session.ids[session.index] = replacement.id;
  session.orders[session.index] = shuffle([0, 1, 2, 3]);
  session.notice = "Soal baru siap dari Modul " + unit + ".";
  persist();
  renderPractice(true);
}

function renderPractice(focus = false) {
  const section = $("practice");
  const session = state.sessions[sessionKey()];
  const bank = usableBank();
  const fresh = freshQuestions(bank);
  const sizes = scope === "all" ? [5, 30, 40, 45, 50] : [5, 10, 15, 20, 30, 40, 45, 50];
  const available = fresh.length ? fresh.length + " soal baru tersedia." : "Bank soal baru di cakupan ini habis atau sedang dipakai di paket lain.";
  const buttonState = fresh.length ? "" : " disabled";
  let content;

  if (!session) {
    const review = new Set(summary(course).review);
    content = '<article class="card"><h2 tabindex="-1">Pilih latihan</h2><p>' + escapeHtml(scopeLabel(course, scope)) +
      " · " + bank.length + " soal dalam bank. <strong>" + available + "</strong></p>" +
      (scope === "all" ? '<p class="muted">Paket campuran membagi soal ke modul yang masih punya soal baru.</p>' : "") +
      '<div class="row"><label for="package-length">Jumlah soal</label><select id="package-length">' +
      sizes.map((size) => '<option value="' + size + '">' + (size === 5 ? "5 soal · Pemanasan" : size + " soal") + "</option>").join("") +
      '</select><button id="generate-package" class="primary"' + buttonState + '>Generate paket baru</button></div>' +
      (bank.some((item) => review.has(item.concept)) ? '<div class="row"><button id="review-package" class="quiet">Ulangi konsep yang sulit</button></div>' : "") +
      "</article>";
  } else if (session.index >= session.ids.length) {
    const firstPass = session.answers.filter((entry) => entry.correct && entry.firstTry).length;
    const review = [...new Set(session.answers.filter((entry) => !entry.firstTry || !entry.correct || entry.confidence === "Rendah").map((entry) => entry.concept))];
    const score = Math.round(firstPass * 100 / session.ids.length);
    content = '<article class="card"><h2 tabindex="-1">Nilai latihan ' + score + '/100</h2><p>Benar pada percobaan pertama: <strong>' + firstPass + " dari " + session.ids.length + "</strong>. " + (score >= 80 ? "Target latihan tercapai." : "Perlu penguatan sebelum mencoba lagi.") + "</p>" +
      (review.length ? "<p>Konsep untuk diulang: " + review.join(", ") + ".</p>" : "<p>Di latihan ini, jawabanmu tepat sejak percobaan pertama dan keyakinanmu cukup.</p>") +
      '<p class="muted">' + available + '</p><div class="row">' +
      '<button id="generate-package" class="primary"' + buttonState + '>Generate paket baru</button>' +
      '<button id="new-session" class="quiet">Ubah jumlah soal</button></div></article>';
  } else {
    const item = currentBank().find((entry) => entry.id === session.ids[session.index]);
    const feedback = session.feedback;
    const order = session.orders?.[session.index] || [0, 1, 2, 3];
    const correctLetter = letters[order.indexOf(item.answer)];
    const detailedFeedback = scope !== "all" && item.reasoning;
    const canReplace = !feedback && session.triedIndex !== session.index && fresh.some((question) => question.module === item.module);
    content = '<article class="card"><p class="eyebrow">Soal ' + (session.index + 1) + " dari " + session.ids.length + '</p>' +
      '<progress class="question-progress" aria-label="Jumlah soal yang telah dibahas" max="' + session.ids.length + '" value="' + session.index + '"></progress>' +
      '<div class="question-head"><h2 tabindex="-1">Coba pikirkan</h2>' +
      (!feedback && session.triedIndex !== session.index ? '<button id="generate-question" class="quiet"' + (canReplace ? "" : " disabled") + '>Generate soal lain</button>' : "") +
      "</div>" + (session.notice ? '<p class="generation-notice" role="status">' + session.notice + "</p>" : "") +
      '<form id="answer-form"><fieldset><legend>' + escapeHtml(item.prompt) + "</legend>" +
      order.map((optionIndex, position) => '<label class="choice"><input type="radio" name="answer" value="' + optionIndex + '" required' +
        (feedback?.selected === optionIndex ? " checked" : "") + (feedback ? " disabled" : "") + "><b>" + letters[position] + ".</b><span>" + escapeHtml(item.options[optionIndex]) + "</span></label>").join("") +
      "</fieldset>" +
      (!feedback ? '<label for="reason">Apa alasanmu? <span class="muted">(opsional)</span></label><textarea id="reason" maxlength="600" rows="2"></textarea>' +
        '<label for="confidence">Seberapa yakin kamu? </label><select id="confidence"><option>Sedang</option><option>Rendah</option><option>Tinggi</option></select>' +
        '<details><summary>Buka petunjuk</summary><p>' + escapeHtml(item.hint) + '</p></details><div class="row"><button class="primary">Periksa jawaban</button></div>' : "") +
      "</form>" +
      (feedback ? '<div id="feedback" class="feedback' + (feedback.correct ? "" : " wrong") + '" tabindex="-1" role="status"><strong>' +
        (feedback.correct ? "Tepat." : detailedFeedback ? "Belum tepat." : "Belum tepat. Jawaban yang tepat adalah " + correctLetter + ". " + escapeHtml(item.options[item.answer])) +
        "</strong>" + (detailedFeedback ? moduleExplanation(item, feedback.selected, correctLetter) : "<p>" + escapeHtml(item.explanation) + "</p>") +
        moduleReference(course.book + "/" + course.book + "_M" + item.module + ".pdf", "Rujukan BMP Modul " + item.module) +
        (feedback.reason ? '<p class="muted">Alasanmu: ' + escapeHtml(feedback.reason) + "</p>" : "") + '</div><div class="row">' +
        (!feedback.correct ? '<button id="retry" class="primary">Coba jawab lagi</button>' : "") +
        '<button id="next" class="' + (feedback.correct ? "primary" : "quiet") + '">' + (session.index + 1 === session.ids.length ? "Lihat hasil" : "Soal berikutnya") + "</button></div>" : "") +
      (session.index === 0 && session.triedIndex === undefined ? '<div class="row"><button id="change-session" class="quiet">Ubah paket</button></div>' : "") + "</article>";
  }
  section.innerHTML = content + (course.id === "STSI4208" ? essayMarkup() : "");
  if ($("generate-package")) $("generate-package").onclick = () =>
    startSession(Number($("package-length")?.value || session?.ids.length || 5));
  if ($("review-package")) $("review-package").onclick = () => startSession(5, true);
  if ($("generate-question")) $("generate-question").onclick = () => {
    const item = currentBank().find((entry) => entry.id === session.ids[session.index]);
    replaceQuestion(session, item.module);
  };
  const changeSession = $("new-session") || $("change-session");
  if (changeSession) changeSession.onclick = () => {
    delete state.sessions[sessionKey()];
    persist();
    renderPractice(true);
  };
  if ($("answer-form") && !session.feedback) $("answer-form").onsubmit = checkAnswer;
  if ($("retry")) $("retry").onclick = () => {
    session.feedback = null;
    persist();
    renderPractice(true);
  };
  if ($("next")) $("next").onclick = () => {
    session.answers.push(session.feedback);
    session.index++;
    session.feedback = null;
    session.notice = "";
    if (session.index === session.ids.length) recordResult(session, course.id, scope);
    persist();
    renderPractice(true);
  };
  if ($("essay-form")) $("essay-form").onsubmit = saveEssay;
  if ($("essay-rotate")) $("essay-rotate").onclick = () => {
    const key = sessionKey();
    state.essayChoices[key] = (state.essayChoices[key] || 0) + 1;
    persist();
    renderPractice();
    $("essay-answer").focus();
  };
  if (focus) section.querySelector("h2").focus();
}

function checkAnswer(event) {
  event.preventDefault();
  const session = state.sessions[sessionKey()];
  const questionId = session.ids[session.index];
  const item = currentBank().find((entry) => entry.id === questionId);
  const selected = Number(new FormData(event.currentTarget).get("answer"));
  const attempted = session.triedIndex === session.index;
  session.triedIndex = session.index;
  const entry = {
    course: course.id, question: questionId, concept: item.concept,
    selected, correct: selected === item.answer, firstTry: !attempted,
    confidence: $("confidence").value, reason: $("reason").value.trim(),
    date: new Date().toISOString()
  };
  session.feedback = entry;
  state.attempts.push(entry);
  persist();
  renderPractice();
  $("feedback").focus();
}

function essayCase() {
  const units = curriculum[course.id];
  const selection = state.essayChoices[sessionKey()] || 0;
  if (scope === "all" && selection === 0) return { ...essay, id: "original", module: 3 };
  const options = (scope === "all" ? units : [units[Number(scope) - 1]]).flatMap((unit) =>
    unit.cards.map((card, position) => ({ card, module: units.indexOf(unit) + 1, position }))
  );
  const adjusted = scope === "all" ? selection - 1 : selection;
  const { card: [concept, action, reason, scenario], module, position } = options[adjusted % options.length];
  return {
    id: "m" + module + "-c" + position, module,
    prompt: scenario + " Uraikan masalah utama, tindakan yang kamu pilih, dan alasan tindakan itu cocok.",
    example: "Konsep yang digunakan adalah " + concept.toLowerCase() + ". " + action + " " + reason,
    checklist: ["Aku menyebutkan masalah utama pada kasus.", "Aku memilih tindakan yang cocok dengan masalah.", "Aku menjelaskan mengapa tindakan itu membantu."]
  };
}

function essayMarkup() {
  const current = essayCase();
  const previous = state.essays.findLast((entry) => (entry.caseId || "original") === current.id);
  return '<article class="card"><h2 tabindex="-1">Latihan esai</h2><p>' + escapeHtml(current.prompt) + '</p>' +
    '<form id="essay-form"><label for="essay-answer">Tulis jawabanmu</label><textarea id="essay-answer" rows="5" required maxlength="2500">' +
    escapeHtml(previous?.answer || "") + '</textarea><div class="row"><button class="primary">Simpan dan bandingkan</button>' +
    '<button id="essay-rotate" type="button" class="quiet">Ganti kasus esai</button></div></form>' +
    (previous ? '<div id="essay-feedback" class="feedback" tabindex="-1"><strong>Contoh jawaban dan panduan cek mandiri</strong><p>' + escapeHtml(current.example) +
      "</p><ul>" + current.checklist.map((point) => "<li>" + point + "</li>").join("") +
      "</ul><p>Untuk pembahasan jawabanmu, kirim draf esai di chat.</p></div>" : "") + "</article>";
}

function saveEssay(event) {
  event.preventDefault();
  const answer = $("essay-answer").value.trim();
  if (!answer) {
    $("essay-answer").value = "";
    $("essay-answer").reportValidity();
    return;
  }
  const current = essayCase();
  state.essays.push({ answer, caseId: current.id, module: current.module, prompt: current.prompt, date: new Date().toISOString() });
  persist();
  renderPractice();
  $("essay-feedback").focus();
}

function openProgress() {
  $("progress-content").innerHTML = '<div class="scope-control"><label for="progress-course">Mata kuliah</label><select id="progress-course">' +
    courses.map((item) => '<option value="' + item.id + '">' + item.title + "</option>").join("") + '</select></div><div id="progress-report"></div>';
  $("progress-course").value = course.id;
  $("progress-course").onchange = renderProgress;
  renderProgress();
  $("progress-dialog").showModal();
}

function dateLabel(date) {
  return new Date(date).toLocaleString("id-ID", {
    timeZone: "Asia/Makassar", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit"
  }) + " WITA";
}

function renderProgress() {
  const item = courses.find((entry) => entry.id === $("progress-course").value);
  const info = summary(item);
  const results = state.history.filter((entry) => entry.course === item.id);
  const marks = results.map((entry) => Math.round(entry.correct * 100 / entry.total));
  const modules = Object.entries(moduleBreakdown(item));
  const tested = modules.filter(([, entry]) => entry.total);
  const recommendations = tested.filter(([, entry]) => entry.concepts.size > 0)
    .sort(([, first], [, second]) => first.correct / first.total - second.correct / second.total);
  const recentResults = results.slice(-12);
  const chart = results.length ?
    '<h3>Grafik 12 nilai terakhir</h3><div class="score-chart" aria-label="Grafik nilai latihan dari 0 sampai 100">' +
      marks.slice(-12).map((score, index) => '<div class="score-point" title="' + escapeHtml(dateLabel(recentResults[index].date)) +
        '"><strong>' + score + '</strong><div class="score-bar" aria-hidden="true"><span style="--score:' + score +
        '"></span></div><small>#' + (Math.max(0, marks.length - 12) + index + 1) + '</small></div>').join("") + '</div>' :
    "<p>Selesaikan satu paket agar nilai pertamamu muncul di grafik.</p>";
  const history = results.length ? '<h3>Riwayat nilai</h3><ol class="history-list">' +
    results.map((entry, index) => '<li><strong>#' + (index + 1) + " · " + marks[index] + "/100</strong> · " +
      escapeHtml(dateLabel(entry.date)) + " · " + escapeHtml(scopeLabel(item, entry.scope)) +
      " (" + entry.correct + "/" + entry.total + " benar)</li>").reverse().join("") + "</ol>" : "";
  const coverage = '<h3>Hasil per modul</h3><ul class="history-list">' + modules.map(([number, result]) => {
    const percent = result.total ? Math.round(result.correct * 100 / result.total) : 0;
    const rating = result.total < 3 ? "Bukti awal" : percent >= 80 ? "Target latihan tercapai" : "Perlu penguatan";
    return "<li><strong>" + escapeHtml(scopeLabel(item, number)) + "</strong><br>" +
      (result.total ? percent + "/100 · " + result.correct + "/" + result.total + " soal unik · " + rating : "Belum diukur") + "</li>";
  }).join("") + "</ul>";
  $("progress-report").innerHTML = '<p class="muted">Nilai memakai jawaban percobaan pertama. Target latihan 80/100. Nilai ini untuk mengukur latihan mandiri.</p>' +
    (results.length ? '<p><strong>Nilai terbaru ' + marks.at(-1) + '/100.</strong> ' +
      (marks.at(-1) >= 80 ? "Target latihan tercapai untuk paket ini." : "Paket terakhir masih perlu penguatan.") + "</p>" : "") +
    chart + history + "<h3>Saran materi untukmu</h3>" +
    (recommendations.length ? '<ul class="review-list">' + recommendations.map(([number, result]) => {
      const review = [...result.concepts.keys()].slice(0, 4).map(escapeHtml).join(", ");
      return '<li><strong>' + escapeHtml(scopeLabel(item, number)) + '</strong><br>Ulangi ' + review + ' · ' +
        result.correct + " dari " + result.total + ' soal tepat pada percobaan pertama. ' +
        '<button class="quiet" data-review-unit="' + number + '">Buka modul</button></li>';
    }).join("") + "</ul>" :
      (info.seen ? "<p>Jawaban yang tercatat sudah tepat dengan keyakinan cukup. Coba cakupan lebih luas untuk menguji konsep lain.</p>" : "<p>Belum ada jawaban untuk menentukan materi yang perlu diulang.</p>")) +
    '<p class="muted">Modul yang sudah dicoba ' + tested.length + " dari " + modules.length + ".</p>" + coverage;
  for (const button of $("progress-report").querySelectorAll("[data-review-unit]")) {
    button.onclick = () => {
      $("progress-dialog").close();
      course = item;
      state.course = item.id;
      setScope(button.dataset.reviewUnit);
      setView("lesson", true);
    };
  }
}

function exportProgress() {
  const log = ["# Catatan latihan Semester 4", ""];
  for (const item of courses) {
    const info = summary(item);
    log.push("## " + item.id + " — " + item.title, "", "Benar pada percobaan pertama untuk " + info.right + " dari " + info.seen + " soal unik.");
    if (info.review.length) log.push("Perlu diulang: " + info.review.join(", ") + ".");
    const scores = state.history.filter((entry) => entry.course === item.id);
    for (const entry of scores) log.push("- Nilai " + Math.round(entry.correct * 100 / entry.total) + "/100 · " + scopeLabel(item, entry.scope) + " · " + dateLabel(entry.date));
    for (const [number, result] of Object.entries(moduleBreakdown(item))) {
      if (!result.total) continue;
      log.push("- " + scopeLabel(item, number) + " · " + result.correct + "/" + result.total + " benar pada percobaan pertama.");
      if (result.concepts.size) log.push("  - Pelajari ulang: " + [...result.concepts.keys()].join(", ") + ".");
    }
    for (const entry of state.attempts.filter((record) => record.course === item.id)) {
      const checked = banks[item.id].find((record) => record.id === entry.question);
      if (!checked) continue;
      log.push("- " + dateLabel(entry.date) + " · Modul " + checked.module + " · " + entry.concept + " · " + checked.prompt,
        "  - Pilihan: " + checked.options[entry.selected] + " · " + (entry.correct ? "benar" : "keliru") + " · Keyakinan " + entry.confidence.toLowerCase() + ".");
      if (entry.reason) log.push("  - Alasan: " + entry.reason.replace(/\s+/g, " "));
    }
    if (item.id === "STSI4208") {
      for (const entry of state.essays) log.push("- Draf esai Modul " + (entry.module || 3) + " · " + dateLabel(entry.date) + ": " + entry.answer.replace(/\s+/g, " "));
    }
    log.push("");
  }
  const url = URL.createObjectURL(new Blob([log.join("\n")], { type: "text/markdown;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "Catatan-Latihan-Semester-4.md";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function chooseCourse(id) {
  course = courses.find((item) => item.id === id);
  state.course = course.id;
  scope = state.scopes[course.id] || "all";
  persist();
  setView(view === "module-practice" ? "module-practice" : "lesson", true);
}

$("courses").onclick = (event) => {
  const button = event.target.closest("[data-course]");
  if (button) chooseCourse(button.dataset.course);
};
$("mobile-courses").onchange = (event) => chooseCourse(event.target.value);
$("scope").onchange = (event) => setScope(event.target.value);
$("export").onclick = exportProgress;
window.study = { view: () => view, setView, openProgress };
$("local-notes").hidden = location.protocol !== "file:";
render();
