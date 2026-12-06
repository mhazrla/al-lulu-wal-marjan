import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { correctImanTranslation, reviewedImanArabic, reviewedImanTranslations } from "./iman-corrections.mjs";
import { draftImanTranslations } from "./iman-pdf-drafts.mjs";

const projectRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const defaultSource = path.resolve(projectRoot, "..", "01");
const pdfTranslationsPath = path.join(projectRoot, "data", "pdf-translations.json");
const importedPdfTranslations = fs.existsSync(pdfTranslationsPath)
  ? JSON.parse(fs.readFileSync(pdfTranslationsPath, "utf8")).translations
  : {};
const pdfArabicCorrections = JSON.parse(fs.readFileSync(path.join(projectRoot, "data", "mushala-pdf-arabic-corrections.json"), "utf8"));
const musafirTranslations = JSON.parse(fs.readFileSync(path.join(projectRoot, "data", "musafir-pdf-translations.json"), "utf8"));
const musafirArabicCorrections = JSON.parse(fs.readFileSync(path.join(projectRoot, "data", "musafir-pdf-arabic-corrections.json"), "utf8"));
const jumahTranslations = JSON.parse(fs.readFileSync(path.join(projectRoot, "data", "jumah-pdf-translations.json"), "utf8"));

function loadVerifiedChapterMaps(verifiedDir = path.join(projectRoot, "data", "verified")) {
  const translationsByChapter = new Map();
  const arabicByChapter = new Map();
  const numberOverridesBySource = new Map();
  if (!fs.existsSync(verifiedDir)) return { translationsByChapter, arabicByChapter, numberOverridesBySource };
  for (const name of fs.readdirSync(verifiedDir).sort()) {
    const transMatch = name.match(/^([0-9a-z]+)-pdf-translations\.json$/iu);
    if (transMatch) {
      translationsByChapter.set(transMatch[1].toLowerCase(), JSON.parse(fs.readFileSync(path.join(verifiedDir, name), "utf8")));
      continue;
    }
    const arabicMatch = name.match(/^([0-9a-z]+)-pdf-arabic-corrections\.json$/iu);
    if (arabicMatch) {
      arabicByChapter.set(arabicMatch[1].toLowerCase(), JSON.parse(fs.readFileSync(path.join(verifiedDir, name), "utf8")));
      continue;
    }
    const numberMatch = name.match(/^([0-9a-z]+)-number-overrides\.json$/iu);
    if (numberMatch) {
      const overrides = JSON.parse(fs.readFileSync(path.join(verifiedDir, name), "utf8"));
      for (const [sourceKey, hadithNumber] of Object.entries(overrides)) {
        numberOverridesBySource.set(sourceKey, Number(hadithNumber));
      }
    }
  }
  return { translationsByChapter, arabicByChapter, numberOverridesBySource };
}

const corrections = [
  ["honorifik-saw", /\(?\b(?:saw|s\.a\.w)\b\.?\)?/giu, "ﷺ"],
  ["spasi-setelah-honorifik", /ﷺ(?=\p{L})/gu, "ﷺ "],
  ["ejaan-hadis", /\bhadits\b/giu, matchCase("hadis")],
  ["ejaan-kiamat", /\bqiyamat\b/giu, matchCase("kiamat")],
  ["ejaan-surga", /\bsorga\b/giu, matchCase("surga")],
  ["ejaan-haji", /\bhajji\b/giu, matchCase("haji")],
  ["ejaan-unta", /\bonta\b/giu, matchCase("unta")],
  ["typo-berdusta", /\bberduata\b/giu, matchCase("berdusta")],
  ["typo-sesungguhnya", /\bSeyungguhnya\b/gu, "Sesungguhnya"],
  ["typo-untuk", /\buntiik\b/giu, matchCase("untuk")],
  ["typo-menanyakan", /\bmenanykan\b/giu, matchCase("menanyakan")],
  ["typo-atau", /\bataii\b/giu, matchCase("atau")],
  ["typo-kemudian", /\bkenoudian\b/giu, matchCase("kemudian")],
  ["typo-turun", /\bturrun\b/giu, matchCase("turun")],
  ["typo-diperintahkan", /\bdipenntahkan\b/giu, matchCase("diperintahkan")],
  ["typo-telah", /\blelah menurunkan\b/giu, matchCase("telah menurunkan")],
  ["typo-kalian", /\bkarian\b/giu, matchCase("kalian")],
  ["typo-bukhari", /\b(?:Bukhan|Bukhani)\b/gu, "Bukhari"],
  ["kata-terpisah", /\byangmengetahui\b/giu, matchCase("yang mengetahui")],
  ["kata-terpisah", /\bmem-perbanyak\b/giu, matchCase("memperbanyak")],
  ["kata-terpisah", /\bmemberi-takan\b/giu, matchCase("memberitahukan")],
  ["kata-terpisah", /\bkewajib-an\b/giu, matchCase("kewajiban")],
  ["kata-terpisah", /\bdidi-rikan\b/giu, matchCase("didirikan")],
  ["kata-terpisah", /\bmatakaki\b/giu, matchCase("mata kaki")],
  ["kata-terpisah", /\bdi\s+kawi\s+n\b/giu, matchCase("dikawin")],
  ["tanda-baca", /\bLalu\s*\.\s*Nabi\b/gu, "Lalu Nabi"],
];

