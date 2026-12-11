"use strict";

// One diagnostic clue for each concept, in the same module order as the BMP.
const moduleClues = {
  STSI4206: [
    [
      "Alamat dan konfirmasi pembayaran harus masuk dulu agar pengiriman bisa dimulai.",
      "Yang dicari adalah hasil yang bisa diterima pelanggan atau diteruskan ke tahap berikutnya.",
      "Pertanyaannya tentang pekerjaan mana yang masuk proses dan di titik mana proses mulai serta selesai."
    ],
    [
      "Tim bahkan belum sepakat apa arti «terlambat». Masalahnya perlu dirumuskan sebelum dihitung.",
      "Tim sudah tahu apa yang ingin diperbaiki, tetapi belum punya angka pembanding sebelum perubahan.",
      "Perbaikan sudah diterapkan. Sekarang yang perlu dicek adalah apakah hasilnya bertahan."
    ],
    [
      "Pembuatan aplikasi punya hasil dan titik selesai. Menerima pesanan terus berulang setelahnya.",
      "Tim sedang memilih praktik pengelolaan proyek yang cocok dengan ukuran dan risiko pekerjaan.",
      "Operator, pelanggan, dan manajer terkena dampak berbeda dari proyek yang sama."
    ],
    [
      "Persetujuan kebutuhan menjadi syarat untuk berpindah dari satu tahap ke tahap berikutnya.",
      "Masalahnya muncul karena orang yang perlu tahu perubahan jadwal mendapat kabar terlalu terlambat.",
      "Keterlambatan baru kemungkinan. Tim masih punya waktu menyiapkan respons sebelum itu terjadi."
    ],
    [
      "Kasusnya berbeda-beda, sehingga orang perlu memakai penilaian dan keahlian untuk memilih solusi.",
      "Cara mengenali suara mesin masih tersimpan dalam pengalaman teknisi. Rekannya bisa belajar dengan melihat dan mencoba.",
      "Solusinya sudah diketahui dan sering berulang. Menuliskannya membuat pegawai berikutnya bisa langsung mencarinya."
    ],
    [
      "Direktur butuh ringkasan kinerja beberapa cabang dan bisa membuka rincian cabang yang bermasalah.",
      "Satu kondisi, status garansi, menentukan jalur proses yang akan diikuti.",
      "Pelanggan dan toko adalah peserta terpisah. Kasir dan gudang adalah pembagian peran di dalam toko."
    ]
  ],
  STSI4207: [
    [
      "Aplikasinya sudah ada, tetapi pencatatan retur masih memerlukan petugas, aturan, dan data yang jelas.",
      "Data stok gabungan memungkinkan toko mengubah cara melayani pembeli, misalnya menawarkan barang dari cabang lain.",
      "Rancangan berjalan di simulasi, tetapi bertabrakan dengan pembagian kerja operator di lapangan."
    ],
    [
      "Pekerjaan dilakukan bersama dari tiga lokasi. Versi dokumen yang berbeda membuat perubahan sulit disatukan.",
      "Menggabungkan pengiriman ke rute yang sama dapat menekan biaya per pesanan.",
      "Rekomendasi ukuran memberi manfaat yang bisa dirasakan pelanggan dan membedakan toko dari pesaing."
    ],
    [
      "Daftar kontak adalah data pribadi dan tidak diperlukan untuk memproses pesanan minuman.",
      "Yang perlu diketahui adalah siapa mengubah transaksi, kapan, dan siapa yang bertanggung jawab atas perubahan itu.",
      "Pemantauan sepanjang hari memengaruhi kenyamanan dan ruang gerak orang yang bekerja."
    ],
    [
      "Koneksi dan penyimpanan dipakai banyak aplikasi sekaligus. Gangguan pada fondasi bersama ikut mengganggu semua aplikasi itu.",
      "Aplikasi perlu menangani lonjakan pengguna pada jam penjualan tanpa kehilangan mutu layanan.",
      "Printer lokal masih terhubung. Gangguannya terjadi pada jalur dari kantor ke layanan di internet."
    ],
    [
      "Data gaji masih ada dan nilainya benar. Masalahnya orang tanpa izin bisa membacanya.",
      "Nominal tagihan berubah tanpa izin. Yang terganggu adalah keutuhan dan ketepatan nilainya.",
      "Petugas perlu data sekarang, tetapi penyimpanannya rusak sehingga layanan tidak bisa dipakai."
    ],
    [
      "Dua bagian merujuk alamat yang sama tetapi memegang salinan berbeda. Data bersama memberi satu rujukan.",
      "Perbedaan ejaan membuat satu pelanggan dihitung dua kali. Angka laporan jadi keliru.",
      "Cabang sudah punya pengalaman menangani masalah itu. Pengetahuan tersebut perlu dibagikan agar bisa dipakai ulang."
    ],
    [
      "Satu penjualan perlu tercermin pada stok dan pembukuan di bagian internal yang berbeda.",
      "Pemasok perlu tahu kebutuhan toko lebih awal agar dapat menyesuaikan pasokan sebelum stok habis.",
      "Pelanggan perlu menyelesaikan pembelian secara daring, mulai dari memilih produk sampai pembayaran dan pemenuhan."
    ],
    [
      "Batas stok sudah menjadi aturan yang jelas dan keputusan yang sama bisa dijalankan setiap kali batas itu tercapai.",
      "Biaya, hari ramai, dan jumlah staf perlu dipertimbangkan bersama sebelum manajer memilih jadwal.",
      "Pimpinan perlu melihat pola penjualan lintas cabang, produk, dan waktu dari data yang sudah terkumpul."
    ],
    [
      "Permintaan «lebih mudah» masih terlalu umum. Tim perlu mengetahui tugas pengguna dan hasil yang harus didukung.",
      "Fitur baru memengaruhi lingkup, waktu, dan biaya proyek yang sedang berlangsung.",
      "Mencoba di satu cabang lebih dulu membatasi dampak masalah sebelum prosedur dijalankan di seluruh cabang."
    ]
  ],
  MKDI4203: [
    [
      "Pesanan tercecer pada tahap pencatatan. Mengubah alur pencatatan bisa langsung mengurangi pesanan yang terlewat.",
      "Hambatannya adalah jarak antara usaha dan pembeli. Saluran daring membantu pembeli di kota lain menemukan produk.",
      "Minat pada varian kue belum terbukti. Percobaan kecil bisa mengukur respons sebelum produksi diperbesar."
    ],
    [
      "Mahasiswa mengambil langkah nyata dengan berbicara kepada calon penyewa untuk menyelidiki masalah.",
      "Menguji 20 unit membatasi dampak jika produk tidak laku sekaligus memberi bukti awal permintaan.",
      "Tim tetap mengejar tujuan setelah uji awal sepi, lalu mengubah penawarannya berdasarkan masukan."
    ],
    [
      "Keterampilan fotografi dan relasi pedagang sudah ada. Keduanya dapat dicatat sebagai bekal untuk memilih arah usaha.",
      "Ide jasanya dipilih dari kamera, keahlian, dan kenalan yang bisa digunakan sekarang.",
      "Keputusan berangkat dari batas biaya yang sanggup ditanggung jika uji coba gagal."
    ],
    [
      "Paket yang sering gagal diterima menunjukkan kebutuhan yang mungkin belum terlayani pada kelompok penghuni kos.",
      "Tim masih perlu memahami pengalaman penghuni sebelum menyimpulkan bahwa loker adalah solusinya.",
      "Formulir sederhana memungkinkan orang mencoba jasa yang diusulkan sebelum aplikasi lengkap dibuat."
    ],
    [
      "Penghuni kos dan usaha katering butuh alat berbeda. Perbedaan kebutuhan itu memberi dasar untuk membuat kelompok.",
      "Titik beratnya pada tugas pembeli, yaitu mengemas barang dan mengejar jadwal pengambilan.",
      "Barang pecah adalah kekhawatiran pelanggan. Perlindungan kemasan secara langsung mengurangi kerugian itu."
    ],
    [
      "Makanan sampai saat jam istirahat adalah manfaat yang memberi pekerja alasan memilih layanan tersebut.",
      "Biaya per sesi dan biaya bulanan menerangkan dari mana uang usaha masuk.",
      "Desainer dan alat produksi adalah kemampuan yang dibutuhkan agar jasa desain bisa dijalankan."
    ],
    [
      "Usaha menekan biaya ruang sekaligus menambah manfaat berupa waktu yang lebih fleksibel bagi pekerja.",
      "Tim sedang menilai faktor mana yang perlu dihapus, dikurangi, ditingkatkan, atau diciptakan.",
      "Layanan baru dilepas ke kelompok kecil dahulu agar hambatan bisa diperbaiki sebelum ekspansi."
    ],
    [
      "Keputusan dipandu orang dengan keahlian paling relevan. Orang yang memimpin bisa berbeda menurut tugasnya.",
      "Dua orang mengerjakan penagihan dan tidak ada pemilik tugas pengiriman. Masalahnya ada pada pembagian tanggung jawab.",
      "Tim produksi dan penjualan perlu berbagi waktu ketersediaan agar pekerjaan satu tim bisa dipakai tim lain."
    ],
    [
      "Usaha memilih kesan yang ingin dibangun di benak pekerja, yaitu kopi yang bisa didapat dengan praktis.",
      "Forum dipilih karena calon pembeli profesional memang aktif di sana.",
      "Iklan sudah terlihat tetapi transaksi sedikit. Ukuran tiap tahap membantu menemukan titik penurunan."
    ]
  ]
};

