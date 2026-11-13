import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { alignBilingual, cleanText, correctTranslation, parseRows, segmentText } from "../tools/build.mjs";

const root = path.resolve(import.meta.dirname, "..");

test("cleanText mempertahankan paragraf dan mendekode entitas", () => {
  assert.equal(cleanText("<p>Ali&nbsp;berkata:</p><p>&quot;Benar&quot;</p>"), "Ali berkata:\n\"Benar\"");
});

test("parseRows mengenali orientasi sel dan jenis entri", () => {
  const html = `<table>
    <tr><td><h2>باب الإيمان</h2></td><td><h2>BAB IMAN</h2></td></tr>
    <tr><td><p>1. Abu berkata: Hadits.</p></td><td><p>حديث أبي أخرجه البخاري</p></td></tr>
  </table>`;
  const parsed = parseRows(html, "sample.htm");
  assert.equal(parsed.entries.length, 2);
  assert.equal(parsed.entries[0].kind, "section");
  assert.equal(parsed.entries[1].kind, "hadith");
  assert.equal(parsed.entries[1].number, 1);
  assert.equal(parsed.entries[1].arabic, "حديث أبي");
  assert.equal(parsed.entries[1].sourceCitation, "أخرجه البخاري");
});

test("koreksi konservatif dapat diaudit", () => {
  const result = correctTranslation("Hadits ini memberi-takan hari qiyamat dan berduata.");
  assert.equal(result.text, "Hadis ini memberitahukan hari kiamat dan berdusta.");
  assert.deepEqual(result.applied.map((item) => item.rule), [
    "ejaan-hadis", "ejaan-kiamat", "typo-berdusta", "kata-terpisah",
  ]);
});

test("singkatan salawat diganti dengan simbol", () => {
  const result = correctTranslation("Nabi saw. dan Rasulullah (s.a.w.) bersabda.");
  assert.equal(result.text, "Nabi ﷺ dan Rasulullah ﷺ bersabda.");
  assert.equal(result.applied[0].rule, "honorifik-saw");
});

test("penyelarasan mempertahankan urutan dan isi kedua bahasa", () => {
  const arabic = "قال النبي: ما الإيمان؟ قال: أن تؤمن بالله. ثم انصرف الرجل.";
  const translation = "5. Nabi bertanya: Apakah iman? Jawabnya: Beriman kepada Allah. Kemudian orang itu pergi.";
  const aligned = alignBilingual(arabic, translation);
  assert.ok(aligned.segments.length >= 2);
  assert.equal(aligned.segments.map((part) => part.arabic).join(" "), segmentText(arabic, "ar").join(" "));
  assert.equal(aligned.segments.map((part) => part.translation).join(" "), segmentText(translation.replace(/^5\.\s*/, ""), "id").join(" "));
  assert.ok(aligned.segments.every((part) => part.arabic && part.translation));
});

test("dialog Arab tetap berpasangan dengan topik terjemahannya", () => {
  const arabic = "حديث أبي هريرة قال كان النبي بارزًا للناس فأتاه رجل فقال: ما الإيمان قال: الإيمان أن تؤمن بالله وملائكته قال: ما الإسلام قال: الإسلام أن تعبد الله وتقيم الصلاة قال: ما الإحسان قال: أن تعبد الله كأنك تراه";
  const translation = "5. Abu Hurairah berkata: Seorang bertanya: Apakah iman? Jawab Nabi ﷺ: Iman ialah percaya kepada Allah dan malaikat-Nya. Lalu ditanya: Apakah Islam? Jawab Nabi ﷺ: Islam ialah menyembah Allah dan mendirikan salat. Lalu bertanya: Apakah Ihsan? Jawab Nabi ﷺ: Menyembah Allah seakan-akan melihat-Nya.";
  const aligned = alignBilingual(arabic, translation);
  const islam = aligned.segments.find((part) => part.arabic.includes("ما الإسلام"));
  const ihsan = aligned.segments.find((part) => part.arabic.includes("ما الإحسان"));
  assert.match(islam.translation, /Apakah Islam/u);
  assert.doesNotMatch(islam.translation, /Apakah Ihsan/u);
  assert.match(ihsan.translation, /Apakah Ihsan/u);
});