// Pilot source copied from the user-provided Muttafaqun Alaih PDF, hadis 1-5.
const pdfPilotTranslations = new Map([
  [1, `Ali r.a. meriwayatkan bahwa Nabi ﷺ bersabda: "Janganlah kalian berdusta atas namaku. Karena, barang siapa yang berdusta atas namaku maka ia pasti akan masuk neraka." (HR. Bukhari, Kitab: "Ilmu" (3), Bab: Dosa orang yang berdusta atas nama Nabi ﷺ (38))`],
  [2, `Anas r.a. berkata, "Yang menghalangiku untuk banyak meriwayatkan hadis kepada kalian adalah karena Nabi ﷺ pernah bersabda: 'Barang siapa yang sengaja berdusta atas namaku maka hendaklah ia menempati tempatnya di neraka.'" (HR. Bukhari, Kitab: "Ilmu" (3), Bab: Dosa orang yang berdusta atas nama Nabi ﷺ (38))`],
  [3, `Abu Hurairah r.a. berkata, Nabi ﷺ bersabda: "Barang siapa yang berdusta atas namaku dengan sengaja maka hendaklah ia menempati tempatnya di neraka." (HR. Bukhari, Kitab: "Ilmu" (3), Bab: Dosa orang yang berdusta atas nama Nabi ﷺ (38))`],
  [4, `Mughirah r.a. berkata, "Saya pernah mendengar Nabi ﷺ bersabda: 'Dosa berdusta atas namaku tidaklah sama dengan dosa berdusta atas nama selainku. Barang siapa yang berdusta atas namaku dengan sengaja, bersiaplah ia menempati tempatnya di neraka.'" (HR. Bukhari, Kitab: "Jenazah" (23), Bab: Larangan meratapi mayit (34))`],
  [5, `Abu Hurairah r.a. berkata, "Pada suatu hari, ketika Nabi ﷺ tengah berkumpul bersama para shahabat, tiba-tiba datang seorang lelaki bertanya, 'Apa itu iman?' Nabi menjawab, 'Iman adalah percaya kepada Allah, malaikat-malaikat-Nya, perjumpaan dengan-Nya, rasul-rasul-Nya, dan hari akhir kebangkitan.' Ia bertanya lagi, 'Apa itu Islam?' Beliau menjawab, 'Islam adalah beribadah kepada Allah dan tidak menyekutukan-Nya dengan sesuatu pun, mendirikan shalat wajib, menunaikan zakat, dan berpuasa Ramadhan.' Ia bertanya lagi, 'Apa itu ihsan?' Beliau menjawab, 'Ihsan adalah engkau beribadah kepada Allah seolah engkau melihat-Nya. Namun, jika engkau tidak dapat melihat-Nya, ketahuilah bahwa Allah melihatmu.' Ia kembali bertanya, 'Kapan hari kiamat?' Beliau menjawab, 'Orang yang ditanya tidak lebih tahu daripada yang bertanya. Namun, saya akan menjelaskan tanda-tanda hari kiamat kepadamu, yaitu jika budak sahaya telah melahirkan tuannya dan jika para penggembala unta yang berkulit hitam saling berlomba-lomba dalam membangun gedung-gedung. Perkara ini termasuk dalam lima perkara gaib yang hanya diketahui oleh Allah.' Kemudian Nabi ﷺ membaca firman Allah: 'Sesungguhnya Allah, hanya pada sisi-Nya sajalah pengetahuan tentang hari kiamat. Dan Dialah yang menurunkan hujan dan mengetahui apa yang ada di dalam rahim. Dan tiada seorang pun yang dapat mengetahui dengan pasti apa yang akan diusahakannya besok. Dan tiada seorang pun yang dapat mengetahui di bumi mana dia akan mati. Sesungguhnya Allah Maha Mengetahui lagi Maha Mengenal.' (Luqman: 34) Lalu laki-laki itu pergi. Nabi kemudian berseru, 'Panggil kemari orang itu.' Namun, para shahabat tidak mendapati apa pun dari jejaknya. Beliau bersabda, 'Dia adalah Malaikat Jibril yang datang untuk mengajar manusia tentang agama mereka.'" (HR. Bukhari, Kitab: "Iman" (2), Bab: Pertanyaan malaikat Jibril kepada Nabi tentang iman dan Islam (37))`],
]);

const hadithNumberBySource = new Map([
  ["002.htm:42", 32],
  ["002.htm:151", 101],
  ["006.htm:48", 330],
  ["006.htm:82", 353],
  ["006.htm:84", 354],
  ["006.htm:108", 371],
  ["006.htm:110", 372],
  ["006.htm:134", 389],
  ["007.htm:39", 423],
  ["007.htm:74", 448],
]);

const reviewPatterns = [
  ["Kemungkinan typo", /\b(?:kuaur|uirra|lolong|Oamulmanazil|Istattghfar)\b/giu],
  ["Pemenggalan yang perlu diperiksa", /\b(?:Dzulhul\s+Mf\s+Ah|m\s+mati|w\s+ada\s+a)\b/giu],
  ["Ejaan lama atau transliterasi", /\b(?:ya'ni|sunnat|taqwa)\b/giu],
];

function matchCase(replacement) {
  return (value) => value[0] === value[0].toUpperCase()
    ? replacement[0].toUpperCase() + replacement.slice(1)
    : replacement;
}

export function decodeEntities(value) {
  const named = {
    amp: "&", lt: "<", gt: ">", quot: "\"", apos: "'", nbsp: " ",
    shy: "", ndash: "-", mdash: "-", hellip: "...", rsquo: "'", lsquo: "'",
    rdquo: "\"", ldquo: "\"",
  };
  return value.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/giu, (entity, code) => {
    if (code[0] !== "#") return named[code.toLowerCase()] ?? entity;
    const radix = code[1].toLowerCase() === "x" ? 16 : 10;
    const number = Number.parseInt(code.slice(radix === 16 ? 2 : 1), radix);
    return Number.isFinite(number) ? String.fromCodePoint(number) : entity;
  });
}

export function cleanText(html) {
  return decodeEntities(html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<br\s*\/?>/giu, "\n")
    .replace(/<\/(?:p|h[1-6]|div|li)>/giu, "\n")
    .replace(/<[^>]+>/g, " "))
    .replace(/[\u00ad\u200b-\u200d\ufeff]/gu, "")
    .replace(/\r/g, "")
    .split("\n")
    .map((line) => line.replace(/[\t ]+/g, " ").trim())
    .filter(Boolean)
    .join("\n")
    .replace(/\s+([,.;:!?])/gu, "$1")
    .trim();
}

