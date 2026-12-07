import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { assertCleanText } from "./build-fawaid.mjs";
import { writeLibrary } from "./write-library.mjs";

export function buildTauhid(rootDir = process.cwd()) {
  const tauhidDir = path.join(rootDir, "data", "tauhid");
  const files = fs.readdirSync(tauhidDir)
    .filter((name) => /^bab[\d-]+\.json$/u.test(name))
    .sort();
  if (files.length === 0) {
    throw new Error(`Tidak ditemukan berkas bab*.json di ${tauhidDir}`);
  }

  const allBabs = [];
  for (const file of files) {
    const raw = JSON.parse(fs.readFileSync(path.join(tauhidDir, file), "utf8"));
    if (!raw || !Array.isArray(raw.babs) || raw.babs.length === 0) {
      throw new Error(`data/tauhid/${file} tidak memuat daftar bab yang valid.`);
    }
    allBabs.push(...raw.babs);
  }

  const chapters = allBabs.map((bab, index) => {
    const babNum = Number(bab.number);
    if (!Number.isInteger(babNum) || babNum !== index + 1) {
      throw new Error(`Urutan nomor bab Kitab Tauhid tidak valid pada indeks ${index}: ${bab.number}`);
    }
    const id = String(babNum).padStart(2, "0");
    if (!String(bab.title || "").trim() || !String(bab.titleArabic || "").trim()
      || !String(bab.arabic || "").trim() || !String(bab.translation || "").trim()) {
      throw new Error(`Kitab Tauhid Bab ${babNum} memiliki kolom wajib yang kosong.`);
    }
    assertCleanText(`Kitab Tauhid Bab ${babNum} title`, bab.title);
    assertCleanText(`Kitab Tauhid Bab ${babNum} titleArabic`, bab.titleArabic);
    assertCleanText(`Kitab Tauhid Bab ${babNum} arabic`, bab.arabic);
    assertCleanText(`Kitab Tauhid Bab ${babNum} translation`, bab.translation);
    if (/[A-Za-z0-9;*]/u.test(bab.arabic) || /[A-Za-z0-9;*]/u.test(bab.titleArabic)) {
      throw new Error(`Teks Arab Kitab Tauhid Bab ${babNum} mengandung karakter Latin/ASCII.`);
    }
    for (const [fieldName, text] of [["arabic", bab.arabic], ["titleArabic", bab.titleArabic]]) {
      const openCount = (text.match(/﴿/gu) || []).length;
      const closeCount = (text.match(/﴾/gu) || []).length;
      if (openCount !== closeCount) {
        throw new Error(`Kurung ayat Arab tidak seimbang pada Kitab Tauhid Bab ${babNum} (${fieldName}).`);
      }
      const openGuil = (text.match(/«/gu) || []).length;
      const closeGuil = (text.match(/»/gu) || []).length;
      if (openGuil !== closeGuil) {
        throw new Error(`Tanda kutip Arab tidak seimbang pada Kitab Tauhid Bab ${babNum} (${fieldName}).`);
      }
    }

    return {
      id,
      order: index + 1,
      title: String(bab.title).trim(),
      titleArabic: String(bab.titleArabic).trim(),
      arabicPages: String(bab.arabicPages || "").trim(),
      indonesianPages: String(bab.indonesianPages || "").trim(),
      entries: [
        {
          kind: "bab",
          id,
          number: babNum,
          title: String(bab.title).trim(),
          titleArabic: String(bab.titleArabic).trim(),
          arabic: String(bab.arabic).trim(),
          translation: String(bab.translation).trim(),
          arabicPages: String(bab.arabicPages || "").trim(),
          indonesianPages: String(bab.indonesianPages || "").trim(),
          sourceCitation: `Kitab Tauhid · Bab ${babNum}`,
        },
      ],
    };
  });

  const totalPlannedChapters = 67;
  const payload = {
    version: 1,
    generatedAt: new Date().toISOString(),
    kitab: {
      id: "tauhid",
      title: "Kitab Tauhid",
      titleArabic: "كتاب التوحيد",
      author: "Syaikh Muhammad bin 'Abdul Wahhab",
      sourceArabic: "161116.pdf (Tahqiq Dr. Daghsy bin Syabib al-'Ajmi, Kementerian Wakaf Qatar)",
      sourceTranslation: "indonesian-06.pdf (Terj. Muhammad Yusuf Harun, M.A., Maktab Dakwah Unaizah)",
      totalPlannedChapters,
    },
    stats: {
      chapters: chapters.length,
      totalPlannedChapters,
      entries: chapters.length,
    },
    chapters,
  };

  fs.writeFileSync(
    path.join(rootDir, "data", "tauhid.js"),
    `window.TAUHID_DATA = ${JSON.stringify(payload)};\n`,
    "utf8",
  );
  writeLibrary(rootDir);
  return payload.stats;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const stats = buildTauhid();
  console.log(`Kitab Tauhid siap: ${stats.chapters} dari ${stats.totalPlannedChapters} bab (${stats.entries} entri).`);
}