function moduleExplanation(item, selected, correctLetter) {
  const explainCase = ({ clue, reason }) => "<li>" + escapeHtml(clue) + " " + escapeHtml(reason) + "</li>";
  const selectedCases = item.reasoning.options[selected];
  const expectedCases = item.reasoning.options[item.answer];
  const mismatch = selectedCases.flatMap((entry, position) => {
    if (entry === expectedCases[position]) return [];
    const label = expectedCases.length === 2 ? "Bagian " + "AB"[position] + " · " : "";
    return ["<li><strong>" + label + "Pilihanmu terkait " + escapeHtml(entry.concept) + ".</strong> " +
      escapeHtml(entry.reason) + " Pada soal ini, petunjuknya berbeda. " + escapeHtml(expectedCases[position].clue) + "</li>"];
  });
  return '<div class="module-explanation"><p><strong>Jawaban tepat ' + correctLetter + ".</strong> " +
    escapeHtml(item.options[item.answer]).replaceAll("\n", "<br>") + "</p>" +
    "<p><strong>Kenapa jawabannya begitu?</strong></p><ol>" + expectedCases.map(explainCase).join("") + "</ol>" +
    (mismatch.length ? "<p><strong>Kenapa pilihanmu kurang cocok?</strong></p><ul>" +
      mismatch.join("") + "</ul>" : "") + "</div>";
}

// Reasons for the original formative questions, keyed by course, module, test, and number.
const formativeReasons = {
  STSI4206: {
    1: [
      "Kata kuncinya adalah proses yang sedang berjalan. Dengan memeriksa tiap langkah, analis bisa menemukan waktu atau tenaga yang terbuang, misalnya ketika petugas harus mengetik ulang data dari sistem lama. Umur sistem saja belum membuktikan pemborosan.",
      "Kalau kinerja diperiksa berkala, kenaikan waktu layanan bisa terlihat saat masalah masih kecil. Bila hanya melihat hasil sekali, kamu tidak punya pola untuk membedakan perubahan sesaat dari penurunan berkelanjutan."
    ],
    2: [
      "Soal meminta pengecualian. Six Sigma memang memakai data tentang variasi dan cacat untuk memperbaiki proses, tetapi frasa «dengan pertimbangan tertentu saja» mempersempit definisi itu tanpa menjelaskan cara mengukur dan memperbaiki proses."
    ],
    3: [
      "Soal meminta unsur yang bukan bagian dari kerangka manajemen proyek. Siklus hidup, area pengetahuan, dan sertifikasi berhubungan dengan praktik atau kompetensi manajemen. Perangkat keras bisa dipakai untuk proyek tertentu, tetapi proyek tetap dapat dikelola tanpa perangkat khusus.",
      "Value-added analysis menanyakan apa yang dihasilkan setiap langkah bagi pelanggan atau proses. Jika langkah hanya menyalin data yang sudah tersedia tanpa keperluan pengendalian, langkah itu layak diperiksa untuk disederhanakan."
    ],
    4: [
      "Ini soal rujukan. Frasa «dari inisiasi hingga penutupan» menunjuk definisi siklus hidup proyek yang dikutip modul dari PMI edisi 2013. Tahun jawaban mengikuti edisi rujukan di buku.",
      "PMBOK adalah singkatan dari Project Management Body of Knowledge. PMI adalah lembaga yang menerbitkannya. Soal menanyakan nama rujukan yang menghimpun pengetahuan manajemen proyek."
    ],
    5: [
      "Kata kuncinya «penggunaan kembali pengetahuan». Knowledge management adalah praktik menangkap, berbagi, dan memakai pengetahuan. Sistemnya adalah alat pendukung, sedangkan tacit dan eksplisit adalah jenis pengetahuan.",
      "Soal meminta pengecualian. Pekerja berpengetahuan menggunakan pemahaman mendalam untuk menilai masalah tertentu. Pengetahuan umum saja belum menggambarkan keahlian yang menjadi ciri pekerjaan itu."
    ],
    6: [
      "Pangkat atau masa kerja orang yang membaca informasi berbeda dari dasar klasifikasi informasi. Laporan dapat dibedakan berdasarkan sifat isi, penggunaan, atau tingkat keputusan manajemen yang dilayani.",
      "Soal menyebut klasifikasi menurut tingkat manajemen. Pembagiannya mengikuti kebutuhan keputusan strategis, taktis, dan operasional. «Deferensial» tidak merujuk salah satu dari tiga tingkat itu."
    ]
  },
  STSI4207: {
    1: [
      "Data adalah catatan mentah. Setelah diolah dan diberi konteks, data menjadi informasi. Contohnya, angka tiap transaksi berubah menjadi laporan penjualan harian. Manajer dapat memakai laporan itu untuk mengambil keputusan.",
      "Kata kuncinya «berbagi data». Perangkat telekomunikasi memungkinkan data bergerak dari satu perangkat atau lokasi ke lokasi lain. Penyimpanan data saja belum membuat dua lokasi bisa saling bertukar data."
    ],
    2: [
      "Menerima pesanan adalah langkah awal hubungan jual beli dengan konsumen. Produksi menyiapkan barang dan keuangan menangani pencatatan atau pembayaran, biasanya setelah pesanan diterima.",
      "Kata kuncinya «berdagang melalui internet». E-commerce mencakup transaksi membeli atau menjual lewat saluran elektronik, misalnya memesan barang dari toko daring."
    ],
    3: [
      "Istilah «abu-abu secara legal» berarti kasus baru belum jelas cakupannya dalam hukum yang ada. Sulit mengendalikan data adalah masalah praktis. Ketidakjelasan aturan adalah yang membuatnya jadi persoalan legal.",
      "Pembajakan memakai atau menggandakan karya tanpa izin pemegang hak. Jadi dimensi moral yang paling langsung adalah hak kepemilikan atas perangkat lunak dan kewajiban menghormatinya."
    ],
    4: [
      "SAN berarti Storage Area Network, yaitu jaringan yang dirancang untuk menghubungkan server dengan perangkat penyimpanan. Pada soal singkatan ini, kata «Area» membedakannya dari opsi yang mirip.",
      "Pada layar sentuh, permukaan yang menampilkan informasi juga menerima masukan ketika disentuh. Contohnya, menu di ponsel bisa dipilih dengan mengetuk langsung gambarnya."
    ],
    5: [
      "Petunjuk penentunya adalah tuntutan tebusan. Ransomware membatasi akses ke komputer atau data lalu meminta pembayaran. Virus dan worm menjelaskan pola penyebaran, sedangkan adware berkaitan dengan iklan.",
      "Petunjuknya adalah pelaku negara dan sasaran infrastruktur negara lain. Itulah konteks peperangan siber dalam soal. Kata kuncinya ada pada siapa yang bertindak dan sasaran tindakan."
    ],
    6: [
      "Satu bit menyimpan satu nilai biner, 0 atau 1. Delapan bit membentuk satu byte. Bayangkan bit sebagai satu sakelar dan byte sebagai satu kelompok delapan sakelar.",
      "Redundansi berarti fakta yang sama tersimpan berulang di beberapa tempat. Jika alamat pelanggan disalin ke beberapa tabel lalu hanya satu salinan diperbarui, salinannya bisa saling bertentangan."
    ],
    7: [
      "Deskripsi soal merujuk organisasi berskala besar dengan banyak unit, yaitu enterprise. Entrepreneur dan technopreneur merujuk pelaku usaha, sehingga jenis istilahnya berbeda.",
      "Divisi yang bekerja sendiri cenderung menyimpan datanya sendiri. Ketika divisi lain sulit melihat atau memakai data itu, setiap divisi menjadi silo informasi."
    ],
    8: [
      "Penggajian rutin mengikuti aturan yang dapat ditulis, seperti gaji pokok, tunjangan, dan potongan. Karena langkahnya berulang dan kriterianya jelas, keputusan itu tergolong terstruktur.",
      "Sebagian pemilihan pemasok bisa dinilai dengan aturan, misalnya harga, tetapi keandalan dan kualitas hubungan kerja juga perlu pertimbangan. Gabungan aturan dan penilaian membuatnya semi terstruktur."
    ],
    9: [
      "Ini pertanyaan kronologi buku. Angka 1970 adalah periode penggunaan resmi SDLC yang dijadikan jawaban dalam BMP. Petunjuknya adalah «secara resmi», sehingga soal ini menguji rujukan tahun.",
      "Proses penggajian sudah ada. Ketika komputer menjalankan langkah yang sebelumnya dihitung manual, proses yang sama menjadi otomatis."
    ]
  },
  MKDI4203: {
    1: [
      "Aplikasi digital bisa membantu kebutuhan pokok seperti belanja makanan, kebutuhan pelengkap, sampai kebutuhan mewah. Karena pertanyaan menyebut konsumen secara luas, pilihan yang mencakup ketiga kategori paling sesuai.",
      "Petunjuknya ada pada kebutuhan modal untuk mengembangkan usaha. Dalam periodisasi yang dipakai modul, pemisahan peran penyedia modal dari pelaku usaha dikaitkan dengan abad ke-18."
    ],
    2: [
      "Soal meminta pengecualian. Inovasi disruptif menuntut kemampuan membayangkan peluang, disiplin mencoba, dan kreativitas. Stabilitas menggambarkan kondisi yang ingin dipertahankan, bukan kecakapan untuk mendorong perubahan.",
      "Kata kuncinya adalah percepatan ekonomi. Investasi yang stagnan berarti investasi tidak bertambah, sehingga berlawanan dengan arah percepatan yang diminta."
    ],
    3: [
      "Inteligensia, abstraksi, dan daya tangkap berkaitan dengan cara memahami informasi. Dalam pengelompokan soal, ketiganya masuk kemampuan dasar, berbeda dari kebiasaan kerja atau sifat kepribadian.",
      "Soal meminta pengecualian dari unsur kepribadian kuat. Kerja efisien menggambarkan cara memakai waktu dan sumber daya, sehingga lebih dekat ke kebiasaan kerja."
    ],
    4: [
      "Kunci yang tercatat memilih Facebook. Namun pertanyaannya meminta pengecualian, dan Facebook, Twitter, serta grup WhatsApp semuanya dapat dipakai berbicara dengan calon pelanggan. Turnitin digunakan untuk pemeriksaan kemiripan teks. Bandingkan dengan soal berikutnya yang memakai pertanyaan serupa."
      ,"Tujuan risetnya adalah menjangkau calon pembeli dan mendapatkan tanggapan. Facebook, Twitter, dan grup WhatsApp bisa dipakai untuk komunikasi itu. Turnitin berfungsi memeriksa kemiripan dokumen."
    ],
    5: [
      "Ciri yang disebut adalah menilai kualitas dan manfaat sebelum membeli. Perilaku membandingkan itu menunjukkan konsumen cerdas dan kritis saat memilih produk.",
      "Teknologi informasi memudahkan orang memulai dan menjalankan usaha melalui saluran digital. Perubahan pada cara memulai usaha itulah yang dirujuk oleh pilihan «berwirausaha»."
    ],
    6: [
      "Freemium menggabungkan layanan dasar gratis dan fitur premium berbayar. Kata «gratis» penting karena model harga rendah tetap mengenakan biaya untuk mulai memakai produk.",
      "Titik berangkatnya adalah biaya produk. Penjual lalu menambah besaran tertentu untuk menutup biaya dan memperoleh hasil. Itu cara kerja penetapan harga biaya plus margin."
    ],
    7: [
      "Kunci yang tercatat memilih persaingan langsung. Dalam kerangka Blue Ocean, persaingan langsung adalah ciri laut merah. Frasa «kecuali» bikin butir ini bermasalah karena menciptakan ruang pasar baru justru ciri laut biru. Baca pembedaan konsepnya saat mengulas soal.",
      "Inovasi nilai membandingkan manfaat bagi pembeli, harga, dan biaya. Distribusi dapat membantu produk sampai ke pembeli, tetapi bukan unsur inti keseimbangan nilai dan inovasi yang dimaksud soal."
    ],
    8: [
      "Soal meminta pengecualian dari kategori perilaku yang sedang dibandingkan. Orientasi tugas, perhatian pada anggota, dan kepemimpinan transformasional menggambarkan cara memimpin. Fleksibilitas lebih menggambarkan kemampuan menyesuaikan cara itu."
    ],
    9: [
      "Shopping goods muncul ketika pembeli membandingkan beberapa pilihan dari sisi harga, kualitas, atau model. Membandingkan sepatu di beberapa toko adalah contoh pola belanja itu.",
      "Unsought goods adalah barang yang belum dipikirkan atau belum aktif dicari konsumen. Pada contoh ini, orang baru mempertimbangkan batu nisan ketika suatu kebutuhan khusus timbul."
    ]
  }
};