function arabicWeight(value) {
  return (value.match(/[\u0600-\u06ff]/gu) ?? []).length;
}

function splitArabicSource(value) {
  const matches = [...value.matchAll(/[أا]خرجه/gu)];
  if (!matches.length) return { arabic: value, sourceCitation: "" };
  const marker = matches[matches.length - 1].index;
  return {
    arabic: value.slice(0, marker).trim(),
    sourceCitation: value.slice(marker).trim(),
  };
}

export function parseRows(html, sourceFile) {
  const entries = [];
  const excludedRows = [];
  const rows = [...html.matchAll(/<tr\b[\s\S]*?<\/tr>/giu)];
  const parsedPairs = [];

  rows.forEach((rowMatch, index) => {
    const cells = [...rowMatch[0].matchAll(/<td\b[\s\S]*?<\/td>/giu)];
    if (cells.length !== 2) {
      excludedRows.push({ sourceFile, sourceRow: index + 1, cells: cells.length });
      return;
    }

    const values = cells.map((cell) => cleanText(cell[0]));
    const arabicIndex = arabicWeight(values[0]) >= arabicWeight(values[1]) ? 0 : 1;
    parsedPairs.push({
      sourceRow: index + 1,
      rawRow: rowMatch[0],
      arabicRaw: values[arabicIndex],
      translation: values[1 - arabicIndex],
    });
  });

  // In source 014.htm, rows 33-36 have their Indonesian cells rotated by one row relative to the Arabic column.
  if (sourceFile.toLowerCase() === "014.htm") {
    const byRow = new Map(parsedPairs.map((pair) => [pair.sourceRow, pair]));
    const [r33, r34, r35, r36] = [33, 34, 35, 36].map((row) => byRow.get(row));
    if (
      r33 && r34 && r35 && r36
      && /^BAB:\s*SAHNYA PUASA/iu.test(r33.translation)
      && /^BAB:\s*MENCIUM ISTERI/iu.test(r34.translation)
      && /^675\./u.test(r35.translation)
      && /^676\./u.test(r36.translation)
    ) {
      const [t33, t34, t35, t36] = [r33.translation, r34.translation, r35.translation, r36.translation];
      r33.translation = t34;
      r34.translation = t35;
      r35.translation = t36;
      r36.translation = t33;
    }
  }

  // In source 016.htm:
  // 1) Row 172 contains an empty Indonesian cell and a misplaced Arabic fragment of hadith 900 (Kitab Nikah),
  //    while hadith 847 (Ibnu Umar, سفر المرأة ثلاثا) is omitted between rows 176 and 177.
  // 2) Rows 215/217 (874/875), 216/218 (headings), 229/231 (headings), and 230/232 (882/883) have swapped Indonesian cells.
  if (sourceFile.toLowerCase() === "016.htm") {
    const byRow = new Map(parsedPairs.map((pair) => [pair.sourceRow, pair]));
    const [r215, r216, r217, r218] = [215, 216, 217, 218].map((row) => byRow.get(row));
    if (
      r215 && r216 && r217 && r218
      && /^875\./u.test(r215.translation)
      && /^874\./u.test(r217.translation)
      && /^BAB:\s*ANJURAN SUPAYA KEMBALI/iu.test(r216.translation)
      && /^BAB:\s*SIAPA YANG NIAT JAHAT/iu.test(r218.translation)
    ) {
      [r215.translation, r217.translation] = [r217.translation, r215.translation];
      [r216.translation, r218.translation] = [r218.translation, r216.translation];
    }

    const [r229, r230, r231, r232] = [229, 230, 231, 232].map((row) => byRow.get(row));
    if (
      r229 && r230 && r231 && r232
      && /^BAB:\s*KELEBIHAN MASJID QUBAA/iu.test(r229.translation)
      && /^883\./u.test(r230.translation)
      && /^BAB:\s*JANGAN DIKERAHKAN KENDARAAN/iu.test(r231.translation)
      && /^882\./u.test(r232.translation)
    ) {
      [r229.translation, r231.translation] = [r231.translation, r229.translation];
      [r230.translation, r232.translation] = [r232.translation, r230.translation];
    }

    const strayIndex = parsedPairs.findIndex(
      (pair) => pair.sourceRow === 172 && !pair.translation && /^حديث أَنَسٍ.*غَزَا خَيْبَرَ/u.test(pair.arabicRaw),
    );
    const mahramHeadingIndex = parsedPairs.findIndex(
      (pair) => pair.sourceRow === 176 && /سفر المرأة مع محرم/u.test(pair.arabicRaw),
    );
    if (strayIndex >= 0 && mahramHeadingIndex > strayIndex) {
      parsedPairs.splice(strayIndex, 1);
      const insertAfter = parsedPairs.findIndex((pair) => pair.sourceRow === 176);
      parsedPairs.splice(insertAfter + 1, 0, {
        sourceRow: 172,
        rawRow: "<tr><td>847.</td><td>حديث</td></tr>",
        arabicRaw: "حديث ابْنِ عُمَرَ رَضِيَ اللهُ عَنْهُمَا، عَنِ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ، قَالَ: لاَ تُسَافِرُ الْمَرْأَةُ ثَلاَثًا إِلاَّ مَعَ ذِي مَحْرَمٍ أخرجه البخاري في: 18 كتاب تقصير الصلاة: 4 باب في كم يقصر الصلاة",
        translation: "847. (Hadis 847 tidak tercantum pada HTML sumber 016.htm; dipulihkan dari cetakan PDF hlm. 498)",
      });
    }
  }

  // In source 017.htm, section rows 10 and 12 have swapped Indonesian headings.
  if (sourceFile.toLowerCase() === "017.htm") {
    const byRow = new Map(parsedPairs.map((pair) => [pair.sourceRow, pair]));
    const r10 = byRow.get(10);
    const r12 = byRow.get(12);
    if (
      r10 && r12
      && /نكاح المحرم/u.test(r10.arabicRaw)
      && /الخطبة على خطبة/u.test(r12.arabicRaw)
      && /^BAB:\s*HARAM MEMINANG/iu.test(r10.translation)
      && /^BAB:\s*ORANG YANG IHRAM/iu.test(r12.translation)
    ) {
      [r10.translation, r12.translation] = [r12.translation, r10.translation];
    }
  }

  // In source 018.htm, section rows 19 and 21 have swapped Indonesian headings.
  if (sourceFile.toLowerCase() === "018.htm") {
    const byRow = new Map(parsedPairs.map((pair) => [pair.sourceRow, pair]));
    const r19 = byRow.get(19);
    const r21 = byRow.get(21);
    if (
      r19 && r21
      && /القسم بين الزوجات/u.test(r19.arabicRaw)
      && /هبتها نوبتها/u.test(r21.arabicRaw)
      && /^BAB:\s*BOLEH MEMBERIKAN BAGIAN/iu.test(r19.translation)
      && /^BAB:\s*PEMBAGIAN BERMALAM/iu.test(r21.translation)
    ) {
      [r19.translation, r21.translation] = [r21.translation, r19.translation];
    }
  }

  // In source 022.htm:
  // 1) Section rows 23 and 25 have swapped Indonesian headings.
  // 2) Section row 40 holds the Indonesian heading for row 42 (كراء الأرض), leaving row 42 empty.
  if (sourceFile.toLowerCase() === "022.htm") {
    const byRow = new Map(parsedPairs.map((pair) => [pair.sourceRow, pair]));
    const r23 = byRow.get(23);
    const r25 = byRow.get(25);
    if (
      r23 && r25
      && /الصدق في البيع والبيان/u.test(r23.arabicRaw)
      && /من يخدع في البيع/u.test(r25.arabicRaw)
      && /^BAB:\s*ORANG YANG BIASA/iu.test(r23.translation)
      && /^BAB:\s*SUPAYA BENAR-BENAR/iu.test(r25.translation)
    ) {
      [r23.translation, r25.translation] = [r25.translation, r23.translation];
    }
    const r40 = byRow.get(40);
    const r42 = byRow.get(42);
    if (
      r40 && r42
      && /عن المحاقلة والمزابنة/u.test(r40.arabicRaw)
      && /كراء الأرض/u.test(r42.arabicRaw)
      && /^BAB:\s*MENYEWAKAN TANAH/iu.test(r40.translation)
      && !r42.translation
    ) {
      r42.translation = r40.translation;
      r40.translation = "BAB: LARANGAN MUHAQALAH, MUZABANAH, MUKHABARAH, DAN MENJUAL BUAH YANG BELUM TERLIHAT BAGUS";
    }
  }

  // In source 023.htm, rows 11/13 (headings) and 12/14 (hadiths 1005/1006) have swapped Indonesian cells.
  if (sourceFile.toLowerCase() === "023.htm") {
    const byRow = new Map(parsedPairs.map((pair) => [pair.sourceRow, pair]));
    const [r11, r12, r13, r14] = [11, 12, 13, 14].map((row) => byRow.get(row));
    if (
      r11 && r12 && r13 && r14
      && /من أدرك ما باعه/u.test(r11.arabicRaw)
      && /فضل إنظار المعسر/u.test(r13.arabicRaw)
      && /^1006\./u.test(r12.translation)
      && /^1005\./u.test(r14.translation)
    ) {
      [r11.translation, r13.translation] = [r13.translation, r11.translation];
      [r12.translation, r14.translation] = [r14.translation, r12.translation];
    }
  }

  // In source 024.htm, section row 5 holds the Indonesian heading for row 7 (من ترك مالاً فلورثته), leaving row 7 empty.
  if (sourceFile.toLowerCase() === "024.htm") {
    const byRow = new Map(parsedPairs.map((pair) => [pair.sourceRow, pair]));
    const r5 = byRow.get(5);
    const r7 = byRow.get(7);
    if (
      r5 && r7
      && /آخر آية أنزلت آية الكلالة/u.test(r5.arabicRaw)
      && /من ترك مالاً فلورثته/u.test(r7.arabicRaw)
      && /^BAB:\s*SIAPA YANG MENINGGALKAN HARTA/iu.test(r5.translation)
      && !r7.translation
    ) {
      r7.translation = r5.translation;
      r5.translation = "BAB: AYAT YANG TERAKHIR KALI TURUN IALAH TENTANG KALALAH";
    }
  }

  // In source 028.htm, rows 11 and 12 have swapped Indonesian cells (1073/1072).
  if (sourceFile.toLowerCase() === "028.htm") {
    const byRow = new Map(parsedPairs.map((pair) => [pair.sourceRow, pair]));
    const r11 = byRow.get(11);
    const r12 = byRow.get(12);
    if (
      r11 && r12
      && /بِمِائَةِ امْرَأَةٍ/u.test(r11.arabicRaw)
      && /سَبْعِينَ امْرَأَةً/u.test(r12.arabicRaw)
      && /^1073\./u.test(r11.translation)
      && /^1072\./u.test(r12.translation)
    ) {
      [r11.translation, r12.translation] = [r12.translation, r11.translation];
    }
  }

  // In source 034.htm, rows 91/93 (headings) and 92/94 (hadiths 1251/1252) have swapped Indonesian cells.
  if (sourceFile.toLowerCase() === "034.htm") {
    const byRow = new Map(parsedPairs.map((pair) => [pair.sourceRow, pair]));
    const [r91, r92, r93, r94] = [91, 92, 93, 94].map((row) => byRow.get(row));
    if (
      r91 && r92 && r93 && r94
      && /السفر قطعة من العذاب/u.test(r91.arabicRaw)
      && /كراهة الطروق/u.test(r93.arabicRaw)
      && /^1252\./u.test(r92.translation)
      && /^1251\./u.test(r94.translation)
    ) {
      [r91.translation, r93.translation] = [r93.translation, r91.translation];
      [r92.translation, r94.translation] = [r94.translation, r92.translation];
    }
  }

  // In source 039.htm, rows 6/8 (headings) and 7/9 (hadiths 1384/1385) have swapped Indonesian cells.
  if (sourceFile.toLowerCase() === "039.htm") {
    const byRow = new Map(parsedPairs.map((pair) => [pair.sourceRow, pair]));
    const [r6, r7, r8, r9] = [6, 7, 8, 9].map((row) => byRow.get(row));
    if (
      r6 && r7 && r8 && r9
      && /تغيير الاسم القبيح/u.test(r6.arabicRaw)
      && /التسمي بملك الأملاك/u.test(r8.arabicRaw)
      && /^1385\./u.test(r7.translation)
      && /^1384\./u.test(r9.translation)
    ) {
      [r6.translation, r8.translation] = [r8.translation, r6.translation];
      [r7.translation, r9.translation] = [r9.translation, r7.translation];
    }
  }

  for (const { sourceRow, rawRow, arabicRaw, translation } of parsedPairs) {
    const explicitHeading = /<h[1-6]\b/iu.test(rawRow);
    const likelyHeading = !arabicRaw || !translation || (
      arabicRaw.length + translation.length < 360
      && !/^\d{1,4}\s*[.)]/u.test(translation)
      && !/أخرجه/u.test(arabicRaw)
      && !/\b(?:Bukhari|Muslim)\b/iu.test(translation)
    );

    const numberedImanHadith = sourceFile === "002.htm" && sourceRow === 190;
    if ((explicitHeading || likelyHeading) && !numberedImanHadith) {
      entries.push({
        kind: "section",
        arabic: arabicRaw,
        translation,
        sourceFile,
        sourceRow,
      });
      continue;
    }

    const numberMatch = translation.match(/^(\d{1,4})\s*[.)]/u);
    const { arabic, sourceCitation } = splitArabicSource(arabicRaw);
    entries.push({
      kind: "hadith",
      number: numberMatch ? Number(numberMatch[1]) : null,
      arabic,
      translation,
      sourceCitation,
      sourceFile,
      sourceRow,
    });
  }

  return { entries, excludedRows, sourceRowCount: rows.length };
}

