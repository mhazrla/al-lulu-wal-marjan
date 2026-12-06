(() => {
  "use strict";

  const fallbackLibrary = window.AL_LULU_DATA
    ? [{
      id: "al-lulu",
      title: "Al-Lu'lu' wal Marjan",
      titleArabic: "اللؤلؤ والمرجان",
      author: "Syaikh Muhammad Fu'ad 'Abdul Baqi",
      subtitle: "Muttafaqun ‘Alaih",
      chapterNoun: "Kitab",
      entryNoun: "Hadis",
      entryPlural: "hadis",
      statusText: "Lengkap · 56 kitab · 1.906 hadis",
      data: window.AL_LULU_DATA,
    }]
    : [];
  const kitabs = (window.KITAB_LIBRARY?.kitabs?.length ? window.KITAB_LIBRARY.kitabs : fallbackLibrary)
    .filter((kitab) => kitab?.data?.chapters?.length);
  if (!kitabs.length) {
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
    view: "library",
    kitabId: kitabs.some((item) => item.id === window.KITAB_LIBRARY?.defaultKitabId)
      ? window.KITAB_LIBRARY.defaultKitabId
      : kitabs[0].id,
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
  function isReadableEntry(entry) {
    return entry?.kind === "hadith" || entry?.kind === "pasal";
  }
  function getKitabById(kitabId) {
    return kitabs.find((item) => item.id === kitabId) || kitabs[0];
  }
  function currentKitab() { return getKitabById(state.kitabId); }
  function currentData() { return currentKitab().data; }
  function buildEntryIndex(kitab = currentKitab()) {
    return kitab.data.chapters.flatMap((chapter, chapterIndex) => chapter.entries
      .map((entry, entryIndex) => ({ entry, entryIndex }))
      .filter(({ entry }) => isReadableEntry(entry) && Number.isFinite(Number(entry.number)))
      .map(({ entry, entryIndex }) => ({
        number: String(entry.number),
        title: entry.title || "",
        chapter: chapter.title,
        chapterIndex,
        entryIndex,
      })));
  }
  const elements = {
    library: $("libraryView"), libraryBookList: $("libraryBookList"),
    resumeReadingCard: $("resumeReadingCard"), resumeReadingTitle: $("resumeReadingTitle"), resumeReadingButton: $("resumeReadingButton"),
    catalog: $("catalogView"), presentation: $("presentationView"), chapterList: $("chapterList"),
    sidebarKitabList: $("sidebarKitabList"), sidebarCatalogButton: $("sidebarCatalogButton"),
    sidebarBrandArabic: $("sidebarBrandArabic"), sidebarBrandTitle: $("sidebarBrandTitle"),
    sidebarSearchEntryLabel: $("sidebarSearchEntryLabel"), kitabNotice: $("kitabNotice"),
    catalogCover: $("catalogCover"), catalogArabicTitle: $("catalogArabicTitle"),
    catalogSubtitle: $("catalogSubtitle"), catalogMeta: $("catalogMeta"),
    chapterSearchLabel: $("chapterSearchLabel"), emptySearchText: $("emptySearchText"),
    backButton: $("backButton"),
    search: $("chapterSearch"), clearCatalogSearch: $("clearCatalogSearch"), resetCatalogSearch: $("resetCatalogSearch"),
    emptySearch: $("emptySearch"), chapterCount: $("chapterCount"),
    hadithCount: $("hadithCount"), pageChapterTitle: $("pageChapterTitle"),
    sectionSlide: $("sectionSlide"), sectionArabic: $("sectionArabic"), sectionTranslation: $("sectionTranslation"),
    hadithSlide: $("hadithSlide"), arabicTitle: $("arabicTitle"), arabicBody: $("arabicBody"), translationBody: $("translationBody"),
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
    hadithSearchTitle: $("hadithSearchTitle"), hadithNumberSearchLabel: $("hadithNumberSearchLabel"),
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

  function renderKitabSwitcher() {
    const activeKitab = currentKitab();
    if (elements.sidebarKitabList) {
      elements.sidebarKitabList.replaceChildren(...kitabs.map((kitab) => {
        const button = document.createElement("button");
        const active = state.view !== "library" && kitab.id === activeKitab.id;
        button.type = "button";
        button.className = active ? "sidebar-kitab-btn is-active" : "sidebar-kitab-btn";
        button.dataset.kitabSwitch = kitab.id;
        button.setAttribute("aria-pressed", String(active));

        const titleEl = document.createElement("span");
        titleEl.textContent = kitab.title;
        const subEl = document.createElement("span");
        subEl.className = "sidebar-kitab-sub";
        const fStats = kitab.data?.stats;
        subEl.textContent = kitab.id === "fawaid"
          ? `${fStats?.chapters || 1} bab · ${(fStats?.entries || 0).toLocaleString("id-ID")} pasal`
          : `${fStats.chapters} kitab · ${fStats.hadith.toLocaleString("id-ID")} hadis`;
        button.append(titleEl, subEl);
        return button;
      }));
    }
  }

  function makeMetaRow(label, value) {
    const row = document.createElement("div");
    row.className = "library-book-meta-row";
    const dt = document.createElement("dt");
    dt.textContent = `${label}:`;
    const dd = document.createElement("dd");
    dd.textContent = value;
    row.append(dt, dd);
    return row;
  }

  function formatPublisherText(kitab) {
    if (!kitab.publisher) return "";
    return kitab.arabicPublisher ? `${kitab.publisher} (Arab: ${kitab.arabicPublisher})` : kitab.publisher;
  }

  function renderLibrary() {
    if (elements.libraryBookList) {
      elements.libraryBookList.replaceChildren(...kitabs.map((kitab) => {
        const item = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "library-book-card";
        button.dataset.openKitab = kitab.id;

        const body = document.createElement("div");
        body.className = "library-book-body";

        if (kitab.cover) {
          const coverEl = document.createElement("img");
          coverEl.className = "library-book-cover";
          coverEl.src = kitab.cover;
          if (kitab.coverWidth) coverEl.width = kitab.coverWidth;
          if (kitab.coverHeight) coverEl.height = kitab.coverHeight;
          coverEl.alt = `Sampul kitab ${kitab.title}`;
          coverEl.decoding = "async";
          coverEl.fetchPriority = "high";
          body.append(coverEl);
        }

        const info = document.createElement("div");
        info.className = "library-book-info";

        const top = document.createElement("div");
        top.className = "library-book-top";
        const statusEl = document.createElement("span");
        statusEl.className = "library-book-status";
        statusEl.textContent = kitab.id === "fawaid"
          ? `Bertahap · Bab ${kitab.data.stats.chapters} dari ${kitab.data.stats.totalPlannedChapters}`
          : "Koleksi Lengkap";
        const arabicEl = document.createElement("span");
        arabicEl.className = "library-book-arabic";
        arabicEl.lang = "ar";
        arabicEl.dir = "rtl";
        arabicEl.textContent = kitab.titleArabic;
        top.append(statusEl, arabicEl);

        const titleEl = document.createElement("span");
        titleEl.className = "library-book-title";
        titleEl.textContent = kitab.title;

        const metaList = document.createElement("dl");
        metaList.className = "library-book-meta-list";
        if (kitab.author) metaList.append(makeMetaRow("Penulis", kitab.author));
        if (kitab.tahqiq) metaList.append(makeMetaRow("Tahqiq", kitab.tahqiq));
        const publisherText = formatPublisherText(kitab);
        if (publisherText) metaList.append(makeMetaRow("Penerbit", publisherText));

        const descEl = document.createElement("span");
        descEl.className = "library-book-desc";
        descEl.textContent = kitab.subtitle;

        info.append(top, titleEl, metaList, descEl);
        body.append(info);

        const footer = document.createElement("div");
        footer.className = "library-book-footer";
        const statsEl = document.createElement("span");
        statsEl.className = "library-book-stats";
        if (kitab.id === "fawaid") {
          statsEl.textContent = `${kitab.data.stats.chapters} bab · ${kitab.data.stats.entries} pasal`;
        } else {
          statsEl.textContent = `${kitab.data.stats.chapters} kitab · ${kitab.data.stats.hadith.toLocaleString("id-ID")} hadis`;
        }
        const ctaEl = document.createElement("span");
        ctaEl.className = "library-book-cta";
        ctaEl.textContent = kitab.id === "fawaid" ? "Buka daftar bab" : "Buka daftar kitab";
        footer.append(statsEl, ctaEl);

        button.append(body, footer);
        item.append(button);
        return item;
      }));
    }

    if (elements.resumeReadingCard && elements.resumeReadingTitle) {
      const saved = loadNavigation();
      if (saved) {
        const kitab = getKitabById(saved.kitabId);
        const chapter = kitab.data.chapters[saved.chapterIndex];
        const entry = chapter?.entries?.[saved.entryIndex];
        const label = entry?.number
          ? `${kitab.entryNoun} ${entry.number}`
          : chapter?.title || "";
        elements.resumeReadingTitle.textContent = label ? `${kitab.title} · ${label}` : kitab.title;
        elements.resumeReadingCard.hidden = false;
      } else {
        elements.resumeReadingCard.hidden = true;
      }
    }
  }

  function syncBackButtonLabel() {
    if (!elements.backButton) return;
    const kitab = currentKitab();
    const backLabel = state.view === "catalog"
      ? "Kembali ke pilih kitab"
      : kitab.id === "fawaid"
        ? "Kembali ke daftar pasal"
        : "Kembali ke daftar kitab";
    elements.backButton.setAttribute("aria-label", backLabel);
    elements.backButton.title = `${backLabel} (Esc)`;
  }

  function syncKitabChrome() {
    const kitab = currentKitab();
    const kitabData = kitab.data;
    if (elements.sidebarSearchEntryLabel) elements.sidebarSearchEntryLabel.textContent = `Cari ${kitab.entryPlural}`;
    if (elements.sidebarCatalogButton) {
      const textSpan = elements.sidebarCatalogButton.querySelector("span");
      if (textSpan) textSpan.textContent = kitab.id === "fawaid" ? "Daftar bab & pasal" : "Daftar kitab";
    }
    if (elements.catalogCover) {
      if (kitab.cover) {
        elements.catalogCover.src = kitab.cover;
        if (kitab.coverWidth) elements.catalogCover.width = kitab.coverWidth;
        if (kitab.coverHeight) elements.catalogCover.height = kitab.coverHeight;
        elements.catalogCover.alt = `Sampul kitab ${kitab.title}`;
        elements.catalogCover.hidden = false;
      } else {
        elements.catalogCover.removeAttribute("src");
        elements.catalogCover.hidden = true;
      }
    }
    if (elements.catalogMeta) {
      const metaParts = [];
      if (kitab.author) metaParts.push(`Penulis: ${kitab.author}`);
      if (kitab.tahqiq) metaParts.push(`Tahqiq: ${kitab.tahqiq}`);
      const publisherText = formatPublisherText(kitab);
      if (publisherText) metaParts.push(`Penerbit: ${publisherText}`);
      elements.catalogMeta.textContent = metaParts.join(" · ");
      elements.catalogMeta.hidden = metaParts.length === 0;
    }
    if (elements.catalogArabicTitle) elements.catalogArabicTitle.textContent = kitab.titleArabic;
    if (elements.chapterSearchLabel) elements.chapterSearchLabel.textContent = kitab.id === "fawaid" ? "Cari pasal" : "Cari kitab";
    if (elements.hadithSearchTitle) elements.hadithSearchTitle.textContent = `Lompat ke ${kitab.entryNoun}`;
    if (elements.hadithNumberSearchLabel) elements.hadithNumberSearchLabel.textContent = `Nomor ${kitab.entryPlural}`;
    if (elements.hadithNumberSearch) {
      elements.hadithNumberSearch.placeholder = kitab.id === "fawaid" ? "Contoh: 15" : "Contoh: 299";
    }
    if (elements.hadithSearchButton) {
      elements.hadithSearchButton.setAttribute("aria-label", `Cari atau lompat ke nomor ${kitab.entryPlural}`);
      elements.hadithSearchButton.title = `Cari ${kitab.entryPlural} (Ctrl+K)`;
    }
    syncBackButtonLabel();

    if (elements.catalogSubtitle) {
      const chaptersStrong = document.createElement("strong");
      chaptersStrong.id = "chapterCount";
      const entriesStrong = document.createElement("strong");
      entriesStrong.id = "hadithCount";
      if (kitab.id === "fawaid") {
        const stats = kitabData.stats || { chapters: 1, totalPlannedChapters: 14, entries: 29 };
        chaptersStrong.textContent = stats.chapters.toLocaleString("id-ID");
        entriesStrong.textContent = stats.entries.toLocaleString("id-ID");
        elements.catalogSubtitle.replaceChildren(
          document.createTextNode(`${kitab.author} · `),
          chaptersStrong,
          document.createTextNode(` dari ${stats.totalPlannedChapters} bab · `),
          entriesStrong,
          document.createTextNode(" pasal"),
        );
      } else {
        const stats = kitabData.stats;
        chaptersStrong.textContent = stats.chapters.toLocaleString("id-ID");
        entriesStrong.textContent = stats.hadith.toLocaleString("id-ID");
        elements.catalogSubtitle.replaceChildren(
          document.createTextNode("Muttafaqun ‘Alaih · "),
          chaptersStrong,
          document.createTextNode(" kitab · "),
          entriesStrong,
          document.createTextNode(" hadis"),
        );
      }
      elements.chapterCount = chaptersStrong;
      elements.hadithCount = entriesStrong;
    }

    if (elements.kitabNotice) {
      if (kitab.id === "fawaid") {
        const stats = kitabData.stats || { chapters: 1, totalPlannedChapters: 14, entries: 29 };
        elements.kitabNotice.hidden = false;
        elements.kitabNotice.textContent = `Tersedia Bab 1 sampai ${stats.chapters} (${stats.entries.toLocaleString("id-ID")} pasal lengkap teks Arab dan terjemahan). Bab ${stats.chapters + 1} sampai ${stats.totalPlannedChapters} akan ditambahkan secara bertahap.`;
      } else {
        elements.kitabNotice.hidden = true;
        elements.kitabNotice.textContent = "";
      }
    }

    elements.search.placeholder = kitab.id === "fawaid" ? "Cari judul atau nomor pasal..." : "Cari judul kitab...";
    if (elements.emptySearchText) {
      elements.emptySearchText.textContent = kitab.id === "fawaid"
        ? "Tidak ada pasal yang cocok dengan kata kunci tersebut."
        : "Tidak ada kitab yang cocok dengan kata kunci tersebut.";
    }
    renderKitabSwitcher();
  }

  function selectKitab(kitabId, { showList = true } = {}) {
    const next = getKitabById(kitabId);
    const changed = next.id !== state.kitabId;
    state.kitabId = next.id;
    if (changed) {
      state.chapterIndex = 0;
      state.entryIndex = 0;
      elements.search.value = "";
    }
    syncKitabChrome();
    if (showList) {
      showCatalog();
      renderCatalog(elements.search.value);
    }
  }

  function renderCatalog(filter = "") {
    const kitab = currentKitab();
    const kitabData = kitab.data;
    const needle = filter.trim().toLocaleLowerCase("id");
    elements.clearCatalogSearch.hidden = !filter.trim();

    if (kitab.id === "fawaid") {
      const nodes = [];
      let matchCount = 0;
      kitabData.chapters.forEach((chapter, chapterIndex) => {
        const chapterMatches = chapter.entries
          .map((entry, entryIndex) => ({ entry, entryIndex }))
          .filter(({ entry }) => isReadableEntry(entry))
          .filter(({ entry }) => {
            if (!needle) return true;
            return entry.title.toLocaleLowerCase("id").includes(needle)
              || String(entry.number).includes(needle)
              || chapter.title.toLocaleLowerCase("id").includes(needle);
          });
        if (!chapterMatches.length) return;
        matchCount += chapterMatches.length;

        const headingItem = document.createElement("li");
        headingItem.className = "chapter-group-heading";
        const headingTitle = document.createElement("span");
        headingTitle.className = "chapter-group-title";
        headingTitle.textContent = `${chapter.title} (${chapterMatches.length} pasal)`;
        const headingArabic = document.createElement("span");
        headingArabic.className = "chapter-group-arabic";
        headingArabic.lang = "ar";
        headingArabic.dir = "rtl";
        headingArabic.textContent = chapter.titleArabic || "";
        headingItem.append(headingTitle, headingArabic);
        nodes.push(headingItem);

        chapterMatches.forEach(({ entry, entryIndex }) => {
          const item = document.createElement("li");
          const button = document.createElement("button");
          button.type = "button";
          button.className = "chapter-button";
          button.dataset.chapter = chapterIndex;
          button.dataset.entry = entryIndex;

          const numEl = document.createElement("span");
          numEl.className = "chapter-number";
          numEl.textContent = String(entry.number).padStart(2, "0");

          const nameEl = document.createElement("span");
          nameEl.className = "chapter-name";
          nameEl.textContent = entry.title;

          const totalEl = document.createElement("span");
          totalEl.className = "chapter-total";
          totalEl.textContent = entry.indonesianPages
            ? `Pasal ${entry.number} · hlm. ${entry.indonesianPages}`
            : `Pasal ${entry.number}`;

          button.append(numEl, nameEl, totalEl);
          item.append(button);
          nodes.push(item);
        });
      });
      elements.chapterList.replaceChildren(...nodes);
      elements.emptySearch.hidden = matchCount > 0;
      return;
    }

    const chapters = kitabData.chapters.filter((chapter) => chapter.title.toLocaleLowerCase("id").includes(needle));
    elements.chapterList.replaceChildren(...chapters.map((chapter) => {
      const item = document.createElement("li");
      const button = document.createElement("button");
      const originalIndex = kitabData.chapters.indexOf(chapter);
      const hadith = chapter.entries.filter((entry) => entry.kind === "hadith").length;
      button.type = "button";
      button.className = "chapter-button";
      button.dataset.chapter = originalIndex;
      const numEl = document.createElement("span");
      numEl.className = "chapter-number";
      numEl.textContent = String(originalIndex + 1).padStart(2, "0");
      const nameEl = document.createElement("span");
      nameEl.className = "chapter-name";
      nameEl.textContent = chapter.title;
      const totalEl = document.createElement("span");
      totalEl.className = "chapter-total";
      totalEl.textContent = `${hadith.toLocaleString("id-ID")} hadis`;
      button.append(numEl, nameEl, totalEl);
      item.append(button);
      return item;
    }));
    elements.emptySearch.hidden = chapters.length > 0;
  }

  function loadNavigation() {
    try {
      const stored = JSON.parse(localStorage.getItem(navigationKey));
      if (stored?.view !== "presentation") return null;
      const kitab = getKitabById(stored.kitabId);
      return {
        kitabId: kitab.id,
        chapterIndex: Math.max(0, Math.min(kitab.data.chapters.length - 1, Number(stored.chapterIndex) || 0)),
        entryIndex: Math.max(0, Number(stored.entryIndex) || 0),
      };
    } catch { return null; }
  }

  function saveNavigation(view = "presentation") {
    try {
      localStorage.setItem(navigationKey, JSON.stringify({
        view,
        kitabId: state.kitabId,
        chapterIndex: state.chapterIndex,
        entryIndex: state.entryIndex,
      }));
    } catch { /* file mode may block storage */ }
  }

  function openChapter(chapterIndex, entryIndex = 0) {
    cancelSlideTransition();
    const kitabData = currentData();
    state.view = "presentation";
    state.chapterIndex = Math.max(0, Math.min(kitabData.chapters.length - 1, Number(chapterIndex) || 0));
    const entries = currentChapter().entries;
    const requestedIndex = Math.max(0, Math.min(entries.length - 1, Number(entryIndex) || 0));
    const nextReadable = entries.findIndex((entry, index) => index >= requestedIndex && isReadableEntry(entry));
    const firstReadable = entries.findIndex((entry) => isReadableEntry(entry));
    state.entryIndex = nextReadable >= 0 ? nextReadable : Math.max(0, firstReadable);
    if (elements.library) elements.library.hidden = true;
    elements.catalog.hidden = true;
    elements.presentation.hidden = false;
    document.body.dataset.view = "presentation";
    document.body.classList.remove("nav-hidden");
    syncBackButtonLabel();
    renderKitabSwitcher();
    renderEntry();
    window.scrollTo(0, 0);
  }

  function showLibrary() {
    cancelSlideTransition();
    state.view = "library";
    if (elements.library) elements.library.hidden = false;
    elements.catalog.hidden = true;
    elements.presentation.hidden = true;
    document.body.dataset.view = "library";
    document.body.classList.remove("nav-hidden");
    $("topbarViewTitle").textContent = "Perpustakaan Kitab";
    document.title = "Perpustakaan Kitab · Al-Lu'lu' wal Marjan & Al-Fawaid";
    closeHadithSearch();
    closeSettings();
    renderLibrary();
    renderKitabSwitcher();
    window.scrollTo(0, 0);
  }

  function showCatalog() {
    cancelSlideTransition();
    state.view = "catalog";
    if (elements.library) elements.library.hidden = true;
    elements.presentation.hidden = true;
    elements.catalog.hidden = false;
    document.body.dataset.view = "catalog";
    document.body.classList.remove("nav-hidden");
    $("topbarViewTitle").textContent = currentKitab().title;
    document.title = `${currentKitab().title} · Perpustakaan Kitab`;
    syncBackButtonLabel();
    renderKitabSwitcher();
    closeHadithSearch();
    closeSettings();
    window.scrollTo(0, 0);
  }

  function currentChapter() { return currentData().chapters[state.chapterIndex]; }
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
    const kitab = currentKitab();
    const chapter = currentChapter();
    const entry = currentEntry();
    $("topbarViewTitle").textContent = kitab.id === "fawaid" ? `${kitab.title} · ${chapter.title}` : chapter.title;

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
    if (entry.kind === "pasal") {
      elements.sourceCitation.dir = "ltr";
      elements.sourceCitation.lang = "id";
    } else {
      elements.sourceCitation.dir = "rtl";
      elements.sourceCitation.lang = "ar";
    }
    if (elements.arabicTitle) {
      if (entry.titleArabic) {
        elements.arabicTitle.textContent = entry.titleArabic;
        elements.arabicTitle.hidden = false;
      } else {
        elements.arabicTitle.textContent = "";
        elements.arabicTitle.hidden = true;
      }
    }
    const entryText = entry.kind === "pasal" && entry.number
      ? `Bab ${Number(chapter.id) || state.chapterIndex + 1} · ${kitab.entryNoun} ${entry.number}`
      : entry.number
        ? `${kitab.entryNoun} ${entry.number}`
        : `Entri ${state.entryIndex + 1}`;
    elements.entryLabel.textContent = entryText;
    elements.mobileHadithLabel.textContent = entryText;
    const reportReference = entry.number ? `${kitab.entryPlural} nomor ${entry.number}` : `entri ${state.entryIndex + 1}`;
    const reportMessage = `Assalamu'alaikum At-Tadzkirah Media. Saya menemukan kemungkinan kesalahan terjemahan pada ${kitab.title}, ${chapter.title}, ${reportReference}.\n\nBagian yang perlu ditinjau: `;
    elements.reportTranslationLink.href = `https://wa.me/6282144444585?text=${encodeURIComponent(reportMessage)}`;
    elements.pageChapterTitle.textContent = entry.kind === "pasal" && entry.title ? entry.title : currentBabTitle();
    const readablePosition = chapter.entries.slice(0, state.entryIndex + 1).filter((item) => isReadableEntry(item)).length;
    elements.leftPageNumber.textContent = String(readablePosition * 2 - 1);
    elements.rightPageNumber.textContent = String(readablePosition * 2);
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
    const entryIndexList = buildEntryIndex();
    const position = entryIndexList.findIndex((item) => item.chapterIndex === state.chapterIndex && item.entryIndex === state.entryIndex);
    elements.previous.disabled = !enabled || position <= 0;
    elements.next.disabled = !enabled || position >= entryIndexList.length - 1;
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

  function renderTranslation(text, entry = currentEntry()) {
    const isPasal = entry?.kind === "pasal";
    const chapterId = currentChapter().id;
    const readable = !isPasal && (chapterId === "001" || chapterId === "002" || chapterId === "006");
    const formatted = !isPasal && chapterId === "002" ? text.trim().replace(/^\d+\s*[.,]\s*/u, "") : text.trim();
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
      const trimmed = content.trim();
      if (/^\(HR\.?\s|^\(Bukhari,\s*Muslim\)\.?$/iu.test(trimmed)) {
        paragraph.className = "translation-citation";
      } else if (isPasal && trimmed.length < 95 && /^\d+\.\s+[^.?!"]+$/u.test(trimmed)) {
        paragraph.className = "translation-subhead";
      } else if (isPasal && /^\d+\)\s+/u.test(trimmed)) {
        paragraph.className = "translation-list-item";
      }
      elements.translationBody.append(paragraph);
    });
  }

  function renderPage() {
    const entry = currentEntry();
    if (isReadableEntry(entry)) {
      elements.arabicBody.textContent = entry.arabic;
      renderTranslation(entry.translation, entry);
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
    const chapters = currentData().chapters;
    let chapterIndex = state.chapterIndex;
    let entryIndex = state.entryIndex + direction;

    while (chapterIndex >= 0 && chapterIndex < chapters.length) {
      const entries = chapters[chapterIndex].entries;
      if (entryIndex >= entries.length) {
        chapterIndex++;
        entryIndex = 0;
        continue;
      }
      if (entryIndex < 0) {
        chapterIndex--;
        if (chapterIndex >= 0) entryIndex = chapters[chapterIndex].entries.length - 1;
        continue;
      }
      if (isReadableEntry(entries[entryIndex])) break;
      entryIndex += direction;
    }
    if (chapterIndex < 0 || chapterIndex >= chapters.length) return;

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
    return buildEntryIndex().filter((item) => item.number.startsWith(query)).slice(0, 30);
  }

  function renderHadithSearch() {
    const kitab = currentKitab();
    const indexList = buildEntryIndex();
    const maxNumber = String(indexList.reduce((max, item) => Math.max(max, Number(item.number) || 0), 0));
    const query = elements.hadithNumberSearch.value.replace(/\D/gu, "");
    elements.hadithNumberSearch.value = query;
    elements.hadithSearchResults.replaceChildren();
    if (!query) {
      elements.hadithSearchHint.textContent = `Ketik nomor ${kitab.entryPlural} (1 sampai ${maxNumber}) untuk melihat hasil.`;
      if (kitab.id === "fawaid") {
        elements.hadithSearchResults.replaceChildren(...indexList.slice(0, 60).map((match) => {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "hadith-search-result";
          button.dataset.chapter = match.chapterIndex;
          button.dataset.entry = match.entryIndex;
          const strong = document.createElement("strong");
          strong.textContent = `Bab ${match.chapterIndex + 1} · ${kitab.entryNoun} ${match.number}`;
          const span = document.createElement("span");
          span.textContent = match.title || match.chapter;
          button.append(strong, span);
          return button;
        }));
      }
      return [];
    }

    const matches = matchingHadithNumbers(query);
    if (!matches.length) {
      elements.hadithSearchHint.textContent = `${kitab.entryNoun} nomor ${query} tidak ditemukan. Rentang tersedia: 1 sampai ${maxNumber}.`;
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
      const strong = document.createElement("strong");
      strong.textContent = kitab.id === "fawaid"
        ? `Bab ${match.chapterIndex + 1} · ${kitab.entryNoun} ${match.number}`
        : `${kitab.entryNoun} ${match.number}`;
      const span = document.createElement("span");
      span.textContent = match.title ? `${match.title} · ${match.chapter}` : match.chapter;
      button.append(strong, span);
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
    if (button) openChapter(button.dataset.chapter, button.dataset.entry || 0);
  });
  document.addEventListener("click", (event) => {
    const openKitabButton = event.target.closest("[data-open-kitab]");
    if (openKitabButton) {
      event.preventDefault();
      selectKitab(openKitabButton.dataset.openKitab, { showList: true });
      return;
    }
    const switchButton = event.target.closest("[data-kitab-switch]");
    if (!switchButton) return;
    event.preventDefault();
    selectKitab(switchButton.dataset.kitabSwitch, { showList: true });
  });
  elements.resumeReadingButton?.addEventListener("click", () => {
    const navigation = loadNavigation();
    if (!navigation) return;
    state.kitabId = navigation.kitabId;
    syncKitabChrome();
    renderCatalog();
    openChapter(navigation.chapterIndex, navigation.entryIndex);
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
  $("backButton").addEventListener("click", () => {
    if (state.view === "presentation") showCatalog();
    else if (state.view === "catalog") showLibrary();
  });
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
      case "library":
        showLibrary();
        break;
      case "catalog":
        if (state.view === "library") selectKitab(state.kitabId, { showList: true });
        else if (elements.catalog.hidden) showCatalog();
        else window.scrollTo({ top: 0, behavior: "smooth" });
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
      else if (state.view === "presentation") showCatalog();
      else if (state.view === "catalog") showLibrary();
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

  try { setSidebarCollapsed(localStorage.getItem(sidebarStorageKey) === "true", false); }
  catch { setSidebarCollapsed(false, false); }
  applySettings();
  const initial = new URLSearchParams(location.search);
  if (initial.has("kitab")) {
    state.kitabId = getKitabById(initial.get("kitab")).id;
  }
  syncKitabChrome();
  renderCatalog();
  if (initial.has("chapter")) {
    const chapters = currentData().chapters;
    const chapter = Math.min(chapters.length - 1, Math.max(0, Number(initial.get("chapter")) || 0));
    const entry = Math.min(chapters[chapter].entries.length - 1, Math.max(0, Number(initial.get("entry")) || 0));
    openChapter(chapter, entry);
  } else if (initial.has("kitab")) {
    showCatalog();
  } else {
    showLibrary();
  }
})();