const laterTestReasons = {
  STSI4206: {
    "1:2": "Identifikasi proses menghasilkan peta tingkat tinggi yang menunjukkan proses apa saja yang ada serta hubungan di antaranya. Itulah arsitektur proses. Rincian urutan kerja setiap proses bisa dipetakan setelahnya.",
    "3:2": "Monitoring and controlling berarti membandingkan kemajuan aktual dengan rencana dan mengambil tindakan bila ada selisih. PMBOK mengelompokkan kegiatan itu sebagai satu kelompok proses.",
    "4:2": "Kata kuncinya «dilacak dan dipantau». Alat pelacakan mencatat status pekerjaan agar tim bisa melihat apakah jadwal atau hasil mulai menyimpang dari rencana.",
    "4:3": "Ada 8 orang. Masing-masing bisa berkomunikasi dengan 7 orang lain, sehingga hitungan awalnya 8 × 7 = 56. Karena pasangan A–B sama dengan B–A, bagi dua. Hasilnya 28 saluran.",
    "6:2": "Model proses menggambarkan langkah dan perpindahan pekerjaan. Setelah melihat alurnya, tim bisa menemukan langkah yang berulang atau titik tunggu dan menyederhanakannya. Itu yang meningkatkan efisiensi."
  },
  STSI4207: {
    "1:2": "Streaming mengubah cara pelanggan menerima dan membayar akses ke film atau musik. Contohnya, pelanggan bisa berlangganan katalog alih-alih membeli satu salinan. Perubahan penawaran dan cara memperoleh pendapatan itu termasuk model usaha baru.",
    "1:3": "Pendekatan hard menggunakan model formal dan metode teknik untuk analisis. Petunjuk «dasar ilmu teknik» langsung menunjuk ke pendekatan ini.",
    "2:2": "Masalahnya adalah kelompok di organisasi punya kepentingan berbeda terhadap anggaran atau sumber daya yang sama. Perundingan dan pengaruh antarkelompok termasuk politik organisasi.",
    "4:2": "Dalam packet switching, pesan dibagi menjadi paket. Tiap paket dapat melewati rute yang tersedia dan disusun kembali di tujuan. Paket tidak wajib melewati rute yang sama.",
    "6:2": "Pengetahuan bisa tersimpan di orang dan bagian yang berbeda. Kolaborasi memungkinkan mereka berbagi pengalaman, menggabungkan informasi, dan memakainya untuk menyelesaikan masalah.",
    "7:2": "Model pengecer menjual produk kepada konsumen akhir. Pada klasifikasi soal, petunjuk «toko online» menunjuk ke fungsi ritel yang dilakukan melalui internet.",
    "9:2": "Waktu dan anggaran adalah dua batas yang bisa diperiksa terhadap rencana proyek. Dalam konteks soal, proyek dinilai lewat hasil yang selesai sesuai jadwal dan biaya yang ditetapkan."
  },
  MKDI4203: {
    "1:2": "Soal meminta pengecualian. Sikap apatis membuat orang mengabaikan perubahan dan masukan, padahal persaingan digital menuntut wirausaha aktif belajar serta menyesuaikan diri.",
    "2:2": "Petunjuknya «pandangan ke depan» dan «menginspirasi orang lain». Visioner berarti mampu melihat arah jangka panjang lalu mengajak tim bergerak menuju tujuan itu.",
    "3:2": "Bird in hand berarti memulai dari sarana yang sudah dekat dan tersedia, seperti keterampilan, peralatan, dan kenalan. Wirausaha memakai bekal yang ada untuk memilih langkah awal yang bisa dilakukan sekarang.",
    "5:2": "Umur, jenis kelamin, pendapatan, dan pekerjaan menggambarkan karakteristik penduduk. Karena dasar pengelompokannya berasal dari ciri tersebut, jenisnya segmentasi demografis.",
    "6:2": "Customer relationship menjelaskan cara usaha membangun dan menjaga hubungan dengan pelanggan. Mengakuisisi, mempertahankan, dan mengembangkan pelanggan semuanya bergantung pada hubungan ini.",
    "9:2": "Email dan banner memanfaatkan saluran daring. BMP mengelompokkan contoh saluran langsung seperti email dan SMS bersama banner pada pembahasan pemasaran melalui kanal digital."
  }
};