export function correctTranslation(value) {
  let text = value;
  const applied = [];
  for (const [rule, pattern, replacement] of corrections) {
    pattern.lastIndex = 0;
    if (!pattern.test(text)) continue;
    pattern.lastIndex = 0;
    const before = text;
    text = text.replace(pattern, replacement);
    if (text !== before) applied.push({ rule, before, after: text });
  }
  return { text, applied };
}

function normalizePdfHonorific(value) {
  return value
    .replace(/\(?\b(?:saw|s\.a\.w)\b\.?\)?/giu, "ﷺ")
    .replace(/ﷺ(?=\p{L})/gu, "ﷺ ");
}

function stripEntryNumber(value) {
  return value.replace(/^\d{1,4}\s*[.)]\s*/u, "").trim();
}

export function segmentText(value, language) {
  let text = value.replace(/\s+/gu, " ").trim();
  if (!text) return [];

  const protectedDots = new Map();
  if (language === "id") {
    let index = 0;
    text = text.replace(/\b(?:r\.a\.|a\.s\.|H\.R\.|No\.)/giu, (match) => {
      const token = `\uE000${index++}\uE001`;
      protectedDots.set(token, match);
      return token;
    });
  }

  const target = language === "ar" ? 115 : 155;
  const maximum = language === "ar" ? 175 : 220;
  const hardBoundary = language === "ar" ? /[؟؛.!]/u : /[.!?]/u;
  const softBoundary = language === "ar" ? /[،:]/u : /[,;:]/u;
  const segments = [];
  let sourceChunks = [text];
  if (language === "ar") {
    sourceChunks = text
      .replace(/(?<![\u0600-\u06ff])(?=[وف]?قال:\s*(?:ما|متى|هل|أين|كيف|مَن|من|يا)\s)/gu, "\uE002")
      .split("\uE002")
      .map((chunk) => chunk.trim())
      .filter(Boolean);
    if (sourceChunks.length > 1 && sourceChunks[0].length < target) {
      sourceChunks.splice(0, 2, `${sourceChunks[0]} ${sourceChunks[1]}`);
    }
    for (let index = sourceChunks.length - 2; index >= 0; index--) {
      if (sourceChunks[index].length < 32) {
        sourceChunks.splice(index, 2, `${sourceChunks[index]} ${sourceChunks[index + 1]}`);
      }
    }
  } else {
    sourceChunks = text
      .replace(/(?=(?:Lalu|Kemudian|Lantas)\s+(?:ia\s+)?(?:ditanya|bertanya)\s*:)/giu, "\uE002")
      .split("\uE002")
      .map((chunk) => chunk.trim())
      .filter(Boolean);
  }

  const restoreAbbreviations = (segment) => {
    for (const [token, abbreviation] of protectedDots) segment = segment.replaceAll(token, abbreviation);
    return segment;
  };
  if (sourceChunks.length > 1) {
    return sourceChunks.map(restoreAbbreviations);
  }

  for (const sourceChunk of sourceChunks) {
    let chunk = "";
    for (const character of sourceChunk) {
      chunk += character;
      const hardBreak = hardBoundary.test(character) && chunk.length >= 24;
      const softBreak = softBoundary.test(character) && chunk.length >= target;
      const lengthBreak = /\s/u.test(character) && chunk.length >= maximum;
      if (hardBreak || softBreak || lengthBreak) {
        segments.push(chunk.trim());
        chunk = "";
      }
    }
    if (chunk.trim()) segments.push(chunk.trim());
  }

  return segments.map(restoreAbbreviations);
}

