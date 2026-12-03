/* Semua isi aplikasi ada di file ini. Tambah / ubah konten di sini. */
window.PIPPOP = window.PIPPOP || {};

PIPPOP.mascots = {
  pip:  { name: "Pip",  img: "assets/img/pip.png",  alt: "Pip, bebek kecil berjas hujan kuning" },
  pop:  { name: "Pop",  img: "assets/img/pop.png",  alt: "Pop, kucing ungu membawa balok susun" },
  koko: { name: "Koko", img: "assets/img/koko.png", alt: "Koko, katak hijau berpayung daun" },
  bobo: { name: "Bobo", img: "assets/img/bobo.png", alt: "Bobo, beruang merah muda membawa krayon" },
  lulu: { name: "Lulu", img: "assets/img/lulu.png", alt: "Lulu, kelinci putih membawa wortel" },
  gajo: { name: "Gajo", img: "assets/img/gajo.png", alt: "Gajo, gajah biru membawa gembor" },
  leo:  { name: "Leo",  img: "assets/img/leo.png",  alt: "Leo, anak singa memeluk bintang" },
  momo: { name: "Momo", img: "assets/img/momo.png", alt: "Momo, panda membawa buku" },
  nino: { name: "Nino", img: "assets/img/nino.png", alt: "Nino, monyet bertopi membawa pisang" },
  pino: { name: "Pino", img: "assets/img/pino.png", alt: "Pino, pinguin membawa balon" },
  jeje: { name: "Jeje", img: "assets/img/jeje.png", alt: "Jeje, jerapah membawa kuas" },
  ruru: { name: "Ruru", img: "assets/img/ruru.png", alt: "Ruru, rubah membawa keping puzzle" }
};
/* Aturan: di satu halaman tidak boleh ada karakter yang sama. Perhatikan saat mengganti `mascot`. */

PIPPOP.ages = [
  { id: "1-2", label: "1–2 tahun" },
  { id: "2-3", label: "2–3 tahun" },
  { id: "3-4", label: "3–4 tahun" },
  { id: "4-5", label: "4–5 tahun" },
  { id: "5-6", label: "5–6 tahun" }
];

PIPPOP.zones = [
  { id: "coret",   title: "PipPop Coret",   short: "Coret",   sub: "Menulis, mewarnai, mencocokkan", mascot: "jeje", art: "dusk" },
  { id: "logika",  title: "PipPop Logika",  short: "Logika",  sub: "Urutan, pola, sebab-akibat",     mascot: "ruru",  art: "sky" },
  { id: "dongeng", title: "PipPop Dongeng", short: "Dongeng", sub: "Buku bergambar dan suara",                mascot: "momo", art: "meadow" },
  { id: "main",    title: "PipPop Main",    short: "Main",    sub: "Game singkat tanpa kalah",       mascot: "pino",  art: "sunset" }
];

/* Buku cerita bergambar. Isi sementara.
   Gambar: simpan di assets/books/<id>/, lalu isi `art` (halaman) atau `cover` dengan alamat filenya. */