// 13 December exams. Each row is a module; each inner group is one formative test.
const december13Reasons = {
  STSI4402: [
    [
      ["Kata kuncinya «tata kelola TI». Soal membedakan ranah keputusan dan pengawasan TI dari fungsi administrasi SDM. SDM tetap dibutuhkan untuk menjalankan TI, tetapi konteks pertanyaan adalah kategori dalam kerangka tata kelolanya.", "Unit bisnis dan pelanggan punya kebutuhan serta risiko berbeda. Contohnya, persetujuan untuk perubahan laporan internal bisa lebih sederhana daripada perubahan pada sistem pembayaran."],
      ["Level 5 adalah tingkat optimalisasi dalam model kematangan yang dipakai soal. Petunjuknya adalah perbaikan berkelanjutan. Prosesnya sudah berjalan baik dan hasil pengukuran dipakai untuk terus memperbaikinya."]
    ],
    [
      ["Soal meminta pengecualian. Tata kelola memilih investasi TI berdasarkan kebutuhan dan tujuan bisnis. Jika urutannya dibalik dan prioritas TI sendiri dijadikan tujuan utama, hubungan TI dengan manfaat bisnis menjadi kabur.", "Auditor menguji apakah kontrol yang dirancang benar-benar dijalankan dan efektif. Misalnya, auditor memeriksa sampel persetujuan pembayaran untuk melihat apakah pemeriksaan kedua sungguh terjadi."],
      ["Hasil dari desain, transisi, dan operasi menjadi masukan kembali untuk strategi. Kalau suatu layanan sering terganggu saat dipakai, temuannya membantu organisasi memperbaiki standar atau prioritas berikutnya."]
    ],
    [
      ["Penyedia awan bisa melayani banyak pelanggan dengan infrastruktur bersama. Sebagian biaya perangkat dan pemeliharaan internal dapat berkurang, bergantung pada pemakaian dan kontrak.", "Transparansi berarti penyedia dapat menunjukkan bukti bahwa kontrolnya berjalan, misalnya laporan penilaian kontrol. Dari bukti itu, pelanggan dapat menilai perlindungan datanya."],
      ["Kata kuncinya «melindungi sistem dan data». Keamanan mencakup proses dan kontrol apa saja yang menjaga data serta layanan dari ancaman, misalnya pembatasan akses dan pemulihan data."]
    ],
    [
      ["Kunci BMP menyamakan istilahnya dalam kalimat ini, tetapi keduanya punya fokus berbeda. SOA menjelaskan cara aplikasi disusun dari layanan. SaaS menjelaskan cara perangkat lunak ditawarkan kepada pengguna. Ini butir yang perlu dibaca hati-hati.", "SOA memisahkan kemampuan aplikasi menjadi layanan yang berinteraksi melalui antarmuka. Contohnya, layanan pelacakan bisa diperbarui tanpa mengganti seluruh aplikasi pesanan selama kontrak antarmukanya tetap cocok."],
      ["Konfigurasi mencatat komponen yang terpasang dan hubungan mereka. Contohnya, versi basis data dan aplikasi yang memakainya membantu tim menilai dampak ketika versi itu diganti."]
    ],
    [
      ["ECM membantu organisasi mengelola dokumen sepanjang siklus hidupnya, mulai dari menyimpan hingga mengendalikan versi dan akses. Contohnya, petugas dapat menemukan prosedur terbaru tanpa menebak berkas mana yang sah.", "Jika dokumen mudah ditemukan dan versi resminya jelas, transaksi bisa lebih cepat dan kesalahan akibat salinan lama berkurang. Itulah hubungan ECM dengan efisiensi, pengendalian, dan biaya."],
      ["Soal meminta pengecualian dalam daftar fokus audit tata kelola TI yang dipakai modul. Manajemen keuangan merupakan area audit tersendiri, meski data biaya dan anggaran bisa menjadi bukti pendukung audit TI."]
    ],
    [
      ["Aturan tata kelola perlu dijalankan unit bisnis setiap hari. Komitmen pada etika dan integritas membantu memastikan laporan, persetujuan, dan penanganan masalah tetap jujur serta bisa ditelusuri.", "Whistleblower adalah orang yang menyampaikan dugaan pelanggaran kepada pihak yang dapat menindaklanjuti. Contohnya, pegawai memakai kanal pelaporan untuk menyampaikan dugaan manipulasi catatan."],
      ["Media sosial bisa membantu komunikasi. Risikonya juga perlu dikelola, seperti informasi sensitif terunggah atau nama perusahaan dipakai tanpa izin. Tata kelola menetapkan siapa yang boleh menerbitkan, memantau, dan merespons."]
    ]
  ],
  STSI4209: [
    [
      ["Dalam kronologi yang digunakan BMP, 1991 merujuk pada perkenalan web kepada publik. Petunjuk «diperkenalkan» penting karena pembuatan dan peluncuran publik merupakan peristiwa berbeda.", "Download berarti memindahkan data dari server atau sumber jarak jauh ke perangkatmu. Saat kamu mengirim berkas dari perangkatmu ke server, arahnya kebalikan."],
      ["Kata «isi» menunjuk HTML yang menyusun judul, paragraf, dan elemen lainnya. Istilah «tata letak» dalam soal digunakan luas. Posisi visual dan gaya biasanya diatur dengan CSS."],
      ["Dalam struktur dasar dokumen, HTML memuat bagian seperti head dan body. Input adalah elemen yang bisa ditambahkan untuk menerima jawaban pengguna, jadi halaman sederhana tidak wajib memilikinya."]
    ],
    [
      ["Cascading Style Sheets adalah kepanjangan CSS. «Cascading» merujuk pada cara browser menentukan aturan gaya mana yang berlaku jika beberapa aturan menyasar elemen yang sama.", "Tahun 1996 pada kunci merujuk pada tonggak standardisasi CSS1 yang dipakai dalam kronologi modul. Kata «diciptakan» di pertanyaan dipakai secara longgar karena gagasan awal dan standardisasi tidak terjadi pada tahun yang sama."],
      ["Dalam konteks halaman web yang diajarkan, browser menjalankan JavaScript pada sisi pengguna, misalnya untuk menanggapi klik. Itu yang dimaksud client-side di soal."]
    ],
    [
      ["Editor seperti Notepad dipakai untuk menulis dan mengubah teks sumber HTML. Browser lalu membaca teks itu dan menampilkan hasilnya.", "Browser menerjemahkan struktur HTML menjadi halaman yang terlihat. Editor memperlihatkan sumber yang ditulis, sedangkan browser memperlihatkan hasilnya."]
    ],
    [
      ["Bootstrap berfokus pada tata letak dan komponen tampilan. Walaupun punya perilaku berbasis JavaScript, kategorinya di soal dibedakan dari framework aplikasi seperti Vue.", "Soal meminta pengecualian. «Enable» sendiri terlalu umum untuk menjelaskan keunggulan teknis. Bandingkan dengan pilihan yang menyebut sifat framework yang bisa dijelaskan atau diperlihatkan."],
      ["Sistem reaktif melacak data yang dipakai tampilan. Ketika nilainya berubah, Vue memperbarui bagian tampilan yang bergantung pada nilai tersebut, seperti jumlah barang di keranjang."],
      ["v-if membaca kondisi. Elemen dirender jika kondisinya benar, misalnya pesan stok kosong yang hanya muncul saat jumlah stok nol."]
    ],
    [
      ["v-bind mengalirkan nilai dari state ke atribut atau properti elemen, misalnya state URL mengisi atribut tautan. Mengubah kontrol di layar tidak otomatis menulis balik ke state lewat v-bind saja.", "v-model menghubungkan kontrol dan state dua arah. Saat kamu mengetik, state ikut berubah. Saat state direset, isi kontrol juga berubah."],
      ["Computed property menaruh perhitungan turunan di luar template. Tampilan cukup membaca hasil seperti totalKeranjang tanpa menuliskan ulang langkah menghitungnya."],
      ["Bentuk yang dimaksud adalah interpolasi dengan dua kurung kurawal yang mengapit satu ekspresi penjumlahan, seperti {{ bilangan + 2 }}. Tanda kurung pada opsi yang tercatat tampak tidak rapi. Ikuti pola sintaks ini saat menulis kode."]
    ],
    [
      ["Watch mengamati perubahan nilai dan menjalankan tindakan sebagai responsnya, misalnya mengambil hasil baru setelah kata kunci berubah.", "Computed cocok untuk menghitung hasil turunan dari state, misalnya menjumlahkan harga barang dalam keranjang. Watch dipakai ketika perubahan perlu memicu tindakan."]
    ],
    [
      ["Dalam tipe dasar JavaScript yang dibahas soal, nilai seperti 42 dan 3.5 sama-sama bertipe number. Jika 42 ditulis dengan tanda kutip, nilainya menjadi teks.", "Boolean mewakili dua keadaan logis, true dan false. Contohnya, apakah pengguna sudah memilih opsi atau belum."],
      ["Dalam versi Vue yang dipakai BMP, filter format mengubah cara teks ditampilkan. Misalnya, nama tampil sebagai huruf kapital sementara nilai aslinya tetap tersimpan seperti saat dimasukkan."],
      ["v-on menghubungkan kejadian dengan penangannya, misalnya klik atau penekanan tombol keyboard. Penangan baru dipanggil ketika kejadian yang sesuai terjadi."]
    ],
    [
      ["Komponen adalah bagian UI yang bisa dipakai ulang. Dalam istilah Vue yang dijelaskan BMP, setiap kemunculan komponen bekerja sebagai instans dengan data atau masukannya sendiri.", "el dipakai untuk menentukan titik pemasangan aplikasi pada pola yang dibahas BMP. Komponen anak dirender oleh induknya, jadi ia menerima posisi melalui struktur komponen."],
      ["Canvas adalah elemen HTML yang menyediakan permukaan untuk menggambar. JavaScript kemudian memakai konteks gambar untuk menentukan bentuk, posisi, dan warna."],
      ["Komponen transition membantu Vue memberi efek saat elemen masuk atau keluar, misalnya panel yang memudar ketika ditampilkan atau ditutup."]
    ],
    [
      ["DBMS berarti Database Management System. Ia adalah perangkat lunak yang membantu membuat, mengubah, dan mengambil catatan dari basis data.", "Istilah bakunya adalah Structured Query Language. SQL digunakan untuk menyatakan operasi seperti mengambil data, misalnya meminta daftar barang yang stoknya rendah."]
    ]
  ],
  FSAP4102: [
    [
      ["Individu adalah unit paling kecil. Kita bisa mengamati satu pegawai dahulu sebelum menilai bagaimana kelompoknya bekerja atau bagaimana organisasi berhubungan dengan lingkungan.", "Analisis mikro melihat perilaku orang dan kelompok. Motivasi menjelaskan dorongan seseorang, sedangkan kepemimpinan menjelaskan bagaimana pengaruh bekerja di antara orang-orang."],
      ["Daur hidup mengibaratkan organisasi seperti makhluk hidup yang lahir, berkembang, dan dapat mengalami kemunduran. Fokusnya adalah bagaimana kebutuhan organisasi berubah sepanjang usia."],
      ["Perancang perlu menghubungkan kebutuhan organisasi, seperti aturan dan pembagian tugas, dengan kemampuan serta kebutuhan orang yang menjalankannya."]
    ],
    [
      ["Aliran klasik menekankan susunan formal kerja. Kejelasan tugas, wewenang, dan prosedur dipandang membantu kerja organisasi menjadi lebih teratur.", "Weber ingin peran dan syarat jabatan jelas, termasuk pemilihan berdasarkan kemampuan. Jika tugas kabur dan orang dipilih tanpa kriteria, keputusan mudah bergantung pada hubungan pribadi."],
      ["Sistem tertutup melihat organisasi seolah batasnya memisahkan organisasi dari lingkungan. Model ini menekankan apa yang terjadi di dalamnya."],
      ["Sistem terdiri dari bagian yang saling memengaruhi. Di toko, kegagalan pencatatan stok bisa mengganggu penjualan dan pengiriman, sehingga hasil ditentukan hubungan antarbagian."]
    ],
    [
      ["Struktur membantu mencapai tujuan dengan menentukan siapa mengerjakan apa dan bagaimana pekerjaan dikoordinasikan. Struktur berfungsi sebagai alat untuk menjalankan pekerjaan.", "Diferensiasi berarti membagi pekerjaan menjadi unit lebih khusus. Contohnya, pekerjaan usaha dibagi menjadi pemasaran, keuangan, dan produksi."],
      ["Manajer dapat memilih desain karena lingkungan berubah. Jika pelanggan di tiap daerah punya kebutuhan berbeda, struktur terpusat mungkin membuat cabang sulit merespons tepat waktu."],
      ["Struktur divisional memberi tiap pasar atau wilayah unit yang bisa menyesuaikan pelayanan dengan kebutuhannya. Diversifikasi membuat kebutuhan koordinasinya berbeda dari struktur tunggal."]
    ],
    [
      ["Lingkungan dapat memberi tekanan dari beberapa arah sekaligus. Pelanggan mengubah permintaan, pemasok memengaruhi pasokan, dan aturan menentukan batas operasi.", "Organisasi bertukar sumber daya dengan lingkungan. Menyesuaikan produk atau layanan dengan kebutuhan pihak di luar membantu organisasi memperoleh dukungan agar bisa terus bekerja."],
      ["Dalam pembedaan yang dipakai soal, teori kontingensi menyoroti kesesuaian dengan kondisi lingkungan. Teori ketergantungan sumber menanyakan pihak mana yang menguasai sumber daya penting sehingga punya pengaruh lebih besar."],
      ["Penyesuaian internal mengubah cara kerja atau struktur. Penyesuaian eksternal mengubah cara berhubungan dengan pihak luar, misalnya mencari pemasok cadangan ketika pasokan utama tidak stabil."]
    ],
    [
      ["Basis data memungkinkan petugas menemukan atau memperbarui catatan lebih cepat. Informasi itu bisa dipakai untuk mengatur alur pelayanan agar warga tidak memberi data yang sama berulang kali.", "Pilihan teknologi memengaruhi bagaimana pekerjaan dibagi dan keputusan diambil. Bila organisasi ingin mempertahankan struktur tertentu, sistem teknis sebaiknya mendukung pembagian tanggung jawab itu."],
      ["Perrow mengamati bagaimana pengetahuan dipakai untuk menangani tugas, termasuk seberapa banyak pengecualian muncul dan apakah solusinya mudah dianalisis."],
      ["Bayangan Naisbitt menghubungkan tiga kemampuan: pengolahan data dari komputer, tayangan audiovisual dari televisi, dan komunikasi jarak jauh dari telepon."]
    ],
    [
      ["Tujuan menjawab hasil apa yang diinginkan. Strategi menghubungkan arah tujuan itu dengan pilihan tindakan dan sumber daya untuk mencapainya.", "Tujuan memberi arah, tindakan menunjukkan langkah yang diambil, dan alokasi sumber daya menunjukkan apa yang dikerahkan. Contohnya, target layanan lebih cepat harus disertai langkah perbaikan dan petugas yang mengerjakannya."],
      ["Strategi korporasi melihat keseluruhan organisasi. Ia menetapkan peran tiap unit, misalnya unit mana yang dikembangkan dan bagian mana yang memakai sumber daya bersama."],
      ["Aliran desain mencari kecocokan antara kekuatan serta kelemahan di dalam organisasi dengan peluang dan ancaman di luar. Strategi dipilih dari pertemuan dua kondisi itu."]
    ],
    [
      ["Manajemen atas mengendalikan keputusan strategis dan pembagian sumber daya besar. Keputusan tersebut memengaruhi banyak pihak sehingga sering menjadi tempat tawar-menawar kepentingan.", "Pemilihan manajer utama mengubah siapa yang punya wewenang dan arah keputusan. Karena dampaknya besar bagi banyak kelompok, isu itu mudah berkembang menjadi politis."],
      ["Reward power berasal dari kemampuan memberikan imbalan. Di kasus ini, orang tersebut berpengaruh karena dapat memberikan promosi jabatan."],
      ["Pandangan interaksionis menerima bahwa persaingan atau konflik tertentu bisa mendorong perbaikan. Seleksi terbuka, misalnya, dapat merangsang kandidat menunjukkan kemampuan terbaik."]
    ],
    [
      ["Organisasi yang punya pekerjaan serupa dapat berbeda cara mengambil keputusan atau merespons kesalahan. Kebiasaan dan makna bersama itu membuat satu organisasi khas.", "Makna dipelajari bersama oleh anggota, misalnya apa yang dianggap sebagai pelayanan baik. Cara memaknai kebiasaan tersebut memandu tindakan, bahkan ketika aturannya tidak ditulis."],
      ["Kata kuncinya «dapat diamati». Artefak budaya terlihat dari luar, contohnya tata ruang, upacara, atau seragam. Nilai dan asumsi lebih sulit diamati langsung."],
      ["Sosialisasi membantu orang baru memahami kebiasaan dan harapan kerja. Ketika anggota menafsirkan prioritas dengan cara yang serupa, koordinasi menuju tujuan lebih mudah."]
    ],
    [
      ["Cerita Friedman dipakai untuk memperlihatkan bahwa perdagangan melampaui asal budaya suatu barang. Jaringan produksi dan pengetahuan distribusi membuat produsen dari negara lain dapat memasoknya.", "Kebijakan baru bekerja ketika pelaksanaannya berjalan. Birokrasi yang berkualitas membantu menerjemahkan kebijakan pemerintah menjadi layanan dan keputusan nyata."],
      ["Dalam rumusan soal, individu punya otonomi untuk bertindak dan memakai informasi, tetapi tetap berhubungan dengan orang lain. Otonomi berjalan bersama tanggung jawab menjaga hubungan sosial."],
      ["Kemampuan mengirim berita dalam jumlah jauh lebih besar memberi petunjuk perubahan kapasitas komunikasi. Teknologi informasi mempercepat arus data lintas wilayah dan mendukung hubungan global."]
    ]
  ]
};

