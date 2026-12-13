"use strict";

// Nomor pertama adalah halaman pertama kemunculan soal di PDF lampiran.
// Angka berikutnya menunjuk pilihan tepat. Tanda ? menandai tafsir yang perlu dicatat.
const organizationPacket = [];
function addOrganizationQuestions(text) {
  for (const block of text.trim().split(/\n\s*\n/)) {
    const [head, ...choices] = block.trim().split("\n").map((line) => line.trim());
    const [page, key, prompt, note] = head.split("|").map((part) => part.trim());
    organizationPacket.push({
      page: Number(page), prompt, note,
      answer: key.replace("?", ""),
      options: choices.map((line) => {
        const [label, reason] = line.split("|").map((part) => part.trim());
        return { label, reason };
      })
    });
  }
}

addOrganizationQuestions(`
1|123|Apa saja ciri sebuah organisasi?
Kesatuan sosial dengan koordinasi yang disengaja|Benar. Anggota dihubungkan oleh pembagian kerja dan koordinasi untuk mencapai tujuan.
Batas keanggotaan yang dapat dikenali|Benar. Batas membedakan anggota dan pihak luar, meskipun batas itu tidak selalu kaku.
Hubungan yang berlangsung relatif terus-menerus|Benar. Organisasi memiliki kesinambungan kegiatan, seperti koperasi yang terus melayani anggotanya setelah rapat selesai.

2|12|Mana yang terutama merupakan topik analisis perilaku pada tingkat individu?
Persepsi|Benar. Persepsi adalah cara orang menafsirkan informasi atau keadaan yang sama.
Motivasi|Benar. Motivasi menjelaskan dorongan seseorang untuk bertindak dan mempertahankan usahanya.
Konflik dan kekuasaan|Ini lebih sering dianalisis pada tingkat hubungan, kelompok, atau organisasi, meski dapat memengaruhi seorang individu.

3|123|Dalam kerangka building block, mana yang termasuk proses dalam organisasi?
Kepemimpinan|Benar. Kepemimpinan adalah tindakan memengaruhi pihak lain agar bergerak menuju tujuan.
Pengambilan keputusan|Benar. Ini proses memilih tindakan dari sejumlah alternatif.
Konflik dan negosiasi|Benar. Konflik dan cara pihak berunding menggambarkan interaksi yang berlangsung dalam organisasi.

4|3|Apa perumpamaan utama organisasi dalam perspektif daur hidup?
Jaringan|Jaringan menekankan hubungan antarpihak. Ia tidak menunjukkan perkembangan organisasi menurut usia.
Kolektivitas|Kolektivitas adalah sekumpulan orang. Istilah ini tidak menggambarkan tahapan lahir, tumbuh, dan berubah.
Makhluk hidup|Tepat. Seperti makhluk hidup, organisasi dapat melewati kelahiran, pertumbuhan, kedewasaan, dan kemunduran.
Mesin|Mesin menggambarkan cara kerja formal dan bagian-bagian yang teratur. Ciri ini lebih cocok untuk perspektif mekanistis.

5|2|Apa krisis saat keputusan terlalu bebas tersebar ke unit-unit?
Otonomi|Krisis otonomi terjadi ketika unit meminta kebebasan lebih besar karena keputusan terlalu terpusat.
Kontrol|Tepat. Jika terlalu banyak keputusan dilepas, pusat sulit memastikan bagian-bagian bergerak menuju sasaran yang sama.
Komunikasi|Gangguan komunikasi mungkin menyertai masalah. Kata kuncinya di sini adalah pusat kehilangan kendali.
Kepemimpinan|Krisis kepemimpinan berkaitan dengan kebutuhan arah dan pengelolaan saat organisasi awal mulai membesar.

6|1|Di antara pilihan ini, desain apa yang paling langsung menentukan cara kerja untuk mencapai efektivitas organisasi?
Struktur|Tepat. Struktur membagi tugas, wewenang, dan koordinasi, sehingga langsung menghubungkan desain organisasi dengan pencapaian tujuan. BMP juga membahas budaya sebagai unsur desain.
Lingkungan|Lingkungan memengaruhi pilihan desain, misalnya melalui pelanggan atau aturan, tetapi sebagian besar berada di luar susunan kerja yang dirancang.
Insentif|Insentif mendorong perilaku tertentu. Ia merupakan alat pendukung, bukan susunan menyeluruh pembagian tugas.
Sumber daya manusia|Orang adalah pelaksana penting. Istilah desain yang diminta menunjuk bagaimana peran dan hubungan kerja mereka diatur.

7|3|Faktor apa yang paling tepat mewakili karakteristik pegawai dalam penilaian efektivitas?
Struktur|Struktur adalah pembagian tugas dan kewenangan pada tingkat organisasi.
Teknologi|Teknologi adalah metode atau alat untuk menjalankan pekerjaan, bukan ukuran hasil kerja orang.
Prestasi kerja|Tepat. Prestasi kerja menggambarkan hasil yang dicapai pegawai ketika melaksanakan tugas.
Peraturan pemerintah|Ini faktor lingkungan eksternal yang memengaruhi organisasi.

8|4|Pendekatan mana menilai efisiensi mengubah keterampilan dan sumber daya menjadi barang atau jasa?
Sistem eksternal|Fokus ini melihat kemampuan memperoleh sumber daya dan dukungan dari lingkungan.
Sistem internal|Fokus ini melihat kesehatan mekanisme internal seperti koordinasi, keteraturan, dan kelancaran kerja.
Konstituen strategis|Pendekatan ini menilai apakah harapan kelompok penting bagi kelangsungan organisasi terpenuhi.
Teknis|Tepat. Isyaratnya adalah transformasi masukan menjadi keluaran secara efisien, seperti berapa banyak produk dibuat dengan sumber daya tertentu.

9|23|Mana yang termasuk pilar aliran klasik?
Desentralisasi|Desentralisasi adalah penyebaran wewenang ke tingkat yang lebih rendah. Ini bukan salah satu pilar klasik yang diminta.
Pembagian kerja|Benar. Aliran klasik melihat spesialisasi tugas sebagai cara memperoleh efisiensi.
Struktur dan rentang kendali|Benar. Struktur menetapkan hubungan formal, sedangkan rentang kendali membahas jumlah bawahan yang dibimbing seorang atasan.

10|12?|Pada aspek makro aliran perilaku, aspek mana yang dibahas?|Analisis sistem sosial paling jelas. Aspek teknis ikut relevan jika dibaca sebagai bagian dari sistem sosio-teknis pada tingkat organisasi.
Analisis sistem sosial|Tepat. Aspek makro melihat organisasi sebagai sistem hubungan, norma, dan kelompok, melampaui perilaku satu orang.
Aspek teknis organisasi|Bisa masuk bila dibahas kaitannya dengan sistem sosial seluruh organisasi. Peralatan secara terpisah bukan pusat perhatian aliran perilaku.
Kepemimpinan|Kepemimpinan penting, tetapi istilah ini lebih sempit daripada menilai sistem sosial organisasi secara keseluruhan.

11|12?|Apa yang ditambahkan teori sistem pada pemahaman organisasi?|Hubungan organisasi dengan lingkungan adalah sumbangan yang paling khas. Hubungan antarfungsi juga sesuai bila soal meminta semua pernyataan yang berlaku.
Hubungan fungsi-fungsi organisasi|Berlaku. Perspektif sistem menilai keterkaitan bagian internal, misalnya bagaimana gudang memengaruhi penjualan.
Hubungan organisasi dengan lingkungannya|Berlaku dan paling khas. Sistem terbuka memperoleh masukan dari lingkungan lalu bertukar keluaran dan umpan balik dengannya.
Penghargaan atas kemanusiaan|Ini terutama penekanan aliran perilaku atau hubungan manusia, walaupun teori sistem dapat memasukkan faktor manusia.

12|1|Apa akibat struktur organis bagi kewenangan dalam lingkungan dinamis?
Wewenang lebih tersebar|Tepat. Keputusan dapat diambil lebih dekat ke masalah sehingga unit lebih cepat merespons perubahan.
Wewenang lebih terpusat|Sentralisasi memperkuat kendali pusat, tetapi dapat memperlambat respons jika kondisi cepat berubah.
Wewenang hanya pindah ke unit sejajar|Struktur organis memberi fleksibilitas lebih luas dari sekadar memindah kewenangan antardepartemen sejajar.
Wewenang hilang dan digantikan komputer|Komputer membantu aliran informasi. Tanggung jawab keputusan tetap perlu ditetapkan.

13|3|Sistem internasional berada pada posisi apa terhadap sebuah negara jika negara itu dianalisis sebagai sistem terbuka?
Intrasistem|Intra mengacu pada bagian atau hubungan di dalam sistem itu sendiri.
Subsistem|Subsistem adalah bagian di bawah atau di dalam unit analisis, seperti suatu lembaga di dalam negara.
Suprasistem|Tepat. Supra berarti sistem yang lebih luas yang mencakup sistem yang sedang dianalisis.
Sistem|Istilah umum ini tidak menunjukkan apakah lingkungan berada di dalam atau di atas tingkat sistem yang dianalisis.

14|1|Apa nama pengelompokan pekerjaan berdasarkan wilayah?
Spasial|Tepat. Spasial berkaitan dengan ruang atau lokasi, misalnya cabang berdasarkan pulau.
Vertikal|Vertikal membedakan tingkat wewenang, misalnya manajer dan staf.
Horizontal|Horizontal membagi pekerjaan menurut keahlian atau fungsi pada tingkat yang sebanding.
Formal|Formalisasi menunjukkan seberapa jauh pekerjaan diatur melalui aturan dan prosedur tertulis.

15|1|Mengapa manajer sering menyesuaikan pilihan desain organisasinya?
Tekanan lingkungan menuntut kecocokan struktur|Tepat. Perspektif kontingensi melihat desain sebagai respons terhadap kondisi yang dihadapi organisasi.
Keinginan memengaruhi lingkungan|Organisasi dapat memengaruhi lingkungan, tetapi itu berbeda dari alasan menyesuaikan diri akibat tekanan.
Keinginan terpisah dari lingkungan|Organisasi terbuka tetap bergantung pada sumber daya, aturan, dan pengguna di luar.
Tekanan politik pemerintah saja|Pemerintah dapat berpengaruh. Tekanan lingkungan juga berasal dari pelanggan, teknologi, pemasok, dan faktor lain.

16|2|Mengapa struktur sederhana dipilih saat ancaman lingkungan memerlukan keputusan yang cepat?
Gabungan fungsi dan pasar|Ini lebih dekat ke struktur matriks atau desain yang memakai dua dasar pengelompokan.
Pusat menjaga kendali keputusan|Tepat. Struktur sederhana dapat memberi pimpinan kendali langsung dengan sedikit jenjang koordinasi.
Pekerjaan rutin dirasionalisasi|Standarisasi pekerjaan rutin secara ketat merupakan ciri birokrasi mesin.
Profesional di inti operasi makin dominan|Ini ciri birokrasi profesional, yang mengandalkan keahlian profesional pada pekerjaan utama.

17|2|Contoh mana yang menggambarkan satu cetak biru organisasi diterapkan ulang ke wilayah berbeda?
Pendidikan jarak jauh dan konvensional|Keduanya memiliki kebutuhan operasi yang berbeda. Pilihan ini menyebut perbandingan, bukan bukti desain disalin.
Desain organisasi desa seragam di banyak wilayah|Tepat. Keseragaman lintas wilayah mencerminkan pola carbon copy bureaucracy yang diminta.
Semua perusahaan swasta dunia|Perusahaan swasta berbeda tujuan, skala, dan aturan. Tidak ada satu pola yang pasti disalin semua.
Semua usaha keluarga dunia|Status keluarga tidak menetapkan bahwa tiap usaha memiliki susunan yang sama.

18|4|Bagaimana struktur matriks dapat membantu organisasi belajar?
Divisi dibentuk menurut hasil individu dan kelompok|Itu bukan ciri mendasar matriks, yang biasanya menggabungkan dua jalur pengelompokan.
Divisi dibentuk hanya menurut pasar|Pengelompokan tunggal menurut pasar lebih dekat dengan desain divisional.
Anggota terhubung lewat nirkabel|Teknologi dapat membantu interaksi, tetapi perangkat nirkabel bukan alasan utama pembelajaran pada matriks.
Membuka ruang pembelajaran tim lintas fungsi|Tepat. Pertemuan orang dari berbagai keahlian memungkinkan mereka saling belajar dan mencoba solusi baru.

19|1|Bagaimana struktur jaringan meningkatkan efektivitasnya?
Mengikat kerja melalui kontrak dengan organisasi lain|Tepat. Jaringan memanfaatkan kemampuan mitra untuk menyelesaikan bagian pekerjaan yang saling terkait.
Membeli teknologi terbaru|Alat membantu koordinasi, tetapi teknologi saja belum membentuk hubungan kerja antarorganisasi.
Mengurangi pimpinan puncak dan menengah|Lapisan manajer dapat berubah. Itu bukan mekanisme utama untuk memperoleh kemampuan dari mitra.
Mencari sumber daya tanpa persaingan|Jaringan tidak menjamin persaingan hilang. Efektivitasnya muncul dari hubungan yang dikelola.

20|4|Istilah mana menekankan tatanan masyarakat yang tumbuh bersama teknologi informasi?
Masyarakat budaya|Budaya selalu hadir pada masyarakat, tetapi label ini tidak secara khusus menunjuk teknologi informasi.
Masyarakat ekonomi|Kegiatan ekonomi penting pada banyak tatanan, termasuk sebelum perkembangan digital.
Masyarakat pendidikan|Pendidikan dapat berubah karena teknologi, tetapi istilah ini tidak mencakup perubahan keseluruhan tatanan.
Masyarakat digital|Tepat. Istilah ini menekankan peran jaringan, informasi, dan alat digital dalam kehidupan sehari-hari.

21|2|Apa nama lingkungan yang pengaruhnya terhadap kinerja lebih tidak langsung?
Potensial|Potensial berarti mungkin berpengaruh. Itu bukan kategori baku untuk pengaruh luas dan tidak langsung yang ditanya.
Umum|Tepat. Contohnya perubahan ekonomi, teknologi, atau demografi yang memengaruhi banyak organisasi.
Khusus|Lingkungan khusus lebih langsung berhubungan dengan kerja organisasi, seperti pemasok atau pelanggan.
Internal|Internal mencakup kondisi dalam organisasi, seperti staf dan budaya, bukan konteks luas di luarnya.

22|1|Dalam prinsip kecocokan dengan lingkungan, desain apa yang membantu saat lingkungan sangat kompleks?
Struktur yang cukup kompleks|Tepat. Organisasi perlu cukup beragam untuk menangani berbagai tuntutan, misalnya unit khusus untuk kelompok pelanggan yang berbeda.
Struktur yang modern|Modern adalah penilaian tentang kebaruan, bukan ukuran kemampuan menangani keragaman.
Struktur tradisional|Tradisional tidak menunjukkan apakah pembagian peran dapat menangani kondisi yang kompleks.
Struktur sesederhana mungkin|Kesederhanaan bisa membantu lingkungan seragam, tetapi dapat kewalahan menghadapi banyak tuntutan yang berbeda.

23|2|Unit mana merupakan contoh paling langsung dari penyangga operasi?
Pemasaran|Pemasaran menghubungkan organisasi dengan pasar. Fungsinya bukan contoh utama menahan perubahan persediaan.
Pergudangan|Tepat. Stok di gudang menyerap selisih antara pasokan dan pemakaian, sehingga produksi tidak langsung berhenti ketika pemasok terlambat.
Pengolahan|Pengolahan mengubah bahan menjadi keluaran. Itulah inti teknis yang biasanya dilindungi penyangga.
Keuangan|Keuangan dapat membuat cadangan dana, tetapi contoh penyangga aliran barang yang paling langsung di sini adalah gudang.

24|123?|Apa yang diperhitungkan dalam biaya transaksi?|Istilah «pertumbuhan» pada pernyataan ketiga tampak salah ketik. Aku membacanya sebagai «pertukaran», sesuai rumusan BMP.
Negosiasi|Benar. Para pihak memakai waktu dan usaha untuk mencapai kesepakatan.
Pemantauan|Benar. Para pihak perlu memeriksa apakah janji dalam kesepakatan ditepati.
Pelaksanaan pertukaran antarpihak|Benar dengan pembacaan istilah tadi. Menjalankan dan menegakkan pertukaran juga membutuhkan sumber daya.

25|2|Tarif lebih murah di luar jam sibuk menggeser pemakaian listrik. Strategi apa ini?
Buffering|Buffering menahan dampak perubahan, seperti menyimpan stok tambahan. Tarif ini mengubah pola permintaan.
Smoothing|Tepat. Smoothing meratakan beban dengan mendorong sebagian pemakaian pindah dari jam padat ke jam sepi.
Diferensiasi|Diferensiasi membedakan produk, fungsi, atau unit. Tujuan utama tarif di sini adalah meratakan beban.
Keunggulan biaya|Keunggulan biaya membahas posisi perusahaan terhadap pesaing. Kasusnya berpusat pada kapan pelanggan memakai listrik.
`);