PIPPOP.books = [
  { id: "taman", title: "Pip Pergi ke Taman", color: "yellow", mascot: "pip", cover: "", coverBrief: "Pip melambaikan tangan di gerbang taman", pages: [
    { art: "", brief: "Pip memakai sepatu bot di depan pintu rumah", text: "Pagi hari, Pip memakai sepatu botnya." },
    { art: "", brief: "Pip melihat kuncup bunga merah di taman", text: "Di taman, Pip melihat bunga kecil." },
    { art: "", brief: "Pip menyiram bunga dengan gembor", text: "Pip menyiram bunga pelan-pelan." },
    { art: "", brief: "Bunga mekar, Pip tersenyum lebar", text: "Bunganya mekar. Pip senang sekali." },
    { art: "", brief: "Seekor kupu-kupu hinggap di bunga", text: "Wah, ada kupu-kupu datang." },
    { art: "", brief: "Pip mengejar kupu-kupu pelan-pelan", text: "Pip mengikuti kupu-kupu pelan-pelan." },
    { art: "", brief: "Langit mulai jingga, Pip memandang rumah", text: "Hari sudah sore. Waktunya pulang." },
    { art: "", brief: "Pip memeluk pot bunga kecil di kamar", text: "Sampai jumpa besok, taman kecilku." }
  ] },
  { id: "berbagi", title: "Pop Berbagi Balok", color: "purple", mascot: "pop", cover: "", coverBrief: "Pop memeluk setumpuk balok warna", pages: [
    { art: "", brief: "Pop duduk di karpet bersama balok warna", text: "Pop punya banyak balok warna." },
    { art: "", brief: "Koko mengintip dari balik pintu", text: "Koko datang. Koko ingin ikut bermain." },
    { art: "", brief: "Pop menyodorkan balok biru kepada Koko", text: "Pop memberi Koko balok biru." },
    { art: "", brief: "Pop dan Koko berdiri di samping menara tinggi", text: "Mereka membangun menara bersama. Hore!" },
    { art: "", brief: "Menara balok bergoyang miring", text: "Eh, menaranya mulai goyang." },
    { art: "", brief: "Balok berjatuhan di karpet", text: "Bruk! Baloknya jatuh semua." },
    { art: "", brief: "Pop dan Koko saling tersenyum", text: "Tidak apa-apa, ayo susun lagi." },
    { art: "", brief: "Menara baru berdiri, Pop dan Koko tos", text: "Sekarang menaranya kuat. Kita hebat!" }
  ] },
  { id: "tidur", title: "Selamat Tidur, Bobo", color: "blue", mascot: "bobo", cover: "", coverBrief: "Bobo memeluk bantal di bawah bulan", pages: [
    { art: "", brief: "Langit senja terlihat dari jendela kamar", text: "Matahari sudah tenggelam." },
    { art: "", brief: "Bobo menggosok gigi di depan cermin", text: "Bobo menggosok gigi sampai bersih." },
    { art: "", brief: "Bobo memasukkan krayon ke dalam kotak", text: "Bobo merapikan krayonnya." },
    { art: "", brief: "Bobo tidur berselimut, lampu kecil menyala", text: "Mamanya berkata, selamat tidur, Bobo." },
    { art: "", brief: "Bobo memakai piyama bergambar bintang", text: "Bobo memakai piyama bintang." },
    { art: "", brief: "Bobo memeluk bantal empuk", text: "Bobo memeluk bantal yang empuk." },
    { art: "", brief: "Bulan dan bintang terlihat di jendela", text: "Bulan tersenyum dari balik jendela." },
    { art: "", brief: "Bobo terpejam di bawah selimut", text: "Bobo memejamkan mata. Selamat bermimpi." }
  ] },
  { id: "wortel", title: "Lulu Menanam Wortel", color: "green", mascot: "lulu", cover: "", coverBrief: "Lulu memeluk wortel besar di kebun", pages: [
    { art: "", brief: "Lulu memegang kantong kecil berisi benih", text: "Lulu punya satu kantong kecil berisi benih." },
    { art: "", brief: "Lulu menggali tanah dengan sekop kecil", text: "Lulu menggali tanah. Gali, gali, gali." },
    { art: "", brief: "Lulu menaruh benih ke lubang tanah", text: "Benih ditaruh, lalu ditutup tanah." },
    { art: "", brief: "Lulu menyiram tanah di pagi hari", text: "Setiap pagi Lulu menyiram tanahnya." },
    { art: "", brief: "Daun hijau kecil muncul dari tanah", text: "Lihat! Daun hijau kecil muncul." },
    { art: "", brief: "Daun wortel tumbuh lebat, Lulu bertepuk tangan", text: "Daunnya tumbuh makin lebat." },
    { art: "", brief: "Lulu menarik daun wortel sekuat tenaga", text: "Lulu menarik kuat-kuat. Hup!" },
    { art: "", brief: "Lulu menggigit wortel besar dengan gembira", text: "Wortel besar! Kres, kres, enak sekali." }
  ] },
  { id: "mandi", title: "Gajo Mandi Pagi", color: "pink", mascot: "gajo", cover: "", coverBrief: "Gajo bermain gelembung sabun di bak mandi", pages: [
    { art: "", brief: "Gajo bermain di kubangan lumpur", text: "Gajo bermain lumpur. Badannya jadi kotor." },
    { art: "", brief: "Gajo menoleh ke arah pintu rumah", text: "Mama memanggil, Gajo, ayo mandi." },
    { art: "", brief: "Gajo menggelengkan kepala di dekat handuk", text: "Mula-mula Gajo bilang tidak mau." },
    { art: "", brief: "Gajo kagum melihat gelembung sabun beterbangan", text: "Lalu Gajo melihat gelembung sabun." },
    { art: "", brief: "Gajo menggosok badan dengan spons penuh busa", text: "Gosok telinga, gosok perut, gosok kaki." },
    { art: "", brief: "Gajo menyemprotkan air dengan belalainya", text: "Belalai Gajo menyemprot air. Byuur!" },
    { art: "", brief: "Gajo terbungkus handuk lembut", text: "Gajo mengeringkan badan dengan handuk." },
    { art: "", brief: "Gajo yang bersih tersenyum lebar", text: "Sekarang Gajo bersih dan wangi." }
  ] },
  { id: "antre", title: "Nino Belajar Antre", color: "yellow", mascot: "nino", cover: "", coverBrief: "Nino meluncur di perosotan", pages: [
    { art: "", brief: "Nino menunjuk perosotan di taman bermain", text: "Nino ingin sekali main perosotan." },
    { art: "", brief: "Beberapa anak hewan berbaris di depan tangga perosotan", text: "Di sana teman-teman sudah antre." },
    { art: "", brief: "Nino berdiri paling belakang di barisan", text: "Nino berdiri di belakang. Satu, dua, tiga." },
    { art: "", brief: "Nino bernyanyi sambil menunggu", text: "Sambil menunggu, Nino bernyanyi kecil." },
    { art: "", brief: "Nino sampai di puncak tangga", text: "Sekarang giliran Nino!" },
    { art: "", brief: "Nino meluncur turun dengan tangan terangkat", text: "Wusss! Nino meluncur turun." },
    { art: "", brief: "Nino berjalan lagi ke belakang barisan", text: "Nino mau naik lagi. Nino antre lagi." },
    { art: "", brief: "Nino dan teman-teman tertawa bersama", text: "Antre itu seru. Semua dapat giliran." }
  ] }
];

