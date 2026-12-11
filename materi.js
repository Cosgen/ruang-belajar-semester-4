"use strict";

const guidedLessons = [
  {
    id: "STSI4204", title: "Analisis dan Visualisasi Data", time: "11.30–13.00 WITA",
    source: "MSIM4310 · Modul 1 · Kegiatan Belajar 1", file: "MSIM4310/MSIM4310_M1.pdf#page=5",
    lesson: "Rata-rata dan median",
    analogy: "Bayangkan lima paket tiba dalam 9, 10, 11, 12, dan 13 menit. Rata-rata seperti membagi total waktu secara merata. Median seperti menunjuk paket yang berdiri tepat di tengah barisan waktu yang sudah diurutkan.",
    steps: [
      "Jumlahkan semua waktu. Hasilnya 55 menit. Bagi 55 dengan 5 paket, sehingga rata-ratanya 11 menit.",
      "Lihat angka ke-3 dari lima angka yang sudah diurutkan. Mediannya 11 menit. Untuk jumlah data genap, rata-ratakan dua angka di tengah.",
      "Kalau paket terakhir butuh 38 menit, coba tebak apa yang berubah. Perhatikan jumlah total dan posisi tengah."
    ],
    extra: "Modus adalah nilai atau kategori yang paling sering muncul. Jangkauan adalah nilai terbesar dikurangi nilai terkecil. Jika dua kelompok punya rata-rata yang sama, simpangan baku yang lebih kecil menunjukkan nilai yang lebih rapat di sekitar rata-rata."
  },
  {
    id: "STSI4208", title: "Analisis dan Perancangan Sistem", time: "13.45–15.15 WITA · Esai",
    source: "MSIM4302 · Modul 3 · Kegiatan Belajar 1–2", file: "MSIM4302/MSIM4302_M3.pdf#page=4",
    lesson: "Mengubah keluhan menjadi kebutuhan sistem",
    analogy: "Bayangkan kamu memesan lemari. Kamu mulai dengan kebutuhan seperti muat 20 buku dan bisa dikunci. Ukuran engsel dan bahan pintu bisa ditentukan setelah tujuan dan batasannya jelas.",
    steps: [
      "Mulai dari masalah yang dialami pengguna. Contoh: petugas sering mencatat dua peminjaman untuk satu buku yang sama.",
      "Tulis kemampuan yang harus disediakan sistem. Contoh: tampilkan status ketersediaan dan tolak peminjaman jika buku masih dipinjam.",
      "Tuliskan cara membuktikannya. Coba ajukan peminjaman pada buku yang masih dipinjam dan periksa apakah sistem menolaknya."
    ],
    extra: "Dalam esai, sebutkan masalah dan pengguna yang terdampak, lalu kaitkan usulan dengan bukti bahwa kebutuhannya terpenuhi."
  },
  {
    id: "STPL4211", title: "Sistem Informasi Perencanaan", time: "15.30–17.00 WITA",
    source: "PWKL4209 · Modul 1–2 · Pengertian dasar dan informasi tata ruang", file: "PWKL4209/PWKL4209_M1.pdf#page=3",
    lesson: "Memilih informasi yang membantu keputusan",
    analogy: "Bayangkan kamu mencari lokasi warung. Peta jalan menunjukkan akses. Jumlah orang di sekitar memberi gambaran calon pembeli. Informasi banjir menunjukkan risiko. Masing-masing membantu menjawab pertanyaan yang berbeda.",
    steps: [
      "Tentukan keputusan yang harus dibuat. Contoh: pilih lokasi fasilitas kesehatan untuk warga.",
      "Pilih data yang sesuai. Persebaran penduduk membantu melihat kebutuhan, jaringan jalan membantu menilai akses, dan data lingkungan membantu menilai risiko lokasi.",
      "Bandingkan semua calon lokasi dengan kriteria yang sama. Jelaskan bagaimana tiap data mendukung pilihanmu."
    ],
    extra: "Mulai dari pertanyaan yang perlu dijawab. Data ekonomi, kependudukan, penggunaan lahan, dan lingkungan punya fungsi yang berbeda dalam menyusun rencana."
  }
];
const courses = schedule.map((item) => ({ ...guidedLessons.find((lesson) => lesson.id === item.id), ...item }));

