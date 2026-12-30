// Isi obrolan. T = orangnya, S = kamu. p = pilihan jawaban: [tulisan, balasan, akibat]
export const OBROLAN={
tini:{
sapa:{pagi:'Pagi, Nak! Mau sarapan apa?',siang:'Panas ya. Mau yang dingin-dingin?',sore:'Eh, sudah pulang. Mau apa?',malam:'Belum tidur? Mau mie atau kopi?'},
pagi:[{d:[['T','Tumben bangun pagi. Alarm atau lapar?']],p:[['Lapar, Bu.',[['T','Jujur. Itu alarm paling ampuh.']]],['Alarm. Yang kelima.',[['T','Yang empat tadi berarti pemanasan.']],{energi:2}]]}],
malam:[{d:[['T','Jam segini yang beli cuma dua: yang lembur sama yang galau.']],p:[['Saya lembur, Bu.',[['T','Kalau begitu mienya Ibu kasih telur yang besar.']],{energi:3}],['Dua-duanya, Bu.',[['T','Waduh. Kopinya Ibu tambah gula.']],{energi:3}]]}],
umum:[
{d:[['T','Kamu anak kos baru itu, ya? Yang kamarnya jendela hijau?'],['S','Iya, Bu. Baru pindah.'],['T','Nanti kalau uang habis sebelum tanggal muda, bilang. Ibu punya kerupuk.']],p:[['Makasih, Bu. Semoga tidak sering.',[['T','Semua bilang begitu di bulan pertama.']]],['Boleh bon tidak, Bu?',[['T','Boleh. Bukunya tebal, isinya nama orang semua.']]]]},
{d:[['T','Harga telur naik lagi. Ayamnya juga bingung.']],p:[['Harga mie ikut naik, Bu?',[['T','Belum. Ibu tidak tega lihat muka kamu.']]],['Ayamnya minta gaji mungkin.',[['T','Kalau begitu Ibu juga mau jadi ayam.']],{energi:2}]]},
{d:[['T','Anak Ibu bilang warung harus punya QRIS.'],['T','Ibu tanya, QRIS itu merek apa.']],p:[['Itu buat bayar pakai HP, Bu.',[['T','Oh. Kirain mie baru.']]],['Merek biskuit, Bu.',[['T','Nah kan! Ibu juga sudah curiga.']],{energi:2}]]},
{d:[['T','Kalau ketemu Pak RT, bilang kopinya sudah tiga gelas belum dibayar.']],p:[['Siap, Bu. Saya sampaikan.',[['T','Pelan-pelan ngomongnya. Dia sensitif soal kopi.']]],['Saya pura-pura tidak dengar, ya.',[['T','Pintar. Kamu bakal betah di sini.']]]]}]},
rt:{
sapa:{pagi:'Pagi, anak muda.',siang:'Hati-hati, motornya baru dilap.',sore:'Sore. Duduk dulu sini.',malam:'Ssst. Bapak lagi ronda sambil duduk.'},
pagi:[{d:[['T','Minggu depan kerja bakti. Bawa sapu sendiri.']],p:[['Siap, Pak.',[['T','Dicatat. Yang bilang siap biasanya paling dulu hilang.']]],['Sapu saya patah, Pak.',[['T','Bawa semangat saja kalau begitu.']],{energi:2}]]}],
siang:[{d:[['T','Motor ini Bapak rawat dari zaman bujangan.'],['S','Masih jalan, Pak?'],['T','Masih. Asal didorong dulu.']],p:[['Kenapa diselimuti, Pak?',[['T','Biar tidak masuk angin. Kamu saja diselimuti.']]],['Boleh pinjam, Pak?',[['T','Boleh lihat.']]]]}],
malam:[{d:[['T','Tadi Bapak dengar suara aneh dari ujung gang.'],['S','Suara apa, Pak?'],['T','Ternyata perut Bapak.']],p:[['Bu Tini masih buka, Pak.',[['T','Itu masalahnya. Bapak masih utang tiga kopi.']]],['Kita ronda berdua, Pak.',[['T','Kamu ronda, Bapak yang jaga bangku.']],{energi:-2}]]}],
umum:[
{d:[['T','Kamu sudah lapor diri belum? KTP-nya mana?']],p:[['Belum, Pak. Besok saya antar.',[['T','Besok ya. Bapak hafal wajahnya, bukan namanya.']]],['Sudah, Pak. Minggu lalu.',[['T','Oh iya. Berarti yang lupa Bapak.']]]]},
{d:[['T','Dulu gang ini sepi. Sekarang ramai, soalnya ada wifi.']],p:[['Wifi-nya di mana, Pak?',[['T','Di rumah Bapak. Kata sandinya: bayar iuran.']],{energi:2}],['Enakan dulu atau sekarang?',[['T','Dulu Bapak masih punya rambut. Jadi, dulu.']]]]},
{d:[['T','Iuran sampah bulan ini dua puluh ribu.']],p:[['Ini, Pak.',[['T','Nah, warga teladan. Bapak umumkan di grup.']],{uang:-20000}],['Akhir bulan ya, Pak.',[['T','Akhir bulan yang mana? Bapak perlu tahu.']]]]}]},
rani:{
sapa:{pagi:'Eh, hai. Antre juga?',siang:'Hai. Cari siapa?',sore:'Sore! Jalan sore juga?',malam:'Hai. Lapar tengah malam, ya?'},
sore:[{d:[['T','Aku tiap sore jalan bolak-balik gang ini. Target sepuluh ribu langkah.'],['S','Sudah berapa?'],['T','Tujuh ratus. Enam ratusnya karena salah jalan.']],p:[['Aku temani, ya.',[['T','Boleh. Yang capek duluan traktir es teh.']],{energi:-3}],['Aku dukung dari jauh.',[['T','Dukungan dari bangku. Klasik.']]]]}],
malam:[{d:[['T','Aku beli mie buat besok. Terus sekarang laparnya sekarang.']],p:[['Makan sekarang saja.',[['T','Kamu pengaruh buruk. Aku suka.']],{energi:2}],['Tahan, Mbak. Besok menyesal.',[['T','Yang menyesal itu perutku kalau disuruh tahan.']]]]}],
umum:[
{d:[['T','Kamu yang di kamar tengah? Kipasmu kedengaran sampai rumahku.']],p:[['Maaf, kipasnya senior.',[['T','Hormati. Dia sudah bekerja lebih lama dari kita.']]],['Itu bukan kipas, itu semangat kerjaku.',[['T','Semangatmu perlu diberi oli.']],{energi:2}]]},
{d:[['T','Aku desainer lepas. Klien minta logo yang simpel tapi ramai.'],['S','Terus kamu buat apa?'],['T','Aku buat kopi dulu.']],p:[['Aku juga kerja lepas.',[['T','Turut berduka. Eh, maksudku, selamat!']]],['Coba kirim lingkaran.',[['T','Sudah. Katanya kurang bulat.']],{energi:3}]]},
{d:[['T','Tahu rahasia gang ini? Kucing oranye itu yang sebenarnya jadi RT.']],p:[['Pak RT tahu?',[['T','Tahu. Beliau wakilnya.']],{energi:2}],['Mana kucingnya?',[['T','Lagi rapat. Di atas genteng.']]]]}]}};