PIPPOP.stories = [
  { id: "payung", title: "Koko dan Daun Payung", art: "meadow", mascot: "koko", pages: [
    { scene: "pagi",  cast: ["koko"],               text: "Pagi ini Koko berjalan membawa daun payung kesayangannya." },
    { scene: "hujan", cast: ["koko", "pip"],        text: "Tiba-tiba hujan turun. Pip ikut berteduh di bawah daun." },
    { scene: "sore",  cast: ["pop", "koko", "pip"], text: "Pop datang membawa balok. Mereka bermain bersama sampai hujan reda." },
    { scene: "malam", cast: ["bobo", "pop"],        text: "Malam tiba. Bobo menguap, lalu semua teman mengucapkan selamat tidur." }
  ] },
  { id: "krayon", title: "Krayon Kuning Jeje", art: "peach", mascot: "jeje", pages: [
    { scene: "kamar", cast: ["jeje"], text: "Jeje si jerapah ingin menggambar matahari, tapi krayon kuningnya hilang." },
    { scene: "taman", cast: ["jeje", "lulu"], text: "Jeje bertanya kepada Lulu. Lulu hanya punya krayon jingga." },
    { scene: "kamar", cast: ["nino", "jeje", "ruru"], text: "Nino dan Ruru ikut mencari, di bawah meja dan di balik bantal." },
    { scene: "sore", cast: ["jeje", "ruru"], text: "Ketemu! Krayonnya ada di saku Jeje sendiri. Semua tertawa." }
  ] },
  { id: "bintang", title: "Leo Mencari Bintang", art: "dusk", mascot: "leo", pages: [
    { scene: "sore", cast: ["leo"], text: "Sore hari, Leo si singa mencari bintang pertama di langit." },
    { scene: "taman", cast: ["leo", "momo"], text: "Momo berkata, tunggu sampai langitnya gelap, ya." },
    { scene: "malam", cast: ["momo", "leo"], text: "Malam datang. Satu bintang muncul, lalu dua, lalu banyak sekali!" },
    { scene: "malam", cast: ["bobo", "leo"], text: "Leo mengantuk. Bintang paling terang seperti berkata, selamat tidur." }
  ] },
  { id: "buku", title: "Momo dan Buku Besar", art: "sky", mascot: "momo", pages: [
    { scene: "kamar", cast: ["momo"], text: "Momo si panda menemukan sebuah buku besar bergambar." },
    { scene: "kamar", cast: ["momo", "pip"], text: "Pip datang. Mereka membuka halaman pertama bersama." },
    { scene: "taman", cast: ["pip", "momo", "gajo"], text: "Gajo ingin mendengar juga. Mereka pindah ke taman." },
    { scene: "sore", cast: ["momo", "gajo"], text: "Ceritanya selesai. Besok mereka akan membaca lagi." }
  ] },
  { id: "balon", title: "Pino dan Balon Terbang", art: "sunset", mascot: "pino", pages: [
    { scene: "salju", cast: ["pino"], text: "Pino si pinguin punya satu balon kesayangan." },
    { scene: "salju", cast: ["pino", "koko"], text: "Angin bertiup, wuss! Balon Pino terbang tinggi." },
    { scene: "taman", cast: ["koko", "jeje", "pino"], text: "Jeje yang tinggi menjulurkan lehernya dan menangkap balon itu." },
    { scene: "sore", cast: ["pino", "jeje"], text: "Terima kasih, Jeje, kata Pino sambil memeluk balonnya." }
  ] },
  { id: "kepingan", title: "Ruru dan Kepingan Hilang", art: "meadow", mascot: "ruru", pages: [
    { scene: "kamar", cast: ["ruru"], text: "Ruru si rubah menyusun gambar. Satu kepingan hilang." },
    { scene: "taman", cast: ["ruru", "nino"], text: "Nino membantu mencari di balik semak-semak." },
    { scene: "hujan", cast: ["nino", "pop", "ruru"], text: "Hujan turun. Pop mengajak semuanya masuk rumah." },
    { scene: "kamar", cast: ["ruru", "pop"], text: "Kepingannya ada di bawah karpet. Sekarang gambarnya lengkap!" }
  ] }
];

