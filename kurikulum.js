"use strict";

// Each line contains a concept, a decision, its rationale, and an original situation.
const curriculum = {};
const schedule = [];

function defineCourse(id, book, day, time, title, material) {
  schedule.push({ id, book, day, time, title });
  const units = [];
  for (const line of material.trim().split("\n").map((text) => text.trim()).filter(Boolean)) {
    if (line.startsWith("# ")) units.push({ title: line.slice(2), cards: [] });
    else {
      const card = line.split("|").map((part) => part.trim());
      if (card.length !== 4 || card.some((part) => !part)) throw new Error("Butir kurikulum belum lengkap: " + id + " · " + line);
      units.at(-1).cards.push(card);
    }
  }
  curriculum[id] = units;
}

defineCourse("STSI4204", "MSIM4310", "5", "11.30–13.00 WITA", "Analisis dan Visualisasi Data", `
# Prinsip Dasar Penyajian Data
Median|Gunakan posisi tengah untuk merangkum waktu tunggu tipikal.|Nilai di ujung yang sangat besar bisa menaikkan rata-rata tanpa menggeser posisi tengah.|Waktu antre rata-rata terlihat tinggi karena satu pelanggan menunggu jauh lebih lama dari pelanggan lain.
Histogram|Kelompokkan nilai numerik ke interval dan gambarkan frekuensi tiap interval.|Histogram menunjukkan bentuk sebaran, misalnya apakah sebagian besar waktu berkumpul di rentang pendek.|Klinik ingin melihat distribusi durasi tunggu 200 pasien yang tercatat dalam menit.
Simpangan baku|Bandingkan seberapa rapat hasil tiap tim terhadap rata-ratanya.|Dengan skala yang sama, simpangan baku lebih kecil berarti variasi nilai di sekitar rata-rata lebih kecil.|Dua mesin punya rata-rata isi botol sama. Pengelola ingin tahu mesin mana yang lebih konsisten.
# Transformasi Data
Standardisasi z|Kurangi nilai dengan rata-rata, lalu bagi dengan simpangan baku.|Hasilnya menunjukkan posisi relatif dalam satuan simpangan baku jika simpangan baku positif.|Nilai 75 pada dua ujian ingin dibandingkan relatif terhadap sebaran di kelas masing-masing.
Transformasi log|Coba logaritma untuk data biaya positif yang sangat menceng ke kanan.|Log memampatkan selisih di ujung tinggi dan mengubah perbandingan perkalian menjadi jarak yang lebih mudah dibaca.|Sebagian besar biaya kirim murah, sementara beberapa pengiriman internasional jauh lebih mahal.
Penskalaan min–maks|Petakan nilai minimum ke nol dan maksimum ke satu dengan skala linier.|Urutan data dipertahankan jika maksimum berbeda dari minimum, tetapi nilai ekstrem menentukan batas skala.|Skor dari sensor suhu perlu ditampilkan pada pengukur dengan rentang 0 hingga 1.
# Data Hilang dan Penanganannya
MCAR|Periksa apakah hilangnya pengukuran terjadi acak terhadap data yang diamati maupun yang hilang.|Peluang data hilang pada MCAR tidak bergantung pada nilai terukur atau nilai yang seharusnya terukur.|Beberapa formulir hilang karena map terjatuh saat dipindah, tanpa kaitan yang diketahui dengan isi formulir.
MAR|Periksa keterkaitan status hilang dengan variabel lain yang benar-benar tercatat.|Setelah variabel teramati diperhitungkan, mekanisme MAR tidak bergantung lagi pada nilai hilang itu sendiri.|Kelompok umur tercatat. Isian pendapatan lebih sering kosong pada kelompok usia tertentu, dan diasumsikan hanya tercatatnya usia yang menjelaskan perbedaan itu.
Imputasi|Isi data hilang dengan metode yang masuk akal dan catat asumsinya.|Mengisi nilai memungkinkan analisis berlanjut, tetapi pengisian tunggal dapat mengecilkan variasi.|Tim memiliki beberapa angka pengeluaran kosong dan ingin memakai dataset tanpa menghapus semua baris itu.
# Regresi Sederhana
Diagram pencar|Gambar pasangan nilai prediktor dan respons sebelum memasang garis.|Pola titik membantu menilai arah hubungan, kelengkungan, dan nilai yang jauh dari pola.|Pemilik kedai mengamati jumlah pengunjung dan cangkir yang terjual selama 30 hari.
Kemiringan regresi|Baca perubahan nilai respons yang diprediksi per kenaikan satu satuan prediktor.|Koefisien kemiringan bekerja pada skala variabel dan tidak menetapkan sebab-akibat.|Garis prediksi menunjukkan bahwa tiap tambahan satu jam operasi berkaitan dengan tiga penjualan tambahan pada data kedai.
Residual|Kurangi nilai prediksi dari nilai pengamatan.|Residual positif berarti model memperkirakan nilai lebih rendah daripada yang benar-benar diamati.|Model memperkirakan 18 pesanan pada suatu hari, tetapi tercatat 23 pesanan.
# Visualisasi Data Teks
Tokenisasi|Pisahkan kalimat menjadi token sebelum menghitung kemunculan kata.|Unit yang konsisten dibutuhkan agar kata dapat dihitung dan dibandingkan antar dokumen.|Puluhan komentar pelanggan tersimpan sebagai kalimat panjang dan hendak dibuat tabel frekuensi kata.
Pembersihan teks|Tentukan penyeragaman huruf dan aturan kata umum sesuai tujuan analisis.|Aturan pembersihan mengubah makna yang tertangkap. Kata seperti "tidak" bisa penting untuk konteks sentimen.|Ulasan memuat "cepat" dan "tidak cepat" serta banyak perbedaan huruf kapital.
Word cloud|Gunakan ukuran kata untuk menggambarkan frekuensi dan cek frekuensi tepat pada tabel.|Awan kata memberi gambaran cepat kata dominan. Makna kalimat tetap membutuhkan konteks asli.|Tim butuh ringkasan visual atas kata yang sering muncul dalam tanggapan bebas peserta.
# Visualisasi Data Interaktif
Filter data|Sediakan pilihan periode agar pengguna dapat melihat subset yang relevan.|Filter membatasi data yang diperlihatkan tanpa mengubah data sumber.|Pengelola toko ingin beralih dari penjualan Januari ke Februari di halaman yang sama.
Detail saat diperlukan|Munculkan nilai tepat dan label lengkap saat pengguna memilih titik data.|Rincian dapat diakses tanpa memenuhi tampilan utama dengan label.|Grafik penjualan harian punya 365 titik dan sebagian pembaca membutuhkan angka pada hari tertentu saja.
Dashboard|Satukan beberapa tampilan yang menjawab sasaran keputusan yang sama.|Indikator, tren, dan rincian menjadi berguna ketika punya cakupan dan periode yang jelas.|Manajer ingin memantau jumlah pesanan, keterlambatan, serta tren mingguan dari satu layar.
`);

