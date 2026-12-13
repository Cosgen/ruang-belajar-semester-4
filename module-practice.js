(() => {
  const STORAGE_KEY = "ruang-belajar-semester-4-mod-v1";
  let store = loadStore();
  let lastCourseId = null;
  let lastTopScope = null;
  let shuffleSeeds = {};
  let modalEl = null;
  const packetParams = new URLSearchParams(location.search);
  let organizationPacketOpen = packetParams.get("paket") === "pdf";
  let organizationExamLink = organizationPacketOpen && packetParams.get("mode") === "simulasi";

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && parsed.perCourse) return parsed;
      }
    } catch {}
    return { perCourse: {} };
  }

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {}
  }

  function getCourseState(courseId, courseData) {
    if (!store.perCourse[courseId]) {
      store.perCourse[courseId] = {
        mode: "per",
        moduleNum: courseData.modules[0]?.m || 1,
        tfNum: "all",
        layout: "single",
        shuffle: false,
        filterWrong: false,
        idx: 0,
        answers: {},
        revealedLat: {},
      };
    }
    const cs = store.perCourse[courseId];
    if (!cs.answers) cs.answers = {};
    if (!cs.revealedLat) cs.revealedLat = {};
    if (!courseData.modules.some((m) => m.m === cs.moduleNum)) {
      cs.moduleNum = courseData.modules[0]?.m || 1;
    }
    return cs;
  }

  function qKey(q) {
    return `M${q.m}_TF${q.tf}_Q${q.n}`;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function getScopeQuestions(courseData, cs) {
    let list = [];
    if (cs.mode === "all") {
      for (const mod of courseData.modules) {
        list.push(...mod.mc);
      }
    } else {
      const mod = courseData.modules.find((m) => m.m === cs.moduleNum);
      if (mod) {
        list = cs.tfNum === "all"
          ? [...mod.mc]
          : mod.mc.filter((q) => String(q.tf) === String(cs.tfNum));
      }
    }
    if (cs.filterWrong) {
      list = list.filter((q) => {
        const chosen = cs.answers[qKey(q)];
        return !chosen || chosen !== q.a;
      });
    }
    if (cs.shuffle) {
      const seedKey = `${lastCourseId}_${cs.mode}_${cs.moduleNum}_${cs.tfNum}_${cs.filterWrong}`;
      let order = shuffleSeeds[seedKey];
      const currentKeys = new Set(list.map(qKey));
      if (!order || order.length !== list.length || order.some((k) => !currentKeys.has(k))) {
        const keys = list.map(qKey);
        for (let i = keys.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [keys[i], keys[j]] = [keys[j], keys[i]];
        }
        order = keys;
        shuffleSeeds[seedKey] = order;
      }
      const byKey = new Map(list.map((q) => [qKey(q), q]));
      list = order.map((k) => byKey.get(k)).filter(Boolean);
    }
    return list;
  }

  function getStats(questions, answers) {
    let answered = 0;
    let correct = 0;
    for (const q of questions) {
      const chosen = answers[qKey(q)];
      if (chosen) {
        answered++;
        if (chosen === q.a) correct++;
      }
    }
    return { total: questions.length, answered, correct };
  }

  function openImageModal(src, caption) {
    if (!modalEl) {
      modalEl = el("dialog", "mp-img-dialog");
      const wrap = el("div", "mp-img-dialog-inner");
      const top = el("div", "mp-img-dialog-top");
      const cap = el("span", "mp-img-dialog-cap");
      const closeBtn = el("button", "ghost mp-close-btn", "Tutup");
      closeBtn.type = "button";
      closeBtn.addEventListener("click", () => modalEl.close());
      top.append(cap, closeBtn);
      const img = el("img", "mp-img-full");
      wrap.append(top, img);
      modalEl.append(wrap);
      modalEl.addEventListener("click", (e) => {
        if (e.target === modalEl) modalEl.close();
      });
      document.body.append(modalEl);
    }
    modalEl.querySelector(".mp-img-dialog-cap").textContent = caption;
    modalEl.querySelector(".mp-img-full").src = src;
    modalEl.showModal();
  }

  function renderPromptContent(container, text) {
    const lines = String(text || "").split("\n");
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      if (trimmed.startsWith("- ")) {
        const p = el("div", "mp-bullet", trimmed);
        container.append(p);
      } else {
        const p = el("p", "mp-prompt-line", trimmed);
        container.append(p);
      }
    }
  }

  function buildQuestionCard(q, cs, courseId, courseData, onUpdate, posInfo) {
    const card = el("article", "card mp-qcard");
    const meta = el("div", "mp-qmeta");
    const badge = el("span", "mp-qbadge", `Modul ${q.m} · Tes Formatif ${q.tf} · Soal No. ${q.n}`);
    meta.append(badge);
    if (posInfo) {
      meta.append(el("span", "mp-qpos", posInfo));
    }
    card.append(meta);

    const promptWrap = el("div", "mp-prompt");
    renderPromptContent(promptWrap, q.p);
    card.append(promptWrap);

    if (q.img && q.img.length) {
      const imgStrip = el("div", "mp-img-strip");
      for (const src of q.img) {
        const fig = el("figure", "mp-fig");
        const im = el("img", "mp-qimg");
        im.src = src;
        im.alt = `Gambar pendukung Modul ${q.m} Tes Formatif ${q.tf} Soal ${q.n}`;
        im.loading = "lazy";
        im.title = "Klik untuk memperbesar gambar";
        im.addEventListener("click", () => openImageModal(src, `Modul ${q.m} · Tes Formatif ${q.tf} · Soal ${q.n}`));
        fig.append(im);
        imgStrip.append(fig);
      }
      card.append(imgStrip);
    }

    const key = qKey(q);
    const chosen = cs.answers[key];
    const governance = courseId === "STSI4402" ? governanceExplanation(q) : null;
    const choicesWrap = el("div", "mp-choices");
    if (governance && /\b(kecuali|yang bukan|yang salah)\b/i.test(q.p)) {
      card.append(el("p", "muted", "Soal pengecualian. Cari pilihan yang tidak termasuk atau tidak sesuai."));
    }

    q.k.forEach((optLetter, i) => {
      const optText = q.o[i];
      const btn = el("button", "choice mp-choice");
      btn.type = "button";
      const letterEl = el("span", "mp-opt-key", `${optLetter}.`);
      const textEl = el("span", "mp-opt-text", optText);
      btn.append(letterEl, textEl);

      if (chosen) {
        if (optLetter === q.a) btn.classList.add("is-correct");
        if (chosen === optLetter && chosen !== q.a) btn.classList.add("is-wrong");
        if (chosen === optLetter) btn.classList.add("is-picked");
      }

      btn.addEventListener("click", () => {
        cs.answers[key] = optLetter;
        saveStore();
        onUpdate();
      });
      choicesWrap.append(btn);
    });
    card.append(choicesWrap);

    if (chosen) {
      const ok = chosen === q.a;
      const ansIdx = q.k.indexOf(q.a);
      const ansText = ansIdx >= 0 ? q.o[ansIdx] : "";
      const fb = el("div", `feedback ${ok ? "is-ok" : "is-bad"} mp-feedback`);
      const fbTop = el("div", "mp-fb-head");
      fbTop.append(
        el("strong", "", ok ? "Benar!" : `Kurang tepat (jawaban Anda: ${chosen}).`),
        el("span", "mp-fb-key", governance ? `Kunci Resmi Modul: ${q.a}` : `Kunci Resmi Modul: ${q.a}. ${ansText}`)
      );
      const retryBtn = el("button", "mp-retry-link", "Ulangi soal ini");
      retryBtn.type = "button";
      retryBtn.addEventListener("click", () => {
        delete cs.answers[key];
        saveStore();
        onUpdate();
      });
      fb.append(fbTop);
      const details = governance || getFormativeExplanation(courseId, q, chosen);
      if (details) {
        const explanation = el("div", "mp-explanation");
        if (governance) {
          const clue = el("p", "mp-clue");
          clue.append(el("strong", "", "Kata penentu"), document.createTextNode(` — ${governance.clue}`));
          explanation.append(clue);
        }
        const heading = details.guided ? "Cara menalar soal ini" : "Kenapa jawabannya begitu?";
        explanation.append(el("strong", "", heading), el("p", "", details.reason));
        const illustration = el("div", "mp-example");
        const exampleTitle = details.guided || details.relatedExample ? "Contoh untuk memahami materi" : "Contoh kasus atau analogi";
        illustration.append(el("strong", "", exampleTitle), el("p", "", details.example));
        explanation.append(illustration, el("p", "muted", `Rujukan: BMP ${courseData.book}, Modul ${q.m}, Tes Formatif ${q.tf}.`));
        fb.append(explanation);
      }
      fb.append(retryBtn);
      card.append(fb);
    }

    return card;
  }

  function renderLatihanSection(container, courseData, cs, onUpdate) {
    const blocks = [];
    if (cs.mode === "all") {
      for (const mod of courseData.modules) {
        for (const l of mod.lat || []) {
          blocks.push({ m: mod.m, ...l });
        }
      }
    } else {
      const mod = courseData.modules.find((m) => m.m === cs.moduleNum);
      if (mod) {
        for (const l of mod.lat || []) {
          blocks.push({ m: mod.m, ...l });
        }
      }
    }

    const wrap = el("section", "mp-latihan-section");
    const hdr = el("div", "mp-lat-header");
    hdr.append(
      el("h3", "", cs.mode === "all" ? `Latihan Uraian & Petunjuk Jawaban (${blocks.length} blok)` : `Latihan Uraian Modul ${cs.moduleNum} (${blocks.length} kegiatan belajar)`),
      el("p", "muted", "Soal uraian asli dari modul untuk menguji pemahaman konseptual beserta petunjuk jawaban resmi.")
    );
    wrap.append(hdr);

    if (!blocks.length) {
      wrap.append(el("p", "muted", "Tidak ada blok latihan uraian di cakupan ini."));
      container.append(wrap);
      return;
    }

    for (const blk of blocks) {
      const lk = `M${blk.m}_KB${blk.kb}`;
      const card = el("article", "card mp-lat-card");
      card.append(el("div", "mp-qbadge", `Modul ${blk.m} · Kegiatan Belajar ${blk.kb} · Latihan`));

      const qBox = el("div", "mp-lat-q");
      renderPromptContent(qBox, blk.q);
      card.append(qBox);

      if (blk.g) {
        const isShown = !!cs.revealedLat[lk];
        const toggle = el("button", "ghost mp-lat-btn", isShown ? "Sembunyikan Petunjuk Jawaban" : "Lihat Petunjuk Jawaban Resmi");
        toggle.type = "button";
        toggle.addEventListener("click", () => {
          cs.revealedLat[lk] = !isShown;
          saveStore();
          onUpdate();
        });
        card.append(toggle);

        if (isShown) {
          const gBox = el("div", "mp-lat-guide");
          gBox.append(el("div", "mp-guide-title", "Petunjuk Jawaban Latihan Resmi Modul:"));
          renderPromptContent(gBox, blk.g);
          card.append(gBox);
        }
      }
      wrap.append(card);
    }

    container.append(wrap);
  }

  function render(courseId, topScope) {
    const root = document.getElementById("module-practice");
    if (!root || typeof modulePracticeData === "undefined") return;

    const courseData = modulePracticeData[courseId];
    if (!courseData) {
      root.innerHTML = "";
      root.append(el("p", "muted", "Data latihan soal modul untuk mata kuliah ini belum tersedia."));
      return;
    }

    const cs = getCourseState(courseId, courseData);
    if (courseId === "FSAP4102" && organizationPacketOpen) {
      renderOrganizationPacket(root, cs, () => {
        organizationPacketOpen = false;
        render(courseId, topScope);
      });
      return;
    }

    // Sync only when user explicitly changes top #scope dropdown on the active course
    if (lastCourseId !== courseId) {
      lastCourseId = courseId;
      lastTopScope = topScope;
    } else if (topScope && topScope !== lastTopScope) {
      lastTopScope = topScope;
      if (topScope === "all") {
        cs.mode = "all";
        cs.tfNum = "all";
        cs.idx = 0;
      } else {
        const n = Number(topScope);
        if (courseData.modules.some((m) => m.m === n)) {
          cs.mode = "per";
          cs.moduleNum = n;
          cs.tfNum = "all";
          cs.idx = 0;
        }
      }
    }

    const rerender = () => render(courseId, topScope);
    root.innerHTML = "";

    // Compute whole-course stats
    const allCourseQs = courseData.modules.flatMap((m) => m.mc);
    const courseStats = getStats(allCourseQs, cs.answers);
    const questions = getScopeQuestions(courseData, cs);
    const scopeStats = getStats(questions, cs.answers);
    if (cs.idx >= questions.length) cs.idx = Math.max(0, questions.length - 1);

    // 1. Header & Controls Panel
    const panel = el("section", "card mp-panel");
    const topBar = el("div", "mp-top");
    const titles = el("div", "mp-titles");
    titles.append(
      el("div", "mp-eyebrow", `${courseId} · Buku ${courseData.book} · Sumber Verbatim Modul UT`),
      (() => {
        const h2 = el("h2", "", `Latihan Soal Modul — ${courseData.title}`);
        h2.tabIndex = -1;
        return h2;
      })()
    );

    const summaryPill = el("div", "mp-stats-box");
    summaryPill.append(
      el("span", "mp-stat-main", `Skor Total MK: ${courseStats.correct}/${courseStats.answered} benar`),
      el("span", "mp-stat-sub", `${courseStats.answered}/${courseStats.total} soal terjawab (${courseData.modules.length} modul)`)
    );
    topBar.append(titles, summaryPill);
    panel.append(topBar);
    if (courseId === "FSAP4102") {
      const packetButton = el("button", "quiet", "Buka paket soal dari PDF");
      packetButton.type = "button";
      packetButton.onclick = () => {
        organizationPacketOpen = true;
        rerender();
        root.querySelector("h2").focus();
      };
      panel.append(packetButton);
    }

    // Scope mode switcher: Per Modul vs Keseluruhan Modul
    const modeRow = el("div", "mp-mode-row");
    const modeBtns = el("div", "mp-seg");
    const btnPer = el("button", `mp-seg-btn ${cs.mode === "per" ? "is-active" : ""}`, `Per Modul (Modul 1–${courseData.modules.length})`);
    btnPer.type = "button";
    btnPer.addEventListener("click", () => {
      cs.mode = "per";
      cs.idx = 0;
      saveStore();
      rerender();
    });
    const btnAll = el("button", `mp-seg-btn ${cs.mode === "all" ? "is-active" : ""}`, `Keseluruhan Modul (${allCourseQs.length} soal)`);
    btnAll.type = "button";
    btnAll.addEventListener("click", () => {
      cs.mode = "all";
      cs.tfNum = "all";
      cs.idx = 0;
      saveStore();
      rerender();
    });
    modeBtns.append(btnPer, btnAll);
    modeRow.append(modeBtns);

    // Quick tools
    const tools = el("div", "mp-tools");
    const layoutBtn = el("button", "ghost mp-tool-btn", cs.layout === "single" ? "Tampilan: 1 per 1" : "Tampilan: Semua Soal");
    layoutBtn.type = "button";
    layoutBtn.addEventListener("click", () => {
      cs.layout = cs.layout === "single" ? "list" : "single";
      saveStore();
      rerender();
    });

    const shufBtn = el("button", `ghost mp-tool-btn ${cs.shuffle ? "is-on" : ""}`, cs.shuffle ? "Urutan: Acak" : "Urutan: Asli Modul");
    shufBtn.type = "button";
    shufBtn.addEventListener("click", () => {
      cs.shuffle = !cs.shuffle;
      cs.idx = 0;
      shuffleSeeds = {};
      saveStore();
      rerender();
    });

    const filterBtn = el("button", `ghost mp-tool-btn ${cs.filterWrong ? "is-on" : ""}`, cs.filterWrong ? "Filter: Belum Benar" : "Filter: Semua Soal");
    filterBtn.type = "button";
    filterBtn.addEventListener("click", () => {
      cs.filterWrong = !cs.filterWrong;
      cs.idx = 0;
      saveStore();
      rerender();
    });

    const resetBtn = el("button", "ghost mp-tool-btn mp-danger", "Reset Skor Cakupan");
    resetBtn.type = "button";
    resetBtn.addEventListener("click", () => {
      const targetQs = cs.mode === "all"
        ? allCourseQs
        : (courseData.modules.find((m) => m.m === cs.moduleNum)?.mc || []);
      let count = 0;
      for (const q of targetQs) {
        if (cs.answers[qKey(q)]) count++;
      }
      if (!count) return;
      if (confirm(`Hapus ${count} jawaban pada ${cs.mode === "all" ? "keseluruhan modul" : "Modul " + cs.moduleNum}?`)) {
        for (const q of targetQs) delete cs.answers[qKey(q)];
        cs.idx = 0;
        saveStore();
        rerender();
      }
    });

    tools.append(layoutBtn, shufBtn, filterBtn, resetBtn);
    modeRow.append(tools);
    panel.append(modeRow);

    // Per-module pills
    if (cs.mode === "per") {
      const modStrip = el("div", "mp-mod-strip");
      for (const mod of courseData.modules) {
        const ms = getStats(mod.mc, cs.answers);
        const active = mod.m === cs.moduleNum;
        const done = ms.answered === ms.total && ms.total > 0;
        const b = el("button", `mp-mod-pill ${active ? "is-active" : ""} ${done ? "is-done" : ""}`);
        b.type = "button";
        b.append(
          el("span", "mp-mod-name", `Modul ${mod.m}`),
          el("span", "mp-mod-meta", `${ms.correct}/${ms.total}`)
        );
        b.addEventListener("click", () => {
          cs.moduleNum = mod.m;
          cs.tfNum = "all";
          cs.idx = 0;
          saveStore();
          rerender();
        });
        modStrip.append(b);
      }
      panel.append(modStrip);

      // Tes Formatif filter inside chosen module
      const activeMod = courseData.modules.find((m) => m.m === cs.moduleNum);
      if (activeMod) {
        const tfNums = [...new Set(activeMod.mc.map((q) => q.tf))].sort((a, b) => a - b);
        if (tfNums.length > 1) {
          const tfStrip = el("div", "mp-tf-strip");
          const allTfBtn = el("button", `mp-tf-chip ${cs.tfNum === "all" ? "is-active" : ""}`, `Semua TF (${activeMod.mc.length} soal)`);
          allTfBtn.type = "button";
          allTfBtn.addEventListener("click", () => {
            cs.tfNum = "all";
            cs.idx = 0;
            saveStore();
            rerender();
          });
          tfStrip.append(allTfBtn);

          for (const tfn of tfNums) {
            const sub = activeMod.mc.filter((q) => q.tf === tfn);
            const tbtn = el("button", `mp-tf-chip ${String(cs.tfNum) === String(tfn) ? "is-active" : ""}`, `Tes Formatif ${tfn} (${sub.length})`);
            tbtn.type = "button";
            tbtn.addEventListener("click", () => {
              cs.tfNum = tfn;
              cs.idx = 0;
              saveStore();
              rerender();
            });
            tfStrip.append(tbtn);
          }
          panel.append(tfStrip);
        }
      }
    }

    // Active scope status bar
    const scopeBar = el("div", "mp-scope-bar");
    const scopeLabel = cs.mode === "all"
      ? `Menampilkan keseluruhan modul (${questions.length} soal)`
      : `Modul ${cs.moduleNum}${cs.tfNum === "all" ? "" : ` · Tes Formatif ${cs.tfNum}`} (${questions.length} soal)`;
    scopeBar.append(
      el("span", "", scopeLabel),
      el("span", "muted", `Terjawab ${scopeStats.answered}/${scopeStats.total} · Benar ${scopeStats.correct}`)
    );
    panel.append(scopeBar);
    root.append(panel);

    // 2. Active Question View
    if (!questions.length) {
      const empty = el("div", "card");
      empty.append(
        el("h3", "", cs.filterWrong ? "Semua soal di cakupan ini sudah dijawab benar!" : "Belum ada soal pilihan ganda di cakupan ini."),
        el("p", "muted", cs.filterWrong ? "Matikan filter 'Belum Benar' atau pilih modul lain." : "Cek bagian Latihan Uraian di bawah.")
      );
      root.append(empty);
    } else if (cs.layout === "single") {
      // Compact Question Number Navigator
      const navCard = el("div", "card mp-nav-card");
      const navGrid = el("div", "mp-nav-grid");
      questions.forEach((q, idx) => {
        const chosen = cs.answers[qKey(q)];
        let cls = "mp-num";
        if (idx === cs.idx) cls += " is-current";
        if (chosen) cls += chosen === q.a ? " is-correct" : " is-wrong";
        const nb = el("button", cls, String(idx + 1));
        nb.type = "button";
        nb.title = `Modul ${q.m} · TF ${q.tf} · Soal ${q.n}`;
        nb.addEventListener("click", () => {
          cs.idx = idx;
          saveStore();
          rerender();
        });
        navGrid.append(nb);
      });
      navCard.append(navGrid);
      root.append(navCard);

      const currentQ = questions[cs.idx];
      const qCard = buildQuestionCard(
        currentQ,
        cs,
        courseId,
        courseData,
        rerender,
        `${cs.idx + 1} / ${questions.length}`
      );
      root.append(qCard);

      // Prev / Next Bar
      const pager = el("div", "mp-pager");
      const prevBtn = el("button", "ghost", "← Soal Sebelumnya");
      prevBtn.type = "button";
      prevBtn.disabled = cs.idx <= 0;
      prevBtn.addEventListener("click", () => {
        if (cs.idx > 0) {
          cs.idx--;
          saveStore();
          rerender();
        }
      });

      const nextBtn = el("button", "primary", cs.idx < questions.length - 1 ? "Soal Berikutnya →" : "Selesai di Cakupan Ini");
      nextBtn.type = "button";
      nextBtn.disabled = cs.idx >= questions.length - 1;
      nextBtn.addEventListener("click", () => {
        if (cs.idx < questions.length - 1) {
          cs.idx++;
          saveStore();
          rerender();
        }
      });
      pager.append(prevBtn, nextBtn);
      root.append(pager);
    } else {
      // List all questions cleanly
      const listWrap = el("div", "mp-list-wrap");
      questions.forEach((q, i) => {
        listWrap.append(buildQuestionCard(q, cs, courseId, courseData, rerender, `${i + 1} / ${questions.length}`));
      });
      root.append(listWrap);
    }

    // 3. Dedicated Latihan Uraian Section
    renderLatihanSection(root, courseData, cs, rerender);
  }

  const statementChoices = [
    ["13", "1 dan 3 benar"], ["23", "2 dan 3 benar"],
    ["12", "1 dan 2 benar"], ["123", "Semuanya benar"]
  ];
  const isStatement = (q) => q.options.length === 3;
  const isGradable = (q) => !isStatement(q) || statementChoices.some(([key]) => key === q.answer);

  function organizationQuestionCard(q, chosen, { review, pick, reset, position }) {
    const card = el("article", "card mp-qcard");
    card.id = "organization-question-" + q.page;
    const statement = isStatement(q);
    const choices = statement ? statementChoices : q.options.map(({ label }, i) => [String(i + 1), label]);
    const heading = el("h3", "", q.prompt);
    heading.tabIndex = -1;
    const context = `Hlm. ${q.page} PDF · ${statement ? "Pernyataan" : "Pilihan ganda biasa"}`;
    card.append(el("p", "mp-qbadge", position ? `Soal ${position} · ${context}` : context), heading);
    if (statement) {
      const statements = el("div");
      q.options.forEach(({ label }, i) => statements.append(el("p", "", `${i + 1}) ${label}`)));
      card.append(statements);
    }
    const actions = el("div", "mp-choices");
    choices.forEach(([key, name], i) => {
      const option = el("button", "choice mp-choice", `${"ABCD"[i]}. ${name}`);
      option.type = "button";
      option.onclick = pick ? () => pick(key, i) : null;
      option.disabled = !pick;
      if (review && key === q.answer) option.classList.add("is-correct");
      if (review && key === chosen && key !== q.answer && isGradable(q)) option.classList.add("is-wrong");
      if (key === chosen) option.classList.add("is-picked");
      option.setAttribute("aria-pressed", String(key === chosen));
      actions.append(option);
    });
    card.append(actions);
    if (!review) return card;

    const result = el("div", "feedback mp-feedback");
    result.id = "organization-feedback-" + q.page;
    result.tabIndex = -1;
    const answerIndex = choices.findIndex(([key]) => key === q.answer);
    const status = chosen === undefined ? "Tidak dijawab" : chosen === q.answer ? "Tepat" : "Kurang tepat";
    const answerHeading = answerIndex < 0 ? "Butir ini tidak dinilai" : `${status} · Jawaban ${"ABCD"[answerIndex]}`;
    result.append(el("strong", "", answerHeading));
    if (q.note) result.append(el("p", "", q.note));
    if (statement) {
      q.options.forEach(({ reason }, i) => result.append(el("p", "", `Pernyataan ${i + 1} · ${reason}`)));
      choices.forEach(([key, name], i) => {
        const missing = [...q.answer].filter((number) => !key.includes(number));
        const extra = [...key].filter((number) => !q.answer.includes(number));
        const why = [missing.length && "melewatkan " + missing.join(" dan "), extra.length && "memasukkan " + extra.join(" dan ")].filter(Boolean).join(" serta ");
        result.append(el("p", "", `${"ABCD"[i]}. ${name} — ${why || "kombinasi sesuai dengan semua pernyataan yang tepat"}.`));
      });
    } else {
      q.options.forEach(({ label, reason }, i) => result.append(el("p", "", `${"ABCD"[i]}. ${label} — ${reason}`)));
    }
    if (reset) result.append(reset);
    card.append(result);
    return card;
  }

  function renderOrganizationPacket(root, courseState, back) {
    const packet = courseState.pdfPacket ||= { filter: "all", layout: "single", index: 0, answers: {} };
    if (organizationExamLink) {
      packet.mode = "exam";
      organizationExamLink = false;
    }
    const filtered = organizationPacket.filter((q) => packet.filter === "all" ||
      (q.options.length === 3) === (packet.filter === "statement"));
    const rerender = () => {
      saveStore();
      renderOrganizationPacket(root, courseState, back);
    };
    const button = (label, action, style = "quiet") => {
      const node = el("button", style, label);
      node.type = "button";
      node.onclick = action;
      return node;
    };
    const control = (id, label, items, value, onChange) => {
      const wrap = el("div", "scope-control");
      const caption = el("label", "", label);
      caption.htmlFor = id;
      const select = el("select");
      select.id = id;
      for (const [key, name] of items) {
        const option = el("option", "", name);
        option.value = key;
        select.append(option);
      }
      select.value = value;
      select.onchange = () => {
        onChange(select.value);
        document.getElementById(id)?.focus();
      };
      wrap.append(caption, select);
      return wrap;
    };

    root.replaceChildren();
    const panel = el("section", "card mp-panel");
    const title = el("h2", "", "Paket PDF — Teori Organisasi");
    title.tabIndex = -1;
    panel.append(title, el("p", "muted", "Soal ditulis ulang dari lampiran dan dirujuk dengan nomor halaman. Jawaban dan pembahasan disusun untuk latihan."));
    panel.append(control("organization-mode", "Mode", [["practice", "Latihan soal"], ["exam", "Simulasi ujian"]], packet.mode || "practice", (value) => {
      packet.mode = value;
      rerender();
    }));
    root.append(panel);

    if (packet.mode === "exam") {
      const exam = packet.exam;
      if (!exam) {
        panel.append(el("p", "", "Soal pernyataan dan pilihan ganda biasa diacak. Nilai dan pembahasan tampil setelah ujian dikumpulkan."));
        panel.append(control("organization-exam-length", "Jumlah soal", [30, 40, 45, 50].map((n) => [String(n), n + " soal"]), String(packet.examLength || 30), (value) => {
          packet.examLength = Number(value);
          rerender();
        }));
        panel.append(button("Mulai simulasi", () => {
          const size = packet.examLength || 30;
          const statementCount = Math.round(size / 4);
          const eligible = organizationPacket.filter(isGradable);
          const questions = shuffle([
            ...shuffle(eligible.filter(isStatement)).slice(0, statementCount),
            ...shuffle(eligible.filter((q) => !isStatement(q))).slice(0, size - statementCount)
          ]);
          packet.exam = { pages: questions.map((q) => q.page), answers: {}, index: 0, submitted: false };
          rerender();
          root.querySelector("h3")?.focus();
        }, "primary"));
        return;
      }

      const pages = new Map(organizationPacket.map((q) => [q.page, q]));
      const questions = exam.pages.map((page) => pages.get(page));
      const answered = questions.filter((q) => Object.hasOwn(exam.answers, q.page)).length;
      if (exam.submitted) {
        const correct = questions.filter((q) => exam.answers[q.page] === q.answer).length;
        const percent = Math.round(correct * 100 / questions.length);
        title.textContent = "Hasil simulasi Teori Organisasi";
        panel.append(el("p", "", `Nilai ${percent}/100 · Benar ${correct}/${questions.length} · Salah ${answered - correct} · Kosong ${questions.length - answered}`));
        panel.append(button("Siapkan simulasi baru", () => {
          delete packet.exam;
          rerender();
          root.querySelector("h2").focus();
        }, "primary"));
        questions.forEach((q, i) => root.append(organizationQuestionCard(q, exam.answers[q.page], { review: true, position: i + 1 })));
        return;
      }

      const jump = (index) => {
        exam.index = index;
        rerender();
        root.querySelector("h3")?.focus();
      };
      title.textContent = "Simulasi ujian Teori Organisasi";
      panel.append(el("p", "", `${answered} dari ${questions.length} soal sudah dijawab.`));
      panel.append(control("organization-exam-jump", "Lompat ke soal", questions.map((q, i) => [
        String(i), `Soal ${i + 1} · ${Object.hasOwn(exam.answers, q.page) ? "Sudah dijawab" : "Kosong"}`
      ]), String(exam.index), (value) => jump(Number(value))));
      const question = questions[exam.index];
      root.append(organizationQuestionCard(question, exam.answers[question.page], {
        review: false,
        position: exam.index + 1,
        pick: (key, i) => {
          exam.answers[question.page] = key;
          rerender();
          root.querySelectorAll(".mp-choice")[i]?.focus();
        }
      }));
      const pager = el("div", "mp-pager");
      const prev = button("Sebelumnya", () => jump(exam.index - 1));
      const next = button("Berikutnya", () => jump(exam.index + 1));
      prev.disabled = exam.index === 0;
      next.disabled = exam.index === questions.length - 1;
      pager.append(prev, next, button("Kumpulkan ujian", () => {
        const empty = questions.length - answered;
        if (empty && !window.confirm(`Ada ${empty} soal kosong yang akan bernilai 0. Kumpulkan ujian sekarang?`)) return;
        exam.submitted = true;
        rerender();
        root.querySelector("h2").focus();
      }, "primary"));
      root.append(pager);
      return;
    }
    panel.append(
      control("organization-question-type", "Jenis soal", [["all", "Semua soal"], ["statement", "Pernyataan"], ["normal", "Pilihan ganda biasa"]], packet.filter, (value) => {
        packet.filter = value;
        packet.index = 0;
        rerender();
      }),
      control("organization-layout", "Tampilan", [["single", "Satu per satu"], ["full", "Versi lengkap"]], packet.layout, (value) => {
        packet.layout = value;
        rerender();
      })
    );
    const graded = filtered.filter((q) => isGradable(q) && packet.answers[q.page] !== undefined);
    const score = graded.filter((q) => packet.answers[q.page] === q.answer).length;
    panel.append(el("p", "muted", `${filtered.length} soal · ${score}/${graded.length} benar dari soal yang dinilai`), button("Kembali ke soal modul", back));

    packet.index = Math.max(0, Math.min(packet.index, filtered.length - 1));
    if (packet.layout === "single") {
      panel.append(control("organization-jump", "Lompat ke soal", filtered.map((q, i) => [String(i), `${i + 1} · hlm. ${q.page}`]), String(packet.index), (value) => {
        packet.index = Number(value);
        rerender();
      }));
    }
    const list = packet.layout === "full" ? filtered : [filtered[packet.index]];
    for (const q of list) {
      const chosen = packet.answers[q.page];
      root.append(organizationQuestionCard(q, chosen, {
        review: chosen !== undefined,
        pick: (key) => {
          packet.answers[q.page] = key;
          rerender();
          document.getElementById("organization-feedback-" + q.page)?.focus();
        },
        reset: chosen === undefined ? null : button("Ulangi soal ini", () => {
          delete packet.answers[q.page];
          rerender();
          document.getElementById("organization-question-" + q.page)?.querySelector("button")?.focus();
        })
      }));
    }
    if (packet.layout === "single") {
      const pager = el("div", "mp-pager");
      const prev = button("Sebelumnya", () => { packet.index--; rerender(); root.querySelector("h3")?.focus(); });
      const next = button("Berikutnya", () => { packet.index++; rerender(); root.querySelector("h3")?.focus(); }, "primary");
      root.querySelector("h3").tabIndex = -1;
      prev.disabled = packet.index === 0;
      next.disabled = packet.index === filtered.length - 1;
      pager.append(prev, next);
      root.append(pager);
    }
  }

  function handleScopeSelect(courseId, scopeVal) {
    if (!modulePracticeData?.[courseId]) return;
    const cs = getCourseState(courseId, modulePracticeData[courseId]);
    if (scopeVal === "all") {
      cs.mode = "all";
      cs.tfNum = "all";
    } else {
      const n = Number(scopeVal);
      if (modulePracticeData[courseId].modules.some((m) => m.m === n)) {
        cs.mode = "per";
        cs.moduleNum = n;
        cs.tfNum = "all";
      }
    }
    cs.idx = 0;
    saveStore();
  }

  window.ModulePractice = { render, handleScopeSelect };
})();
