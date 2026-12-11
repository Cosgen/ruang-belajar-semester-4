"use strict";

// Definitions and situations that are narrower than a module title.
// Options are matched by text so shuffled choice order does not change the explanation.
const formativeConcepts = `
STSI4206|arsitektur proses|Arsitektur proses menunjukkan kelompok proses dan hubungan di antaranya pada tingkat organisasi.|Peta tingkat tinggi toko menghubungkan pengadaan, penjualan, dan pengiriman sebelum setiap langkah digambar.
STSI4206|indikator kinerja proses|Ukuran ini menilai hasil atau cara kerja proses dari data operasional, seperti waktu, biaya, atau tingkat kesalahan.|Gudang mengukur persentase pesanan yang dikemas tepat waktu.
STSI4206|six sigma|Six Sigma memakai data untuk menemukan sumber variasi dan cacat serta memeriksa hasil perbaikannya.|Pabrik mengukur berapa banyak botol yang kurang isi dan mencari tahap yang menyebabkan variasi.
STSI4206|lean|Lean berfokus pada aliran kerja dan pengurangan aktivitas yang tidak menambah nilai atau tidak diperlukan untuk kendali.|Toko menghapus pencatatan ulang alamat yang sudah diambil otomatis dari pesanan.
STSI4206|define|Tahap Define merumuskan masalah, sasaran, dan batas sebelum tim memulai pengukuran rinci.|Klinik menentukan bahwa antrean dinilai lambat jika pasien menunggu lebih dari 30 menit.
STSI4206|measure|Tahap Measure mengumpulkan data awal yang bisa menjadi pembanding setelah perubahan.|Klinik mencatat waktu tunggu selama dua minggu sebelum menambah loket.
STSI4206|analyze|Tahap Analyze mencari penyebab berdasarkan data, agar perbaikan menyasar sumber masalah.|Waktu tunggu ternyata paling lama saat verifikasi berkas, bukan saat pemeriksaan dokter.
STSI4206|improve|Tahap Improve memilih dan menguji solusi untuk penyebab yang ditemukan.|Klinik mencoba formulir verifikasi lebih ringkas dan membandingkan hasilnya.
STSI4206|control|Tahap Control menjaga agar perbaikan bertahan dengan memantau ukuran dan menetapkan tindak lanjut.|Setelah antrean turun, petugas tetap mencatat waktu layanan tiap minggu.
STSI4206|value-added analysis~value added analysis|Analisis nilai memeriksa tiap langkah untuk membedakan pekerjaan yang memberi manfaat dari pekerjaan yang hanya menambah beban.|Petugas menghapus pengetikan ulang yang tidak menambah informasi, sambil mempertahankan pemeriksaan yang wajib.
STSI4206|pmbok|PMBOK menghimpun pengetahuan manajemen proyek. PMI adalah lembaga penerbitnya.|Ketika merencanakan jadwal dan risiko, manajer merujuk PMBOK untuk menyusun pendekatan.
STSI4206|work breakdown structure~wbs|WBS memecah lingkup atau hasil proyek menjadi bagian yang lebih kecil agar bisa direncanakan dan dikelola.|Proyek toko dibagi menjadi pembangunan kasir, integrasi stok, dan pelatihan staf.
STSI4206|initiating~inisiasi|Inisiasi memberi dasar dan otorisasi awal untuk proyek atau fase.|Pimpinan menyetujui tujuan proyek serta menunjuk penanggung jawab sebelum rencana rinci dibuat.
STSI4206|planning~perencanaan|Perencanaan menjabarkan pekerjaan dan cara mencapai sasaran sebelum tim melaksanakan pekerjaan utama.|Manajer memperkirakan kebutuhan staf, jadwal, dan biaya untuk uji coba sistem.
STSI4206|executing~pelaksanaan|Pelaksanaan mengerjakan rencana dan mengoordinasikan sumber daya untuk menghasilkan keluaran proyek.|Tim membangun formulir dan melatih operator sesuai rencana yang disepakati.
STSI4206|monitoring and controlling~monitoring dan controlling|Pemantauan dan pengendalian membandingkan kondisi aktual dengan rencana dan menindaklanjuti penyimpangan.|Bila pengujian terlambat seminggu, manajer mengukur dampaknya dan memperbarui jadwal.
STSI4206|closing~penutupan|Penutupan menyelesaikan penerimaan hasil, penyerahan, dan administrasi akhir proyek atau fase.|Aplikasi diterima pengguna dan tim mencatat apa yang perlu diperbaiki pada proyek berikutnya.
STSI4206|tacit knowledge~pengetahuan tacit|Pengetahuan tacit lahir dari pengalaman dan sering sulit dipindahkan hanya lewat tulisan.|Teknisi senior mengenali mesin bermasalah dari suara dan mendemonstrasikannya kepada staf baru.
STSI4206|explicit knowledge~explisit knowledge~pengetahuan eksplisit|Pengetahuan eksplisit sudah dinyatakan dalam bentuk yang bisa disimpan dan dibagikan.|Prosedur keselamatan mesin dituangkan dalam panduan yang dapat dibaca semua operator.
STSI4206|knowledge management~manajemen pengetahuan|Manajemen pengetahuan mengatur cara memperoleh, membagikan, menyimpan, dan memakai pengetahuan kembali.|Setelah menyelesaikan keluhan yang rumit, tim menyimpan langkahnya agar cabang lain dapat menggunakannya.
STSI4206|gateway|Gateway menunjukkan kapan alur bercabang atau bertemu menurut aturan model proses.|Retur diarahkan ke jalur penggantian atau penolakan berdasarkan kondisi garansi.
STSI4206|pool|Pool menggambarkan peserta proses, sementara lane memisahkan peran di dalam peserta itu.|Pelanggan dan toko memakai pool berbeda. Kasir dan gudang bisa menjadi lane di dalam pool toko.
STSI4206|lane|Lane membagi pekerjaan peserta berdasarkan penanggung jawab.|Persetujuan ditempatkan pada lane supervisor, sementara pencatatan pada lane petugas.
STSI4206|eis~executive information system|EIS menyajikan informasi ringkas yang membantu pimpinan memantau dan menelusuri kinerja.|Direktur melihat cabang dengan penjualan paling turun sebelum membuka rincian transaksinya.
STSI4207|informasi|Informasi adalah data yang sudah diberi konteks sehingga menjawab kebutuhan penggunanya.|Jumlah transaksi yang tersebar di banyak struk diolah menjadi laporan penjualan harian.
STSI4207|e-commerce~perdagangan elektronik|Perdagangan elektronik mencakup transaksi jual beli melalui saluran elektronik.|Pembeli memilih barang, membayar, dan menerima konfirmasi melalui situs toko.
STSI4207|privasi|Privasi berhubungan dengan bagaimana data pribadi dikumpulkan, digunakan, dan dibagikan.|Aplikasi pengiriman memerlukan alamat, tetapi tidak perlu meminta daftar kontak.
STSI4207|akuntabilitas|Akuntabilitas membuat keputusan atau tindakan dapat dipertanggungjawabkan kepada pihak yang relevan.|Jejak transaksi mencatat siapa yang mengubah tagihan dan kapan perubahan terjadi.
STSI4207|kerahasiaan|Kerahasiaan membatasi siapa yang boleh melihat informasi.|Penggajian hanya dapat dibuka petugas yang diberi wewenang.
STSI4207|integritas|Integritas menjaga data tetap tepat dan terlindung dari perubahan tanpa izin.|Nominal tagihan hanya dapat diubah dengan persetujuan bagian keuangan.
STSI4207|ketersediaan|Ketersediaan berarti informasi atau layanan dapat diakses ketika dibutuhkan oleh pengguna yang berwenang.|Tim menyiapkan salinan cadangan dan menguji pemulihan sistem pesanan.
STSI4207|storage area network~san|SAN merupakan jaringan yang menghubungkan server dengan sistem penyimpanan.|Beberapa server kantor memakai jaringan khusus untuk mengakses penyimpanan bersama.
STSI4207|redundancy~redundansi|Redundansi data berarti satu fakta disimpan pada beberapa tempat. Salinan yang dikelola buruk dapat tidak konsisten.|Alamat pelanggan berubah di catatan pemasaran tetapi tetap lama di catatan gudang.
STSI4207|silo informasi|Silo muncul ketika informasi tersimpan terpisah dan bagian lain sulit mengakses data yang dibutuhkan.|Tim penjualan memiliki angka pesanan, tetapi gudang mengetahuinya hanya dari laporan akhir hari.
STSI4207|byte|Satu byte terdiri dari delapan bit. Bit adalah digit biner 0 atau 1.|Delapan sakelar dengan dua keadaan masing-masing bisa dibayangkan sebagai satu kelompok bit.
STSI4207|erp~enterprise resource planning|ERP menyatukan data dan proses internal lintas fungsi supaya satu transaksi bisa memperbarui bagian yang terkait.|Penjualan mengurangi stok dan menghasilkan catatan pembukuan pada sistem yang sama.
STSI4207|crm~customer relationship management|CRM membantu mengelola data dan interaksi dengan pelanggan untuk penjualan, pemasaran, dan layanan.|Petugas melihat riwayat keluhan sebelum menindaklanjuti permintaan pelanggan.
STSI4207|scm~supply chain management|SCM mengoordinasikan aliran bahan, informasi, dan pesanan di antara pihak dalam rantai pasok.|Pemasok melihat ketersediaan stok toko agar pengiriman berikutnya bisa dijadwalkan lebih awal.
STSI4207|keputusan terstruktur~terstruktur|Keputusan terstruktur memiliki prosedur tetap yang bisa diulang dengan data dan aturan jelas.|Nilai gaji rutin dihitung dengan aturan tunjangan dan potongan yang sudah ditetapkan.
STSI4207|semi terstruktur~semi-terstruktur|Keputusan semi terstruktur menggabungkan kriteria yang bisa dihitung dengan penilaian manusia.|Saat memilih pemasok, harga bisa dihitung, sedangkan keandalan dan kualitas kerja perlu dinilai.
STSI4207|tidak terstruktur~tak terstruktur|Keputusan tak terstruktur menghadapi kondisi baru yang tidak punya aturan lengkap.|Direksi menilai apakah masuk pasar baru ketika data permintaan dan reaksi pesaing belum pasti.
STSI4207|sdlc|SDLC menyusun pengembangan sistem ke dalam tahap, sehingga hasil setiap bagian bisa ditinjau sebelum melanjutkan.|Tim mengumpulkan kebutuhan, merancang solusi, membangun, menguji, lalu menerapkan sistem.
MKDI4203|visioner|Seorang visioner membayangkan kondisi yang ingin dicapai dan memberi arah tindakan sekarang.|Pemilik memahami bahwa pelanggan akan lebih sering membeli daring, lalu menyiapkan saluran itu sebelum permintaan naik.
MKDI4203|bird in hand~bird-in-hand|Prinsip ini memulai usaha dari siapa kamu, apa yang sudah kamu tahu, dan siapa yang kamu kenal.|Mahasiswa memakai kamera, pengalaman foto, dan jaringan pedagang yang sudah dimiliki untuk menawarkan jasa awal.
MKDI4203|affordable loss|Affordable loss menetapkan batas pengorbanan yang sanggup ditanggung, bukan menggantungkan keputusan awal pada proyeksi untung.|Pemilik mencoba produksi 20 bungkus dengan dana yang sanggup ia lepaskan jika percobaan gagal.
MKDI4203|crazy quilt|Prinsip ini mengembangkan usaha melalui komitmen mitra yang bersedia bergabung.|Penjual camilan dan pemilik kedai sepakat mencoba titik penjualan bersama untuk menguji pelanggan.
MKDI4203|lemonade|Prinsip lemonade memakai kejutan atau perubahan sebagai bahan menciptakan kesempatan.|Pesanan acara batal, lalu tim menjual persediaan dalam paket rumah tangga.
MKDI4203|pilot in the plane~pilot-in-the-plane|Prinsip ini mengarahkan usaha melalui tindakan yang bisa dilakukan dan pengaruh yang bisa dibangun sekarang.|Daripada hanya meramal, pemilik menguji pemesanan dan mengubah penawaran sesuai respons awal.
MKDI4203|empati~empathize|Empati mengumpulkan pemahaman dari sudut pandang pengguna sebelum menyimpulkan solusi.|Tim menemani penghuni kos saat mengambil paket untuk melihat kesulitan sebenarnya.
MKDI4203|prototipe~prototype|Prototipe adalah versi awal yang cukup untuk menguji asumsi sebelum berinvestasi dalam produk lengkap.|Tim mencoba formulir pemesanan sederhana sebelum membuat aplikasi lengkap.
MKDI4203|demografis|Segmentasi demografis menggunakan ciri penduduk seperti umur, pekerjaan, pendidikan, atau penghasilan.|Toko membedakan penawaran bagi mahasiswa dan pekerja berdasarkan profil serta anggarannya.
MKDI4203|geografis|Segmentasi geografis menggunakan lokasi atau wilayah pelanggan.|Toko menawarkan pengiriman hari yang sama hanya untuk pembeli di kecamatan terdekat.
MKDI4203|psikografis|Segmentasi psikografis membedakan konsumen dari gaya hidup, minat, atau nilai yang dipegang.|Satu kelompok memilih produk karena praktis, sedangkan kelompok lain mencari produk ramah lingkungan karena nilai hidupnya.
MKDI4203|freemium~model freemium|Freemium menawarkan fungsi dasar gratis dan mengenakan biaya untuk fungsi tambahan.|Aplikasi catatan bisa dipakai gratis, tetapi sinkronisasi antarperangkat membutuhkan paket berbayar.
MKDI4203|customer relationship~customer relationships|Elemen ini menjelaskan bentuk hubungan untuk mendapatkan, mempertahankan, dan mengembangkan pelanggan.|Usaha mengirim panduan penggunaan dan membuka layanan purnajual agar pelanggan bertahan.
MKDI4203|value proposition~proposisi nilai|Proposisi nilai menyatakan manfaat yang membuat segmen tertentu memilih produk.|Katering menawarkan makan siang yang sampai tepat sebelum istirahat bagi pekerja kantor.
MKDI4203|revenue streams~arus pendapatan|Arus pendapatan menjelaskan bagaimana pembayaran masuk dari pelanggan.|Penyedia kursus menarik biaya satu sesi dan menawarkan paket langganan bulanan.
MKDI4203|blue ocean~samudra biru~laut biru|Blue Ocean mencari ruang pasar baru lewat kombinasi nilai yang berbeda, bukan sekadar merebut pelanggan dalam persaingan lama.|Penyedia kursus menawarkan sesi singkat yang fleksibel untuk pekerja yang tak bisa mengikuti kelas reguler.
MKDI4203|red ocean~laut merah|Red Ocean menggambarkan persaingan memperebutkan konsumen pada pasar yang sudah terbentuk.|Dua toko menawarkan produk hampir sama dan saling menurunkan harga untuk menarik pembeli yang sama.
MKDI4203|shopping goods~shooping goods|Pembeli shopping goods cenderung membandingkan harga, mutu, atau model sebelum membeli.|Seseorang membandingkan beberapa sepatu dari toko berbeda sebelum memilih.
MKDI4203|convenience goods~convinience goods|Convenience goods biasanya dibeli rutin dan dengan sedikit perbandingan.|Pembeli mengambil sabun harian yang biasa dipakai saat belanja mingguan.
MKDI4203|specialty goods|Specialty goods punya ciri khas yang membuat pembeli rela melakukan usaha khusus untuk mendapatkannya.|Kolektor bepergian ke toko tertentu untuk mencari model kamera pilihan.
MKDI4203|unsought goods|Unsought goods biasanya belum terpikir untuk dicari sampai kebutuhan tertentu muncul.|Orang baru mencari jasa perawatan darurat saat alatnya rusak.
STSI4402|cobit|COBIT menghubungkan tujuan bisnis dengan sasaran tata kelola dan manajemen TI, termasuk tanggung jawab dan ukuran hasil.|Organisasi menetapkan pengendalian perubahan aplikasi untuk mendukung tujuan layanan yang andal.
STSI4402|itil~itsm|Praktik pengelolaan layanan TI membantu menjaga mutu layanan sejak perencanaan hingga penanganan gangguan.|Meja bantuan mencatat insiden, memberi prioritas, dan memeriksa apakah layanan benar-benar kembali.
STSI4402|pengendalian internal~kontrol internal|Pengendalian internal mengurangi risiko agar pekerjaan, laporan, dan kepatuhan mencapai tujuan.|Pembuat tagihan dan pemberi persetujuan adalah orang yang berbeda.
STSI4402|soa~service oriented architecture|SOA menyusun fungsi sebagai layanan dengan antarmuka yang dapat dipakai komponen lain.|Aplikasi pesanan dan pengiriman memakai layanan alamat yang sama.
STSI4402|saas~software as a service|SaaS adalah cara memakai aplikasi sebagai layanan yang dioperasikan penyedia.|Kampus berlangganan aplikasi rapat daring tanpa mengelola server aplikasinya sendiri.
STSI4402|ecm~enterprise content management|ECM mengelola informasi dan dokumen termasuk versi, akses, serta penyimpanannya.|Pegawai membuka prosedur versi resmi dari satu tempat dan dapat menelusuri perubahan sebelumnya.
STSI4402|whistleblower~whistleblowing|Pelaporan pelanggaran membawa dugaan masalah kepada pihak yang berwenang memeriksa atau menindaklanjuti.|Pegawai memakai kanal pelaporan internal untuk menyampaikan dugaan pengeluaran fiktif.
STSI4209|html|HTML menyusun struktur serta makna konten halaman. CSS menangani gaya dan JavaScript perilaku.|Judul dan daftar dibuat dengan HTML, lalu CSS memberi warna dan jarak.
STSI4209|css|CSS mengatur tampilan dan tata letak elemen sesuai aturan gaya yang berlaku.|Satu aturan CSS membuat semua tombol pengumuman memiliki warna dan jarak yang konsisten.
STSI4209|javascript|JavaScript menjalankan logika dan interaksi pada halaman dalam konteks peramban yang dibahas BMP.|Ketika tombol diklik, JavaScript menambah jumlah barang pada keranjang.
STSI4209|v-bind|v-bind menghubungkan nilai state ke atribut atau properti komponen.|Alamat gambar di state mengisi src. Saat alamat baru dipilih, gambar ikut berubah.
STSI4209|v-model|v-model menyelaraskan input dan state dua arah.|Mengetik mengubah state nama. Mereset state juga mengosongkan kotak nama.
STSI4209|v-if|v-if merender bagian template sesuai hasil kondisi.|Tampilkan pesan «Stok habis» hanya ketika stok nol.
STSI4209|v-show|v-show mengubah keterlihatan elemen yang sudah dirender dengan pengaturan display.|Panel tetap berada di dokumen tetapi disembunyikan sampai pengguna membuka panel.
STSI4209|v-for|v-for mengulang template untuk item dalam data.|Daftar berisi lima produk menghasilkan lima kartu dari template yang sama.
STSI4209|v-on|v-on mengikat penangan ke peristiwa seperti klik atau tombol keyboard.|Saat tombol diklik, fungsi tambah dipanggil.
STSI4209|computed property~computed properties~computed|Computed menyajikan nilai turunan dari state dan memperbaruinya ketika dependensi terkait berubah.|Total keranjang berubah ketika harga atau jumlah barang berubah.
STSI4209|watcher~watch|Watcher menanggapi perubahan nilai untuk menjalankan tindakan yang diperlukan.|Perubahan kota memicu permintaan daftar kurir baru.
STSI4209|props|Props meneruskan data dari komponen induk kepada anak.|Induk mengirim nama dan harga yang berbeda ke setiap kartu produk.
STSI4209|canvas|Canvas adalah permukaan gambar yang dapat digambar melalui JavaScript.|Aplikasi menggambar lingkaran di koordinat yang diklik pengguna.
STSI4209|dbms~database management system|DBMS mengelola penyimpanan, pengambilan, dan perubahan data terstruktur.|Sistem toko mengambil catatan barang dan memperbarui stoknya di basis data.
STSI4209|sql~structured query language~structure query language|SQL dipakai untuk menyatakan operasi pada basis data, seperti membaca atau memperbarui catatan.|Toko memakai kueri untuk menemukan produk dengan stok di bawah lima.
STSI4209|primary key~kunci primer|Kunci primer mengidentifikasi setiap baris secara unik.|Dua pelanggan boleh punya nama sama, tetapi identitas pelanggannya berbeda.
STSI4209|foreign key~kunci asing|Kunci asing menghubungkan suatu baris dengan identitas pada tabel yang dirujuk.|Setiap rincian pembelian menyimpan ID pembelian yang memilikinya.
FSAP4102|individu|Individu adalah unit dasar analisis perilaku dalam organisasi.|Analis melihat motivasi seorang petugas sebelum menilai kinerja kelompok atau kantor.
FSAP4102|sistem terbuka|Sistem terbuka menerima masukan, menghasilkan keluaran, dan menanggapi umpan balik dari lingkungan.|Warung menyesuaikan menu setelah mendengar pembeli dan melihat pasokan bahan.
FSAP4102|sistem tertutup|Pendekatan sistem tertutup memusatkan perhatian pada cara kerja internal dengan mengesampingkan hubungan luar dalam model.|Analis hanya menilai susunan dan aturan produksi ketika memodelkan pabrik.
FSAP4102|diferensiasi|Diferensiasi memecah pekerjaan menjadi unit yang lebih khusus.|Toko berkembang lalu membagi pekerjaan ke kasir, gudang, dan layanan pelanggan.
FSAP4102|sentralisasi|Sentralisasi menunjukkan seberapa banyak kewenangan keputusan terkumpul di tingkat atas.|Cabang harus mendapat persetujuan pusat bahkan untuk pembelian kecil.
FSAP4102|desentralisasi|Desentralisasi memberikan sebagian kewenangan kepada unit atau jenjang di bawah.|Cabang boleh memilih pemasok lokal dengan batas anggaran yang ditetapkan.
FSAP4102|struktur matriks~matriks|Struktur matriks menggabungkan dua jalur tanggung jawab, misalnya fungsi dan proyek.|Seorang desainer dibimbing kepala desain sekaligus mengikuti jadwal pemimpin proyek.
FSAP4102|reward power|Reward power berasal dari kemampuan memberi imbalan seperti promosi atau akses kesempatan.|Atasan dapat memengaruhi usaha staf karena berwenang mengusulkan promosi.
FSAP4102|expert power|Expert power berasal dari keahlian yang dibutuhkan orang lain.|Tim mengikuti rekomendasi teknisi yang paling memahami mesin walaupun teknisi itu bukan manajer.
FSAP4102|coercive power|Coercive power berasal dari kemampuan mengenakan sanksi.|Staf mematuhi aturan tertentu karena penanggung jawab berwenang memberi teguran.
FSAP4102|legitimate power|Legitimate power muncul dari kewenangan yang melekat pada jabatan resmi.|Kepala gudang dapat menetapkan giliran kerja sesuai tanggung jawab jabatannya.
FSAP4102|referent power|Referent power berasal dari rasa hormat dan keinginan orang lain meneladani seseorang.|Pegawai mengikuti gaya kerja senior karena mengagumi sikapnya, meskipun senior itu tidak memberi perintah.
FSAP4102|artefak~artifak|Artefak budaya adalah hal yang mudah diamati dari luar, seperti tata ruang, simbol, atau ritual.|Seragam kantor terlihat langsung, sementara alasan orang menganggapnya penting perlu ditanyakan.
FSAP4102|sosialisasi|Sosialisasi menolong anggota memahami kebiasaan, nilai, dan perilaku yang diharapkan.|Pegawai baru belajar cara menangani keluhan ketika mengikuti petugas senior.
`.trim().split("\n").map((line) => {
  const [course, labels, reason, example] = line.split("|");
  return { course, labels: labels.split("~"), reason, example };
});