defineCourse("STSI4208", "MSIM4302", "5", "13.45–15.15 WITA · Esai", "Analisis dan Perancangan Sistem", `
# Konsep Pengembangan Sistem
Siklus pengembangan|Urutkan pekerjaan dari memahami kebutuhan hingga implementasi dan evaluasi.|Setiap tahap menghasilkan keluaran yang dapat ditinjau untuk mengurangi risiko keputusan prematur.|Tim toko langsung membuat antarmuka meski alur pemesanan lama belum disepakati.
Pengembangan iteratif|Bangun versi kecil, minta umpan balik, lalu perbaiki pada putaran berikut.|Tanggapan pengguna membantu tim menguji asumsi ketika kebutuhan masih berkembang.|Pengelola belum yakin cara terbaik melihat jadwal dan ingin mencoba rancangan awal lebih dulu.
Prototipe|Buat representasi awal untuk mendiskusikan fungsi dan alur.|Prototipe memudahkan pengguna menunjukkan bagian yang membingungkan sebelum sistem lengkap dibangun.|Petugas kesulitan membayangkan proses pengembalian barang hanya dari dokumen kebutuhan.
# Perencanaan Sistem
Definisi lingkup|Tuliskan tujuan proyek, pengguna, dan batas kemampuan versi awal.|Batas lingkup membantu tim mengenali penambahan pekerjaan yang dapat mengubah waktu dan biaya.|Proyek pencatatan gudang mulai ditambah permintaan penggajian dan penjualan.
Studi kelayakan|Nilai kemampuan teknologi, manfaat dan biaya, serta kesiapan organisasi.|Proyek yang mungkin secara teknis masih bisa sulit diterapkan jika manfaat kecil atau tim belum siap.|Perpustakaan punya ide peminjaman otomatis, tetapi anggaran dan kemampuan operator terbatas.
Ketergantungan tugas|Rencanakan kegiatan dengan mempertimbangkan pekerjaan yang harus selesai dahulu.|Jadwal realistis mengikuti prasyarat dan memperlihatkan dampak keterlambatan suatu tugas.|Tim ingin menguji halaman transaksi sebelum struktur penyimpanan transaksi tersedia.
# Analisis Sistem
Kebutuhan fungsional|Tentukan tindakan atau layanan yang wajib dilakukan sistem.|Kebutuhan fungsional dapat diperiksa lewat hasil tindakan pada skenario tertentu.|Klinik ingin setiap pasien menerima nomor antrean yang unik.
Kebutuhan nonfungsional|Tetapkan mutu terukur seperti batas waktu respons.|Satu fungsi bisa berjalan benar tetapi gagal memenuhi target kecepatan atau kapasitas.|Nomor antrean berhasil terbit, namun layar baru memperlihatkannya setelah satu menit.
Elisitasi kebutuhan|Gabungkan observasi pekerjaan dan percakapan dengan pengguna.|Praktik nyata dapat berbeda dari dokumen, sehingga sumber yang saling melengkapi membantu analisis.|SOP menyebut stok diperbarui sore hari sementara petugas mengaku melakukannya saat barang diterima.
# Pemodelan Analisis dengan Pendekatan Terstruktur
Data flow diagram|Petakan proses, entitas luar, penyimpanan, dan perpindahan data.|DFD menunjukkan data yang berpindah dan berubah di dalam batas sistem.|Tim ingin mengetahui data apa yang dikirim pelanggan sampai pesanan tersimpan.
Diagram konteks|Tampilkan sistem sebagai satu proses beserta pertukaran data dengan pihak luar.|Diagram konteks memperlihatkan batas sistem sebelum proses diurai lebih lanjut.|Pemilik toko ingin ringkasan hubungan aplikasi dengan pembeli, admin, dan pemasok.
Bagan alir|Gambarkan urutan tindakan dan percabangan keputusan.|Flowchart membantu mengikuti langkah berikutnya ketika suatu kondisi terpenuhi atau gagal.|Petugas ingin menggambar jalur persetujuan atau penolakan retur setelah kondisi kemasan diperiksa.
# Pemodelan Analisis dengan Pendekatan Berorientasi Objek
Objek dan kelas|Gunakan kelas untuk mendeskripsikan atribut dan perilaku sejumlah objek sejenis.|Kelas adalah cetak biru, sementara objek adalah instans dengan nilai tertentu.|Dua eksemplar buku memiliki kode serta status berbeda, tetapi masing-masing dapat dipinjam.
Aktor use case|Identifikasi peran luar yang berinteraksi dengan sistem.|Aktor mewakili peran dalam sebuah interaksi, sehingga satu orang bisa memegang lebih dari satu peran.|Staf kadang bertindak sebagai peminjam dan pada waktu lain memvalidasi pengembalian.
Use case|Nyatakan tujuan yang ingin dicapai aktor melalui sistem.|Use case merangkum fungsi yang memberi hasil bernilai bagi aktor.|Anggota perpustakaan ingin memperpanjang peminjaman sebelum batas waktu.
# Pemodelan Proses Bisnis dan Struktural Sistem
Activity diagram|Gambarkan alur aktivitas dan keputusan yang terjadi sepanjang proses.|Activity diagram dapat memperlihatkan aktivitas paralel dan titik keputusan dalam pekerjaan.|Verifikasi pembayaran dan pengecekan stok bisa berlangsung bersamaan sebelum pengemasan.
Class diagram|Perlihatkan kelas, atribut, operasi, dan hubungan antarkelas.|Model struktural menggambarkan pola umum hubungan yang berlaku untuk banyak objek.|Tim perlu menjelaskan bahwa satu pesanan dapat memuat banyak rincian barang.
Object diagram|Gambarkan instans tertentu beserta nilai dan hubungan pada satu keadaan.|Contoh objek membantu menguji apakah aturan struktur masuk akal untuk situasi konkret.|Tim ingin melihat satu pesanan bernomor tertentu dan dua rincian yang terhubung saat ini.
# Pemodelan Perilaku Objek
Sequence diagram|Urutkan pesan antarpeserta dari atas ke bawah.|Penempatan pesan menurut waktu menunjukkan apa yang harus terjadi lebih dahulu.|Pembayaran perlu diverifikasi sebelum aplikasi meminta pengiriman.
Communication diagram|Tampilkan hubungan objek dan tandai urutan pesan dengan nomor.|Fokus diagram ini pada jaringan komunikasi sambil tetap merepresentasikan urutan pesan.|Analis ingin menelusuri objek mana yang berhubungan langsung saat reservasi dibuat.
State machine|Tentukan keadaan objek serta peristiwa pemicu perpindahannya.|Diagram keadaan menunjukkan perubahan yang sah sepanjang daur hidup objek.|Pesanan dapat berubah dari menunggu pembayaran ke dibayar atau dibatalkan.
# Transisi dari Analisis ke Perancangan Sistem
Relasi satu ke banyak|Letakkan kunci asing di tabel yang berada pada sisi banyak.|Satu nilai kunci induk dapat dirujuk oleh beberapa baris rincian.|Satu faktur punya banyak baris barang dan tiap baris dimiliki satu faktur.
Relasi banyak ke banyak|Gunakan tabel penghubung yang merujuk kedua entitas.|Tabel penghubung mencatat setiap pasangan serta atribut yang melekat pada hubungan.|Satu peserta mengikuti beberapa pelatihan dan tiap pelatihan menerima banyak peserta.
Akuisisi sistem|Bandingkan pengembangan sendiri, pembelian, dan penyedia luar berdasarkan kebutuhan.|Kesesuaian, kendali, biaya, dan kemampuan pemeliharaan perlu dipertimbangkan bersama.|Aplikasi siap beli cepat dipasang, tetapi belum mendukung persetujuan khusus lembaga.
# Desain atau Perancangan Sistem
Arsitektur sistem|Tentukan bagaimana komponen aplikasi dan penyimpanan saling bekerja.|Pilihan arsitektur memengaruhi pemeliharaan, pengembangan, dan pembagian tanggung jawab.|Aplikasi antrean ingin mendukung layar ruang tunggu dan loket dengan data yang sama.
Konsistensi antarmuka|Pakailah pola navigasi dan istilah yang tetap antarhalaman.|Pengguna lebih mudah memperkirakan efek tindakan jika kontrol berperilaku konsisten.|Tombol kembali di satu formulir menyimpan data, tetapi di formulir lain langsung membuang perubahan.
Umpan balik antarmuka|Tampilkan hasil tindakan dan petunjuk pemulihan saat terjadi kesalahan.|Status yang jelas membantu pengguna memahami apa yang terjadi dan apa yang harus dilakukan.|Petugas mengirim formulir tetapi layar diam saat isian wajib belum lengkap.
`);