function question(id, concept, prompt, correct, distractors, hint, explanation) {
  const options = [...distractors];
  const answer = [...id].reduce((total, character) => total + character.charCodeAt(0), 0) % 4;
  options.splice(answer, 0, correct);
  return { id, concept, prompt, options, answer, hint, explanation };
}

const dataQuestions = [
  question("d0", "Pencilan", "Lima paket butuh 9, 10, 11, 12, dan 13 menit. Paket terakhir ternyata butuh 38 menit. Mana yang berubah?", "Hanya rata-rata", ["Hanya median", "Keduanya berubah", "Keduanya tetap"], "Bandingkan jumlah semua angka dan angka ketiga.", "Jumlah naik dari 55 ke 80. Rata-rata naik dari 11 ke 16 menit. Angka ketiga tetap 11, jadi median tetap."),
  question("d1", "Median genap", "Empat pelanggan menunggu 16, 4, 10, dan 8 menit. Berapa mediannya?", "9 menit", ["8 menit", "9,5 menit", "10 menit"], "Urutkan dahulu. Cari dua angka yang berada di tengah.", "Urutannya 4, 8, 10, 16. Dua angka tengah adalah 8 dan 10. Jumlah 18 dibagi dua menghasilkan 9."),
  question("d2", "Modus", "Posko menerima laporan lewat telepon, email, dan WhatsApp. Ukuran apa yang menunjukkan saluran yang paling sering dipakai?", "Modus", ["Median", "Rata-rata", "Jangkauan"], "Setiap saluran adalah kategori. Kamu cukup menghitung berapa kali kategori itu muncul.", "Modus adalah kategori dengan frekuensi terbesar. Untuk menemukan modus, hitung jumlah laporan per saluran."),
  question("d3", "Simpangan baku", "Mesin A dan B rata-rata mengisi 500 ml. Simpangan baku A adalah 2 ml dan B adalah 9 ml. Mana yang lebih konsisten?", "Mesin A", ["Mesin B", "Keduanya sama konsisten", "Perlu tahu nilai maksimum dahulu"], "Bayangkan hasil pengisian sebagai titik. Simpangan baku kecil berarti titik lebih rapat.", "A lebih konsisten karena hasilnya lebih rapat di sekitar 500 ml. Rata-rata kedua mesin sama, tetapi penyebarannya berbeda."),
  question("d4", "Pencilan", "Enam pengiriman memakan 12, 14, 15, 16, 17, dan 80 menit. Ukuran apa yang lebih mewakili pengiriman tipikal?", "Median", ["Rata-rata", "Jangkauan", "Simpangan baku"], "Paket yang butuh 80 menit sangat berbeda dari paket lain. Ukuran mana yang bergantung pada posisi tengah?", "Median memakai dua nilai tengah, 15 dan 16, sehingga hasilnya 15,5 menit. Angka 80 menarik rata-rata ke atas.")
];

const contexts = [
  ["Durasi parkir sepeda (menit)", 14], ["Isi kemasan teh (gram)", 40],
  ["Waktu antre kedai (menit)", 6], ["Jumlah botol terjual per hari", 32],
  ["Durasi berjalan ke halte (menit)", 9], ["Waktu mengemas pesanan (menit)", 11],
  ["Jumlah buku dipinjam per hari", 19], ["Isi botol sabun (ml)", 90],
  ["Waktu proses laundry (menit)", 21], ["Jumlah pengunjung kios per jam", 25]
];