// Examples use the same [module][formative test][question] positions as the reasons.
const december13Examples = {
  STSI4402: [
    [
      ["Di sebuah toko, manajer SDM mengatur cuti pegawai. Tim tata kelola TI menentukan siapa yang boleh melihat data penjualan dan siapa yang menyetujui perubahan aplikasi kasir.", "Mengganti warna struk cukup disetujui kepala toko. Mengganti sistem pembayaran perlu diuji dulu dan disetujui bagian keuangan karena risikonya lebih besar."],
      ["Setiap bulan, tim kasir menghitung waktu pemulihan mesin. Setelah menemukan penyebab paling sering, tim memperbaikinya dan mengukur lagi bulan berikutnya."]
    ],
    [
      ["Kalau pembeli sering batal karena pembayaran lambat, perbaiki pembayaran dulu. Membeli layar baru di kantor belum menjawab masalah pelanggan itu.", "Auditor mengambil sepuluh tagihan dan melihat apakah semuanya disetujui orang kedua. Pemeriksaan itu menunjukkan apakah aturan dipakai dalam praktik."],
      ["Jika portal sering macet saat pendaftaran dibuka, tim operasi melaporkan jam dan jumlah pengguna yang terdampak. Informasi ini membantu pimpinan menetapkan target kapasitas baru."]
    ],
    [
      ["Pemilik kedai menyewa penyimpanan daring untuk arsip foto. Ia membayar layanan sesuai pemakaian tanpa membeli perangkat penyimpanan sendiri.", "Saat menitipkan arsip di gudang, kamu meminta catatan siapa yang bisa masuk. Untuk penyimpanan awan, penyedia bisa menunjukkan laporan kontrol akses sebagai bukti serupa."],
      ["Sebuah koperasi membatasi siapa yang bisa membaca data anggota, mencatat perubahan, dan menguji apakah salinan cadangannya bisa dikembalikan."]
    ],
    [
      ["Kampus membangun satu layanan cek status mahasiswa yang dipanggil beberapa aplikasi. Itu contoh SOA. Saat kampus berlangganan aplikasi rapat yang dioperasikan penyedia, itu contoh SaaS.", "Aplikasi toko dan aplikasi kurir sama-sama memakai layanan cek alamat. Selama format masukan dan hasilnya tetap sama, tim dapat memperbaiki layanan itu tanpa merombak kedua aplikasi."],
      ["Sebelum mengganti server, teknisi membuka daftar komponennya dan menemukan bahwa server dipakai aplikasi gudang dan kasir. Kedua aplikasi ikut dijadwalkan untuk diuji."]
    ],
    [
      ["Di kantor, aturan penggantian biaya tersimpan dalam tiga versi. ECM membantu pegawai membuka satu versi resmi, melihat riwayat perubahan, dan menemukan siapa yang menyetujuinya.", "Pegawai bisa menemukan formulir terbaru dari satu tempat. Waktu mencari file turun dan pekerjaan tidak perlu diulang karena memakai formulir lama."],
      ["Audit TI bisa memeriksa siapa yang dapat masuk ke aplikasi pembukuan. Audit keuangan menilai apakah saldo dan pencatatan yang dihasilkan sudah benar."]
    ],
    [
      ["Cabang yang menemukan transaksi ganda melaporkannya dan menyimpan jejak koreksi. Manajer tidak menyembunyikan kejadian itu hanya agar laporan cabang terlihat bagus.", "Petugas menemukan tagihan fiktif dan memakai kanal laporan internal yang berwenang memeriksa bukti. Melaporkan dugaan itulah peran whistleblower."],
      ["Akun resmi kampus bermanfaat untuk mengumumkan jadwal. Kampus juga perlu menentukan siapa yang boleh mengunggah agar data mahasiswa tidak ikut tersebar."]
    ]
  ],
  STSI4209: [
    [
      ["Bayangkan toko menyiapkan etalasenya sebelum hari pembukaan. Pekerjaan persiapan dan hari ketika publik pertama kali bisa mengunjunginya adalah dua peristiwa berbeda.", "Mengambil PDF dari portal ke ponsel adalah download. Mengirim tugas dari ponsel ke portal adalah upload."],
      ["Pada halaman jadwal, HTML menandai nama mata kuliah sebagai judul dan jadwal sebagai tabel. CSS dapat memberi jarak antarkolom dan warna pada baris."],
      ["Halaman yang hanya berisi jam buka warung bisa memiliki judul dan paragraf tanpa input. Input baru dibutuhkan, misalnya saat pengunjung dapat memasukkan nama untuk reservasi."]
    ],
    [
      ["Satu aturan memberi semua judul warna hitam, sementara aturan yang lebih khusus memberi judul pengumuman warna biru. Keduanya ada di CSS. Browser menentukan aturan yang berlaku untuk tiap judul.", "Ketika ujian menanyakan tahun CSS menurut modul, ingat 1996 sebagai tonggak standar pertama, seperti membedakan tahun rancangan dibuat dari tahun rancangan disahkan."],
      ["Tombol tambah barang bisa langsung menaikkan angka keranjang di layar. Untuk perubahan tampilan itu, browser menjalankan kode JavaScript di perangkat pengguna."]
    ],
    [
      ["Kamu menulis kode judul di Notepad. Notepad menampilkan karakter yang kamu ketik, sebagaimana buku catatan menyimpan naskah.", "Setelah menyimpan file HTML, kamu membukanya di Chrome. Chrome menampilkan judul sebagai judul halaman, bukan sebagai deretan tag mentah."]
    ],
    [
      ["Bootstrap bisa membuat tombol dan susunan kolom terlihat konsisten. Vue bisa menghubungkan tombol tambah ke data keranjang agar angka di layar ikut berubah.", "Jika seseorang menyebut sebuah framework «enable», tanyakan apa yang dimungkinkan. Pernyataan seperti «tampilan otomatis mengikuti perubahan data» bisa ditunjukkan dengan contoh."],
      ["Saat jumlah barang berubah dari 1 menjadi 2, tampilan keranjang yang memakai data itu ikut menunjukkan 2 tanpa harus mengetik ulang teksnya."],
      ["Tulisan «Stok habis» muncul ketika jumlah stok nol. Setelah stok ditambah, kondisi itu salah sehingga tulisan tidak dirender lagi."]
    ],
    [
      ["Jika state menyimpan alamat foto terbaru, v-bind dapat meneruskannya ke atribut src sehingga gambar berganti saat alamat berubah.", "Saat mengetik nama pada formulir, state nama ikut berubah. Saat pengguna menekan Reset dan state dikosongkan, kotak nama ikut kosong. Itulah dua arah."],
      ["Jika jumlah dan harga satuan berubah, computed dapat menghasilkan total baru. Template cukup menampilkan total itu."],
      ["Jika bilangan bernilai 5, ekspresi {{ bilangan + 2 }} menampilkan 7. Dua kurung kurawal meminta Vue menghitung ekspresinya."]
    ],
    [
      ["Ketika pengguna mengganti kota pengiriman, watch dapat memicu pengambilan daftar kurir untuk kota baru.", "Harga satuan 10 ribu dan jumlah 3 menghasilkan total 30 ribu. Computed menyajikan total turunan itu, sedangkan tindakan seperti mengirim email membutuhkan penangan tersendiri."]
    ],
    [
      ["Nilai 12 dan 2.5 dapat dijumlahkan menjadi 14.5. Jika 12 disimpan sebagai teks, nilainya mungkin perlu diubah menjadi angka sebelum dihitung.", "Kotak «Ambil di toko» hanya punya dua keadaan: dipilih atau tidak. Boolean menyimpan keadaan itu sebagai true atau false."],
      ["Database menyimpan nama «andi». Filter tampilan pada versi di BMP bisa menampilkannya sebagai «ANDI» pada kartu tanpa mengubah data tersimpan."],
      ["Menekan Enter di kotak pencarian dapat memanggil fungsi cari. v-on menghubungkan kejadian penekanan tombol itu ke fungsi."]
    ],
    [
      ["Dua kartu makanan dapat dibuat dari komponen yang sama. Kartu pertama menerima nama Nasi Goreng dan kartu kedua menerima nama Soto, sehingga masing-masing tampil dengan isi sendiri.", "Aplikasi dipasang di satu titik pada halaman. Kartu produk muncul di dalam aplikasi karena dipanggil dari template induk, tanpa memasang titik el baru untuk tiap kartu."],
      ["Elemen canvas seperti kertas kosong. Kode gambar menentukan di koordinat mana garis dan lingkaran diletakkan."],
      ["Saat panel bantuan ditutup, transition bisa membuat panel memudar dulu sebelum hilang, sehingga pengguna dapat mengikuti perpindahan tampilan."]
    ],
    [
      ["Pada toko, DBMS menyimpan daftar produk dan membantu kasir mengambil atau memperbarui stok. Data adalah catatannya, sedangkan DBMS adalah perangkat yang mengelolanya.", "Kalau kasir bertanya «produk mana yang stoknya di bawah lima?», SQL memungkinkan pertanyaan itu ditulis sebagai permintaan data yang bisa dijalankan basis data."]
    ]
  ],
  FSAP4102: [
    [
      ["Untuk menyelidiki antrean kantor, kamu bisa mulai dari cara seorang petugas memeriksa berkas. Setelah itu, baru lihat koordinasi tim dan aturan kantor secara keseluruhan.", "Mengapa seorang petugas kehilangan semangat dan bagaimana kepala loket mendukung tim adalah pertanyaan mikro. Bagaimana seluruh kantor merespons aturan baru adalah pertanyaan yang lebih luas."],
      ["Komunitas kecil awalnya bisa berkoordinasi lewat satu grup. Setelah anggotanya ratusan, komunitas mulai membutuhkan pembagian peran dan prosedur baru."],
      ["Kantor ingin layanan cepat, tetapi hanya beberapa petugas terlatih memeriksa berkas rumit. Desain kerja harus menyesuaikan target layanan dengan keahlian petugas."]
    ],
    [
      ["Pada loket, seorang petugas memeriksa kelengkapan dan seorang lainnya menyetujui. Aliran klasik akan menyoroti kejelasan pembagian tugas dan wewenang itu.", "Jika petugas dipilih karena kenal pimpinan, warga bisa mendapat layanan berbeda. Aturan seleksi berdasarkan keahlian membantu membuat keputusan pengangkatan lebih konsisten."],
      ["Bayangkan analis hanya memeriksa jadwal dan alur kerja di dalam pabrik. Pemasok, pelanggan, dan perubahan pasar dikesampingkan dalam modelnya."],
      ["Di kedai, bagian belanja yang terlambat membeli beras akan mengganggu dapur dan penjualan. Ketiganya berbeda tugas tetapi saling bergantung."]
    ],
    [
      ["Sebuah koperasi membuat alur persetujuan agar pinjaman bisa diproses cepat dan tetap diperiksa. Pembagian tanggung jawab itu dipilih karena mendukung tujuan layanan.", "Ketika warung berkembang, orang yang sama tidak lagi membeli bahan, memasak, dan mencatat semuanya. Tugas dibagi menjadi beberapa fungsi khusus."],
      ["Kurir yang melayani kota dan pegunungan mungkin memberi cabang keleluasaan memilih jadwal. Rute dan cuaca di dua wilayah berbeda sehingga satu aturan pusat kurang cocok."],
      ["Produsen makanan bisa membentuk divisi untuk penjualan eceran dan katering. Eceran membutuhkan banyak kemasan kecil, sementara katering mengurus pesanan dalam jumlah besar."]
    ],
    [
      ["Warung bisa ditekan sekaligus oleh harga bahan yang naik, pelanggan yang menginginkan jam buka lebih panjang, dan pemasok yang mengubah jadwal pengiriman.", "Puskesmas yang menemukan banyak warga sulit datang pagi dapat menyesuaikan jam layanan agar lebih cocok dengan kebutuhan warga."],
      ["Jika permintaan naik, penyesuaian jadwal kerja menunjukkan kecocokan dengan lingkungan. Jika satu pemasok menguasai bahan penting, mencari pemasok tambahan bisa mengurangi ketergantungan."],
      ["Saat bahan sering terlambat, kedai bisa mengubah jadwal produksi di dalam dan mencari pemasok cadangan di luar. Dua tindakan itu menangani dua sisi masalah."]
    ],
    [
      ["Ketika warga kembali ke kantor, petugas menemukan riwayat permohonannya dari nomor berkas. Warga tidak harus mengisi semua data lagi.", "Jika cabang berwenang menyetujui pembelian kecil, perangkat lunak perlu menyediakan akses persetujuan di cabang, bukan selalu mengirim transaksi ke pusat."],
      ["Mencetak struk biasanya rutin dengan langkah tetap. Mendiagnosis penyebab mesin berisik bisa memunculkan banyak kasus berbeda dan membutuhkan pengetahuan teknisi."],
      ["Ponsel masa kini bisa menghitung, menayangkan video, dan memungkinkan panggilan. Tiga fungsi yang dulu identik dengan perangkat terpisah kini hadir dalam satu perangkat."]
    ],
    [
      ["«Antrean rata-rata di bawah 15 menit» adalah tujuan. Menambah loket pada jam ramai dan mengubah jadwal staf adalah bagian strategi untuk mencapainya.", "Koperasi ingin menyelesaikan permohonan lebih cepat. Ia menyederhanakan formulir dan menugaskan dua petugas pada jam sibuk. Target, tindakan, dan sumber daya terlihat di contoh itu."],
      ["Direksi yang memiliki unit toko dan unit pengiriman menentukan unit mana yang diperluas serta layanan apa yang digunakan bersama. Itu keputusan strategi tingkat korporasi."],
      ["Kedai yang punya resep tahan lama melihat permintaan antar-kota meningkat. Strategi mengirim produk kemasan masuk akal karena kemampuan internal cocok dengan peluang di luar."]
    ],
    [
      ["Pemasaran dan produksi sama-sama ingin tambahan anggaran. Keputusan akhirnya berada di manajemen atas, sehingga keduanya berusaha meyakinkan pengambil keputusan.", "Jika manajer baru dapat mengubah pembagian anggaran cabang, beberapa kelompok akan mendukung kandidat yang dianggap memahami kebutuhan mereka."],
      ["Seorang kepala bagian bisa memberi promosi kepada staf yang berkinerja baik. Pengaruhnya berasal dari imbalan yang bisa ia berikan."],
      ["Dua tim diminta mengusulkan cara mempercepat pelayanan. Persaingan yang diatur dengan aturan adil dapat menghasilkan ide yang lebih baik tanpa perlu menjadi konflik pribadi."]
    ],
    [
      ["Dua kantor punya aturan keluhan serupa. Di satu kantor, masalah diceritakan terbuka saat rapat. Di kantor lain, orang cenderung diam. Kebiasaan itu membedakan budaya keduanya.", "Jika seluruh tim memahami «cepat tanggap» sebagai memberi kabar awal kepada warga pada hari yang sama, makna bersama itu membantu mereka bertindak konsisten."],
      ["Seragam dan papan aturan bisa dilihat langsung. Asumsi bahwa pelanggan selalu didahulukan perlu disimpulkan dari cara anggota bertindak."],
      ["Pegawai baru ikut mendampingi senior di loket. Dari cara senior menyapa warga dan menangani keluhan, ia belajar prioritas pelayanan yang diharapkan."]
    ],
    [
      ["Souvenir yang melambangkan kota tertentu mungkin diproduksi di negara lain, lalu dijual lewat jaringan distribusi lintas negara.", "Program layanan daring perlu kebijakan dan anggaran. Warga baru merasakan manfaatnya jika birokrasi dapat mengelola permohonan dan memperbaiki kendala pelayanan."],
      ["Anggota komunitas bisa memilih sumber informasi sendiri. Saat membagikan kabar ke grup, ia tetap perlu mempertimbangkan dampaknya dan memeriksa apakah kabar itu benar."],
      ["Dulu satu kantor mengirim laporan kurir ke beberapa cabang. Sekarang satu unggahan dapat dibaca semua cabang sekaligus. Perubahan kapasitas dan kecepatan itulah yang menghubungkan lebih banyak tempat."]
    ]
  ]
};

