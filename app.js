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
  const lastReadKey = "tadzkirah-last-read-v1";
  const bookmarksKey = "tadzkirah-bookmarks-v1";
  const sidebarStorageKey = "al-lulu-sidebar-collapsed-v1";
  let lastDialogTrigger = null;
  const state = {
    view: "library",
    kitabId: kitabs.some((item) => item.id === window.KITAB_LIBRARY?.defaultKitabId)
      ? window.KITAB_LIBRARY.defaultKitabId
      : kitabs[0].id,
    chapterIndex: 0,
    entryIndex: 0,
    collapsedBabs: new Set(
      (kitabs.find((item) => item.id === "fawaid")?.data?.chapters || []).map((chapter) => chapter.id),
    ),
    lastRead: { global: null, byKitab: {} },
    bookmarks: [],
    transitionToken: 0,
    transitionAnimation: null,
    isTransitioning: false,
    settings: loadSettings(),
  };

  const $ = (id) => document.getElementById(id);
  const appShell = document.querySelector(".app-shell");
  const sidebarToggle = $("sidebarToggleButton");
  function isReadableEntry(entry) {
    return entry?.kind === "hadith" || entry?.kind === "pasal" || entry?.kind === "bab";
  }
  const KITAB_UI_CONFIG = {
    fawaid: {
      cta: "Buka daftar bab",
      backLabel: "Kembali ke daftar pasal",
      catalogBtn: "Daftar bab & pasal",
      searchLabel: "Cari pasal",
      jumpPlaceholder: "Contoh: 15",
      searchPlaceholder: "Cari judul atau nomor pasal...",
      emptySearch: "Tidak ada pasal yang cocok dengan kata kunci tersebut.",
    },
    tauhid: {
      cta: "Buka daftar bab",
      backLabel: "Kembali ke daftar bab",
      catalogBtn: "Daftar bab",
      searchLabel: "Cari bab",
      jumpPlaceholder: "Contoh: 3",
      searchPlaceholder: "Cari judul atau nomor bab...",
      emptySearch: "Tidak ada bab yang cocok dengan kata kunci tersebut.",
    },
    default: {
      cta: "Buka daftar kitab",
      backLabel: "Kembali ke daftar kitab",
      catalogBtn: "Daftar kitab",
      searchLabel: "Cari kitab",
      jumpPlaceholder: "Contoh: 299",
      searchPlaceholder: "Cari judul kitab...",
      emptySearch: "Tidak ada kitab yang cocok dengan kata kunci tersebut.",
    },
  };
  function getKitabUi(kitab) {
    return KITAB_UI_CONFIG[kitab?.id] || KITAB_UI_CONFIG.default;
  }
  function formatKitabStats(kitab) {
    const stats = kitab?.data?.stats || {};
    if (kitab?.id === "fawaid") {
      return `${stats.chapters || 1} bab · ${(stats.entries || 0).toLocaleString("id-ID")} pasal`;
    }
    if (kitab?.id === "tauhid") {
      const planned = stats.totalPlannedChapters || 67;
      const count = stats.chapters || 0;
      return count >= planned ? `${count} bab` : `Bab 1-${count} · ${planned} bab`;
    }
    return `${stats.chapters} kitab · ${(stats.hadith || 0).toLocaleString("id-ID")} hadis`;
  }
  function formatKitabStatus(kitab) {
    const stats = kitab?.data?.stats || {};
    if (kitab?.id === "fawaid") {
      return `Bertahap · Bab ${stats.chapters} dari ${stats.totalPlannedChapters}`;
    }
    if (kitab?.id === "tauhid") {
      const planned = stats.totalPlannedChapters || 67;
      return stats.chapters >= planned
        ? "Koleksi Lengkap"
        : `Bertahap · Bab 1-${stats.chapters} dari ${planned}`;
    }
    return "Koleksi Lengkap";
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
    libraryBookmarksCard: $("libraryBookmarksCard"), libraryBookmarksTitle: $("libraryBookmarksTitle"),
    catalogResumeCard: $("catalogResumeCard"), catalogResumeTitle: $("catalogResumeTitle"), catalogResumeButton: $("catalogResumeButton"),
    catalog: $("catalogView"), presentation: $("presentationView"), chapterList: $("chapterList"),
    sidebarKitabList: $("sidebarKitabList"), sidebarCatalogButton: $("sidebarCatalogButton"),
    sidebarBookmarkCount: $("sidebarBookmarkCount"),
    sidebarBrandArabic: $("sidebarBrandArabic"), sidebarBrandTitle: $("sidebarBrandTitle"),
    sidebarSearchEntryLabel: $("sidebarSearchEntryLabel"), kitabNotice: $("kitabNotice"),
    catalogCover: $("catalogCover"), catalogArabicTitle: $("catalogArabicTitle"),
    catalogSubtitle: $("catalogSubtitle"), catalogMeta: $("catalogMeta"), catalogSources: $("catalogSources"),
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
    bookmarkToggleButton: $("bookmarkToggleButton"), bookmarkToggleLabel: $("bookmarkToggleLabel"),
    bookmarksPanel: $("bookmarksPanel"), closeBookmarksButton: $("closeBookmarksButton"),
    bookmarksList: $("bookmarksList"), bookmarksEmpty: $("bookmarksEmpty"),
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
        subEl.textContent = formatKitabStats(kitab);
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
        statusEl.textContent = formatKitabStatus(kitab);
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
        statsEl.textContent = formatKitabStats(kitab);
        const ctaEl = document.createElement("span");
        ctaEl.className = "library-book-cta";
        ctaEl.textContent = getKitabUi(kitab).cta;
        footer.append(statsEl, ctaEl);

        button.append(body, footer);
        item.append(button);
        return item;
      }));
    }

    if (elements.resumeReadingCard && elements.resumeReadingTitle) {
      const saved = state.lastRead.global || loadNavigation();
      if (saved) {
        const info = formatEntryLocation(saved);
        elements.resumeReadingTitle.textContent = info.primaryLabel ? `${info.kitab.title} · ${info.primaryLabel}` : info.kitab.title;
        elements.resumeReadingCard.hidden = false;
      } else {
        elements.resumeReadingCard.hidden = true;
      }
    }
    updateBookmarkUi();
  }

  function syncBackButtonLabel() {
    if (!elements.backButton) return;
    const backLabel = state.view === "catalog"
      ? "Kembali ke pilih kitab"
      : getKitabUi(currentKitab()).backLabel;
    elements.backButton.setAttribute("aria-label", backLabel);
    elements.backButton.title = `${backLabel} (Esc)`;
  }

  function syncKitabChrome() {
    const kitab = currentKitab();
    const kitabData = kitab.data;
    const ui = getKitabUi(kitab);
    if (elements.sidebarSearchEntryLabel) elements.sidebarSearchEntryLabel.textContent = `Cari ${kitab.entryPlural}`;
    if (elements.sidebarCatalogButton) {
      const textSpan = elements.sidebarCatalogButton.querySelector("span");
      if (textSpan) textSpan.textContent = ui.catalogBtn;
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
    if (elements.catalogSources) {
      const links = [
        kitab.sources?.arabicUrl && { url: kitab.sources.arabicUrl, label: kitab.sources.arabicLabel || "Teks Arab" },
        kitab.sources?.translationUrl && { url: kitab.sources.translationUrl, label: kitab.sources.translationLabel || "Terjemahan Indonesia" },
      ].filter(Boolean);
      if (links.length) {
        const nodes = [document.createTextNode("Sumber buku: ")];
        links.forEach((item, index) => {
          if (index > 0) nodes.push(document.createTextNode(" · "));
          const anchor = document.createElement("a");
          anchor.className = "catalog-source-link";
          anchor.href = item.url;
          anchor.target = "_blank";
          anchor.rel = "noopener noreferrer";
          anchor.textContent = item.label;
          nodes.push(anchor);
        });
        elements.catalogSources.replaceChildren(...nodes);
        elements.catalogSources.hidden = false;
      } else {
        elements.catalogSources.replaceChildren();
        elements.catalogSources.hidden = true;
      }
    }
    if (elements.catalogArabicTitle) elements.catalogArabicTitle.textContent = kitab.titleArabic;
    if (elements.chapterSearchLabel) elements.chapterSearchLabel.textContent = ui.searchLabel;
    if (elements.hadithSearchTitle) elements.hadithSearchTitle.textContent = `Lompat ke ${kitab.entryNoun}`;
    if (elements.hadithNumberSearchLabel) elements.hadithNumberSearchLabel.textContent = `Nomor ${kitab.entryPlural}`;
    if (elements.hadithNumberSearch) {
      elements.hadithNumberSearch.placeholder = ui.jumpPlaceholder;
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
      } else if (kitab.id === "tauhid") {
        const stats = kitabData.stats || { chapters: 67, totalPlannedChapters: 67, entries: 67 };
        const isComplete = stats.chapters >= stats.totalPlannedChapters;
        chaptersStrong.textContent = stats.chapters.toLocaleString("id-ID");
        entriesStrong.textContent = stats.totalPlannedChapters.toLocaleString("id-ID");
        if (isComplete) {
          elements.catalogSubtitle.replaceChildren(
            document.createTextNode(`${kitab.author} · `),
            chaptersStrong,
            document.createTextNode(" bab lengkap"),
          );
        } else {
          elements.catalogSubtitle.replaceChildren(
            document.createTextNode(`${kitab.author} · Tersedia `),
            chaptersStrong,
            document.createTextNode(" dari "),
            entriesStrong,
            document.createTextNode(" bab"),
          );
        }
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
      } else if (kitab.id === "tauhid") {
        const stats = kitabData.stats || { chapters: 67, totalPlannedChapters: 67 };
        if (stats.chapters >= stats.totalPlannedChapters) {
          elements.kitabNotice.hidden = true;
          elements.kitabNotice.textContent = "";
        } else {
          elements.kitabNotice.hidden = false;
          elements.kitabNotice.textContent = `Tersedia Bab 1 sampai ${stats.chapters} dari ${stats.totalPlannedChapters} bab (lengkap teks Arab tahqiq dan terjemahan). Bab ${stats.chapters + 1} sampai ${stats.totalPlannedChapters} akan ditambahkan secara bertahap.`;
        }
      } else {
        elements.kitabNotice.hidden = true;
        elements.kitabNotice.textContent = "";
      }
    }

    elements.search.placeholder = ui.searchPlaceholder;
    if (elements.emptySearchText) {
      elements.emptySearchText.textContent = ui.emptySearch;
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
    } else {
      renderCatalogResumeCard();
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
        const isCollapsed = !needle && state.collapsedBabs.has(chapter.id);

        const headingItem = document.createElement("li");
        headingItem.className = "chapter-group-heading";
        const toggleButton = document.createElement("button");
        toggleButton.type = "button";
        toggleButton.className = "chapter-group-toggle";
        toggleButton.dataset.babToggle = chapter.id;
        toggleButton.setAttribute("aria-expanded", String(!isCollapsed));

        const headingMeta = document.createElement("span");
        headingMeta.className = "chapter-group-meta";
        const headingTitle = document.createElement("span");
        headingTitle.className = "chapter-group-title";
        headingTitle.textContent = `${chapter.title} (${chapterMatches.length} pasal)`;
        const headingArabic = document.createElement("span");
        headingArabic.className = "chapter-group-arabic";
        headingArabic.lang = "ar";
        headingArabic.dir = "rtl";
        headingArabic.textContent = chapter.titleArabic || "";
        headingMeta.append(headingTitle, headingArabic);

        const chevronWrap = document.createElement("span");
        chevronWrap.className = "chapter-group-chevron";
        chevronWrap.setAttribute("aria-hidden", "true");
        const chevronSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        chevronSvg.setAttribute("viewBox", "0 0 24 24");
        const chevronPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
        chevronPath.setAttribute("d", "M6 9l6 6 6-6");
        chevronSvg.append(chevronPath);
        chevronWrap.append(chevronSvg);

        toggleButton.append(headingMeta, chevronWrap);
        headingItem.append(toggleButton);
        nodes.push(headingItem);

        if (isCollapsed) return;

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
          const lastForKitab = state.lastRead.byKitab[kitab.id];
          const isLast = Boolean(lastForKitab && lastForKitab.chapterIndex === chapterIndex && lastForKitab.entryIndex === entryIndex);
          const isBookmarked = isEntryBookmarked(kitab.id, chapterIndex, entryIndex);
          appendCatalogBadges(totalEl, { isLast, isBookmarked });

          button.append(numEl, nameEl, totalEl);
          item.append(button);
          nodes.push(item);
        });
      });
      elements.chapterList.replaceChildren(...nodes);
      elements.emptySearch.hidden = matchCount > 0;
      return;
    }

    const isTauhid = kitab.id === "tauhid";
    const chapters = kitabData.chapters.filter((chapter) => {
      if (!needle) return true;
      return chapter.title.toLocaleLowerCase("id").includes(needle)
        || (isTauhid && String(chapter.order || "").includes(needle));
    });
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
      numEl.textContent = String(chapter.order || originalIndex + 1).padStart(2, "0");
      const nameEl = document.createElement("span");
      nameEl.className = "chapter-name";
      nameEl.textContent = chapter.title;
      const totalEl = document.createElement("span");
      totalEl.className = "chapter-total";
      totalEl.textContent = isTauhid
        ? (chapter.indonesianPages ? `Bab ${chapter.order || originalIndex + 1} · hlm. ${chapter.indonesianPages}` : `Bab ${chapter.order || originalIndex + 1}`)
        : `${hadith.toLocaleString("id-ID")} hadis`;
      const lastForKitab = state.lastRead.byKitab[kitab.id];
      const isLast = Boolean(lastForKitab && lastForKitab.chapterIndex === originalIndex);
      const isBookmarked = state.bookmarks.some((b) => b.kitabId === kitab.id && b.chapterIndex === originalIndex);
      appendCatalogBadges(totalEl, { isLast, isBookmarked });
      button.append(numEl, nameEl, totalEl);
      item.append(button);
      return item;
    }));
    elements.emptySearch.hidden = chapters.length > 0;
  }

  function sanitizePosition(raw) {
    if (!raw || typeof raw !== "object") return null;
    if (!kitabs.some((item) => item.id === raw.kitabId)) return null;
    const kitab = getKitabById(raw.kitabId);
    const chapterIndex = Number(raw.chapterIndex);
    const entryIndex = Number(raw.entryIndex);
    if (!Number.isInteger(chapterIndex) || !Number.isInteger(entryIndex)) return null;
    const chapter = kitab.data.chapters[chapterIndex];
    const entry = chapter?.entries?.[entryIndex];
    if (!entry) return null;
    return {
      kitabId: kitab.id,
      chapterIndex,
      entryIndex,
      updatedAt: Number(raw.updatedAt) || Date.now(),
    };
  }

  function formatEntryLocation(pos) {
    const kitab = getKitabById(pos.kitabId);
    const chapter = kitab.data.chapters[pos.chapterIndex];
    const entry = chapter?.entries?.[pos.entryIndex];
    const primaryLabel = entry?.kind === "pasal" && entry.number
      ? `Bab ${Number(chapter.id) || pos.chapterIndex + 1} · ${kitab.entryNoun} ${entry.number}`
      : entry?.number
        ? `${kitab.entryNoun} ${entry.number}`
        : chapter?.title || "";
    const detailLabel = entry?.kind === "pasal" && entry.title
      ? entry.title
      : chapter?.title || "";
    return { kitab, chapter, entry, primaryLabel, detailLabel };
  }

  function entryKey(kitabId, chapterIndex, entryIndex) {
    return `${kitabId}:${chapterIndex}:${entryIndex}`;
  }

  function appendCatalogBadges(targetEl, { isLast, isBookmarked }) {
    if (!isLast && !isBookmarked) return;
    const wrap = document.createElement("span");
    wrap.className = "entry-badges";
    if (isLast) {
      const badge = document.createElement("span");
      badge.className = "entry-badge entry-badge-last";
      badge.textContent = "Terakhir dibaca";
      wrap.append(badge);
    }
    if (isBookmarked) {
      const badge = document.createElement("span");
      badge.className = "entry-badge entry-badge-bookmark";
      badge.textContent = "Ditandai";
      wrap.append(badge);
    }
    targetEl.append(wrap);
  }

  function loadNavigation() {
    try {
      const stored = JSON.parse(localStorage.getItem(navigationKey));
      if (stored?.view !== "presentation") return null;
      return sanitizePosition(stored);
    } catch { return null; }
  }

  function loadLastRead() {
    const fallback = loadNavigation();
    const empty = { global: fallback, byKitab: fallback ? { [fallback.kitabId]: fallback } : {} };
    try {
      const raw = JSON.parse(localStorage.getItem(lastReadKey));
      if (!raw || typeof raw !== "object") return empty;
      const globalPos = sanitizePosition(raw.global) || fallback;
      const byKitab = {};
      if (raw.byKitab && typeof raw.byKitab === "object") {
        Object.entries(raw.byKitab).forEach(([id, pos]) => {
          const valid = sanitizePosition({ ...pos, kitabId: id });
          if (valid) byKitab[id] = valid;
        });
      }
      if (globalPos && !byKitab[globalPos.kitabId]) byKitab[globalPos.kitabId] = globalPos;
      return { global: globalPos, byKitab };
    } catch {
      return empty;
    }
  }

  function persistLastRead() {
    try {
      localStorage.setItem(lastReadKey, JSON.stringify(state.lastRead));
    } catch { /* file mode may block storage */ }
  }

  function loadBookmarks() {
    try {
      const raw = JSON.parse(localStorage.getItem(bookmarksKey));
      if (!Array.isArray(raw)) return [];
      const seen = new Set();
      const result = [];
      for (const item of raw) {
        const valid = sanitizePosition(item);
        if (!valid) continue;
        const key = entryKey(valid.kitabId, valid.chapterIndex, valid.entryIndex);
        if (seen.has(key)) continue;
        seen.add(key);
        result.push({
          kitabId: valid.kitabId,
          chapterIndex: valid.chapterIndex,
          entryIndex: valid.entryIndex,
          createdAt: Number(item.createdAt) || Date.now(),
        });
      }
      return result;
    } catch {
      return [];
    }
  }

  function persistBookmarks() {
    try {
      localStorage.setItem(bookmarksKey, JSON.stringify(state.bookmarks));
    } catch { /* file mode may block storage */ }
  }

  function isEntryBookmarked(kitabId, chapterIndex, entryIndex) {
    return state.bookmarks.some((b) =>
      b.kitabId === kitabId && b.chapterIndex === chapterIndex && b.entryIndex === entryIndex);
  }

  function renderCatalogResumeCard() {
    if (!elements.catalogResumeCard || !elements.catalogResumeTitle) return;
    const saved = state.lastRead.byKitab[state.kitabId];
    if (!saved) {
      elements.catalogResumeCard.hidden = true;
      return;
    }
    const info = formatEntryLocation(saved);
    elements.catalogResumeTitle.textContent = info.detailLabel && info.detailLabel !== info.primaryLabel
      ? `${info.primaryLabel} · ${info.detailLabel}`
      : info.primaryLabel;
    elements.catalogResumeCard.hidden = false;
  }

  function updateBookmarkUi() {
    const count = state.bookmarks.length;
    if (elements.sidebarBookmarkCount) {
      elements.sidebarBookmarkCount.textContent = String(count);
      elements.sidebarBookmarkCount.hidden = count === 0;
    }
    if (elements.libraryBookmarksCard && elements.libraryBookmarksTitle) {
      elements.libraryBookmarksCard.hidden = count === 0;
      if (count > 0) {
        elements.libraryBookmarksTitle.textContent = `${count} bacaan tersimpan`;
      }
    }
    if (elements.bookmarkToggleButton && elements.bookmarkToggleLabel) {
      const bookmarked = isEntryBookmarked(state.kitabId, state.chapterIndex, state.entryIndex);
      elements.bookmarkToggleButton.setAttribute("aria-pressed", String(bookmarked));
      elements.bookmarkToggleButton.setAttribute("aria-label", bookmarked ? "Hapus penanda bacaan ini" : "Tandai bacaan ini");
      elements.bookmarkToggleLabel.textContent = bookmarked ? "Ditandai" : "Tandai";
    }
  }

  function toggleCurrentBookmark() {
    const idx = state.bookmarks.findIndex((b) =>
      b.kitabId === state.kitabId && b.chapterIndex === state.chapterIndex && b.entryIndex === state.entryIndex);
    if (idx >= 0) {
      state.bookmarks.splice(idx, 1);
    } else {
      state.bookmarks.unshift({
        kitabId: state.kitabId,
        chapterIndex: state.chapterIndex,
        entryIndex: state.entryIndex,
        createdAt: Date.now(),
      });
    }
    persistBookmarks();
    updateBookmarkUi();
    if (!elements.bookmarksPanel.hidden) renderBookmarksPanel();
    if (!elements.catalog.hidden) renderCatalog(elements.search.value);
  }

  function removeBookmark(index) {
    if (index < 0 || index >= state.bookmarks.length) return;
    state.bookmarks.splice(index, 1);
    persistBookmarks();
    updateBookmarkUi();
    renderBookmarksPanel();
    if (!elements.catalog.hidden) renderCatalog(elements.search.value);
  }

  function openBookmarkTarget(bookmark) {
    closeBookmarksPanel();
    state.kitabId = bookmark.kitabId;
    syncKitabChrome();
    renderCatalog(elements.search.value);
    openChapter(bookmark.chapterIndex, bookmark.entryIndex);
  }

  function renderBookmarksPanel() {
    if (!elements.bookmarksList || !elements.bookmarksEmpty) return;
    if (!state.bookmarks.length) {
      elements.bookmarksList.replaceChildren();
      elements.bookmarksEmpty.hidden = false;
      return;
    }
    elements.bookmarksEmpty.hidden = true;
    elements.bookmarksList.replaceChildren(...state.bookmarks.map((bookmark, index) => {
      const row = document.createElement("div");
      row.className = "bookmark-item";
      row.setAttribute("role", "listitem");
      const info = formatEntryLocation(bookmark);

      const jumpBtn = document.createElement("button");
      jumpBtn.type = "button";
      jumpBtn.className = "bookmark-jump";
      jumpBtn.dataset.bookmarkIndex = String(index);
      const strong = document.createElement("strong");
      strong.textContent = info.primaryLabel ? `${info.kitab.title} · ${info.primaryLabel}` : info.kitab.title;
      const span = document.createElement("span");
      span.textContent = info.detailLabel;
      jumpBtn.append(strong, span);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "bookmark-remove";
      removeBtn.dataset.bookmarkRemove = String(index);
      removeBtn.setAttribute("aria-label", `Hapus penanda ${info.primaryLabel || info.kitab.title}`);
      removeBtn.textContent = "Hapus";

      row.append(jumpBtn, removeBtn);
      return row;
    }));
  }

  function saveNavigation(view = "presentation") {
    const position = {
      kitabId: state.kitabId,
      chapterIndex: state.chapterIndex,
      entryIndex: state.entryIndex,
      updatedAt: Date.now(),
    };
    if (view === "presentation") {
      state.lastRead = {
        global: position,
        byKitab: { ...state.lastRead.byKitab, [state.kitabId]: position },
      };
      persistLastRead();
    }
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
    document.title = "Perpustakaan Kitab · Al-Lu'lu' wal Marjan, Al-Fawaid & Kitab Tauhid";
    closeHadithSearch();
    closeBookmarksPanel();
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
    closeBookmarksPanel();
    closeSettings();
    renderCatalogResumeCard();
    renderCatalog(elements.search.value);
    updateBookmarkUi();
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
    $("topbarViewTitle").textContent = kitab.id === "fawaid"
      ? `${kitab.title} · ${chapter.title}`
      : kitab.id === "tauhid"
        ? `${kitab.title} · Bab ${entry.number || state.chapterIndex + 1}`
        : chapter.title;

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
    if (entry.kind === "pasal" || entry.kind === "bab") {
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
    elements.pageChapterTitle.textContent = (entry.kind === "pasal" || entry.kind === "bab") && entry.title ? entry.title : currentBabTitle();
    const readablePosition = entry.kind === "bab"
      ? state.chapterIndex + 1
      : chapter.entries.slice(0, state.entryIndex + 1).filter((item) => isReadableEntry(item)).length;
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
    const isBab = entry?.kind === "bab";
    const isStructured = isPasal || isBab;
    const chapterId = currentChapter().id;
    const readable = !isStructured && (chapterId === "001" || chapterId === "002" || chapterId === "006");
    const formatted = !isStructured && chapterId === "002" ? text.trim().replace(/^\d+\s*[.,]\s*/u, "") : text.trim();
    const blocks = isBab
      ? formatted.split(/\n+/u).map((block) => block.trim()).filter(Boolean)
      : formatted.split(/\n\s*\n/u).map((block) => block.replace(/\s*\n\s*/gu, " ").trim()).filter(Boolean);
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
      } else if (isBab && /^Kandungan Bab ini:/u.test(trimmed)) {
        paragraph.className = "translation-subhead";
      } else if ((isPasal && /^\d+\)\s+/u.test(trimmed)) || (isBab && /^\d+\.\s+/u.test(trimmed))) {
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
    const entryProgress = entry.kind === "bab"
      ? (state.chapterIndex + 1) / Math.max(1, currentData().chapters.length)
      : (state.entryIndex + 1) / currentChapter().entries.length;
    const scaleValue = `scaleX(${Math.max(.015, entryProgress)})`;
    elements.continuation.textContent = entry.kind === "section"
      ? `Bagian ${state.entryIndex + 1} dari ${currentChapter().entries.length}`
      : elements.entryLabel.textContent;
    elements.progressBar.style.transform = scaleValue;
    elements.topbarProgressBar.style.transform = scaleValue;
    setNavigationEnabled(!state.isTransitioning);
    saveNavigation();
    updateBookmarkUi();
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
    elements.sheetBackdrop.hidden = elements.settingsPanel.hidden
      && elements.hadithSearchPanel.hidden
      && elements.bookmarksPanel.hidden;
  }

  function restoreDialogFocus(fallback) {
    const target = lastDialogTrigger && lastDialogTrigger.isConnected ? lastDialogTrigger : fallback;
    lastDialogTrigger = null;
    target?.focus?.({ preventScroll: true });
  }

  function openBookmarksPanel() {
    lastDialogTrigger = document.activeElement;
    closeHadithSearch();
    closeSettings();
    renderBookmarksPanel();
    elements.bookmarksPanel.hidden = false;
    syncBackdrop();
    elements.closeBookmarksButton?.focus({ preventScroll: true });
  }

  function closeBookmarksPanel({ restoreFocus = false } = {}) {
    if (!elements.bookmarksPanel) return;
    elements.bookmarksPanel.hidden = true;
    syncBackdrop();
    if (restoreFocus) restoreDialogFocus($("topbarBookmarksButton"));
  }

  function openSettings() {
    lastDialogTrigger = document.activeElement;
    closeHadithSearch();
    closeBookmarksPanel();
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
      if (kitab.id === "fawaid" || kitab.id === "tauhid") {
        elements.hadithSearchResults.replaceChildren(...indexList.slice(0, 100).map((match) => {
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
      span.textContent = match.title && match.title !== match.chapter ? `${match.title} · ${match.chapter}` : match.chapter;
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
    closeBookmarksPanel();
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
    const toggle = event.target.closest("[data-bab-toggle]");
    if (toggle) {
      const babId = toggle.dataset.babToggle;
      if (state.collapsedBabs.has(babId)) state.collapsedBabs.delete(babId);
      else state.collapsedBabs.add(babId);
      renderCatalog(elements.search.value);
      elements.chapterList.querySelector(`[data-bab-toggle="${CSS.escape(babId)}"]`)?.focus({ preventScroll: true });
      return;
    }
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
    const navigation = state.lastRead.global || loadNavigation();
    if (!navigation) return;
    state.kitabId = navigation.kitabId;
    syncKitabChrome();
    renderCatalog();
    openChapter(navigation.chapterIndex, navigation.entryIndex);
  });
  elements.catalogResumeButton?.addEventListener("click", () => {
    const navigation = state.lastRead.byKitab[state.kitabId];
    if (!navigation) return;
    openChapter(navigation.chapterIndex, navigation.entryIndex);
  });
  elements.bookmarkToggleButton?.addEventListener("click", toggleCurrentBookmark);
  elements.closeBookmarksButton?.addEventListener("click", () => closeBookmarksPanel({ restoreFocus: true }));
  elements.bookmarksList?.addEventListener("click", (event) => {
    const removeBtn = event.target.closest("[data-bookmark-remove]");
    if (removeBtn) {
      removeBookmark(Number(removeBtn.dataset.bookmarkRemove));
      return;
    }
    const jumpBtn = event.target.closest("[data-bookmark-index]");
    if (jumpBtn) {
      const item = state.bookmarks[Number(jumpBtn.dataset.bookmarkIndex)];
      if (item) openBookmarkTarget(item);
    }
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
    if (!elements.bookmarksPanel.hidden) closeBookmarksPanel({ restoreFocus: true });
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
      case "bookmarks":
        openBookmarksPanel();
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
      else if (!elements.bookmarksPanel.hidden) closeBookmarksPanel({ restoreFocus: true });
      else if (!elements.settingsPanel.hidden) closeSettings({ restoreFocus: true });
      else if (state.view === "presentation") showCatalog();
      else if (state.view === "catalog") showLibrary();
      return;
    }
    if (typing || elements.presentation.hidden) return;
    if (!elements.hadithSearchPanel.hidden || !elements.bookmarksPanel.hidden || !elements.settingsPanel.hidden) return;
    if (["ArrowRight", "PageDown", " "].includes(event.key)) { event.preventDefault(); move(1); }
    if (["ArrowLeft", "PageUp"].includes(event.key)) { event.preventDefault(); move(-1); }
    if (event.key.toLowerCase() === "f") toggleFullscreen();
    if (!event.ctrlKey && !event.metaKey && !event.altKey && event.key.toLowerCase() === "b") {
      event.preventDefault();
      toggleCurrentBookmark();
    }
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
  state.lastRead = loadLastRead();
  state.bookmarks = loadBookmarks();
  applySettings();
  updateBookmarkUi();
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