for (const [i, [label, middle]] of contexts.entries()) {
  const offset = i % 3 + 1;
  const a = middle - 2 * offset;
  const b = middle - offset;
  const c = middle + offset;
  const d = middle + 2 * offset;
  const high = d + 25 + offset;
  const added = 5 * (i % 4 + 1);
  const averageValues = [a, b, middle, c, d + added];
  const total = averageValues.reduce((sum, value) => sum + value, 0);
  const average = total / 5;
  const unitHint = "Bayangkan angkanya ditulis pada kartu supaya bisa dihitung atau diurutkan.";
  dataQuestions.push(
    question("avg" + i, "Rata-rata", label + " tercatat " + averageValues.join(", ") + ". Berapa nilai yang didapat jika total dibagi rata ke lima pengamatan?", String(average), [String(middle), String(average + 1), String(total)], "Jumlahkan dulu, lalu bagi dengan banyaknya angka. " + unitHint, "Totalnya " + total + ". Dibagi 5 hasilnya " + average + "."),
    question("med" + i, "Median", label + " tercatat " + [d, a, c, b, middle].join(", ") + ". Angka berapa yang menempati posisi tengah setelah diurutkan?", String(middle), [String(a), String(b), String(c)], "Tulis dari yang paling kecil. Tandai angka ke-3.", "Urutannya " + [a, b, middle, c, d].join(", ") + ". Angka ke-3 adalah " + middle + "."),
    question("range" + i, "Jangkauan", label + " tercatat " + [b, high, a, c, middle].join(", ") + ". Berapa selisih pengamatan terbesar dan terkecil?", String(high - a), [String(high - b), String(high - c), String(high - middle)], "Cari ujung atas dan ujung bawah data.", "Pengamatan terbesar " + high + " dan terkecil " + a + ". Setelah dikurangi, jangkauannya " + (high - a) + "."),
    question("mode" + i, "Modus", label + " tercatat " + [c, b, d, c, a, c].join(", ") + ". Angka mana yang muncul paling sering?", String(c), [String(a), String(b), String(d)], "Beri satu tanda setiap kali suatu angka muncul.", c + " muncul tiga kali. Angka lainnya masing-masing muncul satu kali.")
  );
}

for (const [i, [label, middle]] of contexts.slice(0, 5).entries()) {
  const values = [middle - 2, middle - 1, middle, middle + 1, middle + 2];
  const high = middle + 22;
  dataQuestions.push(question("extreme" + i, "Pencilan", label + " tercatat " + values.join(", ") + ". Setelah nilai tertinggi diganti menjadi " + high + ", ringkasan mana yang tetap sama?", "Median", ["Rata-rata", "Jangkauan", "Rata-rata dan jangkauan"], "Bandingkan posisi tengah sebelum dan sesudah perubahan.", "Posisi tengah masih berisi " + middle + ". Nilai tertinggi bertambah 20 sehingga rata-rata naik 4 dan jangkauan naik 20."));
}

