import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { alignBilingual, build, cleanText, correctTranslation, parseRows, segmentText } from "../tools/build.mjs";
import { buildFawaid } from "../tools/build-fawaid.mjs";
import { buildTauhid } from "../tools/build-tauhid.mjs";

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
  assert.ok(entries.every((entry) => !/\b(?:saw|s\.a\.w)\b\.?/iu.test(entry.translation || "")));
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

test("Kitab Bersuci (003) memuat 34 terjemahan PDF terverifikasi visual dan 7 koreksi Arab", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const hadith = context.window.AL_LULU_DATA.chapters.find((chapter) => chapter.id === "003")
    .entries.filter((entry) => entry.kind === "hadith");
  assert.deepEqual(Array.from(hadith, (entry) => entry.number), Array.from({ length: 34 }, (_, index) => index + 134));
  assert.ok(hadith.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
  assert.ok(hadith.every((entry) => /\(HR\. Bukhari,/u.test(entry.translation)));
  const byNumber = new Map(hadith.map((entry) => [entry.number, entry]));
  assert.match(byNumber.get(135).translation, /^Utsman bin 'Affan meminta diambilkan bejana/u);
  assert.match(byNumber.get(135).translation, /mata kaki tiga kali\.\n\nSetelah itu ia berkata/u);
  assert.match(byNumber.get(139).translation, /^Abdullah bin Amru berkata/u);
  assert.match(byNumber.get(148).translation, /barat\."\n\nAbu Ayyub berkata/u);
  assert.match(byNumber.get(161).translation, /kencing di air yang menggenang/u);
  assert.doesNotMatch(byNumber.get(161).translation, /Arab Badui/u);
  assert.match(byNumber.get(165).translation, /^Aisyah pernah ditanya tentang mani/u);
  assert.match(byNumber.get(138).arabic, /فَلْيَسْتَنْثِرْ ثَلاَثًا/u);
  assert.match(byNumber.get(139).arabic, /نَتَوَضَّأُ/u);
  assert.match(byNumber.get(141).arabic, /آثَارِ\nالْوُضُوءِ/u);
  assert.match(byNumber.get(155).arabic, /جَرِيرِ بْنِ عَبْدِ اللهِ/u);
  assert.match(byNumber.get(166).arabic, /تُصَلِّي فِيهِ/u);
  assert.ok(hadith.every((entry) => !/<8§|nerakal|"llmu"|beiiau|namunterlalu|iantas|Kencing Bay\/|mencud|Nabi jig/u.test(entry.translation)));
});

test("Kitab Haidh (004) memuat 45 terjemahan PDF terverifikasi visual dan 11 koreksi Arab", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const hadith = context.window.AL_LULU_DATA.chapters.find((chapter) => chapter.id === "004")
    .entries.filter((entry) => entry.kind === "hadith");
  assert.deepEqual(Array.from(hadith, (entry) => entry.number), Array.from({ length: 45 }, (_, index) => index + 168));
  assert.ok(hadith.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
  assert.ok(hadith.every((entry) => /\(HR\. Bukhari,/u.test(entry.translation)));
  const byNumber = new Map(hadith.map((entry) => [entry.number, entry]));
  assert.match(byNumber.get(170).translation, /^Ummu Salamah berkata/u);
  assert.match(byNumber.get(180).translation, /^Ummu Salamah meriwayatkan/u);
  assert.match(byNumber.get(185).translation, /^Aisyah pernah ditanya saudaranya sesusuan/u);
  assert.match(byNumber.get(192).translation, /bersama Nabi ﷺ dan beliau/u);
  assert.match(byNumber.get(193).translation, /"Selamat datang, Ummu Hani'\."/u);
  assert.match(byNumber.get(203).translation, /Apakah perlu berkumur setelah minum susu\? \(52\)\)$/u);
  assert.match(byNumber.get(204).translation, /^Abdullah bin Zaid bin Ashim Al-Anshari/u);
  assert.match(byNumber.get(208).translation, /Umar bin Khaththab.*Umar bin Khaththab/u);
  assert.doesNotMatch(byNumber.get(208).translation, /Khatthab/u);
  assert.doesNotMatch(byNumber.get(209).translation, /Tahqiq Muhammad/u);
  assert.match(byNumber.get(185).arabic, /أَخُوهَا مِنَ الرَّضَاعَةِ عَنْ غُسْلِ/u);
  assert.match(byNumber.get(191).arabic, /حديث عَائِشَةَ/u);
  assert.match(byNumber.get(192).arabic, /أَتُجْزِي إِحْدَانَا/u);
  assert.match(byNumber.get(193).arabic, /بِنْتِ أَبِي طَالِبٍ، قَالَتْ:/u);
  assert.match(byNumber.get(195).arabic, /عُرْيَانًا صلى الله عليه وسلم/u);
  assert.match(byNumber.get(202).arabic, /وَلَمْ يَتَوَضَّأْ/u);
  assert.match(byNumber.get(206).arabic, /فَنَامَ رَسُولُ اللهِ\nصلى الله عليه وسلم حَتَّى أَصْبَحَ/u);
  assert.match(byNumber.get(209).arabic, /بْنِ الْحَارِثِ/u);
  assert.ok(hadith.every((entry) => !/jf£|jfe|keluardari|"llmu"|ialu|\$&|gandum i,|\[A\)|3uhaim|3amal|Subhdnallahl/u.test(entry.translation)));
});

test("Kitab As-Shalaah (005) memuat 85 terjemahan PDF terverifikasi visual, 2 perbaikan nomor, dan 19 koreksi Arab", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const hadith = context.window.AL_LULU_DATA.chapters.find((chapter) => chapter.id === "005")
    .entries.filter((entry) => entry.kind === "hadith");
  assert.deepEqual(Array.from(hadith, (entry) => entry.number), Array.from({ length: 85 }, (_, index) => index + 213));
  assert.ok(hadith.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
  assert.ok(hadith.every((entry) => /\(HR\. Bukhari,/u.test(entry.translation)));
  const byNumber = new Map(hadith.map((entry) => [entry.number, entry]));
  assert.match(byNumber.get(222).translation, /^Ubadah bin Shamit meriwayatkan/u);
  assert.match(byNumber.get(227).translation, /^Abdurrahman bin Abi Laila meriwayatkan/u);
  assert.match(byNumber.get(228).translation, /^Abu Humaid As-Sa'idi meriwayatkan/u);
  assert.match(byNumber.get(261).translation, /^Jabir bin Samurah berkata/u);
  assert.match(byNumber.get(264).translation, /^Jubair bin Muth'im berkata/u);
  assert.match(byNumber.get(266).translation, /^Jabir bin Abdullah meriwayatkan bahwa/u);
  assert.match(byNumber.get(280).translation, /Abu Juhaifah/u);
  assert.match(byNumber.get(281).translation, /^Abu Juhaifah berkata/u);
  assert.match(byNumber.get(292).translation, /^Aisyah, istri Nabi ﷺ, berkata/u);
  assert.match(byNumber.get(297).translation, /^Muhammad bin Al-Munkadir berkata.*Mengikatkan pakaian di atas punggung ketika shalat \(4\)\)$/u);
  assert.doesNotMatch(byNumber.get(248).translation, /Ibnu Rajab/u);
  assert.doesNotMatch(byNumber.get(269).translation, /Ulama sepakat/u);
  assert.match(byNumber.get(213).arabic, /أَوَلاَ تَبْعَثُونَ/u);
  assert.match(byNumber.get(226).arabic, /اللهَ هُوَ السَّلاَمُ/u);
  assert.match(byNumber.get(239).arabic, /عَنْ يَسَارِ أَبِي بَكْرٍ/u);
  assert.match(byNumber.get(248).arabic, /سَوُّوا\nصُفُوفَكُمْ/u);
  assert.match(byNumber.get(249).arabic, /أَقِيمُوا الصُّفُوفَ/u);
  assert.match(byNumber.get(275).arabic, /يَتَأَوَّلُ الْقُرْآنَ/u);
  assert.match(byNumber.get(283).arabic, /فَلْيَدْفَعْهُ/u);
  assert.match(byNumber.get(285).arabic, /مُصَلَّى رَسُولِ اللهِ/u);
  assert.ok(hadith.every((entry) => !/Abu Duhaifah|Rasuiullah|Rasuluilah|"Dika|"Dangan|Sujuddi|Saatrukuk|jgjj|§|£|\^\d/u.test(entry.translation)));
});

test("build menolak kitab verified yang kurang entri dan mengganti koreksi Arab lama 006/007 tanpa tabrakan", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "lulu-build-test-"));
  const srcDir = path.join(tmp, "src");
  const outDir = path.join(tmp, "out");
  const verDir = path.join(tmp, "verified");
  fs.mkdirSync(srcDir, { recursive: true });
  fs.mkdirSync(verDir, { recursive: true });

  const toHtmlEntities = (value) => [...value]
    .map((ch) => (ch.codePointAt(0) > 127 ? `&#x${ch.codePointAt(0).toString(16)};` : ch))
    .join("");

  const fileNames = [
    ...Array.from({ length: 40 }, (_, i) => `${String(i + 1).padStart(3, "0")}.htm`),
    "040A.htm",
    ...Array.from({ length: 15 }, (_, i) => `${String(i + 41).padStart(3, "0")}.htm`),
  ];
  const indexHtml = `<html><body><table>${fileNames.map((f, i) => `<tr><td><a href="${f}">Kitab ${i + 1}</a></td></tr>`).join("")}</table></body></html>`;
  fs.writeFileSync(path.join(srcDir, "INDEK.htm"), indexHtml, "ascii");
  for (const f of fileNames) {
    let body = `<tr><td><h2>BAB</h2></td><td><h2>BAB</h2></td></tr>`;
    if (f === "006.htm") {
      body += `<tr><td>299. Contoh teks 299.</td><td>${toHtmlEntities("حديث جَابِرٍ أخرجه البخاري")}</td></tr>`;
    } else if (f === "007.htm") {
      // Simulate raw HTML Arabic for hadith 430 (same phrase patched in legacy musafir-pdf-arabic-corrections.json)
      body += `<tr><td>430. Contoh teks 430.</td><td>${toHtmlEntities("سَقَطَ السِّحْرُ مِنْ آخِرِ اللَّيْلِ أخرجه البخاري")}</td></tr>`;
    } else if (f === "005.htm") {
      body += `<tr><td>228 Contoh tanpa titik.</td><td>${toHtmlEntities("حديث أبي حميد أخرجه البخاري")}</td></tr>`;
    }
    fs.writeFileSync(path.join(srcDir, f), `<html><body><table>${body}</table></body></html>`, "ascii");
  }

  // Case 1: Verified 006 & 007 with their own Arabic patches must cleanly supersede legacy maps without colliding,
  // and 005 number override must resolve unnumbered hadith 228.
  fs.writeFileSync(path.join(verDir, "006-pdf-translations.json"), JSON.stringify({ "299": "Terjemahan baru 299. (HR. Bukhari, Kitab: \"Test\" (1), Bab: Test (1))" }), "utf8");
  fs.writeFileSync(path.join(verDir, "006-pdf-arabic-corrections.json"), JSON.stringify({ "299": [["جَابِرٍ", "جَابِرِ بْنِ عَبْدِ اللهِ"]] }), "utf8");
  fs.writeFileSync(path.join(verDir, "007-pdf-translations.json"), JSON.stringify({ "430": "Terjemahan baru 430. (HR. Bukhari, Kitab: \"Test\" (1), Bab: Test (1))" }), "utf8");
  fs.writeFileSync(path.join(verDir, "007-pdf-arabic-corrections.json"), JSON.stringify({ "430": [["السِّحْرُ", "السَّحَرُ"]] }), "utf8");
  fs.writeFileSync(path.join(verDir, "005-number-overrides.json"), JSON.stringify({ "005.htm:2": 228 }), "utf8");
  fs.writeFileSync(path.join(verDir, "005-pdf-translations.json"), JSON.stringify({ "228": "Terjemahan baru 228. (HR. Bukhari, Kitab: \"Test\" (1), Bab: Test (1))" }), "utf8");

  const res = build(srcDir, outDir, verDir);
  assert.equal(res.stats.chapters, 56);
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(outDir, "data", "content.js"), "utf8"), ctx);
  const h299 = ctx.window.AL_LULU_DATA.chapters.find((c) => c.id === "006").entries.find((e) => e.kind === "hadith");
  assert.equal(h299.arabic, "حديث جَابِرِ بْنِ عَبْدِ اللهِ");
  const h430 = ctx.window.AL_LULU_DATA.chapters.find((c) => c.id === "007").entries.find((e) => e.kind === "hadith");
  assert.equal(h430.arabic, "سَقَطَ السَّحَرُ مِنْ آخِرِ اللَّيْلِ");
  const h228 = ctx.window.AL_LULU_DATA.chapters.find((c) => c.id === "005").entries.find((e) => e.kind === "hadith");
  assert.equal(h228.number, 228);

  // Case 2: Missing hadith key in a verified chapter must throw instead of silently falling back to HTML.
  fs.writeFileSync(path.join(verDir, "005-pdf-translations.json"), JSON.stringify({}), "utf8");
  assert.throws(() => build(srcDir, outDir, verDir), /belum memiliki terjemahan terverifikasi/u);

  fs.rmSync(tmp, { recursive: true, force: true });
});

test("Verifikasi ulang visual Bab 6-8 (006, 007, 008) memperbaiki temuan sitasi, honorifik, dan Arab", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const byChapter = new Map(context.window.AL_LULU_DATA.chapters.map((chapter) => [
    chapter.id,
    new Map(chapter.entries.filter((entry) => entry.kind === "hadith").map((entry) => [entry.number, entry])),
  ]));

  // Bab 6 (006) re-verification catches
  const c006 = byChapter.get("006");
  assert.match(c006.get(306).translation, /\(62\)\)$/u);
  assert.match(c006.get(310).translation, /\(118\)\)$/u);
  assert.match(c006.get(317).arabic, /النَّبِيُّ صلى الله عليه وسلم/u);
  assert.doesNotMatch(c006.get(350).translation, /\/'Maka/u);
  assert.doesNotMatch(c006.get(372).arabic, /فَيَسْأَلُونَ رضي الله عنه/u);
  assert.doesNotMatch(c006.get(385).arabic, /شَكَا إِلَى رضي الله عنها/u);
  assert.match(c006.get(386).arabic, /الْخُمْرَةِ/u);

  // Bab 7 (007) re-verification catches
  const c007 = byChapter.get("007");
  assert.match(c007.get(407).arabic, /حَيْثُ/u);
  assert.doesNotMatch(c007.get(407).arabic, /حَيْتُ/u);
  assert.match(c007.get(477).arabic, /عَلَيَّ/u);

  // Bab 8 (008) re-verification catches
  const c008 = byChapter.get("008");
  assert.match(c008.get(490).arabic, /أَنَّهُ/u);
  assert.match(c008.get(498).translation, /\(35\)\)$/u);
});

