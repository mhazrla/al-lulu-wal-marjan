(() => {
  "use strict";

  const data = window.AL_LULU_DATA;
  if (!data?.chapters?.length) {
    document.body.textContent = "Data presentasi tidak ditemukan. Jalankan node tools/build.mjs lalu buka kembali halaman ini.";
    return;
  }

  const defaults = { bg: "#ffffff", fg: "#111827", accent: "#0f766e", arabicScale: 100, translationScale: 100, pageAnimation: true };
  const legacyDefaultSets = [
    { bg: "#f5f7f8", fg: "#1a2a30", accent: "#24636a" },
    { bg: "#f4f1ea", fg: "#1b282c", accent: "#1f5c63" },
  ];
  const storageKey = "al-lulu-presentasi-settings-v2";
  const navigationKey = "al-lulu-presentasi-navigation-v1";
  const sidebarStorageKey = "al-lulu-sidebar-collapsed-v1";
  let lastDialogTrigger = null;
  const state = {
    chapterIndex: 0,
    entryIndex: 0,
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
    search: $("chapterSearch"), clearCatalogSearch: $("clearCatalogSearch"), resetCatalogSearch: $("resetCatalogSearch"),
    emptySearch: $("emptySearch"), chapterCount: $("chapterCount"),
    hadithCount: $("hadithCount"), pageChapterTitle: $("pageChapterTitle"),
    sectionSlide: $("sectionSlide"), sectionArabic: $("sectionArabic"), sectionTranslation: $("sectionTranslation"),
    hadithSlide: $("hadithSlide"), arabicBody: $("arabicBody"), translationBody: $("translationBody"),
    reportTranslationLink: $("reportTranslationLink"),
    sourceCitation: $("sourceCitation"), entryLabel: $("entryLabel"), mobileHadithLabel: $("mobileHadithLabel"),
    continuation: $("continuationLabel"), progressBar: $("progressBar"), topbarProgressBar: $("topbarProgressBar"),
    previous: $("previousButton"), next: $("nextButton"), slide: $("slide"),
    bookSpread: $("bookSpread"), sheetBackdrop: $("sheetBackdrop"),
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
      const isLegacyDefaultColors = legacyDefaultSets.some((preset) =>
        String(stored.bg || "").toLowerCase() === preset.bg &&
        String(stored.fg || "").toLowerCase() === preset.fg &&
        String(stored.accent || "").toLowerCase() === preset.accent);
      return {
        ...defaults,
        ...stored,
        bg: isLegacyDefaultColors ? defaults.bg : (stored.bg || defaults.bg),
        fg: isLegacyDefaultColors ? defaults.fg : (stored.fg || defaults.fg),
        accent: isLegacyDefaultColors ? defaults.accent : (stored.accent || defaults.accent),
        arabicScale: Number.isFinite(Number(stored.arabicScale)) ? Number(stored.arabicScale) : migratedScale,
        translationScale: Number.isFinite(Number(stored.translationScale)) ? Number(stored.translationScale) : migratedScale,
      };
    }
    catch { return { ...defaults }; }
  }

  function saveSettings() {
    try { localStorage.setItem(storageKey, JSON.stringify(state.settings)); } catch { /* file mode may block storage */ }
  }

  function applySettings() {
    const { bg, fg, accent, arabicScale, translationScale, pageAnimation } = state.settings;
    const isLight = luminance(bg) > .18;
    const root = document.documentElement.style;
    document.documentElement.dataset.theme = isLight ? "light" : "dark";
    root.setProperty("--bg", bg);
    root.setProperty("--fg", fg);
    root.setProperty("--accent", accent);
    root.setProperty("--accent-ink", bestContrastText(accent));
    root.setProperty("--surface", bg);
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
    document.querySelectorAll(".preset-button").forEach((button) => {
      const active =
        button.dataset.bg.toLowerCase() === bg.toLowerCase() &&
        button.dataset.fg.toLowerCase() === fg.toLowerCase() &&
        button.dataset.accent.toLowerCase() === accent.toLowerCase();
      button.setAttribute("aria-pressed", String(active));
    });
    saveSettings();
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
    elements.clearCatalogSearch.hidden = !filter.trim();
    const chapters = data.chapters.filter((chapter) => chapter.title.toLocaleLowerCase("id").includes(needle));
    elements.chapterList.replaceChildren(...chapters.map((chapter) => {
      const item = document.createElement("li");
      const button = document.createElement("button");
      const originalIndex = data.chapters.indexOf(chapter);
      const hadith = chapter.entries.filter((entry) => entry.kind === "hadith").length;
      button.type = "button";
      button.className = "chapter-button";
      button.dataset.chapter = originalIndex;
      button.innerHTML = `<span class="chapter-number"></span><span class="chapter-name"></span><span class="chapter-total">${hadith.toLocaleString("id-ID")} hadis</span>`;
      button.querySelector(".chapter-number").textContent = String(originalIndex + 1).padStart(2, "0");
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
      };
    } catch { return null; }
  }

  function saveNavigation(view = "presentation") {
    try {
      localStorage.setItem(navigationKey, JSON.stringify({
        view,
        chapterIndex: state.chapterIndex,
        entryIndex: state.entryIndex,
      }));
    } catch { /* file mode may block storage */ }
  }

  function openChapter(chapterIndex, entryIndex = 0) {
    cancelSlideTransition();
    state.chapterIndex = Number(chapterIndex);
    const entries = currentChapter().entries;
    const requestedIndex = Math.max(0, Math.min(entries.length - 1, Number(entryIndex) || 0));
    const nextHadith = entries.findIndex((entry, index) => index >= requestedIndex && entry.kind === "hadith");
    const firstHadith = entries.findIndex((entry) => entry.kind === "hadith");
    state.entryIndex = nextHadith >= 0 ? nextHadith : Math.max(0, firstHadith);
    elements.catalog.hidden = true;
    elements.presentation.hidden = false;
    document.body.dataset.view = "presentation";
    document.body.classList.remove("nav-hidden");
    $("topbarViewTitle").textContent = currentChapter().title;
    renderEntry();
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

  function renderEntry() {
    const chapter = currentChapter();
    const entry = currentEntry();
    $("topbarViewTitle").textContent = chapter.title;

    if (entry.kind === "section") {
      elements.hadithSlide.hidden = true;
      elements.sectionSlide.hidden = false;
      elements.sectionArabic.textContent = entry.arabic;
      elements.sectionTranslation.textContent = entry.translation || chapter.title;
      renderPage();
      return;
    }

    elements.sectionSlide.hidden = true;
    elements.hadithSlide.hidden = false;
    elements.sourceCitation.textContent = entry.sourceCitation;
    elements.sourceCitation.title = entry.sourceCitation;
    const entryText = entry.number ? `Hadis ${entry.number}` : `Entri ${state.entryIndex + 1}`;
    elements.entryLabel.textContent = entryText;
    elements.mobileHadithLabel.textContent = entryText;
    const reportReference = entry.number ? `hadis nomor ${entry.number}` : `entri ${state.entryIndex + 1}`;
    const reportMessage = `Assalamu'alaikum At-Tadzkirah Media. Saya menemukan kemungkinan kesalahan terjemahan pada ${chapter.title}, ${reportReference}.\n\nBagian yang perlu ditinjau: `;
    elements.reportTranslationLink.href = `https://wa.me/6282144444585?text=${encodeURIComponent(reportMessage)}`;
    elements.pageChapterTitle.textContent = currentBabTitle();
    const hadithPosition = chapter.entries.slice(0, state.entryIndex + 1).filter((item) => item.kind === "hadith").length;
    elements.leftPageNumber.textContent = String(hadithPosition * 2 - 1);
    elements.rightPageNumber.textContent = String(hadithPosition * 2);
    renderPage();
  }

  function cancelSlideTransition() {
    state.transitionToken++;
    state.transitionAnimation?.cancel();
    state.transitionAnimation = null;
    state.isTransitioning = false;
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

  function waitForLayout() {
    return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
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
      if (/^\(HR\.?\s|^\(Bukhari,\s*Muslim\)\.?$/iu.test(content.trim())) {
        paragraph.className = "translation-citation";
      }
      elements.translationBody.append(paragraph);
    });
  }

  function renderPage() {
    const entry = currentEntry();
    if (entry.kind === "hadith") {
      elements.arabicBody.textContent = entry.arabic;
      renderTranslation(entry.translation);
    }
    const entryProgress = (state.entryIndex + 1) / currentChapter().entries.length;
    const scaleValue = `scaleX(${Math.max(.015, entryProgress)})`;
    elements.continuation.textContent = entry.kind === "section"
      ? `Bagian ${state.entryIndex + 1} dari ${currentChapter().entries.length}`
      : elements.entryLabel.textContent;
    elements.progressBar.style.transform = scaleValue;
    elements.topbarProgressBar.style.transform = scaleValue;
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
      renderEntry();
      window.scrollTo(0, 0);
      document.body.classList.remove("nav-hidden");
    });
  }

  function syncBackdrop() {
    elements.sheetBackdrop.hidden = elements.settingsPanel.hidden && elements.hadithSearchPanel.hidden;
  }

  function restoreDialogFocus(fallback) {
    const target = lastDialogTrigger && lastDialogTrigger.isConnected ? lastDialogTrigger : fallback;
    lastDialogTrigger = null;
    target?.focus?.({ preventScroll: true });
  }

  function openSettings() {
    lastDialogTrigger = document.activeElement;
    closeHadithSearch();
    elements.settingsPanel.hidden = false;
    syncBackdrop();
    $("closeSettingsButton").focus({ preventScroll: true });
  }

  function closeSettings({ restoreFocus = false } = {}) {
    elements.settingsPanel.hidden = true;
    syncBackdrop();
    if (restoreFocus) restoreDialogFocus($("settingsButton"));
  }

  function matchingHadithNumbers(query) {
    return hadithIndex.filter((item) => item.number.startsWith(query)).slice(0, 24);
  }

  function renderHadithSearch() {
    const query = elements.hadithNumberSearch.value.replace(/\D/gu, "");
    elements.hadithNumberSearch.value = query;
    elements.hadithSearchResults.replaceChildren();
    if (!query) {
      elements.hadithSearchHint.textContent = "Ketik nomor hadis (1 sampai 1906) untuk melihat hasil.";
      return [];
    }

    const matches = matchingHadithNumbers(query);
    if (!matches.length) {
      elements.hadithSearchHint.textContent = `Hadis nomor ${query} tidak ditemukan. Rentang tersedia: 1 sampai 1906.`;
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
    syncBackdrop();
    if (restoreFocus) {
      const fallback = window.matchMedia("(max-width: 760px)").matches
        ? $("mobileHadithJump")
        : elements.hadithSearchButton;
      restoreDialogFocus(fallback);
    }
  }

  function openHadithSearch() {
    if (elements.presentation.hidden) return;
    lastDialogTrigger = document.activeElement;
    closeSettings();
    elements.hadithSearchPanel.hidden = false;
    syncBackdrop();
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
  function clearCatalogFilter() {
    elements.search.value = "";
    renderCatalog("");
    elements.search.focus({ preventScroll: true });
  }
  elements.clearCatalogSearch.addEventListener("click", clearCatalogFilter);
  elements.resetCatalogSearch.addEventListener("click", clearCatalogFilter);
  elements.sheetBackdrop.addEventListener("click", () => {
    if (!elements.hadithSearchPanel.hidden) closeHadithSearch({ restoreFocus: true });
    if (!elements.settingsPanel.hidden) closeSettings({ restoreFocus: true });
  });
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
  $("closeSettingsButton").addEventListener("click", () => closeSettings({ restoreFocus: true }));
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
      else if (!elements.settingsPanel.hidden) closeSettings({ restoreFocus: true });
      else if (!elements.presentation.hidden) showCatalog();
      return;
    }
    if (typing || elements.presentation.hidden) return;
    if (["ArrowRight", "PageDown", " "].includes(event.key)) { event.preventDefault(); move(1); }
    if (["ArrowLeft", "PageUp"].includes(event.key)) { event.preventDefault(); move(-1); }
    if (event.key.toLowerCase() === "f") toggleFullscreen();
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
  applySettings();
  renderCatalog();
  document.body.dataset.view = "catalog";
  const initial = new URLSearchParams(location.search);
  if (initial.has("chapter")) {
    const chapter = Math.min(data.chapters.length - 1, Math.max(0, Number(initial.get("chapter")) || 0));
    const entry = Math.min(data.chapters[chapter].entries.length - 1, Math.max(0, Number(initial.get("entry")) || 0));
    openChapter(chapter, entry);
  } else {
    const navigation = loadNavigation();
    if (navigation) openChapter(navigation.chapterIndex, navigation.entryIndex);
  }
})();