const systemQuestions = [
  question("s1", "Kebutuhan pengguna", "Perpustakaan sering meminjamkan satu buku ke dua orang sekaligus. Kebutuhan apa yang langsung menjawab keluhan ini?", "Sistem menolak peminjaman jika eksemplar masih dipinjam.", ["Halaman memakai warna biru.", "Sistem membuka halaman beranda lebih cepat.", "Daftar buku ditampilkan berdasarkan abjad."], "Bayangkan petugas menerima permintaan untuk buku yang belum dikembalikan.", "Status eksemplar harus diperiksa sebelum transaksi disetujui. Aturan itu langsung mencegah peminjaman ganda."),
  question("s2", "Elisitasi kebutuhan", "Prosedur tertulis menyebut stok diperbarui tiap sore, tetapi petugas bilang praktiknya berbeda. Bagaimana memeriksa alur kerja yang sebenarnya?", "Amati pekerjaan petugas dan tanyakan alasannya.", ["Segera pilih perangkat lunak.", "Gunakan prosedur sebagai satu-satunya sumber.", "Ubah tampilan formulir stok."], "Cari tahu apa yang dilakukan petugas dalam kegiatan sehari-hari.", "Observasi menunjukkan langkah nyata. Wawancara membantu menjelaskan alasan perbedaan dari prosedur tertulis."),
  question("s3", "Kebutuhan nonfungsional", "Sistem antrean harus memberi nomor dan menampilkan status dalam dua detik. Bagian mana yang menentukan kualitas layanan?", "Status tampil dalam dua detik.", ["Sistem memberi nomor.", "Pengguna meminta nomor.", "Sistem menampilkan status."], "Pisahkan kemampuan yang dilakukan sistem dari seberapa cepat ia melakukannya.", "Memberi nomor dan menampilkan status adalah fungsi. Batas dua detik menentukan performa fungsi itu."),
  question("s4", "Verifikasi kebutuhan", "Sistem hanya boleh menerima reservasi jika ruang masih tersedia. Apa skenario uji paling langsung?", "Pesan ruang yang sudah penuh dan periksa bahwa sistem menolaknya.", ["Buka halaman beranda dua kali.", "Periksa apakah daftar ruang punya warna.", "Ganti nama ruang yang kosong."], "Coba kejadian yang seharusnya dicegah sistem.", "Skenario ini menguji kondisi ruang penuh dan hasil yang diharapkan, yaitu penolakan."),
  question("s5", "Kejelasan kebutuhan", "Petugas meminta pencarian yang mudah. Pernyataan mana yang paling jelas untuk dikembangkan?", "Petugas bisa mencari buku lewat judul atau nama penulis.", ["Pencarian terasa menarik.", "Sistem dibuat lebih baik.", "Pakai teknologi yang paling baru."], "Pilih kalimat yang merinci tindakan pengguna dan masukan yang dipakai.", "Judul dan penulis menjadi masukan pencarian yang spesifik dan dapat diuji.")
];

const planningQuestions = [
  question("p1", "Informasi kependudukan", "Kecamatan ingin mendekatkan posyandu ke keluarga dengan balita. Data apa yang paling langsung menunjukkan kebutuhan layanan?", "Jumlah dan persebaran balita per wilayah.", ["Harga tanah rata-rata.", "Warna gedung di tiap desa.", "Panjang jalan seluruh kabupaten."], "Siapa kelompok warga yang paling membutuhkan layanan ini?", "Jumlah dan lokasi balita menunjukkan di mana sasaran layanan tinggal. Data akses dan lahan bisa dipakai saat membandingkan lokasi."),
  question("p2", "Informasi lingkungan", "Dua calon lokasi sekolah sama-sama dekat permukiman. Untuk menghindari daerah rawan genangan, data apa yang perlu dibandingkan?", "Peta area rawan banjir.", ["Daftar nama pengajar.", "Jumlah murid seluruh provinsi.", "Tahun pembangunan sekolah lama."], "Hubungkan risikonya dengan data yang langsung menggambarkan lokasi.", "Peta area rawan banjir membantu menilai risiko di lokasi masing-masing calon sekolah."),
  question("p3", "Penggunaan lahan", "Pemda ingin tahu apakah calon lokasi terminal masih berupa sawah atau sudah terbangun. Sumber mana yang paling sesuai?", "Peta penggunaan lahan terkini.", ["Data usia penduduk.", "Data harga tiket.", "Rata-rata suhu tahunan."], "Cari informasi yang menjawab apa yang sedang digunakan pada bidang tanah tersebut.", "Peta penggunaan lahan membantu membedakan lahan pertanian, permukiman, dan penggunaan lain pada lokasi calon terminal."),
  question("p4", "Memadukan informasi", "Lokasi A dekat banyak penduduk tetapi akses jalannya buruk. Lokasi B aksesnya mudah tetapi jauh dari permukiman. Bagaimana membandingkannya secara wajar?", "Nilai kedua lokasi dengan kriteria kebutuhan warga dan akses yang sama.", ["Pilih lokasi A berdasarkan jumlah warga saja.", "Pilih lokasi B berdasarkan lebar jalan saja.", "Gunakan kriteria berbeda untuk kedua lokasi."], "Kalau membandingkan dua rute, pakai ukuran yang sama seperti waktu dan jarak.", "Kriteria yang sama memperlihatkan kelebihan dan keterbatasan tiap calon lokasi secara konsisten."),
  question("p5", "Kesesuaian data", "Sebuah desa baru terbagi menjadi dua. Data penduduk lama masih menghitungnya sebagai satu desa. Apa yang perlu dilakukan sebelum menentukan lokasi fasilitas?", "Perbarui atau cocokkan data mengikuti batas desa yang dipakai.", ["Bagi jumlah penduduk sama tanpa memeriksa.", "Pilih desa dengan nama paling pendek.", "Hapus semua data penduduk."], "Periksa apakah batas pada peta cocok dengan batas yang dipakai saat data dicatat.", "Wilayah yang dibandingkan harus konsisten. Data lama perlu disesuaikan atau diganti agar penduduk tidak salah dikelompokkan.")
];