addOrganizationQuestions(`
26|4|Bagaimana teknologi dipilih jika organisasi ingin mempertahankan susunan manajemennya?
Menambah teknologi untuk memperkuat pejabat|Penguatan pejabat mungkin terjadi, tetapi teknologi yang ditambah belum tentu cocok dengan pembagian peran.
Mempertahankan pemimpin dan peraturan lama|Ini mempertahankan orang atau aturan, tanpa memastikan teknologi mendukung susunan tersebut.
Memaksimalkan investasi pada teknologi|Belanja lebih besar tidak otomatis membuat teknologi cocok dengan struktur.
Memilih sistem teknis yang sesuai dengan struktur|Tepat. Siapa memutuskan dan bagaimana unit bekerja perlu didukung oleh cara teknologi dipakai.

27|1|Menurut gagasan hubungan teknologi dan struktur, unsur organisasi apa yang turut dipengaruhi teknologi?
Budaya organisasi|Tepat menurut BMP. Teknologi mengubah cara orang berinteraksi, berbagi informasi, dan menjalankan pola kerja, sehingga dapat memengaruhi kebiasaan bersama.
Gaya kepemimpinan|Pemimpin bisa menyesuaikan caranya, tetapi opsi ini tidak mewakili pola kerja bersama seluruh organisasi.
Kepribadian pekerja|Kepribadian adalah ciri individu. Perubahan alat kerja tidak dengan sendirinya mengubah ciri itu.
Citra organisasi|Citra adalah kesan pihak lain. Soal menyoroti perubahan dalam cara organisasi bekerja.

28|1|Apa fokus Thompson saat membahas teknologi organisasi?
Ketergantungan antarsatuan tugas|Tepat. Thompson membedakan seperti apa unit bergantung satu sama lain, misalnya lewat hasil yang mengalir berurutan.
Spesialisasi tugas|Spesialisasi menjelaskan pembagian keahlian. Dua tugas yang sangat khusus masih bisa memiliki pola ketergantungan yang berbeda.
Kerumitan teknologi|Kerumitan alat tidak otomatis menunjukkan bagaimana tugas satu unit terkait dengan unit lain.
Kemutakhiran teknologi|Usia alat tidak menentukan pola koordinasi yang dibutuhkan.

29|1|Layanan apa menghubungkan proses perbankan dan jaringan telekomunikasi untuk transaksi melalui internet?
Internet banking|Tepat. Bank mengelola transaksi, sementara jaringan membawa data antara bank dan pengguna.
Delivery order|Ini pesanan atau pengantaran barang. Kasusnya menekankan transaksi bank melalui jaringan.
Divisionalisasi spasial|Ini pembagian unit berdasarkan wilayah, bukan cara transaksi diproses.
Smoothing|Ini perataan pola permintaan atau beban, seperti mengalihkan pemakaian dari jam sibuk.

30|3|Kemampuan pekerja apa yang cenderung lebih dibutuhkan ketika mesin menggantikan pekerjaan rutin sederhana?
Tenaga manajerial|Manajer membantu koordinasi. Bertambahnya mesin tidak langsung berarti kebutuhan manajemen yang paling meningkat.
Tenaga pemasaran|Pemasaran menangani pasar. Fokusnya di sini adalah keterampilan menjalankan teknologi produksi.
Tenaga profesional|Tepat. Teknologi canggih membutuhkan orang yang dapat mengoperasikan, merawat, atau menafsirkan hasilnya.
Tenaga siap pakai|Istilah ini terlalu luas. Petunjuknya adalah kebutuhan atas keahlian teknis atau profesional.

31|2|Dalam kerangka Jones, apa kedudukan kompetensi inti terhadap strategi?
Strategi menjadi bagian dari kompetensi inti|Arahnya terbalik. Kemampuan khas dikembangkan atau dimanfaatkan melalui pilihan strategi.
Kompetensi inti menjadi tujuan antara strategi|Tepat. Kemampuan khas memberi dasar untuk membangun posisi bersaing, yang menjadi sasaran lebih jauh.
Strategi tidak memerlukan kompetensi inti|Strategi yang ingin membangun keunggulan perlu mempertimbangkan kemampuan yang tersedia atau perlu dikembangkan.
Kompetensi inti menjadi tujuan akhir|Kemampuan inti merupakan sarana. Hasil akhirnya terkait posisi atau nilai yang diciptakan.

32|2|Tipe strategi apa berfokus mempertahankan pasar yang sempit dan stabil?
Analyzer|Analyzer menjaga bisnis yang stabil sambil mencoba peluang tertentu.
Defender|Tepat. Defender menjaga wilayah yang sudah dikuasai dan mengutamakan efisiensi di dalamnya.
Prospector|Prospector aktif mencari peluang baru dan lebih siap bereksperimen.
Reactor|Reactor merespons tekanan secara tidak konsisten karena tidak punya pola strategi yang mantap.

33|13|Ciri struktur apa mendukung inovasi dan keluwesan?
Kompleksitas relatif rendah|Benar dalam pola yang diuji. Susunan yang tidak terlalu rumit dapat mengurangi hambatan koordinasi untuk eksperimen.
Formalisasi tinggi|Aturan yang sangat ketat memberi konsistensi, tetapi bisa membatasi percobaan dan respons fleksibel.
Sentralisasi rendah|Benar. Keputusan lebih dekat kepada tim yang melihat peluang atau masalah.

34|13|Dalam aliran desain, apa yang dicari lewat penilaian internal?
Kekuatan|Benar. Kekuatan adalah kelebihan internal, misalnya staf yang menguasai keterampilan langka.
Peluang|Peluang datang dari kondisi eksternal, seperti meningkatnya permintaan baru.
Kelemahan|Benar. Kelemahan adalah keterbatasan internal, misalnya alat yang sering rusak.

35|123|Apa saja tanda strategi sulit dijalankan?
Visi tidak diterjemahkan menjadi tindakan|Benar. Orang dapat hafal visi tanpa tahu langkah yang harus dikerjakan.
Anggaran dan sumber daya tidak mengikuti prioritas|Benar. Prioritas tidak bergerak bila tenaga, biaya, dan waktunya tidak disediakan.
Umpan balik hanya membahas taktik|Benar. Laporan kegiatan belum menjawab apakah strategi menghasilkan perubahan yang diharapkan.

36|2?|Dalam praktik Balanced Scorecard, pendidikan dan komunikasi strategi memberi dasar untuk apa?|Pemberdayaan pegawai paling langsung jika fokusnya menyelaraskan tindakan staf. Pembelajaran strategi juga dapat menjadi hasil dari komunikasi dan umpan balik.
Pembelajaran strategi|Pembelajaran strategi terutama terjadi saat hasil dibandingkan dengan asumsi untuk menilai apakah arah perlu diubah.
Pemberdayaan pegawai|Paling tepat untuk tahap komunikasi. Pegawai yang mengerti tujuan bisa memilih tindakan yang mendukungnya dalam perannya.
Perhitungan gaji dan insentif|Insentif bisa ditautkan ke sasaran, tetapi komunikasi strategi tidak langsung menentukan besaran gaji.
Keputusan operasional|Pemahaman strategi akhirnya membantu keputusan harian. Jawaban ini lebih sempit daripada memberdayakan pihak yang membuat keputusan.

37|3|Bagaimana pandangan alamiah memahami politik organisasi?
Alat merebut kuasa|Ini mungkin salah satu motif, tetapi tidak menjelaskan kerja sama ketika kepentingan berbeda.
Alat elite mempertahankan kuasa|Ini mempersempit politik pada mempertahankan status pihak tertentu.
Tawar-menawar pihak yang berbeda pandangan|Tepat. Orang atau unit bernegosiasi agar keputusan dapat menampung kepentingan yang beragam.
Perekrutan patriot atau kelompok militan|Ini menyangkut mobilisasi politik negara, bukan konsep politik organisasi yang diuji.

38|2|Seseorang berpengaruh karena dapat memberi bonus kepada atlet. Apa sumber kuasanya?
Coercive power|Kuasa koersif berasal dari kemampuan menjatuhkan hukuman atau sanksi.
Reward power|Tepat. Sumber pengaruhnya adalah kemampuan memberi imbalan berupa bonus atau manfaat.
Legitimate power|Jabatan resmi memberi wewenang sah. Skenario ini menekankan imbalan yang dapat diberikan pemegang jabatan.
Referent power|Ini pengaruh dari kekaguman atau keinginan meneladani seseorang, tanpa bergantung pada bonus.

39|2|Apa tahap konflik ketika penyebabnya ada, tetapi pihak belum menunjukkan pertentangan?
Aftermath|Aftermath adalah akibat yang tertinggal setelah satu episode konflik ditangani atau selesai.
Latent conflict|Tepat. Konflik masih laten karena kondisi pemicu sudah ada tetapi perselisihan belum terbuka.
Perceived conflict|Pada tahap ini, pihak sudah menangkap bahwa kepentingan mereka bertentangan.
Manifest conflict|Konflik sudah tampak dalam tindakan, seperti protes atau menolak bekerja sama.

40|12|Faktor apa yang berinteraksi membentuk budaya organisasi dalam kerangka yang diuji?
Karakteristik orang dalam organisasi|Benar. Pengalaman, nilai, dan kebiasaan anggota memengaruhi pola kerja yang dibangun bersama.
Hak istimewa dan fasilitas bagi pegawai|Benar. Perbedaan hak, imbalan, dan akses memberi isyarat perilaku yang dihargai organisasi.
Sistem politik negara|Kondisi negara bisa berdampak secara tidak langsung. Daftar ini menanyakan pendorong yang langsung membentuk budaya di dalam organisasi.

41|2|Apa makna budaya sebagai penanda batas organisasi?
Menggeser kepentingan pribadi sementara|Ini lebih dekat dengan membangun komitmen pada kepentingan bersama.
Nilai khas membedakan satu organisasi dari yang lain|Tepat. Dua organisasi dapat melakukan pekerjaan serupa sambil memandang keluhan atau kesalahan dengan cara berbeda.
Menjaga kestabilan sosial|Ini fungsi budaya yang berbeda, yaitu membantu orang berinteraksi dengan harapan yang relatif konsisten.
Mengurangi kebutuhan aturan formal|Ini akibat budaya kuat sebagai kendali sosial. Ia tidak menjelaskan perbedaan identitas antarorganisasi.

42|2|Upaya mana paling langsung menumbuhkan loyalitas pada nilai inti organisasi?
Mengasah keterampilan|Pelatihan kemampuan membantu pelaksanaan tugas, tetapi belum membangun komitmen pada nilai.
Menguatkan keyakinan bahwa loyalitas memberi manfaat timbal balik|Tepat. Komitmen wajar tumbuh ketika pegawai mengalami bahwa organisasi juga mendukung dan menghargai mereka.
Memberi pelatihan apa saja yang disukai pegawai|Minat memberi motivasi belajar, tetapi pelatihan belum tentu terkait nilai organisasi.
Studi banding mengenai loyalitas|Studi banding memberi masukan. Perubahan loyalitas baru perlu dibangun melalui pengalaman di organisasi sendiri.

43|2|Apa yang dimaksud organisasi belajar yang generatif?
Organisasi tidak pernah mati|Keberlangsungan bisa menjadi hasil, tetapi tidak ada organisasi yang dijamin bertahan selamanya.
Organisasi mampu menciptakan pengetahuan|Tepat. Generatif berarti menciptakan cara atau pemahaman baru, melampaui sekadar menyesuaikan diri.
Seluruh pimpinan berlatar akademik|Latar pendidikan dapat membantu. Ia belum membuktikan organisasi menghasilkan atau memakai pengetahuan baru.
Organisasi membentuk anak usaha|Membuka unit baru adalah pertumbuhan struktur dan tidak dengan sendirinya menunjukkan pembelajaran.

44|4|Disiplin belajar apa menekankan seseorang memilih visi dan bertindak kreatif atas hidupnya?
Team learning|Ini belajar bersama lewat dialog dan praktik kolektif.
Mental models|Ini memeriksa asumsi atau cara pandang yang memengaruhi penafsiran.
Systems thinking|Ini melihat pola, hubungan, dan dampak jangka panjang antarbagiannya.
Personal mastery|Tepat. Seseorang memperjelas visi pribadinya dan terus mengembangkan kemampuan untuk mewujudkannya.

45|123|Mana yang termasuk kegiatan penciptaan pengetahuan menurut Barton?
Pemecahan masalah kreatif|Benar. Mencari solusi baru menghasilkan pemahaman yang sebelumnya belum tersedia.
Menerapkan dan mengintegrasikan metode atau alat baru|Benar. Penerapan mempertemukan gagasan dengan keadaan nyata dan memberi pengetahuan dari praktik.
Eksperimen formal atau informal|Benar. Percobaan memungkinkan tim membandingkan apa yang berhasil, gagal, dan mengapa.

46|4|Apa sarana umum organisasi untuk merespons tuntutan lingkungannya?
Informasi|Informasi membantu melihat perubahan, tetapi tidak menentukan arah tindakan dengan sendirinya.
Teknologi|Teknologi menyediakan kemampuan menjalankan suatu respons. Organisasi tetap perlu memilih responsnya.
Sistem|Sistem adalah susunan bagian yang bekerja bersama, tidak secara khusus berarti pilihan untuk menghadapi tekanan.
Strategi|Tepat. Strategi menentukan arah dan tindakan yang menghubungkan kemampuan internal dengan tuntutan luar.

47|2?|Komponen dasar apa memengaruhi cara pekerjaan, hubungan, dan perilaku organisasi dibentuk?|Rumusannya luas. Teknologi paling cocok dalam konteks bagaimana pekerjaan dijalankan. Budaya juga memengaruhi perilaku dan hubungan.
Budaya organisasi|Budaya memandu makna dan kebiasaan. Ia masuk akal untuk bagian perilaku, terutama bila soal menekankan norma bersama.
Teknologi|Paling cocok dengan sisi operasional. Peralatan serta metode kerja turut menentukan tugas, koordinasi, dan keterampilan yang dibutuhkan.
Ukuran organisasi|Jumlah anggota atau skala operasi memengaruhi formalitas, tetapi tidak menjelaskan metode kerja secara langsung.
Kebijakan|Kebijakan memberi arah atau batas, bukan kemampuan teknis yang membentuk bagaimana pekerjaan dilakukan.

48|1|Mana unsur dari bagian internal organisasi dalam kerangka building block?
Desain organisasi|Tepat di antara opsi ini. Desain menata struktur dan hubungan kerja yang memungkinkan proses internal berlangsung.
Peraturan pemerintah|Ini masukan atau kendala dari lingkungan luar.
Efektivitas kerja|Ini hasil yang dinilai setelah kegiatan berjalan, sehingga lebih dekat dengan outcome.
Kondisi ekonomi|Ini bagian dari lingkungan umum dan dapat memengaruhi organisasi dari luar.

50|2?|Aturan yang sangat terpusat membatasi kebebasan keputusan bawahan. Krisis mana yang paling sesuai?|Dua opsi beririsan: pusat yang terlalu dominan menunjuk otonomi, sedangkan prosedur menumpuk yang melumpuhkan koordinasi menunjuk red tape.
Kepemimpinan|Krisis kepemimpinan timbul ketika arahan dan pengelolaan awal tidak sanggup mengikuti pertumbuhan organisasi.
Otonomi|Paling tepat ketika penekanannya pada keputusan terlalu terpusat dan bawahan kekurangan ruang bertindak.
Kontrol|Krisis kontrol muncul dari delegasi yang terlalu longgar, kebalikan dari penekanan soal ini.
Red tape|Red tape berarti birokrasi dan aturan berlebihan. Pilihan ini juga masuk akal bila hambatan prosedur menjadi fokus utama.

51|2|Apa nama umum bagi pengawasan langsung dan standardisasi kerja, hasil, serta keterampilan?
Integrasi|Integrasi adalah penyatuan bagian agar tujuan selaras. Daftar teknik khusus ini lazim disebut mekanisme koordinasi.
Koordinasi|Tepat. Pengawasan, kesepakatan, dan standar adalah cara menyelaraskan pekerjaan yang saling bergantung.
Manajemen pengetahuan|Ini cara menangkap dan membagikan pengetahuan. Ruang lingkup daftar mencakup lebih dari informasi.
Sistem tertutup|Ini perspektif tentang hubungan dengan lingkungan, bukan mekanisme menyelaraskan tugas.

52|123|Apa yang dapat memengaruhi pilihan struktur organisasi?
Ukuran organisasi|Benar. Jumlah anggota memengaruhi kebutuhan pembagian peran dan pengawasan.
Strategi organisasi|Benar. Struktur perlu membantu melaksanakan cara bersaing atau melayani yang dipilih.
Lingkungan|Benar. Lingkungan yang cepat berubah dapat menuntut struktur yang lebih fleksibel.
`);

