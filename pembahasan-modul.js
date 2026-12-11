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
