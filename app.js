(() => {
  "use strict";

  const data = window.AL_LULU_DATA;
  if (!data?.chapters?.length) {
    document.body.textContent = "Data presentasi tidak ditemukan. Jalankan node tools/build.mjs lalu buka kembali halaman ini.";
    return;
  }

  const defaults = { bg: "#f5f7f8", fg: "#1a2a30", accent: "#24636a", arabicScale: 100, translationScale: 100, pageAnimation: true };
  const storageKey = "al-lulu-presentasi-settings-v2";
  const navigationKey = "al-lulu-presentasi-navigation-v1";
  const sidebarStorageKey = "al-lulu-sidebar-collapsed-v1";
  const state = {
    chapterIndex: 0,
    entryIndex: 0,
    pageIndex: 0,
    pages: [{ arabic: "", translation: "" }],
    transitionToken: 0,
    transitionAnimation: null,
    isTransitioning: false,
    settings: loadSettings(),
  };

  const $ = (id) => document.getElementById(id);
  const appShell = document.querySelector(".app-shell");
  const sidebarToggle = $("sidebarToggleButton");
  const hadithIndex = data.chapters.flatMap((chapter, chapterIndex) => chapter.entries
    .map((entry, entryIndex) => ({ entry, entryIndex }))
    .filter(({ entry }) => entry.kind === "hadith" && Number.isFinite(Number(entry.number)))
    .map(({ entry, entryIndex }) => ({ number: String(entry.number), chapter: chapter.title, chapterIndex, entryIndex })));
  const elements = {
    catalog: $("catalogView"), presentation: $("presentationView"), chapterList: $("chapterList"),
    search: $("chapterSearch"), emptySearch: $("emptySearch"), chapterCount: $("chapterCount"),
    hadithCount: $("hadithCount"), pageChapterTitle: $("pageChapterTitle"),
    sectionSlide: $("sectionSlide"), sectionArabic: $("sectionArabic"), sectionTranslation: $("sectionTranslation"),
    hadithSlide: $("hadithSlide"), arabicBody: $("arabicBody"), translationBody: $("translationBody"),
    reportTranslationLink: $("reportTranslationLink"),
    sourceCitation: $("sourceCitation"), entryLabel: $("entryLabel"), continuation: $("continuationLabel"),
    progressBar: $("progressBar"), previous: $("previousButton"), next: $("nextButton"), slide: $("slide"),
    bookSpread: $("bookSpread"), pageTurner: $("pageTurner"),
    settingsPanel: $("settingsPanel"), bg: $("backgroundColor"), fg: $("foregroundColor"),
    accent: $("accentColor"), contrastWarning: $("contrastWarning"), arabicFontRange: $("arabicFontRange"),
    arabicFontOutput: $("arabicFontOutput"), translationFontRange: $("translationFontRange"),
    translationFontOutput: $("translationFontOutput"), pageAnimationToggle: $("pageAnimationToggle"),
    leftPageNumber: $("leftPageNumber"), rightPageNumber: $("rightPageNumber"),
    hadithSearchPanel: $("hadithSearchPanel"), hadithSearchButton: $("hadithSearchButton"),
    closeHadithSearchButton: $("closeHadithSearchButton"), hadithNumberSearch: $("hadithNumberSearch"),
    hadithSearchHint: $("hadithSearchHint"), hadithSearchResults: $("hadithSearchResults"),
  };

  function loadSettings() {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey)) || {};
      const legacyScale = Number(stored.fontScale);
      const migratedScale = Number.isFinite(legacyScale) ? legacyScale : defaults.arabicScale;
      return {
        ...defaults,
        ...stored,
        arabicScale: Number.isFinite(Number(stored.arabicScale)) ? Number(stored.arabicScale) : migratedScale,
        translationScale: Number.isFinite(Number(stored.translationScale)) ? Number(stored.translationScale) : migratedScale,
      };
    }
    catch { return { ...defaults }; }
  }

  function saveSettings() {
    try { localStorage.setItem(storageKey, JSON.stringify(state.settings)); } catch { /* file mode may block storage */ }
  }

  function applySettings(repaginate = true) {
    const { bg, fg, accent, arabicScale, translationScale, pageAnimation } = state.settings;
    const root = document.documentElement.style;
    root.setProperty("--bg", bg);
    root.setProperty("--fg", fg);
    root.setProperty("--accent", accent);
    root.setProperty("--accent-ink", bestContrastText(accent));
    root.setProperty("--surface", luminance(bg) > .18
      ? `color-mix(in srgb, ${bg} 16%, white)`
      : `color-mix(in srgb, ${bg} 92%, ${fg})`);
    root.setProperty("--arabic-scale", arabicScale / 100);
    root.setProperty("--translation-scale", translationScale / 100);
    elements.bg.value = bg;
    elements.fg.value = fg;
    elements.accent.value = accent;
    elements.arabicFontRange.value = arabicScale;
    elements.arabicFontOutput.value = `${arabicScale}%`;
    elements.translationFontRange.value = translationScale;
    elements.translationFontOutput.value = `${translationScale}%`;
    elements.pageAnimationToggle.checked = pageAnimation !== false;
    elements.contrastWarning.hidden = contrastRatio(bg, fg) >= 4.5;
    saveSettings();
    if (repaginate && !elements.presentation.hidden) schedulePagination();
  }

  function hexRgb(hex) {
    const value = hex.replace("#", "");
    return [0, 2, 4].map((offset) => Number.parseInt(value.slice(offset, offset + 2), 16) / 255);
  }

  function luminance(hex) {
    return hexRgb(hex).map((value) => value <= .03928 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4)
      .reduce((sum, value, index) => sum + value * [.2126, .7152, .0722][index], 0);
  }

  function contrastRatio(a, b) {
    const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (light + .05) / (dark + .05);
  }

  function bestContrastText(background) {
    const dark = "#17120d";
    const light = "#fffaf0";
    return contrastRatio(background, dark) >= contrastRatio(background, light) ? dark : light;
  }

  function renderCatalog(filter = "") {
    const needle = filter.trim().toLocaleLowerCase("id");
    const chapters = data.chapters.filter((chapter) => chapter.title.toLocaleLowerCase("id").includes(needle));
    elements.chapterList.replaceChildren(...chapters.map((chapter) => {
      const item = document.createElement("li");
      const button = document.createElement("button");
      const hadith = chapter.entries.filter((entry) => entry.kind === "hadith").length;
      button.type = "button";
      button.className = "chapter-button";
      button.dataset.chapter = data.chapters.indexOf(chapter);
      button.innerHTML = `<span class="chapter-name"></span><span class="chapter-total">${hadith.toLocaleString("id-ID")} hadis</span>`;
      button.querySelector(".chapter-name").textContent = chapter.title;
      item.append(button);
      return item;
    }));
    elements.emptySearch.hidden = chapters.length > 0;
  }

  function loadNavigation() {
    try {
      const stored = JSON.parse(localStorage.getItem(navigationKey));
      if (stored?.view !== "presentation") return null;
      return {
        chapterIndex: Math.max(0, Math.min(data.chapters.length - 1, Number(stored.chapterIndex) || 0)),
        entryIndex: Math.max(0, Number(stored.entryIndex) || 0),
        pageIndex: Math.max(0, Number(stored.pageIndex) || 0),
      };
    } catch { return null; }
  }

  function saveNavigation(view = "presentation") {
    try {
      localStorage.setItem(navigationKey, JSON.stringify({
        view,
        chapterIndex: state.chapterIndex,
        entryIndex: state.entryIndex,
        pageIndex: state.pageIndex,
      }));
    } catch { /* file mode may block storage */ }
  }

  function openChapter(chapterIndex, entryIndex = 0, pageIndex = 0) {
    cancelSlideTransition();
    state.chapterIndex = Number(chapterIndex);
    const entries = currentChapter().entries;
    const requestedIndex = Math.max(0, Math.min(entries.length - 1, Number(entryIndex) || 0));
    const nextHadith = entries.findIndex((entry, index) => index >= requestedIndex && entry.kind === "hadith");
    const firstHadith = entries.findIndex((entry) => entry.kind === "hadith");
    state.entryIndex = nextHadith >= 0 ? nextHadith : Math.max(0, firstHadith);
    state.pageIndex = 0;
    elements.catalog.hidden = true;
    elements.presentation.hidden = false;
    document.body.dataset.view = "presentation";
    document.body.classList.remove("nav-hidden");
    $("topbarViewTitle").textContent = currentChapter().title;
    renderEntry(0);
    window.scrollTo(0, 0);
  }

  function showCatalog() {
    cancelSlideTransition();
    elements.presentation.hidden = true;
    elements.catalog.hidden = false;
    document.body.dataset.view = "catalog";
    document.body.classList.remove("nav-hidden");
    $("topbarViewTitle").textContent = "Al-Lu’lu’ wal Marjan";
    closeHadithSearch();
    closeSettings();
    saveNavigation("catalog");
    elements.search.focus({ preventScroll: true });
  }

  function currentChapter() { return data.chapters[state.chapterIndex]; }
  function currentEntry() { return currentChapter().entries[state.entryIndex]; }

  function currentBabTitle() {
    for (let index = state.entryIndex - 1; index >= 0; index--) {
      const entry = currentChapter().entries[index];
      if (entry.kind === "section") {
        return (entry.translation || entry.arabic).replace(/^BAB\s*:\s*/iu, "").replace(/\s+/gu, " ").trim();
      }
    }
    return currentChapter().title;
  }

  function renderEntry(pageIndex = 0, direction = 1) {
    const chapter = currentChapter();
    const entry = currentEntry();
    $("topbarViewTitle").textContent = chapter.title;
    state.pageIndex = pageIndex;

    if (entry.kind === "section") {
      state.pages = [{ arabic: entry.arabic, translation: entry.translation }];
      elements.hadithSlide.hidden = true;
      elements.sectionSlide.hidden = false;
      elements.sectionArabic.textContent = entry.arabic;
      elements.sectionTranslation.textContent = entry.translation || chapter.title;
      renderPage(direction);
      return;
    }

    elements.sectionSlide.hidden = true;
    elements.hadithSlide.hidden = false;
    elements.sourceCitation.textContent = entry.sourceCitation;
    elements.sourceCitation.title = entry.sourceCitation;
    elements.entryLabel.textContent = entry.number ? `Hadis ${entry.number}` : `Entri ${state.entryIndex + 1}`;
    const reportReference = entry.number ? `hadis nomor ${entry.number}` : `entri ${state.entryIndex + 1}`;
    const reportMessage = `Assalamu'alaikum At-Tadzkirah Media. Saya menemukan kemungkinan kesalahan terjemahan pada ${chapter.title}, ${reportReference}.\n\nBagian yang perlu ditinjau: `;
    elements.reportTranslationLink.href = `https://wa.me/6282144444585?text=${encodeURIComponent(reportMessage)}`;
    elements.pageChapterTitle.textContent = currentBabTitle();
    const hadithPosition = chapter.entries.slice(0, state.entryIndex + 1).filter((item) => item.kind === "hadith").length;
    elements.leftPageNumber.textContent = String(hadithPosition * 2 - 1);
    elements.rightPageNumber.textContent = String(hadithPosition * 2);
    state.pages = [{ arabic: entry.arabic, translation: entry.translation }];
    renderPage(direction);
    schedulePagination();
  }

  function schedulePagination() {
    if (currentEntry().kind !== "hadith") return;
    const entry = currentEntry();
    state.pageIndex = 0;
    state.pages = [{ arabic: entry.arabic, translation: entry.translation }];
    renderPage();
  }

  function cancelSlideTransition() {
    state.transitionToken++;
    state.transitionAnimation?.cancel();
    state.transitionAnimation = null;
    state.isTransitioning = false;
    elements.pageTurner.hidden = true;
    elements.pageTurner.className = "page-turner";
    elements.pageTurner.querySelectorAll(".turn-face").forEach((face) => face.replaceChildren());
    elements.bookSpread.getAnimations().forEach((animation) => animation.cancel());
  }

  function setNavigationEnabled(enabled) {
    const position = hadithIndex.findIndex((item) => item.chapterIndex === state.chapterIndex && item.entryIndex === state.entryIndex);
    elements.previous.disabled = !enabled || position <= 0;
    elements.next.disabled = !enabled || position >= hadithIndex.length - 1;
  }

  function setSidebarCollapsed(collapsed, persist = true) {
    appShell.classList.toggle("sidebar-collapsed", collapsed);
    sidebarToggle.setAttribute("aria-expanded", String(!collapsed));
    const label = collapsed ? "Buka sidebar" : "Tutup sidebar";
    sidebarToggle.setAttribute("aria-label", label);
    sidebarToggle.title = label;
    if (persist) {
      try { localStorage.setItem(sidebarStorageKey, String(collapsed)); } catch { /* file mode may block storage */ }
    }
  }

  function visiblePage(side) {
    const spread = elements.sectionSlide.hidden ? elements.hadithSlide : elements.sectionSlide;
    return spread.querySelector(`.book-page-${side}`);
  }

  function clonePageInto(source, target) {
    const clone = source.cloneNode(true);
    clone.removeAttribute("id");
    clone.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
    clone.querySelectorAll("[aria-labelledby]").forEach((node) => node.removeAttribute("aria-labelledby"));
    target.replaceChildren(clone);
  }

  function waitForLayout() {
    return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  }

  async function runAnimation(keyframes, options) {
    const animation = elements.pageTurner.animate(keyframes, options);
    state.transitionAnimation = animation;
    await animation.finished;
  }

  async function runCompactTransition(direction, updateContent, token) {
    const offset = direction < 0 ? -36 : 36;
    state.transitionAnimation = elements.bookSpread.animate([
      { opacity: 1, transform: "translateX(0)" },
      { opacity: 0, transform: `translateX(${-offset}px)` },
    ], { duration: 180, easing: "cubic-bezier(.55, .06, .68, .19)", fill: "forwards" });
    await state.transitionAnimation.finished;
    if (token !== state.transitionToken) return;
    updateContent();
    await waitForLayout();
    if (token !== state.transitionToken) return;
    state.transitionAnimation = elements.bookSpread.animate([
      { opacity: 0, transform: `translateX(${offset}px)` },
      { opacity: 1, transform: "translateX(0)" },
    ], { duration: 260, easing: "cubic-bezier(.16, 1, .3, 1)", fill: "forwards" });
    await state.transitionAnimation.finished;
  }

  async function runPageTurn(direction, updateContent, token) {
    const forward = direction > 0;
    const midpoint = forward ? -90 : 90;
    const endpoint = forward ? -180 : 180;
    const front = elements.pageTurner.querySelector(".turn-front");
    const back = elements.pageTurner.querySelector(".turn-back");

    elements.pageTurner.classList.add(forward ? "turn-forward" : "turn-backward");
    clonePageInto(visiblePage(forward ? "right" : "left"), front);
    elements.pageTurner.hidden = false;

    await runAnimation([
      { transform: "rotateY(0deg)", boxShadow: "0 10px 26px rgba(25, 15, 7, .18)" },
      { transform: `rotateY(${midpoint}deg)`, boxShadow: `${forward ? "-" : ""}34px 12px 42px rgba(25, 15, 7, .34)` },
    ], { duration: 280, easing: "cubic-bezier(.55, .06, .68, .19)", fill: "forwards" });
    if (token !== state.transitionToken) return;

    updateContent();
    await waitForLayout();
    if (token !== state.transitionToken) return;
    clonePageInto(visiblePage(forward ? "left" : "right"), back);

    await runAnimation([
      { transform: `rotateY(${midpoint}deg)`, boxShadow: `${forward ? "-" : ""}34px 12px 42px rgba(25, 15, 7, .34)` },
      { transform: `rotateY(${endpoint}deg)`, boxShadow: "0 10px 20px rgba(25, 15, 7, .08)" },
    ], { duration: 370, easing: "cubic-bezier(.16, 1, .3, 1)", fill: "forwards" });
  }

  function commitSlideChange(direction, updateContent) {
    if (state.isTransitioning) return;
    if (state.settings.pageAnimation === false || !Element.prototype.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      updateContent();
      return;
    }

    const token = ++state.transitionToken;
    state.isTransitioning = true;
    setNavigationEnabled(false);
    const transition = runCompactTransition(direction, updateContent, token);

    transition.catch(() => {}).finally(() => {
      if (token !== state.transitionToken) return;
      state.transitionAnimation = null;
      state.isTransitioning = false;
      elements.pageTurner.hidden = true;
      elements.pageTurner.className = "page-turner";
      elements.pageTurner.querySelectorAll(".turn-face").forEach((face) => face.replaceChildren());
      elements.bookSpread.getAnimations().forEach((animation) => animation.cancel());
      setNavigationEnabled(true);
    });
  }

  function renderTranslation(text) {
    const chapterId = currentChapter().id;
    const readable = chapterId === "001" || chapterId === "002" || chapterId === "006";
    const formatted = chapterId === "002" ? text.trim().replace(/^\d+\s*[.,]\s*/u, "") : text.trim();
    const blocks = formatted.split(/\n\s*\n/u).map((block) => block.replace(/\s*\n\s*/gu, " ").trim()).filter(Boolean);
    const paragraphs = [];
    const appendNarrative = (passage) => {
      if (!passage) return;
      const sentences = typeof Intl.Segmenter === "function"
        ? Array.from(new Intl.Segmenter("id", { granularity: "sentence" }).segment(passage), ({ segment }) => segment.trim()).filter(Boolean)
        : [passage];
      let paragraph = "";
      for (const sentence of sentences) {
        if (paragraph && paragraph.length >= 170 && paragraph.length + sentence.length > 340) {
          paragraphs.push(paragraph);
          paragraph = sentence;
        } else {
          paragraph += `${paragraph ? " " : ""}${sentence}`;
        }
      }
      if (paragraph) paragraphs.push(paragraph);
    };
    for (const block of blocks) {
      if (!readable) {
        paragraphs.push(block);
        continue;
      }

      const pdfCitationStart = block.lastIndexOf(" (HR.");
      const htmlCitationStart = chapterId === "002" ? block.lastIndexOf("(Bukhari, Muslim)") : -1;
      const citationStart = pdfCitationStart >= 0 ? pdfCitationStart : htmlCitationStart;
      const narrative = citationStart >= 0 ? block.slice(0, citationStart).trim() : block;
      const htmlCitationEnd = htmlCitationStart + "(Bukhari, Muslim)".length;
      const citationEnd = pdfCitationStart >= 0 ? block.length : block[htmlCitationEnd] === "." ? htmlCitationEnd + 1 : htmlCitationEnd;
      const citation = citationStart >= 0 ? block.slice(citationStart, citationEnd).trim() : "";
      const afterCitation = citationStart >= 0 ? block.slice(citationEnd).trim() : "";
      appendNarrative(narrative);
      if (citation) paragraphs.push(citation);
      appendNarrative(afterCitation);
    }

    elements.translationBody.replaceChildren();
    paragraphs.forEach((content, index) => {
      if (index) elements.translationBody.append(document.createTextNode("\n\n"));
      const paragraph = document.createElement("p");
      paragraph.textContent = content;
      elements.translationBody.append(paragraph);
    });
  }

  function renderPage(direction = 1) {
    const entry = currentEntry();
    if (entry.kind === "hadith") {
      const page = state.pages[state.pageIndex] || state.pages[0];
      elements.arabicBody.textContent = page.arabic;
      renderTranslation(page.translation);
    }
    const entryProgress = (state.entryIndex + (state.pageIndex + 1) / state.pages.length) / currentChapter().entries.length;
    elements.continuation.textContent = entry.kind === "section"
      ? `Bagian ${state.entryIndex + 1} dari ${currentChapter().entries.length}`
      : elements.entryLabel.textContent;
    elements.progressBar.style.transform = `scaleX(${Math.max(.015, entryProgress)})`;
    setNavigationEnabled(!state.isTransitioning);
    saveNavigation();
  }

  function move(direction) {
    if (state.isTransitioning) return;
    let chapterIndex = state.chapterIndex;
    let entryIndex = state.entryIndex + direction;

    while (chapterIndex >= 0 && chapterIndex < data.chapters.length) {
      const entries = data.chapters[chapterIndex].entries;
      if (entryIndex >= entries.length) {
        chapterIndex++;
        entryIndex = 0;
        continue;
      }
      if (entryIndex < 0) {
        chapterIndex--;
        if (chapterIndex >= 0) entryIndex = data.chapters[chapterIndex].entries.length - 1;
        continue;
      }
      if (entries[entryIndex].kind === "hadith") break;
      entryIndex += direction;
    }
    if (chapterIndex < 0 || chapterIndex >= data.chapters.length) return;

    commitSlideChange(direction, () => {
      state.chapterIndex = chapterIndex;
      state.entryIndex = entryIndex;
      renderEntry(0, direction);
      window.scrollTo(0, 0);
      document.body.classList.remove("nav-hidden");
    });
  }

  function openSettings() {
    closeHadithSearch();
    elements.settingsPanel.hidden = false;
    $("closeSettingsButton").focus();
  }

  function closeSettings() { elements.settingsPanel.hidden = true; }

  function matchingHadithNumbers(query) {
    return hadithIndex.filter((item) => item.number.startsWith(query)).slice(0, 24);
  }

  function renderHadithSearch() {
    const query = elements.hadithNumberSearch.value.replace(/\D/gu, "");
    elements.hadithNumberSearch.value = query;
    elements.hadithSearchResults.replaceChildren();
    if (!query) {
      elements.hadithSearchHint.textContent = "Ketik nomor hadis untuk melihat hasil.";
      return [];
    }

    const matches = matchingHadithNumbers(query);
    if (!matches.length) {
      elements.hadithSearchHint.textContent = `Hadis nomor ${query} tidak ditemukan.`;
      return matches;
    }

    elements.hadithSearchHint.textContent = matches.length === 1
      ? "Tekan Enter untuk membuka hasil ini."
      : `${matches.length} hasil. Tekan Enter untuk membuka hasil pertama.`;
    elements.hadithSearchResults.replaceChildren(...matches.map((match) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "hadith-search-result";
      button.dataset.chapter = match.chapterIndex;
      button.dataset.entry = match.entryIndex;
      button.innerHTML = `<strong>Hadis ${match.number}</strong><span></span>`;
      button.querySelector("span").textContent = match.chapter;
      return button;
    }));
    return matches;
  }

  function closeHadithSearch({ restoreFocus = false } = {}) {
    elements.hadithSearchPanel.hidden = true;
    if (restoreFocus) {
      const trigger = window.matchMedia("(max-width: 760px)").matches
        ? document.querySelector('.reader-bottom-nav [data-action="search-hadith"]')
        : elements.hadithSearchButton;
      trigger.focus({ preventScroll: true });
    }
  }

  function openHadithSearch() {
    if (elements.presentation.hidden) return;
    closeSettings();
    elements.hadithSearchPanel.hidden = false;
    elements.hadithNumberSearch.select();
    elements.hadithNumberSearch.focus({ preventScroll: true });
    renderHadithSearch();
  }

  function openHadithMatch(match) {
    closeHadithSearch();
    openChapter(match.chapterIndex, match.entryIndex);
  }

  function setFontScale(target, value) {
    const key = target === "arabic" ? "arabicScale" : "translationScale";
    state.settings[key] = Math.min(150, Math.max(80, Number(value)));
    applySettings();
  }

  function setBothFontScale(delta) {
    state.settings.arabicScale = Math.min(150, Math.max(80, state.settings.arabicScale + delta));
    state.settings.translationScale = Math.min(150, Math.max(80, state.settings.translationScale + delta));
    applySettings();
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.();
  }

  elements.chapterList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-chapter]");
    if (button) openChapter(button.dataset.chapter);
  });
  elements.search.addEventListener("input", () => renderCatalog(elements.search.value));
  elements.previous.addEventListener("click", () => move(-1));
  elements.next.addEventListener("click", () => move(1));
  sidebarToggle.addEventListener("click", () => setSidebarCollapsed(!appShell.classList.contains("sidebar-collapsed")));
  $("backButton").addEventListener("click", showCatalog);
  elements.hadithSearchButton.addEventListener("click", openHadithSearch);
  elements.closeHadithSearchButton.addEventListener("click", () => closeHadithSearch({ restoreFocus: true }));
  elements.hadithNumberSearch.addEventListener("input", renderHadithSearch);
  elements.hadithNumberSearch.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    const query = elements.hadithNumberSearch.value.replace(/\D/gu, "");
    const matches = matchingHadithNumbers(query);
    const exact = matches.find((match) => match.number === query);
    if (exact || matches[0]) openHadithMatch(exact || matches[0]);
  });
  elements.hadithSearchResults.addEventListener("click", (event) => {
    const button = event.target.closest("[data-chapter][data-entry]");
    if (!button) return;
    openHadithMatch({ chapterIndex: Number(button.dataset.chapter), entryIndex: Number(button.dataset.entry) });
  });
  $("settingsButton").addEventListener("click", openSettings);
  $("catalogSettingsButton").addEventListener("click", openSettings);
  $("closeSettingsButton").addEventListener("click", closeSettings);
  $("fullscreenButton").addEventListener("click", toggleFullscreen);
  $("fontDownButton").addEventListener("click", () => setBothFontScale(-5));
  $("fontUpButton").addEventListener("click", () => setBothFontScale(5));
  document.addEventListener("click", (event) => {
    const control = event.target.closest("[data-action]");
    if (!control || control.disabled) return;
    event.preventDefault();
    switch (control.dataset.action) {
      case "catalog":
        if (elements.catalog.hidden) showCatalog();
        else window.scrollTo({ top: 0, behavior: "smooth" });
        break;
      case "search-book":
        elements.search.focus();
        break;
      case "search-hadith":
        openHadithSearch();
        break;
      case "settings":
        openSettings();
        break;
    }
  });
  elements.arabicFontRange.addEventListener("input", () => setFontScale("arabic", elements.arabicFontRange.value));
  elements.translationFontRange.addEventListener("input", () => setFontScale("translation", elements.translationFontRange.value));
  elements.pageAnimationToggle.addEventListener("change", () => {
    state.settings.pageAnimation = elements.pageAnimationToggle.checked;
    saveSettings();
  });

  for (const input of [elements.bg, elements.fg, elements.accent]) {
    input.addEventListener("input", () => {
      state.settings = { ...state.settings, bg: elements.bg.value, fg: elements.fg.value, accent: elements.accent.value };
      applySettings();
    });
  }

  document.querySelectorAll(".preset-button").forEach((button) => button.addEventListener("click", () => {
    state.settings = { ...state.settings, bg: button.dataset.bg, fg: button.dataset.fg, accent: button.dataset.accent };
    applySettings();
  }));

  $("resetSettingsButton").addEventListener("click", () => {
    state.settings = { ...defaults };
    applySettings();
  });

  document.addEventListener("keydown", (event) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/u.test(event.target.tagName);
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k" && !elements.presentation.hidden) {
      event.preventDefault();
      openHadithSearch();
      return;
    }
    if (event.key === "Escape") {
      if (!elements.hadithSearchPanel.hidden) closeHadithSearch({ restoreFocus: true });
      else if (!elements.settingsPanel.hidden) closeSettings();
      else if (!elements.presentation.hidden) showCatalog();
      return;
    }
    if (typing || elements.presentation.hidden) return;
    if (["ArrowRight", "PageDown", " "].includes(event.key)) { event.preventDefault(); move(1); }
    if (["ArrowLeft", "PageUp"].includes(event.key)) { event.preventDefault(); move(-1); }
    if (event.key.toLowerCase() === "f") toggleFullscreen();
  });

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!elements.presentation.hidden) schedulePagination();
    }, 120);
  });

  let lastScrollY = window.scrollY;
  window.addEventListener("scroll", () => {
    if (window.innerWidth > 760) return;
    const nextScrollY = window.scrollY;
    if (Math.abs(nextScrollY - lastScrollY) < 4) return;
    const atEnd = nextScrollY + window.innerHeight >= document.documentElement.scrollHeight - 24;
    document.body.classList.toggle("nav-hidden", nextScrollY > 120 && nextScrollY > lastScrollY && !atEnd);
    lastScrollY = nextScrollY;
  }, { passive: true });

  elements.chapterCount.textContent = data.stats.chapters.toLocaleString("id-ID");
  elements.hadithCount.textContent = data.stats.hadith.toLocaleString("id-ID");
  try { setSidebarCollapsed(localStorage.getItem(sidebarStorageKey) === "true", false); }
  catch { setSidebarCollapsed(false, false); }
  applySettings(false);
  renderCatalog();
  document.body.dataset.view = "catalog";
  const initial = new URLSearchParams(location.search);
  if (initial.has("chapter")) {
    const chapter = Math.min(data.chapters.length - 1, Math.max(0, Number(initial.get("chapter")) || 0));
    const entry = Math.min(data.chapters[chapter].entries.length - 1, Math.max(0, Number(initial.get("entry")) || 0));
    openChapter(chapter, entry, Number(initial.get("page")) || 0);
  } else {
    const navigation = loadNavigation();
    if (navigation) openChapter(navigation.chapterIndex, navigation.entryIndex, navigation.pageIndex);
  }
})();
