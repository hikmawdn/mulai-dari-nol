// Obrolan tambahan. Satu baris = satu obrolan: [syarat] kalimat / kalimat ## jawaban > balasan > hasil ## jawaban > balasan > hasil
const X=t=>t.trim().split('\n').map(b=>{const m=/^\[(.+?)\]\s*/.exec(b),s=m?b.slice(m[0].length):b,[d,...p]=s.split(' ## '),br=x=>x.split(' / ').map(k=>[k[0]==='S'&&k[1]===' '?'S':'N',k.replace(/^[NS] /,'')]),ef=x=>{const e={};let u;for(const k of(x||'').trim().split(' ')){const n=+k.slice(1);if(!n)continue;if(k[0]==='U')u=['Uang saku',n*1000];else e[{B:'Bahagia',O:'Ortu',K:'Keahlian',E:'Energi',R:'rel'}[k[0]]]=n}return[e,u]},o={a:{d:br(d),p:p.map((q,i)=>[q.split(' > ')[0],'z'+i])}};p.forEach((q,i)=>{const[,b2,x]=q.split(' > '),[e,u]=ef(x);o['z'+i]={d:br(b2),e,u}});return{c:m?m[1]:'',o}});
export const OB2={
ibu:[X(`
N Sepatumu yang kiri mana? / S Di kaki, Bu. / N Itu yang kanan. ## Pantas jalannya miring. > Ibu kira kamu sedang menari. > B5 O2 ## Aku tukar sekarang. > Cepat, sebelum Bapak lihat. > O4
N Tadi siapa yang memberi makan ikan pakai kerupuk? / S Ikannya kelihatan lapar. ## Ikannya suka, kok. > Ikannya sekarang mengambang, tapi karena kenyang. Semoga. > B4 ## Maaf, Bu. > Besok pakai pelet. Kerupuknya buat kita. > O4
N Kalau besar nanti, kamu mau membelikan Ibu apa? / S Rumah. / N Yang ini saja belum disapu. ## Rumah yang bisa menyapu sendiri. > Nah, itu baru anak Ibu. > B4 O5 ## Aku sapu sekarang. > Ibu kaget. Sebentar, Ibu duduk dulu. > O7 E-2
N Kenapa kantongmu isinya batu semua? / S Itu koleksi, Bu. / N Yang ini masih ada semutnya. ## Semutnya ikut pindah rumah. > Suruh semutnya bayar kos. > B6 ## Yang paling bagus buat Ibu. > Ibu taruh di jendela. Jangan bilang Bapak, nanti minta. > O6 B2
[pagi] N Kamu bangun sendiri? / S Iya, Bu. / N Sebentar. Ibu periksa dahimu. ## Aku tidak sakit, Bu. > Berarti mukjizat. > O4 B3 ## Aku mau bantu masak. > Dua mukjizat dalam satu pagi. > O6
[sore] N Kakimu kenapa hitam begitu? / S Main, Bu. / N Main sama arang? ## Sama Bayu. > Sama saja. > B5 ## Aku mandi sekarang. > Pakai sabun. Air saja tidak dihitung. > O4
[capek] N Matamu sudah tinggal segaris. / S Tidak ngantuk, kok. / N Itu kalimat kelima yang diakhiri menguap. ## Lima menit lagi, Bu. > Ibu hitung. Satu. Dua. Lho, sudah tidur. > E5 O2 ## Iya, aku istirahat. > Nah. Kasurnya sudah Ibu rapikan. > O4 E4
[hujan] N Jangan main hujan. / S Kalau hujannya yang main ke aku? / N Ditutup pintunya. ## Lima menit saja, Bu. > Pakai payung. Payungnya jangan jadi perahu. > B7 E-3 ## Oke, di dalam saja. > Ibu buatkan teh. Dua gula. > O4 E3
[baruBeli] N Titipannya lengkap? / S Lengkap, Bu. / N Kembaliannya juga lengkap? ## Kembaliannya jadi es lilin. > Es lilin tidak bisa dipakai belanja, Nak. Enak, ya? > B5 ## Ini, Bu, semuanya. > Simpan saja seribu. Upah jujur. > O5 U1
[raporB] N Rapormu Ibu tempel di kulkas. / S Yang atas atau yang bawah? / N Setinggi mata tamu. ## Ditempel dua kali juga boleh. > Sudah Ibu fotokopi. > B6 O4 ## Malu, Bu. > Malunya nanti. Tamunya datang jam empat. > B5
[raporJ] N Nilaimu Ibu lihat tadi. / S Iya, Bu. / N Ibu tidak marah. Ibu cuma menaruh remotnya di lemari. ## Aku belajar malam ini. > Ibu temani. Sambil mengupas bawang, jadi jangan salah paham kalau Ibu menangis. > K3 O5 ## Lemarinya dikunci? > Nah, pertanyaan seperti itu yang tidak keluar waktu ulangan. > B3
[paceklik] N Hari ini lauknya satu, ya. / S Tidak apa-apa, Bu. / N Kamu kenyang? ## Kenyang sekali. > Ibu tahu kamu bohong. Terima kasih. > O8 ## Bagi dua saja sama Ibu. > Ibu sudah makan tadi. Waktu memasak. Sedikit. > O9 B-1
[lembur] N Maaf, tadi Ibu pulang malam lagi. / S Tidak apa-apa. Pintunya aku kunci. / N Pintunya kamu kunci, Ibu yang di luar. ## Hehe. Maaf, Bu. > Ibu bangga, kok. Sambil kedinginan. > B5 O5 ## Lain kali telepon dulu. > Sekarang siapa yang jadi ibunya? > O7
`),X(`
N Kamu sekarang kalau ditanya jawabnya "terserah". / S Terserah Ibu. / N Nah, itu. ## Oke, aku mau sayur asem. > Akhirnya. Ibu catat tanggalnya. > O5 B2 ## Ibu maunya apa? > Ibu maunya kamu jawab. > O4 B3
N Ibu menemukan surat di saku celanamu. / S Itu PR, Bu. / N PR-nya pakai gambar hati. ## Itu... diagram jantung. > Jantungnya bernama Rina. > B7 ## Ibu baca semuanya? > Cuma sampai titik dua. Sisanya milikmu. > O7
N Teman-temanmu yang kemarin datang itu, siapa yang menghabiskan kerupuk? / S Semuanya. / N Termasuk stoplesnya? ## Stoplesnya dipinjam. > Kerupuknya juga dipinjam? > B5 ## Nanti aku ganti. > Tidak usah. Rumah ini senang kalau ramai. > O6 B3
N Kamu tinggi sekali sekarang. / S Baru sadar, Bu? / N Ibu sadar waktu celanamu jadi celana pendek. ## Beli yang baru, dong. > Sekalian yang kepanjangan. Biar awet. > B3 ## Masih bisa dipakai, kok. > Itu kata Bapakmu tentang sandalnya. > O5
[capek] N Semalam tidur jam berapa? / S Tidak terlalu malam. / N Lampumu mati jam satu. Ibu hitung. ## Tugas, Bu. > Tugasnya jangan sampai jadi wali kamu. > O4 ## Maaf, Bu. Nanti tidur cepat. > Ibu ingatkan. Tiga kali. > O6
[raporB] N Bu Guru menelepon. / S Aduh. Kenapa? / N Memuji kamu. Ibu sampai duduk. ## Ibu tidak percaya? > Percaya. Ibu cuma minta diulang dua kali. > B6 O4 ## Berarti boleh pulang sore? > Pujiannya belum sebesar itu. > B5
[telat] N Kamu telat lagi, ya? / S Sedikit, Bu. / N Sedikitnya sampai ada suratnya. ## Aku bangun lebih pagi mulai besok. > Ibu pasang alarm, namanya Ibu. > O4 ## Angkotnya lama. > Angkotnya bilang kamu yang lama. > B2 O-2
[paceklik] N Uang jajanmu Ibu kurangi dulu, ya. / S Karena panen? / N Karena langit. ## Aku bawa bekal saja. > Ibu buatkan yang paling enak. Yang ada saja, maksudnya. > O8 ## Aku bisa bantu cari uang. > Tugasmu sekolah. Tugas Ibu pura-pura tidak khawatir. > O9
N Kalau Ibu tanya sesuatu, jawab jujur, ya. / S Iya... / N Masakan Ibu kemarin keasinan, tidak? ## Sedikit. > Bapakmu bilang tidak. Sekarang Ibu tahu siapa yang jujur. > O6 B3 ## Pas, Bu. > Kamu minum empat gelas. > B6
`),X(`
N Kamu sekarang pulangnya selalu malam. / S Kampusnya jauh, Bu. / N Kampusnya dari dulu di situ. ## Mulai besok aku kabari dulu. > Tidak usah panjang. "Belum mati" juga cukup. > O6 B3 ## Ibu kangen, ya? > Ibu cuma menghitung piring. > O7
N Ibu belajar kirim pesan suara. / S Sudah aku terima. Isinya suara wajan. / N Itu maksudnya makanan sudah siap. ## Jelas sekali, Bu. > Nah. Siapa bilang Ibu gagap teknologi. > B6 O3 ## Sekalian resepnya, Bu. > Besok Ibu rekam. Jangan dipotong bagian Ibu bersin. > O6
N Kalau nanti kerja, gaji pertamamu mau buat apa? / S Buat Ibu. / N Jangan. Buat sepatu dulu, yang itu sudah menganga. ## Sepatunya bisa menunggu. > Kakimu tidak. > O7 ## Dua-duanya bisa. > Itu namanya hidup di atas kemampuan. Ibu setuju sekali ini. > B5 O4
[capek] N Mukamu seperti kertas fotokopi. / S Kurang tidur, Bu. / N Kelihatan. Tintanya habis. ## Nanti aku tidur siang. > Ibu jaga pintunya. Tidak ada yang boleh mengetuk. > E6 O4 ## Deadline, Bu. > Siapa itu Deadline? Suruh datang, Ibu mau bicara. > B7
N Ibu menemukan buku gambarmu waktu kelas dua. / S Masih disimpan? / N Ibu gambarnya sebesar rumah. ## Karena Ibu memang penting. > Atau karena kamu tidak bisa menggambar kecil. Ibu pilih yang pertama. > O9 B3 ## Bapak mana? > Bapak jadi tiang bendera. > B7
`)],
bapak:[X(`
N Bapak bisa menebak isi kantongmu. / S Coba. / N Karet, batu, dan sesuatu yang masih hidup. ## Yang ketiga salah, Pak. > Kantongmu bergerak. > B7 ## Kok tahu? > Bapak dulu juga punya kantong. > O5 B3
N Kenapa ayam menyeberang jalan? / S Kenapa, Pak? / N Bapak yang tanya. Ayam kita di seberang. ## Aku kejar! > Bawa jagung. Ayam itu bisa diajak bicara. > B6 E-3 ## Dia pasti pulang. > Itu juga yang Bapak bilang kemarin. Tentang ayam yang lain. > B5
N Pegang senternya. Ke kiri. / S Kiri aku atau kiri Bapak? / N Kiri yang ada bautnya. ## Yang ini? > Itu hidung Bapak. > B7 O2 ## Ini, Pak, sudah pas. > Nah. Kalau besar kamu jadi matahari saja. > O6 K1
N Dulu Bapak ke sekolah jalan kaki sepuluh kilometer. / S Kata Ibu dua. / N Pulangnya delapan. ## Jauh sekali, Pak. > Tanjakan semua. Dua-duanya arah. > B5 O3 ## Bapak pernah telat? > Setiap hari. Tapi keringatnya meyakinkan. > B6
[pagi] N Sudah dengar ayam berkokok? / S Sudah, Pak. / N Itu Bapak. Ayamnya bangun kesiangan. ## Hahaha! > Jangan bilang ayamnya. Dia sedang percaya diri. > B7 O3 ## Pantas suaranya serak. > Itu ciri khas. > B5
[malam] N Lihat ke atas. Bintang itu jauhnya jutaan kilometer. / S Bapak pernah ke sana? / N Belum. Ongkosnya. ## Nanti aku yang antar. > Bapak bawa bekal. Ibumu bawa payung. > O8 B3 ## Yang itu bergerak, Pak. > Itu pesawat. Atau bintang yang terlambat. > B5
[hujan] N Hujan begini enaknya apa? / S Main air! / N Bapak mau bilang tidur, tapi jawabanmu lebih muda. ## Bapak ikut? > Lima menit. Kalau Ibu keluar, kita sedang memeriksa selokan. > B8 O5 E-3 ## Tidur juga enak. > Nah. Anak Bapak. > E5 O3
[raporB] N Bapak dengar nilaimu bagus. / S Iya, Pak! / N Bapak langsung cerita ke tukang cukur. ## Tukang cukurnya bilang apa? > Dia salah potong saking kagetnya. Lihat ini. > B8 ## Itu berkat Bapak juga. > Bapak cuma memegang senter. > O7
[raporJ] N Nilai itu seperti layangan. / S Naik turun, Pak? / N Bapak mau bilang bisa putus, tapi jawabanmu lebih bagus. ## Nanti aku naikkan. > Bapak pegang benangnya. > O6 K2 ## Bapak pernah jelek juga? > Bapak pernah dapat dua. Bapak kira itu peringkat. > B7
[petani] N Pegang tanahnya. / S Basah, Pak. / N Basah itu janji. Kering itu utang. ## Yang ini janji. > Betul. Tapi langit kadang lupa pernah berjanji. > O6 K2 ## Tanahnya masuk kukuku. > Berarti kamu sudah jadi petani. Selamat. > B5 O3
[panen] N Hitung karungnya. / S Dua belas, Pak. / N Hitung lagi, pelan-pelan. Bapak suka dengarnya. ## Satu... dua... > Yang ketujuh agak lama. Biar enak. > O8 B4 ## Tetap dua belas. > Tetap yang paling bagus. > B6 O4
[warung] N Pembeli itu selalu benar. / S Kalau salah? / N Benarnya besok. ## Kalau dia utang? > Benarnya bulan depan. > B6 K1 ## Yang kemarin ngutang permen itu? > Itu kamu. > B8
[warungSaing] N Warung sebelah punya kipas angin. / S Kita punya Bapak. / N Bapak tidak berputar. ## Tapi Bapak lucu. > Itu tidak bisa ditempel di spanduk. > O7 B4 ## Aku ajak teman-teman belanja. > Suruh bawa uangnya juga. > O5 K1
[guru] N Coba, tujuh kali delapan? / S Lima puluh enam! / N Bapak bertanya karena lupa. ## Bapak kan guru. > Guru bahasa. Angka itu urusan pribadi. > B7 ## Aku ajari, Pak. > Bapak maju ke depan, ya. > O6 K3
[guruHonor] N Gaji Bapak belum turun. / S Terus kita bagaimana? / N Kita jadi orang kaya yang sedang menyamar. ## Aku jago menyamar. > Bagus. Peranmu anak yang tidak minta jajan. > O7 B3 ## Aku punya tabungan, Pak. > Simpan. Suatu hari Bapak pinjam, bunganya cerita. > O9
[pegawai] N Bapak pulang cepat hari ini. / S Tumben, Pak. / N Kursinya kangen, katanya. Kursi rumah. ## Ayo main bola! > Bapak kiper. Kiper yang boleh duduk. > B9 O6 E-3 ## Bapak capek? > Tadi. Sekarang sudah di rumah. > O9
[lembur] N Bapak lihat kamu tidur di kursi semalam. / S Aku menunggu Bapak. / N Bapak yang menggendong. Kamu berat sekarang. ## Kenapa tidak dibangunkan? > Karena sebentar lagi Bapak tidak kuat. Jadi mumpung. > O10 ## Aku tidak tidur, cuma merem. > Dengkurannya juga pura-pura? > B7 O4
`),X(`
N Bapak mau kasih nasihat. / S Panjang, Pak? / N Bapak lupa depannya, jadi tinggal belakangnya. "Makanya hati-hati." ## Oke, Pak. Hati-hati. > Nah. Lulus. > B6 O3 ## Depannya apa kira-kira? > Mungkin soal tangga. > B7
N Kamu sudah mulai pakai minyak rambut. / S Sedikit, Pak. / N Sedikitnya sampai ke bantal. ## Biar rapi. > Siapa namanya? > B6 ## Bapak dulu juga, kan? > Bapak dulu pakai minyak goreng. Lalat ikut kagum. > B8
N Motornya jangan dipakai dulu. / S Kenapa, Pak? / N Bapak sedang memperbaikinya. Tadinya cuma bunyi, sekarang tidak bunyi sama sekali. ## Itu kemajuan, Pak. > Akhirnya ada yang mengerti. > B6 O3 ## Aku bantu cek businya. > Ambil kunci sepuluh. Kalau ketemu, kita bikin syukuran. > O6 K3
N Bapak baca, anak muda sekarang suka sendiri di kamar. / S Kadang, Pak. / N Bapak juga suka. Makanya Bapak lama di kamar mandi. ## Hahaha. > Itu rahasia bapak-bapak sedunia. > B7 ## Aku temani Bapak di teras saja. > Boleh. Tidak usah bicara juga boleh. > O9
[raporJ] N Bapak tidak pintar bicara soal nilai. / S Iya, Pak. / N Jadi Bapak belikan gorengan. ## Terima kasih, Pak. > Yang tempe buat Bapak. Yang lain buat masa depanmu. > O7 E4 ## Aku belajar lebih keras. > Pelan-pelan juga sampai. Lihat siput, jarang telat. > O6 K2
[telat] N Kepala sekolahmu mengirim surat. / S Bapak marah? / N Bapak cari dulu kacamatanya. Kamu punya dua menit. ## Aku yang salah, Pak. > Kacamatanya sudah ketemu dari tadi. Terima kasih sudah mengaku. > O6 ## Aku lari dulu, Pak. > Nah, begitu juga caranya ke sekolah. > B6
[petani] N Sekarang harga pupuk naik. / S Terus gabahnya? / N Gabahnya rendah hati. ## Kita jual langsung ke kota saja. > Bapak catat. Tulisannya besar-besar. > K4 O5 ## Aku bantu lebih sering, Pak. > Sekolahmu dulu. Sawahnya tidak ke mana-mana. > O8
[warung] N Menurutmu warung kita perlu apa? / S Lampu yang lebih terang. / N Bapak kira kamu mau bilang pelanggan. ## Lampunya yang memanggil pelanggan. > Nah. Sekolahmu tidak sia-sia. > K4 O5 ## Perlu kursi. > Yang duduk belum tentu beli. Tapi yang beli sering duduk. Hm. > K3 O4
[guru] N Murid Bapak bertanya, kenapa harus belajar. / S Bapak jawab apa? / N Bapak suruh dia tanya kamu. ## Supaya punya pilihan. > Bapak pinjam jawabannya besok. > O7 K2 ## Aku juga bingung, Pak. > Bagus. Besok kita bertiga bingung bareng. > B6 O3
[pegawai] N Kamu tahu Bapak kerjanya apa? / S Rapat? / N Itu akibatnya. Kerjanya lain. ## Apa, Pak? > Sebentar, ada rapat. > B7 ## Yang penting pulang. > Nah. Itu bagian terbaiknya. > O9
`),X(`
N Bapak mau tanya. "OTW" itu artinya apa? / S Sedang di jalan, Pak. / N Ibumu mengirim itu sambil tidur. ## Biasanya memang begitu, Pak. > Berarti selama ini Bapak ditipu satu kampung. > B8 ## Bapak balas apa? > "Hati-hati di kasur." > B9
N Kalau nanti kamu berhasil, jangan lupa. / S Tidak akan lupa, Pak. / N Maksud Bapak, jangan lupa makan. ## Hahaha, iya, Pak. > Yang lain-lain boleh lupa sedikit. > O6 B4 ## Bapak juga jangan lupa minum obat. > Obatnya yang lupa sama Bapak. > O7
N Bapak lihat kamu mulai mirip Bapak. / S Dari mananya? / N Cara berdirinya kalau lupa mau mengambil apa. ## Aku tadi mau ambil... > Nah, kan. > B8 O3 ## Itu keturunan, Pak. > Warisan paling murah. > O6
[capek] N Kamu belum tidur atau sudah bangun? / S Dua-duanya, Pak. / N Bapak juga pernah. Namanya jadi satpam. ## Tugas akhir, Pak. > Tugasnya akhir, kamunya jangan. > O7 ## Aku tidur sekarang. > Bapak matikan lampunya. Kamu matikan mukamu. > E4 B4
N Bapak punya tabungan, sedikit. / S Pakai buat Bapak saja. / N Sudah. Dipakai untuk melihat kamu sekolah. ## ... > Jangan menangis. Nanti Bapak ikut, dan Bapak jelek kalau menangis. > O12 B3 ## Nanti aku ganti, Pak. > Sudah lunas dari dulu. > O11
`)],
dinda:[X(`
N Kita main rahasia-rahasiaan, yuk. / S Oke. Kamu duluan. / N Aku tidak punya. Makanya ngajak kamu. ## Aku pernah mimpi jadi kursi. > Kursinya enak? > B7 R4 ## Nanti aku pikirkan. > Berarti ada! > B5 R5
N Rambutku kelihatan beda, tidak? / S Beda. / N Bedanya di mana? ## Di kepala. > Kamu tidak tahu, ya. Aku potong sendiri. Satu senti. > B7 R3 ## Lebih pendek? > Akhirnya! Ibuku saja tidak sadar. > B4 R7
N Aku menemukan uang seratus rupiah. / S Mau dibelikan apa? / N Aku mau menunggu sampai temannya datang. ## Ini, aku tambah seratus. > Sekarang mereka sekeluarga. > B5 R7 ## Kuburkan saja, biar tumbuh. > Sudah. Kemarin. Makanya sekarang ketemu lagi. > B8 R4
N Menurutmu kucing tahu tidak kalau dia kucing? / S Hm. / N Aku tanya kucingku. Dia pergi. ## Berarti dia tersinggung. > Atau dia baru sadar. Kasihan. > B7 R4 ## Kita tahu tidak kalau kita orang? > ...Aku pulang dulu. > B8 R3
N Kalau lari, kamu lihat ke mana? / S Ke depan. / N Aku ke belakang. Biar tahu aku menang. ## Pantas kamu nabrak tiang. > Tiangnya yang tidak lihat aku. > B7 R4 ## Ayo balapan sekarang. > Aku sudah mulai dari tadi! > B7 E-3 R5
[ultah] N Hari ini tanggal berapa? / S Hm, tanggal biasa? / N Oh. Iya. Biasa. ## Selamat ulang tahun, Dinda! > Kamu jahat sekali! Tapi aku senang. > B8 R12 ## Kamu kenapa? > Tidak apa-apa. Cuma tanggalnya cantik. > R-4
[bohongPR] N Kemarin kamu ke mana? Aku cari. / S Di rumah. / N Rumah siapa? ## Rumahku. Tidur siang. > Tidur siang itu buat bayi dan orang kaya. > B5 R3 ## Maaf, besok main, ya. > Janji? Tos dulu. > R6 B3
[hujan] N Hujan itu air mata awan. / S Awannya kenapa? / N Ketinggalan rombongan. ## Kasihan. Kita temani. > Pakai payung satu. Kamu yang pegang, aku yang kering. > B7 R6 ## Atau awannya sedang mandi. > Berarti sabunnya mana? > B7 R4
[pasar] N Aku mau naik kincir angin sepuluh kali! / S Uangnya? / N Cukup untuk melihat kincir angin sepuluh kali. ## Aku traktir satu permainan. > Kamu teman terbaik malam ini. > B6 R9 ## Melihat juga seru. > Iya. Lebih murah dan tidak muntah. > B7 R4
[warung] N Warungmu masih jual permen yang merah? / S Masih. / N Tolong bilang ke permennya, aku sebentar lagi datang. ## Aku simpankan satu. > Dua. Yang satu kesepian. > R7 B3 ## Bayar, ya. > Kamu berubah sejak punya kalkulator. > B6 R3
`),X(`
N Aku daftar OSIS. / S Jadi apa? / N Seksi yang tidak ada di brosur. ## Kamu pasti bisa. > Aku tidak tahu harus bisa apa, tapi terima kasih. > R7 B3 ## Seksi konsumsi, ya? > Kamu tahu dari mana? > B7 R4
N Kamu pernah suka orang tidak? / S Kenapa tanya? / N Penelitian. ## Pernah. > Aku catat. Namanya nanti saja, aku belum siap menulis. > B5 R7 ## Kamu sendiri? > Penelitinya tidak boleh jadi responden. > B6 R5
N Aku jual gantungan kunci buatan sendiri. / S Laku? / N Terjual tiga. Ibu, tante, dan Ibu lagi. ## Aku beli satu. > Yang bentuk awan atau yang gagal jadi kucing? > B4 R9 ## Coba jual di kantin. > Hm. Kantin. Kamu dapat komisi satu gantungan. > K3 R6
N Kakakku bilang masa SMA paling indah. / S Kelihatannya? / N Kelihatannya kakakku lupa pelajaran kimia. ## Kita kerjakan bareng saja. > Kamu yang mengerti, aku yang semangat. > K4 R6 ## Indahnya di kantin. > Setuju. Kimianya di mangkuk bakso. > B7 R4
[raporB] N Nilaimu bikin aku disuruh belajar. / S Maaf? / N Tidak dimaafkan. Ajari aku. ## Oke, mulai dari yang mudah. > Yang mudah itu yang mana? > K3 R8 ## Rahasianya tidur cukup. > Berarti aku harusnya juara satu. > B7 R4
[capek] N Kamu tidur di kelas tadi. / S Kelihatan? / N Kamu menjawab soal dengan "lima menit lagi". ## Aduh. > Bu Guru menulisnya di papan. Sebagai jawaban. > B7 R3 ## Nanti pinjam catatanmu. > Sudah aku salin dua. > R9 K2
N Kalau kita sudah besar, masih main begini tidak? / S Main apa? / N Duduk, tidak ngapa-ngapain. ## Masih. Tempatnya saja yang ganti. > Bagus. Jangan tempat yang mahal. > R9 B4 ## Tergantung jadwal. > Kamu sudah besar duluan rupanya. > B5 R2
`),X(`
N Aku mulai jualan kue lewat HP. / S Laku? / N Ada yang pesan lima puluh. Aku kira salah ketik, ternyata hajatan. ## Aku bantu bungkus. > Jangan dimakan. Aku hitung. > R9 B4 ## Naikkan harganya. > Kamu bicara seperti orang yang belum mencoba kuenya. > B5 K2 R4
N Teman-teman mulai jarang kumpul, ya. / S Sibuk semua. / N Grupnya cuma ramai kalau ada yang ulang tahun. ## Kita kumpulkan lagi. > Alasannya kue. Selalu berhasil. > R8 B5 ## Yang penting kita masih. > Iya. Dua orang juga sudah termasuk kumpul. > R10
N Kamu takut tidak, habis ini? / S Sedikit. / N Aku juga. Tapi aku takutnya sambil jalan. ## Aku ikut cara itu. > Pelan-pelan saja. Yang penting jangan sambil lari. > R9 B4 ## Takut apa? > Takut lupa jalan ke lapangan ini. > R8
[capek] N Kamu kelihatan seperti skripsi. / S Maksudnya? / N Banyak coretan. ## Terima kasih, lho. > Sama-sama. Ini kopi, jangan dikutip. > B7 E5 R5 ## Aku butuh tidur. > Tidur. Dunia aku jaga sampai jam empat. > E6 R7
`)],
bayu:[X(`
N Aku punya ide. / S Aman? / N Idenya aman. Kitanya belum tentu. ## Ayo! > Kamu yang pegang talinya. > B7 E-2 ## Ceritakan dulu. > Jadi begini: ada gerobak, ada turunan... > B8
N Coba tebak aku habis makan apa. / S Rambutan. / N Kok tahu? ## Bijinya di rambutmu. > Itu yang aku simpan buat nanti. > B8 ## Asal tebak. > Kamu sakti. Tebak nomor sepatu Pak RT. > B7
N Aku bisa bersiul pakai hidung. / S Coba. / N ...Tunggu, lagi pilek. ## Itu suaranya bagus, kok. > Itu yang pilek. > B7 ## Ajari aku. > Pertama, punya hidung. > B8
N Kata Pakde, kalau rajin belajar bisa ke bulan. / S Betul. / N Terus kenapa Pakde di bengkel? ## Mungkin bulannya jauh. > Atau motornya belum jadi. > B7 K1 ## Mungkin Pakde lebih suka di sini. > Iya, di bulan tidak ada kopi. > B7
N Aku menaruh tangga di bawah pohon. / S Mau ambil mangga? / N Mau ambil sandal. Sandalnya tadi mau ambil mangga. ## Aku lempar pakai sandalku. > Sekarang kita punya masalah yang sama. > B9 ## Tunggu angin. > Aku sudah menunggu dari Selasa. > B7
[bayusakit] N Kamu datang! Jangan dekat-dekat, aku menular. / S Sakit apa? / N Kata Ibu, sakit karena main hujan. Kataku, sakit karena berhenti main hujan. ## Ini aku bawa makanan. > Aku langsung sembuh separuh. > B7 O2 ## Cepat sembuh, ya. > Jaga ayamku. Dia pura-pura kuat. > B6
[hujan] N Selokannya jadi sungai! / S Dalam? / N Semata kaki. Tapi kakinya kaki gajah. ## Kita bikin perahu. > Aku kapten. Kamu yang dimarahi. > B8 ## Nanti kena marah. > Nanti itu masih lama. > B7
[agustus] N Tahun ini aku menang balap karung. / S Lombanya belum mulai. / N Aku sudah menang di dalam karung. ## Aku lawanmu. > Karungnya pilih yang tidak bolong. Yang bolong punyaku, biar kakiku keluar. > B8 ## Semoga berhasil. > Doakan karungnya juga. > B6
[puasa] N Aku masih puasa. / S Baru jam delapan. / N Makanya aku bangga. ## Kita sama-sama sampai magrib. > Kalau aku pingsan, bangunkan jam enam sore. > B7 ## Mulutmu ada remahnya. > Ini remah sahur. Sahur yang agak siang. > B9
[pagi] N Kamu mandi tidak? / S Mandi. / N Yah. Aku kira kita sekompak itu. ## Kamu tidak mandi? > Aku cuci muka dua kali. Dijumlah jadi mandi. > B8 ## Masih sempat, sana. > Airnya menatapku dingin. > B7
`),X(`
N Aku sudah bisa bongkar karburator. / S Memasangnya? / N Itu pelajaran semester depan. ## Itu motor siapa? > Itu juga pelajaran semester depan. > B8 ## Aku bantu pasang. > Bautnya sisa tiga. Kita bagi. > B7 K2
N Bu Guru bilang aku punya potensi. / S Bagus, dong. / N Katanya potensi mengganggu. ## Tetap saja potensi. > Itu yang aku bilang ke Ibu! > B8 ## Arahkan ke yang lain. > Sudah. Sekarang aku ketua keamanan. > B7
N Kamu kalau besar mau kerja apa? / S Belum tahu. / N Aku mau punya bengkel. Kursinya empuk, bengkelnya boleh kecil. ## Aku jadi pelanggan pertama. > Pelanggan pertama gratis. Pelanggan kedua bayar dobel. > B6 K1 ## Kenapa kursinya dulu? > Karena menunggu itu bagian paling lama. > B5 K3
N Suratnya aku kirim. / S Surat apa? / N Surat buat yang di kelas sebelah. Aku pakai namamu, biar aman. ## Bayu!! > Tenang, tulisannya juga jelek seperti tulisanmu. > B7 ## Dijawab apa? > Katanya salam balik. Buat kamu. Aku menyesal. > B9
[raporJ] N Rapormu berapa? / S Jangan tanya. / N Sip. Kita sekarang saudara. ## Kita belajar bareng, yuk. > Boleh. Aku bawa gorengan, kamu bawa otak. > K3 B5 ## Kamu berapa? > Angkanya sopan. Dia menunduk. > B8
[capek] N Matamu merah. Begadang? / S Iya. / N Nonton bola? Skornya berapa? ## Mengerjakan tugas. > Berarti skornya kosong-kosong. > B7 ## Tiga satu. > JANGAN BILANG! Aku mau nonton ulangannya. > B9
`),X(`
N Pakde mau pensiun. / S Terus bengkelnya? / N Katanya buat aku, asal aku berhenti memberi nama ke motor pelanggan. ## Kamu bisa berhenti? > Si Marni sudah telanjur dekat. > B8 ## Selamat, Bos Bayu. > Ulangi. Pelan-pelan. > B8
N Kamu masih ingat kaca kelas yang pecah? / S Kaca yang mana? / N Bagus. Memang tidak ada yang pecah. ## Itu bola siapa, ya? > Bola siapa apanya? > B8 ## Aku sudah lama mau minta maaf. > Aku juga. Tapi kita sudah kelewat tua untuk disetrap. > B7
N Orang kota makannya bagaimana, sih? / S Sama saja. / N Sama pedasnya? ## Kurang pedas. > Nanti aku kirimi sambal. Kirimnya pakai baju pelindung. > B7 ## Kamu ikut saja. > Kalau semua pergi, siapa yang jaga lapangan? > B6
[capek] N Hidup orang dewasa itu apa, sih? / S Bangun, capek, tidur. / N Itu juga hidup ayam. ## Bedanya kita bayar listrik. > Ayam lebih pintar ternyata. > B8 ## Bedanya kita punya teman. > Ayam juga. Tapi temannya tidak bawa gorengan. Nih. > B7 E4
`)]};
export const OBR={
siti:X(`
N Bawang naik lagi. / S Naik ke mana, Bu? / N Ke rak paling atas, biar tidak dipegang-pegang. ## Hahaha. > Harganya juga di situ. > B5 ## Nanti turun lagi, Bu. > Rak bawah selalu siap. > B3 O1
N Kucing saya bertelur. / S Kucing, Bu? / N Eh, ayam. Kucingnya yang mengerami. ## Boleh lihat? > Pelan-pelan. Dia merasa ibu kandung. > B7 ## Kucingnya baik. > Dia salah alamat, tapi niatnya bagus. > B5
N Kamu tahu bedanya kerupuk sama janji? / S Apa, Bu? / N Kerupuk kalau melempem masih bisa digoreng. ## Dalam sekali, Bu. > Itu dari bungkus kacang. > B7 ## Janji siapa, Bu? > Janji yang utang sejak Lebaran. > B5 K1
[warung] N Eh, anak warung sebelah! / S Iya, Bu. / N Kita saingan, tapi kamu tetap dapat permen. ## Terima kasih, Bu. > Bilang Bapakmu, harga telur kita samakan saja. > B5 K2 ## Berapa harga telur Ibu? > Lho. Permennya kembalikan. > B8
`),
guru:X(`
N Kenapa penghapus di kelas ini selalu hilang? / S Mungkin terhapus, Bu. / N ...Kamu duduk di depan mulai besok. ## Yah, Bu. > Bercanda. Tapi jawabanmu bagus. > B6 K1 ## Saya bantu cari. > Ketemu tiga, dan satu bekal minggu lalu. > O2 K2
N Buku ini sudah dibaca empat puluh anak. / S Kelihatan, Bu. / N Yang ke-41 dapat bonus. ## Bonusnya apa? > Akhir ceritanya. Halamannya baru saya lem. > K4 B2 ## Saya mau yang ke-41. > Namamu saya tulis di belakang. Pakai pulpen. > K5
[guru] N Bapakmu itu dulu murid saya. / S Pintar, Bu? / N Pintar mencari alasan. ## Itu menurun, Bu. > Saya sudah menduga sejak kamu terlambat pertama kali. > B7 ## Beliau sekarang guru. > Itu hukuman paling adil yang pernah ada. > B7 O2
`),
ibuD:X(`
N Dinda itu di rumah diam sekali. / S Dinda, Bu? / N Kalau tidur. ## Hahaha. > Itu pun kadang mengigau soal harga kue. > B7 R2 ## Di sekolah juga ramai. > Berarti konsisten. > B4 R2
N Coba tebak kue ini isinya apa. / S Cokelat? / N Itu niatnya. Ternyata cokelatnya habis, jadi isinya harapan. ## Harapannya manis, Bu. > Bungkus dua. Buat Ibumu. > O4 E3 ## Saya belikan cokelat, ya. > Aduh. Kamu boleh jadi anak angkat. > O3 R3
`),
pakde:X(`
N Kunci sepuluh lihat? / S Tidak, Pakde. / N Kalau ketemu, bilang saya sudah memaafkan. ## Ini di bawah motor. > Tidak mungkin. Saya sudah mencari di situ sambil marah. > B7 K1 ## Mungkin dibawa Bayu. > Bayu juga sedang saya cari. > B6
N Dengar bunyinya. / S Ngik, ngik. / N Itu artinya "tolong olinya". ## Pakde bisa bahasa motor? > Sedikit. Kalau motor bebek saya lancar. > B7 K2 ## Aku ambilkan olinya. > Nah. Asisten yang baik tahu sebelum disuruh. > K3 O1
`),
suster:X(`
N Tensimu normal. / S Tadi tidak diukur, Bu. / N Saya lihat dari cara kamu masuk pintu. ## Hebat, Bu. > Dua puluh tahun pengalaman. Dan kamu bersiul. > B6 ## Boleh diukur beneran? > Boleh. Jangan tegang. Alatnya cuma suka memeluk. > B4 K1
N Kamu tahu obat paling manjur? / S Apa, Bu? / N Tidur. Tapi tidak ada yang mau beli. ## Saya tidur cukup, Bu. > Kantung matamu tidak sependapat. > B4 E2 ## Nanti malam saya minum. > Dosisnya delapan jam, sekali minum. > B4 E3
`),
nenek:X(`
N Nenek ke sini bukan sakit. / S Terus kenapa, Nek? / N Kipasnya enak, kursinya empuk, dan ada yang diajak bicara. ## Saya temani, Nek. > Nah. Obatnya datang sendiri. > B6 O3 ## Mau saya ambilkan minum? > Yang hangat. Nenek ceritakan zaman Belanda, versi panjang. > B4 K3
N Cucu Nenek seumurmu. / S Di mana, Nek? / N Di kota. Fotonya di sini terus, orangnya di sana terus. ## Nanti juga pulang, Nek. > Lebaran. Nenek sudah beli kerupuknya. > O5 ## Saya boleh jadi cucu cadangan. > Cadangan apa, kamu yang datang hari ini. > B6 O4
`),
lurah:X(`
N Selokan itu masalah hati. / S Hati, Pak? / N Hati-hati jatuh. Belum diperbaiki. ## Kapan diperbaiki, Pak? > Rapatnya sudah enam kali. Selokannya belum pernah diundang. > B7 ## Saya bantu cari usul. > Catat di buku ini. Bukunya masih bersih sekali. > K3 O1
N Kamu tahu tugas lurah? / S Mengurus warga? / N Mendengarkan warga mengurus warga lain. ## Berat, Pak. > Makanya kursinya empuk. > B6 ## Saya mau coba suatu hari. > Mulai dari mendengarkan ini: selokan lagi. > K3
`)};
export const DIAM2={ibu:['Ibu sedang menghitung bumbu, dengan jari dan suara pelan.','Ibu mencari kacamata. Kacamatanya di kepala.','Ibu bersenandung lagu lama. Liriknya diganti nama sayuran.','Ibu melipat baju. Kausmu dilipat paling rapi, dan paling sering.'],bapak:['Bapak membaca koran kemarin, dengan serius.','Bapak memandangi obeng, seolah obengnya yang salah.','Bapak menyeruput kopi. Bunyinya terdengar sampai dapur.','Bapak menggaruk kepala di depan sesuatu yang tadinya tidak rusak.'],dinda:['Dinda sedang menggambar garis lapangan. Garisnya memihak timnya.','Dinda menghitung biji congklak. Hasilnya berbeda setiap kali.','Dinda berlatih muka serius. Belum berhasil.'],bayu:['Bayu sedang memompa bola. Bolanya bocor, Bayu tidak menyerah.','Bayu berdebat dengan seekor ayam. Ayamnya unggul.','Bayu mencari sandal kirinya. Yang kanan juga tidak ada.']};
export const TOLONG=[['ibu','Ibu memanggil dari dapur.','"Nak, tolong kupaskan ini sebentar. Tangan Ibu cuma dua, dan dua-duanya sibuk."','iris_bawang',{Ortu:6,Energi:-2}],['ibu','Ibu melambai dari teras.','"Bantu Ibu setrika satu saja. Satu. Yang lain cuma melihat."','setrika',{Ortu:6,Energi:-3}],['bapak','Bapak memanggilmu dengan senter di gigi.','"Hehang hini hehenhar." Artinya, mungkin, pegang ini sebentar.','k_kabel',{Ortu:6,Keahlian:2,Energi:-3}],['bapak','Bapak menepuk bangku di sebelahnya.','"Pundak Bapak rasanya seperti genteng. Tolong, sebentar saja."','pijat',{Ortu:7,Energi:-2}],['dinda','Dinda berlari ke arahmu.','"Aku butuh orang yang tidak banyak tanya. Ikut!"','engklek',{Bahagia:7,rel:6,Energi:-3}],['dinda','Dinda berdiri di depan rumah, membawa papan congklak.','"Aku sudah latihan. Seminggu. Sama kakek."','congklak',{Bahagia:7,rel:6}],['bayu','Bayu muncul dari balik pagar.','"Taruhan sepuluh kelereng. Kalau kamu kalah, kamu bilang aku hebat, yang keras."','kelereng',{Bahagia:8,Energi:-3}],['bayu','Bayu menuntun sepeda yang bannya kempes.','"Bannya sakit. Kamu dokternya."','ban',{Bahagia:6,Keahlian:2,Energi:-3}],['bayu','Bayu mengacungkan dua gasing.','"Yang ini punyaku. Yang itu juga punyaku, tapi boleh kamu pakai buat kalah."','gasing',{Bahagia:8,Energi:-3}]];