export function alignBilingual(arabic, translation) {
  const arabicSegments = segmentText(arabic, "ar");
  const translationSegments = segmentText(stripEntryNumber(translation), "id");
  if (!arabicSegments.length || !translationSegments.length) {
    return {
      segments: [{ arabic: arabic.trim(), translation: stripEntryNumber(translation) }],
      confidence: 0,
    };
  }

  const totalArabic = arabicSegments.join(" ").length;
  const totalTranslation = translationSegments.join(" ").length;
  const globalRatio = totalArabic / Math.max(1, totalTranslation);
  if (arabicSegments.length === translationSegments.length && arabicSegments.length > 1) {
    const segments = arabicSegments.map((segment, index) => ({
      arabic: segment,
      translation: translationSegments[index],
    }));
    const confidence = segments.reduce((sum, segment) => {
      const localRatio = segment.arabic.length / Math.max(1, segment.translation.length);
      return sum + Math.exp(-Math.abs(Math.log(localRatio / globalRatio)));
    }, 0) / segments.length;
    return { segments: refineDialoguePairs(segments), confidence };
  }
  const operations = [];
  for (let arabicCount = 1; arabicCount <= 4; arabicCount++) {
    for (let translationCount = 1; translationCount <= 4; translationCount++) {
      if (arabicCount === 4 && translationCount === 4) continue;
      operations.push([arabicCount, translationCount]);
    }
  }

  const rows = arabicSegments.length + 1;
  const columns = translationSegments.length + 1;
  const costs = Array.from({ length: rows }, () => Array(columns).fill(Number.POSITIVE_INFINITY));
  const previous = Array.from({ length: rows }, () => Array(columns).fill(null));
  costs[0][0] = 0;

  for (let arabicIndex = 0; arabicIndex < arabicSegments.length; arabicIndex++) {
    for (let translationIndex = 0; translationIndex < translationSegments.length; translationIndex++) {
      if (!Number.isFinite(costs[arabicIndex][translationIndex])) continue;
      for (const [arabicCount, translationCount] of operations) {
        const nextArabic = arabicIndex + arabicCount;
        const nextTranslation = translationIndex + translationCount;
        if (nextArabic > arabicSegments.length || nextTranslation > translationSegments.length) continue;
        const arabicLength = arabicSegments.slice(arabicIndex, nextArabic).join(" ").length;
        const translationLength = translationSegments.slice(translationIndex, nextTranslation).join(" ").length;
        const localRatio = arabicLength / Math.max(1, translationLength);
        const ratioCost = Math.abs(Math.log(localRatio / globalRatio));
        const groupingCost = .12 * (arabicCount + translationCount - 2) + .08 * Math.abs(arabicCount - translationCount);
        const cost = costs[arabicIndex][translationIndex] + ratioCost + groupingCost;
        if (cost < costs[nextArabic][nextTranslation]) {
          costs[nextArabic][nextTranslation] = cost;
          previous[nextArabic][nextTranslation] = { arabicIndex, translationIndex, ratioCost };
        }
      }
    }
  }

  const aligned = [];
  const scores = [];
  let arabicIndex = arabicSegments.length;
  let translationIndex = translationSegments.length;
  while (arabicIndex > 0 && translationIndex > 0) {
    const step = previous[arabicIndex][translationIndex];
    if (!step) break;
    aligned.push({
      arabic: arabicSegments.slice(step.arabicIndex, arabicIndex).join(" "),
      translation: translationSegments.slice(step.translationIndex, translationIndex).join(" "),
    });
    const groupingCost = .12 * ((arabicIndex - step.arabicIndex) + (translationIndex - step.translationIndex) - 2)
      + .08 * Math.abs((arabicIndex - step.arabicIndex) - (translationIndex - step.translationIndex));
    scores.push(Math.exp(-step.ratioCost - groupingCost));
    arabicIndex = step.arabicIndex;
    translationIndex = step.translationIndex;
  }

  if (arabicIndex || translationIndex || !aligned.length) {
    return {
      segments: [{ arabic: arabic.trim(), translation: stripEntryNumber(translation) }],
      confidence: 0,
    };
  }

  aligned.reverse();
  return {
    segments: refineDialoguePairs(aligned),
    confidence: scores.reduce((sum, score) => sum + score, 0) / scores.length,
  };
}