test("Bab 9-11 (009, 010, 011) memuat terjemahan PDF terverifikasi visual, perbaikan nomor, dan koreksi Arab", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const chapters = new Map(context.window.AL_LULU_DATA.chapters.map((chapter) => [chapter.id, chapter]));

  // Bab 9 (009): 10 hadis 505-514
  const h009 = chapters.get("009").entries.filter((entry) => entry.kind === "hadith");
  assert.deepEqual(Array.from(h009, (entry) => entry.number), Array.from({ length: 10 }, (_, index) => index + 505));
  assert.ok(h009.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
  assert.ok(h009.every((entry) => /\(HR\. Bukhari,/u.test(entry.translation)));
  const m009 = new Map(h009.map((entry) => [entry.number, entry]));
  assert.match(m009.get(505).arabic, /ثُمَّ يُخْطَبُ/u);
  assert.match(m009.get(505).arabic, /عَلَى ذلِكَ/u);
  assert.match(m009.get(505).arabic, /لَكُنَّ فِدَاءَ/u);
  assert.match(m009.get(510).arabic, /الْمَدِينَةِ/u);
  assert.match(m009.get(512).arabic, /وَعِنْدِي/u);
  assert.match(m009.get(513).arabic, /فَخَرَجَتَا وَكَانَ/u);
  assert.match(m009.get(513).translation, /Abu Bakar/u);

  // Bab 10 (010): 5 hadis 515-519 + override 516 + Arabic 517
  const h010 = chapters.get("010").entries.filter((entry) => entry.kind === "hadith");
  assert.deepEqual(Array.from(h010, (entry) => entry.number), Array.from({ length: 5 }, (_, index) => index + 515));
  assert.ok(h010.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
  assert.ok(h010.every((entry) => /\(HR\. Bukhari,/u.test(entry.translation)));
  const m010 = new Map(h010.map((entry) => [entry.number, entry]));
  assert.match(m010.get(516).translation, /^Anas bin Malik berkata, "Nabi ﷺ tidak pernah mengangkat tangannya/u);
  assert.match(m010.get(517).arabic, /يَجِيءْ/u);

  // Bab 11 (011): 11 hadis 520-530 + no section leak in 525 + Arabic fixes
  const h011 = chapters.get("011").entries.filter((entry) => entry.kind === "hadith");
  assert.deepEqual(Array.from(h011, (entry) => entry.number), Array.from({ length: 11 }, (_, index) => index + 520));
  assert.ok(h011.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
  assert.ok(h011.every((entry) => /\(HR\. Bukhari,/u.test(entry.translation)));
  const m011 = new Map(h011.map((entry) => [entry.number, entry]));
  assert.match(m011.get(520).translation, /^Aisyah menceritakan, "Pernah terjadi/u);
  assert.match(m011.get(520).arabic, /يَزْنِيَ عَبْدُهُ أَوْ تَزْنِيَ أَمَتُهُ/u);
  assert.match(m011.get(523).arabic, /عَائِشَةُ/u);
  assert.match(m011.get(523).arabic, /الرُّكُوعِ الأَوَّلِ/u);
  assert.doesNotMatch(m011.get(525).translation, /PANGGILAN UNTUK SHALAT GERHANA/u);
  assert.match(m011.get(530).arabic, /كَسَفَتِ الشَّمْسُ/u);
  assert.ok(h011.every((entry) => !/Sami'alldhu|Uika|Abbas\?g|febih|shalatlahl|®/u.test(entry.translation)));
});

test("Bab 12 (012, Kitab Janazah) memuat 36 terjemahan PDF, 2 perbaikan nomor, perbaikan tukar 555/556, dan 8 koreksi Arab", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const hadith = context.window.AL_LULU_DATA.chapters.find((chapter) => chapter.id === "012")
    .entries.filter((entry) => entry.kind === "hadith");
  assert.deepEqual(Array.from(hadith, (entry) => entry.number), Array.from({ length: 36 }, (_, index) => index + 531));
  assert.ok(hadith.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
  assert.ok(hadith.every((entry) => /\(HR\. Bukhari,/u.test(entry.translation)));
  const byNumber = new Map(hadith.map((entry) => [entry.number, entry]));
  assert.match(byNumber.get(531).translation, /^Usamah bin Zaid berkata/u);
  assert.match(byNumber.get(531).translation, /Mu'adz bin Jabal/u);
  assert.match(byNumber.get(536).translation, /^Diriwayatkan Abdullah bin Umar dan Umar dan Aisyah/u);
  assert.match(byNumber.get(537).translation, /Terbunuhnya Abu Jahal \(8\)\)$/u);
  assert.doesNotMatch(byNumber.get(542).translation, /Al-Mumtahariah|Fularidh|Tafe\/r/u);
  assert.doesNotMatch(byNumber.get(547).translation, /Tumbuhan dari Hijaz/u);
  assert.match(byNumber.get(555).translation, /membariskan shaf kemudian takbir empat kali/u);
  assert.doesNotMatch(byNumber.get(555).translation, /Mohonlah ampunan/u);
  assert.match(byNumber.get(556).translation, /Mohonlah ampunan buat saudara kalian/u);
  assert.match(byNumber.get(564).translation, /^Jabir bin Abdullah berkata/u);
  assert.match(byNumber.get(566).translation, /^Samurah bin Jundab berkata/u);
  assert.match(byNumber.get(534).arabic, /عُمَرَ بْنِ/u);
  assert.match(byNumber.get(536).arabic, /وَازِرَةٌ/u);
  assert.match(byNumber.get(536).arabic, /أَبِي مُلَيْكَةَ/u);
  assert.match(byNumber.get(544).arabic, /حديث أُمِّ عَطِيَّةَ/u);
  assert.match(byNumber.get(544).arabic, /فَلَمَّا فَرَغْنَا آذَنَّاهُ/u);
  assert.match(byNumber.get(550).arabic, /أَبِي هُرَيْرَةَ/u);
  assert.match(byNumber.get(551).arabic, /حَتَّى يُصَلَّى عَلَيْهَا/u);
  assert.match(byNumber.get(556).arabic, /لأَخِيكُمْ/u);
  assert.match(byNumber.get(562).arabic, /أَوْ تُوضَعَ/u);
  assert.ok(hadith.every((entry) => !/dimakrvhkan|beiiau|Abu 3 ahal|Rdsulullah|kepaianya|Kemudlan|berwama|q\^ath|Rasulullah Hg|mengetahuj|iatidaksedang|Nabi sig|«s|r®|s»/u.test(entry.translation)));
});

test("Bab 13 (013, Kitab Zakat) memuat 85 terjemahan PDF, perbaikan tukar 604/605, 8 override nomor, dan 21 koreksi Arab", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const hadith = context.window.AL_LULU_DATA.chapters.find((chapter) => chapter.id === "013")
    .entries.filter((entry) => entry.kind === "hadith");
  assert.deepEqual(Array.from(hadith, (entry) => entry.number), Array.from({ length: 85 }, (_, index) => index + 567));
  assert.ok(hadith.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
  assert.ok(hadith.every((entry) => /\(HR\. Bukhari,/u.test(entry.translation)));
  const byNumber = new Map(hadith.map((entry) => [entry.number, entry]));
  assert.match(byNumber.get(581).arabic, /أَعْتَقَ غُلاَمًا لَهُ عَنْ دُبُرٍ/u);
  assert.match(byNumber.get(604).arabic, /لاَ تَصُومُ الْمَرْأَةُ/u);
  assert.match(byNumber.get(604).translation, /seorang istri berpuasa ketika suaminya ada/u);
  assert.match(byNumber.get(605).arabic, /إِذَا أَنْفَقَتِ الْمَرْأَةُ مِنْ كَسْبِ زَوْجِهَا/u);
  assert.match(byNumber.get(605).translation, /bersedekah dengan harta hasil usaha suaminya/u);
  assert.match(byNumber.get(614).translation, /^Hakim bin Hizam berkata, "Aku pernah meminta/u);
  assert.match(byNumber.get(616).arabic, /الْمِسْكِينُ الَّذِي لاَ يَجِدُ/u);
  assert.match(byNumber.get(623).arabic, /وَادِيَانِ مِنْ مَالٍ لاَبْتَغَى ثَالِثًا.*جَوْفَ/u);
  assert.match(byNumber.get(625).translation, /berlomba-lomba di dalamnya \(7\)\)$/u);
  assert.doesNotMatch(byNumber.get(632).translation, /Hawazin adalah nama kabilah/u);
  assert.match(byNumber.get(638).arabic, /لَقَدْ شَقِيتُ/u);
  assert.match(byNumber.get(641).arabic, /وَيَنْظُرُ فِي الرِّيشِ/u);
  assert.doesNotMatch(byNumber.get(650).arabic, /\//u);
  assert.ok(hadith.every((entry) => !/3agalah|Dagalah|nerakal|Taisir|Panganlah|Kemarilahl|Rasuiullah|iitnah|berhaia|Aliasberkata|Zataf|tempqt/u.test(entry.translation)));
});

test("Bab 14-15 (014 Puasa & 015 I'tikaf) memperbaiki pergeseran baris 675/676, tukar 718/719, dan koreksi Arab", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const chapters = new Map(context.window.AL_LULU_DATA.chapters.map((chapter) => [chapter.id, chapter]));

  // Bab 14 (014): exact 75 hadis 652-726 after fixing 014.htm:33-36 row rotation
  const c014 = chapters.get("014");
  const h014 = c014.entries.filter((entry) => entry.kind === "hadith");
  assert.deepEqual(Array.from(h014, (entry) => entry.number), Array.from({ length: 75 }, (_, index) => index + 652));
  assert.ok(h014.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
  assert.ok(h014.every((entry) => /\(HR\. Bukhari,/u.test(entry.translation)));
  const r33 = c014.entries.find((entry) => entry.sourceRow === 33);
  const r36 = c014.entries.find((entry) => entry.sourceRow === 36);
  assert.equal(r33.kind, "section");
  assert.match(r33.translation, /MENCIUM ISTERI/u);
  assert.equal(r36.kind, "section");
  assert.match(r36.translation, /SAHNYA PUASA ORANG YANG JUNUB/u);
  const m014 = new Map(h014.map((entry) => [entry.number, entry]));
  assert.match(m014.get(652).arabic, /الشَّيَاطِينُ/u);
  assert.match(m014.get(675).arabic, /لَيُقَبِّلُ بَعْضَ أَزْوَاجِهِ/u);
  assert.match(m014.get(675).translation, /mencium salah seorang dari istri-istrinya/u);
  assert.match(m014.get(676).arabic, /يُقَبِّلُ\nوَيُبَاشِرُ/u);
  assert.doesNotMatch(m014.get(676).translation, /Mubasyarah artinya/u);
  assert.match(m014.get(677).arabic, /بْنِ الْحَارِثِ.*لَتُقَرِّعَنَّ/su);
  assert.match(m014.get(695).arabic, /أَنَّ النَّبِيَّ/u);
  assert.match(m014.get(698).translation, /tidak boleh berpuasa pada dua hari raya/u);
  assert.match(m014.get(699).translation, /Ziyad bin Jubair/u);
  assert.doesNotMatch(m014.get(708).translation, /Ar-Rawaan|Tahqiq/u);
  assert.match(m014.get(718).arabic, /أَنِّي أَسْرُدُ الصَّوْمَ/u);
  assert.match(m014.get(718).translation, /terus-menerus berpuasa dan menjalankan shalat malam/u);
  assert.match(m014.get(719).arabic, /إِنَّكَ لَتَصُومُ الدَّهْرَ/u);
  assert.match(m014.get(719).translation, /Apakah kamu berpuasa dahr/u);
  assert.match(m014.get(724).arabic, /السَّمَاءِ قَزَعَةً/u);
  assert.match(m014.get(725).arabic, /يُمْسِي.*مُمْتَلِئٌ/su);
  assert.ok(h014.every((entry) => !/Uanganlah|Padahai|3abir|menceia|AI-As\/ats|3umat|baiasannya|tiduriah|bereamaku|sekaiipun/u.test(entry.translation)));

  // Bab 15 (015): 4 hadis 727-730
  const h015 = chapters.get("015").entries.filter((entry) => entry.kind === "hadith");
  assert.deepEqual(Array.from(h015, (entry) => entry.number), [727, 728, 729, 730]);
  assert.ok(h015.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
  assert.ok(h015.every((entry) => /\(HR\. Bukhari,/u.test(entry.translation)));
  const m015 = new Map(h015.map((entry) => [entry.number, entry]));
  assert.match(m015.get(728).translation, /sepeninggal beliau\."/u);
  assert.match(m015.get(729).translation, /putri dari Jahsy/u);
  assert.doesNotMatch(m015.get(730).translation, /sarung1/u);
});

test("Bab 16 (016, Kitab Haji) memuat 153 terjemahan PDF (731-883), pemulihan 847, perbaikan tukar 874/875 & 882/883, dan 22 hadis koreksi Arab", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const c016 = context.window.AL_LULU_DATA.chapters.find((chapter) => chapter.id === "016");
  const h016 = c016.entries.filter((entry) => entry.kind === "hadith");
  assert.deepEqual(Array.from(h016, (entry) => entry.number), Array.from({ length: 153 }, (_, index) => index + 731));
  assert.ok(h016.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
  assert.ok(h016.every((entry) => /\(HR\. Bukhari,/u.test(entry.translation)));

  // Stray Kitab Nikah fragment (row 172) must be removed, and hadith 847 restored from PDF p. 498.
  assert.ok(c016.entries.every((entry) => !/غَزَا خَيْبَرَ،\nفَصَلَّيْنَا عِنْدَهَا صَلاَةَ الْغَدَاةِ بِغَلَسٍ/u.test(entry.arabic || "")));

  const m016 = new Map(h016.map((entry) => [entry.number, entry]));
  assert.match(m016.get(734).arabic, /لِأَهْلِ الْمَدِينَةِ.*مِنْ غَيْرِ أَهْلِهِنَّ/su);
  assert.match(m016.get(738).arabic, /أَنْ أَصْبُغَ بِهَا/u);
  assert.match(m016.get(744).arabic, /وَهُوَ قَائِلٌ السُّقْيَا/u);
  assert.match(m016.get(750).arabic, /قَالَ كَعْبٌ: فَنَزَلَتْ فِيَّ/u);
  assert.match(m016.get(755).arabic, /وَأَمَّا الَّذِينَ/u);
  assert.match(m016.get(758).arabic, /لِأَصْحَابِهِ.*فَلَمْ تَكُنْ لَهُمْ عُمْرَةٌ/su);
  assert.match(m016.get(761).arabic, /مِنَ النِّسَاءِ.*وَيَقُولُ جَابِرٌ/su);
  assert.match(m016.get(764).translation, /Dahulu Al-Humus/u);
  assert.match(m016.get(768).translation, /manasik haji/u);
  assert.match(m016.get(772).arabic, /وَلَمْ يَزِدْ عَلَى ذلِكَ/u);
  assert.match(m016.get(776).arabic, /وَفُلاَنٌ وَفُلاَنٌ/u);
  assert.match(m016.get(789).arabic, /حديث عَائِشَةَ/u);
  assert.match(m016.get(792).arabic, /يَنْزِلُ بِذِي طُوًى/u);
  assert.match(m016.get(799).arabic, /يُقَبِّلُكَ/u);
  assert.match(m016.get(803).arabic, /مِنْ أَهْلِ الْعِلْمِ.*مِمَّنْ كَانَ/su);
  assert.match(m016.get(804).arabic, /لِأَنَسِ.*لِأَنَّهَا.*الْجَاهِلِيَّةِ/su);
  assert.match(m016.get(811).arabic, /بِغَيْرِ مِيقَاتِهَا/u);
  assert.match(m016.get(813).arabic, /لَيْلَةَ جَمْعٍ/u);
  assert.match(m016.get(833).translation, /^Abu Hurairah meriwayatkan/u);
  assert.match(m016.get(843).arabic, /لِيُدْخِلُوا مَنْ شَاءُوا/u);
  assert.match(m016.get(847).arabic, /لاَ تُسَافِرُ الْمَرْأَةُ ثَلاَثًا إِلاَّ مَعَ ذِي مَحْرَمٍ/u);
  assert.match(m016.get(847).translation, /^Ibnu Umar meriwayatkan dari Nabi ﷺ.*tiga hari, kecuali bersama mahramnya/u);
  assert.match(m016.get(851).translation, /^Abdullah bin Umar meriwayatkan bahwa apabila Rasulullah ﷺ kembali/u);
  assert.match(m016.get(852).translation, /^Abdullah bin Umar meriwayatkan, bahwa Rasulullah ﷺ menambatkan/u);
  assert.match(m016.get(857).arabic, /لِأَنَّهُمَا كَانَا مُسْلِمَيْنِ/u);
  assert.match(m016.get(859).arabic, /لِأَحَدٍ قَبْلِى/u);
  assert.match(m016.get(861).arabic, /اكْتُبُوا لِأَبِي\nشَاهٍ/u);
  assert.match(m016.get(862).translation, /^Anas bin Malik meriwayatkan/u);
  assert.match(m016.get(865).arabic, /قُلْتُ\nلِأَنَسٍ/u);
  assert.match(m016.get(874).arabic, /حديث زَيْدِ بْنِ ثَابِتٍ/u);
  assert.match(m016.get(874).translation, /^Zaid bin Tsabit meriwayatkan/u);
  assert.match(m016.get(875).arabic, /حديث سَعْدِ بْنِ أَبِي وَقَّاصٍ/u);
  assert.match(m016.get(875).translation, /^Sa'ad bin Abi Waqqash berkata/u);
  assert.match(m016.get(876).translation, /^Sufyan bin Abi Zuhair berkata/u);
  assert.match(m016.get(882).arabic, /لاَ تُشَدُّ الرِّحَالُ/u);
  assert.match(m016.get(882).translation, /^Abu Hurairah meriwayatkan dari Nabi ﷺ.*tiga masjid/u);
  assert.match(m016.get(883).arabic, /يَأْتِي\nقُبَاءً رَاكِبًا وَمَاشِيًا/u);
  assert.match(m016.get(883).translation, /^Ibnu Umar berkata, "Nabi ﷺ pernah mengunjungi Masjid Quba'/u);

  const s216 = c016.entries.find((entry) => entry.sourceRow === 216);
  const s218 = c016.entries.find((entry) => entry.sourceRow === 218);
  const s229 = c016.entries.find((entry) => entry.sourceRow === 229);
  const s231 = c016.entries.find((entry) => entry.sourceRow === 231);
  assert.match(s216.translation, /SIAPA YANG NIAT JAHAT/u);
  assert.match(s218.translation, /ANJURAN SUPAYA KEMBALI/u);
  assert.match(s229.translation, /JANGAN DIKERAHKAN KENDARAAN/u);
  assert.match(s231.translation, /KELEBIHAN MASJID QUBAA/u);

  assert.ok(h016.every((entry) => !/[§£$®©^\\{}<>]|\b(?:saw|s\.a\.w)\b\.?|waras1|Tan'im11|Abwa'10|Jamal9|Al-Humus12|Bathn Al-Masil20/iu.test(entry.translation)));
});

test("Bab 17-21 (017 Nikah s.d. 021 Memerdekakan Budak) memuat 81 terjemahan PDF (884-964), pemulihan Arab 900, perbaikan tukar bab 017/018, dan koreksi Arab", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const chapters = new Map(context.window.AL_LULU_DATA.chapters.map((chapter) => [chapter.id, chapter]));

  const ranges = [
    ["017", 884, 915],
    ["018", 916, 935],
    ["019", 936, 951],
    ["020", 952, 957],
    ["021", 958, 964],
  ];
  const byNumber = new Map();
  for (const [id, start, end] of ranges) {
    const ch = chapters.get(id);
    const hadith = ch.entries.filter((entry) => entry.kind === "hadith");
    assert.deepEqual(
      Array.from(hadith, (entry) => entry.number),
      Array.from({ length: end - start + 1 }, (_, index) => start + index),
    );
    assert.ok(hadith.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
    assert.ok(hadith.every((entry) => /\(HR\. Bukhari,/u.test(entry.translation)));
    assert.ok(hadith.every((entry) => !/[§£$®©^\\{}<>%]|\b(?:saw|s\.a\.w)\b\.?|\b(?:Dubair|Dahsy|Kamudian|Chassan|Rasuluilah|diriwaayatkan|meriwayatkqn|laki-laici|TauhicT|Perbudakari|Pekertii|menundukkkan|Persaksiaan)\b/iu.test(entry.translation)));
    hadith.forEach((entry) => byNumber.set(entry.number, entry));
  }

  // 017: section heading swap (rows 10 & 12), overrides (884, 885, 906), and H900 full Arabic restoration
  const c017 = chapters.get("017");
  assert.match(c017.entries.find((e) => e.sourceRow === 10).translation, /ORANG YANG IHRAM/u);
  assert.match(c017.entries.find((e) => e.sourceRow === 12).translation, /HARAM MEMINANG/u);
  assert.match(byNumber.get(884).translation, /^Hadits Ibnu Mas'ud\./u);
  assert.match(byNumber.get(885).translation, /^Anas bin Malik berkata/u);
  assert.match(byNumber.get(900).arabic, /^حديث أَنَسٍ أَنَّ رَسُولَ اللهِ صلى الله عليه وسلم، غَزَا خَيْبَرَ.*فِي زُقَاقِ خَيْبَرَ.*فَقَالَ لَهُ ثَابِتٌ:/su);
  assert.match(byNumber.get(901).arabic, /ثُمَّ أَعْتَقَهَا/u);
  assert.match(byNumber.get(906).translation, /^Abdullah bin Umar meriwayatkan/u);
  assert.match(byNumber.get(908).arabic, /وَأَبُو بَكْرٍ جَالِسٌ.*يَا أَبَا بَكْرٍ/su);

  // 018: section heading swap (rows 19 & 21), Arabic fixes (916, 928), and footnote strip (927)
  const c018 = chapters.get("018");
  assert.match(c018.entries.find((e) => e.sourceRow === 19).translation, /PEMBAGIAN BERMALAM/u);
  assert.match(c018.entries.find((e) => e.sourceRow === 21).translation, /BOLEH MEMBERIKAN BAGIAN/u);
  assert.match(byNumber.get(916).arabic, /يَسْتَأْذِنُ فِي بَيْتِ حَفْصَةَ/u);
  assert.doesNotMatch(byNumber.get(927).translation, /tidak\."1/u);
  assert.match(byNumber.get(928).arabic, /لِأَرْبَعٍ:/u);

  // 019: override 943 and Arabic fixes (941, 944, 945, 950)
  assert.match(byNumber.get(941).arabic, /يَأْمُرَانِي.*قُلْ لِأَزْوَاجِكَ/su);
  assert.match(byNumber.get(943).translation, /^Aisyah berkata, "Rasulullah ﷺ pernah memberikan pilihan/u);
  assert.match(byNumber.get(944).arabic, /فِي الْجَاهِلِيَّةِ.*دَخَلْتُ عَلَى أُمِّ سَلَمَةَ/su);
  assert.match(byNumber.get(945).arabic, /اللَّتَانِ.*فَجِئْتُ فَقُلْتُ.*آيَةَ التَّخْيِيرِ/su);
  assert.match(byNumber.get(950).arabic, /وَزَيْنَبَ ابْنَةِ.*مِنْ حَاجَةٍ.*فِي الْجَاهِلِيَّةِ/su);

  // 020: override 954 and clean H955/H956
  assert.match(byNumber.get(954).translation, /^Ibnu Umar meriwayatkan bahwa Nabi ﷺ menyumpah li'an/u);
  assert.match(byNumber.get(955).translation, /dikatai Rasulullah ﷺ 'Sekiranya/u);
  assert.match(byNumber.get(956).translation, /Ucapan itu pun sampai terdengar/u);

  // 021: Arabic fixes (960, 964)
  assert.match(byNumber.get(960).arabic, /لِأَهْلِهَا.*فِي كِتَابِ اللهِ/su);
  assert.match(byNumber.get(964).arabic, /اسْتَنْقَذَ اللهُ/u);
});

test("honorifik-saw tidak merusak kata berawalan saw- dan splitArabicSource mengenali اخرجه tanpa hamzah", () => {
  assert.equal(
    correctTranslation("Nabi saw. menyewa sawah, makan sawiq, berkulit sawo matang, sebiji sawi.").text,
    "Nabi ﷺ menyewa sawah, makan sawiq, berkulit sawo matang, sebiji sawi.",
  );
  const parsed = parseRows(
    `<table><tr><td>1089. Teks.</td><td>حديث يعلى اخرجه البخاري في: 37 كتاب الإجارة</td></tr></table>`,
    "029.htm",
  );
  assert.equal(parsed.entries[0].arabic, "حديث يعلى");
  assert.equal(parsed.entries[0].sourceCitation, "اخرجه البخاري في: 37 كتاب الإجارة");
});

test("Bab 22-32 (022 Jual Beli s.d. 032 Al-Luqathah) memuat 164 terjemahan PDF (965-1128), perbaikan tukar/override, dan koreksi Arab", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const chapters = new Map(context.window.AL_LULU_DATA.chapters.map((chapter) => [chapter.id, chapter]));

  const ranges = [
    ["022", 965, 998],
    ["023", 999, 1040],
    ["024", 1041, 1044],
    ["025", 1045, 1051],
    ["026", 1052, 1060],
    ["027", 1061, 1065],
    ["028", 1066, 1084],
    ["029", 1085, 1096],
    ["030", 1097, 1112],
    ["031", 1113, 1122],
    ["032", 1123, 1128],
  ];
  const byNumber = new Map();
  for (const [id, start, end] of ranges) {
    const ch = chapters.get(id);
    const hadith = ch.entries.filter((entry) => entry.kind === "hadith");
    assert.deepEqual(
      Array.from(hadith, (entry) => entry.number),
      Array.from({ length: end - start + 1 }, (_, index) => start + index),
    );
    assert.ok(hadith.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
    assert.ok(hadith.every((entry) => /\(HR\. Bukhari,/u.test(entry.translation)));
    assert.ok(hadith.every((entry) => !/[§£$®©^\\{}<>|*%]|\b(?:saw|s\.a\.w)\b\.?|\b(?:Dabir|3abir|Uabir|Dangan|3ual|3ika|Duhani|Dumadah|3angan|Rasululiah|mekanan|miiik|hasii|bersabada|sempumanya|dahuiu|betiau|Biia|ambiilah)\b/iu.test(entry.translation)));
    hadith.forEach((entry) => byNumber.set(entry.number, entry));
  }

  // 022: section heading fixes, overrides 981/982/983, sawah preserved, Arabic fixes
  const c022 = chapters.get("022");
  assert.match(c022.entries.find((e) => e.sourceRow === 23).translation, /SUPAYA BENAR-BENAR/u);
  assert.match(c022.entries.find((e) => e.sourceRow === 25).translation, /ORANG YANG BIASA/u);
  assert.match(c022.entries.find((e) => e.sourceRow === 40).translation, /LARANGAN MUHAQALAH/u);
  assert.match(c022.entries.find((e) => e.sourceRow === 42).translation, /MENYEWAKAN TANAH \(SAWAH/u);
  assert.match(byNumber.get(974).arabic, /مَالِكٍ/u);
  assert.match(byNumber.get(981).translation, /Tidak ada penipuan/u);
  assert.match(byNumber.get(982).translation, /buah-buahan hingga buah itu terlihat bagus/u);
  assert.match(byNumber.get(983).translation, /'arâya\."/u);
  assert.match(byNumber.get(990).arabic, /بِكَيْلِ طَعَامٍ،/u);
  assert.match(byNumber.get(996).translation, /menyewakan sawah ladangnya/u);
  assert.match(byNumber.get(997).arabic, /أَزْرِعُوهَا\s+أَوْ/u);

  // 023: rows 11-14 swap (1005/1006 + headings), overrides 1004/1008, Arabic fixes
  const c023 = chapters.get("023");
  assert.match(c023.entries.find((e) => e.sourceRow === 11).translation, /PAILIT/u);
  assert.match(c023.entries.find((e) => e.sourceRow === 13).translation, /MEMBERI TEMPO/u);
  assert.match(byNumber.get(999).arabic, /ثَمَانُونَ وَسْقَ تَمْرٍ، وَعِشْرُونَ وَسْقَ/u);
  assert.match(byNumber.get(1004).translation, /^Ka'ab bin Malik meriwayatkan/u);
  assert.match(byNumber.get(1005).translation, /^Abu Hurairah berkata/u);
  assert.match(byNumber.get(1006).translation, /^Hudzaifah berkata/u);
  assert.match(byNumber.get(1008).translation, /menunda pembayaran utang/u);
  assert.match(byNumber.get(1025).arabic, /بِبَيْعٍ آخَرَ/u);
  assert.match(byNumber.get(1027).arabic, /فَإِنَّ ابْنَ عَبَّاسٍ/u);
  assert.match(byNumber.get(1028).arabic, /وَبَيْنَهُمَا/u);
  assert.match(byNumber.get(1029).arabic, /فَدَعَا لَهُ/u);
  assert.match(byNumber.get(1030).arabic, /نَاضِحٍ لَنَا/u);
  assert.match(byNumber.get(1038).arabic, /فِي حَقٍّ،/u);
  assert.match(byNumber.get(1039).arabic, /اجْتَنِبِ الأَرْضَ/u);

  // 024-028: section fix 024, swap 028 (1072/1073), overrides, Arabic fixes
  const c024 = chapters.get("024");
  assert.match(c024.entries.find((e) => e.sourceRow === 5).translation, /KALALAH/u);
  assert.match(c024.entries.find((e) => e.sourceRow === 7).translation, /AHLI WARISNYA/u);
  assert.match(byNumber.get(1044).arabic, /فَعَلَيَّ/u);
  assert.match(byNumber.get(1049).arabic, /قَالَ: سَمِعْتُ/u);
  assert.match(byNumber.get(1052).arabic, /امْرِئٍ/u);
  assert.match(byNumber.get(1056).arabic, /فَمَا تَأْمُرُ بِهِ/u);
  assert.match(byNumber.get(1062).translation, /melarang nazar/u);
  assert.match(byNumber.get(1066).arabic, /مُنْذُ/u);
  assert.match(byNumber.get(1068).arabic, /وَاللاَّتِ/u);
  assert.match(byNumber.get(1070).arabic, /يَأْكُلُ/u);
  assert.match(byNumber.get(1072).translation, /seratus orang istri/u);
  assert.match(byNumber.get(1073).translation, /70 orang istriku/u);
  assert.match(byNumber.get(1077).translation, /^Ma'rur berkata/u);
  assert.match(byNumber.get(1080).arabic, /قَالَ رَسُولُ اللهِ/u);
  assert.match(byNumber.get(1081).translation, /Sebaik-baik budak/u);

  // 029-032: splitArabicSource on 1089, override 1100, Arabic fixes
  assert.match(byNumber.get(1085).arabic, /عَنْ بُشَيْرِ بْنِ يَسَارٍ.*أَوْ قَالَ/su);
  assert.match(byNumber.get(1086).arabic, /^حَدِيثُ أَنَسٍ/u);
  assert.doesNotMatch(byNumber.get(1089).arabic, /اخرجه/u);
  assert.match(byNumber.get(1089).sourceCitation, /^اخرجه\s+البخاري/u);
  assert.match(byNumber.get(1091).arabic, /امْرِئٍ/u);
  assert.match(byNumber.get(1092).arabic, /لاَ تُقْتَلُ/u);
  assert.match(byNumber.get(1100).translation, /suku Makhzum/u);
  assert.match(byNumber.get(1103).arabic, /الْمِائَةُ وَالْخَادِمُ/u);
  assert.match(byNumber.get(1109).arabic, /لِأُقِيمَ/u);
  assert.match(byNumber.get(1111).arabic, /تَأْتُوا/u);
  assert.match(byNumber.get(1113).arabic, /رَسُولُ اللهِ/u);
  assert.match(byNumber.get(1116).arabic, /لاَ أَرَاهُ/u);
  assert.match(byNumber.get(1125).arabic, /امْرِئٍ/u);
  assert.match(byNumber.get(1126).arabic, /وَمَا جَائِزَتُهُ/u);

  // Also ensure previously corrupted sawiq (900) and sawo (955) are restored
  const c017 = chapters.get("017").entries.find((e) => e.kind === "hadith" && e.number === 900);
  const c020 = chapters.get("020").entries.find((e) => e.kind === "hadith" && e.number === 955);
  assert.match(c017.translation, /\bsawiq\b/u);
  assert.match(c020.translation, /\bsawo matang\b/u);
});

test("Bab 33-37 (033 Jihad s.d. 037 Minuman) memuat 208 terjemahan PDF (1129-1336), perbaikan tukar 034, override, dan koreksi Arab", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const chapters = new Map(context.window.AL_LULU_DATA.chapters.map((chapter) => [chapter.id, chapter]));

  const ranges = [
    ["033", 1129, 1192],
    ["034", 1193, 1253],
    ["035", 1254, 1279],
    ["036", 1280, 1291],
    ["037", 1292, 1336],
  ];
  const byNumber = new Map();
  for (const [id, start, end] of ranges) {
    const ch = chapters.get(id);
    const hadith = ch.entries.filter((entry) => entry.kind === "hadith");
    assert.deepEqual(
      Array.from(hadith, (entry) => entry.number),
      Array.from({ length: end - start + 1 }, (_, index) => start + index),
    );
    assert.ok(hadith.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
    assert.ok(hadith.every((entry) => /\n\n\(HR\. Bukhari,/u.test(entry.translation)));
    assert.ok(hadith.every((entry) => !/[§£$®©^\\{}<>%*]|\b(?:saw|s\.a\.w|jjg|ig)\b\.?/iu.test(entry.translation)));
    hadith.forEach((entry) => byNumber.set(entry.number, entry));
  }

  // 033: overrides (1141, 1145, 1151, 1180, 1187), clean 1176, Arabic fixes
  assert.match(byNumber.get(1137).arabic, /لاَ تَمَنَّوْا/u);
  assert.match(byNumber.get(1149).arabic, /عَلَيْهَا/u);
  assert.match(byNumber.get(1149).arabic, /وَعُذْرَهُ/u);
  assert.match(byNumber.get(1150).arabic, /وَصَدَقَتِهِ\nبِالْمَدِينَةِ/u);
  assert.match(byNumber.get(1164).arabic, /مِنْ قَيْسٍ/u);
  assert.match(byNumber.get(1165).arabic, /عَمْرٍو/u);
  assert.match(byNumber.get(1176).translation, /^Usamah bin Zaid menceritakan bahwa Nabi ﷺ mengendarai keledai/u);
  assert.ok(byNumber.get(1176).translation.length < 3500);
  assert.match(byNumber.get(1181).arabic, /لاَقَيْنَا وَأَلْقِيَنْ/u);
  assert.match(byNumber.get(1182).arabic, /لاَقَيْنَا إِنَّ/u);

  // 034: rows 91/93 & 92/94 swap (1251/1252), overrides (1193, 1213, 1245, 1249, 1250), Arabic fixes
  const c034 = chapters.get("034");
  assert.match(c034.entries.find((e) => e.sourceRow === 91).translation, /BEPERGIAN ITU SEBAGIAN DARIPADA SIKSA/u);
  assert.match(c034.entries.find((e) => e.sourceRow === 93).translation, /MAKRUH MENGETUK KELUARGANYA/u);
  assert.match(byNumber.get(1220).arabic, /لَنْ يَتِرَكَ/u);
  assert.match(byNumber.get(1221).arabic, /بِالْكَلاَمِ/u);
  assert.match(byNumber.get(1245).arabic, /لاِمْرِئٍ/u);
  assert.match(byNumber.get(1249).translation, /^Al-Mughirah bin Syu'bah/u);
  assert.match(byNumber.get(1250).translation, /^Mu'awiyah berkata/u);
  assert.match(byNumber.get(1251).arabic, /السَّفَرُ قِطْعَةٌ/u);
  assert.match(byNumber.get(1251).translation, /^Abu Hurairah meriwayatkan.*Bepergian \(safar\)/u);
  assert.match(byNumber.get(1252).arabic, /لاَ\s+يَطْرُقُ أَهْلَهُ/u);
  assert.match(byNumber.get(1252).translation, /^Anas berkata, "Nabi ﷺ tidak pernah pulang/u);

  // 035-037: overrides (035), Arabic fix (1286), clean 1306/1332
  assert.match(byNumber.get(1256).translation, /^Adi bin Hatim berkata/u);
  assert.match(byNumber.get(1279).translation, /^Hadits Ibnu Umar dari Sa'id bin Jubair/u);
  assert.match(byNumber.get(1286).arabic, /بِالْقُدُورِ/u);
  assert.match(byNumber.get(1306).translation, /'Ia adalah Rasulullah ﷺ/u);
  assert.match(byNumber.get(1332).translation, /^Dari Abdurrahman bin Abu Bakar, bahwa para Ashhabush Shuffah/u);
});

test("Bab 38-43 (038 Pakaian s.d. 043 Mimpi) memuat 131 terjemahan PDF (1337-1467), perbaikan tukar 039, override, dan koreksi Arab 1455", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const chapters = new Map(context.window.AL_LULU_DATA.chapters.map((chapter) => [chapter.id, chapter]));

  const ranges = [
    ["038", 1337, 1379],
    ["039", 1380, 1395],
    ["040", 1396, 1410],
    ["040a", 1411, 1448],
    ["041", 1449, 1453],
    ["042", 1454, 1455],
    ["043", 1456, 1467],
  ];
  const byNumber = new Map();
  for (const [id, start, end] of ranges) {
    const ch = chapters.get(id);
    const hadith = ch.entries.filter((entry) => entry.kind === "hadith");
    assert.deepEqual(
      Array.from(hadith, (entry) => entry.number),
      Array.from({ length: end - start + 1 }, (_, index) => start + index),
    );
    assert.ok(hadith.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
    assert.ok(hadith.every((entry) => /\n\n\(HR\.? Bukhari/u.test(entry.translation)));
    assert.ok(hadith.every((entry) => !/[§£$®©^\\{}<>%*]|\b(?:saw|s\.a\.w|jjg|ig)\b\.?/iu.test(entry.translation)));
    hadith.forEach((entry) => byNumber.set(entry.number, entry));
  }

  // 038: overrides (1347, 1366, 1367), clean âmîn
  assert.match(byNumber.get(1347).translation, /^Hadits Aisyah dari Abu Burdah/u);
  assert.match(byNumber.get(1363).translation, /"âmîn"/u);
  assert.match(byNumber.get(1366).translation, /^Aisyah Ummul Mukminin mengabarkan/u);
  assert.match(byNumber.get(1367).translation, /^Abdullah bin Umar meriwayatkan/u);

  // 039: rows 6/8 & 7/9 swap (1384/1385) + override 1390
  const c039 = chapters.get("039");
  assert.match(c039.entries.find((e) => e.sourceRow === 6).translation, /SUNNAT MENGGANTI NAMA YANG JELEK/u);
  assert.match(c039.entries.find((e) => e.sourceRow === 8).translation, /HARAM MEMAKAI NAMA RAJA YANG DI RAJA/u);
  assert.match(byNumber.get(1384).arabic, /زَيْنَبَ كَانَ اسْمُهَا بَرَّةً/u);
  assert.match(byNumber.get(1384).translation, /nama asli Zainab adalah Barrah/u);
  assert.match(byNumber.get(1385).arabic, /أَخْنَعُ\s+الأَسْمَاءِ/u);
  assert.match(byNumber.get(1385).translation, /Malikil Amalak/u);
  assert.match(byNumber.get(1390).translation, /Abu Umair/u);

  // 040-043: clean 1403/1435, Arabic fix 1455 (2 occurrences), clean 1465/1467
  assert.match(byNumber.get(1403).translation, /^Uqbah bin Amir meriwayatkan/u);
  assert.match(byNumber.get(1435).translation, /^Abu Hurairah berkata bahwa sesungguhnya/u);
  assert.match(byNumber.get(1452).translation, /khabutsat nafsî/u);
  assert.equal((byNumber.get(1455).arabic.match(/يَمْتَلِئَ/gu) || []).length, 2);
  assert.doesNotMatch(byNumber.get(1455).arabic, /يَمْتَلِىءَ/u);
  assert.match(byNumber.get(1465).translation, /\n\n\(HR Bukhari dan Muslim\)$/u);
  assert.match(byNumber.get(1467).translation, /ia adalah Ibrahim a\.s\. Sementara itu/u);
});

test("Bab 44-45 (044 Keutamaan s.d. 045 Keutamaan Sahabat) memuat 184 terjemahan PDF (1468-1651), 12 override nomor, dan 2 koreksi Arab (1624, 1646)", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const chapters = new Map(context.window.AL_LULU_DATA.chapters.map((chapter) => [chapter.id, chapter]));

  const ranges = [
    ["044", 1468, 1539],
    ["045", 1540, 1651],
  ];
  const byNumber = new Map();
  for (const [id, start, end] of ranges) {
    const ch = chapters.get(id);
    const hadith = ch.entries.filter((entry) => entry.kind === "hadith");
    assert.deepEqual(
      Array.from(hadith, (entry) => entry.number),
      Array.from({ length: end - start + 1 }, (_, index) => start + index),
    );
    assert.ok(hadith.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
    assert.ok(hadith.every((entry) => /\n\n\(HR\.? Bukhari/u.test(entry.translation)));
    assert.ok(hadith.every((entry) => !/[§£$®©^\\{}<>%*]|\b(?:saw|s\.a\.w|jjg|ig)\b\.?/iu.test(entry.translation)));
    hadith.forEach((entry) => byNumber.set(entry.number, entry));
  }

  // 044: overrides (1501, 1503, 1512, 1515, 1520), short citation 1482, diacritics & honorifics, clean 1539
  assert.match(byNumber.get(1482).translation, /\n\n\(HR Bukhari dan Muslim\)$/u);
  assert.match(byNumber.get(1501).translation, /^Anas bin Malik berkata, "Dalam suatu perjalanan.*Anjasyah/u);
  assert.match(byNumber.get(1503).translation, /sutra dan tidak juga dibaj/u);
  assert.match(byNumber.get(1512).translation, /^Abu Juhaifah berkata, "Aku melihat Nabi ﷺ, dan Al-Hasan/u);
  assert.match(byNumber.get(1515).translation, /meninggal dunia dalam usia 63 tahun/u);
  assert.match(byNumber.get(1517).translation, /Al-Mâhiy.*Al-'Âqib/u);
  assert.match(byNumber.get(1520).translation, /^Az-Zubair berkata, "Sungguh, aku kira ayat ini turun/u);
  assert.match(byNumber.get(1524).translation, /Allah 'Azza wa Jalla\."/u);
  assert.match(byNumber.get(1531).translation, /Bani Mâ'is-Samâ'/u);
  assert.equal(byNumber.get(1539).translation.split("\n\n").length, 10);

  // 045: overrides (1568, 1586, 1594, 1606, 1631, 1644 [typo 1044], 1645), complete 1555/1594/1607, Arabic fixes 1624 & 1646
  assert.match(byNumber.get(1555).translation, /^Hadits Abu Musa Al-Asy'ari meriwayatkan.*sumur Aris/u);
  assert.equal(byNumber.get(1555).translation.split("\n\n").length, 8);
  assert.match(byNumber.get(1568).translation, /^Abu Hurairah Ad-Dausi berkata/u);
  assert.match(byNumber.get(1586).translation, /sekarang aku memilih kekasihku yang tertinggi/u);
  assert.match(byNumber.get(1588).translation, /kelebihan tsarîd atas makanan/u);
  assert.equal(byNumber.get(1590).translation.split("\n\n").length, 15);
  assert.match(byNumber.get(1594).translation, /^Usamah bin Zaid meriwayatkan bahwa Jibril datang kepada Nabi ﷺ/u);
  assert.match(byNumber.get(1606).translation, /^Jabir bin Abdullah berkata, "Pada hari perang Uhud/u);
  assert.match(byNumber.get(1607).translation, /^Ibnu Abbas berkata, "Ketika berita pengutusan Nabi ﷺ sampai kepada Abu Dzar/u);
  assert.match(byNumber.get(1607).translation, /Asyhadu an lâ ilâha illallah wa anna Muhammadar rasûlullah/u);
  assert.match(byNumber.get(1624).arabic, /أَقْرِئِ/u);
  assert.doesNotMatch(byNumber.get(1624).arabic, /أَقْرِىءِ/u);
  assert.match(byNumber.get(1631).translation, /Seorang wanita Anshar datang kepada Nabi/u);
  assert.match(byNumber.get(1644).translation, /Tidak ada perjanjian dalam Islam/u);
  assert.equal((byNumber.get(1645).translation.match(/Nabi ﷺ\?'/gu) || []).length, 3);
  assert.match(byNumber.get(1646).arabic, /يَجِيءُ/u);
  assert.doesNotMatch(byNumber.get(1646).arabic, /يَجِىء/u);
});

test("Bab 46-49 (046 Silaturrahmi s.d. 049 Dzikir/Doa) memuat 94 terjemahan PDF (1652-1745) dan 2 override nomor 046", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const chapters = new Map(context.window.AL_LULU_DATA.chapters.map((chapter) => [chapter.id, chapter]));

  const ranges = [
    ["046", 1652, 1694],
    ["047", 1695, 1704],
    ["048", 1705, 1712],
    ["049", 1713, 1745],
  ];
  const byNumber = new Map();
  for (const [id, start, end] of ranges) {
    const ch = chapters.get(id);
    const hadith = ch.entries.filter((entry) => entry.kind === "hadith");
    assert.deepEqual(
      Array.from(hadith, (entry) => entry.number),
      Array.from({ length: end - start + 1 }, (_, index) => start + index),
    );
    assert.ok(hadith.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
    assert.ok(hadith.every((entry) => /\n\n\(HR\. Bukhari,/u.test(entry.translation)));
    assert.ok(hadith.every((entry) => !/[§£$®©^\\{}<>%*]|\b(?:saw|s\.a\.w|jjg|ig)\b\.?/iu.test(entry.translation)));
    hadith.forEach((entry) => byNumber.set(entry.number, entry));
  }

  // 046: clean 1654/1656/1676/1677/1693/1694
  assert.match(byNumber.get(1654).translation, /Nabi Isa a\.s\./u);
  assert.match(byNumber.get(1656).translation, /^Jubair bin Muth'im meriwayatkan.*memutus hubungan kerabat/u);
  assert.match(byNumber.get(1668).translation, /\(Hûd: 102\)/u);
  assert.match(byNumber.get(1676).translation, /Orang yang kuat itu bukan orang yang jago bergulat/u);
  assert.match(byNumber.get(1677).translation, /أَعُوْذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيْمِ/u);
  assert.match(byNumber.get(1693).translation, /Tanda cinta kepada Allah 'Azza wa Jalla \(96\)\)/u);
  assert.match(byNumber.get(1694).translation, /Tanda cinta kepada Allah 'Azza wa Jalla \(96\)\)/u);

  // 047-049: clean 1695/1702/1711/1722/1744/1745
  assert.equal(byNumber.get(1695).translation.split("\n\n").length, 3);
  assert.doesNotMatch(byNumber.get(1702).translation, /Para ulama sepakat bahwa ta'wil/u);
  assert.doesNotMatch(byNumber.get(1711).translation, /Asy-Syuh ialah/u);
  assert.match(byNumber.get(1722).translation, /Keutamaan mengingat Allah 'Azza wa Jalla \(66\)\)/u);
  assert.match(byNumber.get(1744).translation, /^Usamah bin Zaid meriwayatkan bahwa Nabi ﷺ bersabda, "Tidaklah aku meninggalkan suatu fitnah/u);
  assert.match(byNumber.get(1745).translation, /^Ibnu Umar meriwayatkan dari Nabi ﷺ.*gua di sebuah gunung/u);
  assert.equal(byNumber.get(1745).translation.split("\n\n").length, 5);
});

test("Bab 50-52 (050 Tobat s.d. 052 Penduduk Surga) memuat 83 terjemahan PDF (1746-1828), 8 override nomor, dan koreksi Arab", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const chapters = new Map(context.window.AL_LULU_DATA.chapters.map((chapter) => [chapter.id, chapter]));

  const ranges = [
    ["050", 1746, 1764],
    ["051", 1765, 1796],
    ["052", 1797, 1828],
  ];
  const byNumber = new Map();
  for (const [id, start, end] of ranges) {
    const ch = chapters.get(id);
    const hadith = ch.entries.filter((entry) => entry.kind === "hadith");
    assert.deepEqual(
      Array.from(hadith, (entry) => entry.number),
      Array.from({ length: end - start + 1 }, (_, index) => start + index),
    );
    assert.ok(hadith.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
    assert.ok(hadith.every((entry) => /\n\n\(HR\. Bukhari,/u.test(entry.translation)));
    assert.ok(hadith.every((entry) => !/[§£$®©^\\{}<>%*]|\b(?:saw|s\.a\.w|jjg|ig)\b\.?/iu.test(entry.translation)));
    hadith.forEach((entry) => byNumber.set(entry.number, entry));
  }

  // 050: Ka'ab bin Malik (1762) & Ifki (1763) + Arabic fixes
  assert.ok(byNumber.get(1762).translation.split("\n\n").length >= 15);
  assert.ok(byNumber.get(1763).translation.split("\n\n").length >= 30);
  assert.match(byNumber.get(1763).arabic, /فَوَطِئَ/u);
  assert.match(byNumber.get(1763).arabic, /امْرِئٍ/u);
  assert.doesNotMatch(byNumber.get(1763).arabic, /ىء/u);

  // 051: overrides (1782, 1784, 1785, 1791) + Arabic fix 1771
  assert.match(byNumber.get(1771).arabic, /امْرِئٍ/u);
  assert.doesNotMatch(byNumber.get(1771).arabic, /امْرٍىءٍ/u);
  assert.match(byNumber.get(1782).translation, /^Anas bin Malik berkata, "Abu Jahal/u);
  assert.match(byNumber.get(1784).translation, /^Abdullah bin Mas'ud berkata.*bulan pernah terbelah/u);
  assert.match(byNumber.get(1785).translation, /^Anas bin Malik meriwayatkan.*penduduk Mekah/u);
  assert.match(byNumber.get(1791).translation, /^Ka'ab bin Malik meriwayatkan dari ayahnya/u);

  // 052: overrides (1798, 1800, 1803, 1804) + Arabic fix 1809
  assert.match(byNumber.get(1798).translation, /^Abu Hurairah meriwayatkan.*Aku telah menyediakan/u);
  assert.match(byNumber.get(1800).translation, /^Sahl bin Sa'ad meriwayatkan.*sebuah pohon/u);
  assert.match(byNumber.get(1803).translation, /^Sahl bin Sa'ad meriwayatkan dari Nabi ﷺ/u);
  assert.match(byNumber.get(1804).translation, /^Abu Sa'id Al-Khudri meriwayatkan/u);
  assert.equal((byNumber.get(1809).arabic.match(/تَمْتَلِئُ/gu) || []).length, 2);
  assert.match(byNumber.get(1809).arabic, /يُنْشِئُ/u);
  assert.doesNotMatch(byNumber.get(1809).arabic, /ىء/u);
});

test("Bab 53-55 (053 Kiamat s.d. 055 Tafsir) memuat 78 terjemahan PDF (1829-1906), override nomor, dan koreksi Arab", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const chapters = new Map(context.window.AL_LULU_DATA.chapters.map((chapter) => [chapter.id, chapter]));

  const ranges = [
    ["053", 1829, 1864],
    ["054", 1865, 1892],
    ["055", 1893, 1906],
  ];
  const byNumber = new Map();
  for (const [id, start, end] of ranges) {
    const ch = chapters.get(id);
    const hadith = ch.entries.filter((entry) => entry.kind === "hadith");
    assert.deepEqual(
      Array.from(hadith, (entry) => entry.number),
      Array.from({ length: end - start + 1 }, (_, index) => start + index),
    );
    assert.ok(hadith.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
    assert.ok(hadith.every((entry) => /\n\n\(HR\. Bukhari,/u.test(entry.translation)));
    assert.ok(hadith.every((entry) => !/[§£$®©^\\{}<>%*]|\b(?:saw|s\.a\.w|jjg|ig)\b\.?/iu.test(entry.translation)));
    hadith.forEach((entry) => byNumber.set(entry.number, entry));
  }

  // 053: overrides (1845, 1849, 1850, 1858, 1861, 1862) + Arabic fixes + 1848 narrator preserved
  assert.match(byNumber.get(1845).translation, /sandalnya terbuat dari bulu/u);
  assert.match(byNumber.get(1847).arabic, /كُنُوزُهُمَا/u);
  assert.match(byNumber.get(1848).translation, /^Abu Hurairah berkata/u);
  assert.match(byNumber.get(1849).arabic, /فَتُسَلَّطُونَ/u);
  assert.match(byNumber.get(1850).translation, /kira-kira 30 orang/u);
  assert.match(byNumber.get(1851).arabic, /مَاذَا تَرَى.*فَلَنْ تَعْدُوَ قَدْرَكَ/su);
  assert.match(byNumber.get(1858).arabic, /أَنْ يَدْخُلَ نِقَابَ الْمَدِينَةِ/u);
  assert.match(byNumber.get(1861).translation, /^Ibnu Mas'ud berkata/u);
  assert.match(byNumber.get(1862).translation, /^Sahl bin Sa'ad berkata/u);

  // 054: overrides (1865, 1880, 1886) + Arabic fixes (1866, 1868, 1877, 1892)
  assert.match(byNumber.get(1865).translation, /^Anas bin Malik berkata/u);
  assert.match(byNumber.get(1866).arabic, /فَأَبْشِرُوا وَأَمِّلُوا/u);
  assert.match(byNumber.get(1868).arabic, /فَأُنْتِجَ هذَانِ/u);
  assert.match(byNumber.get(1877).arabic, /الَّتِي كَانَتْ\s+تَرِدُهَا/u);
  assert.match(byNumber.get(1880).translation, /^Jundub berkata/u);
  assert.match(byNumber.get(1886).arabic, /إِلاَّ الْفَأْرَ/u);
  assert.match(byNumber.get(1892).arabic, /مُقْبِلٍ بِغَنَمِهِ/u);
  assert.equal(byNumber.get(1892).translation.split("\n\n").length, 7);

  // 055: clean 1893-1906 + Arabic fixes (1896, 1900, 1904)
  assert.match(byNumber.get(1896).arabic, /سِوَاهُنَّ قَالَتْ/u);
  assert.match(byNumber.get(1900).arabic, /صَالِحًا\) إِلَى/u);
  assert.match(byNumber.get(1904).arabic, /نَزَلَتْ فِي\s+بَدْرٍ/u);
  assert.match(byNumber.get(1906).translation, /^Abu Dzar dari Qais berkata.*Perang Badar/u);
});

test("Seluruh 56 kitab memuat 1906 hadis berurutan 1..1906 dan seluruhnya bersumber PDF", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), context);
  const data = context.window.AL_LULU_DATA;
  const allHadith = data.chapters.flatMap((chapter) => chapter.entries).filter((entry) => entry.kind === "hadith");
  assert.equal(data.chapters.length, 56);
  assert.equal(allHadith.length, 1906);
  assert.deepEqual(
    Array.from(allHadith, (entry) => entry.number),
    Array.from({ length: 1906 }, (_, index) => index + 1),
  );
  assert.ok(allHadith.every((entry) => entry.translationSource === "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf"));
});

test("styles.css, index.html, dan app.js menerapkan tipografi sans-serif modern bersih, kanvas putih terpadu, dan honorific lokal", () => {
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const js = fs.readFileSync(path.join(root, "app.js"), "utf8");

  assert.match(css, /"Noto Naskh Arabic"[^}]*noto-naskh-arabic-variable\.ttf/su);
  assert.match(
    css,
    /font-family:\s*"Honorific Arabic";[^}]*url\("assets\/fonts\/noto-naskh-arabic-variable\.ttf"\)[^}]*unicode-range:\s*U\+FDFA,\s*U\+FDFB;/su,
  );
  assert.doesNotMatch(css, /@font-face\s*\{[^}]*(?:Playfair Display|Gelasio|Crimson Text)/su);

  const fontMatch = css.match(/--font:\s*([^;]+);/u);
  assert.ok(fontMatch, "--font must be defined");
  assert.match(fontMatch[1], /sans-serif/u);
  assert.match(fontMatch[1], /"Honorific Arabic"/u);
  assert.match(fontMatch[1], /"Noto Naskh Arabic"/u);
  assert.match(css, /--surface:\s*var\(--bg\);/u);

  const wrangler = JSON.parse(fs.readFileSync(path.join(root, "wrangler.jsonc"), "utf8"));
  const fontFiles = fs.readdirSync(path.join(root, "assets", "fonts")).filter((f) => f.endsWith(".ttf"));

  assert.equal(wrangler.name, "tadzkirah");
  assert.deepEqual(fontFiles, ["noto-naskh-arabic-variable.ttf"]);
  assert.match(html, /href="styles\.css\?v=37"/u);
  assert.match(html, /src="app\.js\?v=25"/u);
  assert.match(html, /<a class="skip-link" href="#app">/u);
  assert.match(html, /id="hadithCount">1\.906<\/strong>/u);
  assert.equal((html.match(/role="dialog" aria-modal="true"/gu) || []).length, 3);
  assert.doesNotMatch(html, /CodePen|❖|passage-divider|reader-bottom-nav|pageTurner|—/u);
  assert.doesNotMatch(css, /page-turner/u);
  assert.doesNotMatch(js, /pageTurner|runPageTurn|schedulePagination/u);
  for (const presetName of ["Putih", "Hangat", "Gelap", "Kontras Tinggi"]) {
    assert.ok(html.includes(`<span>${presetName}</span>`), `Missing preset ${presetName}`);
  }
  assert.match(js, /bg:\s*"#ffffff",\s*fg:\s*"#111827",\s*accent:\s*"#0f766e"/u);
  assert.match(js, /root\.setProperty\("--surface",\s*bg\)/u);
  assert.match(js, /document\.documentElement\.dataset\.theme\s*=\s*isLight\s*\?\s*"light"\s*:\s*"dark"/u);
});

test("Seluruh 4 preset tema baca memenuhi kontras WCAG AA (>= 4.5:1) pada bg dan surface-subtle", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const presets = Array.from(
    html.matchAll(/data-bg="(#[0-9a-f]{6})" data-fg="(#[0-9a-f]{6})" data-accent="(#[0-9a-f]{6})"[^>]*>.*?<span>([^<]+)<\/span>/gu),
    ([, bg, fg, accent, name]) => ({ bg, fg, accent, name }),
  );
  assert.equal(presets.length, 4);

  const hexToRgb = (hex) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  const luminance = (rgb) => rgb
    .map((v) => v / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, idx) => sum + c * [0.2126, 0.7152, 0.0722][idx], 0);
  const contrast = (rgbA, rgbB) => {
    const [l1, l2] = [luminance(rgbA), luminance(rgbB)].sort((a, b) => b - a);
    return (l1 + 0.05) / (l2 + 0.05);
  };
  const mix = (hex1, hex2, pct1) => {
    const c1 = hexToRgb(hex1);
    const c2 = hexToRgb(hex2);
    return c1.map((v, idx) => Math.round(v * pct1 + c2[idx] * (1 - pct1)));
  };

  for (const preset of presets) {
    const bgRgb = hexToRgb(preset.bg);
    const fgRgb = hexToRgb(preset.fg);
    const accentRgb = hexToRgb(preset.accent);
    const isLight = luminance(bgRgb) > 0.18;
    const subtleRgb = mix(preset.fg, preset.bg, isLight ? 0.045 : 0.08);
    const mutedRgb = mix(preset.fg, preset.bg, isLight ? 0.68 : 0.72);

    for (const [label, pairA, pairB] of [
      ["fg on bg", fgRgb, bgRgb],
      ["fg on surface-subtle", fgRgb, subtleRgb],
      ["muted on bg", mutedRgb, bgRgb],
      ["muted on surface-subtle", mutedRgb, subtleRgb],
      ["accent on bg", accentRgb, bgRgb],
      ["accent on surface-subtle", accentRgb, subtleRgb],
    ]) {
      const ratio = contrast(pairA, pairB);
      assert.ok(ratio >= 4.5, `${preset.name} ${label} contrast ${ratio.toFixed(2)} < 4.5`);
    }
  }
});

test("buildFawaid memvalidasi seluruh 103 pasal Bab 1 sampai Bab 9 dan mendaftarkan multi-kitab secara offline", () => {
  const stats = buildFawaid(root);
  assert.deepEqual(stats, { chapters: 9, totalPlannedChapters: 14, entries: 103 });

  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "content.js"), "utf8"), sandbox);
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "fawaid.js"), "utf8"), sandbox);
  buildTauhid(root);
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "tauhid.js"), "utf8"), sandbox);
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "library.js"), "utf8"), sandbox);

  const fawaid = sandbox.window.FAWAID_DATA;
  assert.equal(fawaid.chapters.length, 9);
  assert.equal(fawaid.chapters[0].id, "01");
  assert.equal(fawaid.chapters[0].title, "Bab 1: Aqidah dan Tauhid");
  assert.equal(fawaid.chapters[1].id, "02");
  assert.equal(fawaid.chapters[1].title, "Bab 2: Al-Qur'an dan Tafsir");
  assert.equal(fawaid.chapters[2].id, "03");
  assert.equal(fawaid.chapters[2].title, "Bab 3: Hadits Nabawi");
  assert.equal(fawaid.chapters[3].id, "04");
  assert.equal(fawaid.chapters[3].title, "Bab 4: Ushul Fiqih");
  assert.equal(fawaid.chapters[4].id, "05");
  assert.equal(fawaid.chapters[4].title, "Bab 5: Keutamaan Ilmu dan Iman");
  assert.equal(fawaid.chapters[5].id, "06");
  assert.equal(fawaid.chapters[5].title, "Bab 6: Hati dan Amalannya");
  assert.equal(fawaid.chapters[6].id, "07");
  assert.equal(fawaid.chapters[6].title, "Bab 7: Keimanan dan Kekufuran");
  assert.equal(fawaid.chapters[7].id, "08");
  assert.equal(fawaid.chapters[7].title, "Bab 8: Dosa dan Maksiat");
  assert.equal(fawaid.chapters[8].id, "09");
  assert.equal(fawaid.chapters[8].title, "Bab 9: Untuk Semua Orang yang Berjalan Menuju Allah");
  const pasals = fawaid.chapters[0].entries;
  const pasals2 = fawaid.chapters[1].entries;
  const pasals3 = fawaid.chapters[2].entries;
  const pasals4 = fawaid.chapters[3].entries;
  const pasals5 = fawaid.chapters[4].entries;
  const pasals6 = fawaid.chapters[5].entries;
  const pasals7 = fawaid.chapters[6].entries;
  const pasals8 = fawaid.chapters[7].entries;
  const pasals9 = fawaid.chapters[8].entries;
  assert.equal(pasals.length, 29);
  assert.equal(pasals2.length, 31);
  assert.equal(pasals3.length, 6);
  assert.equal(pasals4.length, 2);
  assert.equal(pasals5.length, 7);
  assert.equal(pasals6.length, 11);
  assert.equal(pasals7.length, 4);
  assert.equal(pasals8.length, 7);
  assert.equal(pasals9.length, 6);

  pasals.forEach((pasal, index) => {
    assert.equal(pasal.kind, "pasal");
    assert.equal(pasal.number, index + 1);
    assert.ok(pasal.title.length >= 4, `Pasal ${pasal.number} title kosong`);
    assert.ok(pasal.titleArabic.length >= 4, `Pasal ${pasal.number} titleArabic kosong`);
    assert.ok(pasal.arabic.length >= 100, `Pasal ${pasal.number} arabic terlalu pendek`);
    assert.ok(pasal.translation.length >= 300, `Pasal ${pasal.number} translation terlalu pendek`);
    assert.ok(pasal.sourceCitation.includes(`Pasal ${pasal.number}`), `Pasal ${pasal.number} sitasi tidak valid`);
  });

  pasals2.forEach((pasal, index) => {
    assert.equal(pasal.kind, "pasal");
    assert.equal(pasal.number, index + 1);
    assert.ok(pasal.title.length >= 4, `Bab 2 Pasal ${pasal.number} title kosong`);
    assert.ok(pasal.titleArabic.length >= 4, `Bab 2 Pasal ${pasal.number} titleArabic kosong`);
    assert.doesNotMatch(pasal.arabic, /[A-Za-z]/u, `Bab 2 Pasal ${pasal.number} arabic mengandung huruf Latin`);
    assert.ok(pasal.arabic.length >= 100, `Bab 2 Pasal ${pasal.number} arabic terlalu pendek`);
    assert.ok(pasal.translation.length >= 300, `Bab 2 Pasal ${pasal.number} translation terlalu pendek`);
    assert.ok(pasal.sourceCitation.includes("Bab 2") && pasal.sourceCitation.includes(`Pasal ${pasal.number}`), `Bab 2 Pasal ${pasal.number} sitasi tidak valid`);
  });

  pasals3.forEach((pasal, index) => {
    assert.equal(pasal.kind, "pasal");
    assert.equal(pasal.number, index + 1);
    assert.ok(pasal.title.length >= 4, `Bab 3 Pasal ${pasal.number} title kosong`);
    assert.ok(pasal.titleArabic.length >= 4, `Bab 3 Pasal ${pasal.number} titleArabic kosong`);
    assert.doesNotMatch(pasal.arabic, /[A-Za-z]/u, `Bab 3 Pasal ${pasal.number} arabic mengandung huruf Latin`);
    assert.ok(pasal.arabic.length >= 100, `Bab 3 Pasal ${pasal.number} arabic terlalu pendek`);
    assert.ok(pasal.translation.length >= 300, `Bab 3 Pasal ${pasal.number} translation terlalu pendek`);
    assert.ok(pasal.sourceCitation.includes("Bab 3") && pasal.sourceCitation.includes(`Pasal ${pasal.number}`), `Bab 3 Pasal ${pasal.number} sitasi tidak valid`);
  });

  pasals4.forEach((pasal, index) => {
    assert.equal(pasal.kind, "pasal");
    assert.equal(pasal.number, index + 1);
    assert.ok(pasal.title.length >= 4, `Bab 4 Pasal ${pasal.number} title kosong`);
    assert.ok(pasal.titleArabic.length >= 4, `Bab 4 Pasal ${pasal.number} titleArabic kosong`);
    assert.doesNotMatch(pasal.arabic, /[A-Za-z]/u, `Bab 4 Pasal ${pasal.number} arabic mengandung huruf Latin`);
    assert.ok(pasal.arabic.length >= 100, `Bab 4 Pasal ${pasal.number} arabic terlalu pendek`);
    assert.ok(pasal.translation.length >= 300, `Bab 4 Pasal ${pasal.number} translation terlalu pendek`);
    assert.ok(pasal.sourceCitation.includes("Bab 4") && pasal.sourceCitation.includes(`Pasal ${pasal.number}`), `Bab 4 Pasal ${pasal.number} sitasi tidak valid`);
  });

  pasals5.forEach((pasal, index) => {
    assert.equal(pasal.kind, "pasal");
    assert.equal(pasal.number, index + 1);
    assert.ok(pasal.title.length >= 4, `Bab 5 Pasal ${pasal.number} title kosong`);
    assert.ok(pasal.titleArabic.length >= 4, `Bab 5 Pasal ${pasal.number} titleArabic kosong`);
    assert.doesNotMatch(pasal.arabic, /[A-Za-z]/u, `Bab 5 Pasal ${pasal.number} arabic mengandung huruf Latin`);
    assert.ok(pasal.arabic.length >= 100, `Bab 5 Pasal ${pasal.number} arabic terlalu pendek`);
    assert.ok(pasal.translation.length >= 300, `Bab 5 Pasal ${pasal.number} translation terlalu pendek`);
    assert.ok(pasal.sourceCitation.includes("Bab 5") && pasal.sourceCitation.includes(`Pasal ${pasal.number}`), `Bab 5 Pasal ${pasal.number} sitasi tidak valid`);
  });

  for (const [babNum, list] of [[6, pasals6], [7, pasals7], [8, pasals8], [9, pasals9]]) {
    list.forEach((pasal, index) => {
      assert.equal(pasal.kind, "pasal");
      assert.equal(pasal.number, index + 1);
      assert.ok(pasal.title.length >= 4, `Bab ${babNum} Pasal ${pasal.number} title kosong`);
      assert.ok(pasal.titleArabic.length >= 4, `Bab ${babNum} Pasal ${pasal.number} titleArabic kosong`);
      assert.doesNotMatch(pasal.arabic, /[A-Za-z0-9]/u, `Bab ${babNum} Pasal ${pasal.number} arabic mengandung ASCII/angka`);
      assert.doesNotMatch(pasal.titleArabic, /[A-Za-z0-9]/u, `Bab ${babNum} Pasal ${pasal.number} titleArabic mengandung ASCII/angka`);
      assert.ok(pasal.arabic.length >= 100, `Bab ${babNum} Pasal ${pasal.number} arabic terlalu pendek`);
      assert.ok(pasal.translation.length >= 300, `Bab ${babNum} Pasal ${pasal.number} translation terlalu pendek`);
      assert.ok(pasal.sourceCitation.includes(`Bab ${babNum}`) && pasal.sourceCitation.includes(`Pasal ${pasal.number}`), `Bab ${babNum} Pasal ${pasal.number} sitasi tidak valid`);
    });
  }

  // Verifikasi titik kritis hasil pemurnian Bab 1 (bocor catatan kaki, callout box, OCR)
  assert.doesNotMatch(pasals[3].translation, /ayat-\^y/u);
  assert.doesNotMatch(pasals[4].translation, /Nibu-wah|ad-Darimi|Bisyr al-Muraysy/u);
  assert.match(pasals[6].translation, /hanya Engkaulah yang mengetahui pujian yang pantas untuk diri-Mu\./u);
  assert.match(pasals[9].arabic, /فعنده أمثالها/u);
  assert.doesNotMatch(pasals[11].translation, /10 lbi\.d\./u);
  assert.match(pasals[17].translation, /Dialah ﷻ yang mengatur kerajaan-Nya/u);
  assert.doesNotMatch(pasals[20].translation, /Barangsiapa bertawakal kepada Allah, niscaya Dia akan mencukupinya/u);
  assert.match(pasals[24].translation, /التَّوْقِيْر/u);
  assert.doesNotMatch(pasals[24].translation, /Fokuskanlah diri Anda untuk bisa menunaikan segala perintah Allah/u);
  assert.match(pasals[28].translation, /^7\)\s/mu);
  assert.match(pasals[28].translation, /^8\)\s/mu);
  assert.match(pasals[28].translation, /^9\)\s/mu);

  // Verifikasi titik kritis hasil pemurnian Bab 2 (callout box, catatan kaki, OCR)
  assert.doesNotMatch(pasals2[18].translation, /Setidaknya, ada empat sifat calon penghuni Surga/u);
  assert.doesNotMatch(pasals2[21].translation, /Kehidupan yang hakiki dan bermanfaat|penampilan lahir dan batin mereka/u);
  assert.match(pasals2[28].translation, /اللَّهْوُ/u);
  assert.doesNotMatch(pasals2[28].translation, /tl6i|Nubalaa/u);
  assert.doesNotMatch(pasals2[29].translation, /Manusia adalah makhluk yang banyak ketidaktahuannya|bct;J\.lte/u);

  // Verifikasi perbaikan proofreading manual Bab 1 dan Bab 2 (Arab & Indonesia)
  assert.match(pasals[0].arabic, /وهو أن كل شيء لا يطلب/u);
  assert.match(pasals[4].arabic, /لأحرقت سبحاته/u);
  assert.match(pasals[4].translation, /meningkat ke ma'rifat dzaat/u);
  assert.match(pasals[14].arabic, /وأنه يجوز عليه أن يعذب/u);
  assert.doesNotMatch(pasals[14].arabic, /وأحسوا حصيدا/u);
  assert.match(pasals[20].translation, /kebahagiaannya\./u);
  assert.match(pasals[24].arabic, /من سمع المثلات/u);
  assert.match(pasals2[13].translation, /لَا يُكْذَبُ عِنْدِيْ/u);
  assert.match(pasals2[14].translation, /1\. Awwab[\s\S]*2\. Hafizh/u);
  assert.match(pasals2[18].arabic, /لأن الإيمان ينبني على الصبر والشكر/u);
  assert.match(pasals2[19].arabic, /فإن كل ما دعا إليه/u);
  assert.match(pasals2[21].translation, /cahaya yang sempurna[\s\S]*pedoman dan kejelasan hidup/u);
  assert.match(pasals2[22].arabic, /فالإنسان كما وصفه/u);
  assert.match(pasals2[22].translation, /Beliau رحمه الله menjawab/u);
  assert.match(pasals2[28].arabic, /مالي مالي/u);
  assert.match(pasals2[29].arabic, /مما يريدون إلا بموافقة/u);
  assert.match(pasals2[30].arabic, /عند السماع/u);
  for (const p of [...pasals, ...pasals2, ...pasals3, ...pasals4, ...pasals5, ...pasals6, ...pasals7, ...pasals8, ...pasals9]) {
    const openCount = (p.arabic.match(/﴿/gu) || []).length;
    const closeCount = (p.arabic.match(/﴾/gu) || []).length;
    assert.equal(openCount, closeCount, `Kurung ayat Arab tidak seimbang di pasal ${p.number}`);
  }

  // Verifikasi titik kritis dan perbaikan PDF Bab 3 (Hadits Nabawi)
  assert.match(pasals3[0].arabic, /بقلبه وهمته لا ببدنه/u);
  assert.match(pasals3[1].arabic, /ويخالط أصحابه ولا يحتجب عنهم/u);
  assert.doesNotMatch(pasals3[1].arabic, /الخوف والخوف/u);
  assert.doesNotMatch(pasals3[2].translation, /Islam itu mewujud secara lahir, sedangkan iman mewujud secara batin/u);
  assert.doesNotMatch(pasals3[2].translation, /memahami\s+makna\s+hadits\s+ini[\s\S]*Fathul Baari/u);
  assert.match(pasals3[2].arabic, /فإنهم علموا أن البشارة/u);
  assert.match(pasals3[2].arabic, /ومقيدة بانتفاء موانعها/u);
  assert.match(pasals3[3].arabic, /فنعيمها ولذاتها/u);
  assert.match(pasals3[5].translation, /kehampaan hati dari rasa cinta kepada Allah/u);

  // Verifikasi titik kritis dan perbaikan PDF Bab 4 (Ushul Fiqih) dan Bab 5 (Keutamaan Ilmu dan Iman)
  assert.match(pasals4[0].arabic, /قال سهل بن عبد الله/u);
  assert.match(pasals4[0].translation, /Sahl bin 'Abdullah/u);
  assert.match(pasals4[1].arabic, /لا يحمدون المجبوب/u);
  assert.match(pasals4[1].arabic, /والقيومية/u);
  assert.match(pasals4[1].arabic, /عشرة أمثال فعلها/u);
  assert.match(pasals4[1].arabic, /والمصائب المكفرة/u);
  assert.match(pasals4[1].arabic, /يقتضي ترك المنهي/u);
  assert.match(pasals4[1].arabic, /فيفوت به الخير/u);
  assert.doesNotMatch(pasals4[1].translation, /Salah satu alasan mengapa meninggalkan perintah Allah lebih berdosa|dzarrab|lV'ahai/u);

  assert.match(pasals5[0].arabic, /التمثيل والتشبيه$/u);
  assert.doesNotMatch(pasals5[0].arabic, /وأما الإيمان فأكثر الناس/u);
  assert.match(pasals5[0].translation, /QS\. Ali 'Imran: 61[\s\S]*QS\. An-Nisaa': 166/u);
  assert.match(pasals5[3].arabic, /عمدا لا جهلا/u);
  assert.match(pasals5[3].arabic, /لم يرفع به/u);
  assert.match(pasals5[3].arabic, /خالدين فيها/u);
  assert.doesNotMatch(pasals5[3].translation, /Suatu Ilmu akan menjadi bencana apabila ia tidak sejalan/u);
  assert.match(pasals5[3].translation, /5\) Allah ﷻ tidak hendak[\s\S]*6\) Allah memberitahukan[\s\S]*7\) Orang tersebut memilih/u);
  assert.match(pasals5[5].arabic, /وقد قارب المنزل\.$/u);
  assert.doesNotMatch(pasals5[5].arabic, /العقول المؤيدة بالتوفيق/u);
  assert.match(pasals5[6].arabic, /ولا ظهرا أبقى/u);
  assert.match(pasals5[6].arabic, /حدود الشرع/u);
  assert.doesNotMatch(pasals5[6].translation, /Waspadailah bahaya ulama yang sesat/u);

  // Verifikasi titik kritis dan perbaikan PDF Bab 6-9
  assert.match(pasals6[1].arabic, /والتجافي عن دار الغرور/u);
  assert.match(pasals6[2].arabic, /ثمرها في الدنيا الخوف والهم/u);
  assert.doesNotMatch(pasals6[2].translation, /Tidaklah kamu memperhatikan bagaimana Allah telah membuat/u);
  assert.doesNotMatch(pasals6[4].translation, /Allah menciptakan hati laksana 'Arsy\. Di sanalah bersemayam/u);
  assert.match(pasals6[7].arabic, /والله المستعان\.$/u);
  assert.doesNotMatch(pasals6[7].arabic, /قال شقيق بن إبراهيم/u);
  assert.doesNotMatch(pasals6[7].translation, /Allah hanya akan menitipkan perbendaharaan-Nya di hati hamba yang memandang kefakiran bersama-Nya sebagai kekayaan/u);
  assert.doesNotMatch(pasals6[8].arabic, /وقد أدبرت عنهم ويزهدون في الآخرة/u);
  assert.match(pasals6[8].arabic, /ويلبسون إيمانهم بظنونهم/u);

  assert.match(pasals7[1].arabic, /ومنهم من اشترط فيه ما ليس منه بوجه\.$/u);
  assert.match(pasals7[2].arabic, /^والإيمان وراء ذلك كله[\s\S]*وكله الله إليهم\.$/u);
  assert.doesNotMatch(pasals7[3].translation, /Melenyapkan gunung yang menjulang tinggi jauh lebih mudah daripada melenyapkan sifat sombong/u);

  assert.match(pasals8[3].arabic, /جر أحد ابني آدم/u);
  assert.match(pasals8[4].arabic, /يقلع تلك المادة من أصلها/u);
  assert.doesNotMatch(pasals8[5].translation, /Kemusyrikan, kezhaliman, dan kekejian, merupakan tiga pangkal kemaksiatan/u);
  assert.match(pasals8[6].arabic, /وفرحه بتوبته، وهذا يجازيه/u);
  assert.match(pasals8[6].translation, /^1\)\s[\s\S]*^37\)\s/mu);

  assert.match(pasals9[3].arabic, /قل أؤنبئكم بخير من ذلكم/u);
  assert.doesNotMatch(pasals9[3].arabic, /ويوم نحشرهم/u);
  assert.doesNotMatch(pasals9[3].translation, /Cita-cita yang tinggi hanya dapat diraih dengan semangat yang tinggi/u);
  assert.match(pasals9[5].arabic, /فإذا خالفهم تصدوا لحربه/u);
  assert.doesNotMatch(pasals9[5].translation, /Sejak pertama kali diciptakan, umat manusia terus berada di perjalanannya/u);

  const library = sandbox.window.KITAB_LIBRARY;
  assert.equal(library.defaultKitabId, "al-lulu");
  assert.equal(library.kitabs.map((item) => item.id).join(","), "al-lulu,fawaid,tauhid");
  assert.equal(library.kitabs[0].data.stats.hadith, 1906);
  assert.equal(library.kitabs[1].data.stats.entries, 103);
  assert.equal(library.kitabs[2].data.stats.chapters, 67);
  assert.equal(library.kitabs[2].data.stats.totalPlannedChapters, 67);
  assert.equal(library.kitabs[2].statusText, "Lengkap · 67 bab");
  assert.equal(library.kitabs[0].publisher, "Beirut Publishing");
  assert.equal(library.kitabs[1].publisher, "Pustaka Imam Asy-Syafi'i");
  assert.equal(library.kitabs[1].tahqiq, "Syaikh 'Ali bin Hasan al-Halabi");
  assert.equal(library.kitabs[2].author, "Syaikh Muhammad bin 'Abdul Wahhab");
  assert.equal(library.kitabs[2].tahqiq, "Dr. Daghsy bin Syabib al-'Ajmi");
  for (const kitab of library.kitabs) {
    assert.ok(kitab.author, `${kitab.id} harus memiliki penulis`);
    assert.ok(kitab.cover && fs.existsSync(path.join(root, kitab.cover)), `Sampul ${kitab.cover} tidak ditemukan`);
    assert.ok(kitab.coverWidth > 0 && kitab.coverHeight > 0, `Dimensi sampul ${kitab.id} harus terdefinisi`);
    assert.ok(kitab.sources?.arabicUrl?.startsWith("https://"), `${kitab.id} harus memiliki arabicUrl https`);
    assert.ok(kitab.sources?.arabicLabel, `${kitab.id} harus memiliki arabicLabel`);
    assert.ok(kitab.sources?.translationUrl?.startsWith("https://"), `${kitab.id} harus memiliki translationUrl https`);
    assert.ok(kitab.sources?.translationLabel, `${kitab.id} harus memiliki translationLabel`);
  }
});

test("buildTauhid memvalidasi seluruh 67 bab lengkap Arab tahqiq dan terjemahan", () => {
  const stats = buildTauhid(root);
  assert.deepEqual(stats, { chapters: 67, totalPlannedChapters: 67, entries: 67 });

  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data", "tauhid.js"), "utf8"), sandbox);
  const tauhid = sandbox.window.TAUHID_DATA;
  assert.equal(tauhid.chapters.length, 67);

  tauhid.chapters.forEach((chapter, index) => {
    const babNum = index + 1;
    assert.equal(chapter.id, String(babNum).padStart(2, "0"));
    assert.equal(chapter.entries.length, 1);
    const entry = chapter.entries[0];
    assert.equal(entry.kind, "bab");
    assert.equal(entry.number, babNum);
    assert.ok(entry.title.length >= 8, `Tauhid Bab ${babNum} title terlalu pendek`);
    assert.ok(entry.titleArabic.length >= 10, `Tauhid Bab ${babNum} titleArabic terlalu pendek`);
    assert.doesNotMatch(entry.arabic, /[A-Za-z0-9;*]/u, `Tauhid Bab ${babNum} arabic mengandung ASCII/simbol terlarang`);
    assert.doesNotMatch(entry.titleArabic, /[A-Za-z0-9;*]/u, `Tauhid Bab ${babNum} titleArabic mengandung ASCII/simbol terlarang`);
    for (const [fld, txt] of [["arabic", entry.arabic], ["titleArabic", entry.titleArabic]]) {
      const openCount = (txt.match(/﴿/gu) || []).length;
      const closeCount = (txt.match(/﴾/gu) || []).length;
      assert.equal(openCount, closeCount, `Kurung ayat Arab tidak seimbang di Kitab Tauhid Bab ${babNum} (${fld})`);
      const openGuil = (txt.match(/«/gu) || []).length;
      const closeGuil = (txt.match(/»/gu) || []).length;
      assert.equal(openGuil, closeGuil, `Tanda kutip Arab tidak seimbang di Kitab Tauhid Bab ${babNum} (${fld})`);
    }
    assert.doesNotMatch(
      entry.translation,
      /\b(?:Ai-|khawashso|Sufyans\?|berilmu\.cs|JE|ST|EE|rlwayat|Diseoutkan|terSenyumlah|samnudra|sanudra|tiduak|karmu|galam|Wmar|suapa|bahuwa|At-Trmidzi|melctar|berkatu|meraka|Rcmawi|dikuasakn|merempas|berbuct|manfaut|ruemohon|Sesungguhrya|kebohcngan|uahai|meuahyukan|memilili|dizinkan|lIkhlas|lIkhlash|olehAllah|Radhiyallah|Rasuluilah|Shallaliahu|Diwayatkan|Diriwayaikan|At-Thaiaq|Jjika|segaia|berinan|Hiadits|teriarang|dinginkannya|Rasullullah|sesunguhnya|skuf|hukumnnya|melakaukan|kehendaknu|nereka|pangilan|Ormong|termpatnya|uyat|oloi|selaluberolok|Malikat|menjikkan|pertarma|keadaaan|perjalunan|kekayan|inentaatiku|Al-A'masyl|berasai|keselamatam|Aiasannya|bemyawa|utuk|Allai|kaubu|beriaku|Kkita|mengangkathu|iainnya)\b/u,
      `Tauhid Bab ${babNum} masih mengandung salah ketik OCR`,
    );
    assert.ok(entry.arabic.length >= 200, `Tauhid Bab ${babNum} arabic terlalu pendek`);
    assert.ok(entry.translation.length >= 400, `Tauhid Bab ${babNum} translation terlalu pendek`);
    assert.ok(entry.arabicPages, `Tauhid Bab ${babNum} arabicPages kosong`);
    assert.ok(entry.indonesianPages, `Tauhid Bab ${babNum} indonesianPages kosong`);
    assert.equal(entry.sourceCitation, `Kitab Tauhid · Bab ${babNum}`);
  });

  // Spot checks across awal, tengah, dan bab akhir (Bab 1-67)
  assert.match(tauhid.chapters[0].entries[0].arabic, /وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ/u);
  assert.match(tauhid.chapters[1].entries[0].arabic, /الَّذِينَ آمَنُوا وَلَمْ يَلْبِسُوا/u);
  assert.match(tauhid.chapters[2].entries[0].translation, /'Ukasyah bin Mihshan/u);
  assert.match(tauhid.chapters[3].entries[0].arabic, /الشِّرْكُ الأَصْغَرُ/u);
  assert.match(tauhid.chapters[4].entries[0].arabic, /لَأُعْطِيَنَّ الرَّايَةَ غَدًا/u);
  assert.match(tauhid.chapters[5].entries[0].translation, /pengingkaran kepada segala sembahan selain Allah/u);
  assert.match(tauhid.chapters[6].entries[0].arabic, /حَلْقَةٌ مِنْ صُفْرٍ/u);
  assert.match(tauhid.chapters[19].entries[0].translation, /^Diriwayatkan dalam Shahih/u);
  assert.match(tauhid.chapters[22].entries[0].translation, /mengaku sebagai nabi, seperti Al-Mukhtar/u);
  assert.match(tauhid.chapters[25].entries[0].arabic, /الثالثة: ذكر من تكهن له/u);
  assert.match(tauhid.chapters[25].entries[0].translation, /huruf-huruf "أبا جاد"/u);
  assert.match(tauhid.chapters[32].entries[0].arabic, /السابعة: أنها قول إبراهيم ومحمد/u);
  assert.match(tauhid.chapters[37].entries[0].translation, /menyalahi perintah-Nya takut akan ditimpa fitnah atau ditimpa siksa yang pedih/u);
  assert.match(tauhid.chapters[38].entries[0].translation, /Janganlah kamu berbuat kerusakan di muka bumi/u);
  assert.match(tauhid.chapters[43].entries[0].arabic, /يا أكرم الخلق ما لي من ألوذ به/u);
  assert.match(tauhid.chapters[48].entries[0].translation, /"Sesungguhnya, ada tiga orang dari Bani Israil/u);
  assert.match(tauhid.chapters[50].entries[0].translation, /"Hanya milik Allah-lah Al-Asma' Al-Husna \(Nama-Nama yang Maha Indah\)\./u);
  assert.match(tauhid.chapters[59].entries[0].translation, /apa yang terjadi sampai hari Kiamat\."/u);
  assert.match(tauhid.chapters[66].entries[0].arabic, /كثف كل سماء خمس مئة سنة/u);
  assert.match(tauhid.chapters[66].entries[0].translation, /\(Hadits riwayat Abu Dawud dan Ahli Hadits lainnya\)\./u);
  assert.match(tauhid.chapters[66].entries[0].translation, /Samudra yang berada di atas seluruh langit itu/u);
  assert.equal(tauhid.chapters[66].arabicPages, "335-342");
  assert.equal(tauhid.chapters[66].indonesianPages, "270-277");
});

test("buildTauhid menolak em dash, emoji, ASCII Arab, atau kurung ayat tak seimbang", () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "tauhid-guard-"));
  try {
    const tauhidDir = path.join(tempDir, "data", "tauhid");
    fs.mkdirSync(tauhidDir, { recursive: true });
    const makeSample = (overrides = {}) => ({
      kitabId: "tauhid",
      title: "Kitab Tauhid",
      titleArabic: "كتاب التوحيد",
      babs: [{
        number: 1,
        title: "Bab Uji Tauhid",
        titleArabic: "بَابُ التَّوْحِيدِ",
        arabic: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ",
        translation: "Terjemahan uji coba bab tauhid.",
        arabicPages: "111",
        indonesianPages: "15",
        ...overrides,
      }],
    });

    fs.writeFileSync(path.join(tauhidDir, "bab01.json"), JSON.stringify(makeSample({ translation: "Ada em dash \u2014 terlarang." })), "utf8");
    assert.throws(() => buildTauhid(tempDir), /Em dash terlarang/u);

    fs.writeFileSync(path.join(tauhidDir, "bab01.json"), JSON.stringify(makeSample({ translation: "Ada emoji 😊 terlarang." })), "utf8");
    assert.throws(() => buildTauhid(tempDir), /Emoji terlarang/u);

    fs.writeFileSync(path.join(tauhidDir, "bab01.json"), JSON.stringify(makeSample({ arabic: "بِسْمِ اللَّهِ 123" })), "utf8");
    assert.throws(() => buildTauhid(tempDir), /karakter Latin\/ASCII/u);

    fs.writeFileSync(path.join(tauhidDir, "bab01.json"), JSON.stringify(makeSample({ arabic: "﴿ وَمَا خَلَقْتُ الْجِنَّ" })), "utf8");
    assert.throws(() => buildTauhid(tempDir), /Kurung ayat Arab tidak seimbang/u);

    fs.writeFileSync(path.join(tauhidDir, "bab01.json"), JSON.stringify(makeSample({ arabic: "قَالَ: «لَا إِلَهَ إِلَّا اللَّهُ" })), "utf8");
    assert.throws(() => buildTauhid(tempDir), /Tanda kutip Arab tidak seimbang/u);

    fs.writeFileSync(path.join(tauhidDir, "bab01.json"), JSON.stringify(makeSample({ arabic: "بِسْمِ اللَّهِ ; الرَّحْمَنِ" })), "utf8");
    assert.throws(() => buildTauhid(tempDir), /karakter Latin\/ASCII/u);
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test("buildFawaid menolak em dash atau emoji pada data sumber", () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "fawaid-guard-"));
  try {
    const fawaidDir = path.join(tempDir, "data", "fawaid");
    fs.mkdirSync(fawaidDir, { recursive: true });
    const sample = {
      kitabId: "fawaid",
      babNumber: 1,
      id: "01",
      title: "Bab 1: Uji",
      titleArabic: "المبحث الأول",
      pasals: [{ number: 1, title: "Uji", titleArabic: "فصل", arabic: "نص عربي كافٍ", translation: "Teks dengan em dash \u2014 terlarang." }],
    };
    fs.writeFileSync(path.join(fawaidDir, "bab01.json"), JSON.stringify(sample), "utf8");
    assert.throws(() => buildFawaid(tempDir), /Em dash terlarang/u);

    sample.pasals[0].translation = "Teks dengan emoji 😊 terlarang.";
    fs.writeFileSync(path.join(fawaidDir, "bab01.json"), JSON.stringify(sample), "utf8");
    assert.throws(() => buildFawaid(tempDir), /Emoji terlarang/u);
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test("Antarmuka multi-kitab menjaga kompatibilitas file:// dan bebas em dash serta emoji", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  const js = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const fawaidFiles = fs.readdirSync(path.join(root, "data", "fawaid"))
    .filter((name) => /^bab\d+\.json$/u.test(name))
    .sort()
    .map((name) => [`data/fawaid/${name}`, fs.readFileSync(path.join(root, "data", "fawaid", name), "utf8")]);
  const fawaidJs = fs.readFileSync(path.join(root, "data", "fawaid.js"), "utf8");
  const tauhidFiles = fs.readdirSync(path.join(root, "data", "tauhid"))
    .filter((name) => /^bab[\d-]+\.json$/u.test(name))
    .sort()
    .map((name) => [`data/tauhid/${name}`, fs.readFileSync(path.join(root, "data", "tauhid", name), "utf8")]);
  const tauhidJs = fs.readFileSync(path.join(root, "data", "tauhid.js"), "utf8");
  const libraryJs = fs.readFileSync(path.join(root, "data", "library.js"), "utf8");
  const readmeMd = fs.readFileSync(path.join(root, "README.md"), "utf8");

  assert.match(html, /<script defer src="data\/content\.js"><\/script>\s*<script defer src="data\/fawaid\.js"><\/script>\s*<script defer src="data\/tauhid\.js"><\/script>\s*<script defer src="data\/library\.js"><\/script>\s*<script defer src="app\.js\?v=25"><\/script>/u);
  assert.doesNotMatch(js, /\bfetch\s*\(/u);
  assert.match(html, /id="libraryView"/u);
  assert.match(html, /id="libraryBookList"/u);
  assert.match(html, /id="resumeReadingCard"/u);
  assert.match(html, /id="libraryBookmarksCard"/u);
  assert.match(html, /id="catalogResumeCard"/u);
  assert.match(html, /id="bookmarkToggleButton"/u);
  assert.match(html, /id="bookmarksPanel"/u);
  assert.match(html, /id="topbarSettingsButton"/u);
  assert.match(js, /tadzkirah-last-read-v1/u);
  assert.match(js, /tadzkirah-bookmarks-v1/u);
  assert.match(js, /collapsedBabs:\s*new Set\([\s\S]*?item\.id === "fawaid"/u);
  assert.match(js, /data-bab-toggle/u);
  assert.match(css, /\.chapter-group-toggle/u);
  assert.match(css, /\.bookmarks-panel/u);
  assert.match(css, /\.bookmark-toggle-button/u);
  assert.match(html, /id="catalogCover"/u);
  assert.match(html, /id="catalogMeta"/u);
  assert.match(html, /id="catalogSources"/u);
  assert.match(css, /\.catalog-sources/u);
  assert.match(js, /catalogSources/u);
  assert.doesNotMatch(html, /catalog-bottom-nav|kitabSwitcher/u);
  assert.match(css, /body\[data-view="library"\]/u);
  assert.match(css, /\.chapter-button\s*\{[^}]*grid-template-columns:\s*28px minmax\(0,\s*1fr\);/su);
  assert.match(css, /calc\(96px \+ env\(safe-area-inset-bottom\)\)/u);

  const emojiRe = /[\u2600-\u27BF]|[\u{1F300}-\u{1FAFF}]/u;
  for (const [name, content] of [
    ["index.html", html],
    ["styles.css", css],
    ["app.js", js],
    ...fawaidFiles,
    ["data/fawaid.js", fawaidJs],
    ...tauhidFiles,
    ["data/tauhid.js", tauhidJs],
    ["data/library.js", libraryJs],
    ["README.md", readmeMd],
  ]) {
    assert.equal(content.includes("\u2014"), false, `${name} mengandung em dash`);
    assert.equal(emojiRe.test(content), false, `${name} mengandung emoji`);
  }
  for (const url of [
    "https://archive.org/details/03_20220504_20220504_1121",
    "https://archive.org/details/MuttafaqunAlaihShahihBukhariMuslim_201902",
    "https://archive.org/details/alfawaed_201511",
    "https://archive.org/download/kumpulan-buku-islami/Fawaidul%20Fawaid%20Ibnu%20Qayyim.pdf",
    "https://archive.org/details/fp161116_202604",
    "https://www.islamicbook.ws/indonesian/indonesian-06.pdf",
  ]) {
    assert.ok(readmeMd.includes(url), `README.md belum mencantumkan URL sumber ${url}`);
    assert.ok(libraryJs.includes(url), `data/library.js belum mencantumkan URL sumber ${url}`);
  }
});

test("dist hasil npm run build memuat seluruh berkas multi-kitab untuk hosting statis", () => {
  for (const relPath of [
    "index.html",
    "app.js",
    "styles.css",
    ".nojekyll",
    path.join("data", "content.js"),
    path.join("data", "fawaid.js"),
    path.join("data", "tauhid.js"),
    path.join("data", "library.js"),
    path.join("assets", "fonts", "noto-naskh-arabic-variable.ttf"),
    path.join("assets", "covers", "al-lulu-wal-marjan.jpg"),
    path.join("assets", "covers", "fawaidul-fawaid.jpg"),
    path.join("assets", "covers", "kitab-tauhid.jpg"),
  ]) {
    assert.ok(fs.existsSync(path.join(root, "dist", relPath)), `dist/${relPath} tidak ditemukan`);
  }
});
