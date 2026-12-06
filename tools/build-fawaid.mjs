import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

const EMOJI_RE = /[\u2600-\u27BF]|[\u{1F300}-\u{1FAFF}]/u;

function assertCleanText(label, value) {
  const text = String(value || "");
  if (text.includes("\u2014")) {
    throw new Error(`Em dash terlarang ditemukan pada ${label}.`);
  }
  if (EMOJI_RE.test(text)) {
    throw new Error(`Emoji terlarang ditemukan pada ${label}.`);
  }
}

export function buildFawaid(rootDir = projectRoot) {
  const fawaidDir = path.join(rootDir, "data", "fawaid");
  const files = fs.readdirSync(fawaidDir)
    .filter((name) => /^bab\d+\.json$/u.test(name))
    .sort();

  if (files.length === 0) {
    throw new Error(`Tidak ditemukan berkas bab*.json di ${fawaidDir}`);
  }

  const chapters = files.map((file) => {
    const raw = JSON.parse(fs.readFileSync(path.join(fawaidDir, file), "utf8"));
    assertCleanText(`${file}:title`, raw.title);
    assertCleanText(`${file}:titleArabic`, raw.titleArabic);

    if (!Array.isArray(raw.pasals) || raw.pasals.length === 0) {
      throw new Error(`${file} tidak memiliki daftar pasals.`);
    }

    const entries = raw.pasals.map((pasal, index) => {
      const num = Number(pasal.number);
      if (!Number.isInteger(num) || num <= 0) {
        throw new Error(`${file} pasal ke-${index + 1} memiliki nomor tidak valid.`);
      }
      if (!String(pasal.arabic || "").trim() || !String(pasal.translation || "").trim()) {
        throw new Error(`${file} Pasal ${num} memiliki teks Arab atau terjemahan kosong.`);
      }
      assertCleanText(`${file} P${num}:title`, pasal.title);
      assertCleanText(`${file} P${num}:titleArabic`, pasal.titleArabic);
      assertCleanText(`${file} P${num}:arabic`, pasal.arabic);
      assertCleanText(`${file} P${num}:translation`, pasal.translation);

      return {
        kind: "pasal",
        id: `${raw.id}-${String(num).padStart(2, "0")}`,
        number: num,
        title: String(pasal.title).trim(),
        titleArabic: String(pasal.titleArabic || "").trim(),
        arabic: String(pasal.arabic).trim(),
        translation: String(pasal.translation).trim(),
        indonesianPages: String(pasal.indonesianPages || "").trim(),
        sourceCitation: `Al-Fawaid · ${raw.title} · Pasal ${num}`,
      };
    });

    return {
      id: String(raw.id),
      order: Number(raw.babNumber),
      title: String(raw.title).trim(),
      titleArabic: String(raw.titleArabic || "").trim(),
      entries,
    };
  }).sort((a, b) => a.order - b.order);

  const totalEntries = chapters.reduce((sum, ch) => sum + ch.entries.length, 0);
  const payload = {
    version: 1,
    generatedAt: new Date().toISOString(),
    kitab: {
      id: "fawaid",
      title: "Al-Fawaid (Fawaidul Fawaid)",
      titleArabic: "الفوائد",
      author: "Imam Ibnul Qayyim al-Jauziyyah",
      sourceArabic: "alfawaed_2.pdf (Tahqiq Syaikh 'Ali bin Hasan al-Halabi, Dar Ibn al-Jauzi)",
      sourceTranslation: "Fawaidul Fawaid Ibnu Qayyim.pdf",
      totalPlannedChapters: 14,
    },
    stats: {
      chapters: chapters.length,
      totalPlannedChapters: 14,
      entries: totalEntries,
    },
    chapters,
  };

  fs.mkdirSync(path.join(rootDir, "data"), { recursive: true });
  fs.writeFileSync(
    path.join(rootDir, "data", "fawaid.js"),
    `window.FAWAID_DATA = ${JSON.stringify(payload)};\n`,
    "utf8",
  );

  const libraryScript = `(function () {
  var kitabs = [];
  if (window.AL_LULU_DATA) {
    kitabs.push({
      id: "al-lulu",
      title: "Al-Lu'lu' wal Marjan",
      titleArabic: "اللؤلؤ والمرجان",
      cover: "assets/covers/al-lulu-wal-marjan.jpg",
      coverWidth: 480,
      coverHeight: 671,
      author: "Muhammad Fuad Abdul Baqi",
      publisher: "Beirut Publishing",
      subtitle: "Muttafaqun 'Alaih Shahih Bukhari Muslim, himpunan hadis shahih yang disepakati Imam al-Bukhari dan Imam Muslim",
      chapterNoun: "Kitab",
      entryNoun: "Hadis",
      entryPlural: "hadis",
      statusText: "Lengkap · 56 kitab · 1.906 hadis",
      data: window.AL_LULU_DATA
    });
  }
  if (window.FAWAID_DATA) {
    var fStats = window.FAWAID_DATA.stats || { chapters: 1, totalPlannedChapters: 14, entries: 29 };
    kitabs.push({
      id: "fawaid",
      title: "Fawaidul Fawaid",
      titleArabic: "فوائد الفوائد",
      cover: "assets/covers/fawaidul-fawaid.jpg",
      coverWidth: 480,
      coverHeight: 678,
      author: "Ibnu Qayyim al-Jauziyyah",
      tahqiq: "Syaikh 'Ali bin Hasan al-Halabi",
      publisher: "Pustaka Imam Asy-Syafi'i",
      arabicPublisher: "Dar Ibn al-Jauzi",
      subtitle: "Menyelami samudra hikmah, tauhid, tadabbur Al-Qur'an, dan penyucian jiwa",
      chapterNoun: "Bab",
      entryNoun: "Pasal",
      entryPlural: "pasal",
      statusText: "Bertahap · " + fStats.chapters + " dari " + fStats.totalPlannedChapters + " bab · " + fStats.entries + " pasal",
      data: window.FAWAID_DATA
    });
  }
  window.KITAB_LIBRARY = {
    version: 1,
    defaultKitabId: "al-lulu",
    kitabs: kitabs
  };
})();
`;
  fs.writeFileSync(path.join(rootDir, "data", "library.js"), libraryScript, "utf8");
  return payload.stats;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const stats = buildFawaid(projectRoot);
  console.log(JSON.stringify(stats, null, 2));
}