addOrganizationQuestions(`
53|2|Apa pembeda pendekatan pencapaian tujuan dari pendekatan sistem dalam menilai efektivitas?
Tujuan mengabaikan keluaran, sistem hanya melihat keluaran|Terbalik. Tujuan biasanya dinilai dari hasil yang tercapai.
Pencapaian tujuan menilai hasil, sistem juga melihat cara mencapainya|Tepat. Pendekatan sistem menilai hubungan masukan, proses, keluaran, dan keberlanjutan.
Tujuan mengukur biaya input, sistem hanya mengukur hasil|Biaya dan perolehan input justru dapat ditinjau dari perspektif sistem.
Tujuan melihat pengolahan input, sistem hanya hasil akhir|Bagian pengolahan input tidak cocok menjadi pembeda yang diberikan karena sistem justru memperhatikannya.

54|4|Apa dasar pemikiran aliran klasik?
Sistem karier yang bagus|Karier bisa dipengaruhi birokrasi, tetapi bukan pokok yang menyatukan seluruh aliran klasik.
Kreativitas untuk inovasi|Kreativitas lebih terkait dengan adaptasi dan inovasi daripada fokus klasik pada keteraturan.
Rasionalitas gaji saja|Upah bisa menjadi bagian teori tertentu. Pendekatan klasik membahas susunan kerja lebih luas.
Teknik rasional yang mendukung struktur|Tepat. Pembagian kerja, aturan dan kewenangan dirancang agar pekerjaan dapat diatur dengan efisien.

55|3|Apa yang ditambahkan aliran perilaku pada pemikiran klasik?
Birokrasi ideal|Birokrasi ideal lebih lekat dengan kajian klasik Weber.
Hierarki|Jenjang perintah adalah perhatian klasik. Aliran perilaku mulai melihat pengaruh yang tidak hanya formal.
Penghargaan pada manusia|Tepat. Motivasi, kebutuhan, dan hubungan sosial memengaruhi hasil kerja meski struktur formalnya sama.
Standardisasi mekanis|Menyusun pekerjaan seragam terutama cocok dengan pendekatan efisiensi teknis.

58|2|Apa makna entropi negatif pada organisasi sebagai sistem terbuka?
Perbaikan selalu hanya mungkin lewat bantuan organisasi lain|Input dari lingkungan penting, tetapi kata «harus» mempersempit proses peremajaan.
Kemampuan menjaga dan memperbaiki diri|Tepat. Sistem terbuka memperbarui kemampuan dan sumber dayanya agar tidak terus menurun.
Tidak sanggup memperbaiki diri|Ini menggambarkan penurunan, berlawanan dengan gagasan menahan entropi.
Tidak perlu memperbaiki diri|Sistem perlu menyesuaikan dan memperbarui sumber daya untuk mempertahankan diri.

59|2|Apa jenis diferensiasi yang membentuk hierarki otoritas dan pelaporan?
Horizontal|Horizontal membagi fungsi atau keahlian yang berada pada jenjang serupa.
Vertikal|Tepat. Vertikal menciptakan tingkat pelaporan, seperti staf, supervisor, dan manajer.
Lateral|Lateral menekankan hubungan antarunit yang sejajar.
Spasial|Spasial membedakan lokasi atau wilayah kerja.

61|2|Bagian mana dominan pada birokrasi profesional?
Middle line|Middle line adalah lapisan manajer yang menghubungkan pimpinan strategis dengan kegiatan operasional.
Operating core|Tepat. Para profesional seperti dokter atau dosen mengerjakan layanan utama dengan keahlian terstandar.
Technostructure|Analis dan perancang standar termasuk bagian ini. Perannya sangat menonjol pada birokrasi mesin.
Supporting staff|Staf pendukung menyediakan layanan penunjang yang memungkinkan organisasi berjalan.

62|12|Penyesuaian mana dapat mengubah struktur fungsional menjadi divisional?
Menambah diferensiasi vertikal|Benar. Divisi biasanya perlu tingkat tanggung jawab dan manajer yang berbeda dari kantor pusat.
Menambah diferensiasi horizontal|Benar. Fungsi dapat digandakan atau dikelompokkan menjadi unit berdasarkan produk, pasar, atau wilayah.
Mengurangi integrasi|Kurang tepat. Unit yang makin banyak tetap butuh penghubung agar keputusan tidak saling bertabrakan.

64|1|Apa bentuk kerja sama antarperusahaan untuk saling berbagi sumber daya atau membuka pasar?
Aliansi strategis|Tepat. Perusahaan tetap terpisah tetapi bersepakat memakai kemampuan atau akses pasar masing-masing.
Hubungan operasional pemasok dan distributor|Ini bisa berupa kemitraan rutin dalam rantai pasok. Soal menyoroti kesepakatan strategis berbagi sumber daya dan pasar.
Kooptasi|Kooptasi membawa pihak luar ke dalam pengambilan keputusan untuk mengelola pengaruh atau dukungan.
Boundary spanning|Ini upaya mengamati dan menghubungkan organisasi dengan lingkungan. Tidak selalu ada perjanjian kolaboratif.

65|123|Apa saja sumber atau unsur lingkungan yang relevan bagi organisasi?
Teknologi|Benar. Perubahan metode dan alat bisa membuka peluang atau menuntut penyesuaian.
Informasi|Benar. Organisasi memperoleh informasi dari luar, seperti kondisi pasar dan aturan baru.
Sumber daya manusia|Benar. Ketersediaan tenaga dan keterampilan di pasar kerja memengaruhi kemampuan organisasi.

67|1?|Apa ciri kebutuhan informasi ketika kerumitan rendah tetapi perubahan lingkungan tinggi?|Pembaruan yang terus-menerus juga masuk akal secara konsep. Jawaban mengacu pada butir serupa dalam BMP yang menunjuk informasi melimpah.
Informasi melimpah|Paling sesuai dengan kunci butir serupa dalam BMP. Perubahan yang sering menuntut banyak informasi segar untuk mengikuti keadaan.
Kebutuhan informasi baru tetap berlangsung|Ini benar sebagai dampak umum perubahan yang cepat, tetapi tidak menyatakan ciri kebutuhan yang diberi nama pada butir BMP.
Tidak tahu apa yang dibutuhkan|Ini lebih mungkin bila lingkungan sangat beragam dan berubah sehingga sulit mengidentifikasi sumber penting.
Informasi tersedia|Ketersediaan saja tidak menunjukkan intensitas kebutuhan untuk memperbarui pengetahuan.

68|13?|Mana yang menggambarkan komponen atau tekanan lingkungan dalam klasifikasi soal?|Istilah «kompetisi nonbisnis» terlalu luas. Pilihan 1 dan 3 paling dapat dihubungkan dengan kategori lingkungan fisik dan substitusi.
Lingkungan fisik|Benar. Lokasi, kondisi alam, dan infrastruktur merupakan bagian dari konteks luar.
Kompetisi nonbisnis|Organisasi bisa bersaing memperebutkan dukungan di luar pasar, tetapi frasa ini tidak jelas sebagai kategori baku pada soal.
Ketergantungan pada barang substitusi|Benar. Produk yang dapat menggantikan produk utama memengaruhi tekanan persaingan dan keputusan pelanggan.

69|2|Apa unit dasar analisis teori biaya transaksi?
Biaya yang dikeluarkan|Biaya adalah hal yang diukur. Penelitian dimulai dengan menentukan pertukaran yang akan dianalisis.
Transaksi|Tepat. Teori ini membandingkan bagaimana suatu transaksi diatur, misalnya melalui pasar atau produksi internal.
Waktu bertransaksi|Waktu dapat menjadi komponen biaya, tetapi tidak mewakili pertukaran secara keseluruhan.
Pendapatan yang hilang|Ini salah satu konsekuensi ekonomi yang mungkin timbul, bukan unit dasar teorinya.

70|123|Apa saja strategi mengelola hubungan saling bergantung dengan pihak luar?
Membangun reputasi|Benar. Reputasi yang baik membuat pihak luar lebih percaya dan mengurangi ketidakpastian kerja sama.
Kooptasi|Benar. Pihak berpengaruh dilibatkan dalam forum pengambilan keputusan untuk mengurangi ketegangan atau mendapatkan dukungan.
Aliansi strategis|Benar. Organisasi membuat kesepakatan untuk berbagi sumber, kemampuan, atau akses pasar.

74|2?|Apa kemungkinan perubahan struktur yang dicontohkan teknologi telekomputer?|Ini skenario dalam bahan belajar, sehingga federasi adalah kemungkinan, bukan akibat wajib setiap penggunaan teknologi.
Transfer data selalu menambah formalisasi|Kemudahan transfer tidak otomatis menambah aturan tertulis. Dampaknya bergantung pada cara data digunakan.
Unit mandiri bekerja dalam bentuk federasi|Paling tepat. Unit yang berjauhan masih dapat berbagi informasi dan bekerja sama tanpa semua keputusan ditarik ke pusat.
Sentralisasi selalu tinggi|Teknologi memang bisa memperkuat pengawasan pusat, tetapi juga memungkinkan keputusan tersebar.
Hierarki selalu makin tinggi|Jaringan yang baik dapat membantu koordinasi langsung tanpa menambah lapisan manajerial.

75|3|Apa dampak desain ketika TI membuat manajer lebih sering berkomunikasi dan bekerja sebagai tim?
Hierarki lebih tinggi|Jumlah jenjang tidak dinyatakan bertambah.
Wewenang pimpinan tertinggi bertambah|Kasus menekankan hubungan di antara manajer, bukan tambahan kuasa pimpinan.
Koordinasi makin baik|Tepat. Pertukaran informasi membantu menyelaraskan keputusan dan jadwal antarmanajer.
Rasio tenaga profesional lebih besar|Komposisi jumlah staf tidak disebut. Manajer yang sama bisa berkoordinasi lebih baik.

76|123|Apa saja unsur strategi yang disebut dalam kerangka Jones pada BMP?
Kompetensi inti|Benar. Kemampuan khas memberi dasar menjalankan strategi.
Keunggulan bersaing|Benar dalam daftar BMP. Istilah ini menunjuk posisi yang lebih baik dalam menghadapi persaingan.
Keunggulan kompetitif|Benar dalam daftar BMP. Maknanya dekat dengan keunggulan bersaing, jadi jangan memaksakan perbedaan istilah yang tidak dijelaskan.

77|1|Tipe mana mempertahankan bisnis yang stabil sambil melakukan inovasi terpilih?
Analyzer|Tepat. Analyzer menjaga inti usaha yang sudah terbukti sambil mencoba peluang lain secara selektif.
Defender|Defender terutama melindungi pasar inti dan mengejar efisiensi.
Prospector|Prospector aktif mencari peluang baru dan lebih berani mengambil risiko eksperimen.
Reactor|Reactor sering menyesuaikan tindakan setelah tekanan muncul tanpa strategi yang konsisten.

78|2?|Mana yang mendukung strategi biaya rendah dengan kontrol ketat?|Pembanding BMP menyebut kompleksitas, formalisasi, dan sentralisasi tinggi. Dari tiga pilihan sumber, hanya nomor 2 sesuai. Tidak tersedia kombinasi A–D yang tepat.
Kompleksitas rendah|Tidak sesuai dengan pola BMP yang diuji pada butir serupa, yang menyebut kompleksitas tinggi.
Formalisasi tinggi|Benar. Prosedur baku mengurangi variasi dan mempermudah pengendalian biaya.
Sentralisasi rendah|Tidak sesuai dengan petunjuk kontrol ketat pada pola ini. Sentralisasi tinggi membuat keputusan pengendalian lebih terpusat.

79|3|Aliran mana melihat penyusunan strategi sebagai proses formal?
Desain|Desain menekankan pencocokan kemampuan internal dengan lingkungan, sering dijelaskan sebagai proses konseptual.
Kewirausahaan|Aliran ini menonjolkan visi pemimpin dan penangkapan peluang.
Perencanaan|Tepat. Proses strategi dipisah menjadi tahap, analisis, dokumen, dan program formal.
Inkremental|Strategi berkembang melalui penyesuaian kecil secara bertahap.

81|23|Aspek apa yang cenderung diabaikan manajemen tradisional yang terlalu berfokus pada ukuran lama?
Keuangan|Keuangan justru biasanya menjadi fokus utama pengukuran tradisional.
Visi dan strategi|Benar. Ukuran keuangan historis belum menerjemahkan visi menjadi tindakan.
Pembelajaran|Benar. Organisasi perlu belajar dari hasil untuk menguji strategi dan memperbaiki proses.

84|4?|Tindakan mana yang paling jelas mengubah struktur untuk menangani konflik?|Menambah peran integrasi juga bisa menjadi intervensi struktural. Pilihan 4 paling eksplisit mengubah susunan peran atau personel.
Menaikkan peran integrasi|Ini bisa bersifat struktural bila organisasi membentuk peran penghubung resmi. Rumusannya lebih umum daripada pilihan 4.
Dialog dalam tim|Ini memperbaiki komunikasi dan pemahaman tanpa harus mengubah susunan jabatan.
Mengubah sikap para pihak|Ini intervensi perilaku pada cara orang memandang lawan konflik.
Menunjuk pihak ketiga atau merotasi personel|Tepat sebagai contoh langsung perubahan penanggung jawab, jalur mediasi, atau penempatan orang.

85|123|Apa yang bisa diamati sebagai artefak budaya?
Lingkungan fisik|Benar. Susunan ruang, misalnya kantor terbuka atau tertutup, dapat terlihat.
Bahasa|Benar. Jargon, istilah sapaan, dan cara menyampaikan pesan dapat diamati.
Logo|Benar. Logo adalah simbol yang tampak, meski makna di baliknya perlu ditafsirkan.

86|13|Apa fungsi budaya organisasi?
Memberi tanda batas organisasi|Benar. Nilai khas membedakan suatu organisasi dari organisasi lain.
Menetapkan gaji dan jabatan orang|Penetapan ini dilakukan melalui kebijakan dan struktur formal, meski budaya bisa memengaruhi cara kebijakan dijalankan.
Memelihara kestabilan sistem sosial|Benar. Kebiasaan bersama membantu orang memperkirakan perilaku yang diharapkan.

87|1|Apa tujuan seleksi awal saat organisasi memulai sosialisasi pegawai?
Mencari kecocokan nilai dan sikap|Tepat. Tahap masuk membantu menemukan calon yang nilai dasarnya dapat selaras dengan organisasi.
Menguji reaksi setelah masuk kerja|Ini lebih dekat dengan penyesuaian atau pengalaman awal di tempat kerja.
Langsung menguasai pekerjaan|Ini tujuan pengenalan tugas dan pelatihan setelah seleksi.
Mengukur kemampuan dan menentukan jalur karier|Seleksi bisa mengukur kemampuan, tetapi penentuan jalur karier bukan tujuan utama sosialisasi awal yang ditanya.

88|3|Menurut butir BMP yang sepadan, mana faktor yang ditekankan untuk kemampuan negara bersaing secara global?
Kemampuan pemimpin|Kepemimpinan bisa berpengaruh. Opsi ini terlalu berpusat pada satu orang dibanding kondisi yang membentuk aturan usaha.
Kelenturan budaya nasional|Budaya dapat mendukung adaptasi, tetapi bukan fokus rumusan ini.
Kualitas regulasi|Tepat menurut BMP. Aturan yang mendukung kegiatan produktif dan dapat dijalankan dengan baik berpengaruh pada persaingan.
Jumlah sumber daya alam|Sumber daya memberi potensi awal, tetapi jumlah besar tidak menjamin kemampuan bersaing.

90|4|Konversi mana mengubah pengetahuan tertulis menjadi kecakapan pribadi lewat praktik?
Sosialisasi|Sosialisasi mengalihkan pengetahuan tacit ke tacit, misalnya mengikuti pekerja berpengalaman.
Eksternalisasi|Eksternalisasi menuangkan pengetahuan tacit menjadi catatan atau model yang eksplisit.
Kombinasi|Kombinasi menyatukan beberapa sumber eksplisit menjadi dokumen atau sistem baru.
Internalisasi|Tepat. Orang menjalankan petunjuk tertulis sampai cara tersebut menjadi keterampilan yang dikuasainya.

91|1|Apa nama kemampuan menyesuaikan diri terhadap perubahan lingkungan?
Adaptasi|Tepat. Organisasi mengubah perilaku, struktur, atau cara kerja sesuai keadaan baru.
Komunikasi organisasi|Komunikasi membantu mengetahui perubahan, tetapi belum menunjukkan penyesuaian tindakan.
Organisasi jaringan|Ini bentuk pengorganisasian melalui hubungan dengan pihak lain.
Batas organisasi yang cair|Batas cair bisa membantu keluwesan, tetapi istilah khusus untuk penyesuaian adalah adaptasi.

92|3|Mana topik perilaku yang paling tepat dianalisis pada tingkat kelompok?
Persepsi|Persepsi terutama membahas bagaimana individu menafsirkan informasi.
Motivasi|Motivasi sering dimulai dari dorongan individual, walau kelompok bisa memengaruhinya.
Kepemimpinan|Tepat. Kepemimpinan memerlukan hubungan pengaruh antara orang yang memimpin dan anggota kelompok.
Kepribadian|Kepribadian adalah karakteristik individual, bukan mekanisme hubungan dalam kelompok.

93|3|Di mana efektivitas ditempatkan dalam kerangka masukan, proses, dan hasil?
Unit penyangga|Unit ini melindungi operasi dari gejolak seperti keterlambatan pasokan.
Input dari lingkungan|Input adalah bahan, orang, atau informasi yang diperoleh sebelum kegiatan berjalan.
Outcome organisasi|Tepat. Efektivitas dilihat dari sejauh mana kegiatan menghasilkan tujuan yang dikehendaki.
Proses internal|Proses adalah cara kerja yang dilakukan. Hasilnya baru dinilai setelah proses berlangsung.

95|1|Apa krisis ketika organisasi menjadi sangat kompleks dan aturan koordinasi berlebihan?
Red tape|Tepat. Prosedur yang menumpuk membuat keputusan lambat dan mengaburkan siapa yang bertanggung jawab.
Otonomi|Krisis otonomi terutama tentang kebutuhan unit mendapat ruang keputusan dari pusat.
Kepemimpinan|Krisis kepemimpinan timbul ketika pengelolaan awal tidak sanggup mengikuti pertumbuhan.
Kontrol|Krisis kontrol menekankan terlalu banyak keputusan dilepas, bukan mekanisme koordinasi yang menumpuk.
`);