defineCourse("STPL4211", "PWKL4209", "5", "15.30–17.00 WITA", "Sistem Informasi Perencanaan", `
# Pengertian Dasar
Data menjadi informasi|Hubungkan angka mentah dengan tujuan keputusan sebelum menafsirkannya.|Informasi menambahkan konteks yang membantu pengguna mengambil tindakan.|Daftar jumlah penduduk baru bermakna bagi perencana posyandu setelah dipisah berdasarkan wilayah dan usia.
Kebutuhan informasi|Rumuskan keputusan yang hendak didukung lalu pilih informasi yang relevan.|Tujuan menentukan jenis data, ketelitian, dan periode yang diperlukan.|Kecamatan ingin memilih lokasi titik evakuasi dan menghadapi ribuan berkas yang tidak semuanya berguna.
Sistem informasi perencanaan|Hubungkan aturan kerja, sumber data, orang, dan alat agar informasi dapat digunakan.|Ketersediaan perangkat saja belum menjamin data dapat dikumpulkan, dipelihara, dan dipakai bersama.|Instansi membeli komputer baru, tetapi petugas masih menyimpan data lokasi secara terpisah.
# Jenis Elemen Pokok Informasi dalam Perencanaan Tata Ruang
Informasi penduduk dan kegiatan|Petakan distribusi penduduk dan pusat aktivitas untuk menilai permintaan layanan.|Jumlah kecamatan saja tidak menunjukkan siapa tinggal di mana dan ke mana kegiatan berlangsung.|Kabupaten akan membandingkan calon lokasi layanan yang hendak mendekati keluarga dengan balita.
Informasi penggunaan lahan dan lingkungan|Periksa fungsi lahan sekarang dan risiko lingkungannya.|Peruntukan atau penggunaan lahan dan kondisi lingkungan dapat membatasi kecocokan lokasi.|Sebagian calon lokasi pasar masih berupa lahan pertanian dan sebagian terpapar banjir.
Informasi transportasi dan utilitas|Periksa akses jaringan jalan serta ketersediaan layanan dasar.|Kelayakan tapak dipengaruhi keterhubungan dan kemampuan jaringan mendukung aktivitas baru.|Bangunan layanan layak di dua tapak, tetapi salah satunya belum terhubung air dan jalan yang memadai.
# Data atau Informasi dalam Perencanaan Tata Ruang
Kebutuhan umum data|Tetapkan tema, wilayah, periode, dan detail yang dibutuhkan.|Batas kebutuhan mencegah analisis memakai data yang tidak cukup rinci atau tidak sebanding.|Tim akan menilai fasilitas per kelurahan tetapi baru memegang angka agregat kabupaten.
Sumber data sekunder|Periksa publikasi instansi dan metadata sebelum memakai dataset yang sudah tersedia.|Data sekunder menghemat pengumpulan jika definisi, periode, dan cakupannya cocok.|Perencana mencari data statistik penduduk yang sudah dikeluarkan instansi resmi.
Data primer|Kumpulkan pengamatan langsung ketika data yang tersedia tidak menjawab kebutuhan.|Survei dirancang untuk variabel dan ketelitian yang dibutuhkan pada keputusan saat ini.|Peta trotoar lama tidak memuat kondisi jalur yang akan dipakai untuk studi akses pejalan kaki.
# Tingkat dan Lingkup Perencanaan Tata Ruang
Tingkat perencanaan|Gunakan satuan wilayah dan kedalaman yang sesuai dengan tingkat rencana.|Rencana berskala luas merumuskan arah umum, sementara rencana rinci menghadapi lokasi yang lebih spesifik.|Tim menyiapkan arahan jaringan kota dan sekaligus memeriksa pemanfaatan persil di satu kelurahan.
Tahapan rencana|Mulai dengan menata kebutuhan data, analisis, lalu merumuskan alternatif.|Urutan kerja membantu menghubungkan masalah yang teramati dengan pilihan rencana.|Kelompok langsung memilih lokasi pasar sebelum memeriksa kebutuhan dan keadaan wilayah.
Kesesuaian skala data|Pilih peta dan data yang cukup rinci untuk keputusan yang hendak diambil.|Data beresolusi kasar bisa melewatkan batas persil atau hambatan yang penting di tingkat lokal.|Tim menentukan lokasi fasilitas lingkungan, tetapi peta yang tersedia hanya memperlihatkan jalan utama.
# Pengumpulan dan Penyimpanan Data atau Informasi
Observasi lapangan|Catat kondisi langsung dengan formulir yang seragam.|Aturan pencatatan yang sama membuat hasil pengamat berbeda lebih mudah dibandingkan.|Dua petugas memeriksa kelayakan jalur pejalan kaki pada ruas yang berbeda.
Pemilihan teknik pengumpulan|Cocokkan metode dengan jenis fakta yang dibutuhkan.|Pengukuran berguna untuk keadaan yang dapat diamati. Wawancara mendalami pengalaman dan alasan.|Tim perlu mengetahui lebar jalan sekaligus alasan warga jarang menggunakannya.
Penyimpanan dengan metadata|Simpan sumber, tanggal, satuan, dan versi bersama data.|Metadata memungkinkan tim menelusuri asal angka dan memperbarui data dengan benar.|Ada tiga tabel populasi tahun berbeda dengan nama berkas yang hampir sama.
# Karakteristik Data atau Informasi
Kualitatif dan kuantitatif|Bedakan label atau deskripsi dari besaran yang dihitung atau diukur.|Jenis data menentukan operasi yang bermakna. Kode kategori tidak otomatis bisa dirata-ratakan.|Kolom penggunaan lahan diberi kode angka, sementara luas lahan juga ditulis dengan angka.
Pengelompokan data|Buat kelas yang jelas dan tempatkan setiap pengamatan pada kelas sesuai aturannya.|Kelas yang tumpang tindih membuat satu pengamatan dapat terhitung dua kali.|Tim membagi umur 0–5 dan 5–12 tahun saat umur lima tahun seharusnya masuk satu kelas saja.
Keterbandingan data|Samakan satuan, periode, dan definisi sebelum menilai selisih.|Perbedaan definisi dapat tampak sebagai perubahan keadaan padahal cara ukur berubah.|Dua laporan menyebut jumlah pekerja, tetapi satu memakai pekerja tetap dan satu memasukkan pekerja musiman.
# Model Analisis dengan Metode Kuantitatif
Proyeksi penduduk|Nyatakan asumsi pertumbuhan dan uji beberapa laju yang masuk akal.|Proyeksi memperpanjang suatu asumsi dan dapat berubah bila pola kelahiran, kematian, atau migrasi berubah.|Kecamatan memperkirakan kebutuhan ruang kelas lima tahun dari sekarang.
Model ekonomi wilayah|Pilih indikator aktivitas ekonomi sesuai pertanyaan penilaian.|Model menyederhanakan ekonomi wilayah, sehingga hasil bergantung pada variabel dan asumsi yang dipakai.|Perencana ingin menilai peran perdagangan terhadap kegiatan ekonomi di sebuah kecamatan.
Interpretasi hasil model|Bandingkan hasil dari beberapa asumsi dan jelaskan ketidakpastiannya.|Ketepatan hitungan belum menjamin ketepatan ramalan jika pola masa depan berubah.|Dua proyeksi penduduk untuk kota yang sama memberi kebutuhan fasilitas berbeda karena laju migrasinya berbeda.
# Karakteristik Data atau Informasi Keruangan
Peta tematik|Pilih satu tema utama dan simbolisasi yang sesuai untuk pola wilayah.|Peta tematik membantu membaca pola satu variabel beserta lokasinya.|Pemda ingin memperlihatkan persebaran tingkat kepadatan penduduk per kelurahan.
Titik garis dan area|Pilih representasi sesuai bentuk objek pada skala peta.|Sekolah dapat dipetakan sebagai titik, jalan sebagai garis, dan batas administrasi sebagai area.|Satu peta perlu menampilkan letak sekolah, rute jalan, dan batas kecamatan.
Skala dan legenda|Cantumkan hubungan jarak peta dengan jarak nyata serta arti simbol.|Pembaca memerlukan skala untuk menilai jarak dan legenda untuk menafsirkan warna atau bentuk.|Dua warna batas tampak mirip dan pembaca perlu tahu arti masing-masing serta panjang rute.
# Analisis dengan Metode Keruangan
Sistem informasi geografis|Kelola atribut dan lokasi bersama-sama sebelum membuat analisis berbasis peta.|SIG menghubungkan data deskriptif dengan posisi sehingga hubungan antarobjek dapat ditelusuri.|Tim perlu menggabungkan lokasi sekolah dengan kapasitas dan batas kelurahan.
Overlay spasial|Tumpangtindihkan lapisan yang sebanding untuk menemukan irisan kondisi.|Overlay membantu mengetahui lokasi yang memenuhi beberapa kriteria sekaligus.|Perencana mencari persil yang berada di zona sesuai serta di luar area rawan bencana.
Buffer|Buat zona dengan jarak tertentu dari objek sumber.|Buffer menyaring lokasi berdasarkan jarak geometris, yang bisa berbeda dari jarak perjalanan melalui jaringan.|Tim ingin menemukan bangunan yang berada dalam jarak lurus 200 meter dari sungai.
`);