PIPPOP.categories = [
  { id: "motorik", label: "Motorik",         color: "yellow", mascot: "nino" },
  { id: "warna",   label: "Warna & Bentuk",  color: "pink",   mascot: "jeje" },
  { id: "angka",   label: "Angka",           color: "green",  mascot: "leo" },
  { id: "huruf",   label: "Huruf",           color: "purple", mascot: "momo" },
  { id: "logika",  label: "Logika",          color: "blue",   mascot: "ruru" }
];

/* Setiap baris adalah satu paket berisi 10 lembar. template ada di js/sheets.js */
PIPPOP.worksheets = [
  { id: "ws01", title: "Garis Lurus Pertamaku",  age: "1-2", cat: "motorik", template: "trace",    opt: { kind: "lurus" } },
  { id: "ws02", title: "Warnai Bentuk Besar",    age: "1-2", cat: "warna",   template: "color",    opt: { kind: "besar" } },
  { id: "ws25", title: "Besar dan Kecil",        age: "1-2", cat: "logika",  template: "size",     opt: {} },
  { id: "ws34", title: "Garis Tegak Hujan", age: "1-2", cat: "motorik", template: "rain", opt: {} },
  { id: "ws45", title: "Warnai Buah", age: "1-2", cat: "warna", template: "fruits", opt: {} },
  { id: "ws03", title: "Jalan Bergelombang",     age: "2-3", cat: "motorik", template: "trace",    opt: { kind: "gelombang" } },
  { id: "ws04", title: "Hitung 1 sampai 3",      age: "2-3", cat: "angka",   template: "count",    opt: { max: 3, rows: 3 } },
  { id: "ws05", title: "Warnai Bintang dan Hati", age: "2-3", cat: "warna",  template: "color",    opt: { shapes: ["star", "heart"] } },
  { id: "ws13", title: "Cari Bayangannya",       age: "2-3", cat: "logika",  template: "shadow",   opt: { n: 3 } },
  { id: "ws23", title: "Mana Lebih Banyak",      age: "2-3", cat: "angka",   template: "more",     opt: {} },
  { id: "ws35", title: "Lengkungan Pelangi", age: "2-3", cat: "motorik", template: "arches", opt: {} },
  { id: "ws36", title: "Jalan Lebar ke Rumah", age: "2-3", cat: "motorik", template: "road", opt: {} },
  { id: "ws37", title: "Tebalkan Bentuk", age: "2-3", cat: "motorik", template: "shapetrace", opt: {} },
  { id: "ws46", title: "Warnai Hewan", age: "2-3", cat: "warna", template: "animals", opt: {} },
  { id: "ws47", title: "Cari dan Warnai", age: "2-3", cat: "warna", template: "findshape", opt: {} },
  { id: "ws48", title: "Besar dan Kecil Berwarna", age: "2-3", cat: "warna", template: "bigsmall", opt: {} },
  { id: "ws56", title: "Lingkari Angka yang Benar", age: "2-3", cat: "angka", template: "choose", opt: {} },
  { id: "ws57", title: "Huruf Besar Raksasa", age: "2-3", cat: "huruf", template: "bigletter", opt: {} },
  { id: "ws70", title: "Cari yang Berbeda", age: "2-3", cat: "logika", template: "odd", opt: {} },
  { id: "ws71", title: "Cari Kembarannya", age: "2-3", cat: "logika", template: "twin", opt: {} },
  { id: "ws06", title: "Garis Zig-zag",          age: "3-4", cat: "motorik", template: "trace",    opt: { kind: "zigzag" } },
  { id: "ws07", title: "Menebalkan Angka 1–10",  age: "3-4", cat: "angka",   template: "numbers",  opt: {} },
  { id: "ws08", title: "Cocokkan Bentuk",        age: "3-4", cat: "logika",  template: "match",    opt: { n: 4 } },
  { id: "ws24", title: "Warnai Gambar",          age: "3-4", cat: "warna",   template: "color",    opt: { kind: "gambar" } },
  { id: "ws32", title: "Kombinasi Es Krim",     age: "3-4", cat: "warna",   template: "icecream", opt: {} },
  { id: "ws16", title: "Lanjutkan Pola",         age: "3-4", cat: "logika",  template: "pattern",  opt: {} },
  { id: "ws38", title: "Putaran Keriting", age: "3-4", cat: "motorik", template: "loops", opt: {} },
  { id: "ws39", title: "Spiral Siput", age: "3-4", cat: "motorik", template: "spiral", opt: {} },
  { id: "ws40", title: "Menara Kotak", age: "3-4", cat: "motorik", template: "castle", opt: {} },
  { id: "ws41", title: "Tebalkan Gambar", age: "3-4", cat: "motorik", template: "picturetrace", opt: {} },
  { id: "ws42", title: "Gunting Garis", age: "3-4", cat: "motorik", template: "cut", opt: {} },
  { id: "ws49", title: "Warnai Kendaraan", age: "3-4", cat: "warna", template: "vehicles", opt: {} },
  { id: "ws50", title: "Warnai Sesuai Contoh", age: "3-4", cat: "warna", template: "sample", opt: {} },
  { id: "ws51", title: "Warna Sesuai Bentuk", age: "3-4", cat: "warna", template: "bycolor", opt: {} },
  { id: "ws58", title: "Garis Pembentuk Huruf", age: "3-4", cat: "huruf", template: "easyletter", opt: {} },
  { id: "ws59", title: "Huruf Vokal", age: "3-4", cat: "huruf", template: "vowel", opt: {} },
  { id: "ws60", title: "Cari Huruf", age: "3-4", cat: "huruf", template: "findletter", opt: {} },
  { id: "ws72", title: "Urutkan Ukuran", age: "3-4", cat: "logika", template: "order", opt: {} },
  { id: "ws09", title: "Huruf A sampai Z",       age: "4-5", cat: "huruf",   template: "letters",  opt: {} },
  { id: "ws10", title: "Hitung Sampai 8",        age: "4-5", cat: "angka",   template: "count",    opt: { max: 8, rows: 4 } },
  { id: "ws14", title: "Penjumlahan Bentuk",     age: "4-5", cat: "angka",   template: "add",      opt: {} },
  { id: "ws15", title: "Pengurangan Gambar",     age: "4-5", cat: "angka",   template: "subtract", opt: {} },
  { id: "ws17", title: "Ikuti Kode Warna",       age: "4-5", cat: "logika",  template: "code",     opt: {} },
  { id: "ws19", title: "Salin Garis Titik",      age: "4-5", cat: "motorik", template: "dots",     opt: {} },
  { id: "ws22", title: "Peta Panah",             age: "4-5", cat: "logika",  template: "map",      opt: {} },
  { id: "ws29", title: "Ikatan Angka",          age: "4-5", cat: "angka",   template: "bonds",    opt: {} },
  { id: "ws31", title: "Sambung Kode Warna",    age: "4-5", cat: "logika",  template: "dotcode",  opt: {} },
  { id: "ws33", title: "Timbangan Buah",        age: "4-5", cat: "angka",   template: "scale",    opt: {} },
  { id: "ws43", title: "Hubungkan Titik", age: "4-5", cat: "motorik", template: "connect", opt: {} },
  { id: "ws44", title: "Labirin Mudah", age: "4-5", cat: "motorik", template: "maze", opt: {} },
  { id: "ws52", title: "Warnai Sesuai Angka", age: "4-5", cat: "warna", template: "bynumber", opt: {} },
  { id: "ws53", title: "Pola Bundar", age: "4-5", cat: "warna", template: "mandala", opt: {} },
  { id: "ws61", title: "Huruf Kecil a sampai z", age: "4-5", cat: "huruf", template: "lower", opt: {} },
  { id: "ws62", title: "Huruf Awal Gambar", age: "4-5", cat: "huruf", template: "initial", opt: {} },
  { id: "ws63", title: "Huruf Besar dan Kecil", age: "4-5", cat: "huruf", template: "casematch", opt: {} },
  { id: "ws64", title: "Urutan Abjad", age: "4-5", cat: "huruf", template: "abc", opt: {} },
  { id: "ws73", title: "Ikuti Panah", age: "4-5", cat: "logika", template: "follow", opt: {} },
  { id: "ws11", title: "Menulis Kata Pertamaku", age: "5-6", cat: "huruf",   template: "words",    opt: {} },
  { id: "ws12", title: "Pasangkan Warna Bentuk", age: "5-6", cat: "logika",  template: "match",    opt: { n: 5, warna: true } },
  { id: "ws18", title: "Salin Pola Kotak",       age: "5-6", cat: "logika",  template: "grid",     opt: {} },
  { id: "ws20", title: "Lengkapi Domino",        age: "5-6", cat: "angka",   template: "domino",   opt: {} },
  { id: "ws21", title: "Mengelompokkan",         age: "5-6", cat: "angka",   template: "groups",   opt: {} },
  { id: "ws26", title: "Mengenal Pecahan",       age: "5-6", cat: "angka",   template: "fraction", opt: {} },
  { id: "ws27", title: "Hitung dan Buat Grafik", age: "5-6", cat: "angka",   template: "graph",    opt: {} },
  { id: "ws28", title: "Mengukur Panjang",       age: "5-6", cat: "angka",   template: "measure",  opt: {} },
  { id: "ws30", title: "Menghitung Balok",       age: "5-6", cat: "angka",   template: "blocks",   opt: {} },
  { id: "ws54", title: "Campur Warna", age: "5-6", cat: "warna", template: "mix", opt: {} },
  { id: "ws55", title: "Baca Nama Warna", age: "5-6", cat: "warna", template: "namecolor", opt: {} },
  { id: "ws65", title: "Huruf yang Hilang", age: "5-6", cat: "huruf", template: "missing", opt: {} },
  { id: "ws66", title: "Suku Kata Pertama", age: "5-6", cat: "huruf", template: "syllable", opt: {} },
  { id: "ws67", title: "Gabung Suku Kata", age: "5-6", cat: "huruf", template: "combine", opt: {} },
  { id: "ws68", title: "Kata dan Gambar", age: "5-6", cat: "huruf", template: "wordmatch", opt: {} },
  { id: "ws69", title: "Menyalin Kata", age: "5-6", cat: "huruf", template: "copyword", opt: {} },
  { id: "ws74", title: "Sudoku Gambar", age: "5-6", cat: "logika", template: "sudoku", opt: {} },
  { id: "ws75", title: "Gambar Cermin", age: "5-6", cat: "logika", template: "mirror", opt: {} }
];

