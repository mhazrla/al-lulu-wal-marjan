import fs from "node:fs";
import path from "node:path";

export function writeLibrary(rootDir = process.cwd()) {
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
      sources: {
        arabicUrl: "https://archive.org/details/03_20220504_20220504_1121",
        arabicLabel: "Teks Arab (Archive.org)",
        translationUrl: "https://archive.org/details/MuttafaqunAlaihShahihBukhariMuslim_201902",
        translationLabel: "Terjemahan Indonesia (Archive.org)"
      },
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
      sources: {
        arabicUrl: "https://archive.org/details/alfawaed_201511",
        arabicLabel: "Teks Arab (Archive.org)",
        translationUrl: "https://archive.org/download/kumpulan-buku-islami/Fawaidul%20Fawaid%20Ibnu%20Qayyim.pdf",
        translationLabel: "Terjemahan Indonesia (Archive.org PDF)"
      },
      data: window.FAWAID_DATA
    });
  }
  if (window.TAUHID_DATA) {
    var tStats = window.TAUHID_DATA.stats || { chapters: 67, totalPlannedChapters: 67, entries: 67 };
    var tComplete = tStats.chapters >= tStats.totalPlannedChapters;
    kitabs.push({
      id: "tauhid",
      title: "Kitab Tauhid",
      titleArabic: "كتاب التوحيد",
      cover: "assets/covers/kitab-tauhid.jpg",
      coverWidth: 480,
      coverHeight: 733,
      author: "Syaikh Muhammad bin 'Abdul Wahhab",
      tahqiq: "Dr. Daghsy bin Syabib al-'Ajmi",
      publisher: "Maktab Dakwah Unaizah (Terj. M. Yusuf Harun, M.A.)",
      arabicPublisher: "Kementerian Wakaf Qatar",
      subtitle: "Hak Allah atas hamba-Nya: hakikat tauhid, keutamaannya, dan segala bentuk syirik yang merusaknya",
      chapterNoun: "Bab",
      entryNoun: "Bab",
      entryPlural: "bab",
      statusText: tComplete
        ? "Lengkap · " + tStats.chapters + " bab"
        : "Bertahap · Bab 1-" + tStats.chapters + " dari " + tStats.totalPlannedChapters + " bab",
      sources: {
        arabicUrl: "https://archive.org/details/fp161116_202604",
        arabicLabel: "Teks Arab (Archive.org)",
        translationUrl: "https://www.islamicbook.ws/indonesian/indonesian-06.pdf",
        translationLabel: "Terjemahan Indonesia (PDF)"
      },
      data: window.TAUHID_DATA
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
}