defineCourse("STSI4206", "STSI4206", "12", "08.00–09.30 WITA", "Proses Bisnis", `
# Bisnis dan Proses Bisnis
Input proses|Identifikasi sumber daya dan informasi yang masuk sebelum pekerjaan berjalan.|Pemahaman input menunjukkan apa yang dibutuhkan agar proses menghasilkan keluaran yang diharapkan.|Pesanan tak bisa dikirim jika toko belum menerima alamat dan konfirmasi pembayaran.
Keluaran bernilai|Definisikan hasil yang diterima pelanggan atau proses berikutnya.|Keluaran menjadi acuan untuk menilai apakah rangkaian aktivitas mencapai tujuannya.|Gudang mencatat banyak pekerjaan tetapi pembeli hanya merasakan manfaat ketika barang siap dikirim.
Batas proses|Tetapkan pemicu awal, kondisi akhir, dan siapa yang terlibat.|Batas proses membantu tim memisahkan pekerjaan yang dianalisis dari proses lain.|Tim tidak sepakat apakah merancang produk ikut masuk proses menangani retur.
# Siklus Proses Manajemen
Tahap Define Six Sigma|Rumuskan masalah, kebutuhan pelanggan, dan lingkup perbaikan.|Masalah yang didefinisikan dengan jelas menentukan data yang perlu diukur pada tahap selanjutnya.|Keluhan keterlambatan meningkat, tetapi tim belum sepakat definisi pengiriman dinilai terlambat.
Tahap Measure Six Sigma|Ukur performa awal dengan indikator dan metode yang konsisten.|Kondisi dasar memungkinkan tim membandingkan hasil sebelum dan sesudah perubahan.|Kafe ingin memperpendek waktu layanan namun belum pernah mencatat waktu antre.
Pemantauan proses|Periksa ukuran kinerja sesudah perbaikan dan tindak lanjuti penyimpangan.|Pemantauan memastikan manfaat perubahan bertahan pada pelaksanaan sehari-hari.|Setelah antrean dipangkas, manajer perlu tahu apakah waktu layanan mulai meningkat lagi.
# Metodologi Manajemen Proyek
Proyek dan operasi|Kenali pekerjaan sementara dengan tujuan dan keluaran khusus.|Proyek memiliki awal dan akhir tertentu. Operasi harian berulang untuk menjalankan layanan.|Membangun aplikasi pemesanan berbeda dari menerima pesanan melalui aplikasi setiap hari.
PMBOK|Gunakan pengetahuan manajemen proyek yang sesuai dengan kondisi pekerjaan.|Praktik perlu disesuaikan dengan lingkup, risiko, dan konteks sehingga metode tetap berguna.|Tim memilih cara merencanakan waktu dan biaya untuk proyek layanan yang berbeda ukurannya.
Pemangku kepentingan proyek|Kenali pihak yang dapat memengaruhi atau terdampak dan cari kebutuhannya.|Keberhasilan proyek dipengaruhi harapan, dukungan, dan keputusan para pemangku kepentingan.|Aplikasi layanan mengubah pekerjaan operator, pembayaran pelanggan, dan laporan manajer.
# Siklus Hidup Manajemen Proyek
Fase proyek|Rencanakan tahap pekerjaan beserta hasil yang perlu ditinjau pada tiap tahap.|Pembagian fase memberi titik pemeriksaan sebelum sumber daya dipakai untuk pekerjaan lanjutan.|Proyek aplikasi mensyaratkan kebutuhan disetujui sebelum tim memulai pembangunan sistem.
Manajemen komunikasi|Tetapkan informasi, penerima, saluran, dan waktu penyampaian.|Informasi yang tepat waktu mengurangi salah paham dan membantu keputusan proyek.|Pengguna hanya mengetahui perubahan jadwal setelah petugas datang untuk uji coba.
Manajemen risiko|Catat risiko, nilai peluang dan dampak, lalu pilih respons serta penanggung jawab.|Persiapan membuat tim bisa mengurangi dampak atau kemungkinan sebelum risiko menjadi masalah.|Pemasok perangkat mungkin terlambat dan keterlambatan itu bisa menunda peluncuran.
# Manajemen Proses untuk Pekerjaan Pengetahuan
Pekerja berpengetahuan|Berikan akses informasi dan ruang pertimbangan untuk menangani kasus yang berbeda.|Pekerjaan pengetahuan mengandalkan keahlian, penilaian, dan pemecahan masalah.|Analis harus menafsirkan gejala yang berbeda pada laporan pelanggan sebelum memilih solusi.
Pengetahuan tacit|Gunakan pendampingan dan demonstrasi untuk mentransfer pengalaman yang sulit ditulis.|Pengamatan dan praktik bersama membantu pengetahuan berbasis pengalaman berpindah.|Teknisi senior mengenali masalah dari pola suara mesin yang belum pernah dicatat.
Dokumentasi pengetahuan|Ubah solusi berulang menjadi panduan yang mudah ditemukan dan diperbarui.|Pengetahuan tersimpan dapat dipakai kembali tanpa harus selalu bertanya pada orang yang sama.|Setiap pegawai baru menanyakan cara memperbaiki masalah printer yang sama.
# Sistem Informasi Eksekutif
EIS|Sajikan indikator strategis yang ringkas dengan akses ke rincian bila dibutuhkan.|Pimpinan membutuhkan gambaran cepat dan jalan untuk menyelidiki penyimpangan.|Direktur ingin mengetahui cabang dengan penjualan turun tanpa membuka seluruh transaksi.
Gateway BPMN|Tempatkan gateway untuk menunjukkan percabangan atau penggabungan alur.|Gateway menentukan jalannya token alur, misalnya berdasarkan kondisi persetujuan.|Pengembalian barang diarahkan ke jalur berbeda ketika status garansi diperiksa.
Pool dan lane BPMN|Gunakan pool untuk partisipan dan lane untuk membagi tanggung jawab di dalamnya.|Pembagian visual membantu membedakan organisasi atau peserta dengan peran internal.|Diagram pemesanan perlu memperlihatkan pelanggan dan toko serta pekerjaan kasir dan gudang di toko.
`);

defineCourse("STSI4207", "MSIM4207", "12", "13.45–15.15 WITA", "Sistem Informasi Manajemen", `
# Sistem Informasi dalam Bisnis
Komponen sistem informasi|Hubungkan manusia, prosedur, data, dan teknologi dalam alur informasi.|Sistem bekerja ketika komponen saling mendukung pengolahan data untuk kebutuhan organisasi.|Warung memasang aplikasi kasir baru, tetapi petugas belum punya aturan pencatatan retur.
Transformasi bisnis|Tinjau kembali cara kerja yang berubah ketika informasi dapat dipakai lintas proses.|Manfaat teknologi muncul ketika perubahan informasi diterjemahkan menjadi perubahan cara kerja.|Toko dapat melihat stok dari semua cabang dan mengubah cara melayani pembeli.
Pendekatan sosio-teknikal|Sesuaikan rancangan teknologi dengan aturan, keterampilan, dan kebutuhan orang yang memakainya.|Hasil yang baik memerlukan penyesuaian sistem teknis dan lingkungan sosial bersama-sama.|Proses baru efisien pada simulasi tetapi sulit dipakai operator dengan pembagian kerja lama.
# Sistem Informasi untuk Bisnis, Kolaborasi, dan Strategi
Kolaborasi elektronik|Gunakan ruang kerja bersama dengan riwayat perubahan dan aturan tanggung jawab.|Riwayat dan koordinasi mengurangi konflik versi ketika anggota bekerja dari tempat berbeda.|Tim dari tiga cabang mengedit salinan berbeda dari dokumen tender yang sama.
Keunggulan biaya|Cari bagian proses yang dapat menekan biaya per unit tanpa menurunkan hasil yang diperlukan.|Sistem informasi dapat mendukung posisi biaya melalui otomatisasi dan koordinasi sumber daya.|Distributor ingin mengurangi biaya akibat pengiriman terpisah pada rute yang sama.
Diferensiasi|Gunakan informasi untuk menawarkan pengalaman yang bernilai dan berbeda bagi pelanggan.|Strategi diferensiasi berfokus pada manfaat khas yang dirasakan pengguna.|Toko pakaian ingin menawarkan rekomendasi ukuran berdasarkan riwayat pembelian pelanggan.
# Permasalahan Sosial dan Etika pada Sistem Informasi
Privasi|Batasi pengumpulan data pribadi pada informasi yang diperlukan untuk tujuan yang jelas.|Mengumpulkan lebih banyak data meningkatkan risiko penyelewengan dan paparan informasi.|Aplikasi pemesanan minuman meminta akses daftar kontak meski pesanan dapat diproses tanpa akses itu.
Akuntabilitas|Tentukan siapa yang bertanggung jawab dan simpan jejak keputusan.|Tindakan yang dapat ditelusuri memudahkan pertanggungjawaban ketika terjadi masalah.|Nilai transaksi diubah tetapi manajer tidak tahu akun dan waktu yang terkait.
Dampak pada individu|Pertimbangkan dampak pemantauan terhadap otonomi dan kenyamanan pekerja.|Penggunaan teknologi mengubah hubungan kerja dan dapat menimbulkan konsekuensi sosial.|Perusahaan ingin memantau aktivitas pekerja dari rumah sepanjang hari.
# Infrastruktur Teknologi Informasi
Infrastruktur TI|Siapkan sumber daya bersama yang mendukung berbagai aplikasi organisasi.|Komputer, jaringan, perangkat lunak, dan layanan dasar menjadi fondasi operasi sistem.|Berbagai aplikasi cabang sering berhenti karena semua bergantung pada koneksi dan penyimpanan yang sama.
Skalabilitas|Rencanakan penambahan kapasitas ketika beban meningkat.|Infrastruktur yang bisa ditambah kapasitasnya membantu menjaga mutu layanan pada beban lebih tinggi.|Aplikasi pembayaran biasanya sepi, tetapi melonjak saat penjualan tiket dibuka.
Komunikasi jaringan|Bedakan akses jaringan lokal dari akses ke layanan melalui internet.|Konektivitas melibatkan jaringan dengan lingkup dan titik kegagalan yang berbeda.|Printer kantor masih bisa dipakai antarmeja, tetapi akses aplikasi awan dari kantor gagal.
# Keamanan Sistem Informasi
Kerahasiaan|Batasi akses informasi hanya untuk pihak yang berwenang.|Pengendalian akses mengurangi risiko data dibaca oleh pihak tanpa izin.|Laporan gaji dapat dibuka oleh semua pegawai karena folder berbagi disetel terlalu luas.
Integritas informasi|Simpan jejak perubahan dan lindungi data dari modifikasi tanpa izin.|Integritas menekankan ketepatan serta keutuhan informasi.|Nominal tagihan berubah di sistem tanpa persetujuan bagian keuangan.
Ketersediaan informasi|Rencanakan pencadangan dan uji pemulihan agar layanan dapat kembali.|Salinan data bermanfaat jika dapat dipulihkan sesuai kebutuhan layanan.|Kerusakan penyimpanan membuat petugas tidak bisa membuka data pelanggan saat kantor beroperasi.
# Manajemen Data dan Pengetahuan
Basis data bersama|Gunakan data yang terkelola bersama untuk informasi yang dirujuk banyak bagian.|Penyimpanan konsisten mencegah perbedaan nilai yang berasal dari banyak salinan.|Alamat pelanggan berbeda pada catatan penjualan dan catatan pengiriman.
Kualitas data|Periksa kelengkapan, ketepatan, dan konsistensi sesuai kebutuhan penggunaannya.|Keputusan dapat salah jika data tidak layak untuk tujuan pengolahan.|Laporan menunjukkan satu pelanggan dua kali karena ejaan namanya berbeda.
Manajemen pengetahuan|Dokumentasikan pengalaman dan buat mekanisme penyebaran serta pemakaian ulang.|Pelajaran dari pengalaman memberi manfaat saat mudah ditemukan dan diterapkan kembali.|Tiap cabang mencari solusi dari nol untuk keluhan pelanggan yang sama.
# Implementasi Sistem Informasi dalam Bisnis
ERP|Integrasikan proses internal yang berbagi data transaksi.|Integrasi mengurangi pencatatan ganda dan membantu melihat dampak transaksi di bagian lain.|Penjualan tercatat lebih dulu tetapi persediaan dan pembukuan baru dikoreksi manual di akhir hari.
Manajemen rantai pasok|Bagikan informasi pesanan dan persediaan dengan pihak yang berwenang di rantai pasok.|Visibilitas dapat membantu mitra menyelaraskan pasokan dan permintaan.|Pemasok baru mengetahui kebutuhan tambahan ketika stok toko sudah habis.
Perdagangan elektronik|Rancang alur transaksi daring dari pencarian hingga pembayaran dan pemenuhan.|Perdagangan elektronik melibatkan pelaksanaan transaksi melalui saluran digital.|Toko yang hanya menampilkan katalog ingin agar pelanggan bisa membeli langsung secara daring.
# Peran Sistem Informasi dalam Pembuatan Keputusan Bisnis
Keputusan terstruktur|Gunakan aturan yang jelas untuk keputusan rutin dan berulang.|Jika kriteria dapat didefinisikan, sistem dapat menjalankan keputusan secara konsisten.|Persediaan dipesan ulang ketika jumlahnya melewati batas minimal yang ditentukan.
Dukungan keputusan|Bandingkan skenario sambil menyisakan penilaian manusia pada keputusan.|Informasi dan model membantu menimbang pilihan saat sebagian situasi masih memerlukan pertimbangan.|Manajer memilih jadwal operasi dengan mempertimbangkan biaya, hari ramai, dan keterbatasan staf.
Intelegensi bisnis|Gabungkan indikator dan tren agar pengelola bisa menemukan pola yang perlu ditelusuri.|Ringkasan analitis mengubah data operasional menjadi gambaran kinerja yang dapat ditindaklanjuti.|Pimpinan ingin melihat penjualan per produk dan cabang sepanjang beberapa periode.
# Pengembangan Sistem Informasi
Analisis kebutuhan SI|Telusuri pekerjaan pengguna dan rumuskan hasil yang harus didukung sistem.|Kebutuhan yang jelas memberi acuan rancangan serta pengujian sebelum sistem diluncurkan.|Pengembang menerima permintaan membuat aplikasi yang lebih mudah tanpa rincian tugas pengguna.
Pengelolaan proyek SI|Perbarui rencana waktu, biaya, dan tanggung jawab saat kebutuhan berubah.|Perubahan satu bagian proyek dapat memengaruhi bagian lain sehingga harus dinilai bersama.|Fitur baru diminta di tengah pembangunan meski jadwal dan anggaran awal tidak berubah.
Implementasi bertahap|Coba sistem pada satu bagian sebelum menerapkannya lebih luas.|Penerapan terbatas memungkinkan masalah ditemukan pada skala yang lebih terkendali.|Perusahaan punya puluhan cabang dan ingin menguji prosedur baru sebelum merilisnya ke semua cabang.
`);