const formativeStopWords = new Set(
  "ada adalah akan atau apa atas bagi bawah bahwa berbagai berikut bisa dalam dan dapat dari dengan dilakukan disebut digunakan hal hanya ini itu jadi jika juga kami karena kecuali ketika kita lebih maka mana mereka misalnya mulai oleh pada paling para perlu saat salah sama sampai satu saja sebagai secara sebuah sehingga selain seperti serta sesuai setiap siapa suatu sudah untuk yang benar semua tidak merupakan yaitu tersebut antara banyak kegiatan cara proses sistem organisasi perusahaan bisnis".split(" ")
);

// Direct explanations for all remaining Proses Bisnis questions. A blank slot
// refers to an explanation already maintained in pembahasan-modul.js.
const businessFormativeReasons = [
  [],
  [
    [
      "",
      "Tiga manfaat pengelolaan mutu dan proses dapat terjadi bersamaan. Kunci memilih «semuanya benar», jadi pertanyaan «kecuali» perlu dibaca sebagai pilihan gabungan, bukan sebagai satu manfaat yang salah.",
      "Ini soal asal metode. Modul mengaitkan pengembangan Six Sigma dengan Motorola, bukan dengan perusahaan yang baru mengadopsinya kemudian.",
      "DMAIC dipakai untuk memperbaiki proses yang sudah ada. DMADV dipakai untuk merancang proses atau hasil baru sesuai kebutuhan mutu. Soal meminta pasangan kedua metode.",
      "Keandalan jaringan berkaitan dengan variasi dan jumlah gangguan. Six Sigma memberi cara mengukur gangguan, mencari penyebab, dan menilai hasil perbaikan.",
      "Pernyataan mengganti kategori perusahaan besar menjadi «terkecil». Itu bertentangan dengan konteks Microsoft yang dipakai sebagai contoh penerapan skala luas.",
      "Six Sigma memakai ukuran statistik untuk mengamati cacat dan variasi, sehingga pembenahan didasarkan pada bukti pengukuran.",
      "Lean mengurangi pemborosan alur, sementara Six Sigma menekan cacat dan variasi. Keduanya dapat dipakai bersama, misalnya memperpendek antrean sambil mengurangi salah input.",
      "BMP menerima uraian bahwa Six Sigma meneruskan perhatian TQM terhadap mutu dengan pengukuran dan analisis proses yang lebih terstruktur. Dalam praktik, pendekatan mutu itu juga bisa dipakai berdampingan.",
      "Model kematangan menilai seberapa stabil, terukur, dan dapat diperbaiki proses organisasi. Fokusnya pada bagaimana pengembangan dikelola, bukan pada jumlah fitur satu aplikasi."
    ],
    [
      "Kunci memilih A dan B karena BPM menggabungkan beberapa kegiatan untuk memahami dan memperbaiki proses. Daftar di awal soal belum mencakup semua kegiatan yang dipasangkan di opsi tersebut.",
      "Desain menentukan bagaimana proses seharusnya berjalan, sedangkan pemodelan menggambarkan alur dan perannya agar tim bisa memeriksa desain itu.",
      "Tindakan yang terlihat baik tetap perlu biaya untuk dijalankan. Mengakses data keuangan membantu tim memastikan anggaran cukup sebelum menjalankan perubahan.",
      "Siklus proses bersifat berulang, tetapi pekerjaan di dalamnya memiliki tahapan. Tim dapat memetakan, menganalisis, memperbaiki, dan kemudian memantau sebelum mengulang.",
      "Menghapus aktivitas yang tidak diperlukan mengurangi pemborosan. Langkah yang tetap diperlukan juga bisa disusun lebih sederhana agar mudah dilakukan dan diperiksa.",
      "Analisis biaya menilai biaya. Teknik perbaikan lain dapat menjawab pertanyaan berbeda, misalnya penyebab kesalahan atau waktu tunggu. Satu analisis biaya tidak mencakup semuanya.",
      "BPM menggunakan hasil dari teknik yang sudah ada, seperti pemodelan, analisis kualitas, dan pengukuran. Disiplin ini menyatukan teknik tersebut untuk mengelola proses dari awal hingga akhir.",
      "Huruf C pada SIPOC berarti Customers. Pelanggan adalah pihak yang menerima hasil proses, sehingga «Correlation» adalah bagian yang membuat pernyataan salah.",
      "Pengelompokan BMP membedakan proses manajemen, yang dipicu pengaruh pelanggan, yang utama, dan yang mendukung. Contohnya, penggajian mendukung kegiatan inti walaupun tidak langsung melayani pelanggan toko.",
      "Dengan model proses, orang bisa melihat urutan, percabangan, dan titik tunggu. Model membantu tim menemukan langkah yang harus ditinjau tanpa hanya mengandalkan ingatan."
    ]
  ],
  [
    [
      "",
      "",
      "Klasifikasi pada soal membedakan aktivitas bernilai bagi pelanggan, bernilai bagi bisnis, dan tanpa nilai tambah. Istilah Process Value Added bukan nama kategori yang dipilih dalam klasifikasi ini.",
      "Why–why diagram menanyakan «mengapa» berulang kali sampai alasan yang terlihat di permukaan dapat ditelusuri ke penyebab yang lebih mendasar.",
      "Kata «secara numerik» dan «efek gabungan» menunjukkan analisis kuantitatif. Contohnya, tim memperkirakan dampak keterlambatan pemasok dan kenaikan harga terhadap total biaya secara bersama.",
      "PMBOK memberi istilah dan prinsip yang membantu tim mengelola lingkup, biaya, jadwal, risiko, dan pekerjaan lain dengan pemahaman yang konsisten.",
      "Prinsip Pareto justru mengarahkan perhatian pada sedikit penyebab yang mungkin menyumbang sebagian besar akibat. Soal membalik sedikit menjadi «sejumlah besar».",
      "Analisis kualitatif menilai kemungkinan dan dampak relatif agar risiko yang dapat mengganggu tujuan proyek mendapat prioritas untuk ditangani.",
      "Analisis kuantitatif memakai angka untuk menilai pengaruh berbagai ketidakpastian secara bersamaan. Simulasi dapat menghasilkan rentang hasil biaya atau waktu yang mungkin.",
      "Kunci mencatat Benar. Istilah yang lazim untuk grafik sensitivitas adalah diagram tornado. Batang terpanjang menunjukkan faktor yang paling banyak mengubah hasil dalam asumsi yang dipakai."
    ],
    [
      "",
      "Planning menetapkan pekerjaan, jadwal, anggaran, dan cara mengelola proyek. Rencana memberi landasan sebelum sebagian besar pekerjaan dijalankan.",
      "Scope management menetapkan pekerjaan apa yang dibutuhkan untuk menghasilkan keluaran proyek dan mengendalikan penambahannya. Ia menjawab batas pekerjaan, bukan hanya tanggal selesai.",
      "Manajer proyek harus memastikan orang tahu keputusan dan dampak perubahan. Tanpa komunikasi, perubahan di satu tim mudah membuat tim lain memakai rencana lama.",
      "Generally recognized berarti praktik itu dikenal berguna pada banyak proyek dalam banyak kondisi. Tim tetap menyesuaikannya dengan jenis dan skala proyek.",
      "Rencana menjadi garis dasar. Usulan perubahan dapat dibandingkan dengan lingkup, jadwal, atau anggaran yang disepakati sebelum dampaknya disetujui.",
      "Pengendalian perubahan terpadu menangani usulan perubahan dan dampaknya terhadap proyek. Identifikasi perubahan «siklus hidup» bukan rumusan tujuan yang diminta soal.",
      "Saat proyek atau fase ditutup, pekerjaan yang selesai diterima dan diserahkan. Bila dibatalkan, keputusan dan kondisi terakhir juga perlu dicatat untuk pihak yang menerima tanggung jawab.",
      "Kalimat soal terlalu sempit. Manajemen risiko menilai peluang sekaligus ancaman dan menyiapkan respons. Hasilnya tidak terbatas pada menaikkan manfaat dari kejadian tak terduga.",
      "Sebuah proyek dapat selesai namun meninggalkan risiko bagi operasi. Contohnya, aplikasi diluncurkan ketika staf operasional belum memahami prosedur pemulihan."
    ]
  ],
  [
    [
      "",
      "",
      "Urutan dari inisiasi hingga penutupan mengikuti alur pengelolaan yang ditanyakan. Dalam praktik, kelompok proses bisa berulang dan area pengetahuan seperti biaya atau komunikasi digunakan lintas tahap.",
      "Waktu, biaya, dan mutu adalah ukuran keberhasilan berbeda. Aplikasi yang selesai tepat waktu tetap gagal memenuhi kebutuhan jika fungsi utamanya tidak bisa dipakai.",
      "Siklus proyek biasanya disajikan dari awal hingga akhir secara berurutan. Dalam pelaksanaan nyata, beberapa fase bisa saling tumpang tindih jika pendekatannya mengizinkan.",
      "Manajer perlu memantau beban, mendukung anggota, dan menyelesaikan masalah tim selama proyek berlangsung, bukan hanya ketika tim pertama kali dibentuk.",
      "Rencana biaya menjawab cara menyusun anggaran, mengukur selisih, dan menyetujui perubahan. Dengan aturan itu, kenaikan biaya dapat ditangani secara konsisten.",
      "Manajemen proyek mencakup kegiatan sebelum, selama, dan sesudah pelaksanaan. Membatasi seluruh area pengetahuan pada inisiasi saja menghilangkan perencanaan, pengendalian, dan penutupan.",
      "Dalam rumusan yang diuji, siklus proyek dipilih menurut kebutuhan proyek dan organisasi. Menyatakannya semata-mata sebagai hasil kerja sama unik dengan industri terlalu sempit.",
      "Kerangka siklus memberi titik mulai, tinjauan, dan penutupan. Isi pekerjaan tiap tahap dapat berbeda antara proyek gedung dan proyek perangkat lunak."
    ],
    [
      "",
      "Soal meminta pengecualian dari daftar tertentu dalam BMP. Kerja sama pemangku kepentingan tetap penting, tetapi kunci memperlakukannya sebagai hal di luar tiga faktor yang sedang ditanyakan.",
      "Informasi berkala memungkinkan pemangku kepentingan bertindak sebelum perubahan menimbulkan masalah. Contohnya, operator tahu kapan perlu mengosongkan jadwal untuk uji coba.",
      "Manajemen komunikasi mengatur informasi apa yang dikumpulkan, disimpan, dan disebarkan, kepada siapa serta kapan. Tujuannya agar informasi sampai saat keputusan perlu dibuat.",
      "Komunikasi membantu pihak yang berbeda memahami kebutuhan, batasan, dan keputusan dengan cara yang sama. Konfirmasi balik dapat memperlihatkan bila ada salah tafsir.",
      "Komunikasi meliputi mengirim pesan dan mendengar tanggapan. Tanpa mendengar kembali, pengirim tidak tahu apakah tim mengerti atau punya kendala.",
      "Pengelolaan komunikasi mencakup jalur resmi serta informal. Laporan status dan keputusan rapat tetap bagian dari proses meski tidak disampaikan secara spontan.",
      "Konflik dapat muncul karena perbedaan prioritas, cara teknis, sumber daya, atau perilaku. Tim perlu mencari sumbernya sebelum memilih bentuk penyelesaian.",
      "Kompromi berarti kedua pihak memberi sebagian tuntutannya. Menghadapi akar konflik secara langsung dan mencari solusi bersama adalah pendekatan pemecahan masalah.",
      "Dalam penjelasan BMP, konfrontasi mengangkat masalah secara terbuka untuk diselesaikan, sementara kompromi mencari titik tengah. Pernyataan tentang frekuensi mengikuti pembahasan modul."
    ],
    [
      "",
      "Kedua departemen dibawa membahas akar perebutan sumber daya. Dengan memahami kebutuhan masing-masing, tim dapat menemukan pilihan bersama, bukan sekadar memaksa satu pihak mengalah.",
      "Komunikasi langsung membantu manajer mengetahui kendala jalur kritis lebih awal. MBWA memberi kesempatan mendengar tim yang mengerjakan tugas, tanpa menunggu laporan berkala.",
      "Urutannya menggambarkan kekayaan komunikasi. Video membawa suara dan isyarat visual, telepon membawa suara, pesan instan lebih sedikit isyarat, dan email cocok untuk pesan tertulis yang tidak harus dijawab saat itu.",
      "Setelah tahu isi dan penerimanya, tentukan bagaimana dan kapan pesan disampaikan agar cocok dengan kebutuhan. Gangguan mendesak, misalnya, perlu saluran lebih cepat daripada ringkasan mingguan.",
      "Lima orang masing-masing dapat berhubungan dengan empat orang lain. Jumlah awal 5 × 4 menghitung tiap pasangan dua kali. Setelah dibagi dua, hasilnya 10.",
      "Konfrontasi sebagai metode resolusi berarti membahas masalah secara terbuka. Menyerang orang atau memaksakan kuasa justru dapat memperburuk konflik.",
      "Email memang membantu lintas zona waktu, tetapi ketepatannya bergantung pada kebutuhan. Keputusan rumit atau darurat mungkin butuh rapat singkat, lalu hasilnya bisa dicatat lewat email.",
      "Otomatisasi membuat pembaruan status rutin tersedia tanpa setiap anggota menulis laporan terpisah. Perubahan penting tetap dapat dibahas langsung dengan orang terkait.",
      "Kunci menolak angka 40–50%. Dalam pembahasan proyek, komunikasi dipandang mengambil bagian yang jauh lebih besar dari waktu manajer. Angka yang ditanyakan adalah rujukan dalam BMP."
    ]
  ],
  [
    [
      "",
      "",
      "Kedua kelompok yang dimaksud menangani kebutuhan berbeda. Pekerjaan pengetahuan memakai penilaian atau keahlian, sedangkan pekerjaan jasa melayani orang dan sering beradaptasi dengan situasi yang berubah.",
      "Komunikasi dua arah memungkinkan pengguna mengirim data sekaligus menerima respons. Sistem dapat menyesuaikan layanan ketika menerima umpan balik baru.",
      "Transformasi digital sebaiknya berangkat dari kebutuhan orang dan perubahan cara kerja. Memaksa orang mengikuti sistem tanpa menilai kebutuhan mereka dapat mempertahankan masalah lama.",
      "Pekerja pengetahuan bernilai karena pemahaman dan penilaiannya. Analis, misalnya, dibutuhkan untuk menafsirkan data dan menemukan penyebab masalah.",
      "Bagian yang keliru menyatakan kekuatan otot sebagai alat utama. Pekerja pengetahuan terutama menggunakan kemampuan memahami, menganalisis, dan memutuskan.",
      "Teknologi memberi kemungkinan baru. Orang dan organisasi yang mengubah perilaku, cara menjual, atau cara melayani membuat perubahan itu berdampak pada bisnis.",
      "Teknologi dapat memberi siswa pilihan tempo dan jalur belajar. Guru masih berperan memberi bimbingan dan memeriksa pemahaman.",
      "Kunci menolak uraian tumpukan yang terlalu menyederhanakan hubungan front-end, back-end, dan penyimpanan. Front-end menangani tampilan pengguna, sedangkan pemrosesan serta penyimpanan dapat tersusun dalam beberapa komponen."
    ],
    [
      "Soal meminta pengecualian dari rumusan Dalkir yang dipakai BMP. Menangkap, menyusun, dan mengelola berarti membuat pengetahuan yang sudah dimiliki mudah ditemukan dan dipakai. Mengubah isi pengetahuan adalah kegiatan berbeda.",
      "Manajemen pengetahuan memperlakukan pengetahuan organisasi sebagai aset yang perlu dikelola. Nilainya muncul ketika dapat ditemukan dan diterapkan dalam pekerjaan.",
      "Dalam DIKW, data adalah fakta mentah, informasi memberinya konteks, pengetahuan memberi cara memahami atau menggunakannya, dan kebijaksanaan membantu memilih tindakan.",
      "Pengetahuan tacit tersimpan pada pengalaman dan sering sulit dijelaskan. Contohnya, teknisi mengenali perilaku mesin dari suara yang hampir sama.",
      "Pengetahuan eksplisit dapat dituangkan dalam pernyataan atau panduan. Mengubah visi menjadi petunjuk operasional membuat maksudnya dapat dibagikan dan diikuti.",
      "Organisasi mengelola pengetahuan dengan menemukan, mencatat, membagikan, dan menerapkannya. Dokumen yang tidak bisa ditemukan oleh orang yang membutuhkan belum memberi manfaat.",
      "Manajemen pengetahuan dapat mendukung inovasi dan keunggulan, tetapi tujuan langsungnya adalah membuat pengetahuan tersedia dan dapat digunakan kembali. Kalimat soal mencampur tujuan langsung dengan dampak yang mungkin terjadi.",
      "Dalkir membahas dan memakai model tersebut. Rujukan yang menjelaskan sebuah hierarki belum tentu orang yang pertama kali memperkenalkannya.",
      "Perbedaannya terletak pada seberapa mudah pengetahuan diungkapkan. Cara kerja yang sudah ditulis lebih eksplisit daripada intuisi operator yang baru terlihat ketika ia mendemonstrasikan pekerjaannya.",
      "Jika cara menangani kasus berhasil disimpan dan dibagikan, petugas berikut bisa melayani lebih konsisten. Ini menghubungkan pengetahuan dengan mutu layanan."
    ]
  ],
  [
    [
      "",
      "",
      "Kunci yang tercatat memilih sistem reservasi. Secara konsep, reservasi rutin yang mencatat transaksi lazim menjadi contoh TPS. Bandingkan teks lengkap dan kunci pada BMP sebelum menghafal klasifikasi butir ini.",
      "CSF adalah faktor yang menentukan keberhasilan. EIS menampilkan indikator yang membantu pimpinan melihat apakah faktor itu tercapai, misalnya ketepatan pengiriman jika keandalan menjadi prioritas.",
      "Tujuan EIS sebaiknya dipilih dari sasaran strategis perusahaan. Jika sasaran utama adalah memperbaiki layanan, indikator yang diprioritaskan harus membantu menilai mutu layanan.",
      "Klasifikasi menempatkan hal yang serupa ke dalam kategori. Pengelompokan memudahkan penanganan atau perbandingan, misalnya memisahkan informasi menurut tingkat keputusan.",
      "Sistem pendukung keputusan menggabungkan data dan model agar manajer dapat membandingkan pilihan. Proses itu membantu mengembangkan pengetahuan untuk keputusan berikutnya.",
      "Kata «jangka pendek» tidak menangkap fokus strategis EIS. Pimpinan memakai ringkasan untuk mengikuti kecenderungan dan menilai arah organisasi, termasuk yang berdampak lebih panjang.",
      "EIS menyajikan ringkasan data internal dan eksternal sehingga pimpinan dapat melihat hal penting tanpa membaca setiap transaksi satu per satu.",
      "Antarmuka sederhana dan grafik membantu pimpinan melihat pola atau penyimpangan dengan cepat. Rincian bisa dibuka ketika ada hal yang perlu ditelusuri."
    ],
    [
      "",
      "Sesudah menetapkan proses yang dipetakan, bentuk tim yang mengetahui cara kerja sebenarnya. Petugas dari beberapa peran bisa memeriksa apakah peta menggambarkan alur nyata.",
      "Soal menguji asal historis notasi tersebut. Business Process Management Initiative dikaitkan dengan pengembangan awal BPMN. Asal pengembangan dan pengelola standar pada masa berikutnya adalah dua hal berbeda.",
      "Line object bukan nama kategori tersendiri. Garis yang menghubungkan aktivitas, pesan, atau catatan masuk dalam kelompok objek penghubung.",
      "Diagram alir membantu mengikuti urutan aktivitas dan keputusan. Umumnya kamu dapat menelusuri kotak aktivitas, simbol keputusan, dan panah dari awal sampai akhir.",
      "BPMN memakai simbol yang cukup mudah dibaca pengguna bisnis sekaligus cukup rinci untuk memodelkan peristiwa, keputusan, aktivitas, dan pertukaran pesan.",
      "Notasi BPMN lebih kaya dan dapat memerlukan latihan. Untuk alur awal yang sederhana, diagram alir biasa dapat lebih mudah dipahami pemula.",
      "Gantt terutama membantu melihat aktivitas terhadap waktu, termasuk durasi dan susunannya. Menyebut keunggulan utamanya hanya «berfokus pada data» tidak menunjuk kemampuan tersebut.",
      "PERT menggambarkan hubungan dan ketergantungan antaraktivitas sebagai jaringan. Bedakan bentuk ini dari Gantt yang biasanya memakai batang pada garis waktu.",
      "PERT membantu memperkirakan waktu berdasarkan ketergantungan kegiatan. Rangkaian yang menentukan waktu akhir disebut jalur kritis karena keterlambatan di sana bisa menggeser tanggal selesai."
    ]
  ]
];