addOrganizationQuestions(`
99|4|Apa kritik utama Weber terhadap pengelolaan organisasi yang diamatinya?
Struktur sama sekali tidak ada|Bisa terdapat struktur, tetapi dasar pengisian jabatan dan batas tugasnya belum jelas.
Perilaku manusia tidak diperhitungkan|Ini lebih dekat dengan kritik aliran perilaku atas kebijakan kerja yang terlalu mekanis.
Atasan tidak sanggup memberi arahan|Masalah Weber lebih mendasar daripada kecakapan atasan tertentu: bagaimana jabatan dan aturan dirancang.
Tugas, fungsi, seleksi, serta syarat keahlian tidak jelas|Tepat. Weber menekankan aturan rasional dan kompetensi, bukan pengangkatan karena kedekatan.

100|3|Temuan Hawthorne menyoroti pengaruh apa pada perilaku pekerja?
Adanya struktur formal|Bagan organisasi membantu menentukan jabatan, tetapi tidak menjelaskan norma kelompok yang ditemukan.
Semata-mata besarnya gaji dan lembur|Imbalan dapat berpengaruh. Temuan ini menekankan bahwa faktor sosial juga kuat.
Penerimaan kelompok, tekanan sosial, dan rasa aman|Tepat. Rekan kerja memengaruhi bagaimana seseorang menyesuaikan usaha, sikap, dan hasil kerjanya.
Kuasa yang dimiliki orang|Kuasa dapat membentuk hubungan, tetapi tidak mencakup pengaruh rasa menjadi anggota kelompok.

101|2?|Bagaimana teori sistem memandang bagian-bagian sebuah organisasi?|Butir serupa di BMP mencatat rumusan «bekerja sendiri». Secara konsep, tiap unit dapat mengerjakan tugasnya sendiri, tetapi hasil sistem tetap bergantung pada hubungan antarunit. Aku memilih opsi yang paling jelas menyatakan ketergantungan.
Kesatuan tanpa bagian yang bisa dibedakan|Sistem dipandang secara utuh, tetapi kita masih bisa mengidentifikasi subsistem dan perannya.
Terdiri dari bagian yang tidak dapat menjalankan tujuan sistem secara terpisah|Paling tepat secara konsep. Gudang bisa mengemas pesanan, tetapi tidak menyelesaikan penjualan sampai kasir, gudang, dan kurir bekerja bersama.
Bagian saling lepas dan tidak berhubungan|Bagian yang berdiri tanpa hubungan tidak membentuk satu sistem yang bekerja menuju hasil bersama.
Bagian integral yang masing-masing bisa bekerja sendiri|Bisa benar untuk tugas lokal masing-masing. Jika dimaknai mandiri sepenuhnya, pilihan ini menghapus ketergantungan yang menjadi inti teori sistem.

105|2|Apa fungsi supporting staff dalam model bagian organisasi?
Mendampingi pucuk pimpinan secara langsung|Beberapa staf bisa membantu pimpinan. Definisi supporting staff lebih luas dari hubungan itu saja.
Memberi dukungan tidak langsung melalui layanan spesialis|Tepat. Contohnya bagian hukum, keamanan, atau fasilitas yang memungkinkan kegiatan organisasi berjalan.
Mengerjakan fungsi inti operasi|Membuat barang atau memberi layanan utama merupakan tugas operating core.
Menyiapkan bahan hanya untuk manajer menengah|Ruang lingkup dukungan tidak hanya ditujukan kepada satu jenjang manajemen.

106|2|Struktur apa paling cocok dengan pekerjaan rutin yang sangat distandardisasi?
Birokrasi profesional|Ini mengandalkan standar keterampilan dan otonomi profesional, bukan langkah produksi yang identik.
Birokrasi mesin|Tepat. Rutinitas, prosedur baku, dan rantai komando yang jelas adalah petunjuknya.
Divisional|Divisional berfokus pada pembagian unit menurut hasil, produk, atau pasar.
Struktur sederhana|Struktur sederhana cenderung memakai pengawasan langsung dengan sedikit pengaturan formal.

107|3|Apa inti mendesain struktur organisasi berdasarkan geografi?
Selalu menunjuk penduduk lokal sebagai direktur|Asal pemimpin bukan dasar pengelompokan unit.
Sekadar memetakan konsumen|Peta pasar dapat membantu, tetapi belum membentuk unit organisasi.
Membagi divisi menurut wilayah operasi|Tepat. Misalnya divisi Indonesia Barat dan Indonesia Timur bertanggung jawab atas wilayah masing-masing.
Menyesuaikan produk selera lokal|Ini dapat menjadi manfaatnya. Penyesuaian produk bisa juga dilakukan tanpa struktur geografis.

111|2|Lingkungan mana cenderung berada di luar jangkauan langsung manajer?
Komisaris|Komisaris adalah bagian dari pengawasan organisasi, bukan kategori lingkungan luas.
Lingkungan umum|Tepat. Perubahan ekonomi, iklim, teknologi, atau aturan nasional sulit dikendalikan satu manajer.
Lingkungan khusus|Pihak seperti pemasok dan pelanggan punya hubungan tugas yang lebih langsung dan bisa diajak bernegosiasi.
Lingkungan internal|Manajer relatif lebih dapat memengaruhi kondisi internal seperti pembagian tugas dan prosedur.

112|1|Berapa ketidakpastian jika lingkungan stabil dan sederhana?
Rendah|Tepat. Faktor eksternal relatif sedikit dan tidak banyak berubah, sehingga lebih mudah diperkirakan.
Sedang|Masuk akal jika salah satu dimensi, keragaman atau laju perubahan, meningkat.
Agak kompleks|Ini menggambarkan jumlah atau keragaman unsur, sedangkan soal menyatakan sederhana.
Kompleks|Lingkungan kompleks memiliki banyak faktor berbeda. Kondisi itu tidak disebut dalam soal.

117|123|Menurut Jones, unsur apa dapat membentuk teknologi yang mengubah masukan menjadi keluaran lebih bernilai?
Keterampilan|Benar. Manusia perlu mengetahui bagaimana menjalankan atau memperbaiki proses.
Komputer|Benar. Komputer bisa menjadi bagian perangkat yang membantu pengolahan.
Pengetahuan|Benar. Pengetahuan memberi dasar memahami metode dan menentukan kapan menggunakannya.

118|2|Aspek apa yang ditonjolkan Perrow dalam analisis teknologi?
Teknologi produksi|Kajian produksi mencakup cara barang dibuat. Soal menanyakan fokus khusus Perrow pada sifat tugas dan pemecahan masalah.
Teknologi pengetahuan|Tepat. Perrow melihat banyaknya pengecualian tugas dan seberapa jauh metode pemecahannya dapat dianalisis.
Teknologi industri|Ini kategori yang luas, tidak menunjukkan dua ciri tugas yang dianalisis Perrow.
Ketergantungan teknologi antarunit|Ini lebih dekat dengan fokus Thompson pada bagaimana berbagai tugas saling bergantung.

123|2?|Struktur mana mendukung integrasi vertikal dengan unit spesialis di dalam satu organisasi?|Petunjuk yang diutamakan adalah spesialisasi menurut fungsi serta pengoordinasian tahap-tahap produksi yang kini ditangani sendiri.
Multidivisional|Paling sesuai bila aneka bisnis atau produk membentuk divisi dengan tanggung jawab berbeda.
Fungsional|Paling sesuai. Pengadaan, produksi, dan distribusi dapat menjadi fungsi khusus yang dikoordinasikan dalam satu susunan.
Sederhana dengan diversifikasi|Diversifikasi memperluas produk atau bisnis. Struktur sederhana kurang menggambarkan penekanan pada unit spesialis.
Sederhana dengan integrasi vertikal|Strateginya cocok dengan kata integrasi vertikal, tetapi bentuk sederhana melemahkan petunjuk tentang spesialisasi yang tinggi.

124|1|Aliran mana menekankan kecocokan kemampuan internal dengan lingkungan eksternal?
Desain|Tepat. Cara berpikirnya serupa SWOT: kekuatan serta kelemahan dipertemukan dengan peluang dan ancaman.
Kewirausahaan|Ini menekankan visi dan intuisi pemimpin.
Perencanaan|Ini menekankan prosedur perumusan formal, jadwal, dan program yang sistematis.
Inkremental|Ini menekankan strategi yang berkembang melalui penyesuaian kecil.

125|1|Apa penyebab anggaran dan sumber daya tidak mendukung strategi jangka panjang?
Program dan alokasi sumber daya tidak dihubungkan dengan prioritas|Tepat. Tanpa hubungan ini, prioritas hanya tertulis, sementara anggaran tetap mengikuti kegiatan lama.
Informasi prioritas kurang menyebar|Ini masalah komunikasi strategi. Bahkan saat informasi tersedia, pendanaan masih bisa salah arah.
Unit tidak sepakat tentang visi dan misi|Ini masalah kesepahaman arah sebelum menerjemahkannya ke dalam sumber daya.
Strategi tidak turun menjadi sasaran tiap tim|Ini masalah penjabaran ke tujuan unit dan individu. Hubungan anggaran jangka pendek dan jangka panjang tidak disebut langsung.

127|4|Apa sebutan untuk kemampuan potensial memengaruhi orang, termasuk melewati perlawanan?
Kecerdasan emosional|Ini kemampuan mengenali dan mengelola emosi. Ia dapat membantu pengaruh tetapi tidak berarti memiliki kuasa.
Kepemimpinan|Kepemimpinan adalah proses memengaruhi menuju tujuan. Soal menekankan kapasitas potensial untuk membuat orang bertindak.
Keteladanan|Keteladanan bisa menjadi salah satu sumber pengaruh yang ditiru.
Kekuasaan|Tepat. Kekuasaan adalah kapasitas memengaruhi perilaku atau hasil, termasuk ketika orang awalnya menolak.

128|2|Seseorang dihormati spesifik karena dapat memberi promosi. Apa dasar kuasanya?
Coercive power|Dasarnya kemampuan memberi hukuman. Promosi adalah manfaat, bukan hukuman.
Reward power|Tepat. Ia dapat memberi imbalan berupa kenaikan jabatan.
Legitimate power|Jabatan memberi kewenangan yang sah. Kata penentunya dalam kasus adalah kemampuan memberi promosi.
Referent power|Dasarnya rasa kagum atau identifikasi, bukan akses atas imbalan.

130|13|Faktor apa yang membantu membentuk budaya organisasi dalam kerangka yang ditanyakan?
Karakteristik pribadi dan profesional anggota|Benar. Nilai serta kebiasaan yang dibawa orang berinteraksi membentuk praktik bersama.
Etika organisasi|Etika bisa menjadi bagian dari nilai budaya. Daftar ini menanyakan faktor pembentuk yang ditekankan, seperti anggota dan sistem hak.
Hak dan fasilitas yang diberikan kepada anggota|Benar. Imbalan, akses, dan hak memengaruhi hal yang dianggap wajar atau dihargai dalam organisasi.
`);