function formativeExample(courseId, question) {
  return december13Examples[courseId]?.[question.m - 1]?.[question.tf - 1]?.[question.n - 1];
}

const businessModuleOne = {
  1: {
    3: ["Frasa tentang keunggulan kompetitif dalam lingkungan yang bergejolak merujuk ke Jeston dan Nelis dalam BMP. Mereka mengaitkan pengelolaan proses dengan kemampuan organisasi merespons perubahan pasar.", "Ketika pembeli pindah ke belanja daring, toko yang cepat mengubah proses pemesanan dan pengiriman punya peluang mempertahankan pelanggan."],
    4: ["Dalam konteks soal, globalisasi membuka akses ke lokasi produksi dan pemasok yang biayanya berbeda. Perusahaan dapat memilih kombinasi yang lebih efisien bila penghematan melebihi tambahan biaya logistik.", "Produsen membandingkan pemasok dalam dan luar negeri dengan menghitung harga, kirim, dan risiko keterlambatan sebelum memilih."],
    5: ["BMP mengaitkan rumusan ini dengan Hutton. Petunjuknya adalah analisis proses dapat berdiri sebagai usaha perbaikan atau menjadi bagian dari proyek yang lebih luas seperti penerapan ERP atau perancangan ulang proses.", "Toko bisa menganalisis alur retur untuk proyek kecil. Analisis yang sama juga dibutuhkan jika seluruh pencatatan dipindah ke ERP."],
    6: ["Proses yang direncanakan membuat kebutuhan sumber daya dan titik risiko terlihat sebelum pekerjaan dimulai. Tim dapat membuang langkah ganda dan menetapkan pemeriksaan pada pekerjaan yang rawan salah.", "Sebelum membeli stok, toko mengecek catatan gudang. Pemeriksaan sederhana itu membantu mencegah pesanan berlebih."],
    7: ["Kalimat pertama menggambarkan peningkatan produktivitas melalui alur kerja yang lebih baik. Soal memasangkannya langsung dengan label pengurangan kesalahan manusia. Manfaat itu berkaitan, tetapi mengukur hal berbeda: jumlah hasil per waktu dan frekuensi kesalahan.", "Memindah printer lebih dekat dapat mempercepat pelayanan. Menambahkan pemeriksaan nomor pelanggan membantu mengurangi kesalahan."],
    8: ["Kata pentingnya «dimanfaatkan dengan benar». Teknologi bisa memberi manfaat ketika menjawab kebutuhan proses dan orang tahu cara memakainya.", "Aplikasi stok membantu toko bila pegawai mencatat barang masuk dan keluar secara teratur. Data yang tidak diperbarui tetap menyulitkan pembelian barang."],
    9: ["Istilah business analytics mencakup analisis data bisnis yang luas. Keterlibatan dan loyalitas pengguna perlu indikator tertentu, sehingga menyebut business analytics sebagai satu alat khusus untuk keduanya kurang tepat.", "Toko dapat menilai keterlibatan dari kunjungan berulang dan loyalitas dari pembelian ulang. Kedua ukuran bisa dianalisis bersama."],
    10: ["Layanan pelanggan membantu menjawab kebutuhan dan menyelesaikan keluhan. Pengalaman itu memengaruhi apakah pelanggan percaya dan mau kembali.", "Pembeli menerima pesanan yang salah. Toko yang cepat menjelaskan dan menggantinya memberi pelanggan alasan untuk membeli lagi."]
  },
  2: {
    2: ["Proses ada setiap kali pekerjaan berulang untuk menghasilkan sesuatu, meskipun langkahnya belum pernah dipetakan. Peta adalah dokumentasinya.", "Warung tetap menerima pesanan, memasak, dan menyerahkan makanan meski belum punya diagram atau petunjuk tertulis."],
    3: ["Petunjuknya data dihasilkan dari aliran proses. Indikator kinerja proses mengukur bagaimana rangkaian kegiatan berjalan, seperti waktu penyelesaian atau banyaknya pesanan yang harus diperbaiki.", "Toko mengukur menit sejak pesanan diterima hingga siap diambil, lalu membandingkan nilainya antarpekan."],
    4: ["Kata «sebelum menjadi masalah besar» mengarah pada penilaian berkelanjutan. Dengan memantau pola dari waktu ke waktu, tim bisa mendeteksi penurunan kecil dan bertindak lebih awal.", "Jika waktu layanan naik beberapa hari berturut-turut, kepala toko dapat memeriksa pembagian staf sebelum antrean makin panjang."],
    5: ["Asisten virtual adalah sarana yang dapat membantu pengguna melalui percakapan atau langkah terpandu. CEO, CTO, dan pemimpin adalah peran manusia dalam organisasi.", "Asisten virtual bisa memberi status kiriman dan meneruskan kasus yang rumit ke petugas layanan."],
    6: ["Identifikasi proses terutama menentukan proses mana yang ada dan bagaimana proses itu dikelompokkan atau diprioritaskan. Komunikasi dengan pemangku kepentingan mendukung pekerjaan itu, tetapi kemudahan berkomunikasi bukan tujuan utama kriteria pemilihan proses.", "Gudang membuat peta proses pengadaan, penyimpanan, dan pengiriman, lalu menetapkan proses prioritas berdasarkan manfaat dan masalah yang sering muncul."],
    7: ["Inti Six Sigma adalah memakai data untuk menemukan variasi dan cacat lalu memperbaiki proses. Rangkaian yang umum dipelajari adalah DMAIC, yaitu Define, Measure, Analyze, Improve, dan Control.", "Pabrik botol mendefinisikan isi kurang, mengukur jumlah botol terdampak, mencari penyebabnya, memperbaiki mesin, lalu memantau hasilnya."],
    8: ["Lean mencari pemborosan, yaitu pekerjaan atau sumber daya yang tidak membantu menghasilkan nilai yang dibutuhkan. Menghilangkan pemborosan bisa mempersingkat alur.", "Jika dua petugas memasukkan nomor pesanan yang sama ke sistem berbeda, toko bisa menyatukan pencatatan agar pekerjaan tidak dilakukan dua kali."],
    9: ["Urutan aktivitas disebut proses karena langkah-langkahnya terhubung dan memberi hasil tertentu. Proses bisa melintasi bagian organisasi meski tiap bagian punya tugas berbeda.", "Penjualan menerima pesanan, gudang menyiapkan barang, lalu kurir mengirimkannya. Ketiganya bekerja menuju hasil yang sama."],
    10: ["Teks soal yang tersimpan berupa penggalan kalimat. Kunci mencatat Benar. Gagasan yang dapat dipelajari dari potongan ini adalah bahwa langkah proses saling terhubung dan masing-masing menyumbang pada penyelesaian masalah.", "Kasir memverifikasi pembayaran dan gudang menyiapkan barang. Langkahnya berbeda, tetapi keduanya diperlukan agar pesanan sampai."]
  }
};

function formativeReason(courseId, question) {
  if (Object.hasOwn(december13Reasons, courseId)) {
    return december13Reasons[courseId][question.m - 1]?.[question.tf - 1]?.[question.n - 1];
  }
  if (question.tf === 1) return formativeReasons[courseId]?.[question.m]?.[question.n - 1];
  if (question.n === 1) return laterTestReasons[courseId]?.[question.m + ":" + question.tf];
}