function normalizeFormative(text) {
  return String(text || "").toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, " ").replace(/\s+/g, " ").trim();
}

function formativeWords(text) {
  return new Set(normalizeFormative(text).split(" ").filter((word) => word.length > 2 && !formativeStopWords.has(word)));
}

function formativeOptionConcept(courseId, answer) {
  const option = normalizeFormative(answer);
  return formativeConcepts.find((concept) => concept.course === courseId && concept.labels.includes(option));
}

function formativeStudyCard(courseId, question) {
  const cards = curriculum[courseId][question.m - 1].cards;
  const prompt = formativeWords(question.p);
  const answer = formativeWords(question.o[question.k.indexOf(question.a)]);
  const hits = (words, value) => [...formativeWords(value)].filter((word) => words.has(word)).length;
  return cards.map(([concept, action, reason, example]) => ({
    concept, action, reason, example,
    score: 3 * hits(answer, concept) + 2 * hits(prompt, concept) + hits(prompt, action + " " + reason + " " + example)
  })).sort((a, b) => b.score - a.score)[0];
}

function guidedFormativeExplanation(courseId, question, chosen) {
  const index = question.k.indexOf(question.a);
  const answer = question.o[index] || "";
  const option = formativeOptionConcept(courseId, answer);
  const selected = formativeOptionConcept(courseId, question.o[question.k.indexOf(chosen)]);
  const card = formativeStudyCard(courseId, question);
  const negative = /\b(kecuali|yang bukan|tidak termasuk|tidak tepat|bukan termasuk|tidak benar)\b/i.test(question.p);
  const assertion = /^(benar|salah)$/i.test(answer.trim());
  const referenceQuestion = /\b(tahun berapa|tahun|abad|menurut|dikutip|diciptakan)\b/i.test(question.p)
    && (/^\d{2,4}$/.test(answer.trim()) || /\b(19|20)\d{2}\b/.test(answer));
  const contrast = selected && selected !== option ? " Pilihan yang kamu pilih merujuk konsep lain. " + selected.reason : "";
  const study = "Pegangan dari modul tentang " + card.concept.toLowerCase() + ". " + card.reason;
  const otherWords = formativeWords(question.o.filter((_, position) => position !== index).join(" "));
  const answerWords = formativeWords(answer);
  const clueWords = [...formativeWords(question.p)].filter((word) => answerWords.has(word) && !otherWords.has(word)).slice(0, 3);
  const clue = clueWords.length
    ? "Petunjuk yang sama-sama muncul di soal dan kunci, tetapi tidak di pilihan lain: " + clueWords.join(", ") + ". "
    : "";
  const combination = normalizeFormative(answer).match(/^([a-e]) dan ([a-e]) benar$/);
  if (combination) {
    const [first, second] = combination.slice(1).map((letter) => question.o[question.k.indexOf(letter.toUpperCase())]);
    if (first && second) return {
      reason: "Pilihan gabungan baru berlaku jika dua pernyataan ini sama-sama memenuhi syarat soal: «" + first +
        "» dan «" + second + "». Uji keduanya secara terpisah; satu pernyataan yang tepat belum cukup. " + study,
      example: card.example,
      guided: true
    };
  }
  if (negative && !assertion) {
    return {
      reason: "Soal ini meminta pengecualian. Mulai dengan mengelompokkan pilihan yang sesuai dengan syarat di pertanyaan, lalu cari yang keluar dari kelompok itu. " +
        (option ? "Untuk menilai pilihan " + question.a + ", perhatikan batas konsepnya. " + option.reason : clue + study) + contrast,
      example: option?.example || card.example,
      guided: true
    };
  }
  if (option && !assertion && !referenceQuestion) {
    return { reason: option.reason + contrast, example: option.example };
  }
  if (referenceQuestion) {
    return {
      reason: "Soal ini menguji rujukan yang dipakai BMP. Cocokkan penulis, edisi, atau peristiwa yang disebut dengan tahun pada pilihan. Tahun cetak, tahun peristiwa, dan tahun penerapan dapat berbeda. " + study,
      example: "Bayangkan tahun sebuah aplikasi dirancang, tahun pertama dirilis, dan tahun mulai dipakai di kantor. Ketiganya bisa berbeda meski merujuk aplikasi yang sama.",
      guided: true
    };
  }
  const reading = assertion
    ? "Untuk menilai pernyataan benar atau salah, pecah kalimat menjadi klaim utama dan syaratnya. Periksa apakah konsep, tujuan, dan contoh dalam kalimat cocok satu sama lain."
    : "Baca permintaan pada akhir soal. Cocokkan apakah pilihan memberi definisi, tindakan, atau manfaat yang diminta. Kata yang terdengar mirip dapat merujuk hal berbeda.";
  return {
    reason: reading + " " + clue + study + contrast,
    example: card.example,
    guided: true
  };
}

function getFormativeExplanation(courseId, question, chosen) {
  if (!Object.hasOwn(formativeReasons, courseId) && !Object.hasOwn(december13Reasons, courseId)) return null;
  const business = courseId === "STSI4206" && businessModuleOne[question.tf]?.[question.n];
  const direct = (question.m === 1 && business?.[0]) || formativeReason(courseId, question) ||
    (courseId === "STSI4206" && businessFormativeReasons[question.m - 1]?.[question.tf - 1]?.[question.n - 1]);
  if (!direct) return guidedFormativeExplanation(courseId, question, chosen);
  const exactExample = (question.m === 1 && business?.[1]) || formativeExample(courseId, question);
  const conceptExample = formativeOptionConcept(courseId, question.o[question.k.indexOf(question.a)])?.example;
  return {
    reason: direct,
    example: exactExample || conceptExample || formativeStudyCard(courseId, question).example,
    relatedExample: !exactExample && !conceptExample
  };
}
