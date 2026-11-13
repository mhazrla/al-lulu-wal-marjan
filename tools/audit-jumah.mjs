import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const sources = JSON.parse(fs.readFileSync(path.join(root, "data/jumah-audit-sources.json"), "utf8"));
const text = fs.readFileSync(path.join(root, "data/content.js"), "utf8");
const content = JSON.parse(text.slice(text.indexOf("=") + 1).trim().replace(/;$/, ""));
const entries = content.chapters.find((chapter) => chapter.id === "008").entries.filter((entry) => entry.kind === "hadith");
const hash = (value) => createHash("sha256").update(value).digest("hex");
const pdfHash = hash(fs.readFileSync(path.join(root, "../Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf")));

if (entries.length !== 20 || entries.some((entry, index) => entry.number !== index + 485)) {
  throw new Error("Kitab Al-Jum'ah harus memuat nomor 485–504 tepat sekali dan berurutan.");
}
const rows = entries.map((entry) => {
  const source = sources.hadith[entry.number];
  if (!source?.url || !source.pdf_start_page) throw new Error(`Bukti sumber hadis ${entry.number} belum lengkap.`);
  const translationHash = hash(entry.translation);
  const unchanged = sources.pdf_sha256 === pdfHash && source.translation_sha256 === translationHash;
  return {
    number: entry.number,
    pdf_start_page: source.pdf_start_page,
    pdf_translation_status: unchanged ? "dibandingkan visual; honorifik dan spasi dinormalisasi" : "perlu pemeriksaan ulang: teks atau PDF berubah",
    arabic_status: "belum disahkan identik seluruh harakat",
    dorar_status_before_correction: source.status,
    dorar_reference: source.reference,
    dorar_url: source.url,
    finding_before_correction: source.finding,
    translation_sha256: translationHash,
    arabic_sha256: hash(entry.arabic),
    pdf_sha256: pdfHash,
  };
});
const cell = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
const columns = Object.keys(rows[0]);
fs.writeFileSync(path.join(root, "reports/jumah-verification.csv"), "\uFEFF" +
  [columns, ...rows.map((row) => columns.map((column) => row[column]))]
    .map((row) => row.map(cell).join(",")).join("\r\n") + "\r\n");
console.log(`${rows.length} hadis; ${rows.filter((row) => row.pdf_translation_status.startsWith("dibandingkan")).length} terjemahan masih sesuai sidik teks audit.`);
console.log("Pemetaan Dorar dan pemeriksaan visual terjemahan bukan sertifikasi kesamaan seluruh Arab dan harakat.");