defineCourse("MKDI4203", "MKWI420302", "12", "15.30–17.00 WITA", "Kewirausahaan di Era Digital", `
# Perkembangan Dunia Usaha di Era Digital
Digitalisasi proses|Gunakan sarana digital untuk mengganti langkah usaha yang lambat atau sukar dipantau.|Pencatatan digital memudahkan menelusuri pesanan dan mempercepat penanganan.|Penjual menerima pesanan dari banyak pesan pribadi dan sering lupa mengonfirmasi beberapa pesanan.
Jangkauan digital|Pilih saluran yang membuat usaha dapat ditemukan oleh pembeli di luar lingkungan fisik.|Teknologi mengurangi beberapa batas lokasi, tetapi membutuhkan dukungan pembayaran dan pengiriman.|Pembuat kerajinan lingkungan ingin menawarkan barangnya kepada pembeli di kota lain.
Eksperimen digital|Uji perubahan skala kecil dan ukur respons pelanggan sebelum investasi besar.|Umpan balik membantu membedakan gagasan yang menarik dari perilaku pembelian yang nyata.|Pemilik kue ingin mengetahui varian produk mana yang benar-benar diminati pembeli daring.
# Memahami Peran dan Karakteristik Wirausaha
Inisiatif wirausaha|Ambil tindakan awal untuk memeriksa kesempatan yang ditemukan.|Inisiatif mengubah pengamatan masalah menjadi usaha mencari solusi yang bernilai.|Mahasiswa melihat sulitnya menyewa peralatan kegiatan dan mulai mewawancarai calon penyewa.
Risiko terukur|Batasi kerugian awal dan cari bukti sebelum mengambil komitmen besar.|Wirausaha menghadapi ketidakpastian dengan mengelola dampak yang sanggup ditanggung.|Pedagang dapat mencoba menjual 20 unit terlebih dahulu sebelum memesan 500 unit.
Ketekunan adaptif|Perbaiki pendekatan berdasarkan masukan sambil tetap mengejar tujuan.|Ketekunan membantu bertahan, sementara adaptasi membuat usaha tidak mengulang cara yang gagal.|Uji pertama jasa desain sepi sehingga tim menyesuaikan jenis penawaran berdasarkan wawancara.
# Proses Mengenal Potensi Diri
Inventaris potensi|Catat keterampilan, pengalaman, minat, serta hubungan yang bisa dipakai.|Sumber daya yang sudah dimiliki membantu menentukan langkah usaha awal yang realistis.|Mahasiswa bisa fotografi dan punya akses ke komunitas pedagang tetapi belum punya modal studio.
Bird-in-hand|Mulai dari siapa dirimu, apa yang kamu ketahui, dan siapa yang kamu kenal.|Prinsip effectuation ini memakai sumber daya yang tersedia untuk menentukan tindakan yang bisa dijalankan sekarang.|Calon pengusaha memilih mencoba layanan foto bagi toko kenalan dengan perangkat yang telah dimiliki.
Affordable loss|Tetapkan batas uang, waktu, dan usaha yang sanggup dikorbankan untuk percobaan.|Keputusan dapat didasarkan pada batas kerugian yang dapat diterima ketika laba masa depan belum pasti.|Mahasiswa membatasi biaya uji ide sebesar tabungan yang sanggup dilepas selama satu bulan.
# Proses Identifikasi Peluang Usaha di Era Digital
Identifikasi peluang|Periksa kebutuhan yang belum terpenuhi dan siapa yang sering mengalaminya.|Peluang muncul ketika masalah nyata dapat dijawab dengan solusi yang bernilai.|Banyak penghuni kos kesulitan menerima paket ketika sedang kuliah.
Empati dalam design thinking|Amati serta tanya pengguna tentang cara dan kendala mereka menjalankan kegiatan.|Pengamatan dari sisi pengguna membantu merumuskan masalah berdasarkan pengalaman nyata.|Tim menduga penghuni ingin loker pintar, tetapi belum tahu alasan paket kerap gagal diterima.
Prototipe dan uji|Buat percobaan sederhana lalu perhatikan cara calon pengguna memakainya.|Uji awal memberi bukti sebelum waktu dan biaya habis untuk membuat solusi lengkap.|Tim memakai formulir sederhana untuk mencoba jasa penitipan sebelum membangun aplikasi.
# Memahami Konsumen di Era Digital
Segmentasi konsumen|Kelompokkan pelanggan yang punya kebutuhan atau perilaku serupa.|Segmentasi membantu memilih penawaran dan komunikasi yang sesuai untuk kelompok tertentu.|Toko alat masak melayani penghuni kos yang butuh barang ringkas dan katering yang mengejar kapasitas.
Customer jobs|Nyatakan tugas yang hendak diselesaikan pelanggan dari sudut pandangnya.|Dalam Value Proposition Canvas, pekerjaan pelanggan membantu mengarahkan manfaat produk.|Penjual daring ingin membuat kemasan aman sekaligus menyelesaikan pengiriman sebelum penjemputan.
Pain reliever|Rancang unsur penawaran yang mengurangi hambatan atau risiko utama pelanggan.|Pengurang kesulitan menjelaskan bagaimana produk merespons pain yang telah ditemukan.|Pengguna khawatir barang pecah saat dikirim sehingga layanan menyediakan perlindungan kemasan.
# Model Bisnis di Era Digital
Proposisi nilai|Jelaskan manfaat yang ditawarkan kepada segmen pelanggan tertentu.|Proposisi nilai membantu menerangkan mengapa pelanggan memilih penawaran usaha.|Jasa makan siang membantu pekerja kantor mendapat makanan tepat jam istirahat.
Arus pendapatan|Tentukan dari transaksi mana usaha memperoleh pemasukan.|Model bisnis perlu menjelaskan sumber pendapatan seperti penjualan satuan atau langganan.|Penyedia kelas memasukkan biaya per sesi dan opsi membayar paket bulanan.
Sumber daya utama|Kenali aset atau kemampuan yang diperlukan untuk menjalankan penawaran.|Aset penting dapat berupa tenaga ahli, platform, merek, perangkat, atau sarana operasi.|Usaha desain bergantung pada desainer terampil dan akses ke perangkat produksi.
# Blue Ocean Strategy untuk Bisnis di Era Digital
Inovasi nilai|Ubah faktor penawaran supaya manfaat bagi pelanggan naik dan biaya yang kurang penting turun.|Inovasi nilai mencari ruang pasar dengan nilai baru tanpa mengikuti semua kebiasaan persaingan lama.|Platform kursus mengurangi biaya ruang kelas sambil menawarkan sesi pendek fleksibel kepada pekerja.
Kerangka empat tindakan|Tentukan faktor yang perlu dihapus, dikurangi, ditingkatkan, atau diciptakan.|Empat tindakan membantu menggambar ulang faktor persaingan dan manfaat penawaran.|Usaha olahraga ingin mengevaluasi fasilitas mahal dan menciptakan latihan kelompok singkat.
Peluncuran bertahap|Luncurkan penawaran ke segmen awal, amati pemakaian, dan benahi hambatan.|Peluncuran awal memberi informasi tentang operasi dan penerimaan pasar sebelum ekspansi.|Tim ingin menawarkan layanan baru ke seratus pelanggan sebelum memperluas ke seluruh kota.
# Kepemimpinan dan Pembentukan Tim
Shared leadership|Bagi kepemimpinan sesuai keahlian dan kebutuhan pekerjaan.|Anggota dengan keahlian yang relevan dapat memandu keputusan pada bagian yang berbeda.|Orang pemasaran memimpin eksperimen iklan, sementara pengembang memimpin keputusan teknis.
Peran tim|Tetapkan pemilik tugas dan cara pekerjaan antarperan diserahkan.|Pembagian peran yang jelas mengurangi duplikasi dan pekerjaan yang terlewat.|Dua anggota menagih pelanggan yang sama sementara tidak ada yang mengawasi pengiriman.
Koordinasi tim|Susun tujuan bersama, titik cek, dan cara berbagi informasi.|Koordinasi membantu anggota menyesuaikan pekerjaan yang saling bergantung.|Produk selesai dibuat tetapi tim penjualan belum tahu tanggal ketersediaannya.
# Pemasaran di Era Digital
Positioning|Nyatakan cara produk ingin dikenal oleh segmen dibanding pilihan yang tersedia.|Posisi merek memberi alasan yang mudah dipahami untuk memilih produk.|Usaha kopi ingin dikenal sebagai kopi praktis bagi pekerja yang tidak sempat antre.
Pemilihan saluran|Pilih kanal berdasarkan kebiasaan segmen dan tujuan komunikasi atau transaksi.|Kanal yang sesuai memudahkan pelanggan menemukan penawaran dan melanjutkan ke pembelian.|Pemasok alat bengkel ingin menjangkau pembeli profesional yang aktif di forum teknis.
Rencana penjualan|Tentukan target, kegiatan, serta ukuran dari penawaran sampai transaksi.|Angka tiap tahap membantu menemukan bagian yang perlu diperbaiki dalam proses penjualan.|Banyak orang melihat iklan tetapi hanya sedikit yang menyelesaikan pembelian.
`);

