import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const pdfPath = path.resolve(projectRoot, "..", "Muttafaqun Alaih Shahih Bukhari Muslim_text.pdf");
const outputPath = path.join(projectRoot, "data", "pdf-translations.json");
const reportPath = path.join(projectRoot, "reports", "pdf-translation-import.csv");
const currentDataPath = path.join(projectRoot, "data", "content.js");
const visualCorrectionsPath = path.join(projectRoot, "data", "mushala-pdf-visual-corrections.json");
const visualMushalaCorrections = new Map(Object.entries(JSON.parse(fs.readFileSync(visualCorrectionsPath, "utf8"))).map(([number, translation]) => [Number(number), translation]));
const temporaryText = path.join(os.tmpdir(), "muttafaqun-alaih-raw.txt");
const temporaryLayoutText = path.join(os.tmpdir(), "muttafaqun-alaih-layout.txt");
const mushalaRange = { start: 298, end: 400 };
const mushalaNumberBySourceRow = new Map([
  [48, 330], [82, 353], [84, 354], [108, 371], [110, 372], [134, 389],
]);
const reviewedMushalaTranslations = new Map([
  [299, `Jabir bin Abdillah berkata, "Rasulullah ﷺ bersabda: 'Aku diberi lima perkara yang tidak diberikan kepada seorang pun dari nabi-nabi sebelumku. 1) Aku ditolong melawan musuhku dengan ketakutan mereka sejauh sebulan perjalanan. 2) Bumi dijadikan untukku sebagai tempat sujud dan suci; maka di mana saja seorang laki-laki dari umatku mendapati waktu shalat hendaklah ia shalat. 3) Dihalalkan harta rampasan untukku. 4) Nabi-nabi sebelumku diutus khusus untuk kaumnya sedangkan aku diutus untuk seluruh manusia. 5) Dan, aku diberi (hak) syafa'at.'" (HR. Bukhari, Kitab: "Shalat" (8), Bab: Sabda Nabi "Bumi telah dijadikan untukku sebagai masjid dan suci" (56))`],
  [298, `Abu Dzar meriwayatkan, "Aku bertanya, 'Wahai Rasulullah ﷺ, masjid apakah yang pertama dibangun di muka bumi ini?' Beliau menjawab, 'Masjidil Haram.' Aku bertanya lagi, 'Kemudian apa?' Beliau menjawab, 'Masjidil Aqsha.' Aku bertanya lagi, 'Berapa lama selang waktu antara keduanya?' Beliau menjawab, 'Empat puluh tahun. Kemudian di mana saja kamu berada dan waktu shalat sudah datang maka shalatlah, karena di dalamnya ada keutamaan.'" (HR. Bukhari, Kitab: "Para Nabi" (60), Bab: Telah bercerita kepada kami Musa bin Ismail (10))`],
  [301, `Anas bin Malik meriwayatkan, "Nabi ﷺ tiba di Madinah lalu singgah di perkampungan Bani Amru bin Auf. Beliau tinggal di sana selama 14 malam. Kemudian beliau mengutus seseorang menemui Bani Najjar, maka mereka pun datang dengan menyandang pedang. Aku melihat Nabi ﷺ di atas tunggangannya dan Abu Bakar membonceng serta para pembesar Bani Najjar di sekelilingnya hingga sampai di sumur milik Abu Ayyub. Beliau suka segera shalat bila sudah masuk waktu shalat. Maka beliau shalat di kandang kambing. Kemudian beliau memerintahkan untuk membangun masjid. Beliau mengutus seseorang menemui pembesar Bani Najjar. Utusan itu menyampaikan, 'Wahai Bani Najjar, sebutkan berapa harga kebun kalian ini?' Mereka menjawab, 'Tidak, demi Allah, kami tidak akan menjualnya kecuali kepada Allah!'" Anas berkata, "Aku beritahu kalian bahwa di kebun itu ada banyak kuburan orang-orang musyrik, reruntuhan rumah, dan pohon-pohon kurma. Maka Nabi ﷺ memerintahkan untuk membongkar kuburan-kuburan tersebut, meratakan reruntuhan rumah, dan menebang pohon-pohon kurma lalu menjajarkannya di arah kiblat masjid. Lalu mereka membuat kusen pintu dari batu. Kemudian mereka memindahkan batu-batu besar sambil bersyair. Nabi ﷺ turut bekerja bersama mereka sambil mengucapkan, 'Ya Allah, tidak ada kebaikan kecuali kebaikan akhirat. Ampunilah kaum Anshar dan Muhajirin.'" (HR. Bukhari, Kitab: "Shalat" (8), Bab: Bolehkah menggali kuburan orang-orang musyrik jahiliyah dan dijadikan sebagai masjid? (48))`],
  [303, `Al-Bara' berkata, "Kami shalat bersama Rasulullah ﷺ menghadap ke Baitul Maqdis selama 16 atau 17 bulan, kemudian diubah menghadap ke kiblat (Ka'bah)." (HR. Bukhari, Kitab: "Tafsir" (65), Surat Al-Baqarah (2), Bab: Dan bagi tiap-tiap umat ada kiblatnya (sendiri) yang ia menghadap kepadanya (18))`],
  [304, `Abdullah bin Umar berkata, "Ketika orang-orang shalat Subuh di Quba, tiba-tiba datang seorang laki-laki dan berkata, 'Sungguh, tadi malam telah turun ayat kepada Rasulullah ﷺ. Beliau diperintahkan untuk menghadap ke arah Ka'bah, maka menghadaplah kalian ke sana.' Pada mulanya mereka menghadap Syam, lalu mereka berputar ke arah Ka'bah." (HR. Bukhari, Kitab: "Shalat" (8), Bab: Hal-hal yang berkaitan dengan kiblat (32))`],
  [316, `Hadits Sahl bin Sa'd As-Sa'idi. Abu Hazim bin Dinar berkata, "Ada beberapa orang menemui Sahl bin Sa'd As-Sa'idi setelah berdebat tentang mimbar: dari bahan apa dibuat. Mereka menanyakan hal itu kepadanya. Sahl lalu berkata, 'Demi Allah, akulah orang yang paling mengerti tentang masalah ini. Sungguh aku telah melihat hari pertama mimbar tersebut dipasang dan hari saat Rasulullah ﷺ duduk di atasnya. Rasulullah ﷺ mengutus orang untuk menemui seorang wanita Anshar (namanya sudah disebutkan oleh Sahl), beliau berpesan: Perintahkanlah budak laki-lakimu yang tukang kayu itu untuk membuat mimbar bertangga, untuk aku duduki saat berbicara kepada orang banyak. Lalu wanita tersebut memerintahkan budak laki-lakinya. Ia pun membuat mimbar dari batang kayu hutan. Setelah mimbar diberikan kepada wanita itu, ia mengirimnya kepada Rasulullah ﷺ. Maka beliau memerintahkan orang untuk meletakkan mimbar tersebut di sini. Lalu aku melihat Rasulullah ﷺ shalat di atasnya. Beliau bertakbir dalam posisi di atas mimbar lalu rukuk dalam posisi masih di atas mimbar. Kemudian beliau turun dengan mundur ke belakang, lalu sujud di dasar mimbar. Kemudian beliau mengulangi lagi hingga shalat selesai. Setelah selesai, beliau menghadap kepada orang banyak lalu bersabda: Wahai manusia, sesungguhnya aku berbuat seperti tadi agar kalian mengikuti dan dapat mengambil pelajaran tentang tata cara shalatku.'" (HR. Bukhari, Kitab: "Jumat" (11), Bab: Berkhotbah di atas mimbar (26))`],
  [342, `Ibnu Abbas berkata, "Aku mengetahui selesainya shalat Nabi ﷺ dari suara takbir setelah shalat." (HR. Bukhari, Kitab: "Azan" (10), Bab: Zikir setelah shalat (155))`],
  [359, `Abu Hurairah meriwayatkan dari Nabi ﷺ, beliau bersabda, "Api neraka mengadu kepada Rabbnya seraya berkata, 'Wahai Rabb, sebagian kami telah memakan sebagian yang lain!' Maka Allah memberinya izin dengan dua tarikan napas; sekali saat musim dingin dan sekali saat musim panas. Maka cuaca terpanas yang kalian rasakan berasal darinya, begitu juga cuaca terdingin yang kalian rasakan berasal darinya." (HR. Bukhari, Kitab: "Waktu-Waktu Shalat" (9), Bab: Berteduh ketika shalat Zuhur dalam keadaan sangat panas (9))`],
  [364, `Abdullah bin Umar meriwayatkan bahwa Rasulullah ﷺ bersabda, "Orang yang tidak melaksanakan shalat Ashar pada waktunya seperti orang yang dirampas keluarga dan hartanya." (HR. Bukhari, Kitab: "Waktu-Waktu Shalat" (9), Bab: Dosa bagi siapa yang meninggalkan shalat Ashar (14))`],
  [389, `Diriwayatkan dari Abu Hurairah bahwa ia mendengar Rasulullah ﷺ bersabda, "Bagaimana pendapat kalian seandainya ada sungai di depan pintu rumah salah seorang dari kalian, lalu dia mandi lima kali setiap hari? Apakah kalian menganggap masih akan ada kotoran yang tersisa padanya?" Para sahabat menjawab, "Tidak akan ada yang tersisa sedikit pun kotoran padanya." Lalu beliau bersabda, "Seperti itu pula shalat lima waktu; dengannya Allah akan menghapus semua kesalahan." (HR. Bukhari, Kitab: "Waktu-Waktu Shalat" (9), Bab: Shalat lima waktu adalah kafarah (6))`],
  [326, `Aisyah meriwayatkan bahwa Nabi ﷺ pernah shalat dengan mengenakan pakaian yang bergambar, lalu beliau bersabda, "Gambar-gambar pada pakaian ini menggangguku. Kembalikanlah kepada Abu Jahm dan bawakan untukku pakaian Anbijan (kain tebal yang tidak bergambar)." (HR. Bukhari, Kitab: "Azan" (10), Bab: Menoleh dalam shalat (93))`],
  [331, `Ibnu Umar meriwayatkan bahwa ketika perang Khaibar Nabi ﷺ bersabda, "Barang siapa memakan dari pohon ini, yaitu bawang putih, maka jangan sekali-kali mendekati masjid kami." (HR. Bukhari, Kitab: "Azan" (10), Bab: Penjelasan tentang bawang putih, bawang merah, dan bawang bakung (160))`],
  [332, `Diriwayatkan dari Anas, Abdul Aziz berkata, "Ada seorang laki-laki bertanya kepada Anas bin Malik, '(Pernyataan) apa yang pernah kamu dengar dari Nabi ﷺ tentang bawang putih?' Anas bin Malik menjawab, 'Nabi ﷺ bersabda: Barang siapa memakan dari pohon ini, maka jangan sekali-kali mendekat pada kami atau shalat bersama kami.'" (HR. Bukhari, Kitab: "Azan" (10), Bab: Penjelasan tentang bawang putih, bawang merah, dan bawang bakung (160))`],
  [333, `Jabir bin Abdullah meriwayatkan bahwa Nabi ﷺ bersabda, "Barang siapa memakan bawang putih atau bawang merah hendaklah ia menjauhi kami." Atau beliau mengatakan, "Hendaklah ia menjauhi masjid kami dan hendaklah ia tinggal di rumahnya." Nabi ﷺ pernah diberi seperiuk sayuran seperti kol. Kemudian beliau mencium aroma sesuatu lalu menanyakannya. Beliau diberitahu tentang bau tersebut. Maka beliau bersabda, "Sodorkanlah!" Yakni kepada para sahabat yang bersamanya. Ketika beliau melihat mereka enggan memakannya, beliau pun bersabda, "Makanlah! Sesungguhnya aku berbicara dengan orang yang tidak kalian ajak bicara." (HR. Bukhari, Kitab: "Azan" (10), Bab: Penjelasan tentang bawang putih, bawang merah dan bawang bakung (160))`],
  [335, `Abdullah bin Buhainah berkata, "Rasulullah ﷺ pernah mengimami kami shalat dua rakaat di antara shalat-shalat wajib. Tetapi kemudian beliau berdiri lagi dan tidak kembali duduk. Maka orang-orang berdiri mengikuti beliau. Ketika beliau akan menyelesaikan shalatnya dan kami menunggu beliau salam, beliau bertakbir sebelum salam, lalu sujud dua kali ketika duduk (tasyahud), kemudian salam." (HR. Bukhari, Kitab: "Sujud Sahwi (lupa)" (22), Bab: Penjelasan tentang sujud sahwi apabila berdiri dari rakaat kedua pada shalat fardhu (1))`],
  [337, `Abu Hurairah berkata, "Nabi ﷺ mengimami kami shalat Zhuhur hanya dua rakaat kemudian salam, lalu beliau mendekat ke sebatang kayu di bagian depan masjid dan meletakkan tangan di atasnya. Pada waktu itu di antara jamaah ada Abu Bakar dan Umar; keduanya segan untuk menegur Rasulullah ﷺ. Orang-orang pun segera keluar masjid sambil mengatakan, 'Shalatnya diqashar.' Di antara orang-orang itu ada laki-laki yang biasa dipanggil oleh Nabi ﷺ dengan Dzul-yadain. Ia bertanya, 'Wahai Nabi Allah, apakah engkau telah lupa atau memang shalatnya diqashar?' Beliau menjawab, 'Aku tidak lupa dan shalatnya tidak pula diqashar.' Para sahabat berkata, 'Tapi Anda telah lupa, wahai Rasulullah.' Beliau bersabda, 'Kalau begitu, benar apa kata Dzul-yadain.' Lalu beliau shalat dua rakaat kemudian salam. Kemudian beliau takbir dan sujud sebagaimana sujudnya waktu shalat, atau bahkan lebih lama lagi, kemudian mengangkat kepalanya dan bertakbir. Kemudian beliau sujud sebagaimana sujudnya, bahkan lebih lama lagi, kemudian mengangkat kepalanya dan bertakbir." (HR. Bukhari, Kitab: "Adab" (78), Bab: Hal-hal yang dibolehkan dalam hal mengingatkan manusia (59))`],
  [351, `Abu Qatadah berkata, "Ketika kami shalat bersama Nabi ﷺ, beliau mendengar suara gaduh orang-orang. Setelah shalat, beliau bertanya, 'Ada apa dengan kalian?' Mereka menjawab, 'Kami tergesa-gesa mendatangi shalat.' Beliau pun bersabda, 'Janganlah kalian berbuat seperti itu. Jika kalian mendatangi shalat maka datanglah dengan tenang. Apa yang kalian dapatkan dari shalat maka ikutilah, dan apa yang tertinggal maka sempurnakanlah.'" (HR. Bukhari, Kitab: "Azan" (10), Bab: Perkataan seseorang, "Kami ketinggalan shalat" (20))`],
  [353, `Abu Hurairah meriwayatkan bahwa Rasulullah ﷺ bersabda, "Barang siapa mendapatkan satu rakaat dari shalat berarti ia masih mendapatkan shalat itu." (HR. Bukhari, Kitab: "Waktu-Waktu Shalat" (9), Bab: Barang siapa mendapatkan satu rakaat shalat (29))`],
  [354, `Abu Mas'ud berkata, "Aku mendengar Rasulullah ﷺ bersabda, 'Jibril pernah turun lalu mengimami aku shalat. Maka aku shalat bersamanya, kemudian aku shalat bersamanya, kemudian aku shalat bersamanya, kemudian aku shalat bersamanya, kemudian aku shalat bersamanya.' Beliau menghitung dengan jari sebanyak lima shalat." (HR. Bukhari, Kitab: "Awal Penciptaan" (59), Bab: Zikirnya para Malaikat (6))`],
  [355, `Hadits Abu Mas'ud Al-Anshari. Diriwayatkan dari Ibnu Syihab bahwa Umar bin Abdul Aziz pada suatu hari mengakhirkan pelaksanaan shalat. Kemudian Urwah bin Az-Zubair datang menemuinya dan mengabarkan kepadanya bahwa Al-Mughirah bin Syu'bah pada suatu hari juga pernah mengakhirkan shalat ketika ia di Irak. Kemudian Abu Mas'ud Al-Anshari menemuinya seraya berkata, "Apa yang kamu lakukan ini, wahai Al-Mughirah? Bukankah kamu telah mengetahui bahwa Malaikat Jibril pernah turun lalu shalat, kemudian Rasulullah ﷺ shalat? Kemudian ia shalat lalu Rasulullah ﷺ shalat. Kemudian ia shalat lalu Rasulullah ﷺ shalat. Kemudian ia shalat lalu Rasulullah ﷺ shalat. Kemudian ia shalat lalu Rasulullah ﷺ shalat. Kemudian Jibril berkata, 'Dengan waktu-waktu shalat inilah aku diperintah agar engkau melaksanakannya.'" Lalu Umar bertanya kepada Urwah, "Perhatikanlah apa yang kamu katakan, apakah Jibril yang menentukan waktu shalat untuk Rasulullah ﷺ?" Urwah menjawab, "Begitulah Basyir bin Abu Mas'ud meriwayatkan dari ayahnya." (HR. Bukhari, Kitab: "Waktu-Waktu Shalat" (9), Bab: Waktu-waktu shalat dan keutamaannya (1))`],
  [356, `Aisyah meriwayatkan bahwa Rasulullah ﷺ pernah melaksanakan shalat Ashar, sementara cahaya matahari yang ada dalam kamarnya belum tampak. (HR. Bukhari, Kitab: "Waktu-Waktu Shalat" (9), Bab: Waktu-waktu shalat dan keutamaannya (1))`],
  [367, `Abu Hurairah meriwayatkan bahwa Rasulullah ﷺ bersabda, "Para malaikat penjaga malam dan malaikat penjaga siang bergantian mendatangi kalian. Mereka semua berkumpul saat shalat Fajar (Subuh) dan Ashar. Kemudian malaikat yang bermalam di antara kalian naik ke langit hingga Allah Ta'ala bertanya kepada mereka, dan Allah lebih mengetahui keadaan mereka, 'Dalam keadaan bagaimana kalian tinggalkan hamba-hamba-Ku?' Malaikat menjawab, 'Kami tinggalkan mereka dalam keadaan sedang shalat dan kami mendatangi mereka juga dalam keadaan sedang shalat.'" (HR. Bukhari, Kitab: "Waktu-Waktu Shalat" (9), Bab: Keutamaan shalat Ashar (16))`],
  [370, `Salamah berkata, "Kami pernah shalat Maghrib bersama Nabi ﷺ ketika matahari sudah tenggelam dan tidak terlihat." (HR. Bukhari, Kitab: "Waktu-Waktu Shalat" (9), Bab: Waktu Shalat Maghrib (18))`],
  [379, `Abu Barzah Al-Aslami pernah ditanya tentang waktu-waktu shalat. Ia berkata, "Nabi ﷺ melaksanakan shalat Zhuhur ketika matahari sudah condong, shalat Ashar saat seseorang kembali ke ujung kota Madinah sementara matahari masih terang. Aku lupa apa yang dijelaskannya tentang shalat Maghrib. Tidak jarang beliau mengakhirkan pelaksanaan shalat Isya hingga sepertiga malam akhir. Beliau tidak menyukai tidur sebelum shalat Isya dan mengobrol sesudahnya. Beliau melaksanakan shalat Subuh pada waktu ketika sudah selesai, seseorang dapat mengenali siapa yang shalat di sampingnya. Beliau membaca surat dalam shalat Subuh pada kedua rakaatnya, atau salah satunya, kira-kira 60 hingga 100 ayat." (HR. Bukhari, Kitab: "Azan" (10), Bab: Bacaan dalam shalat Subuh (104))`],
  [394, `Hadits Anas. Ashim berkata, "Aku bertanya kepada Anas tentang qunut sebelum rukuk. Aku tanyakan, 'Ada orang meyakini bahwa Anda qunut setelah rukuk?' Maka dia menjawab, 'Orang itu berdusta.' Kemudian ia bercerita kepada kami hadis dari Nabi ﷺ bahwa beliau pernah membaca doa qunut setelah rukuk untuk memohon kebinasaan orang-orang yang masih hidup dari Bani Sulaim. Ia berkata lagi, 'Beliau mengutus 40 atau 70, ia ragu jumlah pastinya, para penghafal Al-Qur'an kepada beberapa orang musyrikin. Beliau menawarkan para penghafal Al-Qur'an itu untuk mengajari mereka, namun mereka membantainya. Saat itu sudah ada perjanjian antara mereka dan Nabi ﷺ. Aku belum pernah melihat beliau marah seperti marahnya beliau terhadap para pembantai itu.'" (HR. Bukhari, Kitab: "Upeti/Pajak" (58), Bab: Doa seorang imam atas siapa yang melanggar perjanjian (8))`],
  [396, `Abu Raja' berkata, telah bercerita kepada kami Imran bin Hushain bahwa mereka pernah bersama Nabi ﷺ dalam suatu perjalanan. Mereka terus berjalan sepanjang malam hingga menjelang Subuh, lalu beristirahat dan tertidur sampai matahari sudah tinggi. Orang yang pertama kali bangun adalah Abu Bakar. Ia tidak membangunkan Rasulullah ﷺ sampai beliau terbangun sendiri. Kemudian Umar terbangun. Abu Bakar duduk dekat kepala beliau lalu bertakbir dengan mengeraskan suaranya hingga Nabi ﷺ terbangun. Kemudian beliau keluar lalu menunaikan shalat Subuh bersama kami. Sementara itu ada seorang laki-laki dari suatu kaum yang memisahkan diri dan tidak ikut shalat bersama kami. Setelah selesai, beliau bertanya, "Wahai fulan, apa yang menghalangimu untuk shalat bersama kami?" Orang itu menjawab, "Aku sedang junub." Lalu beliau memerintahkan orang itu untuk bertayamum dengan debu, lalu ia shalat. Kemudian Rasulullah ﷺ menyertakan aku berkendara bersama beliau untuk meneruskan perjalanan sampai kami merasakan kehausan yang sangat. Ketika kami sedang berjalan, ada seorang wanita yang menunggang untanya dengan kedua kakinya terjuntai di antara dua kantung besar berisi air. Kami bertanya kepadanya, "Di mana ada air?" Wanita itu menjawab, "Tidak ada air." Kami bertanya lagi, "Berapa jarak antara keluargamu dan air?" Ia menjawab, "Satu hari satu malam." Maka kami berkata, "Ayo kita temui Rasulullah ﷺ." Wanita itu bertanya, "Siapa itu Rasulullah?" Kami tidak menceritakan perihal Rasulullah kepadanya hingga kami menghadap Nabi ﷺ bersama wanita itu. Ia bercerita kepada beliau sebagaimana dia bercerita kepada kami, hanya saja ia menambahkan bahwa ia adalah seorang ibu dengan anak-anak yatim. Maka beliau meminta kantung air milik wanita itu, lalu mengusap tali penutupnya. Akhirnya kami yang berjumlah 40 orang laki-laki dalam keadaan kehausan dapat minum hingga puas, dan setiap orang memenuhi kantung air dan tempat minumnya. Hanya saja kami tidak memberi minum seekor unta, sementara kantung air itu masih penuh. Kemudian beliau berkata, "Bawalah kemari apa yang ada pada kalian." Maka dikumpulkanlah untuk wanita itu daging dan kurma-kurma. Ketika menjumpai keluarganya ia berkata, "Aku telah berjumpa dengan orang yang paling menakjubkan sihirnya, atau dia seorang nabi sebagaimana mereka mengakuinya." Lalu Allah Ta'ala memberi hidayah kepada kaum tersebut melalui wanita itu; ia masuk Islam, begitu juga kaumnya. (HR. Bukhari, Kitab: "Riwayat Hidup" (21), Bab: Tanda-tanda kenabian dalam Islam (25))`],
  [399, `Hadits dari Ibnu Umar, dari Hafsh bin Ashim. Ia berkata, "Ibnu Umar meriwayatkan kepada kami, 'Aku pernah menemani Nabi ﷺ dan aku tidak melihat beliau melaksanakan shalat sunah dalam safarnya. Allah berfirman: Sungguh, telah ada pada diri Rasulullah itu suri teladan yang baik bagimu.'" (Al-Ahzab: 21) (HR. Bukhari, Kitab: "Mengqashar Shalat" (18), Bab: Tidak melaksanakan shalat sunah sesudah dan sebelum shalat fardhu ketika safar (11))`],
  [400, `Anas berkata, "Aku shalat Zhuhur bersama Nabi ﷺ di Madinah sebanyak empat rakaat, sedangkan ketika di Dzul Hulaifah dua rakaat." (HR. Bukhari, Kitab: "Mengqashar Shalat" (18), Bab: Mengqashar shalat apabila telah keluar dari tempat tinggalnya (5))`],
  [310, `Sa'ad bin Abi Waqqash menceritakan bahwa Mush'ab bin Sa'ad berkata, "Aku shalat di samping ayahku. Aku merapatkan telapak tanganku dan meletakkannya di atas pahaku. Maka ayahku melarangku seraya berkata, 'Kami dahulu mengerjakan seperti itu lalu dilarang oleh Nabi ﷺ. Kami diperintahkan untuk meletakkan tangan pada lutut kami.'" (HR. Bukhari, Kitab: "Azan" (10), Bab: Meletakkan tangan di atas lutut ketika rukuk (110))`],
  [315, `Abu Qatadah Al-Anshari meriwayatkan bahwa Rasulullah ﷺ pernah shalat dengan menggendong Umamah binti Zainab binti Rasulullah ﷺ. Menurut riwayat Abu Al-Ash bin Rabi'ah bin Abdu Syamsi disebutkan, "Jika sujud beliau meletakkan anak itu dan bila berdiri beliau menggendongnya lagi." (HR. Bukhari, Kitab: "Shalat" (8), Bab: Menggendong anak kecil dalam shalat (106))`],
  [327, `Anas bin Malik meriwayatkan dari Nabi ﷺ, beliau bersabda, "Jika makan malam telah tersedia dan iqamat dikumandangkan, maka dahulukanlah makan malam." (HR. Bukhari, Kitab: "Makanan" (70), Bab: Apabila hidangan telah siap maka jangan tergesa-gesa karenanya (58))`],
  [328, `Anas bin Malik meriwayatkan bahwa Rasulullah ﷺ bersabda, "Apabila makan malam sudah dihidangkan, maka makanlah terlebih dahulu sebelum kalian shalat Maghrib. Janganlah kalian tergesa-gesa dalam menyelesaikan makan kalian." (HR. Bukhari, Kitab: "Azan" (10), Bab: Apabila makanan sudah siap dan shalat telah didirikan (42))`],
  [330, `Ibnu Umar berkata bahwa Rasulullah ﷺ bersabda, "Apabila makan malam seseorang dari kalian sudah dihidangkan sedangkan shalat sudah didirikan, maka dahulukanlah makan malam dan janganlah tergesa-gesa hingga dia menuntaskannya." (HR. Bukhari, Kitab: "Azan" (10), Bab: Apabila makanan sudah siap dan shalat telah didirikan (42))`],
  [334, `Abu Hurairah berkata, "Rasulullah ﷺ bersabda, 'Jika panggilan shalat (azan) dikumandangkan, setan lari sambil mengeluarkan kentut hingga ia tidak mendengar suara azan. Apabila panggilan azan telah selesai maka setan kembali. Bila iqamat dikumandangkan setan kembali berlari, dan jika iqamat telah selesai dia kembali lagi untuk mengganggu hati seseorang seraya berkata: Ingatlah ini dan itu, sesuatu yang tadinya tidak ia ingat. Demikianlah setan mengganggu sampai seseorang tidak tahu berapa rakaat ia shalat, apakah tiga atau empat rakaat. Hendaklah ia sujud dua kali setelah duduk (tasyahud).'" (HR. Bukhari, Kitab: "Sujud Sahwi (lupa)" (22), Bab: Apabila tidak tahu telah shalat berapa rakaat, tiga atau empat rakaat, bersujudlah dua kali sedang ia dalam keadaan duduk (6))`],
  [340, `Hadits Zaid bin Tsabit. Atha' bin Yasar pernah bertanya kepada Zaid bin Tsabit tentang sujud tilawah. Maka ia menceritakan bahwa ia pernah membaca surat An-Najm untuk Nabi ﷺ, namun beliau tidak sujud tilawah. (HR. Bukhari, Kitab: "Sujud Al-Qur'an (Sujud Tilawah)" (17), Bab: Barang siapa membaca As-Sajdah dan tidak sujud (6))`],
  [343, `Aisyah berkata, "Ada dua nenek dari Yahudi Madinah yang datang kepadaku. Keduanya berkata kepadaku, 'Sesungguhnya penghuni kubur ada yang disiksa di kubur mereka.' Namun, aku mengingkarinya, bahkan aku merasa tidak perlu mempercayai keduanya. Tak lama kemudian Nabi ﷺ datang, lalu aku ceritakan kepada beliau perihal ucapan dua nenek tersebut. Beliau bersabda, 'Mereka berdua benar. Sesungguhnya penghuni kubur diazab dengan azab yang dapat didengar oleh setiap binatang.' Setelah itu aku tidak pernah melihat beliau kecuali selalu memohon perlindungan dari siksa kubur ketika shalat." (HR. Bukhari, Kitab: "Doa-Doa" (80), Bab: Berlindung dari azab kubur (37))`],
  [344, `Aisyah berkata, "Aku mendengar Rasulullah ﷺ selalu meminta perlindungan dari fitnah Dajjal dalam shalatnya." (HR. Bukhari, Kitab: "Azan" (10), Bab: Doa sebelum salam (149))`],
  [347, `Diriwayatkan dari Warad, sekretaris Al-Mughirah bin Syu'bah. Ia berkata, "Al-Mughirah bin Syu'bah meminta aku menulis hadis untuk dikirim kepada Mu'awiyah bahwa Nabi ﷺ sering berdoa setiap selesai shalat fardhu: Tidak ada Ilah yang berhak diibadahi selain Allah semata, tidak ada sekutu bagi-Nya. Milik-Nya segala kerajaan dan milik-Nya segala pujian. Dia Mahakuasa atas segala sesuatu. Ya Allah, tidak ada yang bisa menahan apa yang Engkau berikan dan tidak ada yang dapat memberi apa yang Engkau tahan. Kekayaan orang yang kaya tidak bermanfaat di hadapan-Mu; dari-Mu asal semua kekayaan." (HR. Bukhari, Kitab: "Azan" (10), Bab: Zikir setelah shalat (155))`],
  [357, `Abu Hurairah meriwayatkan dari Nabi ﷺ, beliau bersabda, "Apabila panas sangat menyengat maka tunggulah hingga reda untuk shalat, sebab sengatan panas itu dari didihan Jahanam." (HR. Bukhari, Kitab: "Waktu-Waktu Shalat" (9), Bab: Berteduh ketika shalat Zuhur dalam keadaan sangat panas (9))`],
  [358, `Abu Dzar berkata, "Seorang muazin Nabi ﷺ telah mengumandangkan azan Zhuhur. Kemudian beliau bersabda, 'Tundalah, tundalah.' Atau beliau mengatakan, 'Tunggulah, tunggulah hingga kita melihat bayangan suatu benda.'" (HR. Bukhari, Kitab: "Waktu-Waktu Shalat" (9), Bab: Berteduh ketika shalat Zuhur dalam keadaan sangat panas (9))`],
  [362, `Hadits Anas bin Malik. Abu Umamah berkata, "Kami pernah shalat Zhuhur bersama Umar bin Abdul Aziz. Setelah selesai kami pergi menemui Anas bin Malik. Saat itu kami dapati mereka sedang shalat Ashar. Maka aku bertanya, 'Wahai paman, shalat apakah yang kamu kerjakan ini?' Dia menjawab, 'Shalat Ashar. Saat seperti inilah shalat Rasulullah ﷺ yang pernah kami lakukan bersamanya.'" (HR. Bukhari, Kitab: "Waktu-Waktu Shalat" (9), Bab: Waktu shalat Ashar (13))`],
  [365, `Ali berkata, "Ketika terjadi perang Ahzab, Rasulullah ﷺ bersabda, 'Semoga Allah memenuhi rumah dan kubur mereka dengan api, karena mereka telah menyibukkan kita hingga tidak melaksanakan shalat Al-Wustha.'" (HR. Bukhari, Kitab: "Jihad" (56), Bab: Mendoakan orang-orang musyrik dengan kekalahan dan kehancuran (98))`],
  [368, `Jarir bin Abdullah berkata, "Pada suatu malam kami pernah bersama Nabi ﷺ, lalu beliau melihat bulan purnama. Kemudian beliau bersabda, 'Sungguh, kalian akan melihat Rabb kalian sebagaimana kalian melihat bulan purnama ini. Kalian tidak akan saling berdesakan dalam melihat-Nya. Maka jika kalian mampu untuk tidak terlewat shalat sebelum terbit matahari dan sebelum terbenamnya, lakukanlah.' Beliau kemudian membaca ayat: Dan bertasbihlah sambil memuji Rabbmu sebelum terbit matahari dan sebelum terbenamnya." (QS. Qaf: 39) (HR. Bukhari, Kitab: "Waktu-Waktu Shalat" (9), Bab: Keutamaan shalat Ashar (16))`],
  [375, `Abu Musa berkata, "Aku dan sahabat-sahabatku yang ikut dalam perahu singgah di Buthhan, sedangkan Nabi ﷺ berada di Madinah. Setiap malam ada beberapa orang yang bergantian mengikuti Nabi ﷺ shalat Isya. Tibalah kesempatan aku dan sahabat-sahabatku bersama Nabi ﷺ. Saat itu beliau sedang sibuk dengan urusannya sehingga mengakhirkan shalat Isya hingga tengah malam. Kemudian Nabi ﷺ keluar lalu shalat bersama mereka. Selesai shalat beliau bersabda kepada orang-orang yang hadir, 'Tenanglah kalian dan bergembiralah! Sungguh, di antara nikmat Allah untuk kalian adalah pada waktu ini tidak ada seorang pun yang melaksanakan shalat Isya selain kalian.' Atau beliau bersabda, 'Tidak ada yang melaksanakan shalat pada waktu ini kecuali kalian.'" Abu Musa berkata, "Maka kami sangat gembira dengan apa yang kami dengar dari Rasulullah ﷺ." (HR. Bukhari, Kitab: "Waktu-Waktu Shalat" (9), Bab: Keutamaan Shalat Isya (22))`],
  [380, `Abu Hurairah berkata, "Aku mendengar Rasulullah ﷺ bersabda, 'Shalat berjamaah lebih utama dibanding shalat salah seorang dari kalian secara sendirian dengan 25 bagian. Malaikat malam dan malaikat siang berkumpul pada shalat Fajar.'" Abu Hurairah kemudian berkata, "Jika mau, silakan baca: Sesungguhnya shalat Fajar itu disaksikan oleh para malaikat." (QS. Al-Isra: 78) (HR. Bukhari, Kitab: "Azan" (10), Bab: Keutamaan shalat Subuh berjamaah (31))`],
  [383, `Abu Hurairah berkata, "Nabi ﷺ bersabda, 'Tidak ada shalat yang lebih berat bagi orang-orang munafik daripada shalat Subuh dan Isya. Seandainya mereka mengetahui kebaikan yang ada pada keduanya, tentulah mereka akan mendatanginya walau harus dengan merangkak. Sungguh, aku berkeinginan memerintahkan seorang muazin sehingga shalat ditegakkan dan memerintahkan seseorang memimpin orang-orang shalat. Kemudian aku menyalakan api untuk membakar rumah-rumah orang yang tidak pergi shalat berjamaah tanpa uzur.'" (HR. Bukhari, Kitab: "Azan" (10), Bab: Keutamaan shalat Isya berjamaah (34))`],
  [384, `Diriwayatkan dari Itban bin Malik. Ia termasuk sahabat Rasulullah ﷺ yang turut dalam Perang Badar dari kalangan Anshar. Ia pernah menemui Rasulullah ﷺ dan berkata, "Wahai Rasulullah, pandanganku sudah buruk, sedangkan aku sering mengimami shalat kaumku. Apabila turun hujan, air menggenangi lembah yang ada di antara aku dan mereka sehingga aku tidak bisa pergi ke masjid untuk memimpin shalat. Aku menginginkan Tuan mengunjungiku lalu shalat di rumahku, yang akan aku jadikan sebagai tempat shalat." Rasulullah ﷺ bersabda, "Akan kulakukan, insyaallah." Itban berkata, "Maka berangkatlah Rasulullah ﷺ dan Abu Bakar ke rumah Itban pada siang hari. Beliau meminta izin masuk lalu aku mengizinkannya. Beliau tidak duduk hingga masuk ke dalam rumah. Kemudian beliau bersabda, 'Mana tempat di rumahmu yang kamu sukai untuk aku gunakan shalat?' Maka aku tunjukkan sebuah tempat di bagian rumah. Lalu Nabi ﷺ berdiri dan bertakbir. Kami berdiri membuat saf di belakang beliau. Beliau shalat dua rakaat kemudian salam." Itban melanjutkan, "Lalu kami suguhkan makanan dari daging yang kami masak untuk beliau. Berkumpullah warga desa di rumahku dalam jumlah yang banyak. Salah seorang dari mereka berkata, 'Mana Malik bin Ad-Dukhaisyin atau Ibnu Ad-Dukhsyun?' Seseorang menjawab, 'Ia munafik, ia tidak mencintai Allah dan Rasul-Nya.' Maka Rasulullah ﷺ bersabda, 'Janganlah kamu berkata seperti itu. Bukankah kamu tahu ia telah mengucapkan la ilaha illallah untuk mengharap rida Allah?' Orang itu menjawab, 'Allah dan Rasul-Nya lebih tahu.'" Itban berkata lagi, "Kami melihat wajah dan nasihat beliau itu untuk kaum munafikin. Lalu Rasulullah ﷺ bersabda, 'Sesungguhnya Allah telah mengharamkan neraka bagi orang yang mengucapkan la ilaha illallah untuk mengharap rida Allah.'" (HR. Bukhari, Kitab: "Shalat" (8), Bab: Masjid di dalam rumah (46))`],
  [391, `Malik bin Al-Huwairits berkata, "Aku mendatangi Nabi ﷺ dalam rombongan kaumku. Kami tinggal bersama beliau selama 20 hari. Beliau adalah orang yang penuh kasih sayang. Ketika melihat kerinduan kami kepada keluarga, beliau bersabda, 'Kembalilah kepada mereka, bergabunglah bersama mereka, ajari mereka, dan shalatlah bersama mereka. Jika waktu shalat telah tiba, hendaklah salah seorang dari kalian mengumandangkan azan dan hendaklah yang paling tua di antara kalian menjadi imam.'" (HR. Bukhari, Kitab: "Azan" (10), Bab: Siapa yang mengatakan hendaknya salah seorang mengumandangkan azan pada waktu safar (17))`],
  [341, `Hadits Abu Hurairah. Abu Rafi' berkata, "Aku pernah shalat Isya bersama Abu Hurairah. Ia membaca idzas-sama'un-syaqqat lalu sujud. Lalu aku bertanya, 'Apa ini?' Ia menjawab, 'Aku pernah sujud di belakang Abu Al-Qashim (Nabi ﷺ) setelah membaca surah tersebut, dan aku akan selalu sujud karena membacanya hingga aku berjumpa dengannya.'" (HR. Bukhari, Kitab: "Azan" (10), Bab: Bacaan dalam shalat Isya adalah dengan As-Sajdah (101))`],
  [345, `Aisyah, istri Nabi ﷺ, meriwayatkan bahwa Rasulullah ﷺ di dalam shalat selalu membaca doa, "Ya Allah, aku berlindung kepada-Mu dari siksa kubur, aku berlindung kepada-Mu dari fitnah Al-Masih Dajjal, dan aku berlindung kepada-Mu dari fitnah kehidupan dan fitnah kematian. Ya Allah, aku berlindung kepada-Mu dari perbuatan dosa dan utang." Tiba-tiba ada seseorang bertanya kepada beliau, "Kenapa Anda banyak meminta perlindungan dari utang?" Beliau menjawab, "Sesungguhnya seseorang apabila berutang, ia akan cenderung berkata dusta dan berjanji lalu mengingkari." (HR. Bukhari, Kitab: "Azan" (10), Bab: Doa sebelum salam (149))`],
  [366, `Jabir bin Abdullah meriwayatkan bahwa pada perang Khandaq, Umar bin Khatthab tiba setelah matahari terbenam lalu mengumpat orang-orang kafir Quraisy. Ia berkata, "Wahai Rasulullah, aku belum shalat Ashar hingga matahari hampir terbenam!" Maka Nabi ﷺ bersabda, "Demi Allah, aku juga belum melaksanakannya." Kemudian kami menuju Buthhan. Beliau berwudhu dan kami pun ikut berwudhu, lalu shalat Ashar setelah matahari terbenam, dan setelah itu shalat Maghrib. (HR. Bukhari, Kitab: "Waktu-Waktu Shalat" (9), Bab: Melaksanakan shalat berjamaah dengan kaum muslimin setelah waktu habis (36))`],
  [376, `Ibnu Abbas berkata, "Pernah suatu malam Rasulullah ﷺ mengakhirkan shalat Isya hingga banyak orang tertidur, kemudian mereka terbangun, lalu tertidur lagi, kemudian terbangun lagi. Umar bin Khatthab berdiri dan berkata, 'Shalat!' Maka Nabi ﷺ kemudian keluar. Sekarang aku bisa melihat beliau. Kepala beliau basah meneteskan air dan beliau meletakkan tangan di kepalanya, kemudian bersabda, 'Seandainya tidak akan memberatkan umatku, niscaya aku perintahkan mereka melaksanakan shalat Isya seperti waktu sekarang ini.'" Ibnu Juraij kemudian menanyakan kepada Atha' untuk memastikan bagaimana Nabi ﷺ meletakkan tangannya di kepalanya sebagaimana yang diberitakan oleh Ibnu Abbas. Maka Atha' merenggangkan sedikit jari-jarinya kemudian meletakkan ujung jarinya di sisi kepala. Kemudian ia menekannya sambil menggerakkan ke sekeliling kepala hingga ibu jarinya menyentuh ujung telinga, dimulai dari pelipis ke arah jenggot. Ia melakukan itu tanpa mengurangi dan tanpa mencengkeram, hanya seperti itu saja. Lalu beliau bersabda, "Seandainya tidak akan memberatkan umatku, niscaya aku perintahkan mereka melaksanakan shalat Isya seperti waktu sekarang ini." (HR. Bukhari, Kitab: "Waktu-Waktu Shalat" (9), Bab: Tidur sebelum Isya bagi siapa yang tertidur (24))`],
]);

