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

function formativeReason(courseId, question) {
  if (question.tf === 1) return formativeReasons[courseId]?.[question.m]?.[question.n - 1];
  if (question.n === 1) return laterTestReasons[courseId]?.[question.m + ":" + question.tf];
}