defineCourse("STSI4402", "MSIM4402", "13", "08.00–09.30 WITA", "Tata Kelola Teknologi Informasi", `
# IT Governance
Penyelarasan bisnis dan TI|Hubungkan usulan investasi TI dengan sasaran bisnis dan indikator manfaat.|Penyelarasan membantu memilih teknologi yang mendukung kebutuhan organisasi.|Perusahaan mengejar pengiriman tepat waktu dan harus memilih antara memperbaiki pelacakan atau menambah fitur dekoratif.
Hak pengambilan keputusan TI|Tetapkan siapa yang menetapkan prioritas, menyetujui risiko, dan menilai hasil.|Pembagian kewenangan mencegah keputusan penting jatuh tanpa pemilik yang jelas.|Unit TI dan unit bisnis saling menunggu persetujuan dalam proyek integrasi.
Akuntabilitas tata kelola|Tetapkan penanggung jawab manfaat dan tinjau hasil setelah penerapan.|Nilai investasi harus dinilai dari hasil yang dapat ditelusuri oleh pihak bertanggung jawab.|Sebuah sistem telah dipasang tetapi tidak ada tim yang mengukur apakah antrean pelanggan berkurang.
# Kerangka Kerja untuk Mendukung Tata Kelola TI yang Efektif
Kontrol internal|Tempatkan pencegahan atau deteksi pada titik tempat masalah dapat muncul.|Kontrol mengurangi risiko dan menyediakan bukti bahwa proses berjalan sesuai aturan.|Satu pegawai dapat membuat dan membayar tagihan tanpa pemeriksaan pihak lain.
COBIT|Gunakan sasaran tata kelola dan manajemen TI untuk menghubungkan proses, risiko, dan tanggung jawab.|Kerangka COBIT memberi struktur untuk mengevaluasi dan mengarahkan pencapaian sasaran TI.|Manajemen ingin merapikan hubungan tujuan bisnis, pengendalian, dan penilaian proses TI.
ITSM|Kelola dukungan dan penyampaian layanan TI berdasarkan kebutuhan pemakai.|ITSM membantu menjaga mutu layanan melalui proses seperti pengelolaan insiden dan perubahan.|Gangguan aplikasi berulang tanpa jalur pelaporan atau prioritas pemulihan yang jelas.
# Infrastruktur Tata Kelola TI
Komputasi awan|Periksa pembagian tanggung jawab keamanan dan ketersediaan pada layanan yang dipilih.|Tanggung jawab penyedia dan pengguna bergantung pada jenis layanan serta kontrak.|Tim memindahkan aplikasi ke awan dan mengira semua pengaturan akses menjadi tugas penyedia.
Manajemen kontinuitas|Siapkan dan uji langkah mempertahankan atau memulihkan kegiatan penting.|Rencana yang diuji menunjukkan apakah tim dapat mencapai waktu pemulihan yang diperlukan.|Kantor punya cadangan basis data, tetapi belum pernah mencoba pemulihan saat terjadi gangguan.
Tata kelola keamanan TI|Hubungkan kebijakan keamanan dengan risiko, pemilik kontrol, dan proses pemantauan.|Pengendalian keamanan berkelanjutan membutuhkan penanggung jawab dan ukuran efektivitas.|Organisasi memasang alat keamanan tetapi tidak menetapkan pihak yang menindaklanjuti peringatan.
# Efektivitas Sistem Tata Kelola TI
Arsitektur berorientasi layanan|Definisikan layanan yang dapat dipakai bersama beserta antarmuka dan penanggung jawabnya.|Dalam SOA, kemampuan bersama dapat disediakan sebagai layanan. Tata kelola menentukan aturan pemakaian, perubahan, dan pemantauannya.|Tiga aplikasi berbeda memerlukan pemeriksaan status pelanggan yang selama ini dibuat ulang di tiap aplikasi.
Manajemen konfigurasi|Catat aset dan hubungan konfigurasi untuk menilai dampak perubahan.|Peta hubungan antar komponen membantu memperkirakan layanan mana yang terdampak.|Tim ingin mengganti perangkat jaringan yang digunakan beberapa aplikasi penting.
Manajemen portofolio|Bandingkan inisiatif TI menurut manfaat, risiko, biaya, dan prioritas.|Pengelolaan portofolio menilai keseluruhan investasi di bawah sumber daya terbatas.|Dana hanya cukup untuk dua dari lima proyek yang diajukan oleh unit berbeda.
# Usaha Manajemen dalam Tata Kelola TI
Enterprise Content Management|Kelola isi dan dokumen dari penciptaan hingga penyimpanan atau pemusnahan sesuai aturan.|Siklus hidup dokumen membantu menjaga akses, versi, dan kepatuhan.|Pegawai memakai versi berbeda dari prosedur yang beredar lewat pesan dan penyimpanan pribadi.
Audit tata kelola TI|Kumpulkan bukti dan bandingkan pelaksanaan dengan kriteria yang disepakati.|Audit menilai apakah kebijakan dan kontrol berjalan serta menunjukkan area perbaikan.|Manajemen ingin mengetahui apakah persetujuan perubahan sistem benar-benar dilakukan.
Tindak lanjut audit|Tetapkan pemilik, tenggat waktu, dan bukti penyelesaian temuan.|Perbaikan dapat diperiksa jika hasilnya terdokumentasi dan dapat diverifikasi.|Temuan akses berlebih muncul berulang karena belum ada penanggung jawab untuk menutupnya.
# Tata Kelola TI dan Budaya Perusahaan
Budaya perusahaan|Selaraskan kebijakan teknologi dengan kebiasaan kerja, contoh pimpinan, dan insentif.|Orang lebih mungkin menerapkan kebijakan jika lingkungan kerja mendukung perilaku yang diharapkan.|Pegawai diminta mencatat perubahan, tetapi dicela jika meluangkan waktu untuk dokumentasi.
Tata kelola media sosial|Tetapkan siapa yang boleh menerbitkan konten dan bagaimana insiden ditangani.|Aturan yang jelas mengurangi risiko salah informasi dan memperjelas tanggung jawab.|Beberapa pegawai menanggapi pelanggan dari akun resmi dengan pesan yang saling bertentangan.
Kolaborasi sosial digital|Tentukan cara berbagi informasi sesuai konteks kerja dan batas akses yang perlu dijaga.|Saluran sosial internal membantu kolaborasi saat orang memahami isi yang pantas dibagikan.|Tim ingin memakai forum internal untuk berbagi pelajaran proyek yang sebagian memuat informasi sensitif.
`);