const pdftotextCandidates = [
  "C:\\Program Files\\Git\\mingw64\\bin\\pdftotext.exe",
  "pdftotext",
];

function findPdftotext() {
  for (const candidate of pdftotextCandidates) {
    if (path.isAbsolute(candidate) && fs.existsSync(candidate)) return candidate;
    try {
      execFileSync(candidate, ["-v"], { stdio: "ignore" });
      return candidate;
    } catch { /* try the next candidate */ }
  }
  throw new Error("pdftotext tidak ditemukan. Instal Poppler/Xpdf atau gunakan versi yang tersedia bersama Git for Windows.");
}

function csv(value) {
  const text = String(value ?? "");
  return /[",\r\n]/u.test(text) ? `"${text.replaceAll("\"", "\"\"")}"` : text;
}

function normalizePdfText(value) {
  return value
    .replace(/\r/gu, "")
    .replace(/[“”]/gu, "\"")
    .replace(/[‘’]/gu, "'")
    .replace(/\bNabl\b/gu, "Nabi")
    .replace(/\bRasuiullah\b/giu, "Rasulullah")
    .replace(/\b(Nabi|Rasulullah)\s+(?:[0-9jJgsM£$§|®«»^@%]{1,6}|ffi)(?=\s|[,.;:!?])\s*/giu, "$1 ﷺ ")
    .replace(/ﷺ\s+(?:[0-9jJgsM£$§|®«»^@%]{1,6})(?=\s|[,.;:!?])\s*/giu, "ﷺ ")
    .replace(/\bNabi ﷺ beliau\b/giu, "Nabi ﷺ")
    .replace(/\s+(?:m|ms|ss|s®|®s|®5?|g&|s@>|ass|a®|ess|<s&|«\$|@)\s+(?=(?:berkata|meriwayatkan|mengisahkan)\b)/giu, " ")
    .replace(/\(«\)\)/gu, "(6))")
    .replace(/\s*\(»AiO\)\s*/gu, " ")
    .replace(/\bsalah seorang dan kami\b/giu, "salah seorang dari kami")
    .replace(/\b(?:Dabir|3abir)\b/gu, "Jabir")
    .replace(/\bDibril\b/gu, "Jibril")
    .replace(/\bDarir\b/gu, "Jarir")
    .replace(/\bDika\b/gu, "Jika")
    .replace(/\b3ika\b/gu, "Jika")
    .replace(/\bDarak\b/gu, "Jarak")
    .replace(/\bZaidbin\b/gu, "Zaid bin")
    .replace(/\bAbuHurairah\b/gu, "Abu Hurairah")
    .replace(/\bUmarterbangun\b/gu, "Umar terbangun")
    .replace(/\bZhuhurbersama\b/gu, "Zhuhur bersama")
    .replace(/\bsaiah\b/giu, "salah")
    .replace(/\bKftab\b/gu, "Kitab")
    .replace(/\bAlah\b/gu, "Allah")
    .replace(/\bmeriwayatakan\b/giu, "meriwayatkan")
    .replace(/\bingot\b/giu, "ingat")
    .replace(/\bhujun\b/giu, "hujan")
    .replace(/\bbogus\b/giu, "bagus")
    .replace(/\bDanganlah\b/gu, "Janganlah")
    .replace(/\bBukankan\b/gu, "Bukankah")
    .replace(/\brtu\b/giu, "itu")
    .replace(/\bsatam\b/giu, "salam")
    .replace(/\blag!\b/giu, "lagi")
    .replace(/\bMakanlahl\b/gu, "Makanlah")
    .replace(/\bmengharapkah\b/giu, "mengharapkan")
    .replace(/\bberuluk salam\b/giu, "mengucapkan salam")
    .replace(/\bsaj'a\b/giu, "saja")
    .replace(/\bseorangpun\b/giu, "seorang pun")
    .replace(/\bkedaanduduk\b/giu, "keadaan duduk")
    .replace(/\bbersujudtah\b/giu, "bersujudlah")
    .replace(/\bibukul\b/giu, "ibuku!")
    .replace(/\bdmiadkirainkaann\b/giu, "makanan")
    .replace(/\bsaiamnya\b/giu, "salamnya")
    .replace(/\bAI\*Ash\b/gu, "Al-Ash")
    .replace(/\bId ilaha illalldh\b/gu, "la ilaha illallah")
    .replace(/\b16 ildha illallQh\b/gu, "la ilaha illallah")
    .replace(/\btsya\b/giu, "Isya")
    .replace(/\b3uraij\b/gu, "Juraij")
    .replace(/\bla(?=\s+(?:menjawab|hanya|tidak|pernah|melakukan|munafik)\b)/gu, "Ia")
    .replace(/\bsebelumsalam\b/giu, "sebelum salam")
    .replace(/\bdidalamrumah\b/giu, "di dalam rumah")
    .replace(/\b(?:as|ass|an|sms|css|gg|ss\$?|Wi|991|m)\s+(?=(?:berkata|meriwayatkan|mengaku|pernah)\b)/giu, "")
    .replace(/\s+(?:as|ass|an|sms|css|gg|ss\$?|Wi|991|m)(?=\s*[,.;])/giu, "")
    .replace(/\bbeliau\s+(?:jgg|\$g)\s+(?=\p{L})/giu, "beliau ")
    .replace(/\b(Rasulullah|Nabi)(?! ﷺ)\s+[\^$]+\s*/giu, "$1 ﷺ ")
    .replace(/\b(Rasulullah|Nabi)(?! ﷺ)\s+(?:ig|jgi|jgj|jgjj|jg|Sjg|M)(?=\s|[,.;:!?])\s*/giu, "$1 ﷺ ")
    .replace(/\b(Rasulullah|Nabi)(?! ﷺ)\s+(?=(?:bersabda|berkata|pernah|shalat|membaca|melaksanakan|melihat|mendengar|mengimami|keluar|seraya|ketika|dalam|beliau|saat|dan)\b)/giu, "$1 ﷺ ")
    .replace(/\bRasulullah(?! ﷺ)(?=[,.:;])/giu, "Rasulullah ﷺ")
    .replace(/\bpemah\b/giu, "pernah")
    .replace(/\btidakakan\b/giu, "tidak akan")
    .replace(/Buthhan,u\b/gu, "Buthhan,")
    .replace(/,\s*(?=lalu\b)/giu, ", ")
    .replace(/\bNabi(?=bersabda)/giu, "Nabi ")
    .replace(/\s*&\s*(?=(?:dan|berkata)\b)/giu, " ")
    .replace(/\s*\*\s*/gu, " ")
    .replace(/(?<=[\p{L}"'.)])(?:[1-9]|1\d)(?=\s)/gu, "")
    .replace(/,\s*(?=\p{L})/gu, ", ")
    .replace(/Bab:\s*(?=\p{L})/gu, "Bab: ")
    .replace(/"\s*\(\s*(\d+)\s*\)/gu, '" ($1)')
    .replace(/"Doa-Doa\s+\(/gu, '"Doa-Doa" (')
    .replace(/masih\s+\)\s+menunggunya/giu, "masih menunggunya")
    .replace(/([\p{L}])-\s+(?=[\p{L}])/gu, "$1-")
    .replace(/\s+/gu, " ")
    .replace(/\s+([,.;:!?])/gu, "$1")
    .trim();
}

function looksIndonesian(line) {
  const common = line.match(/\b(?:Allah|Nabi|Nabl|Rasulullah|Beliau|Aku|Saya|Kami|Kita|Ia|Dia|Mereka|Engkau|Seorang|berkata|bertanya|menjawab|bersabda|meriwayatkan|bahwa|barang|siapa|ketika|kepada|maka|dengan|tidak|telah|akan|adalah|ialah|orang|dari|dan|yang|kalian|atas|dalam|untuk|pada|sebagai|kitab|bab|hadits|hadis|ini|itu|pun|oleh|agar|karena|jika|bila|hingga|sampai|lalu|kemudian|seraya|tempatnya|neraka|surga|shalat|zakat|puasa|iman|Islam|di|ke)\b/giu)?.length ?? 0;
  const words = line.match(/[A-Za-zÀ-ÿ]{3,}/gu)?.length ?? 0;
  const noise = line.match(/[{}<>^$\\]/gu)?.length ?? 0;
  return common >= 1 && words >= 2 && noise <= 1;
}

function meaningfulWords(value) {
  const stop = new Set(["yang", "dan", "dari", "dengan", "untuk", "pada", "dalam", "adalah", "ialah", "maka", "telah", "akan", "tidak", "orang", "beliau", "nabi", "rasulullah", "allah", "hadits", "hadis", "kitab", "bab"]);
  return new Set((value.toLocaleLowerCase("id").match(/[a-zà-ÿ]{4,}/gu) ?? []).filter((word) => !stop.has(word)));
}

function similarity(left, right) {
  const a = meaningfulWords(left);
  const b = meaningfulWords(right);
  if (!a.size || !b.size) return 0;
  let shared = 0;
  for (const word of a) if (b.has(word)) shared++;
  return shared / Math.min(a.size, b.size);
}

function trimOcrPrefix(line) {
  const narrator = line.match(/\b(?:Diriwayatkan|Hadits|Aisyah|Anas|Abu|Abdullah|Ibnu|Jabir|Utsman|Zaid|Sa'ad|Sahl|Maimunah|Malik|Salamah|Rafi'|Umar|Ali|Al-Bara')\b/u);
  if (!narrator || narrator.index === 0) return line;
  return looksIndonesian(line.slice(0, narrator.index)) ? line : line.slice(narrator.index);
}

function extractCandidate(block) {
  const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
  const citationIndexes = lines.flatMap((line, index) => /\(?HR\./iu.test(line) ? [index] : []);
  if (citationIndexes.length !== 1) return { reason: `sitasi-${citationIndexes.length}` };

  const citationIndex = citationIndexes[0];
  let start = -1;
  for (let index = 0; index < citationIndex; index++) {
    if (!looksIndonesian(lines[index])) continue;
    const nearby = lines.slice(index, Math.min(citationIndex, index + 3)).filter(looksIndonesian).length;
    if (nearby >= 2 || citationIndex - index <= 2) {
      start = index;
      break;
    }
  }
  if (start < 0) return { reason: "awal-terjemahan-tidak-ditemukan" };

  let end = citationIndex;
  while (end + 1 < lines.length && end - citationIndex < 12 && !/^(?:Penjelasan|HAD\s*ITS|BAB\b)/iu.test(lines[end + 1])) {
    end++;
    if (/\)\)?\s*$/u.test(lines[end])) break;
  }
  if (!/\)\)?\s*$/u.test(lines[end])) return { reason: "sitasi-tidak-lengkap" };
  const selectedLines = lines.slice(start, end + 1).filter((line) => !/^\d{1,4}$/u.test(line));
  selectedLines[0] = trimOcrPrefix(selectedLines[0]);
  const bodyLines = selectedLines.filter((line) => !/\(?HR\./iu.test(line));
  const hasPdfNoise = bodyLines.some((line) => {
    const common = looksIndonesian(line);
    const isolatedCapitals = line.match(/\b[A-Z]\b/gu)?.length ?? 0;
    return !common && (/[[\]{}<>^\\]/u.test(line) || isolatedCapitals >= 2);
  });
  if (hasPdfNoise) return { reason: "noise-pdf-di-tengah-terjemahan" };
  const translation = normalizePdfText(selectedLines.join(" "));
  if (translation.length < 45 || !/\b(?:Allah|Nabi|Rasulullah|Beliau)\b/iu.test(translation)) {
    return { reason: "terjemahan-terlalu-pendek-atau-tidak-valid" };
  }
  return { translation };
}

function extractLayoutCandidate(block) {
  const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
  const citationIndex = lines.findIndex((line) => /Bukhari/iu.test(line));
  if (citationIndex < 0) return { reason: "sitasi-bukhari-tidak-ditemukan" };

  const narratorPattern = /(?:\bmeriwayatkan\b|\bberkata\b|\bbersabda\b|^Diriwayatkan\b|^Hadits\s+(?!ini\b))/iu;
  const start = lines.findIndex((line, index) => index < citationIndex && narratorPattern.test(line));
  if (start < 0) return { reason: "awal-terjemahan-layout-tidak-ditemukan" };

  let end = citationIndex;
  while (end + 1 < lines.length && end - citationIndex < 10 && !/^(?:Penjelasan|HAD|BAB\b)/iu.test(lines[end + 1])) {
    end++;
    if (/\)\)?\s*$/u.test(lines[end])) break;
  }

  const body = lines.slice(start, citationIndex).filter((line) => {
    const latinWords = line.match(/[A-Za-zÀ-ÿ]{2,}/gu)?.length ?? 0;
    return narratorPattern.test(line) || (latinWords >= 2 && looksIndonesian(line));
  });
  const citation = lines.slice(citationIndex, end + 1).filter((line) => /[A-Za-zÀ-ÿ]{2,}/u.test(line) || /^\(?\d+\)?\)?$/u.test(line));
  const translation = normalizePdfText([...body, ...citation].join(" "));
  if (translation.length < 45 || !/\b(?:Allah|Nabi|Rasulullah|Beliau|shalat)\b/iu.test(translation)) {
    return { reason: "terjemahan-layout-terlalu-pendek-atau-tidak-valid" };
  }
  return { translation };
}

function readColumnsInPrintOrder(value) {
  return value.split("\f").map((page) => {
    const lines = page.split("\n");
    const left = lines.map((line) => line.slice(0, 52)).join("\n");
    const right = lines.map((line) => line.slice(52)).join("\n");
    return `${left}\n${right}`;
  }).join("\n");
}

function collectCandidates(value, markerPattern, extractor = extractCandidate) {
  const markers = [...value.matchAll(markerPattern)];
  const found = new Map();
  for (let index = 0; index < markers.length; index++) {
    const marker = markers[index];
    const number = Number(marker[1]);
    if (number < 1 || number > 1906) continue;
    const end = markers[index + 1]?.index ?? value.length;
    found.set(number, extractor(value.slice(marker.index + marker[0].length, end)));
  }
  return found;
}

if (!fs.existsSync(pdfPath)) throw new Error(`PDF tidak ditemukan: ${pdfPath}`);
const pdftotext = findPdftotext();
execFileSync(pdftotext, ["-raw", "-enc", "UTF-8", pdfPath, temporaryText], { stdio: "inherit" });
execFileSync(pdftotext, ["-layout", "-enc", "UTF-8", pdfPath, temporaryLayoutText], { stdio: "inherit" });

const raw = fs.readFileSync(temporaryText, "utf8");
const layout = readColumnsInPrintOrder(fs.readFileSync(temporaryLayoutText, "utf8"));
const currentData = JSON.parse(fs.readFileSync(currentDataPath, "utf8")
  .replace(/^window\.AL_LULU_DATA\s*=\s*/u, "")
  .replace(/;\s*$/u, ""));
const currentEntries = currentData.chapters.flatMap((chapter) => chapter.entries).filter((entry) => entry.kind === "hadith");
const currentByNumber = new Map();
for (const entry of currentEntries) {
  const correctedNumber = entry.sourceFile === "006.htm"
    ? mushalaNumberBySourceRow.get(entry.sourceRow) ?? entry.number
    : entry.number;
  if (!Number.isInteger(correctedNumber) || correctedNumber < 1 || correctedNumber > 1906) continue;
  const list = currentByNumber.get(correctedNumber) ?? [];
  list.push(entry);
  currentByNumber.set(correctedNumber, list);
}
// The PDF text layer renders headings inconsistently (for example HAD1TS, K.E, ICE, or KE').
const strictMarkerPattern = /H\s*A\s*D\s*[I1l]\s*T\s*S?\s+(?:K\s*[.'’]?\s*E|I\s*C\s*E)\s*[-.'’]?\s*(\d{1,4})\s*:?/giu;
const layoutMarkerPattern = /H\s*A\s*D\s*[I1l]\s*T\s*S?[^\d\n]{0,18}(\d{1,4})\s*:?/giu;
const rawCandidates = collectCandidates(raw, strictMarkerPattern);
const layoutCandidates = collectCandidates(layout, layoutMarkerPattern);
const lenientLayoutCandidates = collectCandidates(layout, layoutMarkerPattern, extractLayoutCandidate);
const candidates = new Map();
for (let number = 1; number <= 1906; number++) {
  const rawCandidate = rawCandidates.get(number);
  const strictLayoutCandidate = layoutCandidates.get(number);
  const layoutCandidate = strictLayoutCandidate?.translation
    ? strictLayoutCandidate
    : lenientLayoutCandidates.get(number);
  const preferLayout = number >= mushalaRange.start && number <= mushalaRange.end && layoutCandidate?.translation;
  const reviewedTranslation = visualMushalaCorrections.get(number) ?? reviewedMushalaTranslations.get(number);
  const selected = visualMushalaCorrections.has(number)
    ? { translation: visualMushalaCorrections.get(number) }
    : reviewedTranslation
      ? { translation: normalizePdfText(reviewedTranslation) }
      : rawCandidate?.translation ? rawCandidate
        : preferLayout ? layoutCandidate : rawCandidate;
  if (selected) candidates.set(number, [selected]);
}

const translations = {};
const report = [["number", "status", "reason", "characters"]];
for (let number = 1; number <= 1906; number++) {
  const valid = (candidates.get(number) ?? []).filter((item) => item.translation);
  const unique = [...new Map(valid.map((item) => [item.translation, item])).values()];
  const current = currentByNumber.get(number) ?? [];
  const reviewedTranslation = visualMushalaCorrections.get(number) ?? reviewedMushalaTranslations.get(number);
  const matchScore = unique.length === 1 && current.length === 1
    ? similarity(unique[0].translation, current[0].originalTranslation || current[0].translation)
    : 0;
  const currentLength = current.length === 1 ? (current[0].originalTranslation || current[0].translation).length : 0;
  const lengthRatio = unique.length === 1 && currentLength ? unique[0].translation.length / currentLength : 0;
  const isMushala = number >= mushalaRange.start && number <= mushalaRange.end;
  const accepted = reviewedTranslation || (
    matchScore >= (isMushala ? .1 : .18)
    && lengthRatio >= (isMushala ? .35 : .65)
    && lengthRatio <= (isMushala ? 2.2 : 1.8)
  );
  if (unique.length === 1 && current.length === 1 && accepted) {
    translations[number] = {
      translation: unique[0].translation,
      source: path.basename(pdfPath),
      confidence: "high",
      similarity: Number(matchScore.toFixed(3)),
      lengthRatio: Number(lengthRatio.toFixed(3)),
    };
    report.push([number, "matched", `similarity-${matchScore.toFixed(3)}|length-${lengthRatio.toFixed(3)}`, unique[0].translation.length]);
  } else {
    const reasons = (candidates.get(number) ?? []).map((item) => item.reason).filter(Boolean);
    const reason = current.length !== 1
      ? `nomor-html-${current.length}`
      : unique.length > 1
        ? "beberapa-kandidat"
        : unique.length === 1
          ? `score-${matchScore.toFixed(3)}|length-${lengthRatio.toFixed(3)}`
          : reasons.join("|") || "nomor-tidak-terbaca";
    report.push([number, "review", reason, ""]);
  }
}

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.mkdirSync(path.dirname(reportPath), { recursive: true });
fs.writeFileSync(outputPath, `${JSON.stringify({ version: 1, source: path.basename(pdfPath), translations }, null, 2)}\n`);
fs.writeFileSync(reportPath, `${report.map((row) => row.map(csv).join(",")).join("\n")}\n`);

console.log(JSON.stringify({ matched: Object.keys(translations).length, review: 1906 - Object.keys(translations).length, outputPath, reportPath }, null, 2));