const numericExercises = [
  [2, "Penskalaan min–maks", "Waktu antar paket terendah 10 menit dan tertinggi 30 menit. Di mana waktu 20 menit berada setelah dipetakan ke skala 0–1?", "0,5", ["0,2", "1", "2"], "20 ada tepat di tengah antara 10 dan 30.", "Kurangi batas bawah: 20 − 10 = 10. Lebar rentangnya 30 − 10 = 20. Posisi relatifnya 10 ÷ 20 = 0,5."],
  [2, "Standardisasi z", "Rata-rata nilai adalah 70 dan simpangan bakunya 5. Seorang peserta mendapat 80. Berapa skor bakunya?", "2", ["−2", "5", "10"], "Berapa kali selisih 80 dan 70 memuat angka 5?", "Nilai 80 berada 10 poin di atas rata-rata. Jika 1 simpangan baku lebarnya 5, maka 10 ÷ 5 = 2."],
  [3, "Imputasi", "Data waktu antre adalah 8, 10, kosong, 12, dan 30 menit. Jika nilai yang hilang diisi dengan median nilai yang tersedia, berapa nilai pengisinya?", "11 menit", ["10 menit", "12 menit", "15 menit"], "Sisihkan isian kosong, lalu cari dua angka di tengah data yang tersisa.", "Urutan data tersedia adalah 8, 10, 12, 30. Mediannya (10 + 12) ÷ 2 = 11. Ini perkiraan pengisi, bukan pengamatan asli."],
  [3, "Data kosong dan angka nol", "Satu hari mencatat 0 pesanan dan hari lain kolomnya kosong karena petugas lupa mencatat. Bagaimana merekam keduanya?", "Simpan hari pertama sebagai 0 dan hari kedua sebagai data hilang.", ["Ubah keduanya menjadi 0.", "Ubah keduanya menjadi data hilang.", "Isi hari kedua dengan angka 1 tanpa verifikasi."], "Nol menjawab jumlahnya. Kolom kosong menjawab apakah jumlahnya diketahui.", "Nol tercatat berarti memang ada nol pesanan. Isian kosong menandakan jumlah pesanan belum diketahui."],
  [4, "Kemiringan regresi", "Model memprediksi pengeluaran kios sebesar 20 + 3 × jumlah pesanan, dalam ribuan rupiah. Berapa perubahan prediksi jika pesanan bertambah dua?", "6 ribu rupiah", ["3 ribu rupiah", "20 ribu rupiah", "26 ribu rupiah"], "Setiap satu pesanan tambahan menambah 3. Ada dua tambahan.", "Koefisien 3 berlaku per pesanan. Dua pesanan tambahan memberi perubahan 2 × 3 = 6 ribu rupiah."],
  [4, "Residual", "Model memperkirakan 24 pengunjung. Catatan pintu menunjukkan 20 pengunjung. Berapa residual jika dihitung sebagai pengamatan dikurangi prediksi?", "−4 pengunjung", ["4 pengunjung", "20 pengunjung", "44 pengunjung"], "Mulai dari angka yang tercatat kemudian kurangi prediksi.", "20 − 24 = −4. Tanda minus berarti model memperkirakan empat pengunjung lebih banyak dari hasil yang teramati."],
  [5, "Frekuensi kata", "Setelah kata dipisah, kata yang tercatat adalah cepat, aman, cepat, ramah, cepat. Jika ukuran kata mengikuti frekuensi, mana yang tampil terbesar?", "cepat", ["aman", "ramah", "Ketiganya sama"], "Beri satu tanda setiap kemunculan kata.", "Cepat muncul tiga kali. Aman dan ramah masing-masing muncul satu kali. Grafik frekuensi membuat cepat paling besar."],
  [6, "Filter data", "Ringkasan toko menampilkan 12 pesanan Senin, 14 Selasa, dan 17 Rabu. Setelah filter memilih Senin dan Rabu, berapa pesanan yang tersaji?", "29 pesanan", ["26 pesanan", "31 pesanan", "43 pesanan"], "Tambahkan dua hari yang masih termasuk dalam pilihan.", "Senin dan Rabu tetap masuk, jadi 12 + 17 = 29 pesanan. Selasa tetap berada dalam data sumber."]
];