defineCourse("STSI4209", "MSIM4309", "13", "13.45–15.15 WITA", "Pemrograman Berbasis Web", `
# Website dan HTML
HTML semantik|Pilih elemen berdasarkan peran konten seperti judul, navigasi, dan paragraf.|Struktur bermakna membantu browser dan teknologi bantu memahami isi halaman.|Situs klub memakai teks cetak tebal untuk semua judul sehingga tingkat judulnya tidak terlihat.
Tautan HTML|Gunakan unsur tautan dengan alamat tujuan untuk navigasi.|Tautan membawa pengguna ke lokasi atau halaman yang dirujuk.|Daftar resep perlu membuka detail resep yang berbeda saat namanya dipilih.
Label formulir|Hubungkan label dengan input melalui identitas yang cocok.|Label menyampaikan tujuan isian dan dapat membantu pengguna memilih kontrol dengan mudah.|Dua input kosong pada formulir memiliki tampilan sama dan pengguna bingung mana untuk alamat.
# CSS dan JavaScript
Selektor CSS|Tentukan elemen yang menerima aturan berdasarkan selektor yang sesuai.|Selektor mengatur sasaran aturan tampilan tanpa mengubah struktur konten.|Situs butuh warna latar hanya untuk panel yang berkelas pemberitahuan.
Cascade CSS|Periksa aturan yang bersaing melalui prioritas, kekhususan, dan urutan yang berlaku.|Deklarasi dengan prioritas pemenang menentukan nilai properti akhir pada unsur yang sama.|Dua aturan mengatur warna satu judul dan warna yang terlihat berbeda dari aturan yang baru ditulis.
Event JavaScript|Hubungkan penangan kejadian ke elemen agar kode berjalan saat tindakan terjadi.|Penangan event merespons tindakan pengguna pada waktu yang tepat.|Penghitung ingin bertambah hanya ketika tombol tambah diklik.
# Praktikum Unit 1, Implementasi HTML, CSS, dan JavaScript
Struktur dokumen praktikum|Susun konten dan kontrol halaman terlebih dahulu di HTML.|Kerangka yang jelas memudahkan penambahan tampilan serta interaksi.|Proyek daftar belanja perlu ruang judul, daftar, masukan nama barang, dan tombol tambah.
Pemisahan tampilan praktik|Letakkan aturan tampilan yang dipakai berulang di CSS.|Aturan bersama dapat memberi tampilan konsisten tanpa menduplikasi perubahan di tiap unsur.|Warna semua tombol daftar belanja harus bisa diganti di satu tempat.
Pengujian interaksi praktik|Jalankan halaman dan uji coba tindakan normal serta masukan kosong.|Pengujian dari sisi pengguna menunjukkan apakah kontrol dan penangan dapat bekerja bersama.|Tombol tambah terlihat benar tetapi daftar kosong atau berisi baris kosong saat dipakai.
# Vue.js
Interpolasi Vue|Tampilkan nilai state dalam teks template melalui interpolasi.|Teks mengikuti nilai reaktif yang dipakai template.|Judul kartu produk harus berubah ketika data produk diperbarui.
Kondisi tampilan Vue|Gunakan kondisi untuk merender isi berdasarkan keadaan.|Tampilan dapat berubah ketika syarat menjadi benar atau salah.|Pesan keranjang kosong hanya perlu terlihat ketika tidak ada barang.
State reaktif|Simpan data yang memengaruhi tampilan pada state komponen yang reaktif.|Saat state berubah, tampilan yang bergantung pada data tersebut dapat ikut diperbarui.|Nilai jumlah barang harus langsung terlihat di halaman ketika pengguna memilih tambah.
# Data Binding dan Pengolahannya
Binding dua arah|Gunakan binding input agar nilai tampilan dan state tetap selaras.|Saat pengguna mengetik, model diperbarui. Saat model berubah, kontrol dapat ikut berubah.|Kotak pencarian harus mengubah kata kunci ketika diketik dan dikosongkan ketika state direset.
Computed property|Gunakan perhitungan turunan yang bergantung pada state yang dibaca.|Computed dapat memakai kembali hasil selama dependensinya tidak berubah.|Keranjang perlu memperlihatkan jumlah biaya dari daftar barang yang bisa berubah.
Method Vue|Deklarasikan tindakan sebagai method untuk dipanggil saat diperlukan.|Method berguna untuk tindakan yang dijalankan sebagai respons suatu peristiwa.|Klik tombol perlu mengosongkan seluruh formulir dan mengembalikan pesan ke keadaan semula.
# Watcher dan Praktikum Unit 2
Watcher|Amati perubahan state untuk menjalankan efek samping yang sesuai.|Watcher membantu memicu pekerjaan seperti mengambil data ketika nilai tertentu berubah.|Saat kata kunci berubah, tampilan perlu meminta hasil dari sumber data.
Computed versus watcher|Pilih computed ketika yang diperlukan hanya nilai turunan untuk tampilan.|Menghitung hasil turunan berbeda dari menjalankan efek setelah nilai berubah.|Daftar ingin menunjukkan jumlah barang yang sesuai kategori tanpa memanggil layanan apa pun.
Perubahan state di praktikum Vue|Uji alur dari interaksi menuju state dan dari state menuju tampilan.|Alur dua arah ini membantu menemukan apakah masalah berada pada input, logika, atau hasil render.|Nama masukan berubah, tetapi kartu pratinjau tidak menampilkan nama yang baru.
# Array, Filter, dan Event Handling
Iterasi array|Render satu unsur untuk setiap data dan gunakan identitas yang stabil bila tersedia.|Identitas membantu mempertahankan kaitan unsur tampilan dengan datanya saat daftar berubah.|Daftar catatan dapat diurutkan ulang dan setiap catatan memiliki nomor identitas unik.
Filter tampilan pada Vue di BMP|Gunakan filter pada versi Vue yang dicontohkan modul untuk memformat teks yang ditampilkan.|Filter format mengubah representasi saat ditampilkan tanpa perlu menyunting nilai aslinya di state.|Nama pelanggan tersimpan sesuai input asli, tetapi pratinjau kartu perlu menampilkannya dalam huruf kapital.
Event handling Vue|Daftarkan penangan event pada unsur yang menerima tindakan pengguna.|Penangan dapat memperbarui state berdasarkan klik, pengiriman formulir, atau masukan lain.|Klik tanda minus harus mengurangi jumlah barang yang sesuai di keranjang.
# Components, Canvas, dan Animasi
Komponen dan props|Pakai satu komponen kartu dan teruskan data per instans melalui props.|Props memungkinkan antarmuka yang sama digunakan berulang dengan isi berbeda.|Kartu menu punya struktur sama untuk tiap masakan namun nama serta harganya berbeda.
Canvas|Gambar bentuk pada permukaan kanvas menggunakan konteks penggambaran.|Posisi dan ukuran pada kanvas dapat diatur lewat koordinat.|Aplikasi gambar ingin menempatkan lingkaran pada posisi yang dipilih pengguna.
Animasi|Rencanakan perubahan properti dari keadaan awal ke akhir sepanjang waktu.|Animasi membuat peralihan keadaan lebih mudah diikuti ketika dipakai dengan tujuan jelas.|Panel informasi ingin muncul secara bertahap ketika pengguna membukanya.
# Database dan Praktikum Unit 3
Penyimpanan persisten|Simpan catatan pada basis data agar data dapat diambil kembali setelah sesi berakhir.|State antarmuka biasa hilang saat halaman ditutup atau dimuat ulang.|Pengguna ingin menemukan pesanan yang sama setelah menutup dan membuka kembali situs.
Operasi CRUD|Petakan kebutuhan antarmuka ke operasi membuat, membaca, memperbarui, dan menghapus.|Pembagian operasi membantu menguji perubahan data yang diharapkan pada tiap tindakan.|Admin perlu menambahkan barang, melihat daftar, mengoreksi harga, dan menghapus entri.
Identitas baris database|Gunakan identitas unik untuk memilih rekaman yang diperbarui.|Identitas menghindari perubahan pada beberapa rekaman yang kebetulan punya isi sama.|Dua produk memiliki nama sama, tetapi petugas hanya ingin memperbarui harga salah satunya.
`);