test("hasil build memuat seluruh kitab dan baris sumber", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const data = context.window.AL_LULU_DATA;
  assert.equal(data.chapters.length, 56);
  assert.equal(data.stats.sourceRows, 2875);
  assert.equal(data.stats.excludedRows, 2);
  assert.equal(data.stats.parsedEntries + data.stats.excludedRows, data.stats.sourceRows);
  assert.ok(data.stats.hadith > 1800);
  assert.ok(data.stats.sections > 900);
  const entries = data.chapters.flatMap((chapter) => chapter.entries);
  assert.ok(entries.some((entry) => entry.translation?.includes("ﷺ")));
  assert.ok(entries.every((entry) => !entry.arabic?.includes("ﷺ")));
  assert.ok(entries.every((entry) => !/\b(?:saw|s\.a\.w)\.?/iu.test(entry.translation || "")));
  const pdfEntries = entries.filter((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf");
  assert.equal(pdfEntries.length, data.stats.pdfTranslations);
  assert.ok(pdfEntries.length >= 600);
  assert.ok(pdfEntries.every((entry) => entry.originalTranslation));
});

test("Kitab Mushala memakai 100 terjemahan PDF dengan nomor berurutan", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const chapter = context.window.AL_LULU_DATA.chapters.find((item) => item.id === "006");
  const hadith = chapter.entries.filter((entry) => entry.kind === "hadith");
  assert.deepEqual(Array.from(hadith, (entry) => entry.number), Array.from({ length: 100 }, (_, index) => index + 298));
  assert.ok(hadith.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
  assert.match(hadith.find((entry) => entry.number === 299).translation, /^Jabir bin Abdullah berkata/u);
  assert.match(hadith.find((entry) => entry.number === 299).arabic, /جَابِرِ بْنِ عَبْدِ اللهِ رضي الله عنه/u);
  assert.match(hadith.find((entry) => entry.number === 301).arabic, /أَنَسٍ رضي الله عنه قَالَ/u);
  assert.match(hadith.find((entry) => entry.number === 303).translation, /kemudian dirubah/u);
  assert.match(hadith.find((entry) => entry.number === 304).translation, /shalat Shubuh di Quba'/u);
  assert.match(hadith.find((entry) => entry.number === 313).translation, /Aku beruluk salam/u);
  assert.match(hadith.find((entry) => entry.number === 340).translation, /Atha' bin Yasar pernah bertanya kepada Zaid bin Tsabit r\.a\. \(tentang sujud tilawah\)/u);
  assert.match(hadith.find((entry) => entry.number === 345).translation, /siksa kubur dan aku berlindung/u);
  assert.match(hadith.find((entry) => entry.number === 348).translation, /subhanallah, alhamdulillah, dan Allahu Akbar/u);
  assert.match(hadith.find((entry) => entry.number === 352).translation, /lalu keluarlah Rasulullah/u);
  assert.match(hadith.find((entry) => entry.number === 365).translation, /shalat Al-Wustha hingga matahari terbenam/u);
  assert.match(hadith.find((entry) => entry.number === 367).translation, /malaikat \(penjaga\) malam dan malaikat \(penjaga\) siang/u);
  assert.match(hadith.find((entry) => entry.number === 368).arabic, /جَرِيرِ بْنِ عَبْدِ اللهِ رضي الله عنه/u);
  assert.match(hadith.find((entry) => entry.number === 375).translation, /Tibalah \(kesempatan\) aku dan shahabat-sahabatku bersama dengan Nabi/u);
  assert.match(hadith.find((entry) => entry.number === 382).translation, /meriwayatkan/u);
  assert.match(hadith.find((entry) => entry.number === 396).translation, /keluar \(dari tenda\) lalu menunaikan/u);
  assert.match(hadith.find((entry) => entry.number === 310).arabic, /مُصْعَبُ ابْنُ سَعْدٍ رضي الله عنه:/u);
  assert.match(hadith.find((entry) => entry.number === 316).arabic, /أَبُو حَازِمِ بْنِ دِينَارٍ رضي الله عنه:/u);
  assert.ok(hadith.every((entry) => !/ï·º|\$§|\bjg\b|\bjgj\b|\bNabi M\b|\bNabi \^|Rasulullah \^|[{}<>\\]/u.test(entry.translation)));
});

test("hadis 304 sampai 400 cocok dengan blok terjemahan PDF", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const entries = context.window.AL_LULU_DATA.chapters
    .flatMap((chapter) => chapter.entries)
    .filter((entry) => entry.kind === "hadith");
  const byNumber = new Map(entries.map((entry) => [entry.number, entry]));
  const requested = Array.from({ length: 97 }, (_, index) => byNumber.get(index + 304));

  assert.ok(requested.every(Boolean));
  assert.ok(requested.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
  assert.ok(requested.every((entry) => /\(HR\. Bukhari,/u.test(entry.translation)));
  assert.ok(requested.every((entry) => !/\b(?:dmiadkirainkaann|kedaanduduk|bersujudtah|saiah|Kftab|Umarterbangun)\b|[{}<>\\^$]/u.test(entry.translation)));
  assert.match(byNumber.get(326).translation, /pakaian yang bergambar/u);
  assert.match(byNumber.get(337).translation, /Dzul-yadain/u);
  assert.match(byNumber.get(356).translation, /cahaya matahari/u);
  assert.match(byNumber.get(367).translation, /Para malaikat \(penjaga\) malam/u);
  assert.match(byNumber.get(370).translation, /^Salamah berkata/u);
  assert.match(byNumber.get(394).translation, /qunut sebelum rukuk/u);
  assert.match(byNumber.get(399).translation, /shalat sunah dalam safarnya/u);
});

test("Kitab Musafir memiliki 87 nomor utuh dan batas narasi yang benar", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const hadith = context.window.AL_LULU_DATA.chapters.find((chapter) => chapter.id === "007")
    .entries.filter((entry) => entry.kind === "hadith");
  assert.deepEqual(Array.from(hadith, (entry) => entry.number), Array.from({ length: 87 }, (_, index) => index + 398));
  assert.ok(hadith.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
  assert.ok(hadith.every((entry) => /\(HR\. Bukhari,/u.test(entry.translation)));
  const byNumber = new Map(hadith.map((entry) => [entry.number, entry]));
  assert.match(byNumber.get(423).translation, /Ibnu Umar/u);
  assert.match(byNumber.get(448).translation, /tali/u);
  assert.match(byNumber.get(458).translation, /Al-Bara'/u);
  assert.doesNotMatch(byNumber.get(458).translation, /Mughaf|Fathu Mekah|Al-Fath\b/u);
  assert.doesNotMatch(byNumber.get(462).translation, /belajar padamu/u);
  assert.match(byNumber.get(430).arabic, /السَّحَرُ/u);
  assert.match(byNumber.get(447).arabic, /حُجْرَةً/u);
  assert.match(byNumber.get(457).arabic, /نَاقَتِهِ/u);
});

test("Kitab Al-Jum'ah memuat 20 terjemahan PDF dengan batas dan paragraf yang benar", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const hadith = context.window.AL_LULU_DATA.chapters.find((chapter) => chapter.id === "008")
    .entries.filter((entry) => entry.kind === "hadith");
  assert.deepEqual(Array.from(hadith, (entry) => entry.number), Array.from({ length: 20 }, (_, index) => index + 485));
  assert.ok(hadith.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
  assert.ok(hadith.every((entry) => /\(HR\. Bukhari,/u.test(entry.translation)));
  const byNumber = new Map(hadith.map((entry) => [entry.number, entry]));
  assert.match(byNumber.get(489).translation, /Maka dikatakan kepada mereka/u);
  assert.match(byNumber.get(492).translation, /satu hari di antara tujuh hari/u);
  assert.match(byNumber.get(493).translation, /telur\.\n\nApabila imam/u);
  assert.match(byNumber.get(499).translation, /^Ibnu Umar/u);
  assert.doesNotMatch(byNumber.get(500).translation, /Lanjutan ayat/u);
  assert.match(byNumber.get(504).translation, /shalat Jumat/u);
  assert.ok(hadith.every((entry) => !/hart Dumat|Pumat|5©|2©|Shalat Jum'af|miyak wangi|Alif lam mdm/u.test(entry.translation)));
});
