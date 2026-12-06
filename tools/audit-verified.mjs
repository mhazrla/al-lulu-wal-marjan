import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const verifiedDir = path.join(root, "data", "verified");
const pdfPath = path.resolve(root, "..", "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf");
const contentPath = path.join(root, "data", "content.js");

const hash = (value) => createHash("sha256").update(value).digest("hex");
const cell = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;

const rawContent = fs.readFileSync(contentPath, "utf8");
const content = JSON.parse(rawContent.slice(rawContent.indexOf("=") + 1).trim().replace(/;$/, ""));
if (!fs.existsSync(pdfPath)) {
  throw new Error(`PDF sumber tidak ditemukan atau tidak dapat diakses: ${pdfPath}`);
}
const pdfHash = hash(fs.readFileSync(pdfPath));

const checkOnly = process.argv.includes("--check");
const auditFiles = fs.existsSync(verifiedDir)
  ? fs.readdirSync(verifiedDir).filter((name) => name.endsWith("-audit-sources.json")).sort()
  : [];
const translationFiles = fs.existsSync(verifiedDir)
  ? fs.readdirSync(verifiedDir).filter((name) => name.endsWith("-pdf-translations.json")).sort()
  : [];

if (!auditFiles.length) {
  throw new Error("Tidak ditemukan berkas *-audit-sources.json di data/verified/.");
}

const auditedIds = new Set(auditFiles.map((name) => name.replace(/-audit-sources\.json$/u, "").toLowerCase()));
for (const file of translationFiles) {
  const id = file.replace(/-pdf-translations\.json$/u, "").toLowerCase();
  if (!auditedIds.has(id)) {
    throw new Error(`Berkas terverifikasi ${file} tidak memiliki pasangan ${id}-audit-sources.json.`);
  }
}

let allFresh = true;

for (const file of auditFiles) {
  const sources = JSON.parse(fs.readFileSync(path.join(verifiedDir, file), "utf8"));
  const chapter = content.chapters.find((item) => item.id === sources.chapter_id);
  if (!chapter) throw new Error(`Kitab ${sources.chapter_id} tidak ditemukan di data/content.js.`);

  const entries = chapter.entries.filter((entry) => entry.kind === "hadith");
  const expectedCount = sources.end_number - sources.start_number + 1;
  if (
    entries.length !== expectedCount
    || entries.some((entry, index) => entry.number !== sources.start_number + index)
  ) {
    throw new Error(
      `Kitab ${sources.chapter_id} harus memuat nomor ${sources.start_number}–${sources.end_number} tepat sekali dan berurutan.`,
    );
  }

  const rows = entries.map((entry) => {
    const record = sources.hadith[String(entry.number)];
    if (!record?.pdf_start_page || !record?.translation_sha256 || !record?.arabic_sha256) {
      throw new Error(`Bukti audit hadis ${entry.number} (${sources.chapter_id}) belum lengkap.`);
    }
    if (entry.translationSource !== "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf") {
      throw new Error(`Hadis ${entry.number} (${sources.chapter_id}) tidak berlabel sumber PDF.`);
    }
    const translationHash = hash(entry.translation);
    const arabicHash = hash(entry.arabic);
    const pdfMatches = sources.pdf_sha256 === pdfHash;
    const translationMatches = pdfMatches && record.translation_sha256 === translationHash;
    const arabicMatches = pdfMatches && record.arabic_sha256 === arabicHash;
    if (!translationMatches || !arabicMatches) allFresh = false;

    return {
      number: entry.number,
      pdf_pages: record.pdf_end_page && record.pdf_end_page !== record.pdf_start_page
        ? `${record.pdf_start_page}-${record.pdf_end_page}`
        : String(record.pdf_start_page),
      pdf_translation_status: translationMatches
        ? "diverifikasi visual halaman PDF penuh; honorifik, tanda baca, dan paragraf dibersihkan"
        : "perlu pemeriksaan ulang: terjemahan atau PDF berubah",
      arabic_status: arabicMatches
        ? (record.arabic_corrected
          ? "koreksi Arab tampak salah diterapkan sesuai cetak PDF; harakat menyeluruh belum disertifikasi identik"
          : "diperiksa terhadap cetak PDF; tidak tampak salah huruf/kata, harakat menyeluruh belum disertifikasi identik")
        : "perlu pemeriksaan ulang: teks Arab atau PDF berubah",
      notes: record.notes || "",
      translation_sha256: translationHash,
      arabic_sha256: arabicHash,
      pdf_sha256: pdfHash || sources.pdf_sha256,
    };
  });

  const columns = Object.keys(rows[0]);
  const csvPath = path.join(root, "reports", `${sources.report_slug}-verification.csv`);
  const csvBody = "\uFEFF"
    + [columns, ...rows.map((row) => columns.map((column) => row[column]))]
      .map((row) => row.map(cell).join(","))
      .join("\r\n")
    + "\r\n";

  if (checkOnly) {
    if (!fs.existsSync(csvPath) || fs.readFileSync(csvPath, "utf8") !== csvBody) {
      allFresh = false;
      console.error(`[${sources.chapter_id}] CSV audit usang atau belum dibuat: ${path.relative(root, csvPath)}`);
    }
  } else {
    fs.writeFileSync(csvPath, csvBody, "utf8");
  }

  const freshCount = rows.filter((row) => row.pdf_translation_status.startsWith("diverifikasi")).length;
  console.log(
    `[${sources.chapter_id}] ${sources.chapter_title}: ${rows.length} hadis (${sources.start_number}-${sources.end_number}); `
    + `${freshCount}/${rows.length} sesuai sidik audit -> ${path.relative(root, csvPath)}`,
  );
}

if (checkOnly && !allFresh) {
  process.exit(1);
}
