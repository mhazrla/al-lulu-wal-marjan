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

const corrections = [
  ["honorifik-saw", /\(?\b(?:saw|s\.a\.w)\.?\)?/giu, "ﷺ"],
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
  const marker = value.lastIndexOf("أخرجه");
  if (marker < 0) return { arabic: value, sourceCitation: "" };
  return {
    arabic: value.slice(0, marker).trim(),
    sourceCitation: value.slice(marker).trim(),
  };
}

export function parseRows(html, sourceFile) {
  const entries = [];
  const excludedRows = [];
  const rows = [...html.matchAll(/<tr\b[\s\S]*?<\/tr>/giu)];

  rows.forEach((rowMatch, index) => {
    const cells = [...rowMatch[0].matchAll(/<td\b[\s\S]*?<\/td>/giu)];
    if (cells.length !== 2) {
      excludedRows.push({ sourceFile, sourceRow: index + 1, cells: cells.length });
      return;
    }

    const values = cells.map((cell) => cleanText(cell[0]));
    const arabicIndex = arabicWeight(values[0]) >= arabicWeight(values[1]) ? 0 : 1;
    const arabicRaw = values[arabicIndex];
    const translation = values[1 - arabicIndex];
    const explicitHeading = /<h[1-6]\b/iu.test(rowMatch[0]);
    const likelyHeading = !arabicRaw || !translation || (
      arabicRaw.length + translation.length < 360
      && !/^\d{1,4}\s*[.)]/u.test(translation)
      && !/أخرجه/u.test(arabicRaw)
      && !/\b(?:Bukhari|Muslim)\b/iu.test(translation)
    );

    const numberedImanHadith = sourceFile === "002.htm" && index + 1 === 190;
    if ((explicitHeading || likelyHeading) && !numberedImanHadith) {
      entries.push({
        kind: "section",
        arabic: arabicRaw,
        translation,
        sourceFile,
        sourceRow: index + 1,
      });
      return;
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
      sourceRow: index + 1,
    });
  });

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
    .replace(/\(?\b(?:saw|s\.a\.w)\.?\)?/giu, "ﷺ")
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

export function build(sourceDir = defaultSource, outputDir = projectRoot) {
  const indexFile = path.join(sourceDir, "INDEK.htm");
  if (!fs.existsSync(indexFile)) throw new Error(`INDEK.htm tidak ditemukan: ${indexFile}`);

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
      entry.number = hadithNumberBySource.get(`${entry.sourceFile}:${entry.sourceRow}`) ?? entry.number;
      if (!entry.translation) return entry;
      const originalTranslation = entry.translation;
      const importedPdfTranslation = importedPdfTranslations[entry.number]?.translation;
      const pdfTranslation = (entry.sourceFile === "008.htm" && jumahTranslations[entry.number])
        || (entry.sourceFile === "007.htm" && musafirTranslations[entry.number])
        || (entry.sourceFile === "002.htm" && (draftImanTranslations.get(entry.number) || reviewedImanTranslations.get(entry.number)))
        || pdfPilotTranslations.get(entry.number)
        || importedPdfTranslation;
      const corrected = pdfTranslation
        ? { text: normalizePdfHonorific(pdfTranslation), applied: [] }
        : correctTranslation(originalTranslation);
      if (entry.sourceFile === "002.htm") corrected.text = correctImanTranslation(corrected.text, entry.number);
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

      let correctedArabic = pdfArabicCorrections[entry.number] ?? entry.arabic;
      if (entry.sourceFile === "007.htm") {
        for (const [before, after] of musafirArabicCorrections[entry.number] || []) {
          if (!correctedArabic.includes(before)) throw new Error(`Teks Arab hadis ${entry.number} tidak sesuai sumber koreksi PDF.`);
          correctedArabic = correctedArabic.replace(before, after);
        }
      }
      if (entry.sourceFile === "002.htm") {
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