defineCourse("FSAP4102", "ADPU434103", "13", "15.30–17.00 WITA", "Teori Organisasi", `
# Pentingnya Mempelajari Teori Organisasi
Sudut pandang teori organisasi|Gunakan konsep organisasi untuk menelusuri hubungan antara struktur, tujuan, dan perilaku.|Teori memberi kerangka untuk menganalisis pola serta kemungkinan penyebab masalah organisasi.|Layanan administrasi lambat dan penyebabnya mungkin aturan persetujuan atau pembagian peran.
Pertumbuhan organisasi|Sesuaikan koordinasi dan pembagian tugas saat organisasi berkembang.|Pertambahan anggota dan kegiatan membuat cara koordinasi awal semakin sulit dipertahankan.|Komunitas yang semula dikelola tiga relawan mulai melayani ratusan kegiatan bulanan.
Efektivitas organisasi|Periksa apakah tujuan dicapai dan pertimbangkan indikator dari pihak yang relevan.|Efektivitas menilai keberhasilan mencapai keluaran yang diperlukan, termasuk dari lebih dari satu ukuran.|Kantor menyelesaikan banyak berkas tetapi sebagian besar pengguna masih tidak memperoleh layanan tepat waktu.
# Sejarah Teori Organisasi
Aliran klasik|Analisis pembagian tugas, formalitas aturan, serta pengendalian kerja.|Aliran klasik memberi perhatian pada pengaturan formal dan efisiensi dalam organisasi.|Pabrik menstandarkan langkah kerja, membagi pekerjaan secara spesifik, dan menetapkan garis wewenang.
Aliran perilaku|Perhatikan motivasi, hubungan sosial, dan dinamika kelompok dalam kerja.|Faktor manusia memengaruhi hasil organisasi dan tidak dapat dijelaskan dari bagan formal saja.|Kinerja dua kelompok berbeda meski prosedur dan alat mereka sama.
Sistem terbuka|Telusuri input, proses, hasil, dan umpan balik antara organisasi dan lingkungan.|Organisasi menukar bahan, tenaga, dana, atau informasi dengan lingkungan sekitarnya.|Lembaga menyesuaikan layanan setelah menerima perubahan aturan dan tanggapan pengguna.
# Struktur Organisasi
Departementalisasi fungsional|Kelompokkan tugas berdasarkan jenis keahlian atau fungsi yang serupa.|Pengelompokan berdasarkan fungsi memusatkan kompetensi dan membantu standardisasi.|Perusahaan membuat bagian keuangan, pemasaran, dan produksi untuk semua produk.
Sentralisasi|Periksa seberapa jauh keputusan terkumpul di tingkat atas.|Pemusatan keputusan menentukan sejauh mana unit lokal dapat mengambil tindakan sendiri.|Pembelian kecil tiap cabang harus selalu mendapat persetujuan direktur pusat.
Struktur matriks|Susun hubungan tanggung jawab menurut fungsi dan proyek sekaligus.|Matriks menggabungkan dua dimensi koordinasi, sehingga kewenangan perlu diperjelas.|Insinyur bekerja untuk kepala keahlian teknis sekaligus pimpinan proyek produk.
# Lingkungan Organisasi
Lingkungan umum|Perhatikan perubahan sosial, ekonomi, teknologi, dan kebijakan yang berdampak luas.|Faktor umum dapat memengaruhi banyak organisasi walaupun bukan pihak yang berinteraksi langsung.|Inflasi mengubah anggaran dan permintaan pelanggan pada berbagai jenis usaha.
Lingkungan tugas|Analisis pihak luar yang berhubungan langsung dengan kegiatan inti organisasi.|Pemasok, pelanggan, dan pesaing dapat memengaruhi operasi sehari-hari secara langsung.|Keterlambatan satu pemasok bahan baku membuat jadwal produksi harus diatur ulang.
Ketidakpastian lingkungan|Tingkatkan pencarian informasi dan koordinasi saat perubahan sulit diprediksi.|Lingkungan yang cepat berubah atau kompleks membuat kebutuhan informasi dan penyesuaian meningkat.|Aturan baru serta teknologi pesaing berubah cepat dan organisasi sulit memprediksi permintaan.
# Teknologi
Teknologi organisasi|Amati cara suatu organisasi mengubah masukan menjadi hasil.|Teknologi kerja mencakup sarana, teknik, dan pola penyelesaian pekerjaan.|Rumah sakit dan pabrik memakai pengetahuan serta peralatan berbeda untuk menghasilkan layanan atau barang.
Teknologi rutin dan nonrutin|Sesuaikan aturan kerja dengan variasi dan keterdugaan masalah.|Tugas yang berulang lebih mudah distandarkan, sedangkan masalah beragam memerlukan pertimbangan.|Petugas memasukkan data rutin sementara tim peneliti memilih cara berbeda untuk kasus baru.
Teknologi informasi organisasi|Tinjau perubahan akses informasi serta koordinasi setelah teknologi diterapkan.|Informasi yang lebih cepat dapat mengubah aliran kerja, pengawasan, dan pengambilan keputusan.|Cabang dapat memeriksa  stok sendiri melalui sistem tanpa mengirim permintaan ke kantor pusat.
# Strategi
Tujuan organisasi|Nyatakan hasil yang ingin dicapai dengan kriteria yang dapat dipantau.|Tujuan menjadi acuan pemilihan tindakan dan penilaian hasil.|Organisasi ingin mempersingkat penyelesaian pengaduan, tetapi belum menentukan targetnya.
Strategi dan struktur|Sesuaikan pembagian wewenang dan koordinasi dengan arah strategi.|Struktur dapat membantu atau menghambat pelaksanaan strategi yang dipilih.|Perusahaan ingin merespons kebutuhan lokal, tetapi semua keputusan kecil harus melalui pusat.
Pilihan strategi|Bandingkan pilihan tindakan berdasarkan tujuan, lingkungan, dan sumber daya.|Keputusan strategis mengarahkan penggunaan kemampuan organisasi untuk menghadapi kondisi tertentu.|Lembaga harus memilih memperluas layanan ke daerah baru atau memperkuat layanan yang ada.
# Organisasi, Kekuasaan, dan Konflik
Perspektif politik|Kenali pihak yang memiliki kepentingan berbeda dan bagaimana mereka bernegosiasi.|Keputusan organisasi dapat lahir dari tawar-menawar antarkelompok.|Divisi pemasaran dan produksi meminta anggaran tambahan untuk prioritas yang berbeda.
Sumber kekuasaan|Bedakan pengaruh yang berasal dari jabatan, keahlian, atau kendali atas sumber daya.|Pengaruh dapat muncul dari kemampuan yang dibutuhkan pihak lain, meskipun seseorang tidak memegang posisi tertinggi.|Teknisi yang paling memahami peralatan sering menentukan pilihan perbaikan meski bukan pimpinan.
Konflik organisasi|Periksa kepentingan dan ketergantungan sebelum memilih penyelesaian.|Konflik bisa bersumber dari target, sumber daya, atau tanggung jawab yang bersaing.|Dua unit saling menyalahkan karena target kecepatan dan ketelitian diukur dengan cara berbeda.
# Budaya Organisasi
Nilai dan asumsi budaya|Periksa hubungan antara nilai yang dinyatakan dan perilaku yang dianggap wajar.|Budaya memengaruhi cara anggota memahami situasi dan bertindak ketika aturan formal belum jelas.|Organisasi menyebut keterbukaan sebagai nilai, tetapi kritik di rapat biasanya ditekan.
Fungsi budaya|Gunakan nilai bersama untuk membantu anggota menafsirkan prioritas dan perilaku yang diharapkan.|Budaya memberi identitas dan mengarahkan tindakan tanpa harus ada instruksi setiap saat.|Staf secara konsisten membantu rekan melayani warga meski aturannya tidak tertulis.
Sosialisasi budaya|Perkenalkan anggota baru pada kebiasaan melalui contoh, pendampingan, dan umpan balik.|Budaya dipelajari dari interaksi dan praktik harian, selain melalui dokumen.|Karyawan baru ingin tahu bagaimana cara yang pantas menyampaikan masalah kepada tim.
# Organisasi yang Belajar
Pembelajaran organisasi|Ubah hasil refleksi menjadi perubahan praktik yang dapat digunakan bersama.|Organisasi belajar ketika pengetahuan anggota memperbaiki kebiasaan, keputusan, atau prosedur kolektif.|Tim menemukan penyebab kesalahan dan menyusun cara kerja baru untuk seluruh cabang.
Berbagi pengalaman|Beri ruang untuk mendiskusikan percobaan, hasil, dan kesalahan dengan aman.|Melalui pembicaraan terbuka, pengalaman pribadi dapat menjadi bahan pembelajaran tim.|Beberapa tim mengulang kesalahan yang sama karena temuan proyek sebelumnya tidak dibagikan.
Penciptaan pengetahuan|Ubah pengalaman menjadi uraian yang bisa dibagikan, lalu coba terapkan kembali.|Pengetahuan baru dapat dikembangkan saat pengalaman dibahas dan dibawa ke praktik yang lain.|Petugas berpengalaman mendemonstrasikan teknik layanan, tim menuliskannya, dan cabang lain mencobanya.
`);