function refineDialoguePairs(segments) {
  return segments.flatMap((segment) => {
    const speechMarkers = [...segment.arabic.matchAll(/(?<![\u0600-\u06ff])[وف]?قال:/gu)];
    const questionEnd = segment.translation.search(/[?؟]/u);
    if (speechMarkers.length < 2 || questionEnd < 0) return [segment];
    const answerStart = speechMarkers[1].index;
    const questionTranslationEnd = questionEnd + 1;
    const refined = [
      {
        arabic: segment.arabic.slice(0, answerStart).trim(),
        translation: segment.translation.slice(0, questionTranslationEnd).trim(),
      },
      {
        arabic: segment.arabic.slice(answerStart).trim(),
        translation: segment.translation.slice(questionTranslationEnd).trim(),
      },
    ];
    return refined.every((part) => part.arabic && part.translation) ? refined : [segment];
  });
}

function findReviewItems(value) {
  const items = [];
  for (const [reason, pattern] of reviewPatterns) {
    pattern.lastIndex = 0;
    for (const match of value.matchAll(pattern)) {
      const start = Math.max(0, match.index - 60);
      const end = Math.min(value.length, match.index + match[0].length + 60);
      items.push({ reason, match: match[0], context: value.slice(start, end) });
    }
  }
  return items;
}