const originalQuestions = {
  STSI4204: [
    ...dataQuestions.map((item) => ({ ...item, module: 1 })),
    ...numericExercises.map(([module, ...fields], index) => ({ ...question("hitung" + index, ...fields), module }))
  ],
  STSI4208: systemQuestions.map((item) => ({ ...item, module: 3 })),
  STPL4211: planningQuestions.map((item) => ({ ...item, module: 2 }))
};

function buildCourseBank(id) {
  const units = curriculum[id];
  const clues = moduleClues[id];
  const cases = clues && new Map(units.flatMap((unit, index) => unit.cards.map((card, position) => [
    card, { concept: card[0], reason: card[2], clue: clues[index][position] }
  ])));
  return units.flatMap((unit, unitIndex) => unit.cards.flatMap((card, cardIndex) => {
    const module = unitIndex + 1;
    const [concept, action, reason, scenario] = card;
    const nearby = unit.cards.filter((_, index) => index !== cardIndex);
    const neighbor = units[unitIndex + 1] || units[unitIndex - 1];
    const alternate = neighbor.cards[cardIndex];
    const distractors = (field) => [...nearby, alternate].map((entry) => entry[field]);
    const prefix = id + "-m" + module + "-c" + (cardIndex + 1);
    const why = concept + ". " + action + " " + reason;
    const variants = [
      question(prefix + "-kenali", concept, scenario + " Konsep mana yang paling berkaitan?", concept, distractors(0),
        "Cari inti keputusan atau masalah pada kalimat terakhir.", why),
      question(prefix + "-terapkan", concept, scenario + " Langkah mana yang paling sesuai?", action, distractors(1),
        "Tentukan apa yang perlu diketahui pengguna atau perubahan apa yang ingin dicapai.", why),
      question(prefix + "-alasan", concept, scenario + " Usulan tindakannya adalah: " + action + " Mengapa usulan itu sesuai?", reason, distractors(2),
        "Cari alasan yang menjelaskan cara tindakan tadi menjawab masalah pada kasus.", why),
      question(prefix + "-contoh", concept, "Situasi mana yang paling tepat untuk menjelaskan " + concept.toLowerCase() + "?", scenario, distractors(3),
        reason, why + " Contohnya: " + scenario),
      question(prefix + "-prinsip", concept, "Dalam modul " + module + ", tindakan yang dibahas adalah: " + action + " Konsep apa yang menjelaskannya?", concept, distractors(0),
        reason, why),
      question(prefix + "-langkah", concept, "Pertimbangannya: " + reason + " Tindakan mana yang paling langsung menerapkan pertimbangan ini?", action, distractors(1),
        "Pilih tindakan yang menghasilkan manfaat yang disebutkan.", why),
      question(prefix + "-skenario", concept, "Usulan: " + action + " Dalam situasi mana usulan ini paling membantu?", scenario, distractors(3),
        "Periksa kebutuhan apa yang ditangani oleh langkah tersebut.", why + " Contohnya: " + scenario),
      question(prefix + "-ringkas", concept, "Pernyataan mana yang menjelaskan kegunaan " + concept.toLowerCase() + "?", reason, distractors(2),
        "Ingat contoh ini: " + scenario, why),
      question(prefix + "-dasar", concept, "Seseorang mengusulkan tindakan ini: " + action + " Pertimbangan apa yang mendukungnya?", reason, distractors(2),
        "Cari hubungan antara tindakan yang dilakukan dan hasil yang bisa diterangkan.", why),
      ...caseComparisons(prefix, card, nearby, cases)
    ];
    if (cases) {
      for (const [index, field] of [0, 1, 2, 3, 0, 1, 3, 2, 2].entries()) {
        const item = variants[index];
        const choices = new Map([card, ...nearby, alternate].map((entry) => [entry[field], cases.get(entry)]));
        item.reasoning = { options: item.options.map((option) => [choices.get(option)]) };
      }
    }
    return variants.map((item) => ({ ...item, module }));
  }));
}