/* Peta level: S = mulai, G = tujuan, # = semak, . = kosong */
PIPPOP.codingLevels = [
  { id: 1, group: "mudah",  title: "Satu Langkah",   hint: "Bantu Pop mengambil apel. Cukup satu panah.", map: ["...", "SG.", "..."] },
  { id: 2, group: "mudah",  title: "Dua Langkah",    hint: "Apelnya sedikit lebih jauh. Pakai dua panah.", map: ["....", "S.G.", "...."] },
  { id: 3, group: "mudah",  title: "Turun Yuk",      hint: "Apelnya ada di bawah Pop.",                    map: [".S.", "...", ".G."] },
  { id: 4, group: "mudah",  title: "Ambil Apel",     hint: "Susun tiga panah supaya Pop bisa mengambil apel.", map: ["....", "S..G", "...."] },
  { id: 5, group: "sedang", title: "Belok Bawah",    hint: "Pop perlu ke kanan lalu ke bawah.",            map: ["S...", "....", "..G."] },
  { id: 6, group: "sedang", title: "Naik Tangga",    hint: "Apelnya di atas sana. Jalan dan naik.",        map: ["...G", "....", "....", "S..."] },
  { id: 7, group: "sedang", title: "Awas Semak",     hint: "Cari jalan memutar, jangan menabrak semak.",   map: ["S.#..", "..#..", "....#", ".#..G"] },
  { id: 8, group: "sedang", title: "Jalan Berliku",  hint: "Belok-belok di antara semak.",                 map: ["S#..", "..#.", "....", "#..G"] },
  { id: 9, group: "sulit",  title: "Ambil Bintang",  hint: "Ambil bintangnya dulu, baru ke apel.",         map: ["S..*", "....", "...G"] },
  { id: 10, group: "sulit", title: "Dua Bintang",    hint: "Kumpulkan dua bintang, lalu ke apel.",         map: ["S.*..", ".....", "*...G"] },
  { id: 11, group: "sulit", title: "Balik Semak",    hint: "Bintangnya tersembunyi di balik semak.",       map: ["S.#*.", "..#..", ".....", "#..#G"] },
  { id: 12, group: "sulit", title: "Juara Panah",    hint: "Dua bintang dan satu apel. Kamu pasti bisa.",  map: ["...#*", "S.#..", "..#..", "*...G"] }
];

PIPPOP.games = [
  { id: "warna",    title: "Tebak Warna",   desc: "Pilih balon",        ages: "2–3 tahun", mascot: "pino",  art: "sunset" },
  { id: "sortir",   title: "Sortir Warna",  desc: "Masukkan ke keranjang", ages: "2–4 tahun", mascot: "nino", art: "peach" },
  { id: "suara",    title: "Tebak Suara",   desc: "Siapa yang bunyi?",  ages: "2–4 tahun", mascot: "gajo", art: "sky" },
  { id: "puzzle",   title: "Puzzle Teman",  desc: "Susun gambarnya",    ages: "3–5 tahun", mascot: "ruru",  art: "dusk" },
  { id: "hitung",   title: "Hitung Yuk",    desc: "Hitung apelnya",     ages: "3–5 tahun", mascot: "leo", art: "meadow" },
  { id: "pasangan", title: "Cari Pasangan", desc: "Temukan yang sama",  ages: "3–5 tahun", mascot: "lulu",  art: "sunset" }
];