function readWindows1256(file) {
  return new TextDecoder("windows-1256").decode(fs.readFileSync(file));
}

function parseIndex(indexHtml) {
  const order = [];
  const titles = new Map();
  const seen = new Set();
  const links = [...indexHtml.matchAll(/href=["']?((?:\d{3}|040A)\.htm)/giu)];
  for (const link of links) {
    const file = link[1].toUpperCase();
    if (seen.has(file)) continue;
    seen.add(file);
    order.push(file);
    const anchorStart = Math.max(0, indexHtml.lastIndexOf("<a", link.index));
    const rowEnd = indexHtml.indexOf("</tr>", link.index);
    const sample = indexHtml.slice(anchorStart, rowEnd < 0 ? link.index + 3000 : rowEnd);
    const title = cleanText(sample).replace(/^next\s*/iu, "").trim();
    if (title) titles.set(file, title);
  }
  return { order, titles };
}

function pageTitle(html, file) {
  const title = html.match(/<title>([\s\S]*?)<\/title>/iu);
  return title ? cleanText(title[1]) : file.replace(/\.htm$/iu, "");
}

function csvCell(value) {
  const text = String(value ?? "");
  return /[",\r\n]/u.test(text) ? `"${text.replaceAll("\"", "\"\"")}"` : text;
}

function toCsv(columns, rows) {
  return [columns, ...rows.map((row) => columns.map((column) => row[column] ?? ""))]
    .map((row) => row.map(csvCell).join(","))
    .join("\r\n") + "\r\n";
}

export function build(sourceDir = defaultSource, outputDir = projectRoot, verifiedDir = path.join(projectRoot, "data", "verified")) {
  const indexFile = path.join(sourceDir, "INDEK.htm");
  if (!fs.existsSync(indexFile)) throw new Error(`INDEK.htm tidak ditemukan: ${indexFile}`);

  const {
    translationsByChapter: verifiedTranslationsByChapter,
    arabicByChapter: verifiedArabicByChapter,
    numberOverridesBySource: verifiedNumberOverrides,
  } = loadVerifiedChapterMaps(verifiedDir);

  const { order, titles } = parseIndex(readWindows1256(indexFile));
  if (order.length !== 56) throw new Error(`Indeks harus memuat 56 kitab, ditemukan ${order.length}.`);

  const auditRows = [];
  const reviewRows = [];
  const alignmentRows = [];
  const excludedRows = [];
  let sourceRows = 0;

  const chapters = order.map((sourceFile, chapterIndex) => {
    const diskName = fs.readdirSync(sourceDir).find((name) => name.toUpperCase() === sourceFile);
    if (!diskName) throw new Error(`File dari indeks tidak ditemukan: ${sourceFile}`);
    const html = readWindows1256(path.join(sourceDir, diskName));
    const parsed = parseRows(html, diskName);
    sourceRows += parsed.sourceRowCount;
    excludedRows.push(...parsed.excludedRows);

    const entries = parsed.entries.map((entry) => {
      const sourceKey = `${entry.sourceFile}:${entry.sourceRow}`;
      entry.number = verifiedNumberOverrides.get(sourceKey) ?? hadithNumberBySource.get(sourceKey) ?? entry.number;
      if (!entry.translation) return entry;
      const originalTranslation = entry.translation;
      const chapterId = entry.sourceFile.replace(/\.htm$/iu, "").toLowerCase();
      const verifiedChapterMap = verifiedTranslationsByChapter.get(chapterId);
      const hasVerifiedChapter = Boolean(verifiedChapterMap);
      let verifiedChapterTranslation;
      if (hasVerifiedChapter && entry.kind === "hadith") {
        if (entry.number == null || !Object.hasOwn(verifiedChapterMap, String(entry.number))) {
          throw new Error(`Hadis pada ${sourceKey} (nomor ${entry.number}) belum memiliki terjemahan terverifikasi di data/verified/${chapterId}-pdf-translations.json.`);
        }
        verifiedChapterTranslation = verifiedChapterMap[String(entry.number)];
        if (typeof verifiedChapterTranslation !== "string" || !verifiedChapterTranslation.trim()) {
          throw new Error(`Terjemahan terverifikasi kosong untuk hadis ${entry.number} (${chapterId}).`);
        }
      }
      const importedPdfTranslation = importedPdfTranslations[entry.number]?.translation;
      const pdfTranslation = verifiedChapterTranslation
        || (entry.sourceFile === "008.htm" && jumahTranslations[entry.number])
        || (entry.sourceFile === "007.htm" && musafirTranslations[entry.number])
        || (entry.sourceFile === "002.htm" && (draftImanTranslations.get(entry.number) || reviewedImanTranslations.get(entry.number)))
        || pdfPilotTranslations.get(entry.number)
        || importedPdfTranslation;
      const corrected = pdfTranslation
        ? { text: normalizePdfHonorific(pdfTranslation), applied: [] }
        : correctTranslation(originalTranslation);
      if (entry.sourceFile === "002.htm" && !hasVerifiedChapter) corrected.text = correctImanTranslation(corrected.text, entry.number);
      corrected.applied.forEach((change) => auditRows.push({
        sourceFile: entry.sourceFile,
        sourceRow: entry.sourceRow,
        number: entry.number,
        rule: change.rule,
        before: change.before,
        after: change.after,
      }));
      findReviewItems(corrected.text).forEach((item) => reviewRows.push({
        sourceFile: entry.sourceFile,
        sourceRow: entry.sourceRow,
        number: entry.number,
        ...item,
      }));

      if (entry.kind === "section") {
        return {
          ...entry,
          translation: corrected.text,
          originalTranslation: corrected.text === originalTranslation ? null : originalTranslation,
          translationSource: pdfTranslation ? "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf" : "HTML extract",
        };
      }

      const hasVerifiedArabic = verifiedArabicByChapter.has(chapterId);
      const supersedesLegacyArabic = hasVerifiedChapter || hasVerifiedArabic;
      let correctedArabic = supersedesLegacyArabic ? entry.arabic : (pdfArabicCorrections[entry.number] ?? entry.arabic);
      const verifiedChapterArabic = verifiedArabicByChapter.get(chapterId)?.[entry.number];
      if (verifiedChapterArabic) {
        for (const [before, after] of verifiedChapterArabic) {
          if (!correctedArabic.includes(before)) throw new Error(`Teks Arab hadis ${entry.number} tidak sesuai sumber koreksi PDF (${chapterId}).`);
          correctedArabic = correctedArabic.replace(before, after);
        }
      }
      if (!supersedesLegacyArabic && entry.sourceFile === "007.htm") {
        for (const [before, after] of musafirArabicCorrections[entry.number] || []) {
          if (!correctedArabic.includes(before)) throw new Error(`Teks Arab hadis ${entry.number} tidak sesuai sumber koreksi PDF.`);
          correctedArabic = correctedArabic.replace(before, after);
        }
      }
      if (!supersedesLegacyArabic && entry.sourceFile === "002.htm") {
        const reviewed = reviewedImanArabic.get(entry.number);
        if (reviewed) {
          const [before, after] = reviewed;
          if (!correctedArabic.includes(before)) throw new Error(`Teks Arab hadis ${entry.number} tidak sesuai sumber koreksi PDF.`);
          correctedArabic = correctedArabic.replace(before, after);
        }
      }
      const alignment = alignBilingual(correctedArabic, corrected.text);
      if (alignment.confidence < .68) {
        alignmentRows.push({
          sourceFile: entry.sourceFile,
          sourceRow: entry.sourceRow,
          number: entry.number,
          confidence: alignment.confidence.toFixed(3),
          segments: alignment.segments.length,
          reason: "Penyelarasan otomatis berkepercayaan rendah; perlu pemeriksaan manusia.",
        });
      }
      return {
        ...entry,
        arabic: correctedArabic,
        translation: corrected.text,
        originalTranslation: corrected.text === originalTranslation ? null : originalTranslation,
        translationSource: pdfTranslation ? "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf" : "HTML extract",
        alignedSegments: alignment.segments,
        alignmentConfidence: Number(alignment.confidence.toFixed(3)),
      };
    });

    return {
      id: sourceFile.replace(/\.HTM$/u, "").toLowerCase(),
      order: chapterIndex + 1,
      title: correctTranslation(titles.get(sourceFile) || pageTitle(html, sourceFile)).text,
      sourceFile: diskName,
      entries,
    };
  });

  const stats = {
    chapters: chapters.length,
    sourceRows,
    parsedEntries: chapters.reduce((sum, chapter) => sum + chapter.entries.length, 0),
    hadith: chapters.reduce((sum, chapter) => sum + chapter.entries.filter((entry) => entry.kind === "hadith").length, 0),
    sections: chapters.reduce((sum, chapter) => sum + chapter.entries.filter((entry) => entry.kind === "section").length, 0),
    excludedRows: excludedRows.length,
    corrections: auditRows.length,
    reviewItems: reviewRows.length,
    lowConfidenceAlignments: alignmentRows.length,
    pdfTranslations: chapters.reduce((sum, chapter) => sum
      + chapter.entries.filter((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf").length, 0),
  };

  const payload = {
    version: 1,
    generatedAt: new Date().toISOString(),
    sourceEncoding: "windows-1256",
    stats,
    chapters,
  };

  fs.mkdirSync(path.join(outputDir, "data"), { recursive: true });
  fs.mkdirSync(path.join(outputDir, "reports"), { recursive: true });
  fs.writeFileSync(path.join(outputDir, "data", "content.js"), `window.AL_LULU_DATA = ${JSON.stringify(payload)};\n`, "utf8");
  fs.writeFileSync(path.join(outputDir, "reports", "laporan-koreksi.csv"), toCsv(
    ["sourceFile", "sourceRow", "number", "rule", "before", "after"], auditRows,
  ), "utf8");
  fs.writeFileSync(path.join(outputDir, "reports", "perlu-ditinjau.csv"), toCsv(
    ["sourceFile", "sourceRow", "number", "reason", "match", "context"], reviewRows,
  ), "utf8");
  fs.writeFileSync(path.join(outputDir, "reports", "perlu-ditinjau-alignment.csv"), toCsv(
    ["sourceFile", "sourceRow", "number", "confidence", "segments", "reason"], alignmentRows,
  ), "utf8");
  fs.writeFileSync(path.join(outputDir, "reports", "build-report.json"), JSON.stringify({ stats, excludedRows }, null, 2) + "\n", "utf8");
  return { stats, excludedRows };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const sourceDir = process.argv[2] ? path.resolve(process.argv[2]) : defaultSource;
  const outputDir = process.argv[3] ? path.resolve(process.argv[3]) : projectRoot;
  const result = build(sourceDir, outputDir);
  console.log(JSON.stringify(result, null, 2));
}