function caseComparisons(prefix, first, comparisons, cases) {
  const prompts = [
    [3, 0, "Dua kasus berikut membutuhkan konsep yang berbeda.", "Pilih konsep yang sesuai untuk kasus A lalu kasus B."],
    [3, 1, "Perhatikan dua kasus ini.", "Pilih tindakan yang paling sesuai untuk kasus A lalu kasus B."],
    [3, 2, "Perhatikan dua situasi berbeda ini.", "Pilih pertimbangan yang paling sesuai untuk situasi A lalu B."],
    [1, 3, "Berikut dua usulan tindakan.", "Pilih situasi yang paling cocok untuk usulan A lalu usulan B."],
    [0, 1, "Kamu ingin menerapkan dua konsep berikut.", "Pilih tindakan yang sesuai untuk konsep A lalu konsep B."],
    [2, 0, "Bandingkan dua pertimbangan berikut.", "Pilih konsep yang dijelaskan oleh pertimbangan A lalu B."]
  ];
  return comparisons.flatMap((second, comparisonIndex) =>
    prompts.map(([input, output, intro, instruction], index) => {
      const pair = (a, b) => "A · " + a + "\nB · " + b;
      const a = first[output];
      const b = second[output];
      const concept = first[0] + " dan " + second[0];
      const comparison = question(prefix + "-banding-" + comparisonIndex + "-" + index, concept,
        intro + "\nA: " + first[input] + "\nB: " + second[input] + "\n" + instruction,
        pair(a, b), [pair(b, a), pair(a, a), pair(b, b)],
        "Jawab bagian A dulu. Setelah itu cek apakah B membutuhkan konsep atau langkah yang sama.",
        "A berkaitan dengan " + first[0].toLowerCase() + ". " + first[2] + " B berkaitan dengan " +
        second[0].toLowerCase() + ". " + second[2]);
      if (cases) {
        const firstCase = cases.get(first);
        const secondCase = cases.get(second);
        const choices = new Map([
          [pair(a, b), [firstCase, secondCase]], [pair(b, a), [secondCase, firstCase]],
          [pair(a, a), [firstCase, firstCase]], [pair(b, b), [secondCase, secondCase]]
        ]);
        comparison.reasoning = { options: comparison.options.map((option) => choices.get(option)) };
      }
      return { ...comparison, comparison: true };
    })
  );
}

const banks = Object.fromEntries(courses.map(({ id }) => [
  id, [...(originalQuestions[id] || []), ...buildCourseBank(id)]
]));
const essay = {
  prompt: "Sebuah klinik sering memberi nomor antrean yang sama kepada dua pasien. Tulis masalahnya, satu kebutuhan sistem, dan cara mengujinya.",
  example: "Petugas memberikan nomor ganda sehingga urutan pasien rancu. Sistem harus menerbitkan nomor unik untuk setiap pasien dalam antrean harian yang sama. Uji dengan mendaftarkan dua pasien dalam waktu hampir bersamaan dan pastikan nomornya berbeda.",
  checklist: ["Aku menjelaskan masalah dan siapa yang terkena dampaknya.", "Aku menyatakan fungsi yang mencegah nomor antrean ganda.", "Aku menyebutkan cara menguji dan hasil yang seharusnya terjadi."]
};
